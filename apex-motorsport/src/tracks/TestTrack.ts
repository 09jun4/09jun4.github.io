// APEX Proving Ground — the Phase 2 test facility (not a race track).
//  • Handling circuit (~2.9 km): 1 km straight with 300/200/100 m boards into a
//    hairpin with a gravel trap, a fast sweeper, an S chicane, an uphill blind
//    crest, a downhill braking zone, a tight 90°, a banked turn and a wet sector.
//  • Dynamic pad (320 × 230 m flat asphalt) beside the straight: 40 m skidpad
//    circle, an 18 m slalom of loose cones, a brake box.
import { buildPath, type WallBox, type Waypoint } from './TrackBuilder';
import { makeNearest, makeTerrain, part, roadParts, terrainParts, type TrackData } from './Track';

export const WAYPOINTS: Waypoint[] = [
  { x: 1000, z: 0, r: 18, h: 0 }, // T1 hairpin (a)
  { x: 1000, z: 40, r: 18, h: 0 }, // T1 hairpin (b)
  { x: 760, z: 40, r: 150, h: 1 }, // T2 fast sweeper
  { x: 690, z: 330, r: 45, h: 3 }, // T3 chicane left
  { x: 600, z: 380, r: 45, h: 5 }, // T4 chicane right
  { x: 420, z: 380, r: 80, h: 16 }, // T5 blind crest
  { x: 300, z: 500, r: 32, h: 8 }, // T6 downhill braking
  { x: 80, z: 480, r: 26, h: 3 }, // T7 tight 90
  { x: -60, z: 300, r: 95, h: 1, bank: 8 }, // T8 banked
  { x: -150, z: 130, r: 45, h: 0 }, // T9
  { x: -160, z: 0, r: 40, h: 0 }, // T10 onto the straight
];

export const ROAD_HALF = 6;
export const KERB = 1.1;
export const PAD = { x0: 150, x1: 470, z0: -290, z1: -60 };
export const WET = [1450, 1640]; // s-range of the wet sector (T8 → T9)

export type { TrackData } from './Track';

export function buildTestTrack(): TrackData {
  const path = buildPath(WAYPOINTS, 2);
  const n = path.length;
  const length = path[n - 1].s + (path[1].s - path[0].s);
  const nearest = makeNearest(path);
  const xs = path.map((p) => p.x), zs = path.map((p) => p.z);
  const bounds = { x0: Math.min(...xs, PAD.x0) - 260, x1: Math.max(...xs) + 260, z0: Math.min(...zs, PAD.z0) - 260, z1: Math.max(...zs) + 260 };
  const hills = (x: number, z: number) => 6 * Math.sin(x * 0.006) * Math.cos(z * 0.005) + 3 * Math.sin(x * 0.013 + z * 0.011);
  const heightAt = makeTerrain(path, nearest, ROAD_HALF + KERB, (x, z, d) => {
    const inPad = x > PAD.x0 - 20 && x < PAD.x1 + 20 && z > PAD.z0 - 20 && z < PAD.z1 + 20;
    return inPad ? -0.1 : hills(x, z) * Math.min(1, Math.max(0, (d - 60) / 200));
  });
  // gravel trap: outside of the T1 hairpin
  const inGravel = (x: number, z: number) => x > 1012 && x < 1075 && z > -40 && z < 80 && Math.hypot(x - 1000, z - 20) > 26;

  // Dynamic pad: flat concrete-grade asphalt slab.
  const pad = part('pad');
  pad.positions.push(PAD.x0, 0.02, PAD.z0, PAD.x1, 0.02, PAD.z0, PAD.x0, 0.02, PAD.z1, PAD.x1, 0.02, PAD.z1);
  pad.uvs.push(0, 0, 1, 0, 0, 1, 1, 1);
  pad.indices.push(0, 2, 1, 1, 2, 3);

  // Walls: facility perimeter, tire wall behind the gravel trap, pit wall.
  const walls: WallBox[] = [];
  const B = bounds, m = 40;
  const W = (x: number, z: number, hx: number, hz: number, yaw = 0, kind: WallBox['kind'] = 'concrete') =>
    walls.push({ x, y: heightAt(x, z) + 0.6, z, hx, hy: 0.6, hz, yaw, kind });
  W((B.x0 + B.x1) / 2, B.z0 + m, (B.x1 - B.x0) / 2 - m, 0.4);
  W((B.x0 + B.x1) / 2, B.z1 - m, (B.x1 - B.x0) / 2 - m, 0.4);
  W(B.x0 + m, (B.z0 + B.z1) / 2, 0.4, (B.z1 - B.z0) / 2 - m);
  W(B.x1 - m, (B.z0 + B.z1) / 2, 0.4, (B.z1 - B.z0) / 2 - m);
  for (let a = -100; a <= 100; a += 10) {
    const r = 62, ang = (a * Math.PI) / 180;
    W(1000 + Math.cos(ang) * r * 1.0 + 15, 20 + Math.sin(ang) * r, 0.6, 3.2, -ang, 'tires');
  }
  W(300, 20, 300, 0.35); // pit wall (right of the straight)

  const cones: { x: number; z: number }[] = [];
  for (let i = 0; i < 10; i++) cones.push({ x: 210 + i * 18, z: -95 });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cones.push({ x: 380 + Math.cos(a) * 40, z: -200 + Math.sin(a) * 40 });
  }
  for (const [x, z] of [[190, -250], [190, -262], [215, -250], [215, -262]]) cones.push({ x, z });

  // Braking boards before T1 (on the right of the straight: +Z side).
  const t1Start = 1000 - 18; // hairpin entry
  const boards = [300, 200, 100].map((d) => ({ x: t1Start - d, z: 11, yaw: -Math.PI / 2, label: String(d) }));
  const startS = path[nearest(200, 0).i].s;

  return {
    id: 'proving', name: 'APEX Proving Ground', kind: 'test', closed: true, halfWidth: ROAD_HALF, kerb: KERB,
    path, length, walls, cones, boards,
    parts: [...roadParts(path, ROAD_HALF, KERB, true, [WET as [number, number]]), ...terrainParts(bounds, heightAt, (x, z) => (inGravel(x, z) ? 'gravel' : 'grass')), pad],
    spawn: { x: 120, z: -2, yaw: Math.PI / 2 }, startS, finishS: startS, bounds, heightAt, nearest,
    decor: {
      theme: 'facility', trees: 900, posts: true, pad: PAD, lines: [{ s: startS, kind: 'start' }],
      boxes: [
        { x: 300, y: 4, z: 28, w: 260, h: 8, d: 9, color: 0xe9e9e4 },
        { x: 300, y: 6, z: 23.4, w: 258, h: 2.2, d: 0.2, color: 0x1b2633 },
        { x: 300, y: 8.2, z: 27, w: 264, h: 0.4, d: 12, color: 0x5b2d8c },
      ],
    },
  };
}
