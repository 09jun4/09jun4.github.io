// Engine (torque curve, throttle lag, idle governor, limiter, engine braking,
// turbo / supercharger boost) and gearbox state (gear, shift timing).
// The crank's rotation itself is integrated by the drivetrain solver.
import type { EngineSpec, GearboxSpec } from '../vehicles/types';

export const RPM = 60 / (2 * Math.PI); // rad/s → rpm

export function interpCurve(curve: [number, number][], x: number): number {
  if (x <= curve[0][0]) return curve[0][1];
  for (let i = 1; i < curve.length; i++) {
    if (x <= curve[i][0]) {
      const [x0, y0] = curve[i - 1];
      const [x1, y1] = curve[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return curve[curve.length - 1][1];
}

export class Engine {
  omega: number; // rad/s
  throttle = 0; // actual (lagged) throttle 0..1
  boost = 0; // bar
  cut = false; // limiter / shift cut active
  torque = 0; // last net torque (Nm)
  bovEvent = 0; // >0 for a step when the blow-off valve vents (audio)
  private limiterOn = false;

  constructor(public spec: EngineSpec) {
    this.omega = spec.idleRpm / RPM;
  }

  get rpm(): number {
    return this.omega * RPM;
  }

  /** Advance throttle actuator and boost (once per physics step). */
  update(dt: number, throttleCmd: number) {
    const s = this.spec;
    const rpm = this.rpm;
    // Idle governor: opens the throttle as rpm falls under idle.
    const g0 = interpCurve(s.torqueCurve, s.idleRpm);
    const hold = s.friction / (g0 + s.friction); // throttle that balances drag at idle
    const idleThr = Math.min(0.5, Math.max(0, hold + ((s.idleRpm - rpm) / 300) * 0.3));
    const target = Math.max(throttleCmd, idleThr);
    this.throttle += (target - this.throttle) * Math.min(1, dt / s.throttleLag);
    // Limiter with hysteresis.
    if (rpm > s.limiter) this.limiterOn = true;
    else if (rpm < s.limiter - 180) this.limiterOn = false;

    this.bovEvent = 0;
    if (s.turbo) {
      const t = s.turbo;
      // Exhaust energy ∝ rpm × load; the turbo can only reach full boost above fullRpm.
      const reach = Math.min(1, Math.max(0, (rpm - t.minRpm) / (t.fullRpm - t.minRpm)));
      const tgt = t.maxBoost * reach * Math.pow(this.throttle, 1.5);
      if (tgt > this.boost) this.boost += (tgt - this.boost) * Math.min(1, dt / t.spoolTime);
      else {
        // Lift: the blow-off valve dumps boost quickly.
        if (throttleCmd < 0.2 && this.boost > 0.35 && this.throttle > 0.5) this.bovEvent = this.boost;
        this.boost += (tgt - this.boost) * Math.min(1, dt / (throttleCmd < 0.2 ? 0.12 : 0.4));
      }
    } else if (s.supercharger) {
      const sc = s.supercharger;
      const n = rpm / s.limiter;
      const shape = sc.kind === 'roots' ? Math.min(1, rpm / 2500) : n * n;
      this.boost = sc.maxBoost * shape * this.throttle; // belt driven: no lag
    }
  }

  /** Torque the engine could make now at the current throttle (no ignition cut). */
  available(): number {
    const s = this.spec;
    let t = interpCurve(s.torqueCurve, Math.max(this.rpm, s.idleRpm * 0.6));
    if (s.turbo) t *= 1 + this.boost * s.turbo.boostGain;
    if (s.supercharger) t *= 1 + this.boost * s.supercharger.boostGain;
    return t * this.throttle;
  }

  /** Net crank torque at the current state (combustion − friction − pumping). */
  netTorque(cutExtra: number): number {
    const s = this.spec;
    const rpm = Math.max(0, this.rpm);
    const ignition = this.limiterOn || cutExtra >= 1 ? 0 : 1 - cutExtra;
    this.cut = ignition < 1;
    let gross = interpCurve(s.torqueCurve, Math.max(rpm, s.idleRpm * 0.6));
    if (s.turbo) gross *= 1 + this.boost * s.turbo.boostGain;
    if (s.supercharger) gross *= 1 + this.boost * s.supercharger.boostGain;
    const drag = s.friction + (s.engineBrake - s.friction) * Math.min(1, rpm / s.limiter);
    const thr = this.throttle * ignition;
    let t = thr * gross - (1 - thr) * drag;
    if (s.supercharger) t -= this.boost * s.supercharger.dragPerBar * 0.3;
    if (rpm < 200 && t < 0) t *= rpm / 200; // no drag torque spinning it backwards
    this.torque = t;
    return t;
  }
}

/** Gear selection and shift timing. gear: -1 = R, 0 = N, 1.. = forward. */
export class Gearbox {
  gear = 1;
  target = 1;
  shiftT = 0; // remaining shift time (s)
  lastShift: 'up' | 'down' | null = null;
  ratios: number[];
  final: number;

  constructor(public spec: GearboxSpec) {
    this.ratios = spec.ratios.slice();
    this.final = spec.final;
  }

  get top(): number {
    return this.ratios.length;
  }

  get shifting(): boolean {
    return this.shiftT > 0;
  }

  /** Total ratio engine:wheel for the engaged gear (0 in neutral or mid-shift). */
  ratio(): number {
    if (this.shiftT > 0 || this.gear === 0) return 0;
    if (this.gear < 0) return -this.spec.reverse * this.final;
    return this.ratios[this.gear - 1] * this.final;
  }

  ratioOf(g: number): number {
    if (g === 0) return 0;
    if (g < 0) return -this.spec.reverse * this.final;
    return this.ratios[g - 1] * this.final;
  }

  request(g: number, maxGear = this.top): boolean {
    g = Math.max(-1, Math.min(maxGear, g));
    if (g === this.target) return false;
    this.lastShift = g > this.target ? 'up' : 'down';
    this.target = g;
    this.shiftT = this.spec.shiftTime;
    this.gear = 0;
    return true;
  }

  update(dt: number) {
    if (this.shiftT > 0) {
      this.shiftT -= dt;
      if (this.shiftT <= 0) {
        this.shiftT = 0;
        this.gear = this.target;
      }
    }
  }
}
