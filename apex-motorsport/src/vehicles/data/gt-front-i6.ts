// GT 5 — front-engine twin-turbo inline-six coupe: 3.0L I6, flat torque from 1600 rpm,
// 51:49, 8-speed torque-converter automatic, road-biased tyres. Heavy and grippy-but-honest:
// it understeers at the limit and is the easiest GT to drive fast. Plausible class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const gtFrontI6: VehicleSpec = {
  id: 'gt-front-i6', name: 'Meridian 30T', maker: 'Halden', category: 'gt',
  blurb: '프런트 3.0L 직렬 6기통 트윈터보 · 51:49, 8단 자동. 1600rpm부터 평평한 토크에 무겁고 정직해서, 한계에서 언더스티어로 알려 주는 가장 쉬운 GT예요.',
  mass: 1640, frontWeight: 0.51, wheelbase: 2.85, trackFront: 1.6, trackRear: 1.62, cgHeight: 0.49, gyration: [0.64, 1.24, 1.26],
  body: { length: 4.79, width: 1.9, height: 1.36, color: 0x4a4f57, style: 'gt-front' },
  engine: {
    label: '3.0L I6 Twin Turbo', cylinders: 6, firing: 'inline',
    torqueCurve: [[800, 200], [1500, 280], [2500, 320], [3500, 330], [4500, 330], [5500, 315], [6500, 290], [7200, 260], [7600, 235]],
    idleRpm: 700, redline: 7200, limiter: 7400, inertia: 0.2, friction: 24, engineBrake: 90, throttleLag: 0.06,
    turbo: { maxBoost: 1.2, minRpm: 1500, fullRpm: 2600, spoolTime: 0.4, boostGain: 0.8 },
  },
  gearbox: { ratios: [5.0, 3.2, 2.14, 1.72, 1.31, 1.0, 0.82, 0.64], reverse: 3.46, final: 3.15, shiftTime: 0.15, efficiency: 0.87, shaftInertia: 0.1 },
  clutchTorque: 1200,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 60, accelLock: 0.3, decelLock: 0.15 } },
  front: {
    tire: { ...TIRE.sport, mu: 1.16, radius: 0.345, width: 0.275, inertia: 1.35, nominalLoad: 4100 },
    spring: 70000, bump: 3600, rebound: 6200, damperKnee: 0.13, travel: 0.13, bumpStop: 0.03, arb: 30000,
    camber: -1.5, toe: 0, rollCenter: 0.07, camberComp: 0.5, brakeTorque: 3400,
  },
  rear: {
    tire: { ...TIRE.sport, mu: 1.16, radius: 0.35, width: 0.285, inertia: 1.45, nominalLoad: 3900 },
    spring: 72000, bump: 3800, rebound: 6400, damperKnee: 0.13, travel: 0.13, bumpStop: 0.03, arb: 18000,
    camber: -1.3, toe: 0.15, rollCenter: 0.11, camberComp: 0.55, brakeTorque: 2300,
  },
  aero: { cdA: 0.74, clAFront: 0.04, clARear: 0.08, wingAngle: 0, wingRange: [0, 10], wingClPerDeg: 0.02, wingCdPerDeg: 0.005, refRideHeight: 0.13, rideSens: 1.0 },
  steering: { ratio: 14, wheelLock: 470, maxAngle: 35, ackermann: 0.5, caster: 6.5 },
  brakeBias: 0.62, handbrakeTorque: 1500,
};
