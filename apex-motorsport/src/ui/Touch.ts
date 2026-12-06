// On-screen controls for phones/tablets (landscape). Analog: the steering pad
// reads the horizontal offset from where the finger landed; each pedal reads
// how far up the finger is on it.
import type { Input } from '../core/Input';

export class TouchControls {
  readonly root = document.createElement('div');

  constructor(parent: HTMLElement, input: Input, actions: { shiftUp: () => void; shiftDown: () => void; camera: () => void; pause: () => void }) {
    this.root.className = 'touch';
    this.root.innerHTML = `
      <div class="t-steer" aria-label="조향 패드"><div class="t-knob"></div></div>
      <div class="t-right">
        <div class="t-col">
          <button class="t-btn t-up" aria-label="업시프트">▲</button>
          <button class="t-btn t-dn" aria-label="다운시프트">▼</button>
          <button class="t-btn t-hb" aria-label="핸드브레이크">HB</button>
        </div>
        <div class="t-pedal t-brake" aria-label="브레이크"><div class="t-fill"></div><span>BRAKE</span></div>
        <div class="t-pedal t-gas" aria-label="가속"><div class="t-fill"></div><span>GAS</span></div>
      </div>
      <div class="t-top">
        <button class="t-btn t-cam" aria-label="카메라">CAM</button>
        <button class="t-btn t-pause" aria-label="일시정지">II</button>
      </div>`;
    parent.append(this.root);
    const q = <T extends HTMLElement>(s: string) => this.root.querySelector(s) as T;
    const tap = (s: string, fn: () => void) => q(s).addEventListener('pointerdown', (e) => { e.preventDefault(); fn(); });
    tap('.t-up', actions.shiftUp);
    tap('.t-dn', actions.shiftDown);
    tap('.t-cam', actions.camera);
    tap('.t-pause', actions.pause);
    const hb = q('.t-hb');
    hb.addEventListener('pointerdown', (e) => { e.preventDefault(); input.touch.handbrake = true; hb.classList.add('on'); });
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) hb.addEventListener(ev, () => { input.touch.handbrake = false; hb.classList.remove('on'); });

    // steering pad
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

    // pedals
    for (const [sel, key] of [['.t-gas', 'throttle'], ['.t-brake', 'brake']] as const) {
      const p = q(sel), fill = p.querySelector('.t-fill') as HTMLElement;
      let pid = -1;
      const set = (e: PointerEvent) => {
        const r = p.getBoundingClientRect();
        const v = Math.max(0.15, Math.min(1, 1 - (e.clientY - r.top) / r.height + 0.25));
        input.touch[key] = v;
        fill.style.height = `${v * 100}%`;
      };
      p.addEventListener('pointerdown', (e) => { e.preventDefault(); pid = e.pointerId; p.setPointerCapture(pid); set(e); });
      p.addEventListener('pointermove', (e) => { if (e.pointerId === pid) set(e); });
      const end = (e: PointerEvent) => { if (e.pointerId !== pid) return; pid = -1; input.touch[key] = 0; fill.style.height = '0'; };
      p.addEventListener('pointerup', end);
      p.addEventListener('pointercancel', end);
    }
  }

  show(on: boolean) {
    this.root.hidden = !on;
  }
}
