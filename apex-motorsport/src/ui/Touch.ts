// On-screen controls for phones/tablets (landscape).
// Gas: hold it and the throttle rises to full in ~1 s; let go and it's off.
// Brake: how far up the finger is on the pedal.
// Steering (setting): slider (drag sideways from where the finger lands), buttons (◀ ▶, ramped
// like keys) or gyro (tilt the phone like a wheel; the angle when the race starts is centre).
import type { Input } from '../core/Input';
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export type SteerMode = 'slider' | 'buttons' | 'gyro';
const GAS_RAMP = 0.4; // s from touch to full throttle
const GAS_MIN = 0.12; // a tap still does something
const DEAD = 5; // ° of gyro tilt read as straight ahead (a hand is never level)

export class TouchControls {
  readonly root = document.createElement('div');
  private gyroSens = 50; // degrees of tilt for full lock
  private gyroZero: number | null = null;
  private gyroA = 0; // smoothed tilt (°)
  private gyroT = 0;
  private gyroOn = false;
  private rot = 0; // degrees the 3D view is turned back by (gyro: keeps the horizon level)

  constructor(parent: HTMLElement, private input: Input, actions: { shiftUp: () => void; shiftDown: () => void; camera: () => void; pause: () => void }) {
    this.root.className = 'touch';
    this.root.innerHTML = `
      <div class="t-steer" aria-label="조향 패드"><div class="t-knob"></div></div>
      <div class="t-arrows"><button class="t-btn t-arrow" data-k="1" aria-label="왼쪽으로 조향">◀</button><button class="t-btn t-arrow" data-k="-1" aria-label="오른쪽으로 조향">▶</button></div>
      <div class="t-gyro"><button class="t-btn t-center" aria-label="기울기 가운데 맞추기">가운데</button><div class="t-tilt"><i></i></div></div>
      <div class="t-right">
        <div class="t-col">
          <button class="t-btn t-up" aria-label="업시프트">▲</button>
          <button class="t-btn t-dn" aria-label="다운시프트">▼</button>
          <button class="t-btn t-hb" aria-label="드리프트 (핸드브레이크)">DRIFT</button>
        </div>
        <div class="t-pedal t-brake" aria-label="브레이크"><div class="t-fill"></div><span>BRAKE</span></div>
        <div class="t-pedal t-gas" aria-label="가속 (누르고 있으면 1초 만에 풀 스로틀)"><div class="t-fill"></div><span>GAS</span></div>
      </div>
      <div class="t-top">
        <button class="t-btn t-cam" aria-label="카메라">CAM</button>
        <button class="t-btn t-pause" aria-label="일시정지">II</button>
      </div>`;
    parent.append(this.root);
    // no long-press menus, text selection, magnifier or double-tap zoom: on phones those cancel the
    // pointer and the pedal lets go
    for (const ev of ['touchstart', 'touchmove'] as const) this.root.addEventListener(ev, (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
    this.root.addEventListener('contextmenu', (e) => e.preventDefault());
    const q = <T extends HTMLElement>(s: string) => this.root.querySelector(s) as T;
    // Fingers use touch events: they follow the finger from where it landed with no pointer
    // capture (some phone browsers refuse capture or cancel the pointer, and the pedal went dead).
    // A mouse uses pointer events.
    const press = (el: HTMLElement, down: (x: number, y: number) => void, up: () => void = () => {}, move?: (x: number, y: number) => void) => {
      let id: number | null = null;
      const mine = (l: TouchList) => [...l].find((t) => t.identifier === id);
      el.addEventListener('touchstart', (e) => {
        if (id !== null && mine(e.touches)) return; // already held by another finger
        const t = e.changedTouches[0];
        id = t.identifier; el.classList.add('on'); down(t.clientX, t.clientY);
      }, { passive: false });
      el.addEventListener('touchmove', (e) => { const t = mine(e.changedTouches); if (t) move?.(t.clientX, t.clientY); }, { passive: false });
      for (const ev of ['touchend', 'touchcancel'] as const) el.addEventListener(ev, (e) => {
        if (!mine(e.changedTouches)) return;
        id = null; el.classList.remove('on'); up();
      });
      el.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') return;
        e.preventDefault(); el.classList.add('on'); down(e.clientX, e.clientY);
        const mv = (ev: PointerEvent) => move?.(ev.clientX, ev.clientY);
        const end = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', end); el.classList.remove('on'); up(); };
        addEventListener('pointermove', mv); addEventListener('pointerup', end);
      });
    };
    press(q('.t-up'), actions.shiftUp);
    press(q('.t-dn'), actions.shiftDown);
    press(q('.t-cam'), actions.camera);
    press(q('.t-pause'), actions.pause);
    press(q('.t-center'), () => { this.gyroZero = null; });
    press(q('.t-hb'), () => { input.touch.handbrake = true; }, () => { input.touch.handbrake = false; });

    // steering: slider pad (drag sideways from where the finger lands)
    const pad = q('.t-steer'), knob = q('.t-knob');
    let x0 = 0;
    press(pad, (x) => { x0 = x; input.touch.steer = 0; }, () => { input.touch.steer = null; knob.style.transform = ''; }, (x) => {
      const range = Math.min(140, pad.clientWidth * 0.4);
      const v = Math.max(-1, Math.min(1, (x - x0) / range));
      input.touch.steer = -v; // drag right = steer right (negative)
      knob.style.transform = `translateX(${v * range}px)`;
    });

    // steering: buttons (a key each: Input ramps them like A/D)
    const held = new Set<number>();
    for (const b of this.root.querySelectorAll<HTMLElement>('.t-arrow')) {
      const k = Number(b.dataset.k);
      press(b, () => { held.add(k); input.touch.steerKey = k; }, () => { held.delete(k); input.touch.steerKey = held.size ? [...held][0] : 0; });
    }

    // steering: gyro (gravity in the screen plane; the angle at the start is the centre, so it
    // works in either landscape direction and on iOS, whose axes are flipped)
    const tilt = q('.t-tilt i');
    addEventListener('devicemotion', (e) => {
      if (!this.gyroOn || this.root.hidden) return;
      const g = e.accelerationIncludingGravity;
      if (!g || g.x === null || g.y === null) return;
      const a = Math.atan2(g.x, g.y) * (180 / Math.PI);
      if (this.gyroZero === null) { this.gyroZero = a; this.gyroA = 0; }
      const raw = ((a - this.gyroZero + 540) % 360) - 180;
      // hands shake: ~0.15 s smoothing, ±5° around level is straight ahead, then a gentle curve
      // (small tilts steer a little, the last part of the range a lot) up to full lock at gyroSens
      const now = e.timeStamp || performance.now(), dt = Math.min(0.1, Math.max(0, (now - this.gyroT) / 1000));
      this.gyroT = now;
      this.gyroA += (raw - this.gyroA) * (1 - Math.exp(-dt / 0.15));
      const d = this.gyroA, x = Math.min(1, Math.max(0, Math.abs(d) - DEAD) / (this.gyroSens - DEAD));
      const v = Math.sign(d) * x ** 1.3;
      input.touch.steer = v; // tilt clockwise (right) = negative = steer right
      tilt.style.transform = `translateX(${-v * 60}px)`;
      // 3D view turned back by the tilt (smoothed); no zoom: the drawn area is larger instead.
      // A clockwise tilt gives d < 0, and CSS rotate(d) then turns the picture anticlockwise.
      this.rot = clamp(d, -60, 60);
      this.level(`rotate(${this.rot.toFixed(2)}deg)`); // the renderer draws a larger area meanwhile (same scale)
    });

    // gas: rises while held
    const gas = q('.t-gas'), gasFill = gas.querySelector('.t-fill') as HTMLElement;
    let gasOn = false, g0 = 0;
    const ramp = () => {
      if (!gasOn) return;
      const v = Math.min(1, GAS_MIN + ((performance.now() - g0) / 1000 / GAS_RAMP) * (1 - GAS_MIN));
      input.touch.throttle = v;
      gasFill.style.height = `${v * 100}%`;
      requestAnimationFrame(ramp);
    };
    press(gas, () => { gasOn = true; g0 = performance.now(); ramp(); }, () => { gasOn = false; input.touch.throttle = 0; gasFill.style.height = '0'; });

    // brake: how far up the finger is on the pedal
    const p = q('.t-brake'), fill = p.querySelector('.t-fill') as HTMLElement;
    const set = (_x: number, y: number) => {
      const r = p.getBoundingClientRect();
      const v = Math.max(0.15, Math.min(1, 1 - (y - r.top) / r.height + 0.25));
      input.touch.brake = v;
      fill.style.height = `${v * 100}%`;
    };
    press(p, set, () => { input.touch.brake = 0; fill.style.height = '0'; }, set);
  }

  private level(t: string) {
    const v = document.getElementById('view');
    if (v) v.style.transform = t;
  }

  /** Tell the renderer to draw the larger area (gyro steering on and the controls showing). */
  private expand(on: boolean) {
    const v = document.getElementById('view');
    if (!v || (v.dataset.gyro === '1') === on) return;
    v.dataset.gyro = on ? '1' : '';
    dispatchEvent(new Event('resize'));
  }

  /** Steering mode and gyro sensitivity (degrees of tilt for full lock). */
  setSteer(mode: SteerMode, sens: number) {
    this.gyroSens = sens;
    this.gyroOn = mode === 'gyro';
    this.gyroZero = null;
    if (!this.gyroOn) { this.rot = 0; this.level(''); }
    this.expand(this.gyroOn && !this.root.hidden);
    this.root.dataset.steer = mode;
    this.input.touch.steer = null;
    this.input.touch.steerKey = 0;
  }

  show(on: boolean) {
    this.root.hidden = !on;
    this.expand(on && this.gyroOn);
    if (on) this.gyroZero = null; // re-centre at the start of every drive
    else { this.input.touch.steer = null; this.input.touch.steerKey = 0; this.rot = 0; this.level(''); }
  }
}

/** iOS asks for motion access from a tap; call this from the click that picks gyro / starts a race. */
export async function askMotion(): Promise<boolean> {
  const DME = (globalThis as unknown as { DeviceMotionEvent?: { requestPermission?: () => Promise<string> } }).DeviceMotionEvent;
  if (!DME) return false;
  if (typeof DME.requestPermission !== 'function') return true;
  try { return (await DME.requestPermission()) === 'granted'; } catch { return false; }
}
