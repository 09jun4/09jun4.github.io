// Parking garage drift course: an open-air multi-storey car park at night (look after the
// site owner's reference board). A rectangular four-level structure — the roof is one open
// deck with parking bays and a stair tower with the P sign — and a circular 2.5-turn helix
// ramp on its east side with red/white chevron walls.
// One continuous 3D route: roof deck → helix down to the ground → back west under the
// decks (an S-bend in the long straight) → U-turn → ramps climbing to level 1 and level 2.
// The route is laid out with a "turtle" (straights and arcs with a height change each)
// because the helix passes over itself.
import { left, ribbon, type Sample, type WallBox } from './TrackBuilder';
import { boundsOf, edgeWalls, makeNearest, makeTerrain, part, terrainParts, type DecorBox, type TrackData } from './Track';

const HW = 6; // 12 m lanes: room to slide
export const LEVEL = 4.5; // storey height
const ROOF = 3 * LEVEL;
const FOOT = { x0: -52, x1: 44, z0: -25, z1: 25 }; // the building
type Cmd = [len: number, turnDeg: number, dh: number, r?: number]; // turnDeg: + = left; 0 = straight

const START = { x: 20, z: 12, h: ROOF, yaw: -Math.PI / 2 }; // on the roof, heading −X
const COURSE: Cmd[] = [
  [50, 0, 0], // roof deck (start line)
  [0, -180, 0, 14.5], // U-turn round the west end of the roof
  [97, 0, 0], // the length of the roof and the bridge to the helix
  [0, -900, -ROOF, 17], // helix: 2.5 turns down to the ground
  [20, 0, 0], // ground floor, back west under the decks …
  [0, -30, 0, 25], // … S-bend: feint and transition
  [0, 60, 0, 25],
  [0, -30, 0, 25],
  [27, 0, 0],
  [0, -180, 0, 14.5], // west U-turn
  [3, 0, 0],
  [46, 0, LEVEL], // ramp up to level 1
  [0, -180, 0, 14.5], // east U-turn on level 1
  [52, 0, LEVEL], // ramp up to level 2
  [0, -180, 0, 14.5], // west U-turn on level 2
  [40, 0, 0], // finish straight
];

function turtle(cmds: Cmd[], step = 2): Sample[] {
  const out: Sample[] = [];
  let x = START.x, z = START.z, y = START.h, yaw = START.yaw, s = 0;
  const push = (curv: number) => out.push({ s, x, y, z, dx: Math.sin(yaw), dz: Math.cos(yaw), bank: 0, curv });
  push(0);
  for (const [len0, turn, dh, r = 0] of cmds) {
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
  const bounds = boundsOf(path, 140);
  const heightAt = makeTerrain(path, nearestGround, HW + 0.5, () => 0, 6, false);

  // the roof deck is one slab you can drive anywhere on; the route's own floor starts where it leaves it
  const iRoof = path.findIndex((p) => p.x >= FOOT.x1);
  const roofX1 = path[iRoof].x;
  const slab = part('concrete');
  slab.positions.push(FOOT.x0, ROOF, FOOT.z0, roofX1, ROOF, FOOT.z0, FOOT.x0, ROOF, FOOT.z1, roofX1, ROOF, FOOT.z1);
  slab.uvs.push(FOOT.x0 / 12, FOOT.z0 / 12, roofX1 / 12, FOOT.z0 / 12, FOOT.x0 / 12, FOOT.z1 / 12, roofX1 / 12, FOOT.z1 / 12);
  slab.indices.push(0, 2, 1, 1, 2, 3);
  const floor = part('concrete');
  ribbon(path, -HW, HW, 0, floor, iRoof, n, false, 0.1);

  // walls: parapets round the roof (gap where the bridge leaves), parapets along the route, and
  // chevron panels on the outside of the helix and the U-turns; chain-link above the open edges
  const walls: WallBox[] = [];
  const parapet = (x0: number, z0: number, x1: number, z1: number) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    walls.push({ x: (x0 + x1) / 2, y: ROOF + 0.55, z: (z0 + z1) / 2, hx: 0.3, hy: 0.55, hz: len / 2, yaw: Math.atan2(x1 - x0, z1 - z0), kind: 'concrete', fence: 1.6 });
  };
  const gap0 = path[iRoof].z - HW - 0.4, gap1 = path[iRoof].z + HW + 0.4;
  parapet(FOOT.x0, FOOT.z0, roofX1, FOOT.z0);
  parapet(FOOT.x0, FOOT.z1, roofX1, FOOT.z1);
  parapet(FOOT.x0, FOOT.z0, FOOT.x0, FOOT.z1);
  parapet(roofX1, FOOT.z0, roofX1, gap0);
  parapet(roofX1, gap1, roofX1, FOOT.z1);
  for (const w of edgeWalls(path, HW + 0.35, iRoof, n - 1, 2, 0.5)) {
    const { i } = nearest(w.x, w.z, w.y);
    const p = path[i], u = (w.x - p.x) * p.dz - (w.z - p.z) * p.dx; // + = left of the route
    const outside = p.curv !== 0 && Math.abs(p.curv) > 1 / 20 && Math.sign(u) === -Math.sign(p.curv);
    if (outside) w.kind = 'chevron';
    if (p.y > 1 && (outside || p.x > FOOT.x1)) w.fence = 1.1; // open edges: outside the building and the helix
    walls.push(w);
  }
  const end = path[n - 1];
  walls.push({ x: end.x + end.dx * 4, y: end.y + 1, z: end.z + end.dz * 4, hx: HW + 1, hy: 1, hz: 0.6, yaw: Math.atan2(end.dx, end.dz), kind: 'chevron' });
  // stair tower with the P sign on the roof's north-west corner (solid)
  const tower = { x: -49, z: 22, s: 3 };
  walls.push({ x: tower.x, y: ROOF + 3.5, z: tower.z, hx: tower.s, hy: 3.5, hz: tower.s, yaw: 0, kind: 'concrete' });

  const boxes: DecorBox[] = [];
  const CONC = 0x8c8b86, DARK = 0x6f6e69;
  // roof slab underside + the tower's shaft down the corner and its sign box
  boxes.push({ x: (FOOT.x0 + roofX1) / 2, y: ROOF - 0.32, z: 0, w: roofX1 - FOOT.x0, h: 0.6, d: FOOT.z1 - FOOT.z0, color: CONC });
  boxes.push({ x: tower.x, y: ROOF / 2, z: tower.z, w: 2 * tower.s, h: ROOF, d: 2 * tower.s, color: DARK });
  boxes.push({ x: tower.x, y: ROOF + 5.8, z: tower.z, w: 2 * tower.s + 0.2, h: 2.8, d: 2 * tower.s + 0.2, color: 0x1f4f9a, sign: 'P' });
  // decks under the elevated route (not on the roof: the slab is there)
  for (let i = iRoof; i < n - 1; i += 2) {
    const p = path[i];
    if (!elevated(i)) continue;
    const top = Math.min(p.y, path[Math.max(0, i - 1)].y, path[Math.min(n - 1, i + 1)].y) - 0.04;
    boxes.push({ x: p.x, y: top - 0.3, z: p.z, w: 2 * HW + 1.4, h: 0.6, d: 4.3 * (1 + Math.abs(p.curv) * (HW + 0.7)), yaw: Math.atan2(p.dx, p.dz), color: CONC });
  }
  // columns: never inside a lane below them
  const clearBelow = (x: number, z: number, top: number) => !path.some((q) => q.y < top - 1 && (q.x - x) ** 2 + (q.z - z) ** 2 < (HW + 1) ** 2);
  const column = (x: number, z: number, top: number, guard = false) => {
    if (!clearBelow(x, z, top)) return;
    boxes.push({ x, y: top / 2, z, w: 0.8, h: top, d: 0.8, color: DARK });
    if (guard) boxes.push({ x, y: 0.6, z, w: 0.86, h: 1.2, d: 0.86, color: 0xffffff, hazard: true });
  };
  for (let x = FOOT.x0; x <= roofX1 + 0.1; x += 8) { column(x, FOOT.z0, ROOF); column(x, FOOT.z1, ROOF); }
  for (let z = FOOT.z0 + 8; z < FOOT.z1; z += 8) { column(FOOT.x0, z, ROOF); column(roofX1, z, ROOF); }
  for (let x = FOOT.x0 + 16; x < roofX1 - 8; x += 8) column(x, 0, ROOF, true); // central row
  for (let i = iRoof; i < n; i += 6) { // under the helix and the bridge
    const p = path[i];
    if (p.y < 2 || (p.x < FOOT.x1 && p.z > FOOT.z0 && p.z < FOOT.z1)) continue;
    const l = left(p);
    for (const side of [-1, 1]) column(p.x + l.x * side * (HW - 0.6), p.z + l.z * side * (HW - 0.6), p.y - 0.6);
  }
  // floor bands round the facade at levels 1 and 2
  for (const y of [LEVEL, 2 * LEVEL]) {
    const W = roofX1 - FOOT.x0, D = FOOT.z1 - FOOT.z0, mx = (FOOT.x0 + roofX1) / 2;
    boxes.push({ x: mx, y, z: FOOT.z0, w: W, h: 1, d: 0.4, color: CONC }, { x: mx, y, z: FOOT.z1, w: W, h: 1, d: 0.4, color: CONC });
    boxes.push({ x: FOOT.x0, y, z: 0, w: 0.4, h: 1, d: D, color: CONC }, { x: roofX1, y, z: 0, w: 0.4, h: 1, d: D, color: CONC });
  }
  // helix core
  const hi = path.findIndex((p) => Math.abs(p.curv + 1 / 17) < 1e-6);
  const hp = path[hi], hl = left(hp);
  const hc = { x: hp.x - hl.x * 17, z: hp.z - hl.z * 17 };
  boxes.push({ x: hc.x, y: ROOF / 2, z: hc.z, w: 2 * (17 - HW - 0.8), h: ROOF, d: 2 * (17 - HW - 0.8), color: DARK });
  // ceiling lights: strips under every deck that has a lane below it
  for (let i = iRoof; i < n; i += 5) {
    const p = path[i];
    const roofAbove = p.x > FOOT.x0 && p.x < roofX1 && p.z > FOOT.z0 && p.z < FOOT.z1 ? ROOF : Infinity;
    let ceil = roofAbove;
    for (const q of path) if (q.y > p.y + 3.5 && q.y < ceil && (q.x - p.x) ** 2 + (q.z - p.z) ** 2 < 9) ceil = q.y;
    if (ceil === Infinity) continue;
    boxes.push({ x: p.x, y: ceil - 0.68, z: p.z, w: 0.3, h: 0.08, d: 2.4, yaw: Math.atan2(p.dx, p.dz), color: 0xffffff, emissive: 0xfff4dd });
  }
  // fluorescent strips in a grid under the roof slab
  for (let x = FOOT.x0 + 6; x < roofX1 - 2; x += 8) for (let z = FOOT.z0 + 5; z < FOOT.z1; z += 8)
    boxes.push({ x, y: ROOF - 0.68, z, w: 2.4, h: 0.08, d: 0.3, color: 0xffffff, emissive: 0xfff4dd });
  // painted parking bays on the roof (north row and a double row in the middle)
  const bay = (x: number, z0: number, z1: number) => boxes.push({ x, y: ROOF + 0.006, z: (z0 + z1) / 2, w: 0.14, h: 0.012, d: z1 - z0, color: 0xe8e8e0 });
  for (let x = -40; x <= 40; x += 2.6) bay(x, FOOT.z1 - 5.4, FOOT.z1 - 0.6);
  for (let x = -4; x <= 36; x += 2.6) { bay(x, -5, 0); bay(x, 0, 5); }
  boxes.push({ x: 16, y: ROOF + 0.006, z: 0, w: 40, h: 0.012, d: 0.14, color: 0xe8e8e0 });

  // lamps: roof perimeter and along the bridge (the helix gets its light from them and the city)
  const lamps: { x: number; y: number; z: number }[] = [];
  for (let x = FOOT.x0 + 6; x < roofX1; x += 16) lamps.push({ x, y: ROOF, z: FOOT.z0 + 1 }, { x, y: ROOF, z: FOOT.z1 - 1 });
  for (let i = iRoof; i < hi; i += 6) lamps.push({ x: path[i].x, y: ROOF, z: path[i].z - HW - 0.9 });
  // the night city around it, and a lattice radio tower on the skyline
  let seed = 11;
  const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 90; k++) {
    const x = bounds.x0 + r() * (bounds.x1 - bounds.x0), z = bounds.z0 + r() * (bounds.z1 - bounds.z0);
    const w = 16 + r() * 18, d = 16 + r() * 18, h = 18 + r() * r() * 80;
    if (Math.abs(x - 10) < 90 + w / 2 && Math.abs(z) < 60 + d / 2) continue; // keep clear of the car park
    boxes.push({ x, y: h / 2 - 0.1, z, w, h, d, color: [0x5d6470, 0x6f6458, 0x4c5563, 0x7a7f86][k % 4], windows: true });
  }
  for (let k = 0; k < 9; k++) {
    const h = 26, w = 22 - k * 2.3;
    boxes.push({ x: -420, y: k * h + h / 2, z: 560, w, h: h - 1.2, d: w, color: k % 2 ? 0xd8d4cc : 0xc23a2a, emissive: k % 2 ? 0x221f1a : 0x5a0d08 });
  }
  const startS = 20, finishS = length - 12;
  return {
    id: 'garage', name: 'Spiral Deck Car Park', kind: 'garage', closed: false, halfWidth: HW, kerb: 0,
    path, length, walls, cones: [], boards: [],
    parts: [slab, floor, ...terrainParts(bounds, heightAt, () => 'concrete')],
    spawn: { x: path[4].x, z: path[4].z, yaw: Math.atan2(path[4].dx, path[4].dz) }, startS, finishS, bounds, heightAt, nearest,
    openS: [[0, path[iRoof].s]], // the roof deck has no walls at the lane edges
    decor: { theme: 'garage', night: true, lamps, boxes, lines: [{ s: startS, kind: 'start' }, { s: finishS, kind: 'finish' }] },
  };
}
