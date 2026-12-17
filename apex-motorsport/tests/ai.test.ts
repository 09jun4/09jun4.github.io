// AI acceptance tests (Phase 4). Every AI car is an ordinary VehiclePhysics driven
// only through its pedals/steering/gears, so these tests measure driving, not cheats.
import { beforeAll, describe, expect, test } from 'vitest';
import { DIFFICULTIES } from '../src/ai/AIDriver';
import { DragDriver } from '../src/ai/DragDriver';
import { circleLine, DriftDriver } from '../src/ai/DriftDriver';
import { profileTime } from '../src/ai/RacingLine';
import type { VehiclePhysics } from '../src/physics/VehiclePhysics';
import { KERB, ROAD_HALF } from '../src/tracks/TestTrack';
import { VEHICLES } from '../src/vehicles';
import { gtMidV8 } from './fixtures/gt-mid-v8';
import { streetFr90s } from './fixtures/street-fr-90s';
import { lab, ready, trackAndLine, type Entry } from './ai-lab';
import { rig } from './harness';

const log = (...a: unknown[]) => console.log('[ai]', ...a);
beforeAll(ready);
type Lab = Awaited<ReturnType<typeof lab>>;

function touching(L: Lab, a: VehiclePhysics, b: VehiclePhysics) {
  let hit = false;
  L.pw.world.contactPair(a.body.collider(0), b.body.collider(0), (m) => { if (m.numContacts() > 0) hit = true; });
  return hit;
}

/** One timed lap from a standing start just behind the line. */
async function lap(e: Omit<Entry, 's' | 'u'>, focusOffset = 0) {
  const { track } = trackAndLine();
  const L = await lab([{ ...e, s: track.startS - 20, u: 0 }]);
  const st = () => L.field.state[0];
  let t = 0, t0 = -1, maxU = 0, resets = 0;
  for (let k = 0; k < 120 * 200; k++) {
    if (focusOffset) L.field.focus = { x: L.cars[0].pos.x + focusOffset, z: L.cars[0].pos.z };
    L.pw.step(); t += 1 / 120;
    if (t0 >= 0) maxU = Math.max(maxU, Math.abs(st().u));
    if (L.drivers[0]!.debug.mode === 'recover') resets++;
    if (st().lap === 0 && t0 < 0) t0 = t;
    if (st().lap === 1) return { time: t - t0, maxU, resets, L };
  }
  return { time: Infinity, maxU, resets, L };
}

describe('racing line', () => {
  test('stays inside the track and gives a sane speed profile', async () => {
    const { line } = trackAndLine();
    expect(Math.max(...line.pts.map((p) => Math.abs(p.u)))).toBeLessThanOrEqual(line.lim + 1e-9);
    const L = await lab([{ spec: gtMidV8, s: 0, u: 0 }]);
    const v = L.drivers[0]!.profile;
    log('line', line.length.toFixed(0), 'm, profile lap', profileTime(line, v).toFixed(1), 's, v', (Math.min(...v) * 3.6).toFixed(0), '→', (Math.max(...v) * 3.6).toFixed(0), 'km/h');
    expect(Math.min(...v)).toBeGreaterThan(8); // T1 hairpin
    expect(Math.max(...v) * 3.6).toBeLessThan(320);
  });
});

describe('GT AI', () => {
  test('every car laps cleanly at every difficulty, and harder = faster', async () => {
    // spool-axle dragsters are straight-line cars: they are never put in a circuit field (race/index.ts)
    for (const spec of VEHICLES.filter((v) => v.drive.rear?.type !== 'spool')) {
      const times: number[] = [];
      for (const difficulty of DIFFICULTIES) {
        const r = await lap({ spec, difficulty });
        times.push(r.time);
        expect(r.resets).toBe(0);
        expect(r.maxU).toBeLessThan(ROAD_HALF + KERB); // never fully off the road (kerbs allowed)
      }
      log(spec.id, DIFFICULTIES.map((d, k) => `${d} ${times[k].toFixed(2)}s`).join(' | '));
      for (let k = 1; k < times.length; k++) expect(times[k]).toBeLessThan(times[k - 1] + 0.3);
      expect(times[3]).toBeLessThan(times[0] * (spec.id === 'street-light-fr' ? 0.965 : 0.96)); // the 132 PS hatch is grip-limited almost everywhere: less room between levels
    }
  });

  test('brakes before the hairpin and takes it under control', async () => {
    const { track } = trackAndLine();
    const L = await lab([{ spec: gtMidV8, s: track.startS - 20, u: 0, difficulty: 'expert' }]);
    let brakeAt = 0, vMin = Infinity, vTop = 0;
    for (let k = 0; k < 120 * 30; k++) {
      L.pw.step();
      const c = L.cars[0];
      if (c.pos.x > 600 && c.pos.z < 20) vTop = Math.max(vTop, c.speedKmh);
      if (!brakeAt && c.input.brake > 0.3 && c.pos.x > 600) brakeAt = c.pos.x;
      if (c.pos.x > 960) vMin = Math.min(vMin, c.speedKmh);
      if (c.pos.z > 30) break;
    }
    log(`hairpin: ${vTop.toFixed(0)} km/h, brakes at ${(982 - brakeAt).toFixed(0)} m before the entry, slowest ${vMin.toFixed(0)} km/h`);
    expect(982 - brakeAt).toBeGreaterThan(90); // from > 250 km/h a GT needs the 100 m board or earlier
    expect(982 - brakeAt).toBeLessThan(360); // arcade torque ×2: ~300 km/h on the straight, so it brakes earlier
    expect(vMin).toBeLessThan(95); // arcade grip ~2.4 g: the hairpin goes faster than on real tyres
  });

  test('overtakes a slower car without contact', async () => {
    const { track } = trackAndLine();
    const L = await lab([
      { spec: streetFr90s, s: track.startS - 250, u: 0, difficulty: 'beginner', personality: 'smooth', v0: 25 },
      { spec: gtMidV8, s: track.startS - 280, u: 0, difficulty: 'expert', personality: 'aggressive', v0: 25 },
    ]);
    let contacts = 0, passT = -1, t = 0;
    const modes = new Set<string>();
    for (let k = 0; k < 120 * 40 && passT < 0; k++) {
      L.pw.step(); t += 1 / 120;
      if (touching(L, L.cars[0], L.cars[1])) contacts++;
      modes.add(L.drivers[1]!.debug.mode);
      if (L.field.state[1].progress > L.field.state[0].progress + 10) passT = t;
    }
    log(`overtake after ${passT.toFixed(1)} s, contact steps ${contacts}, modes ${[...modes]}`);
    expect(passT).toBeGreaterThan(0);
    expect(contacts).toBe(0);
    expect(modes.has('pass')).toBe(true);
  });

  test('avoids a car stopped on the racing line', async () => {
    const { track, line } = trackAndLine();
    const s0 = track.startS + 200;
    const L = await lab([{ spec: streetFr90s, s: s0, u: line.pts[Math.round(s0 / 2)].u, ai: false }, { spec: gtMidV8, s: track.startS - 100, u: 0, difficulty: 'intermediate', v0: 30 }]);
    let contacts = 0, passed = false;
    for (let k = 0; k < 120 * 30 && !passed; k++) {
      L.cars[0].input.handbrake = 1;
      L.pw.step();
      if (touching(L, L.cars[0], L.cars[1])) contacts++;
      if (L.field.state[1].progress > L.field.state[0].progress + 20) passed = true;
    }
    expect(passed).toBe(true);
    expect(contacts).toBe(0);
  });

  test('six-car race: no one needs a reset, the expert beats the beginner', async () => {
    const { track } = trackAndLine();
    const P = ['aggressive', 'defensive', 'technical', 'unstable', 'smooth', 'technical'] as const;
    const D = ['expert', 'advanced', 'intermediate', 'advanced', 'expert', 'beginner'] as const;
    const L = await lab(P.map((personality, k) => ({ spec: gtMidV8, s: track.startS - 30 - k * 8, u: k % 2 ? -2.5 : 2.5, difficulty: D[k], personality })), 7);
    let resets = 0, contactSteps = 0;
    for (let k = 0; k < 120 * 200; k++) {
      L.pw.step();
      for (const d of L.drivers) if (d!.debug.mode === 'recover') resets++;
      if (k % 6 === 0) for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) if (touching(L, L.cars[a], L.cars[b])) contactSteps++;
      if (Math.max(...L.field.state.map((s) => s.lap)) >= 2) break;
    }
    const ord = L.field.order();
    log('6-car finish:', ord.map((k) => `${D[k]}/${P[k]}`).join(' > '), `| contact samples ${contactSteps}`);
    expect(resets).toBe(0);
    expect(ord.indexOf(0)).toBeLessThan(ord.indexOf(5));
    expect(ord.indexOf(4)).toBeLessThan(ord.indexOf(5));
  });

  test('deterministic, and the far-away LOD drives the same lap', async () => {
    const a = await lap({ spec: gtMidV8, difficulty: 'advanced' });
    const b = await lap({ spec: gtMidV8, difficulty: 'advanced' });
    const far = await lap({ spec: gtMidV8, difficulty: 'advanced' }, 5000);
    log(`lap ${a.time.toFixed(3)} / repeat ${b.time.toFixed(3)} / 1 substep ${far.time.toFixed(3)} s`);
    expect(b.time).toBe(a.time);
    expect(far.L.cars[0].substeps).toBe(1);
    expect(Math.abs(far.time - a.time) / a.time).toBeLessThan(0.01);
  });

  test('no hidden help: the AI never changes its car (spec, setup)', async () => {
    const { track } = trackAndLine();
    const L = await lab([{ spec: gtMidV8, s: track.startS - 20, u: 0, difficulty: 'expert' }]);
    const before = JSON.stringify([L.cars[0].spec, L.cars[0].setup]);
    for (let k = 0; k < 120 * 30; k++) L.pw.step();
    expect(JSON.stringify([L.cars[0].spec, L.cars[0].setup])).toBe(before);
  });
});

describe('drag AI', () => {
  test('harder AI is quicker over the quarter mile (reaction + ET), shifting nearer the ideal rpm', async () => {
    const sum = DIFFICULTIES.map(() => 0);
    for (const spec of VEHICLES) {
      const res = [];
      for (const diff of DIFFICULTIES) {
        const { pw, car } = await rig(spec);
        car.model = 'drag'; // the drag event's physics
        const d = new DragDriver(car, { x: 0, z: 0, dx: 0, dz: 1 }, diff, 'technical', 1);
        pw.bodies.unshift(d);
        for (let k = 0; k < 120; k++) pw.step();
        d.go();
        let t = 0;
        while (car.pos.z < 402.3 && t < 30) { pw.step(); t += 1 / 120; }
        expect(Math.abs(car.pos.x)).toBeLessThan(1); // stays in its lane
        // judged on the rpm they aimed for: a shift held back by wheelspin (road speed behind) lands wherever the tyres let it
        const err = d.log.aim.reduce((a, r, k) => a + Math.abs(r - d.points[k]), 0) / Math.max(1, d.log.aim.length);
        res.push({ diff, total: t, react: d.log.reaction, err });
      }
      log(spec.id, res.map((r) => `${r.diff} ${r.total.toFixed(2)}s (RT ${r.react.toFixed(2)}, shift ±${r.err.toFixed(0)})`).join(' | '));
      // per car only the shift accuracy is ordered: with the arcade tyres (no wheelspin) the ET gaps are
      // a few hundredths and a level's random shift spread can swap neighbours; the mean below is ordered
      for (let k = 1; k < res.length; k++) expect(res[k].err).toBeLessThanOrEqual(res[k - 1].err);
      // arcade torque ×2: an early shifter can finish the quarter one gear change sooner, so a car's
      // beginner may edge its expert by a few tenths; the mean over all cars stays ordered
      expect(res[3].total).toBeLessThan(res[0].total + 0.35);
      res.forEach((r, k) => (sum[k] += r.total));
    }
    log('mean', sum.map((t, k) => `${DIFFICULTIES[k]} ${(t / VEHICLES.length).toFixed(2)}s`).join(' | '));
    for (let k = 1; k < sum.length; k++) expect(sum[k]).toBeLessThan(sum[k - 1]);
  });
});

describe('drift AI (experimental)', () => {
  test('FR car: follows a 22 m circle sideways at about the target angle, no spin', async () => {
    const { pw, car } = await rig(streetFr90s);
    car.model = 'drift'; // the garage event's physics
    const c = circleLine(0, 0, 22, true);
    car.reset({ x: c.pts[0].x, y: streetFr90s.cgHeight + 0.05, z: c.pts[0].z }, Math.atan2(c.pts[1].x - c.pts[0].x, c.pts[1].z - c.pts[0].z));
    const d = new DriftDriver(car, c, 'expert', 20, 16);
    pw.bodies.unshift(d);
    let t = 0, n = 0, sum = 0, rErr = 0, band = 0, spin = 0;
    while (t < 40) {
      pw.step(); t += 1 / 120;
      if (t < 10) continue;
      const b = -d.dir * car.tel.betaDeg;
      n++; sum += b; rErr += Math.abs(Math.hypot(car.pos.x, car.pos.z) - 22);
      if (b > 10 && b < 35) band++;
      if (b > 80) spin++;
    }
    log(`drift: mean β ${(sum / n).toFixed(1)}° (target 20), radius error ${(rErr / n).toFixed(2)} m, sliding 10–35° ${((band / n) * 100).toFixed(0)}% of the time`);
    expect(Math.abs(sum / n - 20)).toBeLessThan(5);
    expect(rErr / n).toBeLessThan(2);
    expect(spin).toBe(0);
  });
});
