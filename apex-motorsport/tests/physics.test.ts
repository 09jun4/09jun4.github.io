// Physics acceptance tests (Phase 1). Bands are plausibility ranges for each
// car class, not measured data: they catch regressions and broken physics.
import { describe, expect, test } from 'vitest';
import { rig, run } from './harness';
import { gtMidV8 } from '../src/vehicles/data/gt-mid-v8';
import { streetFr90s } from '../src/vehicles/data/street-fr-90s';
import { dragAwdSedan } from '../src/vehicles/data/drag-awd-sedan';
import { makeTire, tireForces } from '../src/physics/TireModel';
import type { VehicleSpec } from '../src/vehicles/types';
import { SURFACES } from '../src/physics/PhysicsWorld';

const out = { fx: 0, fy: 0, rho: 0, muX: 0, muY: 0 };

describe('tire model', () => {
  const t = makeTire(gtMidV8.rear.tire);
  const Fz = gtMidV8.rear.tire.nominalLoad;
  test('peak longitudinal force at peak slip, falls off beyond', () => {
    const at = (k: number) => tireForces(t, Fz, k, 0, 1, 0, 0, out).fx;
    const peak = at(gtMidV8.rear.tire.peakSlip);
    expect(peak / Fz).toBeCloseTo(gtMidV8.rear.tire.mu, 1);
    expect(at(0.05)).toBeLessThan(peak);
    expect(at(1.0)).toBeLessThan(peak * 0.85); // locked / spinning tire slides
    expect(at(1.0)).toBeGreaterThan(peak * 0.55);
  });
  test('combined slip: longitudinal slip eats lateral grip', () => {
    const tanA = Math.tan((6 * Math.PI) / 180);
    const pure = Math.abs(tireForces(t, Fz, 0, tanA, 1, 0, 0, out).fy);
    const combined = Math.abs(tireForces(t, Fz, 0.15, tanA, 1, 0, 0, out).fy);
    expect(combined).toBeLessThan(pure * 0.6);
  });
  test('load sensitivity: μ drops with load', () => {
    const mu = (fz: number) => tireForces(t, fz, 0.1, 0, 1, 0, 0, out).fx / fz;
    expect(mu(Fz * 2)).toBeLessThan(mu(Fz));
  });
  test('pressure away from optimum loses grip', () => {
    const lo = makeTire(gtMidV8.rear.tire, 150);
    const opt = tireForces(t, Fz, 0, 0.13, 1, 0, 0, out).fy;
    const off = tireForces(lo, Fz, 0, 0.13, 1, 0, 0, out).fy;
    expect(Math.abs(off)).toBeLessThan(Math.abs(opt));
  });
});

async function accelTo(spec: VehicleSpec, kmh: number, settings = {}) {
  const r = await rig(spec, { settings: { tcs: true, ...settings } });
  run(r.pw, 1);
  r.car.input.throttle = 1;
  const t = run(r.pw, 40, () => r.car.speedKmh >= kmh);
  return { ...r, t };
}

describe('vehicle at rest', () => {
  test.each([gtMidV8, streetFr90s, dragAwdSedan])('$id idles and stays parked', async (spec) => {
    const { pw, car } = await rig(spec);
    run(pw, 5);
    expect(Math.abs(car.tel.rpm - spec.engine.idleRpm)).toBeLessThan(spec.engine.idleRpm * 0.12);
    expect(Math.hypot(car.pos.x, car.pos.z)).toBeLessThan(0.01);
  });
});

describe('longitudinal', () => {
  test('0–100 km/h within class bands (TCS on)', async () => {
    expect((await accelTo(gtMidV8, 100)).t).toBeGreaterThan(3.3);
    expect((await accelTo(gtMidV8, 100)).t).toBeLessThan(5.2);
    expect((await accelTo(streetFr90s, 100)).t).toBeLessThan(8.5);
    expect((await accelTo(dragAwdSedan, 100)).t).toBeLessThan(6.5);
  });
  test('top speed: GT is drag-limited near 300 km/h', async () => {
    const { car, pw } = await accelTo(gtMidV8, 400);
    run(pw, 1);
    expect(car.speedKmh).toBeGreaterThan(280);
    expect(car.speedKmh).toBeLessThan(345);
  });
  test('weight shifts rearward under acceleration, forward under braking', async () => {
    const { car, pw } = await rig(gtMidV8, { settings: { tcs: true } });
    run(pw, 1);
    const rear0 = car.tel.load[2], front0 = car.tel.load[0];
    car.input.throttle = 1;
    run(pw, 2);
    expect(car.tel.load[2]).toBeGreaterThan(rear0 * 1.1);
    car.input.throttle = 0;
    car.input.brake = 1;
    run(pw, 0.5);
    expect(car.tel.load[0]).toBeGreaterThan(front0 * 1.25);
  });
  test('RWD wheelspin without TCS; AWD hooks up better', async () => {
    const spin = async (spec: VehicleSpec) => {
      const { car, pw } = await rig(spec, { settings: { tcs: false } });
      run(pw, 1);
      car.input.throttle = 1;
      let k = 0;
      run(pw, 1.5, () => { k = Math.max(k, ...car.tel.kappa); });
      return k;
    };
    const rwd = await spin(gtMidV8), awd = await spin(dragAwdSedan);
    expect(rwd).toBeGreaterThan(1); // wheels spinning far past the peak
    expect(awd).toBeLessThan(rwd);
  });
  test('braking 100→0: plausible distance, ABS beats locked wheels', async () => {
    const stop = async (abs: boolean) => {
      const { car, pw } = await accelTo(gtMidV8, 100, { abs });
      car.input.throttle = 0;
      car.input.brake = 1;
      const p = { ...car.pos };
      let locked = 0;
      run(pw, 10, () => { if (car.tel.kappa[0] < -0.9) locked++; return car.tel.speed < 0.3; });
      return { d: Math.hypot(car.pos.x - p.x, car.pos.z - p.z), locked };
    };
    const off = await stop(false), on = await stop(true);
    expect(on.d).toBeLessThan(off.d);
    expect(on.d).toBeGreaterThan(30);
    expect(on.d).toBeLessThan(45);
    expect(on.locked).toBeLessThan(off.locked / 3);
  });
});

async function skidpad(spec: VehicleSpec, R = 40, surface = SURFACES.asphalt) {
  const { pw, car } = await rig(spec, { surface, settings: { tcs: false, esc: false } });
  run(pw, 1);
  let vT = 5, maxLat = 0, under = false, spin = false;
  run(pw, 60, () => {
    vT += 0.25 / 120;
    const rr = Math.hypot(car.pos.x - R, car.pos.z), v = car.tel.speed;
    const ff = (((Math.atan(spec.wheelbase / R) * 180) / Math.PI) * car.setup.steeringRatio) / spec.steering.wheelLock;
    car.input.steer = Math.max(-1, Math.min(1, ff + (rr - R) * 0.08));
    car.input.throttle = Math.max(0, Math.min(1, (vT - v) * 0.5 + 0.15));
    if (rr < R + 3 && Math.abs(car.tel.betaDeg) < 15) maxLat = Math.max(maxLat, Math.abs(car.tel.latG));
    if (rr > R + 10) return (under = true);
    if (Math.abs(car.tel.betaDeg) > 30) return (spin = true);
  });
  return { maxLat, under, spin };
}

describe('lateral', () => {
  test('skidpad lateral grip in class bands', async () => {
    const gt = await skidpad(gtMidV8);
    expect(gt.maxLat).toBeGreaterThan(0.95);
    expect(gt.maxLat).toBeLessThan(1.25);
    const fr = await skidpad(streetFr90s);
    expect(fr.maxLat).toBeLessThan(gt.maxLat);
  });
  test('power oversteer: flooring it mid-corner spins the RWD GT; ESC prevents it', async () => {
    const corner = async (esc: boolean) => {
      const R = 30;
      const { pw, car } = await rig(gtMidV8, { settings: { tcs: false, esc, autoShift: false } });
      run(pw, 1);
      car.input.gear = 2;
      let maxBeta = 0;
      run(pw, 15, (t) => {
        const rr = Math.hypot(car.pos.x - R, car.pos.z), v = car.tel.speed;
        const ff = (((Math.atan(gtMidV8.wheelbase / R) * 180) / Math.PI) * car.setup.steeringRatio) / gtMidV8.steering.wheelLock;
        if (t < 12) {
          car.input.steer = Math.max(-1, Math.min(1, ff + (rr - R) * 0.08));
          car.input.throttle = Math.max(0, Math.min(1, (13 - v) * 0.5 + 0.2));
        } else {
          car.input.throttle = 1;
          maxBeta = Math.max(maxBeta, Math.abs(car.tel.betaDeg));
        }
      });
      return maxBeta;
    };
    expect(await corner(false)).toBeGreaterThan(25);
    expect(await corner(true)).toBeLessThan(12);
  });
});

describe('simulation', () => {
  test('deterministic: same inputs, same result', async () => {
    const go = async () => {
      const { car, pw } = await rig(gtMidV8);
      run(pw, 1);
      run(pw, 6, (t) => { car.input.throttle = t < 4 ? 1 : 0.3; car.input.steer = t > 3 ? 0.2 : 0; });
      return [car.pos.x, car.pos.z, car.tel.rpm];
    };
    expect(await go()).toEqual(await go());
  });
  test('240 Hz agrees with 120 Hz', async () => {
    const t100 = async (hz: number) => {
      const r = await rig(gtMidV8, { hz, settings: { tcs: true } });
      run(r.pw, 1);
      r.car.input.throttle = 1;
      return run(r.pw, 20, () => r.car.speedKmh >= 100);
    };
    const a = await t100(120), b = await t100(240);
    expect(Math.abs(a - b) / a).toBeLessThan(0.08);
  });
  test('wet surface: clearly less lateral grip', async () => {
    const dry = await skidpad(gtMidV8);
    const wet = await skidpad(gtMidV8, 40, SURFACES.wet);
    expect(wet.maxLat).toBeLessThan(dry.maxLat * 0.8);
  });
});

describe('setup changes the car', () => {
  test('more wing: more rear downforce and drag, lower top speed', async () => {
    const top = async (wing: number) => {
      const r = await rig(gtMidV8, { setup: (s) => { s.wing = wing; }, settings: { tcs: true } });
      run(r.pw, 1);
      r.car.input.throttle = 1;
      run(r.pw, 40);
      return { v: r.car.speedKmh, df: r.car.tel.downforce };
    };
    const lo = await top(0), hi = await top(14);
    expect(hi.v).toBeLessThan(lo.v);
    expect(hi.df).toBeGreaterThan(lo.df);
  });
  test('shorter final drive pulls harder in the same gear (60→100 km/h in 3rd)', async () => {
    const t = async (fd: number) => {
      const r = await rig(streetFr90s, { setup: (s) => { s.final = fd; }, settings: { tcs: true, autoShift: false } });
      run(r.pw, 1);
      r.car.input.gear = 3;
      r.car.input.throttle = 1;
      run(r.pw, 30, () => r.car.speedKmh >= 60);
      return run(r.pw, 30, () => r.car.speedKmh >= 100);
    };
    expect(await t(4.6)).toBeLessThan(await t(3.6));
  });
});
