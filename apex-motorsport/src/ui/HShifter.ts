// H-pattern gear lever: drag the knob through the gate with a mouse or finger, or
// press 1–7 (0 / N = neutral, - = reverse). The lever asks; `request` decides
// (with a manual clutch it refuses unless the pedal is down).
export class HShifter {
  readonly root = document.createElement('div');
  private knob = document.createElement('div');
  private cols: number;
  private kx = 0; // knob position: column units (x) and −1..1 (y, −1 = top)
  private ky = 0;
  private drag = -1;
  private engaged = 0; // gear the lever is in (0 = neutral)
  private onKey = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement)?.closest?.('input, select, textarea')) return;
    const d = /^Digit(\d)$/.exec(e.code);
    let g: number | null = null;
    if (d) g = Number(d[1]) <= this.gears ? Number(d[1]) : null;
    if (e.code === 'KeyN' || e.code === 'Digit0') g = 0;
    if (e.code === 'Minus') g = -1;
    if (g === null) return;
    e.preventDefault();
    this.engage(g);
  };

  constructor(parent: HTMLElement, private gears: number, private request: (g: number) => boolean, big = false) {
    this.cols = Math.ceil((gears + 1) / 2);
    this.root.className = 'hshift' + (big ? ' big' : '');
    this.root.setAttribute('role', 'group');
    this.root.setAttribute('aria-label', 'H 패턴 변속 레버 (숫자 키 1–7, N 중립)');
    let gate = `<div class="hs-n"></div>`;
    for (let c = 0; c < this.cols; c++) gate += `<div class="hs-col" style="left:${this.px(c)}%"></div>`;
    for (let g = -1; g <= gears; g++) if (g) {
      const [c, top] = this.slot(g);
      gate += `<span class="hs-lab ${top ? 'top' : 'bot'}" style="left:${this.px(c)}%">${g < 0 ? 'R' : g}</span>`;
    }
    this.root.innerHTML = gate;
    this.knob.className = 'hs-knob';
    this.root.append(this.knob);
    parent.append(this.root);
    this.root.addEventListener('pointerdown', (e) => { e.preventDefault(); this.drag = e.pointerId; try { this.root.setPointerCapture(e.pointerId); } catch { /* some phone browsers refuse capture */ } this.move(e); });
    this.root.addEventListener('pointermove', (e) => { if (e.pointerId === this.drag) this.move(e); });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.drag) return;
      this.drag = -1;
      if (!this.engaged) this.ky = 0; // let go between slots: the lever springs to the neutral plane
      this.draw();
    };
    this.root.addEventListener('pointerup', end);
    this.root.addEventListener('pointercancel', end);
    addEventListener('keydown', this.onKey);
    this.kx = 0;
    this.draw();
  }

  /** column and top/bottom of a gear; reverse shares the last column (bottom) or takes its own top */
  private slot(g: number): [number, boolean] {
    if (g < 0) return this.gears % 2 ? [this.cols - 1, false] : [this.cols - 1, true];
    return [Math.floor((g - 1) / 2), g % 2 === 1];
  }
  private px(c: number) { return 12 + (76 * c) / Math.max(1, this.cols - 1); }
  private gearAt(c: number, top: boolean) {
    for (let g = -1; g <= this.gears; g++) if (g) { const [cc, t] = this.slot(g); if (cc === c && t === top) return g; }
    return 0;
  }

  private move(e: PointerEvent) {
    const r = this.root.getBoundingClientRect();
    const fx = ((e.clientX - r.left) / r.width * 100 - 12) / 76 * (this.cols - 1);
    const fy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) / 0.38));
    const col = Math.round(Math.max(0, Math.min(this.cols - 1, fx)));
    if (Math.abs(this.ky) < 0.18) {
      // in the neutral plane: slide across; drop into a column only when lined up with it
      this.kx = Math.max(0, Math.min(this.cols - 1, fx));
      if (Math.abs(fx - col) < 0.22 && Math.abs(fy) >= 0.18) { this.kx = col; this.ky = fy; }
    } else {
      this.kx = Math.round(this.kx);
      this.ky = fy;
    }
    const g = Math.abs(this.ky) > 0.8 ? this.gearAt(Math.round(this.kx), this.ky < 0) : 0;
    if (g !== this.engaged) {
      if (g && !this.request(g)) { this.ky = Math.sign(this.ky) * 0.6; this.root.classList.remove('grind'); void this.root.offsetWidth; this.root.classList.add('grind'); }
      else { if (!g && this.engaged) this.request(0); this.engaged = g; }
    }
    this.draw();
  }

  private engage(g: number) {
    if (g && !this.request(g)) { this.root.classList.remove('grind'); void this.root.offsetWidth; this.root.classList.add('grind'); return; }
    if (!g) this.request(0);
    this.show(g);
  }

  /** Put the lever where the gearbox is (sequential keys / resets move it too). */
  show(g: number) {
    if (this.drag >= 0 || g === this.engaged) return;
    this.engaged = g;
    if (g) { const [c, top] = this.slot(g); this.kx = c; this.ky = top ? -1 : 1; } else this.ky = 0;
    this.draw();
  }

  private draw() {
    this.knob.style.left = `${12 + (76 * this.kx) / Math.max(1, this.cols - 1)}%`;
    this.knob.style.top = `${50 + this.ky * 38}%`;
    this.knob.textContent = this.engaged < 0 ? 'R' : this.engaged ? String(this.engaged) : 'N';
  }

  dispose() {
    removeEventListener('keydown', this.onKey);
    this.root.remove();
  }
}
