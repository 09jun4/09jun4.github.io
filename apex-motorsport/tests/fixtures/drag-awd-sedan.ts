// DRAG 3 — AWD turbo sedan: big single turbo on a 2.0L inline-4, 40:60
// centre split with a viscous coupling. Hooks up off the line, but the
// turbo needs revs. Plausible class estimates, not a specific car.
import type { VehicleSpec } from '../../src/vehicles/types';

const tireF = {
  radius: 0.33, width: 0.245, inertia: 1.25, mu: 1.12, loadSens: 0.15, nominalLoad: 4000,
  peakSlip: 0.10, peakAngle: 8, shapeX: 1.5, shapeY: 1.45, curvature: 0.2, relaxX: 0.12, relaxY: 0.5,
  rollRes: 0.012, optPressure: 230, pressureSens: 0.55, camberSens: 20, optCamber: -1.2,
};

export const dragAwdSedan: VehicleSpec = {
  id: 'drag-awd-sedan',
  name: 'Strix RS4',
  maker: 'Halden',
  category: 'drag',
  blurb: 'AWD 터보 세단 · 2.0L 빅터보. 네 바퀴로 출발 트랙션이 좋지만, 부스트가 차기 전까지는 힘이 늦게 와요.',
  mass: 1560,
  frontWeight: 0.59,
  wheelbase: 2.65,
  trackFront: 1.545,
  trackRear: 1.54,
  cgHeight: 0.54,
  gyration: [0.64, 1.2, 1.22],
  body: { length: 4.5, width: 1.81, height: 1.44, color: 0x1f4fa8, style: 'sedan' },
  engine: {
    label: '2.0L I4 Big Turbo',
    cylinders: 4, firing: 'inline',
    torqueCurve: [[800, 130], [1500, 165], [2500, 190], [3500, 205], [4500, 210], [5500, 205], [6500, 190], [7300, 168], [7800, 150]],
    idleRpm: 900, redline: 7300, limiter: 7600, inertia: 0.17, friction: 20, engineBrake: 75, throttleLag: 0.06,
    turbo: { maxBoost: 1.35, minRpm: 2400, fullRpm: 4600, spoolTime: 0.85, boostGain: 0.8 },
  },
  gearbox: { ratios: [3.36, 2.09, 1.53, 1.18, 0.96, 0.78], reverse: 3.2, final: 4.1, shiftTime: 0.32, efficiency: 0.85, shaftInertia: 0.09 },
  clutchTorque: 720,
  drive: {
    layout: 'AWD',
    centerSplit: 0.4,
    center: { type: 'lsd', preload: 60, accelLock: 0.25, decelLock: 0.1 },
    front: { type: 'lsd', preload: 30, accelLock: 0.15, decelLock: 0.05 },
    rear: { type: 'lsd', preload: 60, accelLock: 0.35, decelLock: 0.2 },
  },
  front: {
    tire: tireF,
    spring: 62000, bump: 3300, rebound: 5600, damperKnee: 0.14, travel: 0.13, bumpStop: 0.03, arb: 24000,
    camber: -1.4, toe: 0, rollCenter: 0.07, camberComp: 0.45, brakeTorque: 2900,
  },
  rear: {
    tire: { ...tireF, nominalLoad: 3200 },
    spring: 52000, bump: 3000, rebound: 5000, damperKnee: 0.14, travel: 0.13, bumpStop: 0.03, arb: 16000,
    camber: -1.0, toe: 0.15, rollCenter: 0.12, camberComp: 0.5, brakeTorque: 1700,
  },
  aero: {
    cdA: 0.72, clAFront: 0.02, clARear: 0.06, wingAngle: 4, wingRange: [0, 12], wingClPerDeg: 0.018, wingCdPerDeg: 0.005,
    refRideHeight: 0.14, rideSens: 0.6,
  },
  steering: { ratio: 13.5, wheelLock: 480, maxAngle: 35, ackermann: 0.5, caster: 5.5 },
  brakeBias: 0.66,
  handbrakeTorque: 1300,
};
