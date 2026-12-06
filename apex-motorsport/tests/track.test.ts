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

test('every venue: nothing pokes above the road surface, wheels find the road (not grass) across its width', async () => {
  const { initRapier } = await import('../src/physics/PhysicsWorld');
  const { buildTrackWorld } = await import('../src/tracks/TrackPhysics');
  const { left } = await import('../src/tracks/TrackBuilder');
  const { TRACK_BUILDERS, getTrack } = await import('../src/tracks/index');
  const R = await initRapier();
  for (const id of Object.keys(TRACK_BUILDERS)) {
    const t = getTrack(id);
    const { pw } = buildTrackWorld(R, t, 120, false);
    let above = 0, below = 0, offRoad = 0;
    for (let i = 0; i < t.path.length - (t.closed ? 0 : 1); i++) {
      const p = t.path[i], q = t.path[(i + 1) % t.path.length], l = left(p);
      const my = (p.y + q.y) / 2, mx = (p.x + q.x) / 2 - p.x, mz = (p.z + q.z) / 2 - p.z;
      for (let u = -t.halfWidth + 0.2; u <= t.halfWidth - 0.2; u += 0.5) {
        // probe between cross-sections (a ray exactly on a shared triangle edge can slip through to the terrain)
        const from = p.y + 2.5; // stacked levels (garage, overpass): cast from just above this one
        const g = pw.groundAt(p.x + mx + l.x * u, p.z + mz + l.z * u, from)!;
        const d = from - g.dist - (my + u * (Math.tan(p.bank) + Math.tan(q.bank)) / 2);
        above = Math.max(above, d);
        below = Math.min(below, d);
        if (['grass', 'gravel', 'sand'].includes(g.surface.name)) offRoad++;
      }
    }
    expect(above, id).toBeLessThan(0.035); // kerbs (raised 2.5 cm) start at the edge
    expect(below, id).toBeGreaterThan(-0.08); // gaps in the ribbon fall onto terrain just below it
    expect(offRoad, id).toBe(0);
    pw.world.free();
  }
}, 120000);
