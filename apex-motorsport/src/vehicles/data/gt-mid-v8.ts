// GT 4 — late-80s twin-turbo V8 berlinetta (model c04): 2.9L V8 with two laggy turbos, 1370 kg,
// gated 5-speed manual (slow shifts), 80s-era tyres and only a fixed rear wing. Nothing, then
// everything: boost hits at 4000 rpm and the rear steps out. The rawest GT. Class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtMidV8: VehicleSpec = {
  id: 'gt-mid-v8', name: '88 Turbo', maker: 'Strada', category: 'gt',
  blurb: '80년대 미드십 2.9L V8 트윈터보 · 수동 5단, 약 480마력, 1370kg. 4000rpm에서 터보가 한꺼번에 터지며 뒤가 흐르기 쉬운, 가장 거친 GT예요.',
  mass: 1370, frontWeight: 0.42, wheelbase: 2.45, trackFront: 1.594, trackRear: 1.606, cgHeight: 0.43, gyration: [0.58, 1.06, 1.1],
  body: { length: 4.36, width: 1.97, height: 1.12, color: 0xb00f0c, style: 'gt-mid' },
  engine: {
    label: '2.9L V8 Twin Turbo', cylinders: 8, firing: 'flatplane',
    torqueCurve: [[800, 170], [1500, 210], [2500, 250], [3500, 290], [4500, 310], [5500, 305], [6500, 290], [7000, 275], [7500, 250], [7900, 225]],
    idleRpm: 1000, redline: 7750, limiter: 7900, inertia: 0.15, friction: 22, engineBrake: 85, throttleLag: 0.05,
    turbo: { maxBoost: 1.1, minRpm: 2800, fullRpm: 4200, spoolTime: 0.8, boostGain: 0.7 },
  },
  gearbox: { ratios: [2.77, 1.85, 1.38, 1.07, 0.85], reverse: 2.9, final: 3.18, shiftTime: 0.3, efficiency: 0.9, shaftInertia: 0.05 },
  clutchTorque: 800,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 60, accelLock: 0.45, decelLock: 0.2 } },
  front: {
    tire: { ...TIRE.sport, mu: 1.17, radius: 0.314, width: 0.245, inertia: 1.1, nominalLoad: 2900 },
    spring: 70000, bump: 3600, rebound: 6000, damperKnee: 0.13, travel: 0.12, bumpStop: 0.03, arb: 26000,
    camber: -1.5, toe: -0.05, rollCenter: 0.06, camberComp: 0.5, brakeTorque: 2800,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.17, radius: 0.333, width: 0.335, inertia: 1.5, nominalLoad: 4000 },
    spring: 85000, bump: 4200, rebound: 7200, damperKnee: 0.13, travel: 0.12, bumpStop: 0.03, arb: 18000,
    camber: -1.2, toe: 0.15, rollCenter: 0.1, camberComp: 0.55, brakeTorque: 1900,
  },
  aero: { cdA: 0.62, clAFront: 0.05, clARear: 0.15, wingAngle: 2, wingRange: [0, 6], wingClPerDeg: 0.02, wingCdPerDeg: 0.005, refRideHeight: 0.12, rideSens: 1.5 },
  steering: { ratio: 14.5, wheelLock: 430, maxAngle: 33, ackermann: 0.5, caster: 6 },
  brakeBias: 0.6, handbrakeTorque: 1400,
};
