import { expect, test } from 'vitest';
import { buildTestTrack, WAYPOINTS } from '../src/tracks/TestTrack';

test('test track builds, closes and is continuous', () => {
  const t = buildTestTrack();
  const p = t.path;
  for (let i = 1; i < p.length; i++) {
    expect(Math.hypot(p[i].x - p[i - 1].x, p[i].z - p[i - 1].z)).toBeLessThan(2.2);
    expect(Math.abs(p[i].y - p[i - 1].y)).toBeLessThan(0.4); // ≤ ~20% grade
  }
  const a = p[0], b = p[p.length - 1];
  expect(Math.hypot(a.x - b.x, a.z - b.z)).toBeLessThan(2.2);
  expect(t.length).toBeGreaterThan(2500);
  // terrain stays under the road
  for (let i = 0; i < p.length; i += 7) expect(t.heightAt(p[i].x, p[i].z)).toBeLessThan(p[i].y);
  const info = WAYPOINTS.map((w) => { const n = t.nearest(w.x, w.z); return `${w.x},${w.z} s=${p[n.i].s.toFixed(0)} d=${n.d.toFixed(1)}`; });
  console.log('LEN', t.length.toFixed(0), info.join(' | '), 'startS', t.startS.toFixed(0), 'tris', t.parts.map((q) => q.surface + ':' + q.indices.length / 3).join(' '));
});

test('nothing pokes above the road surface (terrain under banked/sloped road, edge steps small)', async () => {
  const { initRapier } = await import('../src/physics/PhysicsWorld');
  const { buildTrackWorld } = await import('../src/tracks/TrackPhysics');
  const { left } = await import('../src/tracks/TrackBuilder');
  const { ROAD_HALF } = await import('../src/tracks/TestTrack');
  const t = buildTestTrack();
  const { pw } = buildTrackWorld(await initRapier(), t, 120, false);
  let above = 0, below = 0;
  for (const p of t.path) {
    const l = left(p);
    for (let u = -ROAD_HALF + 0.2; u <= ROAD_HALF - 0.2; u += 0.5) {
      const g = pw.groundAt(p.x + l.x * u, p.z + l.z * u)!;
      const d = 500 - g.dist - (p.y + u * Math.tan(p.bank));
      above = Math.max(above, d);
      below = Math.min(below, d);
    }
  }
  expect(above).toBeLessThan(0.02);
  expect(below).toBeGreaterThan(-0.08); // gaps in the ribbon fall onto terrain just below it
});
