// DRAG 2 — late-60s big-block muscle coupe (model c07): 7.2L V8 on three carburettors, 4-speed manual,
// 1760 kg, nose-heavy, drag radials at the back and drum-era brakes. Torque everywhere but a lazy
// throttle and long gears: launch it gently or the radials go up in smoke. Class estimates.
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const dragMuscleV8: VehicleSpec = {
  id: 'drag-muscle-v8', name: '440 Tri-Carb', maker: 'Marauder', category: 'drag',
  blurb: '60년대 빅블록 머슬 · 7.2L V8 카뷰레터 3개, 수동 4단, 약 390마력. 토크는 넘치지만 스로틀 반응이 느긋하고, 출발에서 래디얼을 살살 달래야 연기 없이 나가요.',
  mass: 1760, frontWeight: 0.57, wheelbase: 2.972, trackFront: 1.51, trackRear: 1.51, cgHeight: 0.52, gyration: [0.68, 1.34, 1.36],
  body: { length: 5.28, width: 1.95, height: 1.37, color: 0x08391a, style: 'coupe' },
  engine: {
    label: '7.2L V8 NA (3×2bbl)', cylinders: 8, firing: 'crossplane',
    torqueCurve: [[800, 420], [1500, 520], [2500, 630], [3200, 664], [4000, 640], [4700, 590], [5200, 530], [5500, 480]],
    idleRpm: 700, redline: 5200, limiter: 5500, inertia: 0.35, friction: 40, engineBrake: 140, throttleLag: 0.08,
  },
  gearbox: { ratios: [2.47, 1.77, 1.34, 1.0], reverse: 2.4, final: 3.23, shiftTime: 0.3, efficiency: 0.87, shaftInertia: 0.12 },
  clutchTorque: 1100,
  drive: { layout: 'RWD', rear: { type: 'lsd', preload: 80, accelLock: 0.5, decelLock: 0.2 } },
  front: {
    tire: { ...TIRE.street, mu: 0.95, radius: 0.335, width: 0.235, inertia: 1.3, nominalLoad: 4900 },
    spring: 52000, bump: 2800, rebound: 5600, damperKnee: 0.15, travel: 0.15, bumpStop: 0.03, arb: 22000,
    camber: -0.5, toe: 0, rollCenter: 0.07, camberComp: 0.35, brakeTorque: 2600,
  },
  rear: {
    tire: { ...TIRE.radial, radius: 0.34, width: 0.275, inertia: 1.9, nominalLoad: 3800 },
    spring: 38000, bump: 2200, rebound: 5800, damperKnee: 0.15, travel: 0.15, bumpStop: 0.03, arb: 6000,
    camber: 0, toe: 0.1, rollCenter: 0.16, camberComp: 0.9, brakeTorque: 1500,
  },
  aero: { cdA: 0.95, clAFront: -0.06, clARear: -0.04, wingAngle: 0, wingRange: [0, 0], wingClPerDeg: 0.01, wingCdPerDeg: 0.004, refRideHeight: 0.15, rideSens: 0.3 },
  steering: { ratio: 17, wheelLock: 600, maxAngle: 35, ackermann: 0.4, caster: 5 },
  brakeBias: 0.62, handbrakeTorque: 1200,
};
