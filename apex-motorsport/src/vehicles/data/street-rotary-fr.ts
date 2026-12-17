// STREET 4 — rotary FR (model c12): 1.3L twin-rotor with sequential twin turbos, 50:50, very low and light
// engine set behind the front axle. Revs to 8000 like nothing (tiny rotating mass), little
// torque low down, and the most neutral balance of the street cars. Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const streetRotaryFr: VehicleSpec = {
  id: 'street-rotary-fr', name: 'FX-2R', maker: 'Rotora', category: 'street',
  blurb: '로터리 FR · 1.3L 2로터 시퀀셜 트윈터보, 50:50. 회전 질량이 작아 8000rpm까지 순식간에 돌고, 저회전 토크는 약하지만 밸런스가 가장 중립적이에요.',
  mass: 1310, frontWeight: 0.5, wheelbase: 2.425, trackFront: 1.46, trackRear: 1.46, cgHeight: 0.46, gyration: [0.58, 1.04, 1.08],
  body: { length: 4.3, width: 1.76, height: 1.23, color: 0x8c0008, style: 'coupe' },
  engine: {
    label: '1.3L Twin-Rotor Seq. Turbo', cylinders: 2, firing: 'rotary',
    torqueCurve: [[800, 90], [1500, 110], [2500, 130], [3500, 148], [4500, 158], [5500, 162], [6500, 158], [7500, 148], [8200, 132]],
    idleRpm: 900, redline: 8000, limiter: 8200, inertia: 0.07, friction: 16, engineBrake: 55, throttleLag: 0.05,
    turbo: { maxBoost: 0.8, minRpm: 2200, fullRpm: 4000, spoolTime: 0.45, boostGain: 0.85 },
  },
  gearbox: { ratios: [3.48, 2.02, 1.39, 1.0, 0.72], reverse: 3.36, final: 4.1, shiftTime: 0.25, efficiency: 0.88, shaftInertia: 0.05 },
  clutchTorque: 480,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 40, accelLock: 0.3, decelLock: 0.15 } },
  front: {
    tire: { ...TIRE.sport, mu: 1.08, radius: 0.316, width: 0.225, inertia: 1.0, nominalLoad: 3200 },
    spring: 50000, bump: 2700, rebound: 4500, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 20000,
    camber: -1.3, toe: 0, rollCenter: 0.05, camberComp: 0.45, brakeTorque: 2000,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.08, radius: 0.316, width: 0.235, inertia: 1.1, nominalLoad: 3200 },
    spring: 44000, bump: 2500, rebound: 4200, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 10000,
    camber: -0.9, toe: 0.1, rollCenter: 0.1, camberComp: 0.5, brakeTorque: 1300,
  },
  aero: { cdA: 0.62, clAFront: -0.03, clARear: 0, wingAngle: 0, wingRange: [0, 0], wingClPerDeg: 0.02, wingCdPerDeg: 0.005, refRideHeight: 0.13, rideSens: 0.5 },
  steering: { ratio: 15, wheelLock: 540, maxAngle: 38, ackermann: 0.4, caster: 6 },
  brakeBias: 0.62, handbrakeTorque: 1400,
};
