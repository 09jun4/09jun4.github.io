// DRAG 3 — mid-engine V8 sports car (model c08): 6.2L pushrod V8 NA behind the seats, 40:60, 8-speed
// DCT, drag radials. The engine weight sits on the driven wheels, so it hooks up harder than any
// front-engine car: the easiest launch in the class. Class estimates, not data for any one car.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const dragMidV8: VehicleSpec = {
  id: 'drag-mid-v8', name: 'Stinger V8', maker: 'Liberty', category: 'drag',
  blurb: '미드십 6.2L V8 자연흡기 · 40:60, 8단 DCT, 약 500마력. 엔진 무게가 구동 바퀴를 눌러 줘서 출발이 가장 쉽고, 변속도 순식간이에요.',
  mass: 1620, frontWeight: 0.4, wheelbase: 2.723, trackFront: 1.64, trackRear: 1.57, cgHeight: 0.44, gyration: [0.6, 1.14, 1.18],
  body: { length: 4.63, width: 1.93, height: 1.22, color: 0x0a3ab3, style: 'gt-mid' },
  engine: {
    label: '6.2L V8 NA (mid)', cylinders: 8, firing: 'crossplane',
    torqueCurve: [[800, 380], [1500, 450], [2500, 530], [3500, 590], [4500, 625], [5150, 637], [6000, 600], [6450, 545], [6800, 505]],
    idleRpm: 750, redline: 6500, limiter: 6600, inertia: 0.2, friction: 30, engineBrake: 110, throttleLag: 0.04,
  },
  gearbox: { ratios: [2.91, 1.76, 1.22, 0.97, 0.81, 0.69, 0.56, 0.47], reverse: 2.9, final: 5.17, shiftTime: 0.08, efficiency: 0.9, shaftInertia: 0.06 },
  clutchTorque: 1200,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 100, accelLock: 0.5, decelLock: 0.25 } },
  front: {
    tire: { ...TIRE.sport, mu: 1.15, radius: 0.327, width: 0.245, inertia: 1.1, nominalLoad: 3200 },
    spring: 80000, bump: 3800, rebound: 6800, damperKnee: 0.13, travel: 0.12, bumpStop: 0.03, arb: 26000,
    camber: -1.0, toe: 0, rollCenter: 0.06, camberComp: 0.5, brakeTorque: 3200,
  },
  rear: {
    tire: { ...TIRE.radial, mu: 1.6, radius: 0.346, width: 0.305, inertia: 1.7, nominalLoad: 4800 },
    spring: 90000, bump: 3600, rebound: 7600, damperKnee: 0.13, travel: 0.12, bumpStop: 0.03, arb: 14000,
    camber: -0.5, toe: 0.1, rollCenter: 0.12, camberComp: 0.45, brakeTorque: 2200,
  },
  aero: { cdA: 0.7, clAFront: 0.05, clARear: 0.1, wingAngle: 0, wingRange: [0, 4], wingClPerDeg: 0.015, wingCdPerDeg: 0.004, refRideHeight: 0.11, rideSens: 1 },
  steering: { ratio: 15.7, wheelLock: 480, maxAngle: 34, ackermann: 0.5, caster: 7 },
  brakeBias: 0.58, handbrakeTorque: 1500,
};
