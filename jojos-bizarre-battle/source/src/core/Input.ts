/**
 * 입력 통합: PC(키보드·마우스)와 모바일(가상 조이스틱·버튼·터치 드래그)을 같은 "행동"으로 바꿔요.
 * 키 배치는 KEYMAP 데이터로 분리해 나중에 바꿀 수 있어요.
 */
export type Act = 'light' | 'heavy' | 'dodge' | 'guard' | 'parry' | 'stand' | 'skill1' | 'skill2' | 'skill3' | 'skill4' | 'ult' | 'lock' | 'pause' | 'jump';

export const KEYMAP: Record<string, Act> = {
  Space: 'dodge', ShiftLeft: 'guard', ShiftRight: 'guard', KeyQ: 'parry', KeyE: 'stand',
  Digit1: 'skill1', Digit2: 'skill2', Digit3: 'skill3', Digit4: 'skill4', KeyR: 'ult', Tab: 'lock', Escape: 'pause',
  KeyF: 'jump', KeyJ: 'light', KeyK: 'heavy',
};
export const MOUSEMAP: Record<number, Act> = { 0: 'light', 2: 'heavy' };

export class Input {
  move = { x: 0, y: 0 };           // x: 오른쪽, y: 앞쪽
  look = { x: 0, y: 0 };           // 이번 프레임 카메라 회전량
  held = new Set<Act>();
  private pressed = new Set<Act>();
  private keys = new Set<string>();
  tapPoint: { x: number; y: number } | null = null; // 모바일: 적을 터치해 락온
  touchMode = false;
  enabled = true;
  pointerLocked = false;

  constructor(private el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      const a = KEYMAP[e.code];
      if (a) { this.down(a); if (a === 'lock' || a === 'dodge') e.preventDefault(); }
    });
    addEventListener('keyup', (e) => { this.keys.delete(e.code); const a = KEYMAP[e.code]; if (a) this.up(a); });
    addEventListener('blur', () => { this.keys.clear(); this.held.clear(); });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('mousedown', (e) => {
      if (this.touchMode) return;
      if (!this.pointerLocked && this.enabled) { el.requestPointerLock?.(); }
      const a = MOUSEMAP[e.button]; if (a && this.enabled) this.down(a);
    });
    addEventListener('mouseup', (e) => { const a = MOUSEMAP[e.button]; if (a) this.up(a); });
    addEventListener('mousemove', (e) => { if (this.pointerLocked) { this.look.x += e.movementX * 0.0025; this.look.y += e.movementY * 0.0025; } });
    document.addEventListener('pointerlockchange', () => { this.pointerLocked = document.pointerLockElement === el; });
    el.addEventListener('wheel', (e) => { this.zoom += Math.sign(e.deltaY) * 0.5; }, { passive: true });
    // 오른쪽 화면 드래그 = 카메라, 짧은 탭 = 락온 시도
    const drags = new Map<number, { x: number; y: number; sx: number; sy: number; t: number }>();
    el.addEventListener('touchstart', (e) => {
      this.touchMode = true;
      for (const t of Array.from(e.changedTouches)) drags.set(t.identifier, { x: t.clientX, y: t.clientY, sx: t.clientX, sy: t.clientY, t: performance.now() });
    }, { passive: true });
    el.addEventListener('touchmove', (e) => {
      for (const t of Array.from(e.changedTouches)) {
        const d = drags.get(t.identifier); if (!d) continue;
        this.look.x += (t.clientX - d.x) * 0.006; this.look.y += (t.clientY - d.y) * 0.006;
        d.x = t.clientX; d.y = t.clientY;
      }
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      for (const t of Array.from(e.changedTouches)) {
        const d = drags.get(t.identifier); drags.delete(t.identifier);
        if (d && performance.now() - d.t < 250 && Math.hypot(t.clientX - d.sx, t.clientY - d.sy) < 12) this.tapPoint = { x: t.clientX, y: t.clientY };
      }
    }, { passive: true });
  }
  zoom = 0;

  down(a: Act) { if (!this.held.has(a)) this.pressed.add(a); this.held.add(a); }
  up(a: Act) { this.held.delete(a); }
  /** 이번 프레임에 새로 눌렸는지(한 번만 true) */
  take(a: Act) { const p = this.pressed.has(a); this.pressed.delete(a); return p; }
  peek(a: Act) { return this.pressed.has(a); }
  isHeld(a: Act) { return this.held.has(a); }

  /** 키보드 이동 + 조이스틱 값 합치기 */
  joy = { x: 0, y: 0 };
  poll() {
    const k = this.keys;
    let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let y = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    x += this.joy.x; y += this.joy.y;
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    this.move.x = x; this.move.y = y;
  }
  endFrame() { this.look.x = this.look.y = 0; this.pressed.clear(); this.tapPoint = null; this.zoom = 0; }
  clear() { this.pressed.clear(); this.held.clear(); this.joy.x = this.joy.y = 0; }
}
