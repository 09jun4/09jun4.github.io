// Rapier world + track surfaces + the fixed-rate step that drives every vehicle.
// Rapier finds the contacts (car↔wall, car↔car, cones) and integrates the cones;
// the cars integrate themselves (VehiclePhysics + its driving models).
import RAPIER from '@dimforge/rapier3d-compat';
import type { V3 } from './math';

export type Rapier = typeof RAPIER;

export interface Surface {
  name: string;
  mu: number; // friction multiplier on the tire
  rollRes: number; // extra rolling resistance coefficient
  drag: number; // N per (N load · m/s): soft ground ploughing
}

export const SURFACES: Record<string, Surface> = {
  asphalt: { name: 'asphalt', mu: 1.0, rollRes: 0, drag: 0 },
  kerb: { name: 'kerb', mu: 0.9, rollRes: 0.004, drag: 0 },
  wet: { name: 'wet', mu: 0.66, rollRes: 0.002, drag: 0 },
  concrete: { name: 'concrete', mu: 0.92, rollRes: 0, drag: 0 },
  grass: { name: 'grass', mu: 0.5, rollRes: 0.05, drag: 0.004 },
  gravel: { name: 'gravel', mu: 0.55, rollRes: 0.12, drag: 0.012 },
  prep: { name: 'prep', mu: 1.1, rollRes: 0, drag: 0 }, // rubbered + glued drag launch pad
  sand: { name: 'sand', mu: 0.5, rollRes: 0.09, drag: 0.009 },
};

// Collision groups: (membership << 16) | filter
export const G_TRACK = 0x0001, G_CAR = 0x0002, G_PROP = 0x0004, G_RAY = 0x0008;
export const groups = (member: number, filter: number) => (member << 16) | filter;

export interface WheelHit {
  dist: number;
  nx: number; ny: number; nz: number;
  surface: Surface;
}

export interface Steppable {
  prePhysics(dt: number): void;
  postPhysics(dt: number): void;
}

let rapierReady: Promise<Rapier> | null = null;
export function initRapier(): Promise<Rapier> {
  rapierReady ??= RAPIER.init().then(() => RAPIER);
  return rapierReady;
}

export class PhysicsWorld {
  readonly world: RAPIER.World;
  readonly dt: number;
  readonly bodies: Steppable[] = [];
  /** car collider handle → its car (contacts between cars) */
  readonly cars = new Map<number, import('./VehiclePhysics').VehiclePhysics>();
  private surfaceOf = new Map<number, Surface>();
  /** ground meshes: the wheels ride on them, car contacts with them are ignored */
  readonly ground = new Set<number>();
  private ray: RAPIER.Ray;
  private hit: WheelHit = { dist: 0, nx: 0, ny: 1, nz: 0, surface: SURFACES.asphalt };
  stepCount = 0;

  constructor(public R: Rapier, public hz = 120) {
    this.world = new R.World({ x: 0, y: -9.81, z: 0 });
    this.dt = 1 / hz;
    this.world.timestep = this.dt;
    this.ray = new R.Ray({ x: 0, y: 0, z: 0 }, { x: 0, y: -1, z: 0 });
  }

  setRate(hz: number) {
    this.hz = hz;
    (this as { dt: number }).dt = 1 / hz;
    this.world.timestep = this.dt;
  }

  addTrimesh(vertices: Float32Array, indices: Uint32Array, surface: Surface) {
    const desc = this.R.ColliderDesc.trimesh(vertices, indices)
      .setFriction(surface.mu * 0.6)
      .setCollisionGroups(groups(G_TRACK, 0xffff));
    const c = this.world.createCollider(desc);
    this.surfaceOf.set(c.handle, surface);
    this.ground.add(c.handle);
    return c;
  }

  /** Static box (walls, barriers). rot = yaw in radians. */
  addBox(hx: number, hy: number, hz: number, pos: V3, yaw = 0, surface = SURFACES.concrete) {
    const desc = this.R.ColliderDesc.cuboid(hx, hy, hz)
      .setTranslation(pos.x, pos.y, pos.z)
      .setRotation({ x: 0, y: Math.sin(yaw / 2), z: 0, w: Math.cos(yaw / 2) })
      .setFriction(0.4)
      .setCollisionGroups(groups(G_TRACK, 0xffff));
    const c = this.world.createCollider(desc);
    this.surfaceOf.set(c.handle, surface);
    return c;
  }

  /** Ray against the track only. Result object is reused: copy what you keep. */
  castWheel(o: V3, d: V3, maxLen: number): WheelHit | null {
    const r = this.ray;
    r.origin = o;
    r.dir = d;
    const h = this.world.castRayAndGetNormal(r, maxLen, true, undefined, groups(G_RAY, G_TRACK));
    if (!h) return null;
    const out = this.hit;
    out.dist = h.timeOfImpact;
    out.nx = h.normal.x; out.ny = h.normal.y; out.nz = h.normal.z;
    out.surface = this.surfaceOf.get(h.collider.handle) ?? SURFACES.asphalt;
    return out;
  }

  /** Height of the track below (x, z), or null. */
  groundAt(x: number, z: number, fromY = 500): WheelHit | null {
    return this.castWheel({ x, y: fromY, z }, { x: 0, y: -1, z: 0 }, fromY + 500);
  }

  step() {
    const dt = this.dt;
    for (const b of this.bodies) b.prePhysics(dt);
    this.world.step();
    for (const b of this.bodies) b.postPhysics(dt);
    this.stepCount++;
  }
}
