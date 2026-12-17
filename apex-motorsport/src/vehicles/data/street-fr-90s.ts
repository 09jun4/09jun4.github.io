// STREET 1 — 90s twin-turbo FR grand tourer (model c09): 3.0L inline-six with sequential twin
// turbos, 6-speed, 1590 kg, 53:47. Smooth and stable, with a strong mid-range surge once the second
// turbo comes in; the heaviest street car. Class estimates, not data for any one car.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const streetFr90s: VehicleSpec = {
  id: 'street-fr-90s', name: 'GT-Z Twin Turbo', maker: 'Kaze', category: 'street',
  blurb: '90년대 FR 트윈터보 · 3.0L 직렬 6기통 시퀀셜 터보, 수동 6단, 약 320마력. 두 번째 터보가 붙는 중간 회전에서 크게 밀어 주고, 무겁지만 고속에서 안정적이에요.',
  mass: 1590, frontWeight: 0.53, wheelbase: 2.55, trackFront: 1.52, trackRear: 1.52, cgHeight: 0.48, gyration: [0.62, 1.16, 1.2],
  body: { length: 4.52, width: 1.81, height: 1.26, color: 0xd1d4d6, style: 'coupe' },
  engine: {
    label: '3.0L I6 Sequential Twin Turbo', cylinders: 6, firing: 'inline',
    torqueCurve: [[800, 150], [1500, 190], [2500, 230], [3600, 263], [4500, 262], [5600, 250], [6200, 232], [6800, 205], [7000, 190]],
    idleRpm: 800, redline: 6800, limiter: 7000, inertia: 0.12, friction: 20, engineBrake: 70, throttleLag: 0.05,
    turbo: { maxBoost: 0.8, minRpm: 1800, fullRpm: 3600, spoolTime: 0.5, boostGain: 0.8 },
  },
  gearbox: { ratios: [3.83, 2.36, 1.69, 1.31, 1.0, 0.79], reverse: 3.28, final: 3.27, shiftTime: 0.25, efficiency: 0.88, shaftInertia: 0.06 },
  clutchTorque: 650,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 50, accelLock: 0.35, decelLock: 0.2 } },
  front: {
    tire: { ...TIRE.sport, mu: 1.06, radius: 0.322, width: 0.235, inertia: 1.1, nominalLoad: 3900 },
    spring: 52000, bump: 2900, rebound: 4800, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 24000,
    camber: -1.2, toe: 0, rollCenter: 0.05, camberComp: 0.45, brakeTorque: 2400,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.06, radius: 0.318, width: 0.255, inertia: 1.2, nominalLoad: 3500 },
    spring: 46000, bump: 2600, rebound: 4400, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 12000,
    camber: -0.9, toe: 0.1, rollCenter: 0.1, camberComp: 0.5, brakeTorque: 1500,
  },
  aero: { cdA: 0.66, clAFront: -0.04, clARear: 0.02, wingAngle: 2, wingRange: [0, 6], wingClPerDeg: 0.015, wingCdPerDeg: 0.005, refRideHeight: 0.13, rideSens: 0.5 },
  steering: { ratio: 15.5, wheelLock: 540, maxAngle: 37, ackermann: 0.4, caster: 6 },
  brakeBias: 0.62, handbrakeTorque: 1400,
};
