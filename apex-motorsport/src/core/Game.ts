// A driving session on a track: physics world + views + fixed-step loop.
// Physics runs at a fixed rate (120/240 Hz) decoupled from rendering; the
// renderer interpolates between the last two physics states.
import * as THREE from 'three';
import type RAPIER from '@dimforge/rapier3d-compat';
import type { PhysicsWorld, Rapier } from '../physics/PhysicsWorld';
import { buildTrackWorld, groundY, racingLine } from '../tracks/TrackPhysics';
import { AIDriver, PERSONALITIES, RaceField, type Difficulty } from '../ai/AIDriver';
import { defaultSetup } from '../vehicles/types';
import { VehiclePhysics, type DriveSettings } from '../physics/VehiclePhysics';
import type { TrackData } from '../tracks/Track';
import type { Race, RaceResult } from '../race/Race';
import { CameraRig, type CameraMode } from '../render/CameraRig';
import type { Renderer } from '../render/Renderer';
import { TrackView } from '../render/TrackView';
import { VehicleView } from '../render/VehicleView';
import { Input } from './Input';
import { Minimap } from '../ui/Minimap';
import { Hud } from '../ui/Hud';
import type { Setup, VehicleSpec } from '../vehicles/types';
import type { EngineAudio } from '../audio/EngineAudio';

export interface LapState { cur: number; last: number; best: number; lap: number }
export interface TestRecords { t100: number; b100: number; maxLat: number }
/** AI opponents: stock cars of the given spec, all on the same physics as the player */
export interface AiOptions { count: number; level: Difficulty; spec: VehicleSpec }

const AI_PAINT = [0x2f6fd6, 0xe8e8e8, 0x1d1d20, 0xf2c21b, 0x2a9d5c, 0xe0682b, 0x8a4fd8];

export class Game {
  readonly pw: PhysicsWorld;
  readonly car: VehiclePhysics;
  readonly view: VehicleView;
  readonly cam: CameraRig;
  readonly hud: Hud;
  readonly lap: LapState = { cur: 0, last: 0, best: 0, lap: 0 };
  readonly tests: TestRecords = { t100: 0, b100: 0, maxLat: 0 };
  paused = false;
  onLap?: (time: number) => void;
  onTest?: (kind: keyof TestRecords, value: number) => void;
  private acc = 0;
  private cones: RAPIER.RigidBody[] = [];
  private trackView: TrackView;
  private lapArmed = false;
  private sectors = 0;
  private prevRel = -1;
  private t100Start = -1;
  private b100: { x: number; z: number } | null = null;
  private latHold = 0;
  private time = 0;
  private m4 = new THREE.Matrix4();
  readonly field: RaceField | null = null;
  /** every car but the player's (spatial audio) */
  readonly others: VehiclePhysics[] = [];
  readonly ai: { driver: AIDriver; car: VehiclePhysics; view: VehicleView }[] = [];
  private countdown = -1; // s to the AI start (3-2-1-GO)
  private cdShown = -1;
  race: Race | null = null;
  onFinish?: (r: RaceResult) => void;
  private reported = false;
  private views: VehicleView[] = []; // opponents' views (synced + disposed with the session)

  constructor(R: Rapier, public renderer: Renderer, public track: TrackData, spec: VehicleSpec, setup: Setup, settings: DriveSettings, hz: number, public input: Input, hudParent: HTMLElement, public audio: EngineAudio | null, camMode: CameraMode, ai?: AiOptions) {
    const built = buildTrackWorld(R, track, hz);
    const pw = (this.pw = built.pw);
    this.cones = built.cones;
    const sp = track.spawn;
    const y = (pw.groundAt(sp.x, sp.z)?.dist ?? 0);
    this.car = new VehiclePhysics(pw, spec, setup, settings, { x: sp.x, y: 500 - y + spec.cgHeight + 0.05, z: sp.z }, sp.yaw);
    this.trackView = new TrackView(track, this.cones.length);
    renderer.scene.add(this.trackView.group);
    this.view = new VehicleView(spec, this.car);
    renderer.scene.add(this.view.root);
    this.cam = new CameraRig(renderer.camera);
    this.cam.mode = camMode;
    this.hud = new Hud(hudParent);
    this.minimap = new Minimap(this.hud.root, track.path, track.closed);
    audio?.setCar(spec);
    if (ai && ai.count > 0) this.addAi(ai);
  }

  /** AI grid ahead of the player (two staggered columns), then a 3-2-1 countdown. */
  private addAi(o: AiOptions) {
    const { track, pw } = this;
    const line = racingLine(pw, track);
    const n = track.path.length;
    const field = ((this as { field: RaceField | null }).field = new RaceField(line, [this.car], track.nearest, line.pts[Math.round((track.startS / track.length) * n) % n].s));
    const s0 = track.path[track.nearest(track.spawn.x, track.spawn.z).i].s;
    for (let k = 0; k < Math.min(7, o.count); k++) {
      const i = Math.round(((s0 + 12 + k * 8) / track.length) * n) % n, p = track.path[i];
      const u = k % 2 ? -2.6 : 2.6, x = p.x + p.dz * u, z = p.z - p.dx * u;
      const car = new VehiclePhysics(pw, o.spec, defaultSetup(o.spec), { abs: true, tcs: true, esc: false, autoShift: true, autoClutch: true }, { x, y: groundY(pw, track, x, z) + o.spec.cgHeight + 0.05, z }, Math.atan2(p.dx, p.dz));
      field.add(car);
      const driver = new AIDriver(car, field, k + 1, o.level, PERSONALITIES[(k * 3 + 1) % PERSONALITIES.length], k + 1);
      const view = new VehicleView({ ...o.spec, body: { ...o.spec.body, color: AI_PAINT[k] } }, car);
      this.renderer.scene.add(view.root);
      this.ai.push({ driver, car, view });
      this.others.push(car);
    }
    pw.bodies.unshift(field, ...this.ai.map((a) => a.driver)); // they read the field and set inputs before the cars step
    field.focus = this.car.pos; // far-away AI simulate with fewer substeps
    this.countdown = 3;
  }

  /** Another car on the same physics (race opponents); the caller drives its inputs. */
  addCar(spec: VehicleSpec, setup: Setup, settings: DriveSettings, x: number, z: number, yaw: number, color: number, y?: number) {
    const car = new VehiclePhysics(this.pw, spec, setup, settings, { x, y: groundY(this.pw, this.track, x, z, y) + spec.cgHeight + 0.05, z }, yaw);
    const view = new VehicleView({ ...spec, body: { ...spec.body, color } }, car);
    this.renderer.scene.add(view.root);
    this.views.push(view);
    this.others.push(car);
    return car;
  }

  /** Put the player at a grid slot / lane. */
  place(x: number, z: number, yaw: number, y?: number) {
    this.car.reset({ x, y: groundY(this.pw, this.track, x, z, y) + this.car.spec.cgHeight + 0.05, z }, yaw);
    this.view.sync(1);
  }

  dispose() {
    this.race?.dispose();
    this.renderer.scene.remove(this.trackView.group, this.view.root, ...this.ai.map((a) => a.view.root), ...this.views.map((v) => v.root));
    this.hud.root.remove();
    this.pw.world.free();
  }

  /** Put the car back on the circuit at the nearest point, facing along it. */
  resetCar() {
    const { i, d } = this.track.nearest(this.car.pos.x, this.car.pos.z, this.car.pos.y);
    const p = this.track.path[i];
    const onPad = this.track.kind === 'test' && d > 30;
    const x = onPad ? this.car.pos.x : p.x, z = onPad ? this.car.pos.z : p.z;
    const yaw = onPad ? Math.atan2(2 * (this.car.rot.w * this.car.rot.y + this.car.rot.x * this.car.rot.z), 1 - 2 * (this.car.rot.y ** 2 + this.car.rot.x ** 2)) : Math.atan2(p.dx, p.dz);
    const g = this.pw.groundAt(x, z, p.y + 2.5);
    this.car.reset({ x, y: (g ? p.y + 2.5 - g.dist : p.y) + this.car.spec.cgHeight + 0.1, z }, yaw);
    this.lapArmed = false;
    this.lap.cur = 0;
  }

  private readonly minimap: Minimap;
  private stuck = 0;
  private moved = false;
  /** Back on the course after 2 s stuck against something with the throttle down, far off the
   *  course or fallen off a level. Only once the car has moved (not on the grid / at the tree). */
  private autoRecover(dt: number) {
    const car = this.car, k = this.track.kind;
    if (k === 'test' || k === 'drag') return;
    if (car.tel.speed > 5) this.moved = true;
    const { i, d } = this.track.nearest(car.pos.x, car.pos.z, car.pos.y);
    const bad = this.moved && ((car.input.throttle > 0.5 && car.tel.speed < 1.5) || d > this.track.halfWidth + 12 || car.pos.y < this.track.path[i].y - 4);
    this.stuck = bad ? this.stuck + dt : 0;
    if (this.stuck > 2) { this.stuck = 0; this.moved = false; this.resetCar(); this.hud.toast('코스 복귀', 0.9); }
  }

  frame(dtReal: number) {
    const dt = Math.min(dtReal, 0.2); // slow phones (5 fps) still run the physics in real time
    const car = this.car;
    if (!this.paused) {
      this.input.update(dt, car);
      this.acc += dt;
      let steps = 0;
      while (this.acc >= this.pw.dt && steps < 40) {
        this.pw.step();
        this.acc -= this.pw.dt;
        steps++;
        this.time += this.pw.dt;
        this.timing(this.pw.dt);
      }
      if (steps === 40) this.acc = 0; // too slow: drop time rather than spiral
    }
    const alpha = this.paused ? 1 : this.acc / this.pw.dt;
    this.view.sync(alpha);
    for (const a of this.ai) a.view.sync(alpha);
    for (const v of this.views) v.sync(alpha);
    if (this.race) {
      this.race.frame(dt);
      if (this.race.result && !this.reported) { this.reported = true; this.onFinish?.(this.race.result); }
    }
    // cones
    for (let i = 0; i < this.cones.length; i++) {
      const b = this.cones[i], t = b.translation(), r = b.rotation();
      this.m4.compose(new THREE.Vector3(t.x, t.y - 0.35, t.z), new THREE.Quaternion(r.x, r.y, r.z, r.w), new THREE.Vector3(1, 1, 1));
      this.trackView.cones.setMatrixAt(i, this.m4);
    }
    this.trackView.cones.instanceMatrix.needsUpdate = true;
    this.cam.update(this.view, dt, car.tel.speed, this.input.look, Math.min(1, Math.max(0, car.tel.lonG) * 1.2 * car.input.throttle + (car.m.drifting ? 0.7 : 0)));
    if (!this.paused) this.autoRecover(dt);
    this.renderer.follow(this.view.root.position);
    if (this.field) {
      const ord = this.field.order();
      this.hud.pos = `${ord.indexOf(0) + 1}/${ord.length}`;
    }
    this.hud.update(car, dt, this.lap, this.tests);
    this.minimap.update(car, this.others);
    this.audio?.update(car, dt, this.cam.mode === 'cockpit');
    this.audio?.others(this.others, this.renderer.camera, car.vel);
    this.renderer.adapt(dtReal);
    this.renderer.render();
  }

  private timing(dt: number) {
    if (this.race) return; // the race keeps its own clock
    const car = this.car, t = car.tel, L = this.track.length;
    if (this.countdown > -1) {
      this.countdown -= dt;
      const now = Math.max(0, Math.ceil(this.countdown));
      if (now !== this.cdShown) {
        this.cdShown = now;
        this.hud.toast(now ? String(now) : 'GO', now ? 0.9 : 1.2);
        if (!now) for (const a of this.ai) a.driver.active = true;
      }
    }
    // laps: progress along the centre line with two sector gates
    const { i, d } = this.track.nearest(car.pos.x, car.pos.z);
    if (this.lapArmed) this.lap.cur += dt;
    if (d < 25) {
      const rel = (this.track.path[i].s - this.track.startS + L) % L;
      if (this.prevRel >= 0) {
        if (rel > L / 3 && rel < L / 2) this.sectors |= 1;
        if (rel > (2 * L) / 3 && rel < L * 0.85 && this.sectors & 1) this.sectors |= 2;
        if (this.prevRel > L * 0.9 && rel < L * 0.1) {
          if (this.lapArmed && this.sectors === 3) {
            this.lap.last = this.lap.cur;
            if (!this.lap.best || this.lap.cur < this.lap.best) this.lap.best = this.lap.cur;
            this.onLap?.(this.lap.cur);
          }
          this.lapArmed = true;
          this.lap.cur = 0;
          this.lap.lap++;
          this.sectors = 0;
        }
      }
      this.prevRel = rel;
    } else this.prevRel = -1;

    // 0→100 km/h: from a standstill, timer starts when the car moves
    const kmh = t.speed * 3.6;
    if (Math.abs(kmh) < 0.5 && car.input.throttle < 0.05) this.t100Start = -2; // ready
    else if (this.t100Start === -2 && kmh > 0.5) this.t100Start = this.time;
    if (this.t100Start >= 0 && kmh >= 100) {
      const v = this.time - this.t100Start;
      this.tests.t100 = v;
      this.onTest?.('t100', v);
      this.t100Start = -1;
      this.hud.toast(`0→100 km/h  ${v.toFixed(2)} s`);
    }
    if (car.input.brake > 0.05 && car.input.throttle < 0.05 && this.b100 === null && kmh >= 100 && kmh < 104) this.b100 = { x: car.pos.x, z: car.pos.z };
    if (this.b100 && car.input.brake < 0.05) this.b100 = null;
    if (this.b100 && Math.abs(kmh) < 0.5) {
      const dd = Math.hypot(car.pos.x - this.b100.x, car.pos.z - this.b100.z);
      this.tests.b100 = dd;
      this.onTest?.('b100', dd);
      this.b100 = null;
      this.hud.toast(`100→0 km/h  ${dd.toFixed(1)} m`);
    }
    // sustained lateral g (0.5 s)
    if (Math.abs(t.latG) > this.tests.maxLat) {
      this.latHold += dt;
      if (this.latHold > 0.5) this.tests.maxLat = Math.abs(t.latG);
    } else this.latHold = 0;
  }
}
