// GT 1 — mid-engine twin-turbo hypercar (model c01): 5.0L flat-plane V8 with two big turbos, 9-speed
// multi-clutch, 42:58, the most downforce of the line-up on cup tyres. Fastest in fast corners and on
// long straights; the turbos still take a moment, so feed it in on exit. Class estimates from
// published figures of the type, not data for any one car.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtHyperV8: VehicleSpec = {
  id: 'gt-hyper-v8', name: 'HX-R', maker: 'Vargr', category: 'gt',
  blurb: '미드십 5.0L V8 트윈터보 하이퍼카 · 9단, 약 1300마력. 가장 큰 다운포스로 고속 코너에 강하고, 터보가 차오르는 순간을 기다려 코너 탈출에서 힘을 실어야 해요.',
  mass: 1500, frontWeight: 0.42, wheelbase: 2.7, trackFront: 1.71, trackRear: 1.66, cgHeight: 0.41, gyration: [0.62, 1.12, 1.16],
  body: { length: 4.61, width: 2.03, height: 1.13, color: 0x575c63, style: 'gt-mid' },
  engine: {
    label: '5.0L V8 Twin Turbo (flat-plane)', cylinders: 8, firing: 'flatplane',
    torqueCurve: [[800, 260], [1500, 330], [2500, 430], [3500, 520], [4500, 580], [5500, 610], [6500, 615], [7500, 590], [8000, 565], [8500, 520]],
    idleRpm: 1000, redline: 8300, limiter: 8500, inertia: 0.2, friction: 28, engineBrake: 110, throttleLag: 0.05,
    turbo: { maxBoost: 1.45, minRpm: 2200, fullRpm: 4200, spoolTime: 0.6, boostGain: 0.72 },
  },
  gearbox: { ratios: [3.0, 2.2, 1.72, 1.42, 1.19, 1.02, 0.88, 0.77, 0.68], reverse: 3.0, final: 3.55, shiftTime: 0.05, efficiency: 0.9, shaftInertia: 0.06 },
  clutchTorque: 1800,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 90, accelLock: 0.4, decelLock: 0.25 } },
  front: {
    tire: { ...TIRE.semi, mu: 1.3, radius: 0.347, width: 0.265, inertia: 1.3, nominalLoad: 3300 },
    spring: 110000, bump: 4800, rebound: 8000, damperKnee: 0.12, travel: 0.1, bumpStop: 0.025, arb: 34000,
    camber: -2.4, toe: -0.05, rollCenter: 0.06, camberComp: 0.55, brakeTorque: 3600,
  },
  rear: {
    tire: { ...TIRE.semi, mu: 1.3, radius: 0.364, width: 0.325, inertia: 1.7, nominalLoad: 4500 },
    spring: 125000, bump: 5400, rebound: 9000, damperKnee: 0.12, travel: 0.1, bumpStop: 0.025, arb: 26000,
    camber: -1.8, toe: 0.2, rollCenter: 0.11, camberComp: 0.6, brakeTorque: 2400,
  },
  aero: { cdA: 0.85, clAFront: 0.45, clARear: 0.6, wingAngle: 8, wingRange: [0, 18], wingClPerDeg: 0.04, wingCdPerDeg: 0.007, refRideHeight: 0.1, rideSens: 3.5 },
  steering: { ratio: 12, wheelLock: 450, maxAngle: 34, ackermann: 0.5, caster: 7 },
  brakeBias: 0.6, handbrakeTorque: 1600,
};
