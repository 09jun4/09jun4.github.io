// DRAG 2 — turbo inline-six FR: 3.0L I6 with one big turbo (lots of lag, then everything at
// once), 6-speed manual, drag radials on the rear and skinny fronts. Launch on boost (two-step
// rpm) or it bogs; get it wrong and the radials light up in 1st and 2nd. Plausible estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const dragI6Fr: VehicleSpec = {
  id: 'drag-i6-fr', name: 'Raiden T6', maker: 'Kurogane', category: 'drag',
  blurb: '터보 직렬 6기통 FR · 3.0L 빅싱글 터보, 6단 수동, 후륜 드래그 래디얼. 부스트가 늦게 차는 대신 한꺼번에 와요 — 출발 rpm을 높여 부스트를 미리 세우는 게 관건.',
  mass: 1480, frontWeight: 0.53, wheelbase: 2.55, trackFront: 1.52, trackRear: 1.53, cgHeight: 0.5, gyration: [0.62, 1.14, 1.18],
  body: { length: 4.52, width: 1.81, height: 1.27, color: 0xe2602a, style: 'coupe' },
  engine: {
    label: '3.0L I6 Big Single Turbo', cylinders: 6, firing: 'inline',
    torqueCurve: [[800, 170], [1500, 210], [2500, 260], [3500, 300], [4500, 320], [5500, 318], [6500, 305], [7500, 280], [8300, 245]],
    idleRpm: 850, redline: 8000, limiter: 8300, inertia: 0.18, friction: 22, engineBrake: 80, throttleLag: 0.06,
    turbo: { maxBoost: 1.8, minRpm: 3000, fullRpm: 5000, spoolTime: 1.0, boostGain: 0.8 },
  },
  gearbox: { ratios: [3.83, 2.36, 1.69, 1.31, 1.0, 0.79], reverse: 3.28, final: 3.27, shiftTime: 0.25, efficiency: 0.88, shaftInertia: 0.07 },
  clutchTorque: 1100,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 100, accelLock: 0.5, decelLock: 0.25 } },
  front: {
    tire: { ...TIRE.sport, mu: 1.05, radius: 0.315, width: 0.225, inertia: 1.05, nominalLoad: 3800 },
    spring: 56000, bump: 2800, rebound: 6200, damperKnee: 0.14, travel: 0.14, bumpStop: 0.03, arb: 22000,
    camber: -0.8, toe: 0, rollCenter: 0.06, camberComp: 0.4, brakeTorque: 2600,
  },
  rear: {
    tire: { ...TIRE.radial, radius: 0.345, width: 0.295, inertia: 1.7, nominalLoad: 3400 },
    spring: 40000, bump: 2200, rebound: 6000, damperKnee: 0.14, travel: 0.15, bumpStop: 0.03, arb: 8000,
    camber: 0, toe: 0.1, rollCenter: 0.12, camberComp: 0.3, brakeTorque: 1500,
  },
  aero: { cdA: 0.68, clAFront: -0.04, clARear: 0.02, wingAngle: 0, wingRange: [0, 8], wingClPerDeg: 0.012, wingCdPerDeg: 0.004, refRideHeight: 0.13, rideSens: 0.5 },
  steering: { ratio: 15, wheelLock: 520, maxAngle: 36, ackermann: 0.5, caster: 6 },
  brakeBias: 0.66, handbrakeTorque: 1300,
};
