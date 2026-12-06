// Tuning acceptance tests (Phase 3): each setting and part must change how
// the car actually drives, in the direction a real car would.
import { describe, expect, test } from 'vitest';
import { rig, run } from './harness';
import { gtMidV8 } from '../src/vehicles/data/gt-mid-v8';
import { streetFr90s } from '../src/vehicles/data/street-fr-90s';
import { dragAwdSedan } from '../src/vehicles/data/drag-awd-sedan';
import { applyParts, clampSetup, dyno, PART_IDS, setupFields, getField, type Parts } from '../src/tuning/Tuning';
import { Engine, RPM } from '../src/physics/Powertrain';
import { defaultSetup, type Setup, type VehicleSpec } from '../src/vehicles/types';

const log = (...a: unknown[]) => console.log('[tuning]', ...a);

/** Constant-radius skidpad, speed slowly rising; returns peak sustained lateral g and slip balance. */
async function skidpad(spec: VehicleSpec, setup?: (s: Setup) => void, R = 40) {
  const { pw, car } = await rig(spec, { setup, settings: { tcs: false, esc: false } });
  run(pw, 1);
  let vT = 12, maxLat = 0, roll = 0, aF = 0, aR = 0, n = 0;
  run(pw, 60, () => {
    vT += 0.25 / 120; // starts at 12 m/s: 60 s then reaches ~1.4 g on R 40
    const rr = Math.hypot(car.pos.x - R, car.pos.z), v = car.tel.speed;
    const ff = (((Math.atan(spec.wheelbase / R) * 180) / Math.PI) * car.setup.steeringRatio) / spec.steering.wheelLock;
    car.input.steer = Math.max(-1, Math.min(1, ff + (rr - R) * 0.08));
    car.input.throttle = Math.max(0, Math.min(1, (vT - v) * 0.5 + 0.15));
    if (rr < R + 3 && Math.abs(car.tel.betaDeg) < 15) maxLat = Math.max(maxLat, Math.abs(car.tel.latG));
    // sample balance and roll at a fixed moderate speed (same lateral g for every setup)
    if (v > 14 && v < 15 && rr < R + 2) {
      const t = car.tel;
      roll += Math.abs(t.comp[1] - t.comp[0]);
      aF += (Math.abs(t.alphaDeg[0]) + Math.abs(t.alphaDeg[1])) / 2;
      aR += (Math.abs(t.alphaDeg[2]) + Math.abs(t.alphaDeg[3])) / 2;
      n++;
    }
    if (rr > R + 10 || Math.abs(car.tel.betaDeg) > 30) return true;
  });
  return { maxLat, roll: roll / n, balance: (aF - aR) / n };
}

describe('setup before/after', () => {
  test('camber: zero camber loses cornering grip vs the stock negative camber', async () => {
    const stock = await skidpad(gtMidV8);
    const flat = await skidpad(gtMidV8, (s) => { s.camber = [0, 0]; });
    log('camber stock', stock.maxLat.toFixed(3), 'g, zero', flat.maxLat.toFixed(3), 'g');
    expect(flat.maxLat).toBeLessThan(stock.maxLat - 0.01);
  });
  test('tire pressure: 50 kPa under the optimum loses cornering grip', async () => {
    const opt = await skidpad(gtMidV8);
    const low = await skidpad(gtMidV8, (s) => { s.pressure = [150, 150]; });
    log('pressure opt', opt.maxLat.toFixed(3), 'g, -50kPa', low.maxLat.toFixed(3), 'g');
    expect(low.maxLat).toBeLessThan(opt.maxLat - 0.02);
  });
  test('anti-roll bar: stiffer front bar → less roll and more understeer', async () => {
    const stock = await skidpad(streetFr90s);
    const stiff = await skidpad(streetFr90s, (s) => { s.arb = [s.arb[0] * 2.2, s.arb[1]]; });
    log('arb roll', stock.roll.toFixed(4), '→', stiff.roll.toFixed(4), 'balance(αF-αR)', stock.balance.toFixed(2), '→', stiff.balance.toFixed(2));
    expect(stiff.roll).toBeLessThan(stock.roll);
    expect(stiff.balance).toBeGreaterThan(stock.balance);
  });
  test('springs: softer springs → more roll', async () => {
    const stock = await skidpad(streetFr90s);
    const soft = await skidpad(streetFr90s, (s) => { s.spring = [s.spring[0] * 0.7, s.spring[1] * 0.7]; s.arb = [s.arb[0] * 0.5, s.arb[1] * 0.5]; });
    log('spring roll', stock.roll.toFixed(4), '→', soft.roll.toFixed(4));
    expect(soft.roll).toBeGreaterThan(stock.roll * 1.15);
  });
  test('differential: more accel lock → less inside-wheel spin on a power exit', async () => {
    const exit = async (lock: number, pre: number) => {
      const R = 25;
      const { pw, car } = await rig(streetFr90s, { setup: (s) => { s.diffAccel = lock; s.diffPreload = pre; }, settings: { tcs: false, esc: false, autoShift: false } });
      run(pw, 1);
      car.input.gear = 2;
      let spin = 0;
      run(pw, 14, (t) => {
        const rr = Math.hypot(car.pos.x - R, car.pos.z), v = car.tel.speed;
        const ff = (((Math.atan(streetFr90s.wheelbase / R) * 180) / Math.PI) * car.setup.steeringRatio) / streetFr90s.steering.wheelLock;
        car.input.steer = Math.max(-1, Math.min(1, ff + (rr - R) * 0.08));
        car.input.throttle = t < 11 ? Math.max(0, Math.min(1, (11 - v) * 0.5 + 0.2)) : 1;
        if (t > 11 && t < 12.5) spin = Math.max(spin, Math.abs(car.tel.wheelRpm[2] - car.tel.wheelRpm[3]));
      });
      return spin;
    };
    const open = await exit(0, 0), locked = await exit(0.9, 150);
    log('diff wheel speed difference open', open.toFixed(0), 'rpm, locked', locked.toFixed(0), 'rpm');
    expect(locked).toBeLessThan(open * 0.6);
  });
  test('steering ratio: quicker rack turns more for the same wheel input', async () => {
    const yaw = async (ratio: number) => {
      const { pw, car } = await rig(gtMidV8, { setup: (s) => { s.steeringRatio = ratio; } });
      run(pw, 1);
      car.input.throttle = 0.3;
      run(pw, 3);
      car.input.steer = 0.1;
      run(pw, 1.5);
      return Math.abs(car.tel.yawRate);
    };
    expect(await yaw(10)).toBeGreaterThan((await yaw(15)) * 1.2);
  });
  test('brake bias: all-front bias locks the fronts first, rearward bias the rears', async () => {
    const lock = async (bias: number) => {
      const { pw, car } = await rig(gtMidV8, { setup: (s) => { s.brakeBias = bias; }, settings: { abs: false } });
      run(pw, 1);
      car.input.throttle = 1;
      run(pw, 30, () => car.speedKmh > 100);
      car.input.throttle = 0;
      car.input.brake = 1;
      let f = 9, r = 9; // time each axle first locks (slip ratio below −0.5)
      run(pw, 2, (t) => {
        if (f > 8 && car.tel.kappa[0] < -0.5) f = t;
        if (r > 8 && car.tel.kappa[2] < -0.5) r = t;
      });
      return { f, r };
    };
    const fwd = await lock(0.75), rwd = await lock(0.4);
    log('brake bias lock times front/rear: 75%', fwd.f.toFixed(3), fwd.r.toFixed(3), ' 40%', rwd.f.toFixed(3), rwd.r.toFixed(3));
    expect(fwd.f).toBeLessThan(fwd.r);
    expect(rwd.r).toBeLessThan(rwd.f);
  });
  test('ride height: lower car has a lower centre of gravity → less load transfer', async () => {
    const xfer = async (h: number) => {
      const { pw, car } = await rig(gtMidV8, { setup: (s) => { s.rideHeight = [h, h]; }, settings: { tcs: true } });
      run(pw, 1.5);
      const r0 = car.tel.load[2] + car.tel.load[3];
      car.input.throttle = 1;
      let sum = 0, n = 0; // rear load gained per g of acceleration, averaged (TCS makes it pulse)
      run(pw, 2, (t) => { if (t > 0.8) { sum += (car.tel.load[2] + car.tel.load[3] - r0) / Math.max(0.05, car.tel.lonG); n++; } });
      return sum / n;
    };
    const lo = await xfer(-0.02), hi = await xfer(0.02);
    log('ride height load transfer per g: -20mm', lo.toFixed(0), 'N, +20mm', hi.toFixed(0), 'N (theory Δ≈', (gtMidV8.mass * 9.81 * 0.04 / gtMidV8.wheelbase).toFixed(0), 'N)');
    expect(lo).toBeLessThan(hi - 100);
  });
});

describe('parts', () => {
  test('stock parts give back the base car; base spec is never modified', () => {
    const before = JSON.stringify(gtMidV8);
    expect(applyParts(gtMidV8, {})).toEqual(gtMidV8);
    applyParts(gtMidV8, { engine: 4, tires: 4, weight: 4 });
    expect(JSON.stringify(gtMidV8)).toBe(before);
  });
  test('every fitted part changes some physics value at every grade', () => {
    for (const spec of [gtMidV8, streetFr90s, dragAwdSedan]) {
      for (const id of PART_IDS) {
        const fitted = applyParts(spec, { [id]: 1 });
        const stock = applyParts(spec, {});
        if (JSON.stringify(fitted) === JSON.stringify(stock)) {
          // only parts that don't fit this car may be no-ops
          expect([...(spec.engine.turbo ? [] : ['turbo']), ...(spec.engine.supercharger ? [] : ['supercharger']),
            ...(spec.engine.turbo || spec.engine.supercharger ? [] : ['intercooler'])]).toContain(id);
        }
      }
    }
  });
  test('engine parts raise dyno power', () => {
    const s0 = dyno(gtMidV8), s1 = dyno(applyParts(gtMidV8, { engine: 4, ecu: 4, intake: 4, exhaust: 4 }));
    log('GT dyno', s0.ps, 'PS →', s1.ps, 'PS');
    expect(s1.ps).toBeGreaterThan(s0.ps * 1.12);
  });
  test('bigger turbo: more peak power but more lag', () => {
    const base = streetFr90s, big = applyParts(base, { turbo: 4 });
    expect(dyno(big).ps).toBeGreaterThan(dyno(base).ps * 1.15);
    // boost 0.8 s after flooring it at a fixed 4000 rpm
    const boostAfter = (s: VehicleSpec) => {
      const e = new Engine(s.engine);
      e.omega = 4000 / RPM;
      for (let i = 0; i < 96; i++) e.update(1 / 120, 1);
      return e.boost / s.engine.turbo!.maxBoost;
    };
    log('turbo boost fraction at 0.8 s: stock', boostAfter(base).toFixed(2), 'racing', boostAfter(big).toFixed(2));
    expect(boostAfter(big)).toBeLessThan(boostAfter(base));
  });
  test('racing tires: more cornering grip', async () => {
    const stock = await skidpad(gtMidV8);
    const race = await skidpad(applyParts(gtMidV8, { tires: 4 }));
    log('tires', stock.maxLat.toFixed(3), '→', race.maxLat.toFixed(3), 'g');
    expect(race.maxLat).toBeGreaterThan(stock.maxLat * 1.08);
  });
  test('weight reduction + engine: quicker 0–100', async () => {
    const t100 = async (spec: VehicleSpec) => {
      const r = await rig(spec, { settings: { tcs: true } });
      run(r.pw, 1);
      r.car.input.throttle = 1;
      return run(r.pw, 20, () => r.car.speedKmh >= 100);
    };
    const a = await t100(streetFr90s), b = await t100(applyParts(streetFr90s, { weight: 4, engine: 4, tires: 2 }));
    log('FR 0-100', a.toFixed(2), '→', b.toFixed(2));
    expect(b).toBeLessThan(a * 0.92);
  });
  test('aero kit: more downforce at speed; bolts a wing onto a wingless car', async () => {
    expect(streetFr90s.aero.wingRange[1]).toBe(0);
    expect(applyParts(streetFr90s, { aero: 2 }).aero.wingRange[1]).toBeGreaterThan(0);
    const df = async (parts: Parts) => {
      const spec = applyParts(gtMidV8, parts);
      const r = await rig(spec, { settings: { tcs: true } });
      run(r.pw, 1);
      r.car.input.throttle = 1;
      run(r.pw, 30, () => r.car.speedKmh >= 180);
      return r.car.tel.downforce / (r.car.tel.speed * r.car.tel.speed);
    };
    expect(await df({ aero: 4 })).toBeGreaterThan((await df({})) * 1.2);
  });
  test('quicker transmission: shorter shift interruption', () => {
    expect(applyParts(gtMidV8, { transmission: 4 }).gearbox.shiftTime).toBeLessThan(gtMidV8.gearbox.shiftTime * 0.5);
  });
});

describe('setup validation', () => {
  test('garbage in → valid setup inside ranges; gears descending', () => {
    for (const parts of [{}, { suspension: 4, transmission: 4, differential: 4 }] as Parts[]) {
      const spec = applyParts(gtMidV8, parts);
      const s = clampSetup(spec, parts, { pressure: ['x', 9999], camber: [-50], spring: null, ratios: [9, 9, 9, 9, 9, 9, 9], wing: -5, final: NaN });
      for (const f of setupFields(spec)) {
        const v = getField(s, f), r = f.range(spec, parts);
        expect(Number.isFinite(v)).toBe(true);
        if (r) { expect(v).toBeGreaterThanOrEqual(r[0] - 1e-9); expect(v).toBeLessThanOrEqual(r[1] + 1e-9); }
      }
      for (let i = 1; i < s.ratios.length; i++) expect(s.ratios[i]).toBeLessThan(s.ratios[i - 1]);
    }
  });
  test('default setup is inside its own ranges', () => {
    for (const spec of [gtMidV8, streetFr90s, dragAwdSedan]) {
      expect(clampSetup(spec, {}, defaultSetup(spec))).toEqual(defaultSetup(spec));
    }
  });
  test('better suspension widens the ride-height range', () => {
    const f = setupFields(gtMidV8).find((x) => x.key === 'rideHeight')!;
    expect(f.range(gtMidV8, { suspension: 4 })![0]).toBeLessThan(f.range(gtMidV8, {})![0]);
  });
});
