// STREET 3 — modern light FR: 2.4L flat-four NA (low bonnet, low CG), 1290 kg, deliberately
// modest touring tyres. Not much power and not much grip, so it slides early and gently at
// legal-ish speeds: the friendliest car for learning car control. Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const streetLightFr: VehicleSpec = {
  id: 'street-light-fr', name: 'Fennec S', maker: 'Aster', category: 'street',
  blurb: '현대식 경량 FR · 2.4L 수평대향 4기통 자연흡기, 1290kg. 힘도 그립도 적당해서 낮은 속도에서 일찍, 부드럽게 미끄러져요 — 차 다루기를 배우기 가장 좋은 차.',
  mass: 1290, frontWeight: 0.53, wheelbase: 2.575, trackFront: 1.52, trackRear: 1.55, cgHeight: 0.46, gyration: [0.58, 1.08, 1.12],
  body: { length: 4.27, width: 1.78, height: 1.31, color: 0x1aa3d9, style: 'coupe' },
  engine: {
    label: '2.4L Flat-4 NA', cylinders: 4, firing: 'boxer',
    torqueCurve: [[800, 170], [1500, 200], [2500, 225], [3700, 250], [4500, 245], [5500, 240], [6500, 232], [7000, 220], [7500, 195]],
    idleRpm: 800, redline: 7400, limiter: 7500, inertia: 0.13, friction: 17, engineBrake: 60, throttleLag: 0.05,
  },
  gearbox: { ratios: [3.63, 2.19, 1.54, 1.21, 1.0, 0.77], reverse: 3.44, final: 4.1, shiftTime: 0.26, efficiency: 0.89, shaftInertia: 0.04 },
  clutchTorque: 420,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 30, accelLock: 0.35, decelLock: 0.2 } },
  front: {
    tire: { ...TIRE.street, radius: 0.317, width: 0.215, inertia: 1.0, nominalLoad: 3300 },
    spring: 40000, bump: 2400, rebound: 4000, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 16000,
    camber: -1.0, toe: 0, rollCenter: 0.05, camberComp: 0.4, brakeTorque: 1900,
  },
  rear: {
    tire: { ...TIRE.street, radius: 0.317, width: 0.215, inertia: 1.0, nominalLoad: 3000 },
    spring: 38000, bump: 2300, rebound: 3800, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 8000,
    camber: -1.2, toe: 0.1, rollCenter: 0.1, camberComp: 0.5, brakeTorque: 1200,
  },
  aero: { cdA: 0.6, clAFront: -0.04, clARear: -0.02, wingAngle: 0, wingRange: [0, 0], wingClPerDeg: 0.02, wingCdPerDeg: 0.005, refRideHeight: 0.13, rideSens: 0.5 },
  steering: { ratio: 13.5, wheelLock: 450, maxAngle: 38, ackermann: 0.4, caster: 6 },
  brakeBias: 0.63, handbrakeTorque: 1300,
};
