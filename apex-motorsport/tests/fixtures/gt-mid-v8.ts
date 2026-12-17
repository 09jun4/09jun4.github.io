// GT 1 — mid-engine, naturally aspirated flat-plane V8, RWD.
// Reference class: modern mid-engine V8 supercar. Numbers are plausible
// estimates for that class, not data for any specific production car.
import type { VehicleSpec } from '../../src/vehicles/types';

const tireF = {
  radius: 0.338, width: 0.245, inertia: 1.3, mu: 1.24, loadSens: 0.16, nominalLoad: 3500,
  peakSlip: 0.10, peakAngle: 7.5, shapeX: 1.5, shapeY: 1.45, curvature: 0.2, relaxX: 0.12, relaxY: 0.45,
  rollRes: 0.012, optPressure: 200, pressureSens: 0.6, camberSens: 30, optCamber: -2.4,
};

export const gtMidV8: VehicleSpec = {
  id: 'gt-mid-v8',
  name: 'Corsa M8',
  maker: 'Varenna',
  category: 'gt',
  blurb: '미드십 4.5L V8 자연흡기 · 후륜. 43:57 무게 배분으로 민첩하게 돌고, 고회전에서 출력이 몰려 있어요.',
  mass: 1450,
  frontWeight: 0.43,
  wheelbase: 2.65,
  trackFront: 1.66,
  trackRear: 1.62,
  cgHeight: 0.45,
  gyration: [0.62, 1.12, 1.16],
  body: { length: 4.58, width: 1.95, height: 1.2, color: 0xc81e2a, style: 'gt-mid' },
  engine: {
    label: '4.5L V8 NA (flat-plane)',
    cylinders: 8, firing: 'flatplane',
    torqueCurve: [[800, 300], [1500, 360], [2500, 420], [3500, 470], [4500, 510], [5500, 535], [6250, 540], [7000, 530], [7800, 505], [8600, 465], [9200, 410]],
    idleRpm: 950, redline: 8800, limiter: 9000, inertia: 0.22, friction: 25, engineBrake: 95, throttleLag: 0.05,
  },
  gearbox: { ratios: [3.15, 2.18, 1.65, 1.31, 1.07, 0.88, 0.72], reverse: 3.0, final: 4.4, shiftTime: 0.09, efficiency: 0.9, shaftInertia: 0.06 },
  clutchTorque: 950,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 80, accelLock: 0.35, decelLock: 0.2 } },
  front: {
    tire: tireF,
    spring: 92000, bump: 4200, rebound: 7200, damperKnee: 0.12, travel: 0.11, bumpStop: 0.025, arb: 32000,
    camber: -2.2, toe: -0.05, rollCenter: 0.06, camberComp: 0.55, brakeTorque: 3300,
  },
  rear: {
    tire: { ...tireF, radius: 0.352, width: 0.305, inertia: 1.6, mu: 1.25, nominalLoad: 4300 },
    spring: 105000, bump: 4800, rebound: 8200, damperKnee: 0.12, travel: 0.11, bumpStop: 0.025, arb: 24000,
    camber: -1.7, toe: 0.15, rollCenter: 0.11, camberComp: 0.6, brakeTorque: 2100,
  },
  aero: {
    cdA: 0.68, clAFront: 0.22, clARear: 0.26, wingAngle: 6, wingRange: [0, 14], wingClPerDeg: 0.03, wingCdPerDeg: 0.006,
    refRideHeight: 0.11, rideSens: 3.0,
  },
  steering: { ratio: 12.5, wheelLock: 450, maxAngle: 34, ackermann: 0.5, caster: 7 },
  brakeBias: 0.61,
  handbrakeTorque: 1600,
};
