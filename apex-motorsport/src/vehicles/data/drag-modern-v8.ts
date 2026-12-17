// DRAG 4 — modern supercharged pony coupe (model c13): 6.2L V8 with a positive-displacement blower,
// 10-speed automatic, 1830 kg, drag radials. Instant boost and a gear for every speed; the weight on
// the nose means it has to be fed in off the line. Class estimates, not data for any one car.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const dragModernV8: VehicleSpec = {
  id: 'drag-modern-v8', name: 'Striker SC', maker: 'Brennan', category: 'drag',
  blurb: '현대식 머슬 쿠페 · 6.2L V8 슈퍼차저, 자동 10단, 약 670마력. 지연 없는 과급과 촘촘한 기어로 끝까지 밀어붙이지만, 앞이 무거워 출발은 조심해서 밟아야 해요.',
  mass: 1830, frontWeight: 0.54, wheelbase: 2.811, trackFront: 1.6, trackRear: 1.6, cgHeight: 0.5, gyration: [0.66, 1.26, 1.3],
  body: { length: 4.78, width: 1.9, height: 1.35, color: 0x23262b, style: 'coupe' },
  engine: {
    label: '6.2L V8 Supercharged', cylinders: 8, firing: 'crossplane',
    torqueCurve: [[800, 300], [1500, 420], [2500, 520], [3500, 590], [4200, 615], [5000, 600], [5800, 560], [6400, 520], [6600, 490]],
    idleRpm: 750, redline: 6500, limiter: 6600, inertia: 0.26, friction: 34, engineBrake: 140, throttleLag: 0.04,
    supercharger: { kind: 'roots', maxBoost: 0.7, boostGain: 0.62, dragPerBar: 20, pulley: 2.2 },
  },
  gearbox: { ratios: [4.7, 2.99, 2.15, 1.8, 1.52, 1.28, 1.0, 0.85, 0.69, 0.64], reverse: 4.87, final: 2.85, shiftTime: 0.1, efficiency: 0.87, shaftInertia: 0.12 },
  clutchTorque: 1600,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 120, accelLock: 0.55, decelLock: 0.2 } },
  front: {
    tire: { ...TIRE.sport, mu: 1.1, radius: 0.345, width: 0.255, inertia: 1.4, nominalLoad: 4700 },
    spring: 70000, bump: 3400, rebound: 6800, damperKnee: 0.14, travel: 0.13, bumpStop: 0.03, arb: 28000,
    camber: -1.2, toe: 0, rollCenter: 0.06, camberComp: 0.45, brakeTorque: 3800,
  },
  rear: {
    tire: { ...TIRE.radial, radius: 0.345, width: 0.305, inertia: 1.9, nominalLoad: 4200 },
    spring: 60000, bump: 2800, rebound: 6800, damperKnee: 0.14, travel: 0.13, bumpStop: 0.03, arb: 14000,
    camber: -0.4, toe: 0.1, rollCenter: 0.13, camberComp: 0.35, brakeTorque: 2200,
  },
  aero: { cdA: 0.78, clAFront: 0.02, clARear: 0.05, wingAngle: 1, wingRange: [0, 4], wingClPerDeg: 0.012, wingCdPerDeg: 0.004, refRideHeight: 0.13, rideSens: 0.6 },
  steering: { ratio: 15, wheelLock: 500, maxAngle: 34, ackermann: 0.5, caster: 6.5 },
  brakeBias: 0.63, handbrakeTorque: 1500,
};
