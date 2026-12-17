// GT 2 — grand hypercar (model c02): 8.0L W16 with four turbos, AWD (rear-biased), 7-speed DCT, heavy
// at 2070 kg but with a wall of torque everywhere. Unbeatable away from a corner and on the straight;
// the weight shows on entry and under braking. Class estimates, not data for any one car.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtHyperW16: VehicleSpec = {
  id: 'gt-hyper-w16', name: 'Vesper 16', maker: 'Aurelion', category: 'gt',
  blurb: '8.0L W16 쿼드터보 · 사륜구동, 약 1450마력, 2070kg. 어디서든 밀어붙이는 토크로 직선은 가장 빠르지만, 무게 때문에 코너 진입과 제동은 일찍 준비해야 해요.',
  mass: 2070, frontWeight: 0.43, wheelbase: 2.711, trackFront: 1.74, trackRear: 1.67, cgHeight: 0.45, gyration: [0.66, 1.22, 1.26],
  body: { length: 4.54, width: 2.04, height: 1.21, color: 0x0a1a3d, style: 'gt-mid' },
  engine: {
    label: '8.0L W16 Quad Turbo', cylinders: 16, firing: 'crossplane',
    torqueCurve: [[800, 380], [1500, 520], [2500, 700], [3500, 800], [4500, 830], [5500, 820], [6500, 780], [7000, 740], [7300, 700]],
    idleRpm: 900, redline: 6800, limiter: 7000, inertia: 0.42, friction: 45, engineBrake: 170, throttleLag: 0.06,
    turbo: { maxBoost: 1.0, minRpm: 1800, fullRpm: 3200, spoolTime: 0.55, boostGain: 0.95 },
  },
  gearbox: { ratios: [3.18, 2.26, 1.68, 1.3, 1.02, 0.82, 0.67], reverse: 3.0, final: 3.25, shiftTime: 0.07, efficiency: 0.88, shaftInertia: 0.1 },
  clutchTorque: 2600,
  drive: {
    layout: 'AWD', centerSplit: 0.32,
    center: { type: 'lsd', preload: 120, accelLock: 0.3, decelLock: 0.1 },
    front: { type: 'lsd', preload: 30, accelLock: 0.15, decelLock: 0.05 },
    rear: { type: 'lsd', preload: 90, accelLock: 0.4, decelLock: 0.2 },
  },
  front: {
    tire: { ...TIRE.sport, mu: 1.25, radius: 0.34, width: 0.285, inertia: 1.5, nominalLoad: 4300 },
    spring: 120000, bump: 5500, rebound: 9000, damperKnee: 0.12, travel: 0.11, bumpStop: 0.025, arb: 38000,
    camber: -2.0, toe: -0.05, rollCenter: 0.06, camberComp: 0.55, brakeTorque: 4400,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.25, radius: 0.356, width: 0.355, inertia: 2.0, nominalLoad: 5600 },
    spring: 135000, bump: 6000, rebound: 10000, damperKnee: 0.12, travel: 0.11, bumpStop: 0.025, arb: 28000,
    camber: -1.6, toe: 0.15, rollCenter: 0.11, camberComp: 0.6, brakeTorque: 3000,
  },
  aero: { cdA: 0.78, clAFront: 0.25, clARear: 0.35, wingAngle: 4, wingRange: [0, 14], wingClPerDeg: 0.03, wingCdPerDeg: 0.006, refRideHeight: 0.11, rideSens: 2.5 },
  steering: { ratio: 13.5, wheelLock: 450, maxAngle: 33, ackermann: 0.5, caster: 7 },
  brakeBias: 0.6, handbrakeTorque: 1800,
};
