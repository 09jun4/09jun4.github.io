// Garage drift: course geometry, the scoring rules, and the drift techniques the physics
// has to support (power over, clutch kick, handbrake, countersteer, lift-off, feint).
import { describe, expect, test } from 'vitest';
import { rig, run } from './harness';
import { streetFr90s as spec } from '../src/vehicles/data/street-fr-90s';
import { buildGarage, LEVEL } from '../src/tracks/Garage';
import { angleFactor, lineFactor, proxFactor, speedFactor } from '../src/race/DriftRace';
import type { VehiclePhysics } from '../src/physics/VehiclePhysics';

describe('garage course', () => {
  const t = buildGarage(), P = t.path;
  test('one continuous 3D route: down a helix from the roof, then back up two levels', () => {
    expect(P[0].y).toBeCloseTo(3 * LEVEL);
    const low = P.reduce((m, p, i) => (p.y < P[m].y ? i : m), 0);
    expect(P[low].y).toBeCloseTo(0);
    // the descent is a spiral: ≥ 2 full turns of heading on the way down
    let turn = 0;
    for (let i = 1; i <= low; i++) turn += Math.abs(P[i].curv) * (P[i].s - P[i - 1].s);
    expect(turn / (2 * Math.PI)).toBeGreaterThan(2);
    expect(P[P.length - 1].y - P[low].y).toBeCloseTo(2 * LEVEL); // climbs back up to level 2
    for (let i = 1; i < P.length; i++) expect(Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y, P[i].z - P[i - 1].z)).toBeLessThan(2.3);
  });
  test('stacked levels never collide: where the route passes over itself there is a storey between', () => {
    for (let i = 0; i < P.length; i += 2) for (let j = i + 20; j < P.length; j += 2) {
      const d = Math.hypot(P[i].x - P[j].x, P[i].z - P[j].z);
      if (d < 2 * t.halfWidth + 2) expect(Math.abs(P[i].y - P[j].y)).toBeGreaterThan(4.2);
    }
  });
});

describe('drift scoring', () => {
  const rate = (beta: number, kmh: number, cos = 1, gap = 3) => angleFactor(beta) * speedFactor(kmh / 3.6) * lineFactor(cos) * proxFactor(gap);
  test('a big angle alone does not score: speed and line count as much', () => {
    expect(rate(70, 20)).toBeLessThan(0.05 * rate(40, 70));
    expect(rate(40, 70, 0.3)).toBe(0); // sliding across the course instead of along it
    expect(rate(80, 70)).toBeLessThan(rate(45, 70)); // past 55° the angle score fades
    expect(rate(8, 70)).toBe(0); // not a drift
  });
  test('proximity to a wall multiplies up to ×1.6', () => {
    expect(proxFactor(3)).toBe(1);
    expect(proxFactor(0)).toBeCloseTo(1.6);
    expect(rate(45, 70, 1, 0.3)).toBeGreaterThan(1.4 * rate(45, 70, 1, 3));
  });
});

// steady 25 m circle at ~12 m/s in 2nd (FR, aids off), then a technique for 4 s
type Tech = (t: number, car: VehiclePhysics, ff: number) => void;
async function corner(tech: Tech, o: { manual?: boolean; v?: number; drift?: boolean } = {}) {
  const R = 25, vT = o.v ?? 12.5;
  const { pw, car } = await rig(spec, { settings: { tcs: false, esc: false, abs: false, autoShift: false, autoClutch: !o.manual } });
  if (o.drift) car.model = 'drift';
  run(pw, 0.5);
  car.input.gear = 1;
  let shifted = false, maxB = 0, endB = 0, maxK = 0;
  const ffBase = (((Math.atan(spec.wheelbase / R) * 180) / Math.PI) * car.setup.steeringRatio) / spec.steering.wheelLock;
  run(pw, 14, (t) => {
    const rr = Math.hypot(car.pos.x - R, car.pos.z), v = car.tel.speed;
    const ff = Math.max(-1, Math.min(1, ffBase + (rr - R) * 0.08));
    if (t < 10) {
      car.input.steer = ff;
      if (!shifted && v > 7) { car.input.gear = 2; shifted = true; }
      car.input.throttle = Math.max(0, Math.min(0.6, (vT - v) * 0.15 + 0.25));
    } else {
      tech(t - 10, car, ff);
      endB = Math.abs(car.tel.betaDeg);
      maxB = Math.max(maxB, endB);
      maxK = Math.max(maxK, car.tel.kappa[2], car.tel.kappa[3]);
    }
  });
  return { maxB, endB, maxK };
}
const hold = (thr: number): Tech => (_t, c, ff) => { c.input.steer = ff; c.input.throttle = thr; };

describe('drift techniques (FR street car, aids off)', () => {
  test('power over: flooring it mid-corner kicks the rear out', async () => {
    expect((await corner(hold(0.35))).maxB).toBeLessThan(5);
    expect((await corner(hold(1))).maxB).toBeGreaterThan(25);
  });
  test('clutch kick: dumping a revved clutch spins the rears far harder than the same throttle', async () => {
    const plain = await corner(hold(0.6), { manual: true });
    const kick = await corner((t, c, ff) => { c.input.steer = ff; c.input.throttle = t < 0.3 ? 1 : 0.6; c.input.clutch = t < 0.3 ? 1 : 0; }, { manual: true });
    expect(kick.maxK).toBeGreaterThan(0.15);
    expect(kick.maxK).toBeGreaterThan(3 * plain.maxK);
  });
  test('lift-off: closing the throttle at the limit tightens the line (more slip)', async () => {
    const steady = await corner(hold(0.45), { v: 16 }), lift = await corner(hold(0), { v: 16 });
    expect(lift.endB).toBeGreaterThan(steady.endB + 0.5);
  });
  // ponytail: in this model the feint's weight swing adds slip but doesn't start a full slide on
  // its own (it does with throttle or the handbrake on top); a stronger pendulum needs roll/yaw
  // inertia tuning
  test('feint: a flick the other way first loads the rear more than turning in directly', async () => {
    const straight = async (feint: boolean) => {
      const { pw, car } = await rig(spec, { settings: { tcs: false, esc: false, abs: false, autoShift: false } });
      run(pw, 0.5);
      car.input.gear = 2;
      let maxB = 0;
      run(pw, 12, (t) => {
        if (t < 9) { car.input.throttle = Math.max(0, Math.min(0.6, (16 - car.tel.speed) * 0.2 + 0.2)); car.input.steer = -car.pos.x * 0.05; return; }
        const flick = feint && t < 9.7;
        car.input.throttle = flick ? 0 : 0.6;
        car.input.steer = flick ? -1 : 0.8;
        maxB = Math.max(maxB, Math.abs(car.tel.betaDeg));
      });
      return maxB;
    };
    expect(await straight(true)).toBeGreaterThan(1.5 * (await straight(false)));
  });
});

// the garage event runs the drift model (Track Master's drift race): handbrake + steer drifts
describe('drift model (garage event)', () => {
  test('plain cornering grips; handbrake + steer swings the car out', async () => {
    expect((await corner(hold(0.5), { drift: true })).maxB).toBeLessThan(8);
    expect((await corner((t, c, ff) => { c.input.steer = 0.8; c.input.throttle = 0.6; c.input.handbrake = t < 2 ? 1 : 0; }, { drift: true })).maxB).toBeGreaterThan(20);
  });
  test('more lock held = more angle; throttle keeps the drift going, lifting grips up again', async () => {
    const pull = (k: number, thr: number): Tech => (t, c) => { c.input.steer = k; c.input.throttle = t < 2 ? 0.6 : thr; c.input.handbrake = t < 0.5 ? 1 : 0; };
    const small = await corner(pull(0.3, 0.6), { drift: true }), big = await corner(pull(1, 0.6), { drift: true });
    expect(big.maxB).toBeGreaterThan(small.maxB + 5);
    expect(big.endB).toBeGreaterThan(20); // still drifting 3.5 s after the handbrake, on the throttle
    const lift = await corner(pull(1, 0), { drift: true });
    expect(lift.endB).toBeLessThan(big.maxB / 2);
  });
  test('the throttle accelerates the car through a held drift', async () => {
    const { pw, car } = await rig(spec, { settings: { tcs: false, esc: false } });
    car.model = 'drift';
    run(pw, 0.5);
    let v0 = 0;
    run(pw, 9, (t) => {
      car.input.throttle = 1;
      if (t > 3) { car.input.steer = 0.8; car.input.handbrake = t < 3.5 ? 1 : 0; }
      if (Math.abs(t - 4) < 0.005) v0 = car.tel.speed;
    });
    expect(Math.abs(car.tel.betaDeg)).toBeGreaterThan(20);
    expect(car.tel.speed).toBeGreaterThan(v0 + 5);
  });
});
