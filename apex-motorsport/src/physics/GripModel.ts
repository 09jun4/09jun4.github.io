// Grip model (GT race, city sprint, practice): Track Master's rally physics (rally/js/physics.js),
// ported onto the APEX car data and tarmac.
//  * fixed 600 Hz sub-steps
//  * 4 wheels with their own suspension (spring, digressive bump/rebound damper, anti-roll bar,
//    bump stop), load, spin speed, slip ratio and slip angle
//  * tyre force: a magic-formula curve over combined slip (longitudinal + lateral, each over its
//    peak) → never more than the friction ellipse μ·Fz; μ from tyre × surface × pressure × camber,
//    with load sensitivity
//  * body: planar motion (x, z, yaw) + heave, pitch and roll from the springs and the tyre forces
//    acting below the CoG, terrain following on slopes
//  * drivetrain: engine → clutch (slips on a launch) → gearbox → centre coupling (AWD, handbrake
//    opens it) → axle diffs (limited slip) → wheels; engine inertia reflected when engaged
//  * brakes with bias, handbrake, ABS / TCS / ESC acting on wheel torques
//  * drift assist (as in the rally game): while the car slides the front wheels are aimed along
//    the front axle's path and a yaw stabiliser holds the slide angle, so the steering sets the
//    angle instead of fighting a spin
// Differences from the rally original: tarmac surface data from the car's tyres, no rollovers,
// tyre wear and damage are off, aero (drag + downforce) from the car's aero data.
import { aeroForces, type AeroOut } from './Aerodynamics';
import { clamp } from './math';
import { RPM } from './Powertrain';
import type { VehiclePhysics } from './VehiclePhysics';

const H = 1 / 600, G = 9.81;
const DRIVE = 1.15; // driven tyres grip harder pulling than sideways (rally: 1.32 on gravel)
const SLIDE_LOOSE = 0.12; // rear side-grip loss while power-sliding (rally: 0.28 on gravel)
const aero: AeroOut = { drag: 0, front: 0, rear: 0 };
const dt0 = [0, 0, 0, 0], esc = [0, 0, 0, 0], fz = [0, 0, 0, 0];

/** magic-formula shape: peak 1 at s = 1, tail → falloff */
const shapes = new Map<number, [number, number]>();
function shape(falloff: number): [number, number] {
  let v = shapes.get(falloff);
  if (!v) {
    const C = 2 - (2 / Math.PI) * Math.asin(falloff), B = Math.tan(Math.PI / (2 * C));
    shapes.set(falloff, (v = [B, C]));
  }
  return v;
}

export function gripStep(car: VehiclePhysics, dt: number) {
  const n = Math.max(1, Math.round((dt / H) * Math.min(1, car.substeps / 4)));
  const h = dt / n;
  car.engine.update(dt, car.gearbox.shifting && car.gearbox.lastShift === 'down' ? 1 : car.thr);
  car.gearbox.update(dt);
  for (let i = 0; i < n; i++) step(car, h, i === 0);
}

function step(car: VehiclePhysics, dt: number, first: boolean) {
  const s = car.spec, set = car.setup, ws = car.corners, inp = car.input, gb = car.gearbox, E = car.engine, es = s.engine;
  const fx = Math.sin(car.yaw), fzz = Math.cos(car.yaw), lx = fzz, lz = -fx;
  const vLong = car.vx * fx + car.vz * fzz, vLat = car.vx * lx + car.vz * lz;
  const vAbs = Math.abs(vLong), speed = Math.hypot(car.vx, car.vz);
  let thr = car.thr, brk = car.brk, hb = clamp(inp.handbrake, 0, 1);
  const beta = vAbs > 4 ? Math.atan2(vLat, vAbs) : 0;
  const powerSlide = vLong > 4 ? clamp((Math.abs(beta) - 0.1) / 0.2, 0, 1) : 0;
  if (first) car.autoShift(thr, powerSlide > 0.3);

  // ---- steering: road-wheel lock from the car, drift assist, Ackermann, toe
  // steering wheel angle / rack ratio, up to the mechanical road-wheel limit
  const maxA = s.steering.maxAngle * (Math.PI / 180);
  const lock = Math.min(maxA, (s.steering.wheelLock / set.steeringRatio) * (Math.PI / 180));
  const steerIn = clamp(inp.steer, -1, 1);
  let delta = clamp(steerIn * (s.steering.wheelLock / set.steeringRatio) * (Math.PI / 180), -maxA, maxA);
  const slideF = vLong > 4 ? clamp((Math.abs(beta) - 0.06) / 0.2, 0, 1) : 0;
  if (vLong > 4 && slideF > 0) {
    // aim the fronts along the front axle's own path; the player's steering adds slip on top
    const phiF = Math.atan2(vLat + car.r * car.a, vAbs);
    const dPl = steerIn * (lock * (1 - powerSlide) + Math.min(lock, 0.3) * powerSlide);
    delta = clamp(slideF * clamp(phiF, -0.78, 0.78) + dPl, -lock * 1.25, lock * 1.25);
  }
  const toeF = (set.toe[0] * Math.PI) / 180, toeR = (set.toe[1] * Math.PI) / 180;
  ws[0].steer = delta * (delta > 0 ? 1.08 : 0.93) - toeF; // FL is the inside wheel turning left
  ws[1].steer = delta * (delta < 0 ? 1.08 : 0.93) + toeF;
  ws[2].steer = -toeR;
  ws[3].steer = toeR;

  // ---- suspension + ground contact
  const sinP = Math.sin(car.pitch), sinR = Math.sin(car.roll);
  let Fsum = 0, pitchT = 0, rollT = 0, contacts = 0;
  for (let i = 0; i < 4; i++) {
    const w = ws[i], ax = w.axle === 0 ? s.front : s.rear;
    const wx = car.x + fx * w.hp.z + lx * w.hp.x, wz = car.z + fzz * w.hp.z + lz * w.hp.x;
    const gy = w.gy > -1e3 ? car.groundAt(w, wx, wz) : -1e4;
    const yA = car.y + w.hp.y + w.hp.z * sinP - w.hp.x * sinR; // hardpoint height (top of travel)
    const comp = ax.travel - (yA - gy - w.radius);
    if (comp <= 0) { w.comp = 0; w.compVel = 0; fz[i] = 0; continue; }
    const cv = clamp((comp - w.comp) / dt, -3, 3);
    w.compVel = cv; w.comp = comp;
    const coef = cv > 0 ? set.bump[w.axle] : set.rebound[w.axle], knee = ax.damperKnee, av = Math.abs(cv);
    let F = set.spring[w.axle] * comp + (av < knee ? coef * cv : Math.sign(cv) * coef * (knee + 0.2 * (av - knee)));
    const o = ws[w.axle * 2 + (i % 2 ? 0 : 1)]; // the other wheel on this axle: anti-roll bar
    F += set.arb[w.axle] * (comp - o.comp);
    const bz = comp - (ax.travel - ax.bumpStop);
    if (bz > 0) F += set.spring[w.axle] * 8 * bz + (cv > 0 ? 9000 * cv * Math.min(1, bz / 0.02) : 0);
    if (comp > ax.travel) F += 400000 * (comp - ax.travel);
    fz[i] = Math.max(0, F);
    contacts++;
    Fsum += fz[i];
    pitchT += fz[i] * w.hp.z;
    rollT -= fz[i] * w.hp.x;
  }

  // ---- aero
  const rideF = 0.13 + set.rideHeight[0] + car.staticComp(0) - (ws[0].comp + ws[1].comp) / 2;
  const rideR = 0.13 + set.rideHeight[1] + car.staticComp(1) - (ws[2].comp + ws[3].comp) / 2;
  aeroForces(s.aero, Math.max(0, vLong), set.wing, rideF, rideR, car.roll, aero);
  car.tel.drag = aero.drag; car.tel.downforce = aero.front + aero.rear;

  // ---- drivetrain
  const driven = car.drivenMask();
  const nDriven = driven.filter(Boolean).length;
  let wAvg = 0;
  for (let i = 0; i < 4; i++) if (driven[i]) wAvg += ws[i].omega / nDriven;
  const gearR = gb.ratio();
  const wheelRpm = wAvg * gearR * RPM;
  // traction control: cut torque when the driven wheels spin
  car.assists.tcsActive = false;
  let cut = 0;
  if (car.settings.tcs && thr > 0.05) {
    // the mean slip of the driven wheels: one unloaded inside wheel spinning in a corner (its diff
    // sends it little torque) shouldn't kill the drive of the loaded one
    let kmax = 0, nk = 0;
    const kp = (driven[2] ? s.rear : s.front).tire.peakSlip;
    for (let i = 0; i < 4; i++) if (driven[i] && ws[i].load > 0) { kmax += ws[i].kappa * Math.sign(gearR || 1); nk++; }
    kmax /= Math.max(1, nk);
    const c = clamp((kmax - kp * 1.15) / (kp * 1.6), 0, 0.85);
    if (c > 0.02) { cut = c; car.assists.tcsActive = true; }
  }
  if (gb.shifting && gb.lastShift === 'up') cut = 1; // ignition cut on the upshift
  if (car.launchRpm > 0 && E.rpm > car.launchRpm) cut = 1; // two-step
  let engage = 1;
  // ponytail: a manual clutch is on/off at half travel; feathering it would need a slipping-clutch torque model
  if (!car.settings.autoClutch) engage = 1 - clamp(inp.clutch, 0, 1);
  if (hb > 0.3 && car.settings.autoClutch) engage = 0; // handbrake turn: clutch in (rally style)
  if (car.holdClutch) engage = 0;
  const engaged = gearR !== 0 && engage > 0.5;
  let clutchSlip = false, Tout = 0;
  const idle = es.idleRpm;
  let rpm = E.rpm;
  if (engaged) {
    if (Math.abs(wheelRpm) < idle * 1.35 && (wheelRpm >= -50 || gb.gear < 0)) {
      // launch: the clutch slips, the engine holds revs, full torque passes
      clutchSlip = true;
      if (thr > 0.03) {
        const target = car.launchRpm > 0 ? car.launchRpm : idle + 300 + thr * 0.42 * (es.redline - idle);
        rpm += (target - rpm) * Math.min(1, dt * 6);
        E.omega = rpm / RPM;
        Tout = E.netTorque(cut) * gearR;
      } else {
        rpm += (idle - rpm) * Math.min(1, dt * 4);
        E.omega = rpm / RPM;
        E.netTorque(1);
      }
    } else if (car.m.dump && gearR > 0 && rpm - wheelRpm > 250) {
      // clutch dump (kick, handbrake exit): the slipping clutch passes its capacity and the
      // flywheel's stored energy goes into the driven wheels until the speeds meet
      clutchSlip = true;
      E.omega = rpm / RPM;
      const Te = E.netTorque(cut), cap = Math.max(Te, 150) * 1.8;
      rpm = Math.max(wheelRpm, rpm + ((Te - cap) / es.inertia) * dt * RPM);
      E.omega = rpm / RPM;
      Tout = cap * s.gearbox.efficiency * gearR;
    } else {
      car.m.dump = 0;
      rpm = Math.max(idle * 0.85, Math.abs(wheelRpm));
      E.omega = rpm / RPM;
      const t = E.netTorque(cut);
      Tout = t * (t > 0 ? s.gearbox.efficiency : 1) * gearR;
    }
  } else {
    // free engine: revs to the throttle (neutral / clutch in), or to the next gear during a shift
    const tgt = gb.shifting && gb.target !== 0 ? Math.abs(wAvg * gb.ratioOf(gb.target) * RPM) : idle + E.throttle * (es.redline - idle) * (E.cut ? 0 : 1);
    rpm += (Math.max(idle, tgt) - rpm) * Math.min(1, dt * (gb.shifting ? 14 : 5));
    E.omega = Math.min(rpm, es.limiter + 100) / RPM;
    E.netTorque(cut);
  }
  if (!engaged && gearR !== 0 && !gb.shifting) car.m.dump = 1; // pedal / handbrake / trans-brake: a dump follows
  car.clutchEngage = engaged ? (clutchSlip ? 0.5 : 1) : 0;

  // torque split: centre coupling (handbrake opens it) + axle diffs
  const wF = (ws[0].omega + ws[1].omega) / 2, wR = (ws[2].omega + ws[3].omega) / 2;
  const hbOpen = hb > 0.2;
  let TF = 0, TR = 0;
  const lay = s.drive.layout;
  if (lay === 'FWD') TF = Tout;
  else if (lay === 'RWD') TR = Tout;
  else {
    // rear-biased: more to the rear while sliding on the throttle, so the throttle holds the tail out
    const base = s.drive.centerSplit ?? 0.35;
    const fShare = base + (base * 0.3 - base) * powerSlide * clamp((thr - 0.2) / 0.5, 0, 1);
    TF = Tout * fShare; TR = Tout * (1 - fShare);
    if (hbOpen) { TF = Tout; TR = 0; }
    else if (engaged && !clutchSlip) {
      const cl = s.drive.center ? 200 + 800 * s.drive.center.accelLock : 480;
      const vis = cl * (wR - wF);
      TF += vis; TR -= vis;
    }
  }
  dt0[0] = dt0[1] = TF / 2; dt0[2] = dt0[3] = TR / 2;
  const lockOf = (axle: 0 | 1) => {
    const d = axle === 0 ? s.drive.front : s.drive.rear;
    const isMain = (lay === 'FWD') === (axle === 0) || lay === 'AWD';
    if (!d) return 2;
    if (d.type === 'spool') return 2500;
    if (d.type === 'open') return 4;
    const a = isMain ? set.diffAccel : d.accelLock, de = isMain ? set.diffDecel : d.decelLock, pre = isMain ? set.diffPreload : d.preload;
    return 20 + pre * 0.3 + 420 * (Tout >= 0 ? a : de);
  };
  const lF = lockOf(0) * (ws[1].omega - ws[0].omega), lR = hbOpen ? 0 : lockOf(1) * (ws[3].omega - ws[2].omega);
  dt0[0] += lF; dt0[1] -= lF; dt0[2] += lR; dt0[3] -= lR;
  const Ieng = engaged && !clutchSlip ? (es.inertia * gearR * gearR) / nDriven : 0;

  // ---- yaw control (ESC)
  car.assists.escActive = false;
  esc[0] = esc[1] = esc[2] = esc[3] = 0;
  if (car.settings.esc && vAbs > 7 && !hbOpen && vLong > 0) {
    const L = s.wheelbase;
    let rRef = (vLong * Math.tan(delta)) / (L + 0.0022 * vLong * vLong);
    const rMax = (0.85 * s.front.tire.mu * ws[0].surface.mu * G) / Math.max(vAbs, 1);
    rRef = clamp(rRef, -rMax, rMax);
    const err = car.r - rRef;
    const slip = Math.abs(beta) - 0.09; // body slip past ~5° also counts (a car at the limit runs 3–5°)
    if (Math.abs(err) > 0.1 || slip > 0) {
      car.assists.escActive = true;
      const amt = clamp((Math.abs(err) - 0.1) * 2600 + Math.max(0, slip) * 6000, 0, 1600);
      if (Math.abs(car.r) > Math.abs(rRef) && Math.sign(car.r) === Math.sign(rRef || car.r)) esc[car.r > 0 ? 1 : 0] = amt; // oversteer: outside front
      else esc[rRef > 0 ? 2 : 3] = amt * 0.8; // understeer: inside rear
      cut = Math.max(cut, 0.4);
      const k = clamp(0.8 - Math.max(0, slip) * 6, 0.15, 0.8);
      for (let i = 0; i < 4; i++) dt0[i] *= k;
    }
  }

  // ---- tyres
  let Fwx = 0, Fwz = 0, yawT = 0, Flong = 0, Flat = 0;
  car.assists.absActive = false;
  const bias = clamp(set.brakeBias, 0.3, 0.85), brakeK = s.front.brakeTorque + s.rear.brakeTorque;
  for (let i = 0; i < 4; i++) {
    const w = ws[i], ax = w.axle === 0 ? s.front : s.rear, T = ax.tire, R = w.radius, S = w.surface;
    const dx = fx * w.hp.z + lx * w.hp.x, dz = fzz * w.hp.z + lz * w.hp.x;
    const pvx = car.vx + car.r * dz, pvz = car.vz - car.r * dx;
    const hw = car.yaw + w.steer, wfx = Math.sin(hw), wfz = Math.cos(hw), wlx = wfz, wlz = -wfx;
    const vl = pvx * wfx + pvz * wfz, vt = pvx * wlx + pvz * wlz;
    const Iw = T.inertia + (driven[i] ? Ieng : 0);
    let Tb = (brk * brakeK * (w.axle === 0 ? bias : 1 - bias)) / 2 + esc[i];
    if (w.axle === 1 && hb > 0) Tb += hb * s.handbrakeTorque;
    const Td = dt0[i];
    w.load = fz[i];
    if (fz[i] <= 0) {
      w.omega += (Td / Iw) * dt;
      if (Tb > 0) { const d = (Tb / Iw) * dt; w.omega = Math.abs(w.omega) <= d ? 0 : w.omega - Math.sign(w.omega) * d; }
      w.kappa = 0; w.alpha = 0; w.fx = w.fy = 0;
      w.spin += w.omega * dt;
      continue;
    }
    // grip: tyre × surface × pressure × camber, load sensitivity
    const p = set.pressure[w.axle], dp = (p - T.optPressure) / T.optPressure;
    const rollC = (w.side * car.roll) * (1 - ax.camberComp); // body roll tips the wheel
    const gam = set.camber[w.axle] + (rollC * 180) / Math.PI;
    w.camber = (gam * Math.PI) / 180;
    let mu = T.mu * S.mu * (1 - T.pressureSens * dp * dp) * (1 - T.camberSens * ((gam - T.optCamber) * Math.PI / 180) ** 2);
    if (w.axle === 1 && powerSlide > 0) mu *= 1 - SLIDE_LOOSE * powerSlide * (0.35 + 0.65 * clamp(thr, 0, 1));
    mu *= clamp(1 - T.loadSens * (fz[i] / T.nominalLoad - 1), 0.7, 1.15);
    const Dmax = mu * fz[i];
    const latMu = T.latMu ?? 1;
    const [B, C] = shape(clamp(Math.sin((T.shapeY * Math.PI) / 2), 0.55, 0.95));
    const kp = T.peakSlip, ap = Math.tan((T.peakAngle * Math.PI) / 180);
    const den = Math.max(Math.abs(vl), 3);
    const kappa = (w.omega * R - vl) / den;
    if (car.settings.abs && Tb > 0 && !(hb > 0 && w.axle === 1) && kappa < -kp * 1.25 && Math.abs(vl) > 2.5) { Tb *= 0.25; car.assists.absActive = true; }
    const tanA = vt / Math.max(Math.abs(vl), 1.5);
    const sx = kappa / kp, sy = tanA / ap, sTot = Math.hypot(sx, sy);
    let F = 0, Ck: number;
    if (sTot > 1e-6) {
      const at = Math.atan(B * sTot);
      F = Dmax * Math.sin(C * at);
      Ck = (Dmax * C * Math.cos(C * at) * B) / (1 + B * B * sTot * sTot) / kp;
    } else Ck = (Dmax * C * B) / kp;
    Ck = Math.max(0, Ck);
    const kx = Td > 0 && kappa > 0 ? (w.axle === 0 ? DRIVE : 1 + (DRIVE - 1) * (1 - powerSlide)) : 1;
    Ck *= kx;
    const rr = (T.rollRes + S.rollRes) * fz[i] * Math.tanh(vl / 0.8);
    // implicit wheel spin update (stable at any load)
    let Fx = sTot > 1e-6 ? (kx * F * sx) / sTot : 0;
    Fx -= rr;
    const dOm = (Td - R * Fx) / (Iw / dt + (Ck * R * R) / den);
    let om1 = w.omega + dOm;
    if (Tb > 0) { // Coulomb brake: can stop the wheel, never reverse it
      const dB = Tb / (Iw / dt + (Ck * R * R) / den);
      om1 = Math.abs(om1) <= dB ? 0 : om1 - Math.sign(om1) * dB;
    }
    // forces with the new spin (consistent)
    const kap1 = (om1 * R - vl) / den, sx1 = kap1 / kp, s1 = Math.hypot(sx1, sy);
    let Fy = 0;
    Fx = -rr;
    if (s1 > 1e-6) { const F1 = Dmax * Math.sin(C * Math.atan(B * s1)); Fx += (kx * F1 * sx1) / s1; Fy = (-F1 * sy * latMu) / s1; }
    w.omega = om1; w.kappa = kap1; w.alpha = Math.atan(tanA);
    w.spin += w.omega * dt;
    // low-speed lateral damping (no creep when parked)
    if (Math.abs(vl) < 1.5 && Math.abs(vt) < 1.5) Fy = clamp(-vt * fz[i] * 0.9, -Dmax, Dmax);
    w.fx = Fx; w.fy = Fy;
    const gx = Fx * wfx + Fy * wlx, gz = Fx * wfz + Fy * wlz;
    Fwx += gx; Fwz += gz;
    yawT += dz * gx - dx * gz;
    Flong += gx * fx + gz * fzz; Flat += gx * lx + gz * lz;
    // soft ground ploughs
    Fwx -= S.drag * fz[i] * pvx; Fwz -= S.drag * fz[i] * pvz;
  }

  // ---- aero drag + slope gravity
  if (speed > 0.5) { Fwx -= (aero.drag * car.vx) / speed; Fwz -= (aero.drag * car.vz) / speed; }
  Fsum -= aero.front + aero.rear;
  pitchT -= aero.front * car.a - aero.rear * car.b;
  if (contacts > 0) {
    const gF = ((ws[0].gy + ws[1].gy) - (ws[2].gy + ws[3].gy)) / 2 / s.wheelbase;
    const gL = ((ws[0].gy + ws[2].gy) - (ws[1].gy + ws[3].gy)) / 2 / s.trackFront;
    const share = (contacts / 4) * s.mass * G;
    Fwx -= share * (gF * fx + gL * lx);
    Fwz -= share * (gF * fzz + gL * lz);
  }

  // ---- integrate the body
  const m = s.mass, [kr, ky, kp_] = s.gyration;
  const Iyaw = m * ky * ky, Ipitch = m * kp_ * kp_, Iroll = m * kr * kr;
  car.vx += (Fwx / m) * dt; car.vz += (Fwz / m) * dt;
  // drift assist part 2: yaw stabiliser — while sliding the body turns with the direction of
  // travel (the angle holds by itself), the steering adds or takes angle (~50°/s at full lock),
  // the slide angle is capped near 37° (no sudden spins)
  if (vLong > 4 && slideF > 0) {
    const sp2 = Math.max(9, car.vx * car.vx + car.vz * car.vz);
    const wTravel = (car.vz * Fwx - car.vx * Fwz) / m / sp2;
    const rAsk = wTravel + steerIn * 1.25;
    yawT += -(car.r - rAsk) * Iyaw * 5 * slideF;
    if (Math.abs(beta) > 0.64) yawT += Math.sign(beta) * (Math.abs(beta) - 0.64) * Iyaw * 28;
  }
  car.r += (yawT / Iyaw) * dt;
  if (contacts === 0) car.r *= 1 - 0.3 * dt;
  car.x += car.vx * dt; car.z += car.vz * dt; car.yaw += car.r * dt;
  // heave / pitch / roll
  car.vy += (Fsum / m - G) * dt;
  car.y += car.vy * dt;
  const h = s.cgHeight + (set.rideHeight[0] + set.rideHeight[1]) / 2;
  pitchT += h * Flong; rollT -= h * Flat;
  pitchT -= 1.65 * Ipitch * car.pitchRate; rollT -= 2.3 * Iroll * car.rollRate; // chassis damping (calm body)
  // terrain following: body pitch/roll more than ~3° away from the plane under the wheels is
  // pulled back hard, so on a ramp all four wheels stay down (cornering roll is untouched)
  if (contacts > 0) {
    const gP = Math.atan(((ws[0].gy + ws[1].gy) - (ws[2].gy + ws[3].gy)) / 2 / s.wheelbase);
    const gR = Math.atan(((ws[1].gy + ws[3].gy) - (ws[0].gy + ws[2].gy)) / 2 / s.trackFront); // right higher → left side down
    const eP = car.pitch - gP, eR = car.roll - gR, dz = 0.05;
    const xP = Math.abs(eP) > dz ? eP - Math.sign(eP) * dz : 0, xR = Math.abs(eR) > dz ? eR - Math.sign(eR) * dz : 0;
    pitchT -= Ipitch * (60 * xP + (xP ? 6 * car.pitchRate : 0));
    rollT -= Iroll * (95 * xR + (xR ? 8 * car.rollRate : 0));
  }
  car.pitchRate += (pitchT / Ipitch) * dt;
  car.rollRate += (rollT / Iroll) * dt;
  if (contacts === 0) { car.pitchRate *= 1 - 0.8 * dt; car.rollRate *= 1 - 0.8 * dt; }
  car.pitch = clamp(car.pitch + car.pitchRate * dt, -0.7, 0.7);
  car.roll = clamp(car.roll + car.rollRate * dt, -0.7, 0.7);
  // never sink through the ground (body floor)
  let gmax = -1e4;
  for (const w of ws) if (w.gy > gmax) gmax = w.gy;
  const floor = gmax + 0.1 + s.cgHeight * 0.4;
  if (gmax > -1e3 && car.y < floor) { car.y = floor; if (car.vy < 0) car.vy = 0; }
}
