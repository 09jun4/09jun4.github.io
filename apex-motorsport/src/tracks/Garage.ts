// Parking garage drift course: an open-air multi-storey car park at night. One continuous
// 3D route — roof deck, a 2.5-turn helix ramp spiralling down to the ground, tight U-turns,
// then straight ramps climbing back up two levels to the finish. Concrete floors, railings
// along every edge (the outer ones are what you chase for proximity points).
// The route is laid out with a "turtle" (straights and arcs with a height change each)
// rather than waypoints, because the helix passes over itself.
import { left, ribbon, type Sample, type WallBox } from './TrackBuilder';
import { boundsOf, edgeWalls, makeNearest, makeTerrain, part, terrainParts, type DecorBox, type TrackData } from './Track';

const HW = 6; // 12 m lanes: room to slide
export const LEVEL = 4.5; // storey height
type Cmd = [len: number, turnDeg: number, dh: number]; // turnDeg: + = left; 0 = straight

// start on the roof (level 3) heading −X
const START = { x: 58, z: -18, h: 3 * LEVEL, yaw: -Math.PI / 2 };
const COURSE: Cmd[] = [
  [46, 0, 0], // roof straight (start line)
  [0, -90, 0], // sharp right …
  [22, 0, 0],
  [0, 90, 0], // … sharp left: a quick flick to set up
  [34, 0, 0],
  [0, 90, 0], // long left sweeper …
  [22, 0, 0], // … and a short run onto the helix (clear of its loops below)
  [0, 900, -3 * LEVEL], // helix: 2.5 turns down to the ground
  [26, 0, 0],
  [0, -180, 0], // tight U-turn on the ground floor
  [18, 0, 0],
  [44, 0, LEVEL], // ramp up to level 1
  [0, 90, 0],
  [12, 0, 0],
  [0, 90, 0], // U-turn on level 1
  [0, -55, 0], // S: transition right–left
  [0, 55, 0],
  [36, 0, LEVEL], // ramp up to level 2
  [0, -90, 0],
  [44, 0, 0], // finish straight
];
const RADIUS: Record<number, number> = { 90: 13, [-90]: 11, 900: 17, [-180]: 10, 55: 20, [-55]: 20 };

function turtle(cmds: Cmd[], step = 2): Sample[] {
  // expand to unit pieces, then sample every `step` m with linear height per piece
  const out: Sample[] = [];
  let x = START.x, z = START.z, y = START.h, yaw = START.yaw, s = 0;
  const push = (curv: number) => out.push({ s, x, y, z, dx: Math.sin(yaw), dz: Math.cos(yaw), bank: 0, curv });
  push(0);
  for (const [len0, turn, dh] of cmds) {
    const r = turn ? RADIUS[turn] : 0;
    const len = turn ? (Math.abs(turn) * Math.PI / 180) * r : len0;
    const n = Math.max(1, Math.round(len / step)), ds = len / n;
    const k = turn ? Math.sign(turn) / r : 0; // curvature (+ left)
    for (let j = 0; j < n; j++) {
      // left turn: yaw increases (heading +Z turning toward +X)
      if (k) {
        const a0 = yaw, a1 = yaw + k * ds;
        x += (Math.cos(a0) - Math.cos(a1)) / k; z += (Math.sin(a1) - Math.sin(a0)) / k;
        yaw = a1;
      } else { x += Math.sin(yaw) * ds; z += Math.cos(yaw) * ds; }
      y += dh / n; s += ds;
      push(k);
    }
  }
  return out;
}

export function buildGarage(): TrackData {
  const path = turtle(COURSE);
  const n = path.length, length = path[n - 1].s;
  const nearest = makeNearest(path);
  const elevated = (i: number) => path[i].y > 0.8;
  const nearestGround = makeNearest(path, elevated);
  const bounds = boundsOf(path, 120);
  const heightAt = makeTerrain(path, nearestGround, HW + 0.5, () => 0, 6, false);
  const floor = part('concrete');
  ribbon(path, -HW, HW, 0, floor, 0, n, false, 0.1);

  // railings: concrete parapets on both edges the whole way (1 m)
  const walls: WallBox[] = edgeWalls(path, HW + 0.35, 0, n - 1, 2, 0.5);
  const end = path[n - 1];
  walls.push({ x: end.x + end.dx * 4, y: end.y + 1, z: end.z + end.dz * 4, hx: HW + 1, hy: 1, hz: 0.6, yaw: Math.atan2(end.dx, end.dz), kind: 'tires' });
  const st = path[0];
  walls.push({ x: st.x - st.dx * 4, y: st.y + 1, z: st.z - st.dz * 4, hx: HW + 1, hy: 1, hz: 0.6, yaw: Math.atan2(st.dx, st.dz), kind: 'concrete' });

  // structure: a deck slab under every elevated stretch, columns down to the ground where
  // nothing of the route runs below, and the helix core
  const boxes: DecorBox[] = [];
  for (let i = 0; i < n - 1; i += 2) {
    const p = path[i];
    if (!elevated(i)) continue;
    const top = Math.min(p.y, path[Math.max(0, i - 1)].y, path[Math.min(n - 1, i + 1)].y) - 0.04;
    boxes.push({ x: p.x, y: top - 0.3, z: p.z, w: 2 * HW + 1.4, h: 0.6, d: 4.3, yaw: Math.atan2(p.dx, p.dz), color: 0x8a8984 });
  }
  const below = (x: number, z: number, y: number) => path.some((q) => q.y < y - 1 && (q.x - x) ** 2 + (q.z - z) ** 2 < (HW + 1.2) ** 2);
  for (let i = 0; i < n; i += 6) {
    const p = path[i];
    if (p.y < 2) continue;
    const l = left(p);
    for (const side of [-1, 1]) {
      const x = p.x + l.x * side * (HW - 0.6), z = p.z + l.z * side * (HW - 0.6);
      if (!below(x, z, p.y)) boxes.push({ x, y: (p.y - 0.6) / 2, z, w: 0.7, h: p.y - 0.6, d: 0.7, color: 0x77766f });
    }
  }
  // helix core: find the helix centre from its first sample (curvature 1/17)
  const hi = path.findIndex((p) => Math.abs(p.curv - 1 / 17) < 1e-6);
  const hp = path[hi], hl = left(hp);
  const hc = { x: hp.x + hl.x * 17, z: hp.z + hl.z * 17 };
  boxes.push({ x: hc.x, y: (hp.y + 2) / 2, z: hc.z, w: 2 * (17 - HW - 0.8), h: hp.y + 2, d: 2 * (17 - HW - 0.8), color: 0x6f6e69 });

  // lamps on the inside edge
  const lamps: { x: number; y: number; z: number }[] = [];
  for (let i = 0; i < n; i += 12) {
    const p = path[i], l = left(p), u = (p.curv >= 0 ? 1 : -1) * (HW + 0.9);
    if (Math.hypot(p.x + l.x * u - hc.x, p.z + l.z * u - hc.z) < 17) continue; // inside the helix core
    lamps.push({ x: p.x + l.x * u, y: p.y, z: p.z + l.z * u });
  }
  // the city around it
  let seed = 11;
  const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 60; k++) {
    const x = bounds.x0 + r() * (bounds.x1 - bounds.x0), z = bounds.z0 + r() * (bounds.z1 - bounds.z0);
    const w = 16 + r() * 18, d = 16 + r() * 18, h = 14 + r() * r() * 60;
    if (path.some((q) => Math.hypot(q.x - x, q.z - z) < HW + 14 + Math.max(w, d) / 2) || Math.hypot(hc.x - x, hc.z - z) < 40) continue;
    boxes.push({ x, y: h / 2 - 0.1, z, w, h, d, color: [0x5d6470, 0x6f6458, 0x4c5563, 0x7a7f86][k % 4], windows: true });
  }
  const startS = 20, finishS = length - 12;
  return {
    id: 'garage', name: 'Spiral Deck Car Park', kind: 'garage', closed: false, halfWidth: HW, kerb: 0,
    path, length, walls, cones: [], boards: [],
    parts: [floor, ...terrainParts(bounds, heightAt, () => 'concrete')],
    spawn: { x: path[4].x, z: path[4].z, yaw: Math.atan2(path[4].dx, path[4].dz) }, startS, finishS, bounds, heightAt, nearest,
    decor: { theme: 'garage', night: true, lamps, boxes, lines: [{ s: startS, kind: 'start' }, { s: finishS, kind: 'finish' }] },
  };
}
