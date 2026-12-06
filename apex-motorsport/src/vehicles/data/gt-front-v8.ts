// GT 2 — front-mid-engine grand tourer: 5.2L crossplane V8 NA behind the front axle, rear
// transaxle (49:51), 8-speed DCT. Long, stable and linear; the weight sits between the axles
// but the long nose still asks for patience on entry. Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtFrontV8: VehicleSpec = {
  id: 'gt-front-v8', name: 'Arden GT-V', maker: 'Brightwell', category: 'gt',
  blurb: '프런트 미드 5.2L V8 자연흡기 · 트랜스액슬 49:51. 길고 안정적이라 고속 코너에서 믿음직하지만, 긴 노즈 탓에 진입은 차분하게.',
  mass: 1620, frontWeight: 0.49, wheelbase: 2.75, trackFront: 1.63, trackRear: 1.6, cgHeight: 0.47, gyration: [0.63, 1.18, 1.22],
  body: { length: 4.65, width: 1.94, height: 1.25, color: 0x1d5c3a, style: 'gt-front' },
  engine: {
    label: '5.2L V8 NA (crossplane)', cylinders: 8, firing: 'crossplane',
    torqueCurve: [[800, 330], [1500, 420], [2500, 500], [3500, 555], [4500, 590], [5000, 600], [6000, 585], [7000, 545], [7500, 515], [8000, 470]],
    idleRpm: 800, redline: 7500, limiter: 7700, inertia: 0.24, friction: 28, engineBrake: 110, throttleLag: 0.05,
  },
  gearbox: { ratios: [3.2, 2.3, 1.75, 1.39, 1.13, 0.94, 0.78, 0.64], reverse: 3.0, final: 3.7, shiftTime: 0.1, efficiency: 0.9, shaftInertia: 0.08 },
  clutchTorque: 1100,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 70, accelLock: 0.3, decelLock: 0.15 } },
  front: {
    tire: { ...TIRE.semi, mu: 1.22, radius: 0.345, width: 0.265, inertia: 1.35, nominalLoad: 3900 },
    spring: 85000, bump: 4000, rebound: 7000, damperKnee: 0.12, travel: 0.12, bumpStop: 0.025, arb: 30000,
    camber: -2.0, toe: -0.03, rollCenter: 0.06, camberComp: 0.55, brakeTorque: 3400,
  },
  rear: {
    tire: { ...TIRE.semi, mu: 1.22, radius: 0.355, width: 0.305, inertia: 1.6, nominalLoad: 4100 },
    spring: 90000, bump: 4400, rebound: 7600, damperKnee: 0.12, travel: 0.12, bumpStop: 0.025, arb: 22000,
    camber: -1.6, toe: 0.15, rollCenter: 0.1, camberComp: 0.6, brakeTorque: 2300,
  },
  aero: { cdA: 0.72, clAFront: 0.12, clARear: 0.18, wingAngle: 4, wingRange: [0, 12], wingClPerDeg: 0.025, wingCdPerDeg: 0.006, refRideHeight: 0.12, rideSens: 2.0 },
  steering: { ratio: 13, wheelLock: 450, maxAngle: 34, ackermann: 0.5, caster: 7 },
  brakeBias: 0.6, handbrakeTorque: 1600,
};
