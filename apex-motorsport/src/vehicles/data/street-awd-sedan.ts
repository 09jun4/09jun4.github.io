// STREET 4 — AWD turbo sports sedan: 2.5L turbo flat-four, mechanical AWD (41:59 with a
// locking centre diff), road tyres. All-weather traction and stability; it resists sliding,
// and when it does slide it wants to be driven out on the throttle. Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const streetAwdSedan: VehicleSpec = {
  id: 'street-awd-sedan', name: 'Nimbus RT', maker: 'Takara', category: 'street',
  blurb: 'AWD 터보 스포츠 세단 · 2.5L 수평대향 터보, 41:59 센터 디퍼렌셜. 젖은 길에서도 트랙션이 좋고 잘 미끄러지지 않으며, 미끄러지면 스로틀로 끌고 나가는 차예요.',
  mass: 1520, frontWeight: 0.6, wheelbase: 2.65, trackFront: 1.53, trackRear: 1.54, cgHeight: 0.52, gyration: [0.63, 1.18, 1.22],
  body: { length: 4.6, width: 1.8, height: 1.47, color: 0xcfd4da, style: 'sedan' },
  engine: {
    label: '2.5L Flat-4 Turbo', cylinders: 4, firing: 'boxer',
    torqueCurve: [[800, 140], [1500, 180], [2500, 215], [3500, 228], [4000, 230], [5000, 222], [6000, 205], [6800, 180], [7200, 160]],
    idleRpm: 800, redline: 6800, limiter: 7000, inertia: 0.17, friction: 20, engineBrake: 75, throttleLag: 0.06,
    turbo: { maxBoost: 1.0, minRpm: 2000, fullRpm: 3400, spoolTime: 0.55, boostGain: 0.8 },
  },
  gearbox: { ratios: [3.64, 2.24, 1.52, 1.14, 0.97, 0.76], reverse: 3.55, final: 3.9, shiftTime: 0.27, efficiency: 0.85, shaftInertia: 0.09 },
  clutchTorque: 650,
  drive: {
    layout: 'AWD', centerSplit: 0.41,
    center: { type: 'lsd', preload: 80, accelLock: 0.3, decelLock: 0.15 },
    front: { type: 'lsd', preload: 25, accelLock: 0.15, decelLock: 0.05 },
    rear: { type: 'lsd', preload: 50, accelLock: 0.35, decelLock: 0.15 },
  },
  front: {
    tire: { ...TIRE.sport, mu: 1.1, radius: 0.33, width: 0.245, inertia: 1.2, nominalLoad: 4400 },
    spring: 58000, bump: 3100, rebound: 5200, damperKnee: 0.14, travel: 0.14, bumpStop: 0.03, arb: 22000,
    camber: -1.2, toe: 0, rollCenter: 0.07, camberComp: 0.45, brakeTorque: 2800,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.1, radius: 0.33, width: 0.245, inertia: 1.2, nominalLoad: 3000 },
    spring: 50000, bump: 2800, rebound: 4700, damperKnee: 0.14, travel: 0.14, bumpStop: 0.03, arb: 16000,
    camber: -1.0, toe: 0.15, rollCenter: 0.12, camberComp: 0.5, brakeTorque: 1700,
  },
  aero: { cdA: 0.74, clAFront: 0, clARear: 0.05, wingAngle: 4, wingRange: [0, 10], wingClPerDeg: 0.018, wingCdPerDeg: 0.005, refRideHeight: 0.14, rideSens: 0.6 },
  steering: { ratio: 13.5, wheelLock: 480, maxAngle: 35, ackermann: 0.5, caster: 5.5 },
  brakeBias: 0.65, handbrakeTorque: 1300,
};
