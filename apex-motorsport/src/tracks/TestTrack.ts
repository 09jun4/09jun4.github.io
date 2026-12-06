// APEX Proving Ground — the Phase 2 test facility (not a race track).
//  • Handling circuit (~2.9 km): 1 km straight with 300/200/100 m boards into a
//    hairpin with a gravel trap, a fast sweeper, an S chicane, an uphill blind
//    crest, a downhill braking zone, a tight 90°, a banked turn and a wet sector.
//  • Dynamic pad (320 × 230 m flat asphalt) beside the straight: 40 m skidpad
//    circle, an 18 m slalom of loose cones, a brake box.
import { buildPath, left, ribbon, type MeshPart, type Sample, type WallBox, type Waypoint } from './TrackBuilder';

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

export interface TrackData {
  name: string;
  path: Sample[];
  length: number;
  parts: MeshPart[];
  walls: WallBox[];
  cones: { x: number; z: number }[];
  boards: { x: number; z: number; yaw: number; label: string }[];
  spawn: { x: number; z: number; yaw: number };
  startS: number;
  bounds: { x0: number; x1: number; z0: number; z1: number };
  heightAt: (x: number, z: number) => number; // terrain (visual + physics)
  nearest: (x: number, z: number) => { i: number; d: number };
}

export function buildTestTrack(): TrackData {
  const path = buildPath(WAYPOINTS, 2);
  const n = path.length;
  const length = path[n - 1].s + (path[1].s - path[0].s);
  const part = (surface: string): MeshPart => ({ surface, positions: [], uvs: [], indices: [] });
  const road = part('asphalt'), wet = part('wet'), kerb = part('kerb');

  // Road (wet sector split out), kerbs in corners only.
  const iw0 = Math.round(WET[0] / 2), iw1 = Math.round(WET[1] / 2);
  ribbon(path, -ROAD_HALF, ROAD_HALF, 0, road, 0, iw0 + 1, false);
  ribbon(path, -ROAD_HALF, ROAD_HALF, 0, wet, iw0, iw1 + 1, false);
  ribbon(path, -ROAD_HALF, ROAD_HALF, 0, road, iw1, n, false);
  // close the loop
  ribbon([path[n - 1], path[0]], -ROAD_HALF, ROAD_HALF, 0, road, 0, 2, false);
  let k = 0;
  while (k < n) {
    if (Math.abs(path[k].curv) > 1 / 400) {
      let e = k;
      while (e < n && Math.abs(path[e].curv) > 1 / 400) e++;
      const a = Math.max(0, k - 4), b = Math.min(n, e + 4);
      ribbon(path, ROAD_HALF, ROAD_HALF + KERB, 0.025, kerb, a, b, false, 0.5);
      ribbon(path, -ROAD_HALF - KERB, -ROAD_HALF, 0.025, kerb, a, b, false, 0.5);
      k = e;
    } else k++;
  }

  // Spatial hash of samples for nearest-point queries.
  const CELL = 40;
  const grid = new Map<string, number[]>();
  for (let i = 0; i < n; i++) {
    const key = Math.floor(path[i].x / CELL) + ',' + Math.floor(path[i].z / CELL);
    let arr = grid.get(key);
    if (!arr) grid.set(key, (arr = []));
    arr.push(i);
  }
  const nearest = (x: number, z: number) => {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    let best = -1, bd = Infinity;
    for (let r = 1; r <= 8 && (best < 0 || r <= 2); r++) {
      for (let gx = cx - r; gx <= cx + r; gx++) for (let gz = cz - r; gz <= cz + r; gz++) {
        const arr = grid.get(gx + ',' + gz);
        if (!arr) continue;
        for (const i of arr) {
          const d = (path[i].x - x) ** 2 + (path[i].z - z) ** 2;
          if (d < bd) { bd = d; best = i; }
        }
      }
    }
    if (best < 0) { // far away: brute force
      for (let i = 0; i < n; i += 4) {
        const d = (path[i].x - x) ** 2 + (path[i].z - z) ** 2;
        if (d < bd) { bd = d; best = i; }
      }
    }
    return { i: best, d: Math.sqrt(bd) };
  };

  // Terrain: follows the road near it (slightly below), relaxes to rolling ground.
  const xs = path.map((p) => p.x), zs = path.map((p) => p.z);
  const bounds = { x0: Math.min(...xs, PAD.x0) - 260, x1: Math.max(...xs) + 260, z0: Math.min(...zs, PAD.z0) - 260, z1: Math.max(...zs) + 260 };
  const hills = (x: number, z: number) => 6 * Math.sin(x * 0.006) * Math.cos(z * 0.005) + 3 * Math.sin(x * 0.013 + z * 0.011);
  const heightAt = (x: number, z: number) => {
    const { i, d } = nearest(x, z);
    const p = path[i];
    const l = left(p);
    const u = (x - p.x) * l.x + (z - p.z) * l.z;
    const uc = Math.max(-ROAD_HALF - KERB, Math.min(ROAD_HALF + KERB, u));
    const roadY = p.y + uc * Math.tan(p.bank) - 0.06 - 2 * Math.abs(Math.tan(p.bank)); // just under the road: a deeper step at the edge would kick the car
    const inPad = x > PAD.x0 - 20 && x < PAD.x1 + 20 && z > PAD.z0 - 20 && z < PAD.z1 + 20;
    const far = inPad ? -0.1 : hills(x, z) * Math.min(1, Math.max(0, (d - 60) / 200));
    const t = Math.min(1, Math.max(0, (d - ROAD_HALF - KERB - 4) / 90));
    const sm = t * t * (3 - 2 * t);
    return roadY + (far - roadY) * sm;
  };
  const grass = part('grass'), gravel = part('gravel');
  const STEP = 8;
  const gx = Math.ceil((bounds.x1 - bounds.x0) / STEP), gz = Math.ceil((bounds.z1 - bounds.z0) / STEP);
  // gravel trap: outside of the T1 hairpin
  const inGravel = (x: number, z: number) => x > 1012 && x < 1075 && z > -40 && z < 80 && Math.hypot(x - 1000, z - 20) > 26;
  const heights = new Float32Array((gx + 1) * (gz + 1));
  for (let j = 0; j <= gz; j++) for (let i = 0; i <= gx; i++) heights[j * (gx + 1) + i] = heightAt(bounds.x0 + i * STEP, bounds.z0 + j * STEP);
  const vid = new Map<number, number>();
  const vert = (p: MeshPart, i: number, j: number) => {
    const key = (p === gravel ? 1e7 : 0) + j * (gx + 1) + i;
    let v = vid.get(key);
    if (v === undefined) {
      v = p.positions.length / 3;
      const x = bounds.x0 + i * STEP, z = bounds.z0 + j * STEP;
      p.positions.push(x, heights[j * (gx + 1) + i] - (p === gravel ? 0.02 : 0), z);
      p.uvs.push(x / 16, z / 16);
      vid.set(key, v);
    }
    return v;
  };
  for (let j = 0; j < gz; j++) for (let i = 0; i < gx; i++) {
    const cx = bounds.x0 + (i + 0.5) * STEP, cz = bounds.z0 + (j + 0.5) * STEP;
    const p = inGravel(cx, cz) ? gravel : grass;
    const a = vert(p, i, j), b = vert(p, i + 1, j), c = vert(p, i, j + 1), d = vert(p, i + 1, j + 1);
    p.indices.push(a, c, b, b, c, d);
  }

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

  return {
    name: 'APEX Proving Ground', path, length, parts: [road, wet, kerb, grass, gravel, pad], walls, cones, boards,
    spawn: { x: 120, z: -2, yaw: Math.PI / 2 }, startS: path[nearest(200, 0).i].s, bounds, heightAt, nearest,
  };
}
