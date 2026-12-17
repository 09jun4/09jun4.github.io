// STREET 2 — AWD twin-turbo coupe (model c10): 2.6L inline-six with twin turbos, electronically
// split AWD that runs rear-drive until the rears slip, 6-speed, 56:44. Grips and drives out of slow
// corners like nothing else on the street; a little nose-heavy on entry. Class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const streetAwdI6: VehicleSpec = {
  id: 'street-awd-i6', name: 'RS-4X', maker: 'Raijin', category: 'street',
  blurb: '사륜구동 트윈터보 쿠페 · 2.6L 직렬 6기통, 수동 6단, 약 290마력. 평소엔 뒤로 밀다가 뒤가 미끄러지면 앞으로 힘을 나눠, 느린 코너 탈출이 가장 강해요.',
  mass: 1640, frontWeight: 0.56, wheelbase: 2.665, trackFront: 1.48, trackRear: 1.49, cgHeight: 0.49, gyration: [0.63, 1.2, 1.24],
  body: { length: 4.6, width: 1.79, height: 1.36, color: 0x1f0933, style: 'coupe' },
  engine: {
    label: '2.6L I6 Twin Turbo', cylinders: 6, firing: 'inline',
    torqueCurve: [[800, 110], [1500, 135], [2500, 170], [3500, 198], [4400, 210], [5500, 208], [6500, 198], [6800, 192], [7500, 170], [8000, 150]],
    idleRpm: 900, redline: 7800, limiter: 8000, inertia: 0.13, friction: 20, engineBrake: 75, throttleLag: 0.05,
    turbo: { maxBoost: 0.75, minRpm: 2500, fullRpm: 4000, spoolTime: 0.55, boostGain: 0.75 },
  },
  gearbox: { ratios: [3.83, 2.11, 1.43, 1.0, 0.79, 0.64], reverse: 3.28, final: 4.1, shiftTime: 0.26, efficiency: 0.85, shaftInertia: 0.09 },
  clutchTorque: 700,
  drive: {
    layout: 'AWD', centerSplit: 0.35,
    center: { type: 'lsd', preload: 40, accelLock: 0.35, decelLock: 0.05 },
    front: { type: 'open', preload: 0, accelLock: 0, decelLock: 0 },
    rear: { type: 'lsd', preload: 50, accelLock: 0.4, decelLock: 0.2 },
  },
  front: {
    tire: { ...TIRE.sport, mu: 1.08, radius: 0.327, width: 0.245, inertia: 1.15, nominalLoad: 4500 },
    spring: 60000, bump: 3200, rebound: 5200, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 26000,
    camber: -1.3, toe: 0, rollCenter: 0.05, camberComp: 0.45, brakeTorque: 2600,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.08, radius: 0.327, width: 0.245, inertia: 1.15, nominalLoad: 3600 },
    spring: 52000, bump: 2900, rebound: 4800, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 14000,
    camber: -1.0, toe: 0.1, rollCenter: 0.1, camberComp: 0.5, brakeTorque: 1500,
  },
  aero: { cdA: 0.72, clAFront: 0, clARear: 0.06, wingAngle: 4, wingRange: [0, 10], wingClPerDeg: 0.02, wingCdPerDeg: 0.005, refRideHeight: 0.12, rideSens: 0.6 },
  steering: { ratio: 15, wheelLock: 540, maxAngle: 36, ackermann: 0.4, caster: 6 },
  brakeBias: 0.63, handbrakeTorque: 1500,
};
