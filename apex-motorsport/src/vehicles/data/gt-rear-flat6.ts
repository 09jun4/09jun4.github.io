// GT 4 — rear-engine flat-six: 4.0L boxer six NA hung behind the rear axle (39:61), 9000 rpm,
// light flywheel, 7-speed DCT. Superb traction and braking; lift mid-corner and the heavy tail
// swings wide (lift-off oversteer). Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtRearFlat6: VehicleSpec = {
  id: 'gt-rear-flat6', name: 'Tessera 6RS', maker: 'Lindqvist', category: 'gt',
  blurb: '리어 엔진 4.0L 수평대향 6기통 · 39:61, 9000rpm. 트랙션과 제동이 뛰어나지만, 코너 중간에 스로틀을 떼면 무거운 꼬리가 바깥으로 돌아요.',
  mass: 1450, frontWeight: 0.39, wheelbase: 2.46, trackFront: 1.59, trackRear: 1.56, cgHeight: 0.44, gyration: [0.6, 1.16, 1.18],
  body: { length: 4.56, width: 1.9, height: 1.28, color: 0xb8c4cc, style: 'coupe' },
  engine: {
    label: '4.0L Flat-6 NA', cylinders: 6, firing: 'boxer',
    torqueCurve: [[800, 250], [1500, 300], [2500, 350], [3500, 395], [4500, 425], [5500, 455], [6250, 470], [7000, 465], [8000, 440], [9000, 395], [9400, 360]],
    idleRpm: 900, redline: 9000, limiter: 9200, inertia: 0.16, friction: 22, engineBrake: 90, throttleLag: 0.04,
  },
  gearbox: { ratios: [3.75, 2.38, 1.72, 1.34, 1.11, 0.96, 0.84], reverse: 3.4, final: 4.19, shiftTime: 0.08, efficiency: 0.9, shaftInertia: 0.05 },
  clutchTorque: 900,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 50, accelLock: 0.35, decelLock: 0.3 } },
  front: {
    tire: { ...TIRE.semi, radius: 0.335, width: 0.255, inertia: 1.25, nominalLoad: 2900 },
    spring: 80000, bump: 3800, rebound: 6600, damperKnee: 0.12, travel: 0.11, bumpStop: 0.025, arb: 22000,
    camber: -2.0, toe: 0, rollCenter: 0.05, camberComp: 0.55, brakeTorque: 3000,
  },
  rear: {
    tire: { ...TIRE.semi, mu: 1.26, radius: 0.352, width: 0.315, inertia: 1.6, nominalLoad: 4400 },
    spring: 115000, bump: 5200, rebound: 8800, damperKnee: 0.12, travel: 0.11, bumpStop: 0.025, arb: 22000,
    camber: -1.7, toe: 0.2, rollCenter: 0.1, camberComp: 0.6, brakeTorque: 2400,
  },
  aero: { cdA: 0.67, clAFront: 0.24, clARear: 0.32, wingAngle: 4, wingRange: [0, 14], wingClPerDeg: 0.03, wingCdPerDeg: 0.006, refRideHeight: 0.11, rideSens: 2.4 },
  steering: { ratio: 13, wheelLock: 450, maxAngle: 34, ackermann: 0.5, caster: 7 },
  brakeBias: 0.56, handbrakeTorque: 1500, // soft front bar + front downforce: keeps the light nose biting on power
};
