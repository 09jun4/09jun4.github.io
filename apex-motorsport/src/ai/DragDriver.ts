// Drag racing AI: staging, reaction to the green, launch, wheelspin control and manual
// shifts — all through the same pedals and gear lever the player has. Skill is how quick
// and consistent the reaction is, how close to the ideal shift point it shifts and how
// well it keeps the driven tires at their peak slip.
import type { Steppable } from '../physics/PhysicsWorld';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import { dynoTorque } from '../tuning/Tuning';
import { interpCurve } from '../physics/Powertrain';
import { rng, wheelCmd, type Difficulty, type Personality } from './AIDriver';

// react: mean reaction (s) and spread; shift: rpm error spread; early: mean early shift (rpm);
// slip: driven-tire ρ they aim for; lag: how slowly they notice wheelspin (s);
// greed: throttle over what the tyres can take (1 = exactly at the rated grip; the quickest is a little past it)
const DRAG: Record<Difficulty, { react: number; spread: number; shift: number; early: number; slip: number; lag: number; greed: number }> = {
  beginner: { react: 0.42, spread: 0.12, shift: 450, early: 650, slip: 1.6, lag: 0.3, greed: 1.5 },
  intermediate: { react: 0.3, spread: 0.07, shift: 250, early: 350, slip: 1.3, lag: 0.18, greed: 1.38 },
  advanced: { react: 0.22, spread: 0.04, shift: 120, early: 150, slip: 1.12, lag: 0.1, greed: 1.25 },
  expert: { react: 0.16, spread: 0.02, shift: 50, early: 40, slip: 1.02, lag: 0.05, greed: 1.15 },
};

/** Upshift rpm per gear that keeps the most wheel torque: where the next gear (at the rpm it lands on)
 *  pulls as hard as this one; the limiter if it never does. */
export function shiftPoints(car: VehiclePhysics): number[] {
  const s = car.spec, r = car.setup.ratios, e = s.engine;
  return r.slice(0, -1).map((g, k) => {
    const n = r[k + 1] / g;
    for (let rpm = e.idleRpm + 1500; rpm < e.limiter; rpm += 25) {
      if (dynoTorque(s, rpm) * g < dynoTorque(s, rpm * n) * r[k + 1]) return rpm;
    }
    return e.limiter - 60;
  });
}

export class DragDriver implements Steppable {
  /** time since the green (s); < 0 while staged */
  t = -Infinity;
  reaction: number;
  readonly points: number[];
  private shiftAt: number[];
  /** staged throttle: the auto clutch's launch rpm rises with it. Aim for at least 70% of the
   *  torque-peak rpm, so a peaky high-revving engine is not launched off the bottom of its band */
  private stageThr: number;
  private thr = 0;
  private slipSeen = 0;
  private trim = 0;
  private rand: () => number;
  readonly d: (typeof DRAG)[Difficulty];
  log: { reaction: number; shifts: number[]; aim: number[] } = { reaction: 0, shifts: [], aim: [] }; // aim: the rpm they meant to shift at

  /** lane: point on the lane centre and its direction (unit) */
  constructor(public car: VehiclePhysics, public lane: { x: number; z: number; dx: number; dz: number }, public difficulty: Difficulty, personality: Personality = 'technical', seed = 1) {
    this.d = DRAG[difficulty];
    this.rand = rng(seed * 7919 + 17);
    const g = () => (this.rand() + this.rand() + this.rand() - 1.5) * 2; // ~N(0, 1)
    const pk = personality === 'aggressive' ? -0.03 : personality === 'unstable' ? 0.02 : 0;
    this.reaction = Math.max(0.1, this.d.react + pk + g() * this.d.spread * (personality === 'unstable' ? 2 : 1));
    this.points = shiftPoints(car);
    this.shiftAt = this.points.map((p) => Math.min(car.spec.engine.limiter - 20, p - this.d.early + g() * this.d.shift));
    const e = car.spec.engine, peak = e.torqueCurve.reduce((a, b) => (b[1] > a[1] ? b : a))[0];
    this.stageThr = Math.min(0.9, Math.max(0.55, (0.7 * peak - e.idleRpm - 300) / (0.42 * (e.redline - e.idleRpm))));
    Object.assign(car.settings, { abs: true, tcs: false, esc: false, autoShift: false, autoClutch: true });
  }

  /** green light now */
  go() { this.t = 0; }

  postPhysics() {}

  prePhysics(dt: number) {
    const car = this.car, inp = car.input, tel = car.tel;
    // keep the lane: lateral error + heading error, like a driver looking down the strip
    const px = car.pos.x - this.lane.x, pz = car.pos.z - this.lane.z;
    const lat = px * this.lane.dz - pz * this.lane.dx; // + = left of the lane line
    const yaw = Math.atan2(2 * (car.rot.w * car.rot.y + car.rot.x * car.rot.z), 1 - 2 * (car.rot.y ** 2 + car.rot.x ** 2));
    const head = Math.atan2(Math.sin(yaw - Math.atan2(this.lane.dx, this.lane.dz)), Math.cos(yaw - Math.atan2(this.lane.dx, this.lane.dz)));
    const v = Math.max(3, tel.speed);
    inp.steer = wheelCmd(car, Math.max(-0.15, Math.min(0.15, -lat * 0.6 / v - head * 0.9 - tel.yawRate * 0.05)));

    if (this.t < 0 || !isFinite(this.t)) { // staged: brake held, engine on the launch rev
      inp.brake = 1; inp.handbrake = 0;
      inp.throttle = this.difficulty === 'beginner' ? 0.9 : this.stageThr;
      if (isFinite(this.t)) this.t += dt;
      return;
    }
    this.t += dt;
    if (this.t < this.reaction) { inp.brake = 1; return; }
    if (!this.log.reaction) { this.log.reaction = this.t; this.thr = 1; }
    inp.brake = 0;

    // throttle = feed-forward + trim. Feed-forward: what puts the driven tyres right at their grip
    // limit (the load on them × μ × radius, back through the gear to the engine's full torque here):
    // a driver who knows the car. `greed` is how far past that each level pushes. Trim: a slow
    // correction on the wheelspin they feel, noticed after `lag`, plus an immediate lift while it spins.
    const r = tel.rho, spec = car.spec, drv = spec.drive.layout, gb = car.gearbox;
    const ax = drv === 'FWD' ? [0, 1] : drv === 'RWD' ? [2, 3] : [0, 1, 2, 3];
    const slip = Math.max(...ax.map((k) => r[k]));
    // the slip ratio explodes at walking pace (any spin ÷ ~0 speed) and past ~2× the peak it all feels the same
    this.slipSeen += (Math.min(slip, 2) - this.slipSeen) * Math.min(1, dt / this.d.lag);
    const tire = drv === 'FWD' ? spec.front.tire : spec.rear.tire;
    const grip = ax.reduce((a, k) => a + tel.load[k], 0) * tire.mu * (tire.latMu ? 1 : 0.95) * tire.radius;
    // the pull they feel right now: a turbo that is still spooling pulls less than its full-boost dyno sheet
    const rpmNow = Math.max(tel.rpm, spec.engine.idleRpm + 500), t = spec.engine.turbo;
    const pull = t ? interpCurve(spec.engine.torqueCurve, rpmNow) * (1 + tel.boost * t.boostGain) : dynoTorque(spec, rpmNow);
    const drive = car.setup.ratios[Math.max(0, gb.gear - 1)] * car.setup.final * spec.gearbox.efficiency * pull;
    this.trim = Math.max(-0.4, Math.min(0.4, this.trim + dt * 1.5 * (this.d.slip - this.slipSeen)));
    this.thr = Math.max(0.15, Math.min(1, (grip / Math.max(1, drive)) * this.d.greed + this.trim - 0.3 * Math.max(0, this.slipSeen - this.d.slip)));
    inp.throttle = this.thr;

    // shifts (manual)
    // …on the tach, but only once the car's pace (road speed, not wheelspin) has the engine there too
    const roadRpm = (tel.speed / tire.radius) * car.setup.ratios[Math.max(0, gb.gear - 1)] * car.setup.final * 9.549;
    if (!gb.shifting && gb.gear >= 1 && gb.gear < gb.top && tel.rpm >= this.shiftAt[gb.gear - 1] && roadRpm > 0.85 * this.shiftAt[gb.gear - 1]) {
      inp.shiftUp = true;
      this.log.shifts.push(Math.round(tel.rpm));
      this.log.aim.push(Math.round(this.shiftAt[gb.gear - 1]));
    }
  }
}
