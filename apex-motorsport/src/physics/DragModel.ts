// Drag model (drag strip): the Demon 170 dyno simulator's drivetrain (3d-models/demon-170/src/sim:
// EngineController + VehiclePhysicsController), driving the car down the strip instead of the
// rollers. Coupled engine / drivetrain integration at 1 kHz sub-steps:
//  * engine: throttle plate (driver, or the idle controller when it asks for more), manifold
//    pressure from vacuum to boost, combustion torque from the car's curve, friction + pumping,
//    rev limiter with hysteresis, deceleration fuel cut; the crank speed is integrated here
//  * automatic (auto shift on): torque converter (pump on the crank, turbine on the gearbox,
//    torque multiplication up to 2:1 at stall) and the dyno's shift logic on road speed, so a
//    burnout doesn't run through the gears; torque handover during a shift
//  * manual (H-pattern): a dry clutch with a torque capacity (slips on the launch, locks when
//    synced); the auto clutch feeds it in from the launch rpm
//  * driven tyres: longitudinal force from slip ratio, load from the car's weight transfer
//  * brakes: line lock (front only) with brake + throttle at a standstill, auto hold at rest
//    with the converter, ABS on the driven axle
// Steering is the drift model's grip bicycle (the strip is straight).
import { clamp } from './math';
import { interpCurve, RPM } from './Powertrain';
import type { VehiclePhysics } from './VehiclePhysics';
import { ARCADE, ARCADE_TORQUE, rideOnGround } from './DriftModel';

const H = 1 / 1000, G = 9.81;
const smooth = (e0: number, e1: number, x: number) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

/** x' = (net − brake·sign)/I with a brake that holds x at zero (no sign flip from the brake alone) */
function integrateBraked(x: number, net: number, brake: number, I: number, h: number) {
  if (Math.abs(x) < 1e-3 && Math.abs(net) <= brake) return 0;
  const dir = x > 1e-3 ? 1 : x < -1e-3 ? -1 : Math.sign(net);
  const nx = x + ((net - brake * dir) / I) * h;
  return dir > 0 ? Math.max(0, nx) : dir < 0 ? Math.min(0, nx) : nx;
}

export function dragStep(car: VehiclePhysics, dt: number) {
  const s = car.spec, M = car.m, gb = car.gearbox, E = car.engine, inp = car.input;
  const conv = car.settings.autoShift;
  // pedals: ~0.15 s to the floor, ~0.1 s back (the dyno's pedal travel)
  for (const k of ['thr', 'brk'] as const) {
    const key = k === 'thr' ? 'pThr' : 'pBrk', t = car[k], p = M[key] ?? 0, rate = t > p ? 7 : 10;
    M[key] = p + clamp(t - p, -rate * dt, rate * dt);
  }
  // idle target: fast idle right after the start, settling to the warm idle
  M.run = (M.run ?? 0) + dt;
  E.update(dt, Math.max(M.pThr, 0.02)); // throttle body lag + turbo / blower boost
  if (conv) convShift(car, dt); else gb.update(dt);
  const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw);
  const vf0 = car.vx * fx + car.vz * fz;
  if (M.v === undefined) { M.v = vf0; M.wd = vf0 / drivenRadius(car); }
  M.v = vf0; // walls / cars may have changed it
  let n = Math.min(80, Math.ceil(dt / H));
  const h = dt / n;
  while (n--) step(car, h, conv);
  // filtered acceleration (weight transfer next step)
  const a = (M.v - vf0) / Math.max(dt, 1e-4);
  M.acc = (M.acc ?? 0) + (a - (M.acc ?? 0)) * (1 - Math.exp(-dt / 0.08));

  // ---- lateral: kinematic bicycle with a speed-sensitive lock and lateral friction (drift model's grip mode)
  const lx = fz, lz = -fx;
  let vl = car.vx * lx + car.vz * lz;
  const vf = M.v;
  const steer = clamp(inp.steer, -1, 1);
  const muLat = s.rear.tire.mu * (s.rear.tire.latMu ?? 1) * car.corners[2].surface.mu;
  const maxA = s.steering.maxAngle * (Math.PI / 180);
  let delta = clamp(steer * (s.steering.wheelLock / car.setup.steeringRatio) * (Math.PI / 180), -maxA, maxA);
  if (Math.abs(vf) > 0.1) { const g = Math.atan((s.wheelbase * muLat * G) / (vf * vf)); delta = clamp(delta, -g, g); }
  const yaw = (vf / s.wheelbase) * Math.tan(delta);
  const st = muLat * G * dt;
  vl = Math.abs(vl) <= st ? 0 : vl - Math.sign(vl) * st;
  car.r = yaw;
  car.yaw += yaw * dt;
  const nfx = Math.sin(car.yaw), nfz = Math.cos(car.yaw);
  car.vx = nfx * vf + nfz * vl;
  car.vz = nfz * vf - nfx * vl;
  car.x += car.vx * dt;
  car.z += car.vz * dt;
  rideOnGround(car, dt, M.acc, yaw * vf);
  // wheels
  const driven = car.drivenMask();
  for (let i = 0; i < 4; i++) {
    const w = car.corners[i];
    w.steer = i < 2 ? delta : 0;
    w.omega = driven[i] ? M.wd : vf / w.radius;
    w.kappa = driven[i] ? M.kappa : 0;
    w.alpha = 0;
    w.spin += w.omega * dt;
    w.load = driven[i] ? M.Nd / Math.max(1, driven.filter(Boolean).length) : (M.Nu ?? 0) / 2;
  }
  car.assists.tcsActive = (M.tc ?? 1) < 0.98;
}

const drivenRadius = (car: VehiclePhysics) => car.corners[car.spec.drive.layout === 'FWD' ? 0 : 2].radius;

/** The dyno's automatic: shift on road-speed rpm, ratio swaps mid-shift. */
function convShift(car: VehiclePhysics, dt: number) {
  const gb = car.gearbox, M = car.m, es = car.spec.engine;
  if (gb.shiftT > 0) {
    gb.shiftT -= dt;
    if (gb.shiftT <= (M.shiftDur ?? 0.2) / 2 && gb.gear !== gb.target) gb.gear = gb.target;
    if (gb.shiftT <= 0) gb.shiftT = 0;
    return;
  }
  if (gb.target < 1) { gb.gear = gb.target; return; } // reverse / neutral picked by the driver
  const thr = M.pThr ?? 0, r = es.limiter; // the dyno's points over its 6500 rpm limiter
  const rpmAt = (g: number) => ((M.v ?? 0) / drivenRadius(car)) * gb.ratioOf(g) * RPM;
  const up = r * (0.26 + 0.66 * thr ** 1.2), down = r * (0.16 + 0.4 * thr);
  M.onLim = E_lim(car) ? (M.onLim ?? 0) + dt : 0;
  let to = gb.gear;
  const top = Math.min(gb.top, car.gearLimit);
  if (gb.gear < top && ((rpmAt(gb.gear) > up && car.engine.rpm > up * 0.95) || (M.onLim > 0.1 && rpmAt(gb.gear) > r * 0.8))) to = gb.gear + 1;
  else if (gb.gear > 1 && rpmAt(gb.gear) < down && rpmAt(gb.gear - 1) < r * 0.92) to = gb.gear - 1;
  if (to !== gb.gear) {
    M.shiftDur = to > gb.gear ? 0.24 - 0.08 * thr : 0.3;
    gb.lastShift = to > gb.gear ? 'up' : 'down';
    gb.target = to; gb.shiftT = M.shiftDur;
  }
}
const E_lim = (car: VehiclePhysics) => car.m.lim === 1;

function step(car: VehiclePhysics, h: number, conv: boolean) {
  const s = car.spec, M = car.m, gb = car.gearbox, E = car.engine, es = s.engine, inp = car.input;
  const thr = M.pThr ?? 0, brk = M.pBrk ?? 0;
  const lay = s.drive.layout, rr = drivenRadius(car);
  const ratio = conv ? gb.ratioOf(gb.gear) : gb.ratio();
  const drive = ratio !== 0;
  let we = E.omega, wd = M.wd ?? 0, v = M.v ?? 0;
  const rpm = we * RPM;

  // ---- engine: throttle plate, manifold pressure, fuel cut, torque
  let idleCmd = 0;
  const idleTarget = es.idleRpm + 500 * Math.exp(-(M.run ?? 0) / 2.2);
  {
    const err = idleTarget - rpm;
    M.idleI = clamp((M.idleI ?? 0.06) + err * h * 0.00012, -0.05, 0.12);
    idleCmd = clamp(err * 0.0005 + M.idleI + 0.03, 0, 0.25);
  }
  const plate = Math.max(thr, idleCmd);
  const mapT = 0.28 + 0.72 * Math.min(1, plate / 0.45) ** 0.7 + smooth(0.35, 1, plate) * E.boost;
  M.map = (M.map ?? 1) + (mapT - (M.map ?? 1)) * (1 - Math.exp(-h / (mapT > (M.map ?? 1) ? 0.07 : 0.12)));
  if (rpm > es.limiter) M.lim = 1; else if (rpm < es.limiter - 250) M.lim = 0;
  const decelCut = thr < 0.02 && rpm > es.idleRpm + 800 && (M.run ?? 0) > 1.5;
  const twoStep = car.launchRpm > 0 && rpm > car.launchRpm;
  const fuelCut = M.lim === 1 || decelCut || twoStep || (gb.shifting && !conv && gb.lastShift === 'up');
  const bFull = 1 + E.boost;
  let gross = interpCurve(es.torqueCurve, Math.max(rpm, es.idleRpm * 0.6)) * (ARCADE ? ARCADE_TORQUE : 1);
  if (es.turbo) gross *= 1 + E.boost * es.turbo.boostGain;
  if (es.supercharger) gross *= 1 + E.boost * es.supercharger.boostGain;
  const load = clamp((M.map - 0.25) / (bFull - 0.25), 0, 1.1);
  const Tcomb = fuelCut ? 0 : gross * load * (M.tc ?? 1);
  const fric = we > 0.01 ? es.friction + (es.engineBrake - es.friction) * Math.min(1, rpm / es.limiter) : 0;

  // ---- loads: weight transfer from the filtered acceleration
  const m = s.mass, dz = (m * (M.acc ?? 0) * s.cgHeight) / s.wheelbase;
  const Nr = m * G * (1 - s.frontWeight) + dz, Nf = m * G * s.frontWeight - dz;
  const Nd = lay === 'RWD' ? Nr : lay === 'FWD' ? Nf : Nr + Nf, Nu = lay === 'RWD' ? Nf : lay === 'FWD' ? Nr : 0;
  M.Nd = Nd; M.Nu = Nu;

  // ---- driven tyres: Fx from slip ratio (peak at the tyre's peak slip)
  const T = (lay === 'FWD' ? s.front : s.rear).tire, axle = lay === 'FWD' ? 0 : 1;
  const p = car.setup.pressure[axle], dp = (p - T.optPressure) / T.optPressure;
  const surf = car.corners[lay === 'FWD' ? 0 : 2].surface.mu;
  // arcade MVP: tyres that hook up (×3 grip: no wheelspin, every launch is clean)
  const mu = (ARCADE ? 3 : 1) * T.mu * surf * (1 - T.pressureSens * dp * dp) * clamp(1 - T.loadSens * (Nd / (lay === 'AWD' ? 4 : 2) / T.nominalLoad - 1), 0.7, 1.15);
  const slipV = wd * rr - v;
  const kappa = slipV / Math.max(Math.abs(v), 2.5);
  const Bk = 1.496 / T.peakSlip;
  const Fx = Nd * mu * Math.sin(1.6 * Math.atan(Bk * kappa));
  M.kappa = kappa;
  // traction control: trims engine torque above ~1.5× peak slip, except in a line-lock burnout
  // staged with the converter (holdClutch): a trans-brake — all brakes on, no line lock
  const lineLock = lay === 'RWD' && !(conv && car.holdClutch) && brk > 0.25 && thr > 0.15 && v < 1.5;
  if (car.settings.tcs) M.tc = lineLock || kappa < T.peakSlip * 1.4 ? Math.min(1, (M.tc ?? 1) + h * 2.5) : Math.max(0.15, (M.tc ?? 1) - h * 6);
  else M.tc = 1;

  // ---- engine ↔ drivetrain coupling
  const Iw = (lay === 'AWD' ? 2 * (s.front.tire.inertia + s.rear.tire.inertia) : 2 * T.inertia) + s.gearbox.shaftInertia * ratio * ratio;
  const eff = s.gearbox.efficiency;
  let Tw = 0; // torque into the driven wheels
  let Tload = 0; // torque the drivetrain takes from the crank
  if (conv && drive) {
    // lockup clutch from 2nd gear (the dyno's converter never locks: ~30 % slip at full power)
    // ponytail: lockup = an 8× tighter converter; a slipping lockup clutch with its own capacity if it ever matters
    const wt = wd * ratio, K = convK(car) * (gb.gear >= 2 && gb.shiftT <= 0 ? 8 : 1);
    const Tp = K * we * (we - wt);
    const sr = we > 1 ? wt / we : 1;
    let Tt = Tp > 0 ? Tp * (1 + Math.max(0, 1 - sr / 0.85)) : Tp;
    if (gb.shiftT > 0) Tt *= 1 - 0.7 * Math.sin(Math.PI * (1 - gb.shiftT / (M.shiftDur ?? 0.2)));
    Tload = Tp; Tw = Tt * ratio * eff;
    car.clutchEngage = clamp(sr, 0, 1);
  } else if (drive) {
    // dry clutch: capacity from the pedal / the auto clutch's launch logic
    let cap = s.clutchTorque;
    if (!car.settings.autoClutch) cap *= 1 - clamp(inp.clutch, 0, 1);
    else if (car.holdClutch || inp.handbrake > 0.3) cap = 0;
    else {
      const side = Math.abs((v / rr) * ratio * RPM);
      if (side < es.idleRpm + 350) M.launching = 1;
      if (M.launching) {
        if (thr > 0.03) {
          const target = car.launchRpm > 0 ? car.launchRpm : es.idleRpm + 300 + thr * 0.42 * (es.redline - es.idleRpm);
          M.launchT = Math.max(M.launchT || 0, target); // never drops during a launch (the pedal ramps in)
          const g = clamp((rpm - M.launchT) / 600 + 1, 0, 1.6);
          cap = Math.min(cap, Math.max(30, gross * load) * g);
        } else cap = side > es.idleRpm * 0.9 ? cap : 0;
        if (Math.abs(wd * ratio * RPM) > es.idleRpm + 350 && Math.abs(rpm - Math.abs(wd * ratio * RPM)) < 250) { M.launching = 0; M.launchT = 0; }
      }
      if (Math.abs(wd * ratio * RPM) < es.idleRpm * 0.8 && !M.launching) cap = 0; // anti-stall
    }
    const wg = wd * ratio, slip = we - wg, Te = Tcomb - fric;
    // locked if the torque needed to keep both together fits in the capacity
    const Ie = es.inertia;
    const alphaW = (Te * ratio * eff - Fx * rr) / (Iw + Ie * ratio * ratio);
    const Treq = Te - Ie * alphaW * ratio;
    if (Math.abs(slip) < 2 && Math.abs(Treq) <= cap) { Tload = Treq; Tw = Treq * ratio * eff; M.locked = 1; }
    else { const Tc = cap * Math.sign(slip || Te); Tload = Tc; Tw = Tc * ratio * (Tc > 0 ? eff : 1); M.locked = 0; }
    car.clutchEngage = cap > 0 ? (M.locked ? 1 : 0.5) : 0;
  } else {
    Tload = 0.0006 * we * we; // converter churning / gearbox drag in neutral
    car.clutchEngage = 0;
  }

  // ---- brakes: line lock (front only) / auto hold (converter at rest) / ABS on the driven axle
  const hold = conv && drive && thr < 0.02 && Math.abs(v) < 0.3 && brk < 0.05;
  const brakeK = s.front.brakeTorque + s.rear.brakeTorque, bias = car.setup.brakeBias;
  const holdF = hold ? 0.6 : 0;
  const bDriven = lay === 'FWD' ? bias : lay === 'RWD' ? 1 - bias : 1;
  let Tbr = (lineLock ? 0 : Math.max(brk, holdF)) * brakeK * bDriven + (lay !== 'FWD' ? clamp(inp.handbrake, 0, 1) * 2 * s.handbrakeTorque : 0);
  if (Math.abs(v) > 1 && car.settings.abs) Tbr = Math.min(Tbr, 0.9 * mu * Nd * rr);
  const Fub = lay === 'AWD' ? 0 : Math.min(Math.max(brk, holdF, lineLock ? 1 : 0) * brakeK * (1 - bDriven) / (lay === 'RWD' ? s.front.tire.radius : s.rear.tire.radius), 1.1 * Nu * surf);

  // ---- integrate: crank, driven wheels, the car
  E.omega = Math.max(es.idleRpm * 0.5 / RPM, we + ((Tcomb - fric - Tload) / es.inertia) * h); // ponytail: no stalling (a stalled launch is an annoyance, not a lesson)
  const dir = ratio < 0 ? -1 : 1;
  wd = integrateBraked(wd, Tw - Fx * rr, Tbr, Iw, h);
  if (dir > 0 && wd < 0 && v >= 0) wd = 0;
  const grade = gradeF(car);
  const Fres = (0.012 * m * G + 0.5 * 1.2 * s.aero.cdA * v * v) * Math.sign(v) + m * G * grade;
  v = integrateBraked(v, Fx - Fres, Fub, m, h);
  M.wd = wd; M.v = v;
  if (M.locked && !conv && drive) E.omega = Math.max(es.idleRpm * 0.5 / RPM, Math.abs(wd * ratio));
  E.netTorque(fuelCut ? 1 : 0);
  E.torque = Tcomb - fric;
  E.cut = M.lim === 1 || twoStep;
}

/** converter: stall ≈ 55 % of the redline at the engine's peak torque (Demon: 3400 rpm, 1281 Nm) */
function convK(car: VehiclePhysics) {
  if (car.m.K) return car.m.K;
  const es = car.spec.engine;
  let peak = 0;
  for (const [, t] of es.torqueCurve) peak = Math.max(peak, t);
  const boost = es.turbo ? es.turbo.maxBoost * es.turbo.boostGain : es.supercharger ? es.supercharger.maxBoost * es.supercharger.boostGain : 0;
  const ws = (clamp(0.55 * es.redline, 2600, 4400) / RPM);
  return (car.m.K = (peak * (1 + boost * 0.6)) / (ws * ws));
}

function gradeF(car: VehiclePhysics) {
  const ws = car.corners;
  return ws[0].contact && ws[2].contact ? ((ws[0].gy + ws[1].gy) - (ws[2].gy + ws[3].gy)) / 2 / car.spec.wheelbase : 0;
}
