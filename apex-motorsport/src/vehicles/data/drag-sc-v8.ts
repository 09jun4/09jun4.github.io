// DRAG 1 — supercharged V8 muscle coupe: 6.2L V8 with a 3.0L positive-displacement blower
// (instant boost, no lag), 8-speed automatic, RWD on 315 drag radials. Huge torque on a heavy,
// nose-heavy car: the launch is all about feeding the power in without spinning the radials.
// Plausible class estimates; the 3D model is the site owner's own (models/drag-sc-v8.glb), so
// dimensions, track widths and wheel sizes are measured from it.
import type { VehicleSpec } from '../types';

const tireF = {
  radius: 0.364, width: 0.245, inertia: 1.4, mu: 1.02, loadSens: 0.15, nominalLoad: 5200,
  peakSlip: 0.10, peakAngle: 8, shapeX: 1.5, shapeY: 1.45, curvature: 0.2, relaxX: 0.12, relaxY: 0.5,
  rollRes: 0.012, optPressure: 230, pressureSens: 0.55, camberSens: 20, optCamber: -1.0,
};
// drag radial: soft compound, tall sidewall — far more longitudinal grip than a street tyre
// (≈1.9 on the prepped launch pad), little lateral precision
const tireR = { ...tireF, radius: 0.376, width: 0.315, inertia: 2.0, mu: 1.75, latMu: 0.7, nominalLoad: 4200, peakSlip: 0.14, peakAngle: 9.5, shapeY: 1.35, optPressure: 140, pressureSens: 0.35 };

export const dragScV8: VehicleSpec = {
  id: 'drag-sc-v8',
  name: 'Ravager SC',
  maker: 'Morrow',
  category: 'drag',
  blurb: '슈퍼차저 V8 머슬 · 6.2L + 3.0L 블로어, 8단 자동, 315 드래그 래디얼. 지연 없는 거대한 토크 — 출발에서 바퀴를 태우지 않고 힘을 싣는 게 관건이에요.',
  mass: 1945,
  frontWeight: 0.56,
  wheelbase: 2.946,
  trackFront: 1.625,
  trackRear: 1.669,
  cgHeight: 0.55,
  gyration: [0.7, 1.32, 1.34],
  body: { length: 5.05, width: 1.99, height: 1.45, color: 0x3b1c5d, style: 'coupe' },
  engine: {
    label: '6.2L V8 Supercharged',
    cylinders: 8, firing: 'crossplane',
    torqueCurve: [[800, 330], [1500, 470], [2500, 600], [3500, 670], [4200, 690], [5000, 680], [5800, 650], [6400, 620], [6800, 560]],
    idleRpm: 750, redline: 6400, limiter: 6600, inertia: 0.27, friction: 36, engineBrake: 150, throttleLag: 0.04,
    supercharger: { kind: 'roots', maxBoost: 1.45, boostGain: 0.62, dragPerBar: 25, pulley: 2.4 },
  },
  gearbox: { ratios: [4.71, 3.14, 2.1, 1.67, 1.29, 1.0, 0.84, 0.67], reverse: 3.53, final: 3.09, shiftTime: 0.16, efficiency: 0.86, shaftInertia: 0.13 },
  clutchTorque: 1900,
  drive: {
    layout: 'RWD',
    rear: { type: 'lsd', preload: 120, accelLock: 0.55, decelLock: 0.2 },
  },
  front: {
    tire: tireF,
    spring: 64000, bump: 3200, rebound: 7000, damperKnee: 0.14, travel: 0.14, bumpStop: 0.03, arb: 26000,
    camber: -0.8, toe: 0, rollCenter: 0.06, camberComp: 0.4, brakeTorque: 3900,
  },
  rear: {
    // soft in bump (squat plants the radials), firm in rebound
    tire: tireR,
    spring: 42000, bump: 2400, rebound: 6400, damperKnee: 0.14, travel: 0.15, bumpStop: 0.03, arb: 9000,
    camber: 0, toe: 0.1, rollCenter: 0.14, camberComp: 0.3, brakeTorque: 2300,
  },
  aero: {
    cdA: 0.86, clAFront: 0.02, clARear: 0.04, wingAngle: 2, wingRange: [0, 8], wingClPerDeg: 0.012, wingCdPerDeg: 0.004,
    refRideHeight: 0.14, rideSens: 0.5,
  },
  steering: { ratio: 15.5, wheelLock: 540, maxAngle: 34, ackermann: 0.5, caster: 6 },
  brakeBias: 0.65,
  handbrakeTorque: 1500,
};
