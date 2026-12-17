// STREET 1 — 1990s FR compact coupe, 2.0L turbo inline-4, RWD, light and
// lively on narrow tires. Plausible class estimates, not a specific car.
import type { VehicleSpec } from '../../src/vehicles/types';

const tireF = {
  radius: 0.317, width: 0.215, inertia: 1.0, mu: 1.04, loadSens: 0.14, nominalLoad: 3000,
  peakSlip: 0.11, peakAngle: 8.5, shapeX: 1.5, shapeY: 1.42, curvature: 0.15, relaxX: 0.13, relaxY: 0.5,
  rollRes: 0.013, optPressure: 220, pressureSens: 0.55, camberSens: 22, optCamber: -1.4,
};

export const streetFr90s: VehicleSpec = {
  id: 'street-fr-90s',
  name: 'Hayate S2',
  maker: 'Kurogane',
  category: 'street',
  blurb: '90년대 FR 컴팩트 쿠페 · 2.0L 터보 직렬 4기통. 가볍고 좁은 타이어라 쉽게 미끄러지고, 터보 래그 뒤에 힘이 한꺼번에 와요.',
  mass: 1240,
  frontWeight: 0.54,
  wheelbase: 2.475,
  trackFront: 1.48,
  trackRear: 1.47,
  cgHeight: 0.5,
  gyration: [0.6, 1.08, 1.12],
  body: { length: 4.5, width: 1.72, height: 1.29, color: 0xe8e4da, style: 'coupe' },
  engine: {
    label: '2.0L I4 Turbo',
    cylinders: 4, firing: 'inline',
    torqueCurve: [[800, 120], [1500, 150], [2500, 175], [3500, 190], [4500, 195], [5500, 188], [6500, 172], [7200, 150], [7800, 130]],
    idleRpm: 850, redline: 7200, limiter: 7500, inertia: 0.15, friction: 18, engineBrake: 70, throttleLag: 0.06,
    turbo: { maxBoost: 0.75, minRpm: 1800, fullRpm: 3800, spoolTime: 0.55, boostGain: 0.85 },
  },
  gearbox: { ratios: [3.32, 1.90, 1.31, 1.0, 0.81], reverse: 3.38, final: 4.1, shiftTime: 0.28, efficiency: 0.88, shaftInertia: 0.05 },
  clutchTorque: 480,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 40, accelLock: 0.3, decelLock: 0.15 } },
  front: {
    tire: tireF,
    spring: 52000, bump: 2800, rebound: 4600, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 18000,
    camber: -1.2, toe: 0, rollCenter: 0.05, camberComp: 0.4, brakeTorque: 1900,
  },
  rear: {
    tire: { ...tireF, nominalLoad: 2700 },
    spring: 46000, bump: 2600, rebound: 4300, damperKnee: 0.15, travel: 0.13, bumpStop: 0.03, arb: 9000,
    camber: -0.8, toe: 0.1, rollCenter: 0.1, camberComp: 0.5, brakeTorque: 1200,
  },
  aero: {
    cdA: 0.66, clAFront: -0.06, clARear: -0.02, wingAngle: 0, wingRange: [0, 0], wingClPerDeg: 0.02, wingCdPerDeg: 0.005,
    refRideHeight: 0.14, rideSens: 0.5,
  },
  steering: { ratio: 15, wheelLock: 540, maxAngle: 38, ackermann: 0.4, caster: 6 },
  brakeBias: 0.64,
  handbrakeTorque: 1400,
};
