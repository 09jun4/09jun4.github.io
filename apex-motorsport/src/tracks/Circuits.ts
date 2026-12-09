// The five GT race circuits (original layouts). One builder turns a waypoint loop
// plus a few style choices into a full venue: road + kerbs, terrain that follows the
// road, run-off (gravel / sand / grass) on the outside of slow corners, barriers,
// braking boards, pit building + grandstand, lamps for night.
import { buildPath, left, type WallBox, type Waypoint } from './TrackBuilder';
import { boundsOf, edgeWalls, makeNearest, makeTerrain, roadParts, terrainParts, type DecorBox, type Theme, type TrackData } from './Track';

export interface CircuitDef {
  id: string; name: string; desc: string; theme: Theme; night?: boolean;
  halfWidth: number;
  wps: Waypoint[];
  start: [number, number]; // a point on the main straight (start/finish line)
  runoff: 'gravel' | 'sand' | 'grass';
  street?: boolean; // walls right at the road edge (no run-off)
  hills: number; // terrain relief away from the road (m)
  trees: number;
}

export const CIRCUIT_DEFS: CircuitDef[] = [
  {
    id: 'gt-coast', name: 'Saltreef Coast Ring', theme: 'coast', halfWidth: 7, runoff: 'gravel', hills: 8, trees: 500,
    desc: '2.8 km · 고속 · 900 m 직선 끝 헤어핀, 해안 고속 스위퍼, 언덕 위 블라인드 크레스트 → 다운힐 제동. 최고속·다운포스·제동 안정성이 중요해요.',
    start: [350, 0],
    wps: [
      { x: 1000, z: 0, r: 26, h: 0 }, // T1 hairpin (a) — heaviest braking zone
      { x: 1000, z: 80, r: 26, h: 0 }, // T1 (b)
      { x: 780, z: 130, r: 170, h: 3 }, // T2 fast sweeper
      { x: 600, z: 330, r: 55, h: 10 }, // T3 uphill
      { x: 470, z: 320, r: 38, h: 14 }, // T4 S
      { x: 360, z: 410, r: 38, h: 16 }, // T5 S
      { x: 170, z: 560, r: 90, h: 25 }, // T6 blind crest
      { x: -40, z: 520, r: 32, h: 13 }, // T7 downhill braking, tight
      { x: -110, z: 300, r: 140, h: 5 }, // T8 fast downhill sweeper
      { x: -90, z: 70, r: 48, h: 1 }, // T9 onto the straight (exit speed matters)
      { x: 30, z: 0, r: 70, h: 0 },
    ],
  },
  {
    id: 'gt-forest', name: 'Pinehollow Park', theme: 'forest', halfWidth: 6.5, runoff: 'gravel', hills: 14, trees: 1400,
    desc: '2.4 km · 테크니컬 · 숲속 S자 연속, 오르막 헤어핀, 숲에 가린 블라인드 코너. 밸런스·코너 탈출 트랙션이 중요해요.',
    start: [150, 0],
    wps: [
      { x: 420, z: 0, r: 60, h: 0 },
      { x: 520, z: 150, r: 45, h: 4 }, // S1
      { x: 430, z: 260, r: 45, h: 8 }, // S2
      { x: 540, z: 380, r: 50, h: 13 }, // S3
      { x: 470, z: 520, r: 22, h: 22 }, // uphill hairpin (a)
      { x: 400, z: 470, r: 22, h: 24 }, // hairpin (b)
      { x: 300, z: 300, r: 110, h: 18 }, // fast left through the trees
      { x: 160, z: 330, r: 34, h: 20 }, // blind crest, tight
      { x: 60, z: 500, r: 60, h: 12 }, // downhill
      { x: -150, z: 470, r: 35, h: 6 },
      { x: -200, z: 250, r: 120, h: 3 }, // fast sweeper
      { x: -120, z: 60, r: 40, h: 0 },
      { x: -40, z: 0, r: 60, h: 0 },
    ],
  },
  {
    id: 'gt-desert', name: 'Red Mesa Raceway', theme: 'desert', halfWidth: 7, runoff: 'sand', hills: 26, trees: 120,
    desc: '2.9 km · 고저차 40 m · 긴 오르막 직선, 메사 정상의 블라인드 크레스트, 급경사 다운힐 헤어핀. 토크·제동 밸런스가 중요해요.',
    start: [200, 0],
    wps: [
      { x: 650, z: 0, r: 40, h: 0, lin: true },
      { x: 760, z: 420, r: 55, h: 30 }, // long uphill straight
      { x: 600, z: 560, r: 90, h: 40 }, // blind crest on the mesa
      { x: 380, z: 520, r: 30, h: 38 },
      { x: 300, z: 660, r: 30, h: 37 }, // chicane on top
      { x: 80, z: 700, r: 70, h: 28, lin: true },
      { x: -120, z: 560, r: 24, h: 10 }, // downhill hairpin (a)
      { x: -40, z: 480, r: 24, h: 8 }, // (b)
      { x: 120, z: 330, r: 150, h: 6 }, // fast sweeper in the valley
      { x: -60, z: 180, r: 45, h: 3 },
      { x: -120, z: 40, r: 50, h: 0 },
      { x: -40, z: 0, r: 50, h: 0 },
    ],
  },
  {
    id: 'gt-alpine', name: 'Glacier Pass Circuit', theme: 'alpine', halfWidth: 6, runoff: 'grass', hills: 30, trees: 900,
    desc: '1.6 km · 좁고 가파름 · 헤어핀 3개, 급한 오르막·내리막, 짧은 직선. 출력보다 제동·선회·트랙션이 이기는 곳이에요.',
    start: [100, 0],
    wps: [
      { x: 330, z: 0, r: 24, h: 0 }, // hairpin 1 (a)
      { x: 340, z: 70, r: 24, h: 2 }, // (b)
      { x: 180, z: 120, r: 60, h: 12 }, // climbing
      { x: 260, z: 260, r: 20, h: 22 }, // hairpin 2 (a)
      { x: 200, z: 300, r: 20, h: 24 }, // (b)
      { x: 60, z: 220, r: 50, h: 30 }, // blind summit
      { x: -80, z: 340, r: 38, h: 26 },
      { x: -200, z: 260, r: 80, h: 16 }, // fast downhill
      { x: -170, z: 130, r: 22, h: 8 }, // hairpin 3 (a)
      { x: -100, z: 150, r: 22, h: 7 }, // (b)
      { x: -40, z: 60, r: 40, h: 2 },
      { x: -60, z: 0, r: 30, h: 0 },
    ],
  },
  {
    id: 'gt-harbor', name: 'Harbor Lights Street Circuit', theme: 'city', night: true, halfWidth: 6.5, runoff: 'grass', street: true, hills: 0, trees: 0,
    desc: '2.0 km · 야간 시가지 · 벽으로 둘러싸인 90° 코너, 항구 고가 램프의 오르막·내리막, 강한 제동 구간. 제동·탈출 트랙션 싸움이에요.',
    start: [200, 0],
    wps: [
      { x: 560, z: 0, r: 18, h: 0 }, // 90° braking
      { x: 560, z: 200, r: 18, h: 0 }, // 90°
      { x: 420, z: 260, r: 60, h: 6, lin: true }, // ramp up onto the harbour viaduct
      { x: 260, z: 260, r: 90, h: 9 }, // fast kink on the viaduct (blind: wall + crest)
      { x: 140, z: 380, r: 20, h: 4, lin: true }, // downhill into a hairpin-ish 90
      { x: -20, z: 380, r: 30, h: 0 }, // S
      { x: -60, z: 270, r: 30, h: 0 },
      { x: -180, z: 220, r: 16, h: 0 }, // tight
      { x: -180, z: 60, r: 40, h: 0 },
      { x: -100, z: 0, r: 30, h: 0 },
    ],
  },
];

const PALETTE = [0x6b7380, 0x7d6b5a, 0x56606e, 0x8a8f96, 0x4c5563, 0x6f6458];

export function buildCircuit(def: CircuitDef): TrackData {
  const hw = def.halfWidth, kerb = def.street ? 0 : 1.1;
  const path = buildPath(def.wps, 2);
  const n = path.length;
  const length = path[n - 1].s + (path[1].s - path[0].s);
  const nearest = makeNearest(path);
  const bounds = boundsOf(path, 300);
  const relief = (x: number, z: number) => def.hills * (0.6 * Math.sin(x * 0.005 + 1.3) * Math.cos(z * 0.0043) + 0.4 * Math.sin(x * 0.011 + z * 0.009));
  const heightAt = makeTerrain(path, nearest, hw + kerb, (x, z, d) => relief(x, z) * Math.min(1, Math.max(0, (d - 40) / 160)));
  // run-off on the outside of slow corners
  const surfaceAt = (x: number, z: number) => {
    if (def.street) return 'grass';
    const { i, d } = nearest(x, z);
    const p = path[i], l = left(p);
    const u = (x - p.x) * l.x + (z - p.z) * l.z;
    let c = 0;
    for (let k = -12; k <= 6; k += 3) c = Math.max(c, Math.abs(path[(i + k + n) % n].curv) * Math.sign(path[(i + k + n) % n].curv * -u || 1));
    return d > hw + kerb + 1 && d < hw + kerb + 30 && c > 1 / 70 ? def.runoff : 'grass';
  };
  const startI = nearest(def.start[0], def.start[1]).i, startS = path[startI].s;

  // barriers: a concrete wall 2 m outside the track limit (road edge + kerb) all the way round, so
  // no car leaves the course; left out only where it would cut a hairpin's inside or come near
  // another part of the track
  const off = def.street ? hw + 0.9 : hw + kerb + 2;
  const walls: WallBox[] = edgeWalls(path, off, 0, n, def.street ? 3 : 4, 0.6, 'concrete').filter((w) => {
    const { i, d } = nearest(w.x, w.z);
    return d > off - 1.5 && Math.abs(path[i].curv) * off < 0.85 && !(def.street && Math.abs(heightAt(w.x, w.z) - (w.y - 0.6)) > 2.5);
  });
  if (!def.street) for (const w of walls) { w.y = heightAt(w.x, w.z) + w.hy; w.fence = 3; for (const e of w.ends!) e.y = heightAt(e.x, e.z); } // walls sit on the terrain; a 3 m catch fence on top (it collides too) so no car flies over
  // braking boards before the slow corners that end a long straight (right-hand side)
  const boards: TrackData['boards'] = [];
  for (let i = 0; i < n; i++) {
    const p = path[i], prev = path[(i - 1 + n) % n];
    if (Math.abs(p.curv) > 1 / 45 && Math.abs(prev.curv) < 1 / 45) {
      let straight = 0;
      for (let k = 1; k < 200 && Math.abs(path[(i - k + n) % n].curv) < 1 / 300; k++) straight += 2;
      if (straight < 220) continue;
      for (const dist of [150, 100, 50]) {
        const q = path[(i - dist / 2 + n) % n], lq = left(q), u = -(hw + kerb + 3);
        boards.push({ x: q.x + lq.x * u, z: q.z + lq.z * u, yaw: Math.atan2(q.dx, q.dz) + Math.PI, label: String(dist) });
      }
    }
  }
  // pit building + grandstand along the main straight, sized to the straight
  let s0 = 0, s1 = 0;
  while (s0 < 300 && Math.abs(path[(startI - s0 / 2 - 1 + n) % n].curv) < 1 / 400) s0 += 2;
  while (s1 < 300 && Math.abs(path[(startI + s1 / 2 + 1) % n].curv) < 1 / 400) s1 += 2;
  const len = Math.min(200, s0 + s1 - 30), mid = (s1 - s0) / 2;
  const sp = path[startI], ls = left(sp), yaw = Math.atan2(sp.dx, sp.dz);
  const at = (u: number, a: number) => ({ x: sp.x + ls.x * u + sp.dx * a, z: sp.z + ls.z * u + sp.dz * a });
  const pit = at(-(hw + 18), mid), stand = at(hw + 22, mid);
  const boxes: DecorBox[] = [
    { ...pit, y: sp.y + 4, w: 12, h: 8, d: len, yaw, color: 0xe9e9e4, windows: def.night },
    { ...at(-(hw + 11.6), mid), y: sp.y + 6, w: 0.2, h: 2.2, d: len - 2, yaw, color: 0x1b2633 },
    { ...pit, y: sp.y + 8.2, w: 16, h: 0.4, d: len + 6, yaw, color: 0x5b2d8c },
    { ...stand, y: sp.y + 2.5, w: 8, h: 5, d: len * 0.75, yaw, color: 0x9aa1ab },
    { ...at(hw + 27, mid), y: sp.y + 5, w: 6, h: 10, d: len * 0.75, yaw, color: 0x8a919b },
  ];
  walls.push({ ...at(-(hw + 2), mid), y: sp.y + 0.6, hx: 0.3, hy: 0.6, hz: len / 2, yaw, kind: 'concrete' }); // pit wall
  const lamps: { x: number; y: number; z: number }[] = [];
  if (def.night) {
    for (let i = 0; i < n; i += 20) {
      const p = path[i], l = left(p), u = ((i / 20) % 2 ? 1 : -1) * (off + 1.5); // behind the wall
      lamps.push({ x: p.x + l.x * u, y: p.y + u * Math.tan(p.bank), z: p.z + l.z * u });
    }
  }
  if (def.theme === 'city') {
    // blocks of buildings behind the walls
    let seed = 11;
    const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i += 18) {
      const p = path[i], l = left(p);
      for (const side of [-1, 1]) {
        const u = side * (hw + 16 + r() * 10), x = p.x + l.x * u, z = p.z + l.z * u;
        if (nearest(x, z).d < hw + 12) continue;
        const h = 10 + r() * 34, w = 14 + r() * 10;
        boxes.push({ x, y: h / 2 - 0.2, z, w, h, d: w, yaw: Math.atan2(p.dx, p.dz), color: PALETTE[Math.floor(r() * PALETTE.length)], windows: true });
      }
    }
  }
  const g = gridStart(path, startI);
  return {
    id: def.id, name: def.name, kind: 'circuit', closed: true, halfWidth: hw, kerb, path, length, walls, cones: [], boards,
    parts: [...roadParts(path, hw, kerb, true), ...terrainParts(bounds, heightAt, surfaceAt)],
    spawn: g, startS, finishS: startS, bounds, heightAt, nearest,
    decor: { theme: def.theme, night: def.night, trees: def.trees, posts: !def.street, lamps, boxes, lines: [{ s: startS, kind: 'start' }, ...gridLines(path, startI, hw)] },
  };
}

/** practice spawn: in the pit lane exit area, 40 m behind the line */
function gridStart(path: TrackData['path'], startI: number) {
  const n = path.length, p = path[(startI - 20 + n) % n];
  return { x: p.x, z: p.z, yaw: Math.atan2(p.dx, p.dz) };
}
/** grid boxes painted just ahead of each slot of gridSlot() */
function gridLines(path: TrackData['path'], startI: number, hw: number) {
  const n = path.length, out: { s: number; kind: 'grid'; u: number }[] = [];
  for (let k = 0; k < 8; k++) out.push({ s: path[(startI - Math.round((10 + k * 8 - 2.6) / 2) + n) % n].s, kind: 'grid', u: (k % 2 ? -1 : 1) * Math.min(3, hw * 0.45) });
  return out;
}
