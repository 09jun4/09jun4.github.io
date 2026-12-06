// Drivetrain: crank, gearbox shaft, diff carriers and four wheels as rotating
// bodies joined by velocity constraints, solved together every substep.
//
//   clutch      ω_engine − G·ω_shaft = 0          |T| ≤ clutch capacity
//   open diff   ω_carrier − ½ω_L − ½ω_R = 0       (equal torque split)
//   LSD         ω_L − ω_R = 0                      |T| ≤ preload + lock·|T_in|
//   centre diff ω_shaft − k_F·ω_F − k_R·ω_R = 0    (torque split k_F : k_R)
//   brake       ω_wheel = 0                        |T| ≤ brake + rolling resistance
//
// Tire torque is folded in linearly-implicitly (the wheel's effective inertia
// grows by h·r·∂Fx/∂ω), which keeps the stiff wheel/tire loop stable at
// low speed without tiny time steps. Tire slip uses relaxation lengths,
// updated implicitly, so forces build up over a short rolling distance and
// a parked car is held by tire deflection instead of jittering.
import type { DiffSpec, DriveSpec } from '../vehicles/types';
import { tireForces, type TireOut, type TireState } from './TireModel';
import type { Engine } from './Powertrain';

export interface WheelDyn {
  tire: TireState;
  radius: number;
  inertia: number;
  omega: number; // rad/s
  kappa: number; // relaxed slip ratio
  tanA: number; // relaxed tan(slip angle)
  // inputs for this step
  vx: number;
  vy: number;
  Fz: number;
  mu: number;
  camber: number;
  camberSlip: number;
  brake: number; // Nm available (brakes + rolling resistance)
  // outputs (averaged over the step)
  fx: number;
  fy: number;
  rho: number;
  driveTorque: number; // Nm delivered by the drivetrain (last substep)
}

const MAXC = 12;
const NB = 8; // engine, shaft, front carrier, rear carrier, 4 wheels
const ENG = 0, SHAFT = 1, FC = 2, RC = 3, W0 = 4;

export class Drivetrain {
  // body state
  readonly w = new Float64Array(NB);
  readonly invI = new Float64Array(NB);
  private I = new Float64Array(NB);
  // constraint rows (up to 3 bodies each)
  private ca = new Int32Array(MAXC);
  private cb = new Int32Array(MAXC);
  private cc = new Int32Array(MAXC);
  private ja = new Float64Array(MAXC);
  private jb = new Float64Array(MAXC);
  private jc = new Float64Array(MAXC);
  private lo = new Float64Array(MAXC);
  private hi = new Float64Array(MAXC);
  private lam = new Float64Array(MAXC);
  private A = new Float64Array(MAXC * MAXC);
  private rhs = new Float64Array(MAXC);
  private clamped = new Uint8Array(MAXC);
  private m = 0;
  private free = new Float64Array(NB);
  private cLow = new Float64Array(4);
  private cLat = new Float64Array(4);
  private tout: TireOut = { fx: 0, fy: 0, rho: 0, muX: 0, muY: 0 };

  clutchTorque = 0; // Nm through the clutch (last substep), + = driving
  shaftTorque = 0; // Nm into the diff(s)
  diffPreload = 0;
  diffAccel = 0;
  diffDecel = 0;

  constructor(public drive: DriveSpec, engineInertia: number, shaftInertia: number) {
    this.I[ENG] = engineInertia;
    this.I[SHAFT] = shaftInertia;
    this.I[FC] = this.I[RC] = 0.04;
    const d = drive.layout === 'FWD' ? drive.front! : drive.rear!;
    this.diffPreload = d.preload;
    this.diffAccel = d.accelLock;
    this.diffDecel = d.decelLock;
  }

  private row(a: number, ja: number, b: number, jb: number, c: number, jc: number, lo: number, hi: number) {
    const i = this.m++;
    this.ca[i] = a; this.ja[i] = ja;
    this.cb[i] = b; this.jb[i] = jb;
    this.cc[i] = c; this.jc[i] = jc;
    this.lo[i] = lo; this.hi[i] = hi;
  }

  private diffRows(spec: DiffSpec | undefined, carrier: number, l: number, r: number, tin: number, h: number, driven: boolean) {
    this.row(carrier, 1, l, -0.5, r, -0.5, -Infinity, Infinity);
    if (!spec) return;
    if (spec.type === 'spool') this.row(l, 1, r, -1, -1, 0, -Infinity, Infinity);
    else if (spec.type === 'lsd') {
      // The player-tunable diff uses the setup values; others use the spec.
      const pre = driven ? this.diffPreload : spec.preload;
      const acc = driven ? this.diffAccel : spec.accelLock;
      const dec = driven ? this.diffDecel : spec.decelLock;
      const lim = (pre + (tin >= 0 ? acc : dec) * Math.abs(tin)) * h;
      this.row(l, 1, r, -1, -1, 0, -lim, lim);
    }
  }

  /**
   * Advance the drivetrain by dt in n substeps. The chassis velocities in
   * `wheels` are held fixed; the averaged tire forces are written back.
   */
  step(dt: number, n: number, wheels: WheelDyn[], engine: Engine, ratio: number, clutchCap: number, efficiency: number, cut: number) {
    const h = dt / n;
    const w = this.w;
    w[ENG] = engine.omega;
    for (let i = 0; i < 4; i++) {
      const wh = wheels[i];
      w[W0 + i] = wh.omega;
      this.I[W0 + i] = wh.inertia;
      wh.fx = wh.fy = wh.rho = 0;
    }
    const tout = this.tout;
    const layout = this.drive.layout;
    const kF = this.drive.centerSplit ?? 0.5;
    const free = this.free;

    for (let s = 0; s < n; s++) {
      // --- Unconstrained velocities -------------------------------------------
      let te = engine.netTorque(cut);
      if (te > 0 && ratio !== 0 && clutchCap > 0) te *= efficiency;
      this.invI[ENG] = 1 / this.I[ENG];
      free[ENG] = w[ENG] + (h * te) / this.I[ENG];
      for (let b = SHAFT; b <= RC; b++) {
        this.invI[b] = 1 / this.I[b];
        free[b] = w[b];
      }
      for (let i = 0; i < 4; i++) {
        const wh = wheels[i];
        const b = W0 + i;
        const sp = wh.tire.spec;
        if (wh.Fz <= 0) {
          this.cLow[i] = this.cLat[i] = 0;
          wh.kappa = 0;
          wh.tanA = 0;
          this.invI[b] = 1 / wh.inertia;
          free[b] = w[b];
          continue;
        }
        const ax = Math.abs(wh.vx);
        wh.tanA = (wh.tanA + (h / sp.relaxY) * wh.vy) / (1 + (h * ax) / sp.relaxY);
        const D = 1 + (h * ax) / sp.relaxX;
        const kTrial = (wh.kappa + (h / sp.relaxX) * (w[b] * wh.radius - wh.vx)) / D;
        const f0 = tireForces(wh.tire, wh.Fz, kTrial, wh.tanA, wh.mu, wh.camber, wh.camberSlip, tout).fx;
        const dk = 1e-4;
        const f1 = tireForces(wh.tire, wh.Fz, kTrial + dk, wh.tanA, wh.mu, wh.camber, wh.camberSlip, tout).fx;
        const slope = Math.max(0, (f1 - f0) / dk); // ∂Fx/∂κ, ≥ 0 so the implicit term only stabilizes
        // Low-speed damping (fades out by 5 m/s): the relaxation spring + wheel inertia is
        // otherwise an undamped oscillator near standstill. ζ ≈ 0.6 of the tire spring.
        const fade = Math.max(0, 1 - ax / 5);
        const kRot = (slope * wh.radius * wh.radius) / sp.relaxX;
        const cLow = (fade * 1.2 * Math.sqrt(kRot * wh.inertia)) / (wh.radius * wh.radius);
        this.cLow[i] = cLow;
        const fd = cLow * (w[b] * wh.radius - wh.vx);
        const kw = (slope * h * wh.radius) / (sp.relaxX * D) + cLow * wh.radius; // ∂Fx/∂ω
        const Ieff = wh.inertia + h * wh.radius * kw;
        this.invI[b] = 1 / Ieff;
        free[b] = w[b] + (h * -wh.radius * (f0 + fd)) / Ieff;
        if (s === 0) {
          // lateral counterpart, applied on the chassis
          const cA = (wh.Fz * tout.muY * 2.5) / Math.tan((sp.peakAngle * Math.PI) / 180);
          // only inside the linear range: a sliding tire is already damped by friction
          this.cLat[i] = fade * Math.max(0, 1 - tout.rho) * 1.2 * Math.sqrt((cA / sp.relaxY) * (wh.Fz / 9.81));
        }
      }

      // --- Constraints ---------------------------------------------------------
      this.m = 0;
      const tin = this.shaftTorque;
      if (ratio !== 0 && clutchCap > 0) this.row(ENG, 1, SHAFT, -ratio, -1, 0, -clutchCap * h, clutchCap * h);
      if (layout === 'RWD') this.diffRows(this.drive.rear, SHAFT, W0 + 2, W0 + 3, tin, h, true);
      else if (layout === 'FWD') this.diffRows(this.drive.front, SHAFT, W0, W0 + 1, tin, h, true);
      else {
        this.row(SHAFT, 1, FC, -kF, RC, -(1 - kF), -Infinity, Infinity);
        const c = this.drive.center;
        if (c) {
          const lim = c.type === 'spool' ? Infinity : (c.preload + c.accelLock * Math.abs(tin)) * h;
          this.row(FC, 1, RC, -1, -1, 0, -lim, lim);
        }
        this.diffRows(this.drive.front, FC, W0, W0 + 1, tin * kF, h, false);
        this.diffRows(this.drive.rear, RC, W0 + 2, W0 + 3, tin * (1 - kF), h, true);
      }
      for (let i = 0; i < 4; i++) {
        const tb = wheels[i].brake * h;
        if (tb > 0) this.row(W0 + i, 1, -1, 0, -1, 0, -tb, tb);
      }
      this.solve(free);
      for (let b = 0; b < NB; b++) w[b] = free[b];
      for (let i = 0; i < this.m; i++) {
        const l = this.lam[i];
        if (l === 0) continue;
        w[this.ca[i]] += this.invI[this.ca[i]] * this.ja[i] * l;
        if (this.cb[i] >= 0) w[this.cb[i]] += this.invI[this.cb[i]] * this.jb[i] * l;
        if (this.cc[i] >= 0) w[this.cc[i]] += this.invI[this.cc[i]] * this.jc[i] * l;
      }
      if (w[ENG] < 0) w[ENG] = 0; // the crank can't run backwards
      // Clutch torque: impulse on the shaft side is −ratio·λ.
      const lc = ratio !== 0 && clutchCap > 0 ? this.lam[0] : 0;
      this.clutchTorque = -lc / h;
      this.shaftTorque = (-ratio * lc) / h;

      // --- Final tire forces with the new wheel speeds ------------------------------
      for (let i = 0; i < 4; i++) {
        const wh = wheels[i];
        if (wh.Fz <= 0) continue;
        const sp = wh.tire.spec;
        const D = 1 + (h * Math.abs(wh.vx)) / sp.relaxX;
        wh.kappa = (wh.kappa + (h / sp.relaxX) * (w[W0 + i] * wh.radius - wh.vx)) / D;
        if (wh.kappa > 20) wh.kappa = 20;
        else if (wh.kappa < -20) wh.kappa = -20;
        tireForces(wh.tire, wh.Fz, wh.kappa, wh.tanA, wh.mu, wh.camber, wh.camberSlip, tout);
        // damping never pushes the total past the friction limit
        const lx = tout.muX * wh.Fz, ly = tout.muY * wh.Fz;
        const fx = Math.max(-lx, Math.min(lx, tout.fx + this.cLow[i] * (w[W0 + i] * wh.radius - wh.vx)));
        const fy = Math.max(-ly, Math.min(ly, tout.fy - this.cLat[i] * wh.vy));
        wh.fx += fx / n;
        wh.fy += fy / n;
        wh.rho += tout.rho / n;
      }
    }
    engine.omega = w[ENG];
    for (let i = 0; i < 4; i++) {
      wheels[i].omega = w[W0 + i];
      wheels[i].driveTorque = this.wheelDrive(i);
    }
  }

  private wheelDrive(i: number): number {
    // Torque the diff rows put on wheel i in the last substep (telemetry).
    let t = 0;
    const b = W0 + i;
    for (let k = 0; k < this.m; k++) {
      if (this.cb[k] === b) t += this.jb[k] * this.lam[k];
      else if (this.cc[k] === b) t += this.jc[k] * this.lam[k];
      else if (this.ca[k] === b && this.cb[k] >= 0) t += this.ja[k] * this.lam[k];
    }
    return t;
  }

  /** Boxed linear solve J·M⁻¹·Jᵀ·λ = −J·v by clamping the worst violator until feasible. */
  private solve(v: Float64Array) {
    const m = this.m;
    const A = this.A, rhs = this.rhs, lam = this.lam, cl = this.clamped, invI = this.invI;
    const ca = this.ca, cb = this.cb, cc = this.cc, ja = this.ja, jb = this.jb, jc = this.jc;
    if (m === 0) return;
    // J·M⁻¹·Jᵀ (sparse rows of ≤3 entries)
    for (let i = 0; i < m; i++) {
      rhs[i] = -(ja[i] * v[ca[i]] + (cb[i] >= 0 ? jb[i] * v[cb[i]] : 0) + (cc[i] >= 0 ? jc[i] * v[cc[i]] : 0));
      for (let j = 0; j < m; j++) {
        let s = ja[i] * invI[ca[i]] * this.coef(j, ca[i]);
        if (cb[i] >= 0) s += jb[i] * invI[cb[i]] * this.coef(j, cb[i]);
        if (cc[i] >= 0) s += jc[i] * invI[cc[i]] * this.coef(j, cc[i]);
        A[i * MAXC + j] = s + (i === j ? 1e-12 : 0);
      }
      cl[i] = 0;
      lam[i] = 0;
    }
    for (let iter = 0; iter <= m; iter++) {
      this.solveFree(m);
      let worst = -1, worstV = 0;
      for (let i = 0; i < m; i++) {
        if (cl[i]) continue;
        const over = lam[i] > this.hi[i] ? lam[i] - this.hi[i] : lam[i] < this.lo[i] ? this.lo[i] - lam[i] : 0;
        const rel = over / (Math.abs(this.hi[i]) + 1e-9);
        if (rel > worstV) { worstV = rel; worst = i; }
      }
      if (worst < 0) break;
      cl[worst] = 1;
      lam[worst] = lam[worst] > this.hi[worst] ? this.hi[worst] : this.lo[worst];
    }
  }

  private coef(j: number, body: number): number {
    return (this.ca[j] === body ? this.ja[j] : 0) + (this.cb[j] === body ? this.jb[j] : 0) + (this.cc[j] === body ? this.jc[j] : 0);
  }

  // Gaussian elimination on the unclamped rows (clamped λ moved to the right side).
  private M = new Float64Array(MAXC * (MAXC + 1));
  private idx = new Int32Array(MAXC);
  private solveFree(m: number) {
    const A = this.A, lam = this.lam, cl = this.clamped, M = this.M, idx = this.idx;
    let n = 0;
    for (let i = 0; i < m; i++) if (!cl[i]) idx[n++] = i;
    const W = n + 1;
    for (let r = 0; r < n; r++) {
      const i = idx[r];
      let b = this.rhs[i];
      for (let j = 0; j < m; j++) if (cl[j]) b -= A[i * MAXC + j] * lam[j];
      for (let c = 0; c < n; c++) M[r * W + c] = A[i * MAXC + idx[c]];
      M[r * W + n] = b;
    }
    for (let c = 0; c < n; c++) {
      let p = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(M[r * W + c]) > Math.abs(M[p * W + c])) p = r;
      if (p !== c) for (let k = c; k <= n; k++) { const t = M[c * W + k]; M[c * W + k] = M[p * W + k]; M[p * W + k] = t; }
      const d = M[c * W + c];
      if (Math.abs(d) < 1e-15) continue;
      for (let r = c + 1; r < n; r++) {
        const f = M[r * W + c] / d;
        if (f !== 0) for (let k = c; k <= n; k++) M[r * W + k] -= f * M[c * W + k];
      }
    }
    for (let c = n - 1; c >= 0; c--) {
      let s = M[c * W + n];
      for (let k = c + 1; k < n; k++) s -= M[c * W + k] * lam[idx[k]];
      const d = M[c * W + c];
      lam[idx[c]] = Math.abs(d) < 1e-15 ? 0 : s / d;
    }
  }
}
