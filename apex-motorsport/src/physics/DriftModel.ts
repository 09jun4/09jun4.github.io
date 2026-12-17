// Drift model (parking-garage drift): Track Master's drift-race physics (drift/js/physics.js,
// itself the Circuit Racer car), on the APEX car data and the garage's ramps.
// The car carries a world velocity independent of its heading. In grip mode a kinematic bicycle
// with a speed-sensitive lock steers it and lateral friction removes sideways speed. With the
// handbrake held while steering, the path turns at DRIFT_TURN_ACCEL × μg, each unit of turning
// costs speed, and the body swings out to steer × DRIFT_MAX_SLIP_ANGLE. Releasing the steer key
// doesn't end the drift at once: the lock eases back, so taps trim the angle.
// Gravity along the ramps comes from the ground under the wheels; walls and other cars are
// resolved by VehiclePhysics from Rapier's contacts (bounce + scrape).
import { clamp } from './math';
import { interpCurve, RPM } from './Powertrain';
import type { VehiclePhysics } from './VehiclePhysics';

// Circuit Racer base values (config.js) and its global handling boosts. DRIFT_SPEED_COST was 0.45:
// a held drift then bled ~9 m/s², more than any engine gives back, so the throttle did nothing.
const P = {
  // TORQUE_BOOST was 1.6 in Circuit Racer (its made-up car data); APEX cars carry real torque curves
  TORQUE_BOOST: 1.0, GRIP: 1.15 * 1.3, LATERAL_GRIP: 1.0, MAX_STEER: 0.5, STEER_GRIP_TARGET: 1.0,
  STEER_RESPONSE_RATE: 5.0 * 1.6, STEER_RETURN_RATE: 14.0,
  DRIFT_STEER_START: 0.3, DRIFT_STEER_RATE: 1.4, DRIFT_STEER_RETURN: 2.2,
  DRIFT_MIN_SPEED: 8, DRIFT_TURN_ACCEL: 1.8, DRIFT_MAX_TURN_RATE: 2.0, DRIFT_SPEED_COST: 0.1,
  DRIFT_MAX_SLIP_ANGLE: 0.6, DRIFT_YAW_GAIN: 5.0, SLIDE_ALIGN_RATE: 4.0, SLIDE_ALIGN_DEADBAND: 0.05,
  MAX_BRAKE_DECEL: 8, ROLLING_RESISTANCE: 0.015, HANDBRAKE_DECEL: 4.5,
};
const G = 9.81;
// MVP arcade handling (every event except the drag strip runs this model): no wheelspin, speed is
// kept through turns, the lock is clamped to the grip (no understeer push), quicker and bigger drifts.
// ponytail: the realistic models (GripModel: wheelspin, under/oversteer, aids) stay in the code and
// in the tests; set ARCADE = false here and in VehiclePhysics to drive them again.
export const ARCADE = true;
/** arcade: every engine makes this many times its real torque (a faster race) */
export const ARCADE_TORQUE = 2;
const A = ARCADE
  ? {
      // grip: ~2.4 g in corners, the wheel follows the input in proportion to that limit (no under/oversteer);
      // brakes: 100→0 km/h in ~1.2 s
      TORQUE_BOOST: ARCADE_TORQUE, STEER_GRIP_TARGET: 2.2, MAX_BRAKE_DECEL: 28, STEER_RESPONSE_RATE: 14, DRIFT_MIN_SPEED: 5,
      // handbrake drift: turns the path ~3× harder (90° in 1 s at 95 km/h) than grip steering, the lock builds up
      DRIFT_STEER_START: 0.9, DRIFT_STEER_RATE: 4, DRIFT_STEER_RETURN: 4, DRIFT_TURN_ACCEL: 3.1, DRIFT_MAX_TURN_RATE: 3, DRIFT_MAX_SLIP_ANGLE: 0.5,
      SLIDE_ALIGN_RATE: 9, // let go of the steering and the nose snaps back onto the path
    }
  : {};
Object.assign(P, A);

/** Cornering limit of the arcade grip mode on tarmac (m/s²): the AI's speed profile */
export function arcadeLatAccel(s: VehiclePhysics['spec']) {
  return P.STEER_GRIP_TARGET * P.GRIP * clamp((s.rear.tire.mu * (s.rear.tire.latMu ?? 1)) / 1.12, 0.8, 1.15) * G;
}
export const ARCADE_BRAKE = P.MAX_BRAKE_DECEL;

/** Sideways acceleration a full-lock drift turns the path at (m/s²): the drift AI's feed-forward */
export function driftTurnAccel(car: VehiclePhysics) {
  const s = car.spec, surf = car.corners[2].surface.mu;
  const mu = P.GRIP * clamp((s.rear.tire.mu * (s.rear.tire.latMu ?? 1)) / 1.12, 0.8, 1.15) * (surf >= 0.9 ? 1 : surf);
  return P.DRIFT_TURN_ACCEL * mu * G;
}

/** Grip-mode road-wheel angle at full input (rad) at forward speed vf: the lock, or less where the grip runs out */
export function gripLock(car: VehiclePhysics, vf = car.tel.speed) {
  const s = car.spec, mu = driftTurnAccel(car) / (P.DRIFT_TURN_ACCEL * G);
  const lock = Math.min(P.MAX_STEER, (s.steering.wheelLock / car.setup.steeringRatio) * (Math.PI / 180));
  return Math.abs(vf) > 0.1 ? Math.min(lock, Math.atan((s.wheelbase * P.STEER_GRIP_TARGET * mu * G) / (vf * vf))) : lock;
}

export function driftStep(car: VehiclePhysics, dt: number) {
  const s = car.spec, E = car.engine, gb = car.gearbox, es = s.engine, M = car.m, inp = car.input;
  const fx = Math.sin(car.yaw), fz = Math.cos(car.yaw), lx = fz, lz = -fx;
  let vf = car.vx * fx + car.vz * fz, vl = car.vx * lx + car.vz * lz;
  const speed = Math.hypot(car.vx, car.vz);
  const thr = car.thr, brk = car.brk, hb = inp.handbrake > 0.3 ? 1 : 0;
  const steerIn = clamp(inp.steer, -1, 1);
  // grip: the car's rear tyres on this surface, around Circuit Racer's tarmac value
  const mu = driftTurnAccel(car) / (P.DRIFT_TURN_ACCEL * G);

  // ---- drift state
  const wasDrifting = M.drifting === 1;
  let steer = M.steer ?? 0;
  // the handbrake starts a drift; once it's going, throttle + lock keep it (no need to hold the handbrake)
  const drifting = (hb > 0 ? steerIn !== 0 || (wasDrifting && Math.abs(steer) > 0.05) : wasDrifting && thr > 0.3 && steerIn !== 0)
    && speed > P.DRIFT_MIN_SPEED && gb.gear >= 0;
  if (drifting && !wasDrifting) steer = clamp(steer, -P.DRIFT_STEER_START, P.DRIFT_STEER_START);
  M.drifting = drifting ? 1 : 0;

  // ---- gearbox (Circuit Racer's automatic) and longitudinal force
  gb.update(dt);
  const R = car.corners[2].radius;
  const ratio = gb.ratio();
  let rpm = ratio !== 0 ? clamp((Math.abs(vf) / R) * Math.abs(ratio) * RPM, es.idleRpm, es.limiter) : E.rpm;
  if (car.settings.autoShift && !gb.shifting && gb.gear >= 1 && (M.shiftCd ?? 0) <= 0) {
    const r = gb.ratios;
    if (rpm > es.redline - 250 && gb.gear < Math.min(r.length, car.gearLimit)) { gb.request(gb.gear + 1, car.gearLimit); M.shiftCd = 0.4; }
    else if (gb.gear > 1 && rpm < es.idleRpm + 0.38 * (es.redline - es.idleRpm) && (rpm * r[gb.gear - 2]) / r[gb.gear - 1] < es.redline - 900) { gb.request(gb.gear - 1); M.shiftCd = 0.4; }
  }
  E.update(dt, thr);
  if (ratio === 0) {
    // neutral / mid-shift: the engine revs freely toward the throttle (or the next gear)
    const tgt = gb.shifting && gb.target > 0 ? (Math.abs(vf) / R) * gb.ratioOf(gb.target) * RPM : es.idleRpm + thr * (es.redline - es.idleRpm);
    rpm = E.rpm + (clamp(tgt, es.idleRpm, es.limiter) - E.rpm) * Math.min(1, dt * 10);
  }
  E.omega = rpm / RPM;
  let tq = interpCurve(es.torqueCurve, rpm) * P.TORQUE_BOOST;
  if (es.turbo) tq *= 1 + E.boost * es.turbo.boostGain;
  if (es.supercharger) tq *= 1 + E.boost * es.supercharger.boostGain;
  if (rpm >= es.limiter - 50) tq *= 0.2; // limiter
  const cut = gb.shifting ? 1 : 0;
  E.netTorque(cut);
  const engaged = !car.holdClutch && (car.settings.autoClutch || inp.clutch < 0.5);
  car.clutchEngage = engaged && ratio !== 0 ? 1 : 0;
  let drive = engaged && ratio !== 0 ? ((tq * Math.abs(ratio) * s.gearbox.efficiency) / R) * thr * (1 - cut) * Math.sign(ratio) : 0;
  // traction: the driven tyres can't push harder than their grip (the rest is wheelspin)
  const share = s.drive.layout === 'FWD' ? s.frontWeight : s.drive.layout === 'RWD' ? 1 - s.frontWeight : 1;
  const tract = mu * G * s.mass * Math.min(1, share * 1.25);
  M.spin = !ARCADE && Math.abs(drive) > tract ? 1 : 0;
  if (!ARCADE) drive = clamp(drive, -tract, tract); // arcade: no wheelspin, all the torque drives
  const aeroDrag = 0.5 * 1.2 * s.aero.cdA * vf * Math.abs(vf);
  const roll = Math.abs(vf) > 0.05 ? Math.sign(vf) * P.ROLLING_RESISTANCE * s.mass * G : 0;
  const brkF = Math.abs(vf) > 0.05 ? Math.sign(vf) * brk * P.MAX_BRAKE_DECEL * s.mass : 0;
  let a = (drive - aeroDrag - roll - brkF) / s.mass;
  // gravity along the body: the ramp's grade in the direction the nose points
  const ws = car.corners;
  const gF = ws[0].contact && ws[2].contact ? ((ws[0].gy + ws[1].gy) - (ws[2].gy + ws[3].gy)) / 2 / s.wheelbase : 0;
  a -= G * gF;
  // handbrake without steering: locks the rears and scrubs speed
  if (hb > 0 && !drifting && vf > 0) a -= P.HANDBRAKE_DECEL;
  const vf0 = vf;
  vf += a * dt;
  if (gb.gear >= 0 && vf0 >= 0 && vf < 0 && drive >= 0) vf = 0; // no rolling back through a stop on the brake
  vf = clamp(vf, -8, 120); // reverse is slow

  // ---- steering lock (fixed, gentle rates while drifting: twice as long held = twice the angle)
  const d = steerIn - steer;
  if (drifting) {
    const rate = Math.abs(steerIn) > Math.abs(steer) && steerIn * steer >= 0 ? P.DRIFT_STEER_RATE : P.DRIFT_STEER_RETURN;
    steer += Math.abs(d) <= rate * dt ? d : Math.sign(d) * rate * dt;
  } else {
    const rate = Math.abs(steerIn) < Math.abs(steer) ? P.STEER_RETURN_RATE : P.STEER_RESPONSE_RATE;
    steer += clamp(d, -1, 1) * rate * dt;
  }
  steer = clamp(steer, -1, 1);
  M.steer = steer;

  const slip = speed > 0.5 ? Math.atan2(-vl, Math.max(vf, 0.01)) : 0;
  let yaw: number, lim = gripLock(car, vf);
  if (drifting) {
    // the engine drives the car along its path (the nose points away from it, the push doesn't)
    const sp = Math.max(0, Math.hypot(vf0, vl) + (vf - vf0));
    let turn = 0;
    if (sp > 0.1) turn = Math.min((Math.abs(steer) * P.DRIFT_TURN_ACCEL * mu * G) / sp, P.DRIFT_MAX_TURN_RATE) * Math.sign(steer || 1);
    const ns = Math.max(0, sp - P.DRIFT_SPEED_COST * Math.abs(turn) * sp * dt);
    const k = sp > 0 ? ns / sp : 0;
    const wx = (fx * vf + lx * vl) * k, wz = (fz * vf + lz * vl) * k;
    const c = Math.cos(turn * dt), sn = Math.sin(turn * dt);
    car.vx = wx * c + wz * sn;
    car.vz = -wx * sn + wz * c;
    yaw = turn + (steer * P.DRIFT_MAX_SLIP_ANGLE - slip) * P.DRIFT_YAW_GAIN;
  } else {
    const ang = steer * lim; // full input = the grip limit at this speed: proportional at any speed
    yaw = (vf / s.wheelbase) * Math.tan(ang);
    const ex = Math.abs(slip) - P.SLIDE_ALIGN_DEADBAND;
    if (ex > 0 && vf > 0) yaw -= Math.sign(slip) * ex * P.SLIDE_ALIGN_RATE;
    const st = P.LATERAL_GRIP * mu * G * dt * (ARCADE ? 2.5 : 1);
    const vl0 = vl;
    vl = Math.abs(vl) <= st ? 0 : vl - Math.sign(vl) * st;
    // arcade: the sideways speed turns into forward speed instead of being scrubbed off
    if (ARCADE && vf > 0) vf = Math.sqrt(Math.max(0, vf * vf + vl0 * vl0 - vl * vl));
    car.vx = fx * vf + lx * vl;
    car.vz = fz * vf + lz * vl;
  }
  car.r = yaw;
  car.yaw += yaw * dt;
  car.x += car.vx * dt;
  car.z += car.vz * dt;

  // ---- height and body angles: the plane under the wheels + a little load-transfer lean
  rideOnGround(car, dt, (vf - vf0) / dt, yaw * Math.max(vf, 0));

  // ---- wheels (visual + telemetry)
  for (let i = 0; i < 4; i++) {
    const w = ws[i];
    w.steer = i < 2 ? (drifting ? -slip * 0.9 + steer * 0.15 : steer * lim) : 0;
    const spinUp = (i >= 2) === (s.drive.layout !== 'FWD') && (drifting || M.spin) ? 1.25 : 1;
    w.omega = (vf / w.radius) * (hb && i >= 2 && !drifting ? 0 : spinUp);
    w.spin += w.omega * dt;
    w.kappa = spinUp > 1 ? 0.25 : hb && i >= 2 && vf > 1 ? -1 : 0;
    w.alpha = i < 2 ? 0 : slip;
    w.load = w.contact ? (s.mass * G * (i < 2 ? s.frontWeight : 1 - s.frontWeight)) / 2 : 0;
  }
}

/** Shared by the drift and drag models: height from the ground under the wheels, body pitch and
 *  roll = the ground plane plus a lean from the accelerations (lonA forward, latA left, m/s²). */
// arcade: the car feels heavy — it falls at 2 g and a crest launches it at most 1.5 m/s upward
const G_AIR = ARCADE ? 2 * 9.81 : 9.81, VY_TAKEOFF = ARCADE ? 1.5 : Infinity;

export function rideOnGround(car: VehiclePhysics, dt: number, lonA: number, latA: number) {
  const s = car.spec, ws = car.corners;
  let n = 0, gy = 0;
  for (const w of ws) if (w.contact) { gy += w.gy; n++; }
  if (!n) { car.vy -= G_AIR * dt; car.y += car.vy * dt; return; } // off an edge: fall
  const rh = car.setup.rideHeight, target = gy / n + s.cgHeight + (rh[0] + rh[1]) / 2; // ride height lifts the body
  if (car.y > target + 0.05) { car.vy -= G_AIR * dt; car.y = Math.max(target, car.y + car.vy * dt); }
  else { car.vy = Math.min(VY_TAKEOFF, (target - car.y) / dt * 0.5); car.y = target; }
  const gP = Math.atan(((ws[0].gy + ws[1].gy) - (ws[2].gy + ws[3].gy)) / 2 / s.wheelbase) + Math.atan((rh[0] - rh[1]) / s.wheelbase); // + rake
  const gR = Math.atan(((ws[1].gy + ws[3].gy) - (ws[0].gy + ws[2].gy)) / 2 / s.trackFront);
  // lean from the accelerations (squat, dive, roll), as far as the springs' travel allows: each
  // wheel takes up its share, so the wheels stay on the road and the struts visibly work
  const F = s.front, Rr = s.rear, cF = car.staticComp(0), cR = car.staticComp(1);
  const roomF = Math.min(cF - 0.005, F.travel - F.bumpStop - cF), roomR = Math.min(cR - 0.005, Rr.travel - Rr.bumpStop - cR);
  const limP = Math.min(roomF / ws[0].hp.z, roomR / -ws[2].hp.z), limR = Math.min(roomF, roomR) / (s.trackFront / 2);
  const k = Math.min(1, dt * 8);
  const leanP = clamp(lonA * 0.012, -limP, limP), leanR = clamp(-latA * 0.01, -limR, limR);
  car.pitch += (gP + leanP - car.pitch) * k;
  car.roll += (gR + leanR - car.roll) * k;
  car.m.leanP = car.pitch - gP; car.m.leanR = car.roll - gR; // the lean part (the ground plane tilts the wheels too)
  const lp = Math.sin(car.m.leanP), lr = Math.sin(car.m.leanR);
  for (const w of ws) {
    const ax = w.axle === 0 ? F : Rr;
    w.comp = clamp(car.staticComp(w.axle) - w.hp.z * lp + w.hp.x * lr, 0.005, ax.travel - ax.bumpStop); // nose up = fronts extend
    w.camber = (car.setup.camber[w.axle] * Math.PI) / 180; // static camber (visual)
  }
}
