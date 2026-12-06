// Night city sprint (point to point, closed roads). Wide avenues with 90° junctions, a
// fast sweeper, a chicane, an overpass that later carries the route back over itself
// (you first drive under it), and a trench underpass beneath a cross street.
// Every junction looks open — cross streets run off between the buildings — but
// barriers close them: only the route's own exit can be driven.
import { buildPath, left, ribbon, type Sample, type WallBox, type Waypoint } from './TrackBuilder';
import { boundsOf, edgeWalls, makeNearest, makeTerrain, part, terrainParts, type DecorBox, type TrackData } from './Track';

const HW = 8; // wide avenues
const WPS: Waypoint[] = [
  { x: 0, z: -40, r: 0, h: 0 },
  { x: 0, z: 400, r: 30, h: 0 }, // 90° right
  { x: 300, z: 400, r: 26, h: 0 }, // 90° left — then under the overpass
  { x: 300, z: 760, r: 110, h: 0 }, // fast sweeper
  { x: 620, z: 720, r: 30, h: 0 },
  { x: 620, z: 500, r: 30, h: 0 }, // onto the overpass approach
  { x: 470, z: 500, r: 1, h: 7.5, lin: true }, // ramp up …
  { x: 150, z: 500, r: 1, h: 7.5, lin: true }, // … over the street you came up …
  { x: 0, z: 500, r: 30, h: 0 }, // … and down into a 90°
  { x: 0, z: 900, r: 26, h: 0 },
  { x: -300, z: 900, r: 40, h: 0, lin: true },
  { x: -300, z: 680, r: 1, h: -6, lin: true }, // trench underpass
  { x: -300, z: 520, r: 1, h: -6, lin: true },
  { x: -300, z: 380, r: 1, h: 0 },
  { x: -300, z: 250, r: 34, h: 0 }, // chicane: quick direction changes
  { x: -220, z: 170, r: 30, h: 0 },
  { x: -160, z: 230, r: 30, h: 0 },
  { x: -100, z: 150, r: 40, h: 0 },
  { x: -100, z: -260, r: 0, h: 0 },
];
const PALETTE = [0x5d6470, 0x6f6458, 0x4c5563, 0x7a7f86, 0x585048, 0x63707a];

function line(x: number, z: number, dx: number, dz: number, len: number): Sample[] {
  return Array.from({ length: Math.round(len / 4) + 1 }, (_, k) => ({ s: k * 4, x: x + dx * k * 4, y: 0, z: z + dz * k * 4, dx, dz, bank: 0, curv: 0 }));
}

export function buildCity(): TrackData {
  const path = buildPath(WPS, 2, false);
  const n = path.length, length = path[n - 1].s;
  const nearest = makeNearest(path);
  const elevated = (i: number) => path[i].y > 0.8;
  const nearestGround = makeNearest(path, elevated); // the overpass doesn't pull the ground up
  const bounds = boundsOf(path, 160);
  const heightAt = makeTerrain(path, nearestGround, HW + 0.5, () => 0, 6, false);
  const road = part('asphalt'), stub = part('asphalt');
  ribbon(path, -HW, HW, 0, road, 0, n, false, 0.08);

  // cross streets: through each 90° junction and every ~150 m along ground-level avenues
  const walls: WallBox[] = [];
  const crossings: { x: number; z: number; dx: number; dz: number }[] = [];
  for (let i = 30; i < n - 30; i += 75) {
    const p = path[i];
    if (Math.abs(p.curv) > 0 || Math.abs(p.y) > 0.3) continue;
    const l = left(p);
    crossings.push({ x: p.x, z: p.z, dx: l.x, dz: l.z }, { x: p.x, z: p.z, dx: -l.x, dz: -l.z });
  }
  for (let k = 1; k < WPS.length - 1; k++) {
    const w = WPS[k], a = WPS[k - 1], b = WPS[k + 1];
    if (w.r < 10 || w.r > 60 || w.h !== 0) continue;
    const li = Math.hypot(w.x - a.x, w.z - a.z), lo = Math.hypot(b.x - w.x, b.z - w.z);
    crossings.push({ x: w.x, z: w.z, dx: (w.x - a.x) / li, dz: (w.z - a.z) / li }, { x: w.x, z: w.z, dx: (w.x - b.x) / lo, dz: (w.z - b.z) / lo });
  }
  for (const c of crossings) {
    // start the stub where it leaves our road; stop before it reaches another part of the route
    let a = 0;
    while (a < 60 && nearest(c.x + c.dx * a, c.z + c.dz * a).d < HW + 0.6) a += 1;
    let len = 0;
    while (len < 90 && nearest(c.x + c.dx * (a + len + 8), c.z + c.dz * (a + len + 8)).d > HW + 14) len += 4;
    if (len < 16) continue;
    const st = line(c.x + c.dx * a, c.z + c.dz * a, c.dx, c.dz, len);
    ribbon(st, -6, 6, -0.01, stub, 0, st.length, false, 0.08);
    // barrier across the cross street, a little way in (the route's own walls also close it)
    const bx = c.x + c.dx * (a + 3), bz = c.z + c.dz * (a + 3);
    walls.push({ x: bx, y: 0.55, z: bz, hx: 6.5, hy: 0.55, hz: 0.4, yaw: Math.atan2(c.dx, c.dz), kind: 'tires' });
  }

  // route walls: low barriers, tall retaining walls through the trench, parapets on the overpass
  const trench = (i: number) => path[i].y < -0.8;
  for (const w of edgeWalls(path, HW + 0.5, 0, n - 1, 3, 0.55)) {
    const { i } = nearest(w.x, w.z, w.y);
    if (trench(i)) { w.hy = 0.6 - path[i].y / 2 + 0.3; w.y = path[i].y + w.hy; }
    walls.push(w);
  }
  walls.push({ x: path[n - 1].x, y: 1, z: path[n - 1].z - 4, hx: HW + 1, hy: 1, hz: 0.6, yaw: 0, kind: 'tires' });

  const boxes: DecorBox[] = [];
  // overpass deck + pillars (visual; the road ribbon is the driving surface)
  for (let i = 0; i < n - 4; i += 4) {
    const p = path[i];
    if (!elevated(i)) continue;
    const yaw = Math.atan2(p.dx, p.dz);
    // flat-topped blocks under a sloped road: drop each top to the low end of its 8 m span
    const top = Math.min(p.y, path[Math.max(0, i - 2)].y, path[i + 2].y) - 0.06;
    if (top < 3) boxes.push({ x: p.x, y: top / 2, z: p.z, w: 2 * HW + 2, h: top, d: 8.4, yaw, color: 0x7d7f84 }); // ramp embankment
    else boxes.push({ x: p.x, y: top - 0.5, z: p.z, w: 2 * HW + 2, h: 1, d: 8.4, yaw, color: 0x7d7f84 });
    if (i % 12 === 0 && p.y > 3) for (const side of [-1, 1]) {
      const l = left(p), x = p.x + l.x * side * (HW - 1.5), z = p.z + l.z * side * (HW - 1.5);
      if (nearestGround(x, z).d > HW + 1.5) boxes.push({ x, y: (p.y - 1) / 2, z, w: 1.4, h: p.y - 1, d: 1.4, color: 0x6e7076 });
    }
  }
  // the cross street over the trench
  const tz = 600;
  boxes.push({ x: -300, y: -0.45, z: tz, w: 2 * HW + 8, h: 0.9, d: 14, color: 0x7d7f84 });
  const ts = line(-300 + HW + 4, tz, 1, 0, 60), ts2 = line(-300 - HW - 4, tz, -1, 0, 60);
  ribbon(ts, -6, 6, -0.01, stub, 0, ts.length, false, 0.08);
  ribbon(ts2, -6, 6, -0.01, stub, 0, ts2.length, false, 0.08);

  // street lamps along the route, alternating sides
  const lamps: { x: number; y: number; z: number }[] = [];
  for (let i = 0; i < n; i += 16) {
    const p = path[i], l = left(p), u = (i / 16) % 2 ? HW + 1.6 : -(HW + 1.6);
    lamps.push({ x: p.x + l.x * u, y: p.y, z: p.z + l.z * u });
  }
  // buildings: blocks along the route and the cross streets, clear of every road
  let seed = 3;
  const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const clear = (x: number, z: number, half: number) => nearestGround(x, z).d > HW + 6 + half && crossings.every((c) => {
    const ax = x - c.x, az = z - c.z, along = ax * c.dx + az * c.dz, across = Math.abs(ax * c.dz - az * c.dx);
    return along < 0 || along > 110 || across > 9 + half;
  });
  for (let i = 0; i < n; i += 9) {
    const p = path[i], l = left(p), yaw = Math.atan2(p.dx, p.dz);
    for (const side of [-1, 1]) {
      const w = 14 + r() * 16, d = 14 + r() * 16, u = side * (HW + 8 + w / 2 + r() * 6);
      const x = p.x + l.x * u, z = p.z + l.z * u;
      if (!clear(x, z, Math.max(w, d) / 2)) continue;
      if (boxes.some((b) => b.windows && Math.hypot(b.x - x, b.z - z) < (b.w + w) / 2)) continue;
      const h = 12 + r() * r() * 70;
      boxes.push({ x, y: h / 2 - 0.1, z, w, h, d, yaw, color: PALETTE[Math.floor(r() * PALETTE.length)], windows: true });
    }
  }
  const startS = 80, finishS = length - 70;
  const sp = path[Math.round(startS / 2)];
  return {
    id: 'city', name: 'Neon Basin City Sprint', kind: 'street', closed: false, halfWidth: HW, kerb: 0,
    path, length, walls, cones: [], boards: [],
    parts: [road, stub, ...terrainParts(bounds, heightAt, () => 'grass')],
    spawn: { x: sp.x, z: sp.z, yaw: Math.atan2(sp.dx, sp.dz) }, startS, finishS, bounds, heightAt, nearest,
    decor: { theme: 'city', night: true, lamps, boxes, lines: [{ s: startS, kind: 'start' }, { s: finishS, kind: 'finish' }] },
  };
}
