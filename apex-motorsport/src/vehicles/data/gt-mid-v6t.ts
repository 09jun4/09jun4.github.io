// GT 3 — mid-engine twin-turbo V6: 3.0L V6, small twin turbos (fast spool), 42:58, 8-speed DCT
// and the most downforce of the road GTs. Torque arrives in a wall from ~3000 rpm, so corner
// exits need a measured right foot. Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtMidV6t: VehicleSpec = {
  id: 'gt-mid-v6t', name: 'Kestrel V6T', maker: 'Aurelle', category: 'gt',
  blurb: '미드십 3.0L V6 트윈터보 · 42:58. 다운포스가 가장 커서 고속 코너가 강하고, 3000rpm부터 토크가 한꺼번에 와 탈출에서 스로틀 조절이 중요해요.',
  mass: 1420, frontWeight: 0.42, wheelbase: 2.62, trackFront: 1.67, trackRear: 1.62, cgHeight: 0.44, gyration: [0.61, 1.1, 1.14],
  body: { length: 4.55, width: 1.97, height: 1.19, color: 0xf2a900, style: 'gt-mid' },
  engine: {
    label: '3.0L V6 Twin Turbo', cylinders: 6, firing: 'v6',
    torqueCurve: [[800, 190], [1500, 250], [2500, 310], [3500, 345], [4500, 360], [5500, 355], [6500, 340], [7500, 310], [8200, 270]],
    idleRpm: 900, redline: 7800, limiter: 8000, inertia: 0.17, friction: 22, engineBrake: 60, throttleLag: 0.05,
    turbo: { maxBoost: 1.1, minRpm: 2000, fullRpm: 3300, spoolTime: 0.45, boostGain: 0.75 },
  },
  gearbox: { ratios: [3.1, 2.1, 1.6, 1.27, 1.04, 0.86, 0.71, 0.6], reverse: 3.0, final: 4.0, shiftTime: 0.08, efficiency: 0.9, shaftInertia: 0.06 },
  clutchTorque: 1200,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 60, accelLock: 0.4, decelLock: 0.3 } },
  front: {
    tire: { ...TIRE.semi, mu: 1.26, radius: 0.338, width: 0.255, inertia: 1.3, nominalLoad: 3400 },
    spring: 98000, bump: 4400, rebound: 7600, damperKnee: 0.12, travel: 0.1, bumpStop: 0.025, arb: 34000,
    camber: -2.4, toe: -0.05, rollCenter: 0.05, camberComp: 0.6, brakeTorque: 3300,
  },
  rear: {
    tire: { ...TIRE.semi, mu: 1.26, radius: 0.352, width: 0.315, inertia: 1.6, nominalLoad: 4300 },
    spring: 104000, bump: 5000, rebound: 8600, damperKnee: 0.12, travel: 0.1, bumpStop: 0.025, arb: 19000,
    camber: -1.8, toe: 0.25, rollCenter: 0.1, camberComp: 0.6, brakeTorque: 2100, // toe-in and a soft bar keep the light tail planted on a lift
  },
  aero: { cdA: 0.7, clAFront: 0.26, clARear: 0.32, wingAngle: 8, wingRange: [0, 16], wingClPerDeg: 0.032, wingCdPerDeg: 0.006, refRideHeight: 0.1, rideSens: 3.4 },
  steering: { ratio: 12, wheelLock: 420, maxAngle: 33, ackermann: 0.5, caster: 7 },
  brakeBias: 0.64, handbrakeTorque: 1600, // forward bias: the light nose must not let the rear over-brake
};
