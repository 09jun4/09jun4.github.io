// GT 6 — hybrid hypercar (model c06): 3.8L twin-turbo V8 plus an electric motor that fills the
// turbo lag, so full torque arrives from very low revs; 7-speed DCT, active-aero downforce.
// The most immediate throttle of the GTs. Class estimates, not data for any one car.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtHybridV8: VehicleSpec = {
  id: 'gt-hybrid-v8', name: 'E-1', maker: 'Halcyon', category: 'gt',
  blurb: '미드십 3.8L V8 트윈터보 + 전기모터 하이브리드 · 약 900마력. 모터가 터보 지연을 메워 낮은 회전부터 바로 힘이 나오고, 큰 다운포스로 코너도 빨라요.',
  mass: 1490, frontWeight: 0.42, wheelbase: 2.67, trackFront: 1.65, trackRear: 1.56, cgHeight: 0.42, gyration: [0.61, 1.1, 1.14],
  body: { length: 4.59, width: 1.95, height: 1.19, color: 0xd99005, style: 'gt-mid' },
  engine: {
    label: '3.8L V8 Twin Turbo + E-motor', cylinders: 8, firing: 'flatplane',
    torqueCurve: [[800, 480], [1500, 520], [2500, 540], [3500, 550], [4500, 560], [5500, 560], [6500, 545], [7500, 520], [8000, 500], [8500, 470]],
    idleRpm: 1000, redline: 8300, limiter: 8500, inertia: 0.18, friction: 24, engineBrake: 100, throttleLag: 0.03,
    turbo: { maxBoost: 0.65, minRpm: 2000, fullRpm: 3500, spoolTime: 0.35, boostGain: 0.9 },
  },
  gearbox: { ratios: [3.98, 2.61, 1.9, 1.48, 1.16, 0.93, 0.76], reverse: 3.0, final: 3.2, shiftTime: 0.06, efficiency: 0.9, shaftInertia: 0.06 },
  clutchTorque: 1300,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 70, accelLock: 0.4, decelLock: 0.3 } },
  front: {
    tire: { ...TIRE.semi, mu: 1.28, radius: 0.327, width: 0.245, inertia: 1.2, nominalLoad: 3200 },
    spring: 100000, bump: 4400, rebound: 7400, damperKnee: 0.12, travel: 0.1, bumpStop: 0.025, arb: 32000,
    camber: -2.2, toe: -0.05, rollCenter: 0.06, camberComp: 0.55, brakeTorque: 3500,
  },
  rear: {
    tire: { ...TIRE.semi, mu: 1.28, radius: 0.349, width: 0.315, inertia: 1.6, nominalLoad: 4400 },
    spring: 115000, bump: 5000, rebound: 8400, damperKnee: 0.12, travel: 0.1, bumpStop: 0.025, arb: 24000,
    camber: -1.7, toe: 0.15, rollCenter: 0.11, camberComp: 0.6, brakeTorque: 2300,
  },
  aero: { cdA: 0.8, clAFront: 0.4, clARear: 0.55, wingAngle: 8, wingRange: [0, 18], wingClPerDeg: 0.04, wingCdPerDeg: 0.007, refRideHeight: 0.1, rideSens: 3.2 },
  steering: { ratio: 12.5, wheelLock: 450, maxAngle: 34, ackermann: 0.5, caster: 7 },
  brakeBias: 0.6, handbrakeTorque: 1600,
};
