// Shared track data + helpers used by every venue (test facility, GT circuits,
// drag strip, city sprint, parking garage). A track is plain data: the physics
// builds trimeshes/boxes from it and the renderer draws the same meshes.
import { left, ribbon, type MeshPart, type Sample, type WallBox } from './TrackBuilder';

export type TrackKind = 'test' | 'circuit' | 'drag' | 'street' | 'garage';
export type Theme = 'facility' | 'forest' | 'desert' | 'coast' | 'alpine' | 'city' | 'garage' | 'strip';

export interface DecorBox { x: number; y: number; z: number; w: number; h: number; d: number; yaw?: number; color: number; windows?: boolean; emissive?: number; sign?: 'P'; hazard?: boolean }
export interface TrackDecor {
  theme: Theme;
  night?: boolean;
  trees?: number; // how many to scatter away from the road
  boxes?: DecorBox[]; // buildings, pit garages, grandstands, overpass decks…
  lamps?: { x: number; y: number; z: number }[];
  posts?: boolean; // white marker posts every 50 m
  lines?: { s: number; kind: 'start' | 'finish' | 'grid'; u?: number }[]; // painted across the road (u: lateral offset)
  pad?: { x0: number; x1: number; z0: number; z1: number }; // test facility dynamic pad
  tree?: { x: number; z: number; yaw: number }; // drag christmas tree
}

export interface TrackData {
  id: string;
  name: string;
  kind: TrackKind;
  closed: boolean; // loop (laps) or point-to-point
  path: Sample[];
  length: number;
  halfWidth: number;
  kerb: number;
  parts: MeshPart[];
  walls: WallBox[];
  cones: { x: number; z: number }[];
  boards: { x: number; z: number; yaw: number; label: string }[];
  spawn: { x: number; z: number; yaw: number };
  startS: number;
  finishS: number; // = startS on a loop
  bounds: { x0: number; x1: number; z0: number; z1: number };
  heightAt: (x: number, z: number) => number; // terrain (visual + physics)
  /** nearest centre-line sample; give y where the course crosses over itself */
  nearest: (x: number, z: number, y?: number) => { i: number; d: number };
  openS?: [number, number][]; // stretches with no walls at the lane edges (open decks)
  decor: TrackDecor;
}

export const part = (surface: string): MeshPart => ({ surface, positions: [], uvs: [], indices: [] });

/** Nearest sample through a spatial hash. With y, samples on another level (bridges, ramps) lose. */
export function makeNearest(path: Sample[], skip?: (i: number) => boolean) {
  const CELL = 40, n = path.length;
  const grid = new Map<string, number[]>();
  for (let i = 0; i < n; i++) {
    if (skip?.(i)) continue;
    const key = Math.floor(path[i].x / CELL) + ',' + Math.floor(path[i].z / CELL);
    let arr = grid.get(key);
    if (!arr) grid.set(key, (arr = []));
    arr.push(i);
  }
  return (x: number, z: number, y?: number) => {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    let best = -1, bd = Infinity, bh = Infinity;
    const test = (i: number) => {
      const h = (path[i].x - x) ** 2 + (path[i].z - z) ** 2;
      const d = y === undefined ? h : h + 9 * (path[i].y - y) ** 2;
      if (d < bd) { bd = d; best = i; bh = h; }
    };
    for (let r = 1; r <= 8 && (best < 0 || r <= 2); r++) {
      for (let gx = cx - r; gx <= cx + r; gx++) for (let gz = cz - r; gz <= cz + r; gz++) {
        const arr = grid.get(gx + ',' + gz);
        if (arr) for (const i of arr) test(i);
      }
    }
    if (best < 0) for (let i = 0; i < n; i += 4) if (!skip?.(i)) test(i); // far away: brute force
    return { i: best, d: Math.sqrt(bh) };
  };
}

/** Terrain that follows the road near it (just under it) and relaxes to `far(x, z)` further out.
 *  In dips it sinks by the local sag (how far a straight 16 m chord rises above the road), so the
 *  8 m terrain grid can't poke through the asphalt where the road curves upward. */
export function makeTerrain(path: Sample[], nearestGround: (x: number, z: number) => { i: number; d: number }, edge: number, far: (x: number, z: number, d: number) => number, blend = 90, closed = true) {
  const n = path.length;
  const at = (j: number) => path[closed ? ((j % n) + n) % n : Math.max(0, Math.min(n - 1, j))].y;
  const sag = new Float32Array(n).map((_, j) => Math.max(0, (at(j - 4) + at(j + 4)) / 2 - at(j)));
  return (x: number, z: number) => {
    const { i, d } = nearestGround(x, z);
    const p = path[i];
    const l = left(p);
    const u = (x - p.x) * l.x + (z - p.z) * l.z;
    const uc = Math.max(-edge, Math.min(edge, u));
    let dip = 0;
    for (let k = -6; k <= 6; k++) dip = Math.max(dip, sag[closed ? (i + k + n) % n : Math.max(0, Math.min(n - 1, i + k))]);
    // road height here: interpolated toward the neighbouring sample (on a steep grade the nearest
    // sample alone is off by more than the clearance)
    const a = (x - p.x) * p.dx + (z - p.z) * p.dz;
    const j = closed ? (i + (a >= 0 ? 1 : -1) + n) % n : Math.max(0, Math.min(n - 1, i + (a >= 0 ? 1 : -1)));
    const q = path[j], seg = Math.hypot(q.x - p.x, q.z - p.z) || 1;
    const y = p.y + (q.y - p.y) * Math.min(1, Math.abs(a) / seg);
    // just under the road: a deeper step at the edge would kick the car; banked/sloped road needs more room
    const roadY = y + uc * Math.tan(p.bank) - 0.06 - 2 * Math.abs(Math.tan(p.bank)) - 1.2 * dip;
    const t = Math.min(1, Math.max(0, (d - edge - 4) / blend));
    const sm = t * t * (3 - 2 * t);
    return roadY + (far(x, z, d) - roadY) * sm;
  };
}

/** Grass/gravel grid mesh over the bounds from a height function. */
export function terrainParts(bounds: TrackData['bounds'], heightAt: (x: number, z: number) => number, surfaceAt: (x: number, z: number) => string = () => 'grass', STEP = 8) {
  const parts = new Map<string, MeshPart>();
  const gx = Math.ceil((bounds.x1 - bounds.x0) / STEP), gz = Math.ceil((bounds.z1 - bounds.z0) / STEP);
  const heights = new Float32Array((gx + 1) * (gz + 1));
  for (let j = 0; j <= gz; j++) for (let i = 0; i <= gx; i++) heights[j * (gx + 1) + i] = heightAt(bounds.x0 + i * STEP, bounds.z0 + j * STEP);
  const vid = new Map<string, number>();
  const vert = (name: string, p: MeshPart, i: number, j: number) => {
    const key = name + j * (gx + 1) + i;
    let v = vid.get(key);
    if (v === undefined) {
      v = p.positions.length / 3;
      const x = bounds.x0 + i * STEP, z = bounds.z0 + j * STEP;
      p.positions.push(x, heights[j * (gx + 1) + i] - (name === 'grass' ? 0 : 0.02), z);
      p.uvs.push(x / 16, z / 16);
      vid.set(key, v);
    }
    return v;
  };
  for (let j = 0; j < gz; j++) for (let i = 0; i < gx; i++) {
    const name = surfaceAt(bounds.x0 + (i + 0.5) * STEP, bounds.z0 + (j + 0.5) * STEP);
    let p = parts.get(name);
    if (!p) parts.set(name, (p = part(name)));
    const a = vert(name, p, i, j), b = vert(name, p, i + 1, j), c = vert(name, p, i, j + 1), d = vert(name, p, i + 1, j + 1);
    p.indices.push(a, c, b, b, c, d);
  }
  return [...parts.values()];
}

/** Road ribbon (wet ranges split into their own surface) + kerbs on the corners. */
export function roadParts(path: Sample[], halfWidth: number, kerbW: number, closed: boolean, wet: [number, number][] = [], surface = 'asphalt') {
  const n = path.length, ds = path[1].s - path[0].s;
  const road = part(surface), wetP = part('wet'), kerb = part('kerb');
  const isWet = (i: number) => wet.some(([a, b]) => path[i].s >= a && path[i].s <= b);
  let k = 0;
  while (k < n - (closed ? 0 : 1)) {
    const w = isWet(k);
    let e = k;
    while (e < n && isWet(e) === w) e++;
    if (closed && e >= n) ribbon([...path.slice(k), path[0]], -halfWidth, halfWidth, 0, w ? wetP : road, 0, n - k + 1, false);
    else ribbon(path, -halfWidth, halfWidth, 0, w ? wetP : road, k, Math.min(n, e + 1), false);
    k = e;
  }
  if (kerbW > 0) {
    k = 0;
    while (k < n) {
      if (Math.abs(path[k].curv) > 1 / 400) {
        let e = k;
        while (e < n && Math.abs(path[e].curv) > 1 / 400) e++;
        const a = Math.max(0, k - 4), b = Math.min(n, e + 4);
        ribbon(path, halfWidth, halfWidth + kerbW, 0.025, kerb, a, b, false, 0.5);
        ribbon(path, -halfWidth - kerbW, -halfWidth, 0.025, kerb, a, b, false, 0.5);
        k = e;
      } else k++;
    }
  }
  void ds;
  return [road, wetP, kerb].filter((p) => p.indices.length);
}

/** Concrete walls along both road edges (street circuits, garages): boxes every few metres. */
export function edgeWalls(path: Sample[], offset: number, from = 0, to = path.length, step = 4, h = 0.6, kind: WallBox['kind'] = 'concrete', sides: (-1 | 1)[] = [-1, 1]) {
  const walls: WallBox[] = [];
  for (let i = from; i < to; i += step) {
    const p = path[i], q = path[Math.min(path.length - 1, i + step)];
    const l = left(p);
    for (const side of sides) {
      const u = side * offset;
      const x0 = p.x + l.x * u, z0 = p.z + l.z * u;
      const lq = left(q);
      const x1 = q.x + lq.x * u, z1 = q.z + lq.z * u;
      const len = Math.hypot(x1 - x0, z1 - z0);
      if (len < 0.1) continue;
      const y0 = p.y + u * Math.tan(p.bank), y1 = q.y + u * Math.tan(q.bank);
      walls.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 + h, z: (z0 + z1) / 2, hx: 0.3, hy: h, hz: len / 2 + 0.25, yaw: Math.atan2(x1 - x0, z1 - z0), kind,
        ends: [{ x: x0, z: z0, y: y0, nx: l.x, nz: l.z, s: p.s }, { x: x1, z: z1, y: y1, nx: lq.x, nz: lq.z, s: q.s }] });
    }
  }
  return walls;
}

/** Bounds of the path with a margin. */
export function boundsOf(path: Sample[], margin: number) {
  const xs = path.map((p) => p.x), zs = path.map((p) => p.z);
  return { x0: Math.min(...xs) - margin, x1: Math.max(...xs) + margin, z0: Math.min(...zs) - margin, z1: Math.max(...zs) + margin };
}

/** Grid slots behind the start line (slot 0 = pole), two staggered columns. */
export function gridSlot(t: TrackData, k: number) {
  const n = t.path.length, ds = t.length / (t.closed ? n : n - 1);
  const i0 = Math.round(t.startS / ds);
  const i = t.closed ? (((i0 - Math.round((10 + k * 8) / ds)) % n) + n) % n : Math.max(0, i0 - Math.round((10 + k * 8) / ds));
  const p = t.path[i], u = (k % 2 ? -1 : 1) * Math.min(3, t.halfWidth * 0.45);
  return { x: p.x + p.dz * u, z: p.z - p.dx * u, yaw: Math.atan2(p.dx, p.dz), i };
}
