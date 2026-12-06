// Tire model: Pacejka Magic Formula on a normalized combined-slip vector.
//
//   sx = κ / κ_peak            sy = tan α / tan α_peak          ρ = |(sx, sy)|
//   F(ρ) = sin(C·atan(Bρ − E(Bρ − atan Bρ)))   (B solved so the peak is at ρ = 1)
//   Fx =  μx·Fz·F(ρ)·sx/ρ       Fy = −μy·Fz·F(ρ)·sy/ρ
//
// Because both forces come from the same ρ, longitudinal and lateral slip share
// one friction budget (wheelspin kills side grip → power oversteer; locked
// brakes kill steering), and past ρ = 1 the force falls off toward sin(Cπ/2).
// Load sensitivity, pressure and camber scale μ and the peak slips.
// Values are reasonable starting points, not measured tire data.
import type { TireSpec } from '../vehicles/types';

/** Solve B so that the Magic Formula peaks exactly at s = 1 for given C, E. */
export function solveB(C: number, E: number): number {
  const X = Math.tan(Math.PI / (2 * C)); // need B − E(B − atan B) = X
  let B = X;
  for (let i = 0; i < 30; i++) {
    const g = B - E * (B - Math.atan(B)) - X;
    const dg = 1 - E * (1 - 1 / (1 + B * B));
    B -= g / dg;
  }
  return B;
}

export function mf(s: number, B: number, C: number, E: number): number {
  const Bs = B * s;
  return Math.sin(C * Math.atan(Bs - E * (Bs - Math.atan(Bs))));
}

export interface TireState {
  spec: TireSpec;
  Bx: number;
  By: number;
  pressure: number; // kPa (setup)
}

export function makeTire(spec: TireSpec, pressure = spec.optPressure): TireState {
  return { spec, Bx: solveB(spec.shapeX, spec.curvature), By: solveB(spec.shapeY, spec.curvature), pressure };
}

export interface TireOut {
  fx: number;
  fy: number;
  rho: number; // combined normalized slip (>1 = past the peak)
  muX: number; // effective peak μ used
  muY: number;
}

/**
 * @param Fz normal load (N)
 * @param kappa slip ratio (relaxed state)
 * @param tanA tan of slip angle (relaxed state), + when the contact patch slides left
 * @param muSurf surface friction multiplier
 * @param camber effective camber to the road (rad, negative = top in)
 * @param camberSlip equivalent tan α added by camber thrust (already signed per side)
 */
export function tireForces(t: TireState, Fz: number, kappa: number, tanA: number, muSurf: number, camber: number, camberSlip: number, out: TireOut): TireOut {
  const s = t.spec;
  if (Fz <= 0) {
    out.fx = out.fy = out.rho = 0;
    return out;
  }
  const load = Fz / s.nominalLoad;
  // Pressure: μ is best at the optimum, stiffness rises with pressure.
  const dp = (t.pressure - s.optPressure) / s.optPressure;
  const pressMu = 1 - s.pressureSens * dp * dp;
  const stiff = Math.sqrt(s.optPressure / t.pressure);
  // Load sensitivity: μ drops as load rises; peak slip grows a little.
  const loadMu = Math.max(0.55, 1 - s.loadSens * (load - 1));
  const dc = camber - (s.optCamber * Math.PI) / 180;
  const camMu = Math.max(0.6, 1 - s.camberSens * dc * dc);
  const base = s.mu * muSurf * pressMu * loadMu;
  const muX = base * (1 - 0.35 * s.camberSens * camber * camber);
  const muY = base * camMu * (s.latMu ?? 1);
  const kPk = s.peakSlip * stiff * (1 + 0.15 * (load - 1));
  const aPk = Math.tan((s.peakAngle * Math.PI) / 180) * stiff * (1 + 0.25 * (load - 1));
  const sx = kappa / kPk;
  const sy = (tanA + camberSlip) / aPk;
  const rho = Math.hypot(sx, sy);
  out.rho = rho;
  out.muX = muX;
  out.muY = muY;
  if (rho < 1e-9) {
    out.fx = out.fy = 0;
    return out;
  }
  // Blend the shape by slip direction (pure longitudinal vs pure lateral).
  const wx = (sx * sx) / (rho * rho);
  const C = s.shapeX * wx + s.shapeY * (1 - wx);
  const B = t.Bx * wx + t.By * (1 - wx);
  const f = mf(rho, B, C, s.curvature) / rho;
  out.fx = muX * Fz * f * sx;
  out.fy = -muY * Fz * f * sy;
  return out;
}
