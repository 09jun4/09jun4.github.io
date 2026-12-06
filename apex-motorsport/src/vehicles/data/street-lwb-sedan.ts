// STREET 5 — long-wheelbase high-power FR sedan: 4.4L twin-turbo V8, 1980 kg, 3.21 m wheelbase,
// 8-speed automatic. Huge torque from 1500 rpm and lots of yaw inertia: slow to start rotating,
// slow to stop — long, smooth slides once it goes. Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const streetLwbSedan: VehicleSpec = {
  id: 'street-lwb-sedan', name: 'Baron 550', maker: 'Stellwag', category: 'street',
  blurb: '롱휠베이스 고출력 FR 세단 · 4.4L V8 트윈터보, 1980kg, 휠베이스 3.21m. 1500rpm부터 거대한 토크, 요 관성이 커서 천천히 돌기 시작하고 천천히 멈춰요 — 길고 매끈한 슬라이드.',
  mass: 1980, frontWeight: 0.52, wheelbase: 3.21, trackFront: 1.63, trackRear: 1.65, cgHeight: 0.53, gyration: [0.68, 1.42, 1.44],
  body: { length: 5.26, width: 1.9, height: 1.48, color: 0x15181c, style: 'sedan' },
  engine: {
    label: '4.4L V8 Twin Turbo', cylinders: 8, firing: 'crossplane',
    torqueCurve: [[800, 280], [1500, 360], [2500, 400], [3500, 400], [4500, 395], [5500, 375], [6200, 345], [6800, 310], [7200, 280]],
    idleRpm: 650, redline: 6800, limiter: 7000, inertia: 0.25, friction: 30, engineBrake: 120, throttleLag: 0.06,
    turbo: { maxBoost: 1.0, minRpm: 1400, fullRpm: 2400, spoolTime: 0.45, boostGain: 0.85 },
  },
  gearbox: { ratios: [5.0, 3.2, 2.14, 1.72, 1.31, 1.0, 0.82, 0.64], reverse: 3.46, final: 3.15, shiftTime: 0.16, efficiency: 0.87, shaftInertia: 0.12 },
  clutchTorque: 1300,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 60, accelLock: 0.3, decelLock: 0.15 } },
  front: {
    tire: { ...TIRE.sport, mu: 1.1, radius: 0.345, width: 0.245, inertia: 1.35, nominalLoad: 5000 },
    spring: 60000, bump: 3400, rebound: 5800, damperKnee: 0.13, travel: 0.14, bumpStop: 0.03, arb: 26000,
    camber: -1.2, toe: 0, rollCenter: 0.07, camberComp: 0.5, brakeTorque: 3600,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.1, radius: 0.345, width: 0.275, inertia: 1.45, nominalLoad: 4700 },
    spring: 62000, bump: 3500, rebound: 6000, damperKnee: 0.13, travel: 0.14, bumpStop: 0.03, arb: 14000,
    camber: -1.2, toe: 0.15, rollCenter: 0.11, camberComp: 0.55, brakeTorque: 2400,
  },
  aero: { cdA: 0.78, clAFront: 0.02, clARear: 0.04, wingAngle: 0, wingRange: [0, 0], wingClPerDeg: 0.02, wingCdPerDeg: 0.005, refRideHeight: 0.14, rideSens: 0.5 },
  steering: { ratio: 14.5, wheelLock: 500, maxAngle: 36, ackermann: 0.5, caster: 6.5 },
  brakeBias: 0.62, handbrakeTorque: 1600,
};
