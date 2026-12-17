// One car. The chassis state (position, yaw, pitch, roll, velocities, four wheels) is integrated
// by one of three driving models, picked per event:
//   grip  — GT / sprint / practice: the Track Master rally physics (GripModel.ts)
//   drift — garage drift: the Track Master drift-race physics (DriftModel.ts)
//   drag  — drag strip: the Demon 170 dyno simulator's drivetrain (DragModel.ts)
// The Rapier body is kinematic: it only carries the car's shape so that walls, other cars and
// cones are found by Rapier's contact pass; postPhysics() resolves those contacts on the
// chassis state. Body frame: +Z forward, +Y up, +X left. Wheel order: FL, FR, RL, RR.
// Yaw rate, steer, lateral speed and β are + to the left.
import type RAPIER from '@dimforge/rapier3d-compat';
import type { Setup, VehicleSpec } from '../vehicles/types';
import { clamp, set, v3, type V3 } from './math';
import { G_CAR, G_PROP, G_TRACK, groups, SURFACES, type PhysicsWorld, type Surface } from './PhysicsWorld';
import { Engine, Gearbox } from './Powertrain';
import { gripStep } from './GripModel';
import { ARCADE, driftStep } from './DriftModel';
import { dragStep } from './DragModel';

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

export interface DriveSettings { abs: boolean; tcs: boolean; esc: boolean; autoShift: boolean; autoClutch: boolean }
export type PhysModel = 'grip' | 'drift' | 'drag';

export interface Corner {
  hp: V3; // hardpoint (top of travel) in the body frame, from the CoG
  side: number; // +1 right, −1 left
  axle: 0 | 1;
  radius: number;
  comp: number; // m suspension compression
  compVel: number;
  contact: boolean;
  gy: number; // ground height under the wheel
  normal: V3; // ground normal (plane used between ray casts)
  hit: V3; // ray hit point
  surface: Surface;
  steer: number; // rad road wheel angle
  camber: number; // rad (visual)
  spin: number; // rad (visual)
  omega: number; // rad/s
  load: number; // N
  kappa: number;
  alpha: number; // rad
  fx: number; fy: number; // N tyre forces (wheel frame)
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

const RPM_K = 60 / (2 * Math.PI);
let nextId = 0;

export class VehiclePhysics {
  readonly id = nextId++;
  readonly body: RAPIER.RigidBody;
  readonly engine: Engine;
  readonly gearbox: Gearbox;
  readonly assists = { absActive: false, tcsActive: false, escActive: false };
  readonly corners: Corner[] = [];
  setup!: Setup;
  input: DriverInput = emptyInput();
  model: PhysModel = ARCADE ? 'drift' : 'grip'; // arcade MVP: circuit events run the drift model's handling
  substeps = 4; // far-away AI run fewer model substeps (4 = full rate)
  // chassis state (world): CoG position, heading, body angles, velocities
  x = 0; y = 0; z = 0; yaw = 0; pitch = 0; roll = 0; // pitch + = nose up, roll + = left side down
  vx = 0; vy = 0; vz = 0; r = 0; pitchRate = 0; rollRate = 0;
  readonly vel = v3();
  // interpolation state
  readonly prevPos = v3(); readonly pos = v3();
  readonly prevRot = { x: 0, y: 0, z: 0, w: 1 }; readonly rot = { x: 0, y: 0, z: 0, w: 1 };
  readonly tel: Telemetry;
  clutchEngage = 1;
  gearLimit = 99; // track-limit penalty can cap this (GT racing)
  launchRpm = 0; // two-step launch limiter (drag): ignition cut above it while > 0
  holdClutch = false; // auto clutch kept open (staged at the drag tree with the engine revved)
  impact = 0; // m/s of the hardest wall / car hit this step
  /** per-model scratch state (each model keeps what it needs here) */
  m: Record<string, number> = {};
  // pedals after the reverse swap, set each step for the model
  thr = 0; brk = 0;
  readonly a: number; // CoG → front axle
  readonly b: number; // CoG → rear axle
  private velPrev = v3();
  private revTimer = 0;

  constructor(public world: PhysicsWorld, public spec: VehicleSpec, setup: Setup, public settings: DriveSettings, at: V3, yaw: number) {
    const R = world.R, s = spec;
    this.a = s.wheelbase * (1 - s.frontWeight);
    this.b = s.wheelbase * s.frontWeight;
    this.body = world.world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(at.x, at.y, at.z));
    const floor = 0.13 - s.cgHeight;
    const hy = Math.max(0.2, (s.body.height - 0.13) * 0.42);
    const col = world.world.createCollider(
      R.ColliderDesc.roundCuboid(s.body.width / 2 - 0.08, hy - 0.08, s.body.length / 2 - 0.08, 0.08)
        .setTranslation(0, floor + hy, (this.a - this.b) * 0.05)
        .setCollisionGroups(groups(G_CAR, G_TRACK | G_CAR | G_PROP))
        .setActiveCollisionTypes(R.ActiveCollisionTypes.ALL),
      this.body,
    );
    world.cars.set(col.handle, this);
    this.engine = new Engine(s.engine);
    this.gearbox = new Gearbox(s.gearbox);
    for (let i = 0; i < 4; i++) {
      const ax = s[i < 2 ? 'front' : 'rear'];
      this.corners.push({
        hp: v3(), side: i % 2 === 0 ? -1 : 1, axle: i < 2 ? 0 : 1, radius: ax.tire.radius, comp: 0, compVel: 0, contact: false,
        gy: 0, normal: v3(0, 1, 0), hit: v3(), surface: SURFACES.asphalt, steer: 0, camber: 0, spin: 0, omega: 0, load: 0,
        kappa: 0, alpha: 0, fx: 0, fy: 0,
      });
    }
    this.tel = {
      speed: 0, rpm: 0, gear: 1, boost: 0, throttle: 0, brake: 0, clutch: 1, steerDeg: 0, latG: 0, lonG: 0, yawRate: 0, betaDeg: 0,
      overRev: false, limiter: false, drag: 0, downforce: 0, load: [0, 0, 0, 0], kappa: [0, 0, 0, 0], alphaDeg: [0, 0, 0, 0],
      rho: [0, 0, 0, 0], comp: [0, 0, 0, 0], surface: ['', '', '', ''], wheelRpm: [0, 0, 0, 0], balance: 'neutral',
    };
    this.applySetup(setup);
    this.reset(at, yaw);
    world.bodies.push(this);
  }

  /** the old name: the per-wheel state lives on the corners */
  get wheels(): Corner[] { return this.corners; }

  /** Re-derive geometry and parameters from a setup; takes effect next step. */
  applySetup(setup: Setup) {
    const s = this.spec;
    this.setup = setup;
    for (let i = 0; i < 4; i++) {
      const c = this.corners[i], axle = c.axle, ax = axle === 0 ? s.front : s.rear;
      const track = axle === 0 ? s.trackFront : s.trackRear;
      const yStatic = ax.tire.radius - s.cgHeight - setup.rideHeight[axle];
      set(c.hp, -c.side * track / 2, yStatic + ax.travel - this.staticComp(axle), axle === 0 ? this.a : -this.b);
    }
    this.gearbox.ratios = setup.ratios.slice();
    this.gearbox.final = setup.final;
  }

  staticComp(axle: number): number {
    const s = this.spec, ax = axle === 0 ? s.front : s.rear, share = axle === 0 ? s.frontWeight : 1 - s.frontWeight;
    return Math.min(ax.travel - ax.bumpStop - 0.005, (s.mass * share * 9.81) / 2 / this.setup.spring[axle]);
  }

  get speedKmh(): number { return this.tel.speed * 3.6; }

  /** Put the car at rest at (at), heading yaw. */
  reset(at: V3, yaw: number) {
    this.x = at.x; this.y = at.y; this.z = at.z; this.yaw = yaw;
    this.pitch = this.roll = this.vx = this.vy = this.vz = this.r = this.pitchRate = this.rollRate = 0;
    for (const c of this.corners) { c.omega = 0; c.kappa = 0; c.alpha = 0; c.comp = this.staticComp(c.axle); c.compVel = 0; c.contact = false; }
    this.engine.omega = this.engine.spec.idleRpm / RPM_K;
    this.engine.boost = 0;
    this.gearbox.gear = this.gearbox.target = 1;
    this.gearbox.shiftT = 0;
    this.m = {};
    this.groundCast();
    // settle on the ground under the wheels (the grip model's springs then take over)
    let gy = 0, n = 0;
    for (const c of this.corners) if (c.contact) { gy += c.gy; n++; }
    if (n) this.y = gy / n + this.spec.cgHeight;
    set(this.velPrev, 0, 0, 0);
    this.syncPose();
    Object.assign(this.prevPos, this.pos);
    Object.assign(this.prevRot, this.rot);
    this.body.setTranslation(this.pos, true);
    this.body.setRotation(this.rot, true);
  }

  /** Forward and left unit vectors of the heading (horizontal). */
  fwd(): [number, number] { return [Math.sin(this.yaw), Math.cos(this.yaw)]; }

  /** Ground under every wheel, by a ray from above the wheel (stacked decks: starts below the next one). */
  groundCast() {
    const [fx, fz] = this.fwd(), lx = fz, lz = -fx;
    for (const c of this.corners) {
      const wx = this.x + fx * c.hp.z + lx * c.hp.x, wz = this.z + fz * c.hp.z + lz * c.hp.x;
      const o = { x: wx, y: this.y + 1.2, z: wz };
      const h = this.world.castWheel(o, { x: 0, y: -1, z: 0 }, 4);
      if (h) {
        c.contact = true;
        set(c.hit, wx, o.y - h.dist, wz);
        set(c.normal, h.nx, h.ny, h.nz);
        c.surface = h.surface;
        c.gy = c.hit.y;
      } else {
        c.contact = false;
        set(c.hit, wx, -1e4, wz);
        set(c.normal, 0, 1, 0);
        c.gy = -1e4;
      }
    }
  }

  /** Ground height under body-frame point (lx left, lz forward) from the last casts (plane per wheel). */
  groundAt(c: Corner, wx: number, wz: number): number {
    const n = c.normal;
    return c.hit.y - (n.x * (wx - c.hit.x) + n.z * (wz - c.hit.z)) / Math.max(0.3, n.y);
  }

  drivenMask(): boolean[] {
    const l = this.spec.drive.layout;
    return [l !== 'RWD', l !== 'RWD', l !== 'FWD', l !== 'FWD'];
  }

  prePhysics(dt: number) {
    Object.assign(this.prevPos, this.pos);
    Object.assign(this.prevRot, this.rot);
    this.impact = 0;
    this.pedalsAndGears(dt);
    this.groundCast();
    if (this.model === 'drift') driftStep(this, dt);
    else if (this.model === 'drag') dragStep(this, dt);
    else gripStep(this, dt);
    this.syncPose();
    this.body.setNextKinematicTranslation(this.pos);
    this.body.setNextKinematicRotation(this.rot);
    this.telemetry();
  }

  /** Gear requests from the driver, auto reverse (hold brake at a standstill), pedal swap in reverse. */
  private pedalsAndGears(dt: number) {
    const gb = this.gearbox, inp = this.input;
    const [fx, fz] = this.fwd(), vF = this.vx * fx + this.vz * fz;
    let thr = clamp(inp.throttle, 0, 1), brk = clamp(inp.brake, 0, 1);
    if (this.settings.autoShift) {
      if (gb.target >= 1 && Math.abs(vF) < 0.8 && brk > 0.5 && thr < 0.05) {
        this.revTimer += dt;
        if (this.revTimer > 0.35) { gb.request(-1); this.revTimer = 0; }
      } else if (gb.target === -1 && vF > -0.8 && thr > 0.5 && brk < 0.05) {
        this.revTimer += dt;
        if (this.revTimer > 0.2) { gb.request(1); this.revTimer = 0; }
      } else this.revTimer = 0;
      if (gb.target === -1) { const t = thr; thr = brk; brk = t; }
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
    this.thr = thr; this.brk = brk;
  }

  /** Shared automatic upshift / downshift on road-speed rpm (grip and drift models). */
  autoShift(thr: number, sliding: boolean) {
    const gb = this.gearbox, es = this.spec.engine;
    if (!this.settings.autoShift || gb.shifting || gb.gear < 1 || (this.m.shiftCd ?? 0) > 0) return;
    const [fx, fz] = this.fwd(), vF = this.vx * fx + this.vz * fz;
    const rr = this.corners[2].radius;
    const rpmAt = (g: number) => (Math.max(0, vF) / rr) * gb.ratioOf(g) * RPM_K;
    const cur = Math.max(rpmAt(gb.gear), this.engine.rpm * 0.9);
    // coasting / sliding: hold the gear high (no hunting); on power shift near the redline
    const up = thr > 0.6 || thr < 0.05 || sliding ? es.redline * 0.96 : es.redline * 0.74;
    if (cur > up && gb.gear < Math.min(gb.top, this.gearLimit)) { gb.request(gb.gear + 1, this.gearLimit); this.m.shiftCd = 0.5; return; }
    if (gb.gear > 1 && !sliding) {
      const span = es.redline - es.idleRpm;
      const down = es.idleRpm + span * (this.brk > 0.2 ? 0.5 : thr > 0.6 ? 0.4 : thr < 0.05 && vF > 12 ? 0.58 : 0.25);
      if (rpmAt(gb.gear) < down && rpmAt(gb.gear - 1) < es.redline * (thr < 0.05 ? 0.86 : 0.9)) { gb.request(gb.gear - 1); this.m.shiftCd = 0.4; }
    }
  }

  private syncPose() {
    set(this.pos, this.x, this.y, this.z);
    set(this.vel, this.vx, this.vy, this.vz);
    // q = yaw about +Y · nose-up (−X rotation) · left-side-down (−Z rotation)
    const cy = Math.cos(this.yaw / 2), sy = Math.sin(this.yaw / 2);
    const cp = Math.cos(-this.pitch / 2), sp = Math.sin(-this.pitch / 2);
    const cr = Math.cos(-this.roll / 2), sr = Math.sin(-this.roll / 2);
    // qY * qX
    const ax = cy * sp, ay = sy * cp, az = -sy * sp, aw = cy * cp;
    // (qY qX) * qZ
    const q = this.rot;
    q.x = ax * cr + ay * sr;
    q.y = ay * cr - ax * sr;
    q.z = aw * sr + az * cr;
    q.w = aw * cr - az * sr;
  }

  private telemetry() {
    const t = this.tel, s = this.spec, gb = this.gearbox;
    const [fx, fz] = this.fwd(), lx = fz, lz = -fx;
    const vF = this.vx * fx + this.vz * fz, vL = this.vx * lx + this.vz * lz;
    t.speed = vF;
    t.rpm = this.engine.rpm;
    t.gear = gb.shifting ? gb.target : gb.gear;
    t.boost = this.engine.boost;
    t.throttle = this.engine.throttle;
    t.brake = this.brk;
    t.clutch = this.clutchEngage;
    t.steerDeg = ((this.corners[0].steer + this.corners[1].steer) / 2) * (180 / Math.PI);
    t.yawRate = this.r;
    t.betaDeg = Math.abs(vF) > 3 ? (Math.atan2(vL, Math.abs(vF)) * 180) / Math.PI : 0;
    t.overRev = t.rpm > s.engine.limiter * 1.04;
    let aF = 0, aR = 0;
    for (let i = 0; i < 4; i++) {
      const c = this.corners[i];
      t.load[i] = c.load;
      t.kappa[i] = c.kappa;
      t.alphaDeg[i] = (c.alpha * 180) / Math.PI;
      const T = (i < 2 ? s.front : s.rear).tire; // combined slip over peak: what the AIs feel
      t.rho[i] = c.load > 0 ? Math.hypot(c.kappa / T.peakSlip, Math.tan(c.alpha) / Math.tan((T.peakAngle * Math.PI) / 180)) : 0;
      t.comp[i] = c.comp;
      t.surface[i] = c.load > 0 ? c.surface.name : 'air';
      t.wheelRpm[i] = c.omega * RPM_K;
      if (i < 2) aF += Math.abs(c.alpha) / 2; else aR += Math.abs(c.alpha) / 2;
    }
    const pk = (s.front.tire.peakAngle * Math.PI) / 180;
    t.balance = ARCADE || Math.abs(vF) < 5 ? 'neutral' : aF > pk * 1.15 && aF > aR * 1.3 ? 'under' : aR > pk * 1.15 && aR > aF * 1.2 ? 'over' : 'neutral';
    this.m.shiftCd = Math.max(0, (this.m.shiftCd ?? 0) - this.world.dt);
  }

  /** Walls and other cars, from Rapier's contact pass at the pose sent last step. */
  postPhysics(dt: number) {
    const W = this.world.world, col = this.body.collider(0);
    W.contactPairsWith(col, (o) => {
      if (this.world.ground.has(o.handle)) return;
      const other = this.world.cars.get(o.handle);
      if (other && other.id < this.id) return; // the pair is resolved once, by the lower id
      const par = o.parent();
      if (!other && par && !par.isFixed()) return; // cones: Rapier pushes them
      W.contactPair(col, o, (m, flip) => {
        const n = m.normal();
        let nx = flip ? n.x : -n.x, nz = flip ? n.z : -n.z;
        const ny = n.y;
        if (Math.abs(ny) > 0.6) return; // ground / ceiling: the wheels handle height
        let depth = 0;
        for (let i = 0; i < m.numContacts(); i++) depth = Math.max(depth, -m.contactDist(i));
        if (depth <= 0) return;
        const h = Math.hypot(nx, nz);
        nx /= h; nz /= h;
        if (other) this.hitCar(other, nx, nz, depth, dt);
        else this.hitWall(nx, nz, depth, dt);
      });
    });
    set(this.pos, this.x, this.y, this.z);
    // smoothed accelerations for display / g tests
    const [fx, fz] = this.fwd(), lx = fz, lz = -fx;
    const ax = (this.vx - this.velPrev.x) / dt, az = (this.vz - this.velPrev.z) / dt;
    const k = Math.min(1, dt * 12);
    this.tel.lonG += ((ax * fx + az * fz) / 9.81 - this.tel.lonG) * k;
    this.tel.latG += ((ax * lx + az * lz) / 9.81 - this.tel.latG) * k;
    set(this.velPrev, this.vx, this.vy, this.vz);
  }

  /** (nx, nz): unit push out of the wall. Rapier's contact lags one step: add the motion since. */
  private hitWall(nx: number, nz: number, depth: number, dt: number) {
    const s = this.spec, [fx, fz] = this.fwd(), lx = fz, lz = -fx;
    // contact point: the body corner deepest toward the wall
    const hl = s.body.length / 2, hw = s.body.width / 2;
    const sf = -Math.sign(fx * nx + fz * nz), sl = -Math.sign(lx * nx + lz * nz);
    const rx = fx * hl * sf * 0.85 + lx * hw * sl, rz = fz * hl * sf * 0.85 + lz * hw * sl;
    if (ARCADE) { // slide along the wall: only the push into it goes, the nose turns parallel to it
      const vc = this.vx * nx + this.vz * nz;
      this.x += nx * Math.min(0.5, depth + Math.max(0, -vc) * dt); this.z += nz * Math.min(0.5, depth + Math.max(0, -vc) * dt);
      if (vc >= 0) return;
      const keep = 1 - Math.min(0.25, -vc * 0.015); // a hard hit still costs a little speed
      this.vx = (this.vx - vc * nx * 1.1) * keep; this.vz = (this.vz - vc * nz * 1.1) * keep;
      const d = Math.sign(-nz * fx + nx * fz) || 1, tgt = Math.atan2(-nz * d, nx * d);
      const diff = Math.atan2(Math.sin(tgt - this.yaw), Math.cos(tgt - this.yaw));
      if (Math.abs(diff) < 1.3) this.yaw += diff * Math.min(1, dt * 10);
      this.r *= 0.5;
      this.impact = Math.max(this.impact, -vc);
      return;
    }
    const pvx = this.vx + this.r * rz, pvz = this.vz - this.r * rx;
    const vn = pvx * nx + pvz * nz;
    const push = Math.min(0.5, depth + Math.max(0, -vn) * dt);
    this.x += nx * push; this.z += nz * push;
    if (vn >= 0) return;
    const I = s.mass * s.gyration[1] ** 2, rn = rz * nx - rx * nz;
    const j = (-(1 + 0.25) * vn) / (1 / s.mass + (rn * rn) / I);
    this.vx += (j * nx) / s.mass; this.vz += (j * nz) / s.mass; this.r += (j * rn) / I;
    // friction along the wall (scrape)
    const tx = -nz, tz = nx, vt = pvx * tx + pvz * tz, jt = clamp(-vt * s.mass * 0.35, -0.5 * j, 0.5 * j);
    this.vx += (jt * tx) / s.mass; this.vz += (jt * tz) / s.mass;
    this.impact = Math.max(this.impact, -vn);
  }

  /** (nx, nz): unit push for this car (the other is pushed the other way). */
  private hitCar(o: VehiclePhysics, nx: number, nz: number, depth: number, dt: number) {
    const m1 = this.spec.mass, m2 = o.spec.mass;
    const vn = (this.vx - o.vx) * nx + (this.vz - o.vz) * nz;
    const push = Math.min(0.5, depth + Math.max(0, -vn) * dt) / 2;
    this.x += nx * push; this.z += nz * push;
    o.x -= nx * push; o.z -= nz * push;
    if (vn >= 0) return;
    const j = (-(1 + 0.3) * vn) / (1 / m1 + 1 / m2);
    this.vx += (j * nx) / m1; this.vz += (j * nz) / m1;
    o.vx -= (j * nx) / m2; o.vz -= (j * nz) / m2;
    this.impact = Math.max(this.impact, -vn);
    o.impact = Math.max(o.impact, -vn);
  }
}
