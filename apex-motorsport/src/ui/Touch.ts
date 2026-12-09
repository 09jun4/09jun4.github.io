// On-screen controls for phones/tablets (landscape).
// Gas: hold it and the throttle rises to full in ~1 s; let go and it's off.
// Brake: how far up the finger is on the pedal.
// Steering (setting): slider (drag sideways from where the finger lands), buttons (◀ ▶, ramped
// like keys) or gyro (tilt the phone like a wheel; the angle when the race starts is centre).
import type { Input } from '../core/Input';

export type SteerMode = 'slider' | 'buttons' | 'gyro';
const GAS_RAMP = 1.0; // s from touch to full throttle
const GAS_MIN = 0.12; // a tap still does something

export class TouchControls {
  readonly root = document.createElement('div');
  private gyroSens = 30; // degrees of tilt for full lock
  private gyroZero: number | null = null;
  private gyroOn = false;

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
          <button class="t-btn t-hb" aria-label="핸드브레이크">HB</button>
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
    const tap = (s: string, fn: () => void) => q(s).addEventListener('pointerdown', (e) => { e.preventDefault(); fn(); });
    tap('.t-up', actions.shiftUp);
    tap('.t-dn', actions.shiftDown);
    tap('.t-cam', actions.camera);
    tap('.t-pause', actions.pause);
    tap('.t-center', () => { this.gyroZero = null; });
    const hold = (el: HTMLElement, on: () => void, off: () => void) => {
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('on'); on(); });
      for (const ev of ['pointerup', 'pointercancel']) el.addEventListener(ev, () => { el.classList.remove('on'); off(); });
    };
    hold(q('.t-hb'), () => { input.touch.handbrake = true; }, () => { input.touch.handbrake = false; });

    // steering: slider pad
    const pad = q('.t-steer'), knob = q('.t-knob');
    let sid = -1, x0 = 0;
    pad.addEventListener('pointerdown', (e) => { e.preventDefault(); sid = e.pointerId; x0 = e.clientX; pad.setPointerCapture(sid); input.touch.steer = 0; });
    pad.addEventListener('pointermove', (e) => {
      if (e.pointerId !== sid) return;
      const range = Math.min(140, pad.clientWidth * 0.4);
      const v = Math.max(-1, Math.min(1, (e.clientX - x0) / range));
      input.touch.steer = -v; // drag right = steer right (negative)
      knob.style.transform = `translateX(${v * range}px)`;
    });
    const endSteer = (e: PointerEvent) => { if (e.pointerId !== sid) return; sid = -1; input.touch.steer = null; knob.style.transform = ''; };
    pad.addEventListener('pointerup', endSteer);
    pad.addEventListener('pointercancel', endSteer);

    // steering: buttons (a key each: Input ramps them like A/D)
    const held = new Set<number>();
    for (const b of this.root.querySelectorAll<HTMLElement>('.t-arrow')) {
      const k = Number(b.dataset.k);
      hold(b, () => { held.add(k); input.touch.steerKey = k; }, () => { held.delete(k); input.touch.steerKey = held.size ? [...held][0] : 0; });
    }

    // steering: gyro (gravity in the screen plane; the angle at the start is the centre, so it
    // works in either landscape direction and on iOS, whose axes are flipped)
    const tilt = q('.t-tilt i');
    addEventListener('devicemotion', (e) => {
      if (!this.gyroOn || this.root.hidden) return;
      const g = e.accelerationIncludingGravity;
      if (!g || g.x === null || g.y === null) return;
      const a = Math.atan2(g.x, g.y) * (180 / Math.PI);
      if (this.gyroZero === null) this.gyroZero = a;
      let d = a - this.gyroZero;
      d = ((d + 540) % 360) - 180;
      const v = Math.max(-1, Math.min(1, d / this.gyroSens));
      input.touch.steer = v; // tilt clockwise (right) = negative = steer right
      tilt.style.transform = `translateX(${-v * 60}px)`;
    });

    // gas: rises while held
    const gas = q('.t-gas'), gasFill = gas.querySelector('.t-fill') as HTMLElement;
    let gid = -1, g0 = 0;
    const ramp = () => {
      if (gid < 0) return;
      const v = Math.min(1, GAS_MIN + ((performance.now() - g0) / 1000 / GAS_RAMP) * (1 - GAS_MIN));
      input.touch.throttle = v;
      gasFill.style.height = `${v * 100}%`;
      requestAnimationFrame(ramp);
    };
    gas.addEventListener('pointerdown', (e) => { e.preventDefault(); gid = e.pointerId; gas.setPointerCapture(gid); g0 = performance.now(); ramp(); });
    const gasEnd = (e: PointerEvent) => { if (e.pointerId !== gid) return; gid = -1; input.touch.throttle = 0; gasFill.style.height = '0'; };
    gas.addEventListener('pointerup', gasEnd);
    gas.addEventListener('pointercancel', gasEnd);

    // brake: position on the pedal
    const p = q('.t-brake'), fill = p.querySelector('.t-fill') as HTMLElement;
    let pid = -1;
    const set = (e: PointerEvent) => {
      const r = p.getBoundingClientRect();
      const v = Math.max(0.15, Math.min(1, 1 - (e.clientY - r.top) / r.height + 0.25));
      input.touch.brake = v;
      fill.style.height = `${v * 100}%`;
    };
    p.addEventListener('pointerdown', (e) => { e.preventDefault(); pid = e.pointerId; p.setPointerCapture(pid); set(e); });
    p.addEventListener('pointermove', (e) => { if (e.pointerId === pid) set(e); });
    const end = (e: PointerEvent) => { if (e.pointerId !== pid) return; pid = -1; input.touch.brake = 0; fill.style.height = '0'; };
    p.addEventListener('pointerup', end);
    p.addEventListener('pointercancel', end);
  }

  /** Steering mode and gyro sensitivity (degrees of tilt for full lock). */
  setSteer(mode: SteerMode, sens: number) {
    this.gyroSens = sens;
    this.gyroOn = mode === 'gyro';
    this.gyroZero = null;
    this.root.dataset.steer = mode;
    this.input.touch.steer = null;
    this.input.touch.steerKey = 0;
  }

  show(on: boolean) {
    this.root.hidden = !on;
    if (on) this.gyroZero = null; // re-centre at the start of every drive
    else { this.input.touch.steer = null; this.input.touch.steerKey = 0; }
  }
}

/** iOS asks for motion access from a tap; call this from the click that picks gyro / starts a race. */
export async function askMotion(): Promise<boolean> {
  const DME = (globalThis as unknown as { DeviceMotionEvent?: { requestPermission?: () => Promise<string> } }).DeviceMotionEvent;
  if (!DME) return false;
  if (typeof DME.requestPermission !== 'function') return true;
  try { return (await DME.requestPermission()) === 'granted'; } catch { return false; }
}
