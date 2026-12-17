// STREET 3 — mid-80s light FR hatchback (model c11): 1.6L twin-cam 16-valve four revving to 7600,
// 1020 kg, 5-speed, skinny 14-inch touring tyres and a live rear axle. Slow in a straight line but
// it slides early, gently and on cue: the car to learn drifting in. Class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const streetLightFr: VehicleSpec = {
  id: 'street-light-fr', name: 'Sprint 16V', maker: 'Hachi', category: 'street',
  blurb: '80년대 FR 해치백 · 1.6L 트윈캠 16밸브, 7600rpm, 1020kg, 약 130마력. 직선은 느리지만 가는 타이어로 일찍, 부드럽게 미끄러져서 드리프트를 배우기 가장 좋아요.',
  mass: 1020, frontWeight: 0.53, wheelbase: 2.4, trackFront: 1.355, trackRear: 1.345, cgHeight: 0.5, gyration: [0.55, 1.0, 1.04],
  body: { length: 4.21, width: 1.63, height: 1.335, color: 0xd6d8db, style: 'hatch' },
  engine: {
    label: '1.6L I4 Twin-Cam 16V', cylinders: 4, firing: 'inline',
    torqueCurve: [[800, 95], [1500, 110], [2500, 122], [3500, 133], [4500, 143], [5200, 149], [6000, 146], [6600, 140], [7200, 125], [7600, 112]],
    idleRpm: 850, redline: 7600, limiter: 7800, inertia: 0.08, friction: 12, engineBrake: 45, throttleLag: 0.04,
  },
  gearbox: { ratios: [3.587, 2.022, 1.384, 1.0, 0.861], reverse: 3.484, final: 4.3, shiftTime: 0.24, efficiency: 0.9, shaftInertia: 0.04 },
  clutchTorque: 300,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 20, accelLock: 0.35, decelLock: 0.2 } },
  front: {
    tire: { ...TIRE.street, radius: 0.289, width: 0.185, inertia: 0.8, nominalLoad: 2700 },
    spring: 32000, bump: 2000, rebound: 3400, damperKnee: 0.15, travel: 0.14, bumpStop: 0.03, arb: 14000,
    camber: -0.8, toe: 0, rollCenter: 0.05, camberComp: 0.4, brakeTorque: 1500,
  },
  rear: {
    tire: { ...TIRE.street, radius: 0.289, width: 0.185, inertia: 0.8, nominalLoad: 2300 },
    spring: 26000, bump: 1800, rebound: 3000, damperKnee: 0.15, travel: 0.14, bumpStop: 0.03, arb: 6000,
    camber: 0, toe: 0, rollCenter: 0.2, camberComp: 0.9, brakeTorque: 700,
  },
  aero: { cdA: 0.62, clAFront: -0.05, clARear: -0.02, wingAngle: 0, wingRange: [0, 0], wingClPerDeg: 0.01, wingCdPerDeg: 0.004, refRideHeight: 0.14, rideSens: 0.3 },
  steering: { ratio: 18, wheelLock: 630, maxAngle: 38, ackermann: 0.3, caster: 4 },
  brakeBias: 0.65, handbrakeTorque: 1000,
};
