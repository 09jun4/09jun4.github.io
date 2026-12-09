// Drift AI: hold a slide along a path at a target body slip angle (β).
// Steering = pursuit in the velocity frame (it countersteers by itself, see pursuit());
// throttle = how far the rear is out: more power → more rear slip → more angle.
// Initiation is a power-over with a short handbrake flick, as a driver would.
// Same inputs as the player; aids off.
// On the drift model (the garage event) a slide is the handbrake held with steer: steering sets
// how hard the path turns (feed-forward v²κ + cross-track error), throttle sets the speed and so
// the lock needed, which is the angle (the same PI on β).
import type { Steppable } from '../physics/PhysicsWorld';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import { pursuit, rng, wheelCmd, type Difficulty } from './AIDriver';
import type { RacingLine } from './RacingLine';
import { driftTurnAccel } from '../physics/DriftModel';

const DRIFT: Record<Difficulty, { kp: number; ki: number; noise: number; lag: number }> = {
  beginner: { kp: 0.02, ki: 0.01, noise: 0.25, lag: 0.25 },
  intermediate: { kp: 0.03, ki: 0.02, noise: 0.15, lag: 0.15 },
  advanced: { kp: 0.04, ki: 0.03, noise: 0.08, lag: 0.08 },
  expert: { kp: 0.05, ki: 0.04, noise: 0.04, lag: 0.04 },
};

/** A closed circle as a line (for the skidpad / donut practice). left: turning left. */
export function circleLine(cx: number, cz: number, r: number, left = true): RacingLine {
  const n = Math.max(24, Math.round((2 * Math.PI * r) / 2)), sg = left ? -1 : 1;
  const P = (i: number) => { const a = (i / n) * 2 * Math.PI * sg; return { x: cx + Math.sin(a) * r, z: cz - Math.cos(a) * r }; };
  const pts = Array.from({ length: n }, (_, i) => {
    const p = P(i), q = P(i + 1), l = Math.hypot(q.x - p.x, q.z - p.z);
    return { x: p.x, y: 0, z: p.z, u: 0, s: (i / n) * 2 * Math.PI * r, curv: -sg / r, nx: (q.z - p.z) / l, nz: -(q.x - p.x) / l };
  });
  return { pts, length: 2 * Math.PI * r, lim: 0, closed: true };
}

export class DriftDriver implements Steppable {
  active = true;
  i = 0;
  private integ = 0;
  private betaSeen = 0;
  private betaPrev = 0;
  private flick = -9;
  private rand: () => number;
  readonly d: (typeof DRIFT)[Difficulty];
  readonly gear: number;
  dir: number; // +1 left-hand path (car rotates left, β < 0), −1 right

  /** betaRef: slip angle to hold (deg); speed: m/s to carry into and through the drift */
  constructor(public car: VehiclePhysics, public line: RacingLine, difficulty: Difficulty, public betaRef = 28, public speed = 15, seed = 1) {
    this.d = DRIFT[difficulty];
    this.rand = rng(seed * 4513 + 3);
    let c = 0;
    for (const p of line.pts) c += p.curv;
    this.dir = c >= 0 ? 1 : -1;
    Object.assign(car.settings, { abs: false, tcs: false, esc: false, autoShift: false, autoClutch: true });
    // hold one gear through the drift: the highest that keeps the engine above half the redline at drift speed
    const e = car.spec.engine, r = (car.spec.drive.layout === 'FWD' ? car.spec.front : car.spec.rear).tire.radius;
    const rpmAt = (g: number) => (speed / r) * car.setup.ratios[g] * car.setup.final * 60 / (2 * Math.PI);
    let g = 0;
    while (g + 1 < car.setup.ratios.length && rpmAt(g + 1) > e.redline * 0.5) g++;
    this.gear = g + 1;
  }

  postPhysics() {}

  prePhysics(dt: number) {
    const car = this.car, inp = car.input, tel = car.tel, pts = this.line.pts, n = pts.length;
    if (!this.active) return;
    // nearest point (local search)
    let best = this.i, bd = Infinity;
    for (let k = -8; k <= 8; k++) {
      const j = (this.i + k + n) % n, d = (pts[j].x - car.pos.x) ** 2 + (pts[j].z - car.pos.z) ** 2;
      if (d < bd) { bd = d; best = j; }
    }
    this.i = best;
    // which way the course bends just ahead (keeps the last direction through straights): a
    // path with left and right corners gets slides both ways, linked by transitions
    let c = 0;
    for (let k = 0; k < 12; k++) c += pts[(best + k) % n].curv;
    if (Math.abs(c) > 12 / 80) this.dir = Math.sign(c);
    const v = Math.max(0, tel.speed);
    const Ld = Math.max(6, Math.min(20, 4 + v * 0.4));
    const j = (best + Math.round(Ld / 2)) % n;
    // turning left means sliding with β < 0 (velocity to the right of the nose)
    const beta = -this.dir * tel.betaDeg; // + = sliding the right way
    this.betaSeen += (beta - this.betaSeen) * Math.min(1, dt / this.d.lag);
    if (car.model === 'drift') {
      if (car.gearbox.target !== this.gear && !car.gearbox.shifting) inp.gear = this.gear;
      const p = pts[best], e = (car.pos.x - p.x) * p.nx + (car.pos.z - p.z) * p.nz; // + = left of the path
      const sliding = v > 9;
      inp.handbrake = sliding ? 1 : 0;
      inp.steer = sliding
        ? Math.max(-1, Math.min(1, (v * v * pts[j].curv) / driftTurnAccel(car) - 0.08 * e + (this.rand() - 0.5) * this.d.noise * 0.1))
        : wheelCmd(car, pursuit(car, pts[j].x, pts[j].z, v * p.curv, 1));
      const err = this.betaRef - this.betaSeen;
      this.integ = Math.max(-20, Math.min(40, this.integ + err * dt));
      // never faster than the drift can turn this curve (80% of its limit): off the throttle above it
      const vmax = Math.sqrt((driftTurnAccel(car) * 0.8) / Math.max(1e-3, Math.abs(pts[j].curv)));
      inp.throttle = v > vmax ? 0 : sliding ? Math.max(0, Math.min(1, 0.45 + this.d.kp * err + this.d.ki * this.integ)) : 0.7;
      inp.brake = 0;
      return;
    }
    const delta = pursuit(car, pts[j].x, pts[j].z, v * pts[best].curv, 1) + (this.rand() - 0.5) * this.d.noise * 0.05;
    inp.steer = wheelCmd(car, delta);

    if (car.gearbox.target !== this.gear && !car.gearbox.shifting) inp.gear = this.gear;
    if (v < this.speed * 0.8 && this.betaSeen < 8) { // build speed up to the entry
      inp.throttle = 0.7; inp.brake = 0; inp.handbrake = 0;
      this.integ = 0;
      return;
    }
    // initiate: handbrake flick + power when not yet sliding (once it's going, throttle alone holds it)
    if (this.betaSeen < 5 && this.flick <= -1.5) this.flick = 0.3;
    this.flick -= dt;
    if (this.flick > 0) { inp.handbrake = 1; inp.throttle = 1; return; }
    inp.handbrake = 0;
    // hold: throttle on the angle error (PI); never fully off mid-slide, or the rear grips and snaps back
    const e = this.betaRef - this.betaSeen;
    const rate = (this.betaSeen - this.betaPrev) / dt; // deg/s: catch it before it overshoots
    this.betaPrev = this.betaSeen;
    this.integ = Math.max(-8, Math.min(12, this.integ + e * dt));
    const thr = 0.5 + this.d.kp * e + this.d.ki * this.integ - this.d.kp * 0.25 * rate + (this.speed - v) * 0.02;
    inp.throttle = Math.max(e < -15 ? 0 : 0.15, Math.min(1, thr));
    inp.brake = 0;
  }
}
