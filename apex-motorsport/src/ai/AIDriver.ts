// GT racing AI. Each AI car is an ordinary VehiclePhysics driven through the
// same DriverInput as the player (throttle, brake, steer); there is no force,
// grip or speed it gets that the player's car doesn't. Skill is how close to
// the limit it drives and how cleanly — not extra performance.
import type { Steppable } from '../physics/PhysicsWorld';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import { rotate, set, v3 } from '../physics/math';
import { speedProfile, type RacingLine } from './RacingLine';
import { gripLock } from '../physics/DriftModel';

export const DIFFICULTIES = ['beginner', 'intermediate', 'advanced', 'expert'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];
export const PERSONALITIES = ['aggressive', 'defensive', 'technical', 'unstable', 'smooth'] as const;
export type Personality = (typeof PERSONALITIES)[number];

export const DIFF_LABEL: Record<Difficulty, string> = { beginner: '초급 Beginner', intermediate: '중급 Intermediate', advanced: '상급 Advanced', expert: '최상급 Expert' };
export const PERS_LABEL: Record<Personality, string> = { aggressive: '공격형', defensive: '수비형', technical: '정밀형', unstable: '불안정형', smooth: '부드러운형' };

// grip/brake: fraction of the car's limit they aim for; line: how much of the racing line they use
// (rest is centre line); react: s of perception delay; noise: steering/throttle jitter scale.
const DIFF: Record<Difficulty, { grip: number; brake: number; line: number; react: number; noise: number }> = {
  beginner: { grip: 0.8, brake: 0.72, line: 0.55, react: 0.35, noise: 1 },
  intermediate: { grip: 0.88, brake: 0.82, line: 0.8, react: 0.25, noise: 0.6 },
  advanced: { grip: 0.93, brake: 0.88, line: 0.9, react: 0.15, noise: 0.35 },
  expert: { grip: 0.95, brake: 0.97, line: 1, react: 0.06, noise: 0.15 },
};
// pass: willingness to go for a gap; gap: following distance (s); defend: chance to cover the inside;
// mistake: chance per braking zone; smooth: input smoothing (higher = gentler inputs)
const PERS: Record<Personality, { grip: number; brake: number; pass: number; gap: number; defend: number; mistake: number; noise: number; smooth: number }> = {
  aggressive: { grip: 0.01, brake: 0.03, pass: 0.95, gap: 0.3, defend: 0.4, mistake: 0.05, noise: 1, smooth: 0.45 },
  defensive: { grip: -0.01, brake: -0.01, pass: 0.45, gap: 0.65, defend: 1, mistake: 0.02, noise: 1, smooth: 0.6 },
  technical: { grip: 0.005, brake: 0.015, pass: 0.65, gap: 0.45, defend: 0.5, mistake: 0.01, noise: 0.5, smooth: 0.7 },
  unstable: { grip: 0.005, brake: 0.01, pass: 0.75, gap: 0.4, defend: 0.4, mistake: 0.22, noise: 2.5, smooth: 0.3 },
  smooth: { grip: -0.015, brake: -0.02, pass: 0.55, gap: 0.55, defend: 0.5, mistake: 0.01, noise: 0.4, smooth: 1 },
};

export interface CarState { i: number; s: number; u: number; v: number; lap: number; progress: number }

const wrap = (d: number, L: number) => ((d % L) + L * 1.5) % L - L / 2;

/** Where every car is on the line; updated once per step before the drivers. */
export class RaceField implements Steppable {
  readonly state: CarState[] = [];
  focus: { x: number; z: number } | null = null; // camera/player: AI far from it simulates with fewer substeps
  lod = true;
  /** startS: line distance of the start/finish line (laps count when crossing it) */
  constructor(public line: RacingLine, public cars: VehiclePhysics[], private nearest: (x: number, z: number, y?: number) => { i: number; d: number }, public startS = 0) {
    for (const c of cars) this.state.push(this.locate(c, null));
  }

  add(car: VehiclePhysics) {
    this.cars.push(car);
    this.state.push(this.locate(car, null));
  }

  private locate(car: VehiclePhysics, prev: CarState | null): CarState {
    const pts = this.line.pts, n = pts.length, L = this.line.length;
    const { x, z } = car.pos;
    let best = 0;
    if (prev) { // local search around the last index (fast, and robust where the track crosses near itself)
      let bd = Infinity;
      for (let k = -25; k <= 25; k++) {
        const j = this.line.closed ? (prev.i + k + n) % n : Math.max(0, Math.min(n - 1, prev.i + k)), dx = pts[j].x - x, dz = pts[j].z - z, d = dx * dx + dz * dz;
        if (d < bd) { bd = d; best = j; }
      }
      if (bd > 60 * 60) best = this.nearest(x, z, car.pos.y).i;
    } else best = this.nearest(x, z, car.pos.y).i;
    const p = pts[best];
    const cx = p.x - p.nx * p.u, cz = p.z - p.nz * p.u; // track centre at this sample
    const u = (x - cx) * p.nx + (z - cz) * p.nz;
    if (!this.line.closed) return { i: best, s: p.s, u, v: car.tel.speed, lap: 0, progress: p.s - this.startS }; // sprint: no laps
    const rel = (p.s - this.startS + L) % L, prel = prev ? (prev.s - this.startS + L) % L : rel;
    let lap = prev ? prev.lap : rel > L * 0.5 ? -1 : 0; // on the grid behind the line = lap −1, so crossing it starts lap 0
    if (prel > L * 0.8 && rel < L * 0.2) lap++;
    if (prel < L * 0.2 && rel > L * 0.8) lap--;
    return { i: best, s: p.s, u, v: car.tel.speed, lap, progress: lap * L + rel };
  }

  prePhysics() {
    for (let k = 0; k < this.cars.length; k++) {
      const c = this.cars[k];
      this.state[k] = this.locate(c, this.state[k]);
      if (this.focus && this.lod) {
        const d = Math.hypot(c.pos.x - this.focus.x, c.pos.z - this.focus.z);
        c.substeps = d < 150 ? 4 : d < 400 ? 2 : 1; // ponytail: LOD = fewer drivetrain substeps; a kinematic far-AI comes if 8+ cars get slow
      }
    }
  }

  postPhysics() {}

  /** Race order (index into cars), leader first. */
  order(): number[] {
    return this.state.map((_, k) => k).sort((a, b) => this.state[b].progress - this.state[a].progress);
  }
}

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const fwd = v3(), lft = v3(), upv = v3(), tmp = v3();

/** Road-wheel angle (rad) to reach world point (x, z): pure pursuit in the frame of the car's velocity
 *  (so a sliding car is countersteered — the wheels point along the path relative to where it's going),
 *  plus yaw damping toward the yaw rate rD the path asks for, so a catch is unwound in time. */
export function pursuit(car: VehiclePhysics, x: number, z: number, rD: number, betaGain = 0.75) {
  rotate(car.rot, set(tmp, 0, 0, 1), fwd);
  rotate(car.rot, set(tmp, 1, 0, 0), lft);
  const tx = x - car.pos.x, tz = z - car.pos.z;
  const beta = (car.tel.betaDeg * Math.PI) / 180, cb = Math.cos(beta), sb = Math.sin(beta);
  const bx = tx * lft.x + tz * lft.z, bz = tx * fwd.x + tz * fwd.z;
  const lx = bx * cb - bz * sb, lz = bz * cb + bx * sb;
  const kappa = (2 * lx) / Math.max(1, lx * lx + lz * lz);
  return Math.atan(car.spec.wheelbase * kappa) + betaGain * beta + 0.06 * (rD - car.tel.yawRate);
}

/** Road-wheel angle → steering input −1..1 for this car's ratio and lock. */
/** input for a road-wheel angle: the drift/arcade model scales full input to the grip lock at this speed */
export const wheelCmd = (car: VehiclePhysics, delta: number) =>
  Math.max(-1, Math.min(1, car.model === 'drift' ? delta / gripLock(car) : ((delta * 180) / Math.PI) * car.setup.steeringRatio / car.spec.steering.wheelLock));

export class AIDriver implements Steppable {
  active = false;
  readonly profile: Float64Array;
  private rand: () => number;
  private steer = 0;
  private offset = 0; // behaviour offset from the base line (m, + = left)
  private passSide = 0;
  private defendU: number | null = null;
  private mistake = 1; // speed factor for the current corner (> 1 = braking too late)
  private mistakeUntil = -1;
  private wasBraking = false;
  private stuck = 0;
  private delayed: number[] = []; // perceived target speeds (reaction delay)
  private t = 0;
  private wobble = 0;
  private thrCap = 1;
  readonly d: (typeof DIFF)[Difficulty];
  readonly p: (typeof PERS)[Personality];
  debug = { vT: 0, mode: 'line' as 'line' | 'follow' | 'pass' | 'defend' | 'recover' };

  constructor(public car: VehiclePhysics, public field: RaceField, public index: number, public difficulty: Difficulty, public personality: Personality, seed = 1) {
    this.d = DIFF[difficulty];
    this.p = PERS[personality];
    this.rand = rng(seed * 9973 + index * 131);
    this.profile = speedProfile(field.line, car.spec, car.setup, this.d.grip + this.p.grip, this.d.brake + this.p.brake);
    // aids like a player of that level would use; they act through the same physics
    Object.assign(car.settings, { abs: true, tcs: difficulty !== 'expert', esc: difficulty === 'beginner', autoShift: true, autoClutch: true });
  }

  postPhysics() {}

  prePhysics(dt: number) {
    const car = this.car, inp = car.input;
    if (!this.active) { inp.throttle = 0; inp.brake = 0; inp.handbrake = 1; inp.steer = 0; return; } // (brake at a standstill would select reverse)
    this.t += dt;
    const me = this.field.state[this.index];
    const line = this.field.line, pts = line.pts, n = pts.length, L = line.length;
    const v = Math.max(0, car.tel.speed);
    rotate(car.rot, set(tmp, 0, 1, 0), upv);

    // --- recovery: flipped, far off track or stuck → back onto the line (like the player's R) --------
    this.stuck = v < 1.5 ? this.stuck + dt : 0;
    if (upv.y < 0.3 || Math.abs(me.u) > 28 || this.stuck > 4) {
      const p = pts[line.closed ? (me.i - 3 + n) % n : Math.max(0, me.i - 3)], q = pts[Math.max(1, me.i)];
      car.reset({ x: p.x, y: p.y + car.spec.cgHeight + 0.6, z: p.z }, Math.atan2(q.x - p.x, q.z - p.z));
      this.stuck = 0;
      this.debug.mode = 'recover';
      return;
    }

    // --- base line: racing line blended toward the centre for weaker drivers ------------------------
    const baseU = (i: number) => pts[i].u * this.d.line;
    const ahead = (dist: number) => {
      let j = me.i, acc = 0;
      while (acc < dist) { const k = (j + 1) % n; if (!line.closed && k === 0) break; acc += (pts[k].s - pts[j].s + L) % L; j = k; }
      return j;
    };

    // --- other cars ---------------------------------------------------------------------------------
    let vCap = Infinity, want = 0, mode: typeof this.debug.mode = 'line';
    const look = Math.max(30, v * 2.2);
    let behindThreat: { ds: number; closing: number } | null = null;
    for (let k = 0; k < this.field.cars.length; k++) {
      if (k === this.index) continue;
      const o = this.field.state[k];
      const ds = line.closed ? wrap(o.s - me.s, L) : o.s - me.s;
      const myU = baseU(o.i) + this.offset;
      if (ds > 0 && ds < look && Math.abs(o.u - myU) < 2.6) {
        const closing = v - o.v;
        const roomL = line.lim + 1 - o.u, roomR = o.u + line.lim + 1;
        const room = Math.max(roomL, roomR);
        const quicker = this.profile[o.i] > o.v + 1.5 || closing > 1;
        if (quicker && room > 3.2 && this.rand() < this.p.pass + 0.02) {
          if (!this.passSide) this.passSide = roomL > roomR ? 1 : -1;
          want = o.u + this.passSide * 2.9 - baseU(me.i);
          mode = 'pass';
        }
        // never drive into the car ahead: hold a gap until the move is on
        const gap = 7 + v * this.p.gap;
        const alongsideClear = Math.abs(o.u - (baseU(me.i) + this.offset)) > 2.3;
        if (!alongsideClear) {
          const cap = o.v + (ds - gap) * 0.8;
          if (cap < vCap) { vCap = Math.max(0, cap); if (mode !== 'pass') mode = 'follow'; }
        }
      }
      // side by side: keep a car's width
      if (Math.abs(ds) < 6) {
        const du = me.u - o.u;
        if (Math.abs(du) < 2.4) want += Math.sign(du || 1) * (2.4 - Math.abs(du));
      }
      if (ds < 0 && ds > -18 && o.v > v + 0.5) behindThreat = { ds, closing: o.v - v };
    }
    if (mode !== 'pass') this.passSide = 0;

    // defend: cover the inside of the next corner when someone is closing (one move, held to the corner)
    if (behindThreat && this.defendU === null && mode === 'line' && this.rand() < this.p.defend * dt * 4) {
      let c = 0;
      for (let k = 0, j = me.i; k < 75; k++, j = line.closed ? (j + 1) % n : Math.min(n - 1, j + 1)) c += pts[j].curv;
      if (Math.abs(c) > 0.01) this.defendU = Math.sign(c) * Math.min(line.lim, 3.5);
    }
    if (this.defendU !== null) {
      if (Math.abs(pts[me.i].curv) > 0.012 || !behindThreat) this.defendU = null;
      else { want = this.defendU - baseU(me.i); mode = 'defend'; }
    }

    const maxU = line.lim + 0.6;
    const targetOff = Math.max(-maxU - baseU(me.i), Math.min(maxU - baseU(me.i), want));
    const rate = (mode === 'pass' ? 2.2 : 1.4) * dt;
    this.offset += Math.max(-rate, Math.min(rate, targetOff - this.offset));

    // --- steering: pure pursuit on the (offset) line ----------------------------------------------------
    const Ld = Math.max(7, Math.min(32, 5 + v * 0.32));
    const j = ahead(Ld);
    const P = pts[j];
    const tu = baseU(j) + this.offset - P.u; // shift from the racing line at that point
    let delta = pursuit(car, P.x + P.nx * tu, P.z + P.nz * tu, v * pts[me.i].curv);
    this.wobble += ((this.rand() - 0.5) * 2 - this.wobble) * dt * 2;
    delta += this.wobble * 0.004 * this.d.noise * this.p.noise;
    const cmd = wheelCmd(car, delta);
    const sm = Math.min(1, dt * (14 - 8 * this.p.smooth));
    this.steer += (cmd - this.steer) * sm;
    inp.steer = this.steer;

    // --- speed ------------------------------------------------------------------------------------------
    const jt = ahead(4 + v * 0.3);
    let vT = this.profile[jt];
    // mistakes: now and then they go into a braking zone too fast
    const braking = this.profile[jt] < v - 1;
    if (braking && !this.wasBraking && this.rand() < this.p.mistake * (1.4 - this.d.grip)) {
      this.mistake = 1.06 + this.rand() * 0.08;
      this.mistakeUntil = this.t + 3;
    }
    this.wasBraking = braking;
    if (this.t > this.mistakeUntil) this.mistake = 1;
    vT *= this.mistake;
    const offRoad = Math.abs(me.u) > line.lim + 2.5;
    if (offRoad) vT *= 0.85; // off the road: less grip, be careful
    vT = Math.min(vT, vCap);
    // reaction delay: act on what they saw `react` seconds ago (only when it's slower — braking late)
    this.delayed.push(vT);
    const lag = Math.round(this.d.react / dt);
    const seen = this.delayed.length > lag ? this.delayed.shift()! : vT;
    const vAim = Math.max(seen, vT) === vT ? Math.max(vT, Math.min(seen, vT + 3)) : vT;
    this.debug.vT = vAim;
    this.debug.mode = mode;
    const err = vAim - v;
    let thr = 0, brk = 0;
    if (err > 0) thr = Math.min(1, 0.35 + err * 0.3);
    else if (err > -1.2) thr = Math.max(0, 0.35 + err * 0.3);
    else brk = Math.min(1, (-err - 1.2) * 0.45 + 0.25);
    if (offRoad) brk = Math.min(brk, 0.3); // …and no stamping on the brakes with wheels on the kerb/grass mid-corner
    // throttle discipline by feel: ease off when the driven wheels spin or the rear steps out
    // (ρ = combined slip / peak slip of the driven tires: what a driver feels through the seat)
    const r = car.tel.rho, drv = car.spec.drive.layout;
    const slip = drv === 'FWD' ? Math.max(r[0], r[1]) : drv === 'RWD' ? Math.max(r[2], r[3]) : Math.max(r[0], r[1], r[2], r[3]);
    const feel = 0.92 + 0.25 * (1 - this.d.grip);
    this.thrCap = slip > feel ? Math.max(0.1, this.thrCap - dt * 4 * (1 + (slip - feel) * 4)) : Math.min(1, this.thrCap + dt * 1.2);
    thr = Math.min(thr, this.thrCap);
    const ab = Math.abs(car.tel.betaDeg);
    if (ab > 7 && v > 8) thr *= Math.max(0, 1 - (ab - 7) / 8);
    // …but a lift-off slide (tail out with the driven rear wheels engine-braking) is caught with a
    // little balancing throttle, not by lifting further
    // (κ tells them apart: in a power slide the driven wheels spin, in a lift-off slide they don't)
    const spin = Math.max(car.tel.kappa[2], car.tel.kappa[3]);
    if (ab > 7 && v > 8 && !brk && drv !== 'FWD' && spin < 0.06) thr = Math.max(thr, 0.22);
    thr = Math.min(1, Math.max(0, thr + (this.rand() - 0.5) * 0.04 * this.d.noise * this.p.noise));
    inp.throttle = thr;
    inp.brake = brk;
    inp.handbrake = 0;
  }
}
