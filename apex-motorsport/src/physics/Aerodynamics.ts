// Aerodynamic forces: drag, front/rear downforce with wing angle, ride-height
// (ground effect) and pitch sensitivity through the per-axle ride heights.
import type { AeroSpec } from '../vehicles/types';

const RHO = 1.225; // kg/m³ air density

export interface AeroOut {
  drag: number; // N (opposes motion)
  front: number; // N downforce at the front axle
  rear: number; // N downforce at the rear axle
}

/**
 * @param v forward airspeed (m/s)
 * @param wing rear wing angle (deg)
 * @param rideF front ride height (m, body floor above ground)
 * @param rideR rear ride height (m)
 * @param roll body roll (rad), large roll spoils the underbody flow
 */
export function aeroForces(a: AeroSpec, v: number, wing: number, rideF: number, rideR: number, roll: number, out: AeroOut): AeroOut {
  const q = 0.5 * RHO * v * v;
  const ge = (h: number) => 1 + Math.max(-0.4, Math.min(0.5, a.rideSens * (a.refRideHeight - h)));
  const rollLoss = 1 - Math.min(0.25, Math.abs(roll) * 3);
  const clF = a.clAFront > 0 ? a.clAFront * ge(rideF) * rollLoss : a.clAFront;
  const clR = (a.clARear > 0 ? a.clARear * ge(rideR) * rollLoss : a.clARear) + a.wingClPerDeg * wing;
  out.front = q * clF;
  out.rear = q * clR;
  out.drag = q * (a.cdA + a.wingCdPerDeg * wing);
  return out;
}
