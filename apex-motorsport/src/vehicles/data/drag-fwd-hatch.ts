// DRAG 4 — FWD turbo hatch: 2.0L turbo I4 driving the front wheels (63% on the nose).
// Launch squat moves weight OFF the driven wheels, so it is traction-limited for the whole of
// 1st and 2nd; the light car and short gears keep it honest. Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const dragFwdHatch: VehicleSpec = {
  id: 'drag-fwd-hatch', name: 'Volta R', maker: 'Sorrel', category: 'drag',
  blurb: 'FWD 터보 해치 · 2.0L 터보, 앞 63%. 출발할 때 무게가 뒤로 쏠려 구동 바퀴가 가벼워지는 차라, 1~2단 내내 휠스핀과 싸워요. 스로틀을 나눠 밟는 게 기록이에요.',
  mass: 1340, frontWeight: 0.63, wheelbase: 2.6, trackFront: 1.54, trackRear: 1.52, cgHeight: 0.53, gyration: [0.6, 1.08, 1.12],
  body: { length: 4.28, width: 1.8, height: 1.44, color: 0x1c9c8f, style: 'hatch' },
  engine: {
    label: '2.0L I4 Turbo', cylinders: 4, firing: 'inline',
    torqueCurve: [[800, 120], [1500, 160], [2500, 195], [3500, 210], [4500, 210], [5500, 200], [6500, 182], [7000, 168], [7400, 150]],
    idleRpm: 850, redline: 7000, limiter: 7200, inertia: 0.14, friction: 18, engineBrake: 65, throttleLag: 0.06,
    turbo: { maxBoost: 1.4, minRpm: 2200, fullRpm: 3800, spoolTime: 0.6, boostGain: 0.75 },
  },
  gearbox: { ratios: [3.31, 2.12, 1.48, 1.12, 0.92, 0.76], reverse: 3.2, final: 4.06, shiftTime: 0.22, efficiency: 0.9, shaftInertia: 0.04 },
  clutchTorque: 650,
  drive: { layout: 'FWD', front: { type: 'lsd', preload: 40, accelLock: 0.3, decelLock: 0.1 } },
  front: {
    tire: { ...TIRE.radial, mu: 1.55, latMu: 0.72, radius: 0.33, width: 0.255, inertia: 1.3, nominalLoad: 4100 },
    spring: 60000, bump: 3200, rebound: 5000, damperKnee: 0.14, travel: 0.13, bumpStop: 0.03, arb: 18000,
    camber: -1.2, toe: 0, rollCenter: 0.07, camberComp: 0.45, brakeTorque: 2800,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.14, radius: 0.31, width: 0.215, inertia: 0.9, nominalLoad: 2400 }, // grippier than the fronts sideways: FWD must not spin on power
    spring: 46000, bump: 2400, rebound: 4400, damperKnee: 0.14, travel: 0.13, bumpStop: 0.03, arb: 16000,
    camber: -1.2, toe: 0.15, rollCenter: 0.1, camberComp: 0.5, brakeTorque: 1100,
  },
  aero: { cdA: 0.72, clAFront: 0, clARear: 0.04, wingAngle: 2, wingRange: [0, 8], wingClPerDeg: 0.012, wingCdPerDeg: 0.004, refRideHeight: 0.13, rideSens: 0.5 },
  steering: { ratio: 14, wheelLock: 500, maxAngle: 36, ackermann: 0.6, caster: 5 },
  brakeBias: 0.7, handbrakeTorque: 1100,
};
