// Physics world for a track (shared by the game and headless tests).
import type RAPIER from '@dimforge/rapier3d-compat';
import { G_CAR, G_PROP, G_TRACK, groups, PhysicsWorld, SURFACES, type Rapier } from '../physics/PhysicsWorld';
import { buildRacingLine, type RacingLine } from '../ai/RacingLine';
import type { TrackData } from './Track';

export function buildTrackWorld(R: Rapier, track: TrackData, hz: number, cones = true) {
  const pw = new PhysicsWorld(R, hz);
  for (const p of track.parts) pw.addTrimesh(new Float32Array(p.positions), new Uint32Array(p.indices), SURFACES[p.surface === 'pad' ? 'asphalt' : p.surface]);
  for (const w of track.walls) {
    pw.addBox(w.hx, w.hy, w.hz, w, w.yaw);
    if (w.fence) pw.addBox(0.05, w.fence / 2, w.hz, { x: w.x, y: w.y + w.hy + w.fence / 2, z: w.z }, w.yaw);
  }
  pw.world.step(); // builds the broad phase so ground raycasts work before the first real step
  const coneBodies: RAPIER.RigidBody[] = [];
  if (cones) {
    for (const c of track.cones) {
      const y = track.heightAt(c.x, c.z);
      const b = pw.world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(c.x, Math.max(0.02, y) + 0.36, c.z).setLinearDamping(0.4).setAngularDamping(0.6));
      pw.world.createCollider(R.ColliderDesc.cone(0.35, 0.17).setMass(3).setFriction(0.8).setCollisionGroups(groups(G_PROP, G_TRACK | G_CAR | G_PROP)), b);
      coneBodies.push(b);
    }
  }
  return { pw, cones: coneBodies };
}

/** Ground height under (x, z) on the track mesh (falls back to the terrain function).
 *  near: a height on the level wanted, where decks are stacked (garage, overpass). */
export function groundY(pw: PhysicsWorld, track: TrackData, x: number, z: number, near?: number) {
  const from = near === undefined ? 500 : near + 2.5;
  const g = pw.groundAt(x, z, from);
  return g ? from - g.dist : track.heightAt(x, z);
}

const lines = new WeakMap<TrackData, RacingLine>();
/** The track's racing line (cached), with the grip of the surface under each point (wet sector etc.). */
export function racingLine(pw: PhysicsWorld, track: TrackData): RacingLine {
  let line = lines.get(track);
  if (!line) {
    line = buildRacingLine(track.path, track.halfWidth, 1.35, track.closed); // ponytail: one road width per track; varying width would pass it per sample
    const pts = line.pts;
    line.mu = new Float64Array(pts.length).map((_, i) => pw.groundAt(pts[i].x, pts[i].z, pts[i].y + 2.5)?.surface.mu ?? 1);
    lines.set(track, line);
  }
  return line;
}
