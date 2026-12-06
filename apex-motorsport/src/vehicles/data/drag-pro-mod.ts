// DRAG 5 — Pro Mod: tube-chassis doorslammer, 8.2L V8 with twin 98 mm turbos, 3-speed
// clutchless transmission, spool rear axle on 34.5" slicks, wing and a long chassis.
// Roughly 2600 PS: the run is decided by how much boost you let it have in 1st.
// Order-of-magnitude class estimates (real cars use launch/boost controllers we leave to you).
import type { VehicleSpec } from '../types';
import { TIRE } from './tires';

export const dragProMod: VehicleSpec = {
  id: 'drag-pro-mod', name: 'Tempest PM', maker: 'Morrow', category: 'drag',
  blurb: 'Pro Mod · 8.2L V8 트윈터보 약 2600마력, 3단, 스풀(직결) 리어, 34.5인치 슬릭. 1단에서 부스트를 얼마나 허락하느냐로 기록이 갈려요. 코너는 기대하지 마세요.',
  mass: 1200, frontWeight: 0.4, wheelbase: 2.8, trackFront: 1.5, trackRear: 1.42, cgHeight: 0.45, gyration: [0.55, 1.15, 1.2],
  body: { length: 4.9, width: 1.85, height: 1.25, color: 0xc0161c, style: 'dragster' },
  engine: {
    label: '8.2L V8 Twin Turbo', cylinders: 8, firing: 'crossplane',
    torqueCurve: [[1000, 450], [2000, 600], [3000, 760], [4000, 860], [5000, 920], [6000, 950], [7000, 935], [8000, 890], [8800, 820]],
    idleRpm: 1100, redline: 8500, limiter: 8800, inertia: 0.3, friction: 45, engineBrake: 180, throttleLag: 0.05,
    turbo: { maxBoost: 2.4, minRpm: 3500, fullRpm: 5500, spoolTime: 0.7, boostGain: 0.65 },
  },
  gearbox: { ratios: [2.0, 1.4, 1.0], reverse: 2.0, final: 3.5, shiftTime: 0.05, efficiency: 0.9, shaftInertia: 0.12 },
  clutchTorque: 5000,
  drive: { layout: 'RWD', rear: { type: 'spool', preload: 0, accelLock: 1, decelLock: 1 } },
  front: {
    tire: { ...TIRE.street, mu: 0.9, radius: 0.33, width: 0.13, inertia: 0.6, nominalLoad: 2400, optPressure: 200 },
    spring: 30000, bump: 1800, rebound: 4200, damperKnee: 0.14, travel: 0.12, bumpStop: 0.03, arb: 8000,
    camber: 0, toe: 0, rollCenter: 0.08, camberComp: 0.3, brakeTorque: 1400,
  },
  rear: {
    tire: { ...TIRE.slick, radius: 0.438, width: 0.42, inertia: 3.0, nominalLoad: 6000 },
    spring: 52000, bump: 2400, rebound: 7000, damperKnee: 0.14, travel: 0.12, bumpStop: 0.03, arb: 4000,
    camber: 0, toe: 0, rollCenter: 0.16, camberComp: 0.2, brakeTorque: 2600,
  },
  aero: { cdA: 0.7, clAFront: 0.02, clARear: 0.25, wingAngle: 10, wingRange: [0, 20], wingClPerDeg: 0.03, wingCdPerDeg: 0.008, refRideHeight: 0.1, rideSens: 0.5 },
  steering: { ratio: 16, wheelLock: 400, maxAngle: 25, ackermann: 0.3, caster: 8 },
  brakeBias: 0.45, handbrakeTorque: 1000,
};
