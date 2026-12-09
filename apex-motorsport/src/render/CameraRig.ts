// Chase / cockpit / hood / bumper cameras with smooth transitions.
import * as THREE from 'three';
import type { VehicleView } from './VehicleView';

export const CAMERA_MODES = ['chase', 'cockpit', 'hood', 'bumper'] as const;
export type CameraMode = (typeof CAMERA_MODES)[number];
export const CAMERA_LABEL: Record<CameraMode, string> = { chase: '3인칭', cockpit: '콕핏', hood: '후드', bumper: '범퍼' };

const v = new THREE.Vector3(), v2 = new THREE.Vector3(), fw = new THREE.Vector3(), q = new THREE.Quaternion(), m = new THREE.Matrix4();
const UP = new THREE.Vector3(0, 1, 0);

export class CameraRig {
  mode: CameraMode = 'chase';
  private chasePos = new THREE.Vector3();
  private chaseInit = false;
  private blend = 1; // 0 → 1 while transitioning
  private fromPos = new THREE.Vector3();
  private fromQuat = new THREE.Quaternion();
  private fromFov = 60;
  private headRoll = 0;
  private lookYaw = 0;

  constructor(public camera: THREE.PerspectiveCamera) {}

  set(mode: CameraMode) {
    if (mode === this.mode) return;
    this.fromPos.copy(this.camera.position);
    this.fromQuat.copy(this.camera.quaternion);
    this.fromFov = this.camera.fov;
    this.blend = 0;
    this.mode = mode;
  }

  next() {
    this.set(CAMERA_MODES[(CAMERA_MODES.indexOf(this.mode) + 1) % CAMERA_MODES.length]);
  }

  /** look: −1..1 glance left/right (cockpit/hood). */
  private rumble = 0;
  private t = 0;

  /** rumble: 0..1 hard acceleration / drift (shake + the chase camera falls back) */
  update(view: VehicleView, dt: number, speed: number, look = 0, rumble = 0) {
    this.t += dt;
    this.rumble += (rumble - this.rumble) * Math.min(1, dt * 5);
    const cam = this.camera;
    const root = view.root;
    const s = view.spec;
    let fov = 60;
    const pos = new THREE.Vector3(), quat = new THREE.Quaternion();
    this.lookYaw += (look * 1.2 - this.lookYaw) * Math.min(1, dt * 6);
    view.setCockpit(this.mode === 'cockpit');
    if (this.mode === 'chase') {
      // Spring-follow behind the car's velocity-blended heading, stay level with the horizon.
      const fwd = fw.set(0, 0, 1).applyQuaternion(root.quaternion);
      fwd.y = 0;
      fwd.normalize();
      const dist = 5.6 + s.body.length * 0.25 + this.rumble * 0.9, height = 1.7 + s.body.height * 0.35;
      const target = v2.copy(root.position).addScaledVector(fwd, -dist).addScaledVector(UP, height);
      if (!this.chaseInit) { this.chasePos.copy(target); this.chaseInit = true; }
      const k = 1 - Math.exp(-dt * 7);
      this.chasePos.lerp(target, k);
      // keep a minimum distance so the lag never puts the camera inside the car
      const off = v.copy(this.chasePos).sub(root.position);
      if (off.length() < dist * 0.85) off.setLength(dist * 0.85);
      pos.copy(root.position).add(off);
      const look = v.copy(root.position).addScaledVector(UP, 0.9).addScaledVector(fwd, 2.5);
      m.lookAt(pos, look, UP);
      quat.setFromRotationMatrix(m);
      fov = 58;
    } else {
      const eye = this.mode === 'hood' ? view.hoodLocal() : this.mode === 'bumper' ? view.bumperLocal() : view.eyeLocal();
      pos.copy(eye).applyQuaternion(root.quaternion).add(root.position);
      // head partly counters body roll (the neck keeps the horizon steadier)
      const e = new THREE.Euler().setFromQuaternion(root.quaternion, 'YXZ');
      this.headRoll += (e.z * 0.45 - this.headRoll) * Math.min(1, dt * 8);
      quat.copy(root.quaternion);
      q.setFromAxisAngle(v.set(0, 0, 1), -this.headRoll);
      quat.multiply(q);
      q.setFromAxisAngle(v.set(0, 1, 0), Math.PI + this.lookYaw); // three cameras look down −Z
      quat.multiply(q);
      q.setFromAxisAngle(v.set(1, 0, 0), -0.06); // slight downward gaze, like a seated driver
      quat.multiply(q);
      fov = this.mode === 'cockpit' ? 68 : 64;
    }
    fov += Math.min(24, Math.max(0, speed) * 0.24); // faster = wider: the road rushes in
    const a = this.rumble * (this.mode === 'chase' ? 0.045 : 0.012), t = this.t;
    pos.x += (Math.sin(t * 41) + Math.sin(t * 23.7)) * a; pos.y += (Math.sin(t * 37.3) + Math.sin(t * 19.1)) * a;
    if (this.blend < 1) {
      this.blend = Math.min(1, this.blend + dt / 0.4);
      const t = this.blend * this.blend * (3 - 2 * this.blend);
      pos.lerpVectors(this.fromPos, pos, t);
      quat.slerpQuaternions(this.fromQuat, quat, t);
      fov = this.fromFov + (fov - this.fromFov) * t;
    }
    cam.position.copy(pos);
    cam.quaternion.copy(quat);
    const near = this.mode === 'chase' ? 0.2 : 0.05;
    if (Math.abs(cam.fov - fov) > 0.01 || cam.near !== near) {
      cam.fov = fov;
      cam.near = near;
      cam.updateProjectionMatrix();
    }
  }
}
