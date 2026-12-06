// One car: Rapier chassis + four raycast suspension corners + tires +
// powertrain + aids. prePhysics() computes and applies all forces for one
// fixed step; Rapier then integrates. Body frame: +Z forward, +Y up, +X left.
// Wheel order: FL, FR, RL, RR.
import type RAPIER from '@dimforge/rapier3d-compat';
import type { Setup, VehicleSpec } from '../vehicles/types';
import { Assists, type AssistSettings } from './Assists';
import { aeroForces, type AeroOut } from './Aerodynamics';
import { Drivetrain, type WheelDyn } from './Drivetrain';
import { clamp, cross, DEG, dot, normalize, rotate, set, v3, type V3 } from './math';
import { G_CAR, G_PROP, G_TRACK, groups, SURFACES, type PhysicsWorld, type Surface } from './PhysicsWorld';
import { Engine, Gearbox, RPM } from './Powertrain';
import { makeTire } from './TireModel';

export interface DriverInput {
  throttle: number; // 0..1
  brake: number; // 0..1
  steer: number; // -1..1, + = left
  handbrake: number; // 0..1
  clutch: number; // 0..1 pedal (manual clutch only), 1 = fully pressed
  shiftUp: boolean; // edge
  shiftDown: boolean; // edge
  gear?: number; // direct gear request (H-pattern), consumed when set
}

export const emptyInput = (): DriverInput => ({ throttle: 0, brake: 0, steer: 0, handbrake: 0, clutch: 0, shiftUp: false, shiftDown: false });

export interface DriveSettings extends AssistSettings {
  autoShift: boolean;
  autoClutch: boolean;
}

interface Corner {
  hp: V3; // hardpoint (top of travel) in body frame
  side: number; // +1 right, −1 left
  axle: 0 | 1;
  comp: number; // compression m
  compPrev: number;
  contact: boolean;
  point: V3; // world contact point
  normal: V3;
  surface: Surface;
  steer: number; // rad road wheel angle incl. toe
  spin: number; // rad (visual)
  load: number; // N
  camber: number; // rad effective
  lon: V3; // world contact frame (longitudinal, lateral)
  lat: V3;
}

export interface Telemetry {
  speed: number; // m/s forward
  rpm: number;
  gear: number;
  boost: number;
  throttle: number;
  brake: number;
  clutch: number; // engagement 0..1
  steerDeg: number;
  latG: number;
  lonG: number;
  yawRate: number;
  betaDeg: number;
  overRev: boolean;
  limiter: boolean;
  drag: number;
  downforce: number;
  load: number[];
  kappa: number[];
  alphaDeg: number[];
  rho: number[];
  comp: number[];
  surface: string[];
  wheelRpm: number[];
  balance: 'neutral' | 'under' | 'over';
}

const tmp = v3(), tmp2 = v3(), up = v3(), fwd = v3(), left = v3();
const hpW = v3(), dirDown = v3(), hd = v3(), lon = v3(), lat = v3(), nrm = v3(), force = v3(), pt = v3();

export class VehiclePhysics {
  readonly body: RAPIER.RigidBody;
  readonly engine: Engine;
  readonly gearbox: Gearbox;
  readonly drivetrain: Drivetrain;
  readonly assists: Assists;
  readonly wheels: WheelDyn[] = [];
  readonly corners: Corner[] = [];
  setup!: Setup;
  input: DriverInput = emptyInput();
  substeps = 4;
  // interpolation state
  readonly prevPos = v3(); readonly pos = v3();
  readonly prevRot = { x: 0, y: 0, z: 0, w: 1 }; readonly rot = { x: 0, y: 0, z: 0, w: 1 };
  readonly tel: Telemetry;
  clutchEngage = 1;
  gearLimit = 99; // track-limit penalty can cap this (GT racing)
  launchRpm = 0; // two-step launch limiter (drag launch control): ignition cut above it while > 0
  private launchTarget = 0; // the auto clutch holds this rpm through a launch begun on the two-step
  holdClutch = false; // auto clutch kept open (staged at the drag tree with the engine revved)
  private aero: AeroOut = { drag: 0, front: 0, rear: 0 };
  private velPrev = v3();
  private kappaBuf = [0, 0, 0, 0];
  private revTimer = 0;
  private engageRamp = 1;
  private launching = true;
  private launchEng = 0;
  private shiftCooldown = 0;
  private a: number; // CoG → front axle
  private b: number; // CoG → rear axle

  constructor(public world: PhysicsWorld, public spec: VehicleSpec, setup: Setup, public settings: DriveSettings, at: V3, yaw: number) {
    const R = world.R;
    const s = spec;
    this.a = s.wheelbase * (1 - s.frontWeight);
    this.b = s.wheelbase * s.frontWeight;
    const [kr, ky, kp] = s.gyration;
    const desc = R.RigidBodyDesc.dynamic()
      .setTranslation(at.x, at.y, at.z)
      .setRotation({ x: 0, y: Math.sin(yaw / 2), z: 0, w: Math.cos(yaw / 2) })
      .setAdditionalMassProperties(s.mass, { x: 0, y: 0, z: 0 }, { x: s.mass * kp * kp, y: s.mass * ky * ky, z: s.mass * kr * kr }, { x: 0, y: 0, z: 0, w: 1 })
      .setCanSleep(false)
      .setCcdEnabled(true);
    this.body = world.world.createRigidBody(desc);
    const floor = 0.13 - s.cgHeight;
    const hy = Math.max(0.2, (s.body.height - 0.13) * 0.42);
    world.world.createCollider(
      R.ColliderDesc.roundCuboid(s.body.width / 2 - 0.08, hy - 0.08, s.body.length / 2 - 0.08, 0.08)
        .setTranslation(0, floor + hy, (this.a - this.b) * 0.05)
        .setDensity(0)
        .setFriction(0.25)
        .setRestitution(0.1)
        .setCollisionGroups(groups(G_CAR, G_TRACK | G_CAR | G_PROP)),
      this.body,
    );
    this.engine = new Engine(s.engine);
    this.gearbox = new Gearbox(s.gearbox);
    this.drivetrain = new Drivetrain(s.drive, s.engine.inertia, s.gearbox.shaftInertia);
    this.assists = new Assists(settings);
    for (let i = 0; i < 4; i++) {
      const ax = s[i < 2 ? 'front' : 'rear'];
      this.wheels.push({
        tire: makeTire(ax.tire), radius: ax.tire.radius, inertia: ax.tire.inertia, omega: 0, kappa: 0, tanA: 0,
        vx: 0, vy: 0, Fz: 0, mu: 1, camber: 0, camberSlip: 0, brake: 0, fx: 0, fy: 0, rho: 0, driveTorque: 0,
      });
      this.corners.push({
        hp: v3(), side: i % 2 === 0 ? -1 : 1, axle: i < 2 ? 0 : 1, comp: 0, compPrev: 0, contact: false,
        point: v3(), normal: v3(0, 1, 0), surface: SURFACES.asphalt, steer: 0, spin: 0, load: 0, camber: 0, lon: v3(), lat: v3(),
      });
    }
    this.tel = {
      speed: 0, rpm: 0, gear: 1, boost: 0, throttle: 0, brake: 0, clutch: 1, steerDeg: 0, latG: 0, lonG: 0, yawRate: 0, betaDeg: 0,
      overRev: false, limiter: false, drag: 0, downforce: 0, load: [0, 0, 0, 0], kappa: [0, 0, 0, 0], alphaDeg: [0, 0, 0, 0],
      rho: [0, 0, 0, 0], comp: [0, 0, 0, 0], surface: ['', '', '', ''], wheelRpm: [0, 0, 0, 0], balance: 'neutral',
    };
    this.applySetup(setup);
    this.readState();
    this.prevPos.x = this.pos.x; this.prevPos.y = this.pos.y; this.prevPos.z = this.pos.z;
    Object.assign(this.prevRot, this.rot);
    world.bodies.push(this);
  }

  /** Re-derive geometry and parameters from a setup; takes effect next step. */
  applySetup(setup: Setup) {
    const s = this.spec;
    this.setup = setup;
    const g = 9.81;
    for (let i = 0; i < 4; i++) {
      const c = this.corners[i];
      const axle = c.axle;
      const ax = axle === 0 ? s.front : s.rear;
      const track = axle === 0 ? s.trackFront : s.trackRear;
      const share = axle === 0 ? s.frontWeight : 1 - s.frontWeight;
      const k = setup.spring[axle];
      const staticComp = Math.min(ax.travel - ax.bumpStop - 0.005, (s.mass * share * g) / 2 / k);
      const yStatic = ax.tire.radius - s.cgHeight - setup.rideHeight[axle];
      set(c.hp, -c.side * track / 2, yStatic + ax.travel - staticComp, axle === 0 ? this.a : -this.b);
      this.wheels[i].tire.pressure = setup.pressure[axle];
    }
    this.gearbox.ratios = setup.ratios.slice();
    this.gearbox.final = setup.final;
    this.drivetrain.diffPreload = setup.diffPreload;
    this.drivetrain.diffAccel = setup.diffAccel;
    this.drivetrain.diffDecel = setup.diffDecel;
  }

  get speedKmh(): number {
    return this.tel.speed * 3.6;
  }

  private readState() {
    const t = this.body.translation(), r = this.body.rotation();
    set(this.pos, t.x, t.y, t.z);
    this.rot.x = r.x; this.rot.y = r.y; this.rot.z = r.z; this.rot.w = r.w;
  }

  reset(at: V3, yaw: number) {
    this.body.setTranslation(at, true);
    this.body.setRotation({ x: 0, y: Math.sin(yaw / 2), z: 0, w: Math.cos(yaw / 2) }, true);
    this.body.setLinvel({ x: 0, y: 0, z: 0 }, true);
    this.body.setAngvel({ x: 0, y: 0, z: 0 }, true);
    for (const w of this.wheels) { w.omega = 0; w.kappa = 0; w.tanA = 0; }
    for (const c of this.corners) { c.comp = c.compPrev = 0; c.contact = false; }
    this.engine.omega = this.engine.spec.idleRpm / RPM;
    this.engine.boost = 0;
    this.gearbox.gear = this.gearbox.target = 1;
    this.gearbox.shiftT = 0;
    this.drivetrain.shaftTorque = 0;
    this.launchTarget = 0;
    set(this.velPrev, 0, 0, 0);
    this.readState();
    Object.assign(this.prevPos, this.pos);
    Object.assign(this.prevRot, this.rot);
  }

  prePhysics(dt: number) {
    const s = this.spec, set_ = this.setup, body = this.body, inp = this.input;
    this.readState();
    Object.assign(this.prevPos, this.pos);
    Object.assign(this.prevRot, this.rot);
    const q = this.rot;
    rotate(q, set(tmp, 0, 1, 0), up);
    rotate(q, set(tmp, 0, 0, 1), fwd);
    rotate(q, set(tmp, 1, 0, 0), left);
    const lv = body.linvel(), av = body.angvel();
    const vF = lv.x * fwd.x + lv.y * fwd.y + lv.z * fwd.z;
    const vL = lv.x * left.x + lv.y * left.y + lv.z * left.z;
    const yawRate = av.x * up.x + av.y * up.y + av.z * up.z;

    // --- Gear / pedal logic ------------------------------------------------------
    const gb = this.gearbox;
    let throttle = clamp(inp.throttle, 0, 1), brake = clamp(inp.brake, 0, 1);
    if (this.settings.autoShift) {
      // Hold brake at a standstill → reverse; in reverse the pedals swap.
      if (gb.target >= 1 && Math.abs(vF) < 0.8 && brake > 0.5 && throttle < 0.05) {
        this.revTimer += dt;
        if (this.revTimer > 0.35) { gb.request(-1); this.revTimer = 0; }
      } else if (gb.target === -1 && vF > -0.8 && throttle > 0.5 && brake < 0.05) {
        this.revTimer += dt;
        if (this.revTimer > 0.2) { gb.request(1); this.revTimer = 0; }
      } else this.revTimer = 0;
      if (gb.target === -1) { const t = throttle; throttle = brake; brake = t; }
    }
    if (inp.gear !== undefined) {
      if (!(inp.gear < 0 && vF > 2)) gb.request(inp.gear, this.gearLimit);
      inp.gear = undefined;
    }
    if (inp.shiftUp) {
      if (gb.target < Math.min(gb.top, this.gearLimit)) gb.request(gb.target + 1, this.gearLimit);
      inp.shiftUp = false;
    }
    if (inp.shiftDown) {
      const g = gb.target - 1;
      if (g >= (this.settings.autoShift ? 1 : -1) && !(g < 0 && vF > 2)) gb.request(g === 0 && this.settings.autoShift ? 1 : g);
      inp.shiftDown = false;
    }
    if (gb.target > this.gearLimit) gb.request(this.gearLimit);
    const wasShifting = gb.shifting;
    gb.update(dt);
    if (wasShifting && !gb.shifting) this.engageRamp = 0;
    this.shiftCooldown = Math.max(0, this.shiftCooldown - dt);

    // Driven wheel speed → gearbox-side rpm
    const driven = this.drivenMask();
    let wsum = 0, wn = 0;
    for (let i = 0; i < 4; i++) if (driven[i]) { wsum += this.wheels[i].omega; wn++; }
    const wheelOmega = wsum / wn;
    const gbRpm = (r: number) => wheelOmega * r * RPM;
    const rpm = this.engine.rpm;
    const es = s.engine;

    if (this.settings.autoShift && !gb.shifting && gb.gear >= 1 && this.shiftCooldown <= 0) {
      const cur = gbRpm(gb.ratio());
      const upAt = es.redline * (0.62 + 0.36 * throttle);
      const downAt = es.idleRpm + (es.redline - es.idleRpm) * (0.22 + 0.32 * throttle);
      // over-rev guard on road speed too: braking (ABS cycling) slows the driven wheels below the car
      const roadOmega = Math.max(wheelOmega, vF / s.rear.tire.radius);
      if (cur > upAt && rpm > upAt * 0.95 && gb.gear < Math.min(gb.top, this.gearLimit)) { gb.request(gb.gear + 1, this.gearLimit); this.shiftCooldown = 0.6; }
      // …and it never kicks down mid-slide (a sudden dose of engine braking on a sliding rear)
      else if (cur < downAt && gb.gear > 1 && roadOmega * gb.ratioOf(gb.gear - 1) * RPM < es.redline * 0.92 && Math.abs(this.tel.betaDeg) < 8) { gb.request(gb.gear - 1); this.shiftCooldown = 0.45; }
    }

    // Clutch
    let engage: number;
    const ratio = gb.ratio();
    if (!this.settings.autoClutch) engage = 1 - clamp(inp.clutch, 0, 1);
    else if (gb.shifting || ratio === 0) engage = 0;
    else {
      this.engageRamp = Math.min(1, this.engageRamp + dt / 0.09);
      engage = this.engageRamp;
      // Judge clutch slip from road speed, not wheel speed, so wheelspin doesn't slam it shut.
      const side = Math.abs((vF / this.wheels[driven[2] ? 2 : 0].radius) * ratio * RPM);
      if (side < es.idleRpm + 350) this.launching = true;
      if (this.launching) {
        if (throttle > 0.03) {
          // Launch: clutch torque follows engine torque, scaled up when rpm is above a
          // launch rpm that rises with throttle (torque band / turbo boost). At the launch
          // rpm the two balance, so the engine holds there while the clutch slips; TCS cuts pull
          // the rpm down, which smoothly lowers clutch torque through g.
          if (this.launchRpm > 0) this.launchTarget = this.launchRpm;
          const launchRpm = this.launchTarget || es.idleRpm + 300 + throttle * 0.42 * (es.redline - es.idleRpm);
          const g = clamp((rpm - launchRpm) / 600 + 1, 0, 1.6);
          this.launchEng = clamp((Math.max(30, this.engine.available()) * g) / s.clutchTorque, 0, 1);
        } else this.launchEng = side > es.idleRpm * 0.9 ? 1 : Math.max(0, this.launchEng - dt * 5);
        engage = Math.min(engage, this.launchEng);
        // Done once the clutch has synced at the driven wheels (wheelspin counts as synced).
        const wheelSide = Math.abs(gbRpm(ratio));
        if (wheelSide > es.idleRpm + 350 && Math.abs(rpm - wheelSide) < 250) { this.launching = false; this.launchEng = 0; this.launchTarget = 0; }
      }
      // over-rev protection: an automated clutch won't let the wheels drag the engine past the limiter
      // (a forced 1st gear at speed — GT track-limit penalty — slips until the car slows into it)
      if (Math.abs(gbRpm(ratio)) > es.limiter * 1.03) engage = 0;
      // anti-stall: driven wheels locked under braking while the car still rolls would drag the engine dead
      if (!this.launching && Math.abs(gbRpm(ratio)) < es.idleRpm * 0.8) engage = 0;
      if (inp.handbrake > 0.3 || this.holdClutch) engage = 0;
    }
    this.clutchEngage = engage;
    const clutchCap = engage * s.clutchTorque;

    // Throttle shaping during shifts: cut on upshift, blip to match on downshift.
    let cut = 0;
    let thrCmd = throttle;
    if (gb.shifting) {
      if (gb.lastShift === 'up') cut = 1;
      else {
        const target = gbRpm(gb.ratioOf(gb.target));
        thrCmd = rpm < target ? 1 : 0;
      }
    }

    // --- Steering ----------------------------------------------------------------
    const swa = clamp(inp.steer, -1, 1) * s.steering.wheelLock;
    const maxA = s.steering.maxAngle * DEG;
    const delta = clamp((swa / set_.steeringRatio) * DEG, -maxA, maxA);
    const L = s.wheelbase, tf = s.trackFront;
    let dIn = delta, dOut = delta;
    if (Math.abs(delta) > 1e-4) {
      const R = L / Math.tan(Math.abs(delta));
      const ack = s.steering.ackermann;
      const ai = Math.atan(L / (R - tf / 2)), ao = Math.atan(L / (R + tf / 2));
      dIn = Math.sign(delta) * (Math.abs(delta) * (1 - ack) + ai * ack);
      dOut = Math.sign(delta) * (Math.abs(delta) * (1 - ack) + ao * ack);
    }
    const toeF = set_.toe[0] * DEG, toeR = set_.toe[1] * DEG;
    const leftInner = delta > 0;
    this.corners[0].steer = (leftInner ? dIn : dOut) - toeF;
    this.corners[1].steer = (leftInner ? dOut : dIn) + toeF;
    this.corners[2].steer = -toeR;
    this.corners[3].steer = toeR;

    // --- Suspension --------------------------------------------------------------
    set(dirDown, -up.x, -up.y, -up.z);
    const fz = [0, 0, 0, 0];
    for (let i = 0; i < 4; i++) {
      const c = this.corners[i];
      const ax = c.axle === 0 ? s.front : s.rear;
      rotate(q, c.hp, hpW);
      hpW.x += this.pos.x; hpW.y += this.pos.y; hpW.z += this.pos.z;
      const maxLen = ax.travel + ax.tire.radius;
      const hit = this.world.castWheel(hpW, dirDown, maxLen);
      c.compPrev = c.comp;
      if (hit) {
        c.contact = true;
        c.comp = maxLen - hit.dist;
        set(c.point, hpW.x + dirDown.x * hit.dist, hpW.y + dirDown.y * hit.dist, hpW.z + dirDown.z * hit.dist);
        set(c.normal, hit.nx, hit.ny, hit.nz);
        c.surface = hit.surface;
      } else {
        c.contact = false;
        c.comp = 0;
      }
    }
    for (let axle = 0; axle < 2; axle++) {
      const ax = axle === 0 ? s.front : s.rear;
      const iL = axle * 2, iR = iL + 1;
      const arbF = set_.arb[axle] * (this.corners[iL].comp - this.corners[iR].comp);
      for (let i = iL; i <= iR; i++) {
        const c = this.corners[i];
        if (!c.contact) continue;
        // the ray sees a step (road edge, landing) as an instant jump; a real tire rolls onto it and the
        // damper never sees more than a few m/s — clamp, or a 10 cm edge becomes a launch ramp
        const v = Math.max(-2.5, Math.min(2.5, (c.comp - c.compPrev) / dt));
        const coef = v > 0 ? set_.bump[axle] : set_.rebound[axle];
        const knee = ax.damperKnee;
        const damp = Math.abs(v) < knee ? coef * v : Math.sign(v) * coef * (knee + 0.4 * (Math.abs(v) - knee));
        let f = set_.spring[axle] * c.comp + damp + (i === iL ? arbF : -arbF);
        const bs = c.comp - (ax.travel - ax.bumpStop);
        if (bs > 0) f += set_.spring[axle] * 12 * bs + set_.spring[axle] * 400 * bs * bs;
        fz[i] = Math.max(0, f);
      }
    }

    // --- Aero --------------------------------------------------------------------
    const rideF = 0.13 + set_.rideHeight[0] + (this.staticComp(0) - (this.corners[0].comp + this.corners[1].comp) / 2);
    const rideR = 0.13 + set_.rideHeight[1] + (this.staticComp(1) - (this.corners[2].comp + this.corners[3].comp) / 2);
    const roll = ((this.corners[1].comp - this.corners[0].comp) / s.trackFront);
    const aero = aeroForces(s.aero, Math.max(0, vF), set_.wing, rideF, rideR, roll, this.aero);

    // --- Wheel inputs --------------------------------------------------------------
    const brakeK = s.front.brakeTorque + s.rear.brakeTorque;
    const aIn = this.assists;
    for (let i = 0; i < 4; i++) this.kappaBuf[i] = this.wheels[i].kappa;
    const peak = [s.front.tire.peakSlip, s.front.tire.peakSlip, s.rear.tire.peakSlip, s.rear.tire.peakSlip];
    aIn.update({
      dt, speed: vF, braking: brake, kappa: this.kappaBuf, peakSlip: peak, driven, yawRate,
      steerAngle: delta, wheelbase: L, muEst: s.front.tire.mu * this.corners[0].surface.mu,
      beta: Math.abs(vF) > 3 ? Math.atan2(vL, Math.abs(vF)) : 0,
    }, s.front.brakeTorque);
    for (let i = 0; i < 4; i++) {
      const c = this.corners[i], w = this.wheels[i];
      const ax = c.axle === 0 ? s.front : s.rear;
      // contact frame
      rotate(q, set(tmp, Math.sin(c.steer), 0, Math.cos(c.steer)), hd);
      set(nrm, c.normal.x, c.normal.y, c.normal.z);
      const hn = dot(hd, nrm);
      normalize(set(lon, hd.x - nrm.x * hn, hd.y - nrm.y * hn, hd.z - nrm.z * hn));
      cross(nrm, lon, lat);
      const pv = body.velocityAtPoint(c.point);
      w.vx = c.contact ? pv.x * lon.x + pv.y * lon.y + pv.z * lon.z : 0;
      w.vy = c.contact ? pv.x * lat.x + pv.y * lat.y + pv.z * lat.z : 0;
      w.Fz = c.contact ? fz[i] : 0;
      w.mu = c.surface.mu;
      const track = c.axle === 0 ? s.trackFront : s.trackRear;
      const phi = (this.corners[c.axle * 2 + 1].comp - this.corners[c.axle * 2].comp) / track;
      const gam = set_.camber[c.axle] * DEG + c.side * phi * (1 - ax.camberComp)
        - (c.axle === 0 ? c.side * c.steer * Math.sin(set_.caster * DEG) : 0);
      c.camber = gam;
      w.camber = gam;
      w.camberSlip = c.side * gam * 0.12;
      const bias = c.axle === 0 ? set_.brakeBias : 1 - set_.brakeBias;
      let tb = brake * brakeK * bias * aIn.absFactor[i] + aIn.escBrake[i];
      if (c.axle === 1) tb += inp.handbrake * s.handbrakeTorque;
      const press = Math.sqrt(ax.tire.optPressure / w.tire.pressure);
      tb += (ax.tire.rollRes * press + c.surface.rollRes) * w.Fz * w.radius + 4;
      w.brake = tb;
      c.load = w.Fz;
      set(c.lon, lon.x, lon.y, lon.z);
      set(c.lat, lat.x, lat.y, lat.z);
    }

    // --- Engine + drivetrain ---------------------------------------------------------
    cut = Math.max(cut, aIn.tcsCut, aIn.escCut);
    if (this.launchRpm > 0 && this.engine.rpm > this.launchRpm) cut = 1;
    this.engine.update(dt, thrCmd);
    this.drivetrain.step(dt, this.substeps, this.wheels, this.engine, ratio, clutchCap, s.gearbox.efficiency, cut);

    // --- Apply forces ------------------------------------------------------------
    for (let i = 0; i < 4; i++) {
      const c = this.corners[i];
      const w = this.wheels[i];
      c.spin += w.omega * dt;
      if (!c.contact) continue;
      const ax = c.axle === 0 ? s.front : s.rear;
      // suspension along the body's up axis at the contact point
      set(force, up.x * fz[i], up.y * fz[i], up.z * fz[i]);
      this.impulse(force, c.point, dt);
      // tire forces at roll-centre height
      const rc = ax.rollCenter;
      set(pt, c.point.x + up.x * rc, c.point.y + up.y * rc, c.point.z + up.z * rc);
      let fx = w.fx, fy = w.fy;
      const plough = c.surface.drag * w.Fz;
      fx -= plough * w.vx;
      fy -= plough * w.vy;
      set(force, c.lon.x * fx + c.lat.x * fy, c.lon.y * fx + c.lat.y * fy, c.lon.z * fx + c.lat.z * fy);
      this.impulse(force, pt, dt);
    }
    // aero: drag at the CoG-ish (slightly above), downforce on each axle
    const sp = Math.hypot(lv.x, lv.y, lv.z);
    if (sp > 0.5) {
      const k = -aero.drag / sp;
      set(force, lv.x * k, lv.y * k, lv.z * k);
      set(pt, this.pos.x + up.x * 0.15, this.pos.y + up.y * 0.15, this.pos.z + up.z * 0.15);
      this.impulse(force, pt, dt);
    }
    for (let axle = 0; axle < 2; axle++) {
      const F = axle === 0 ? aero.front : aero.rear;
      const z = axle === 0 ? this.a : -this.b;
      set(force, -up.x * F, -up.y * F, -up.z * F);
      set(pt, this.pos.x + fwd.x * z, this.pos.y + fwd.y * z, this.pos.z + fwd.z * z);
      this.impulse(force, pt, dt);
    }

    // --- Telemetry ---------------------------------------------------------------
    const t = this.tel;
    t.speed = vF;
    t.rpm = this.engine.rpm;
    t.gear = gb.shifting ? gb.target : gb.gear;
    t.boost = this.engine.boost;
    t.throttle = this.engine.throttle;
    t.brake = brake;
    t.clutch = engage;
    t.steerDeg = delta / DEG;
    t.yawRate = yawRate;
    t.betaDeg = Math.abs(vF) > 3 ? (Math.atan2(vL, Math.abs(vF)) / DEG) : 0;
    t.overRev = t.rpm > es.limiter * 1.04;
    t.limiter = this.engine.cut && !gb.shifting && cut < 1;
    t.drag = aero.drag;
    t.downforce = aero.front + aero.rear;
    let aF = 0, aR = 0;
    for (let i = 0; i < 4; i++) {
      const w = this.wheels[i], c = this.corners[i];
      t.load[i] = w.Fz;
      t.kappa[i] = w.kappa;
      t.alphaDeg[i] = Math.atan(w.tanA) / DEG;
      t.rho[i] = w.rho;
      t.comp[i] = c.comp;
      t.surface[i] = c.contact ? c.surface.name : 'air';
      t.wheelRpm[i] = w.omega * RPM;
      if (i < 2) aF += Math.abs(w.tanA) / 2; else aR += Math.abs(w.tanA) / 2;
    }
    const pk = Math.tan(s.front.tire.peakAngle * DEG);
    t.balance = Math.abs(vF) < 5 ? 'neutral' : aF > pk * 1.15 && aF > aR * 1.3 ? 'under' : aR > pk * 1.15 && aR > aF * 1.2 ? 'over' : 'neutral';
  }

  private staticComp(axle: number): number {
    const s = this.spec;
    const ax = axle === 0 ? s.front : s.rear;
    const share = axle === 0 ? s.frontWeight : 1 - s.frontWeight;
    return Math.min(ax.travel - ax.bumpStop - 0.005, (s.mass * share * 9.81) / 2 / this.setup.spring[axle]);
  }

  private impulse(f: V3, p: V3, dt: number) {
    tmp2.x = f.x * dt; tmp2.y = f.y * dt; tmp2.z = f.z * dt;
    this.body.applyImpulseAtPoint(tmp2, p, true);
  }

  drivenMask(): boolean[] {
    const l = this.spec.drive.layout;
    return [l !== 'RWD', l !== 'RWD', l !== 'FWD', l !== 'FWD'];
  }

  postPhysics(dt: number) {
    this.readState();
    const lv = this.body.linvel();
    const q = this.rot;
    rotate(q, set(tmp, 0, 0, 1), fwd);
    rotate(q, set(tmp, 1, 0, 0), left);
    const ax = (lv.x - this.velPrev.x) / dt, ay = (lv.y - this.velPrev.y) / dt, az = (lv.z - this.velPrev.z) / dt;
    const k = Math.min(1, dt * 12); // smooth for display
    this.tel.lonG += ((ax * fwd.x + ay * fwd.y + az * fwd.z) / 9.81 - this.tel.lonG) * k;
    this.tel.latG += ((ax * left.x + ay * left.y + az * left.z) / 9.81 - this.tel.latG) * k;
    set(this.velPrev, lv.x, lv.y, lv.z);
  }
}
