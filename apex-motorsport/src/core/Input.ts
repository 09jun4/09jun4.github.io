// Keyboard + touch → DriverInput. Digital keys are ramped into analog values.
// The optional steering assist only shapes the *input* (rate and speed-scaled
// lock) so a keyboard can't snap to full lock at 200 km/h; physics is unchanged.
import type { DriverInput, VehiclePhysics } from '../physics/VehiclePhysics';
import { ARCADE } from '../physics/DriftModel';

export interface TouchState {
  steer: number | null; // −1..1 while a finger is on the wheel area (or the gyro is on)
  steerKey: number; // on-screen ◀ ▶ buttons: +1 left, −1 right, 0 none (ramped like keys)
  throttle: number;
  brake: number;
  handbrake: boolean;
  clutch: number; // on-screen clutch pedal 0..1
}

export const KEYMAP = {
  throttle: ['KeyW', 'ArrowUp'],
  brake: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
  handbrake: ['Space'],
  clutch: ['KeyZ'],
  shiftUp: ['ShiftLeft', 'ShiftRight', 'KeyE'],
  shiftDown: ['ControlLeft', 'ControlRight', 'KeyQ'],
  camera: ['KeyC'],
  pause: ['Escape', 'KeyP'],
  reset: ['KeyR'],
  telemetry: ['KeyT'],
  lookLeft: ['Comma'],
  lookRight: ['Period'],
};
type Action = keyof typeof KEYMAP;

export class Input {
  private down = new Set<string>();
  private pressed = new Set<Action>();
  readonly touch: TouchState = { steer: null, steerKey: 0, throttle: 0, brake: 0, handbrake: false, clutch: 0 };
  steeringAssist = true;
  private steer = 0;
  private thr = 0;
  private brk = 0;
  private clu = 0;
  look = 0;

  constructor(target: Window) {
    target.addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement)?.closest?.('input, select, textarea, button')) return;
      const a = this.actionOf(e.code);
      if (!a) return;
      e.preventDefault();
      if (!this.down.has(e.code)) this.pressed.add(a);
      this.down.add(e.code);
    });
    target.addEventListener('keyup', (e) => this.down.delete(e.code));
    target.addEventListener('blur', () => this.down.clear());
  }

  private actionOf(code: string): Action | null {
    for (const a in KEYMAP) if ((KEYMAP[a as Action] as string[]).includes(code)) return a as Action;
    return null;
  }

  held(a: Action) {
    return KEYMAP[a].some((k) => this.down.has(k));
  }

  /** True once per key press. */
  take(a: Action) {
    const p = this.pressed.has(a);
    this.pressed.delete(a);
    return p;
  }

  update(dt: number, car: VehiclePhysics) {
    const inp: DriverInput = car.input;
    const s = car.spec;
    // pedals
    const kT = this.held('throttle') ? 1 : 0, kB = this.held('brake') ? 1 : 0;
    this.thr = kT ? Math.min(1, this.thr + dt / 0.4) : Math.max(0, this.thr - dt / 0.15); // full throttle in 0.4 s
    this.brk += (kB - this.brk) * Math.min(1, dt / (kB ? 0.1 : 0.05));
    inp.throttle = Math.max(this.thr, this.touch.throttle);
    inp.brake = Math.max(this.brk, this.touch.brake);
    inp.handbrake = this.held('handbrake') || this.touch.handbrake ? 1 : 0;
    // clutch key: pressed fast, let out over ~0.3 s (a key can't feather a launch the way a foot can)
    const kC = this.held('clutch') ? 1 : 0;
    this.clu += (kC - this.clu) * Math.min(1, dt / (kC ? 0.04 : 0.3));
    inp.clutch = Math.max(this.clu, this.touch.clutch);
    if (this.take('shiftUp')) inp.shiftUp = true;
    if (this.take('shiftDown')) inp.shiftDown = true;

    // steering
    const v = Math.abs(car.tel.speed);
    let lim = 1;
    // handbrake / drifting: full lock and a quicker hand (the drift turns harder than grip)
    const drift = this.held('handbrake') || this.touch.handbrake || car.m.drifting === 1;
    if (this.steeringAssist && !ARCADE && v > 8 && !drift) { // arcade physics already scales full lock to the grip
      // road-wheel angle that uses the available grip on this car + a peak slip margin
      const full = (s.steering.wheelLock / car.setup.steeringRatio) * (Math.PI / 180);
      const need = (s.wheelbase * s.front.tire.mu * 9.81) / (v * v) + ((s.front.tire.peakAngle * 1.3) * Math.PI) / 180;
      lim = Math.min(1, Math.max(0.08, need / full));
    }
    let target: number;
    if (this.touch.steer !== null) {
      target = this.touch.steer * lim;
      this.steer += (target - this.steer) * Math.min(1, dt * 18);
    } else {
      const k = (this.held('left') ? 1 : 0) - (this.held('right') ? 1 : 0) || this.touch.steerKey;
      target = k * lim;
      const rate = (k === 0 || Math.sign(k) !== Math.sign(this.steer) ? 4.5 : 2.4) * (this.steeringAssist ? 1 : 1.6) * (drift ? 2.5 : 1);
      const d = target - this.steer;
      this.steer += Math.sign(d) * Math.min(Math.abs(d), rate * dt);
    }
    inp.steer = this.steer;
    this.look = (this.held('lookLeft') ? 1 : 0) - (this.held('lookRight') ? 1 : 0);
  }
}
