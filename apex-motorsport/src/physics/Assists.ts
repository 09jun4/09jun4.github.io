// Driver aids. They act on the same actuators the driver uses: per-wheel brake
// pressure (ABS, ESC) and engine ignition cut (TCS, ESC). Nothing here adds grip.

export interface AssistSettings {
  abs: boolean;
  tcs: boolean;
  esc: boolean;
}

export interface AssistInput {
  dt: number;
  speed: number; // forward m/s
  braking: number; // driver brake 0..1
  kappa: number[]; // per wheel slip ratio
  peakSlip: number[]; // per wheel peak slip ratio
  driven: boolean[];
  yawRate: number; // rad/s, + = left
  steerAngle: number; // rad road wheel (mean)
  wheelbase: number;
  muEst: number; // rough grip level for the reference yaw-rate limit
  beta: number; // body slip angle rad
}

export class Assists {
  absFactor = [1, 1, 1, 1];
  escBrake = [0, 0, 0, 0]; // Nm extra per wheel
  tcsCut = 0;
  private tcsI = 0;
  escCut = 0;
  absActive = false;
  tcsActive = false;
  escActive = false;

  constructor(public set: AssistSettings) {}

  update(a: AssistInput, brakeMax: number) {
    const { dt } = a;
    // ABS: release a wheel that slides past its peak, re-apply when it recovers.
    this.absActive = false;
    for (let i = 0; i < 4; i++) {
      const locking = this.set.abs && a.braking > 0.05 && a.speed > 2.5 && a.kappa[i] < -a.peakSlip[i] * 1.2;
      if (locking) {
        this.absFactor[i] = Math.max(0.15, this.absFactor[i] - dt * 14);
        this.absActive = true;
      } else this.absFactor[i] = Math.min(1, this.absFactor[i] + dt * 7);
    }
    // TCS: PI control of ignition cut that holds the worst driven wheel near its peak slip.
    let spin = 0;
    for (let i = 0; i < 4; i++) if (a.driven[i]) spin = Math.max(spin, a.kappa[i] / a.peakSlip[i]);
    if (this.set.tcs && a.speed > -1) {
      const e = Math.min(3, spin - 1.0);
      this.tcsI = Math.max(0, Math.min(0.9, this.tcsI + dt * 4 * e));
      this.tcsCut = Math.max(0, Math.min(0.95, this.tcsI + 0.35 * e));
    } else this.tcsCut = this.tcsI = 0;
    this.tcsActive = this.tcsCut > 0.05;

    // ESC: compare yaw rate with what the steering asks for (bicycle model).
    this.escBrake.fill(0);
    this.escCut = Math.max(0, this.escCut - dt * 2);
    this.escActive = false;
    if (!this.set.esc || a.speed < 5) return;
    const v = a.speed;
    const K = 0.0012; // s²/m² mild understeer reference
    let rRef = (v * a.steerAngle) / (a.wheelbase * (1 + K * v * v));
    const rMax = (0.85 * a.muEst * 9.81) / v;
    rRef = Math.max(-rMax, Math.min(rMax, rRef));
    const r = a.yawRate;
    const err = r - rRef;
    const over = (Math.abs(r) > Math.abs(rRef) + 0.06 && Math.sign(err) === Math.sign(r)) || Math.abs(a.beta) > 0.1;
    const under = !over && Math.abs(rRef) > 0.1 && Math.abs(r) < Math.abs(rRef) - 0.12;
    if (over) {
      // Turning left too much → brake the outer (right) front to yaw right.
      const left = Math.abs(a.beta) > 0.1 ? a.beta < 0 : r > 0;
      const tq = Math.min(brakeMax * 0.6, brakeMax * (Math.abs(err) * 1.6 + Math.max(0, Math.abs(a.beta) - 0.1) * 4));
      this.escBrake[left ? 1 : 0] = tq;
      this.escCut = Math.min(0.8, this.escCut + dt * 6);
      this.escActive = true;
    } else if (under) {
      const left = rRef > 0;
      this.escBrake[left ? 2 : 3] = Math.min(brakeMax * 0.4, brakeMax * Math.abs(err) * 1.2);
      this.escActive = true;
    }
  }
}
