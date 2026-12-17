// GT 5 — V12 wedge (model c05): 6.5L V12 NA screaming to 8700 rpm, rear-biased AWD, single-clutch
// 7-speed robotised gearbox (brutal, slow shifts), wide and long. Huge traction out of slow corners,
// heavy nose on entry. Class estimates, not data for any one car.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtMidV12: VehicleSpec = {
  id: 'gt-mid-v12', name: 'SV12', maker: 'Toro Nero', category: 'gt',
  blurb: '미드십 6.5L V12 자연흡기 · 8700rpm, 사륜구동, 싱글클러치 7단. 느린 코너 탈출은 가장 잘 빠져나가지만 변속이 거칠고, 길고 넓은 차체라 진입에서 앞이 무거워요.',
  mass: 1640, frontWeight: 0.43, wheelbase: 2.7, trackFront: 1.72, trackRear: 1.7, cgHeight: 0.44, gyration: [0.64, 1.2, 1.24],
  body: { length: 4.94, width: 2.1, height: 1.14, color: 0xd9530a, style: 'gt-mid' },
  engine: {
    label: '6.5L V12 NA', cylinders: 12, firing: 'flatplane',
    torqueCurve: [[800, 330], [1500, 400], [2500, 480], [3500, 560], [4500, 620], [5500, 680], [6750, 720], [7500, 705], [8500, 640], [8900, 590]],
    idleRpm: 1000, redline: 8700, limiter: 8900, inertia: 0.24, friction: 30, engineBrake: 120, throttleLag: 0.04,
  },
  gearbox: { ratios: [3.91, 2.44, 1.81, 1.46, 1.2, 1.0, 0.86], reverse: 3.0, final: 3.2, shiftTime: 0.13, efficiency: 0.88, shaftInertia: 0.09 },
  clutchTorque: 1300,
  drive: {
    layout: 'AWD', centerSplit: 0.22,
    center: { type: 'lsd', preload: 60, accelLock: 0.25, decelLock: 0.1 },
    front: { type: 'open', preload: 0, accelLock: 0, decelLock: 0 },
    rear: { type: 'lsd', preload: 70, accelLock: 0.4, decelLock: 0.2 },
  },
  front: {
    tire: { ...TIRE.semi, mu: 1.26, radius: 0.33, width: 0.255, inertia: 1.3, nominalLoad: 3400 },
    spring: 105000, bump: 4600, rebound: 7800, damperKnee: 0.12, travel: 0.1, bumpStop: 0.025, arb: 34000,
    camber: -2.2, toe: -0.05, rollCenter: 0.06, camberComp: 0.55, brakeTorque: 3600,
  },
  rear: {
    tire: { ...TIRE.semi, mu: 1.26, radius: 0.356, width: 0.355, inertia: 1.8, nominalLoad: 4500 },
    spring: 120000, bump: 5200, rebound: 8800, damperKnee: 0.12, travel: 0.1, bumpStop: 0.025, arb: 26000,
    camber: -1.6, toe: 0.15, rollCenter: 0.11, camberComp: 0.6, brakeTorque: 2400,
  },
  aero: { cdA: 0.78, clAFront: 0.3, clARear: 0.42, wingAngle: 6, wingRange: [0, 14], wingClPerDeg: 0.03, wingCdPerDeg: 0.006, refRideHeight: 0.11, rideSens: 2.8 },
  steering: { ratio: 13, wheelLock: 450, maxAngle: 33, ackermann: 0.5, caster: 7 },
  brakeBias: 0.6, handbrakeTorque: 1600,
};
