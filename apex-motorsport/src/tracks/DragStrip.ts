// Dragway: a 1 mile (1609 m) two-lane strip, a prepped launch area (rubbered,
// more grip for the first 100 m), a long shutdown area and concrete walls.
import { buildPath, ribbon } from './TrackBuilder';
import { boundsOf, edgeWalls, makeNearest, makeTerrain, part, terrainParts, type TrackData } from './Track';

export const QUARTER = 402.336;
export const MILE = 1609.344; // the race distance
const SHUTDOWN = 1000; // a Pro Mod at ~400 km/h needs most of it
export const LANE_U = 3.6; // lane centre offset (+ = left lane)
const START_S = 60; // burnout box behind the line
const HALF = 8;

export function buildDragStrip(): TrackData {
  const path = buildPath([{ x: 0, z: -START_S, r: 0, h: 0 }, { x: 0, z: MILE + SHUTDOWN, r: 0, h: 0 }], 2, false);
  const n = path.length, length = path[n - 1].s;
  const nearest = makeNearest(path);
  const bounds = boundsOf(path, 220);
  const heightAt = makeTerrain(path, nearest, HALF, () => -0.15, 40, false);
  const prep = part('prep'), road = part('asphalt');
  const iPrep = Math.round((START_S + 110) / 2);
  ribbon(path, -HALF, HALF, 0, prep, 0, iPrep + 1, false);
  ribbon(path, -HALF, HALF, 0, road, iPrep, n, false);
  const walls = edgeWalls(path, HALF + 0.6, 0, n - 1, 4, 0.55);
  walls.push({ x: 0, y: 0.8, z: MILE + SHUTDOWN + 4, hx: HALF + 1, hy: 0.8, hz: 0.6, yaw: 0, kind: 'tires' }); // end of the shutdown area
  const finishS = START_S + MILE;
  const boards = [[18.288, '60'], [201.168, '1/8'], [QUARTER, '1/4'], [MILE / 2, '1/2'], [MILE, '1 MI']].map(([d, label]) => ({ x: -HALF - 2.2, z: d as number, yaw: Math.PI, label: label as string }));
  const stands = [140, MILE - 120].flatMap((z) => [0, 1, 2].map((k) => ({ x: -34 - k * 4, y: 1 + k * 1.4, z, w: 4, h: 2 + k * 2.8, d: 260, color: 0x8e96a3 })));
  return {
    id: 'dragway', name: 'Ironwood Dragway', kind: 'drag', closed: false, halfWidth: HALF, kerb: 0,
    path, length, walls, cones: [], boards,
    parts: [prep, road, ...terrainParts(bounds, heightAt)],
    spawn: { x: -LANE_U, z: 0, yaw: 0 }, startS: START_S, finishS, bounds, heightAt, nearest,
    decor: {
      theme: 'strip', trees: 260, lines: [{ s: START_S, kind: 'start' }, { s: finishS, kind: 'finish' }], tree: { x: 0, z: -1.2, yaw: Math.PI },
      lamps: Array.from({ length: 12 }, (_, k) => ({ x: (k % 2 ? 1 : -1) * (HALF + 3), y: 0, z: -40 + Math.floor(k / 2) * 90 })),
      boxes: [
        ...stands,
        { x: 26, y: 6, z: -8, w: 10, h: 12, d: 10, color: 0xdedbd2, windows: true }, // timing tower
        { x: 26, y: 12.4, z: -8, w: 12, h: 0.8, d: 12, color: 0x5b2d8c },
        { x: 0, y: 6.2, z: MILE, w: 2 * HALF + 4, h: 0.6, d: 0.6, color: 0x23262c }, // finish gantry
        { x: -HALF - 1.6, y: 3, z: MILE, w: 0.5, h: 6.4, d: 0.5, color: 0x23262c },
        { x: HALF + 1.6, y: 3, z: MILE, w: 0.5, h: 6.4, d: 0.5, color: 0x23262c },
      ],
    },
  };
}
