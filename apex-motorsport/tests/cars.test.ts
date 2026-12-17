// The 14-car line-up: every car is sane on its own, sits in its class band, and each
// one's defining trait actually shows up in the physics (not just in its blurb).
// Bands are plausibility ranges for the class, not data for any real car.
import { describe, expect, test } from 'vitest';
import { rig, run } from './harness';
import { RENAMED, VEHICLES, vehicleById } from '../src/vehicles';
import type { VehicleSpec } from '../src/vehicles/types';

const byClass = (c: VehicleSpec['category']) => VEHICLES.filter((v) => v.category === c);

async function zeroTo(spec: VehicleSpec) {
  const r = await rig(spec, { settings: { tcs: true } });
  run(r.pw, 1);
  r.car.input.throttle = 1;
  let t100 = 0, quarter = 0;
  const z0 = r.car.pos.z;
  run(r.pw, 30, (t) => {
    if (!t100 && r.car.speedKmh >= 100) t100 = t;
    if (r.car.pos.z - z0 >= 402.3) return !!(quarter = t);
  });
  return { t100, quarter };
}

/** Steady 40 m circle, speed creeping up: best lateral g before it pushes wide or spins. */
async function skidpad(spec: VehicleSpec, R = 40) {
  const { pw, car } = await rig(spec);
  run(pw, 1);
  let vT = 12, maxLat = 0;
  run(pw, 60, () => {
    vT += 0.25 / 120; // starts at 12 m/s: 60 s then reaches ~1.4 g on R 40
    const rr = Math.hypot(car.pos.x - R, car.pos.z);
    const ff = (((Math.atan(spec.wheelbase / R) * 180) / Math.PI) * car.setup.steeringRatio) / spec.steering.wheelLock;
    car.input.steer = Math.max(-1, Math.min(1, ff + (rr - R) * 0.08));
    car.input.throttle = Math.max(0, Math.min(1, (vT - car.tel.speed) * 0.5 + 0.15));
    if (rr < R + 3 && Math.abs(car.tel.betaDeg) < 15) maxLat = Math.max(maxLat, Math.abs(car.tel.latG));
    return rr > R + 10 || Math.abs(car.tel.betaDeg) > 30;
  });
  return maxLat;
}

describe('line-up', () => {
  test('14 cars (6 GT, 4 drag, 4 street), unique ids and names', () => {
    expect(VEHICLES).toHaveLength(14);
    expect([byClass('gt').length, byClass('drag').length, byClass('street').length]).toEqual([6, 4, 4]);
    expect(new Set(VEHICLES.map((v) => v.id)).size).toBe(14);
    expect(new Set(VEHICLES.map((v) => `${v.maker} ${v.name}`)).size).toBe(14);
  });

  test('replaced cars resolve to their successors', () => {
    for (const [old, now] of Object.entries(RENAMED)) expect(vehicleById(old).id).toBe(now);
  });

  test.each(VEHICLES)('$id idles and stays parked', async (spec) => {
    const { pw, car } = await rig(spec);
    run(pw, 4);
    expect(Math.abs(car.tel.rpm - spec.engine.idleRpm)).toBeLessThan(spec.engine.idleRpm * 0.12);
    expect(Math.hypot(car.pos.x, car.pos.z)).toBeLessThan(0.01);
  });
});

describe('class bands', () => {
  test('0–100 km/h (TCS on): GT 2.5–6.5 s, drag under 6.5 s, street 4.5–10 s; the SC V8 runs the quickest quarter of the drag cars', async () => {
    const res: Record<string, { t100: number; quarter: number }> = {};
    for (const v of VEHICLES) res[v.id] = await zeroTo(v);
    for (const v of byClass('gt')) { expect(res[v.id].t100).toBeGreaterThan(2.5); expect(res[v.id].t100).toBeLessThan(6.5); }
    for (const v of byClass('drag')) expect(res[v.id].t100).toBeLessThan(6.5);
    for (const v of byClass('street')) { expect(res[v.id].t100).toBeGreaterThan(4.5); expect(res[v.id].t100).toBeLessThan(10); }
    const sc = res['drag-sc-v8'].quarter;
    expect(sc).toBeGreaterThan(0);
    for (const v of byClass('drag')) if (v.id !== 'drag-sc-v8') expect(res[v.id].quarter).toBeGreaterThan(sc);
    // the hypercars out-run everything else over the quarter
    for (const v of VEHICLES) if (!['gt-hyper-v8', 'gt-hyper-w16'].includes(v.id)) expect(res[v.id].quarter).toBeGreaterThan(Math.max(res['gt-hyper-v8'].quarter, res['gt-hyper-w16'].quarter));
  }, 120000);

  test('skidpad: every GT out-corners every street car', async () => {
    const gt = await Promise.all(byClass('gt').map((v) => skidpad(v)));
    const st = await Promise.all(byClass('street').map((v) => skidpad(v)));
    expect(Math.min(...gt)).toBeGreaterThan(Math.max(...st));
    expect(Math.min(...gt)).toBeGreaterThan(0.95);
    expect(Math.max(...st)).toBeLessThan(1.0);
  }, 120000);
});

describe('character', () => {
  test('AWD Raijin: a full-throttle launch drives the fronts too; the RWD Kaze never does', async () => {
    const frontSlip = async (v: VehicleSpec) => {
      const { pw, car } = await rig(v);
      run(pw, 1);
      car.input.throttle = 1;
      let front = 0;
      run(pw, 1.5, () => { front = Math.max(front, car.tel.kappa[0], car.tel.kappa[1]); });
      return front;
    };
    expect(await frontSlip(vehicleById('street-awd-i6'))).toBeGreaterThan(0.01);
    expect(await frontSlip(vehicleById('street-fr-90s'))).toBeLessThan(0.005);
  });

  test('rear-engine Kessler carries the most weight on its rear axle at rest', async () => {
    const rearShare = async (v: VehicleSpec) => {
      const { pw, car } = await rig(v);
      run(pw, 2);
      const l = car.tel.load;
      return (l[2] + l[3]) / (l[0] + l[1] + l[2] + l[3]);
    };
    const k = await rearShare(vehicleById('gt-rear-flat6'));
    for (const v of VEHICLES) if (v.id !== 'gt-rear-flat6') expect(k).toBeGreaterThan(await rearShare(v));
  }, 60000);

  test('light Hachi is the lightest and slowest-accelerating street car', async () => {
    const h = vehicleById('street-light-fr');
    for (const v of byClass('street')) if (v !== h) expect(h.mass).toBeLessThan(v.mass);
    const th = (await zeroTo(h)).t100;
    for (const v of byClass('street')) if (v !== h) expect(th).toBeGreaterThan((await zeroTo(v)).t100);
  }, 60000);

  test('rotary FX-2R revs up fastest in neutral (lightest rotating mass for its torque)', async () => {
    const revRate = async (v: VehicleSpec) => {
      const { pw, car } = await rig(v);
      car.settings.autoClutch = false;
      car.input.clutch = 1; // pedal down: engine free
      run(pw, 1);
      car.input.throttle = 1;
      const t = run(pw, 3, () => car.tel.rpm > 0.9 * v.engine.redline);
      return (0.9 * v.engine.redline - v.engine.idleRpm) / t; // rpm/s
    };
    const rz = await revRate(vehicleById('street-rotary-fr'));
    for (const v of byClass('street')) if (v.id !== 'street-rotary-fr') expect(rz).toBeGreaterThan(await revRate(v));
  }, 60000);
});
