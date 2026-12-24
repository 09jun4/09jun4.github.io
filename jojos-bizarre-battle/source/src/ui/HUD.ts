import * as THREE from 'three';
import { Fighter } from '../characters/Fighter';
import type { Battle } from '../modes/Battle';
import { Input, Act } from '../core/Input';
import { audio } from '../core/Audio';

/**
 * 전투 HUD(작고 간결하게) + 모바일 조작(가상 조이스틱·버튼).
 * 기술 버튼은 캐릭터의 기술 수만큼 동적으로 만들어요.
 */
const hex = (n: number) => '#' + n.toString(16).padStart(6, '0');
const el = (tag: string, cls: string, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };

export class HUD {
  root: HTMLElement;
  private p!: Fighter;
  private battle!: Battle;
  private hp!: HTMLElement; private hpLag!: HTMLElement; private res!: HTMLElement; private ult!: HTMLElement; private ultBtn: HTMLElement | null = null;
  private boss!: HTMLElement; private bossFill!: HTMLElement; private bossName!: HTMLElement;
  private combo!: HTMLElement;
  private skillEls: HTMLElement[] = [];
  private bars = new Map<Fighter, HTMLElement>();
  private reticle!: HTMLElement;
  private lagW = 1;
  touch = false;
  onPause: () => void = () => {};

  constructor(parent: HTMLElement, public input: Input) {
    this.root = el('div', 'hud');
    parent.appendChild(this.root);
  }

  setup(p: Fighter, b: Battle) {
    this.p = p; this.battle = b;
    this.root.innerHTML = '';
    this.bars.clear();
    this.touch = this.input.touchMode || matchMedia('(pointer:coarse)').matches;
    this.root.classList.toggle('touch', this.touch);
    const top = el('div', 'hud-top');
    top.innerHTML = `
      <div class="hud-player">
        <div class="hud-name">${p.def.name}<small>Lv.${p.level}</small></div>
        <div class="bar hp"><i class="lag"></i><i class="fill"></i></div>
        <div class="bar res"><i class="fill" style="background:${hex(p.def.resource.color)}"></i><span>${p.def.resource.name}</span></div>
        <div class="bar ult"><i class="fill"></i><span>ULT</span></div>
      </div>
      <button class="hud-pause" aria-label="일시정지">II</button>`;
    this.root.appendChild(top);
    this.hp = top.querySelector('.hp .fill')!; this.hpLag = top.querySelector('.hp .lag')!;
    this.res = top.querySelector('.res .fill')!; this.ult = top.querySelector('.ult .fill')!;
    top.querySelector('.hud-pause')!.addEventListener('click', () => this.onPause());
    this.boss = el('div', 'hud-boss hidden', '<div class="bn"></div><div class="bar"><i class="fill"></i></div>');
    this.bossFill = this.boss.querySelector('.fill')!; this.bossName = this.boss.querySelector('.bn')!;
    this.root.appendChild(this.boss);
    this.combo = el('div', 'hud-combo'); this.root.appendChild(this.combo);
    this.reticle = el('div', 'reticle hidden'); this.root.appendChild(this.reticle);
    this.buildButtons();
  }

  private buildButtons() {
    const p = this.p;
    const wrap = el('div', 'hud-skills');
    this.skillEls = [];
    const keyOf = ['1', '2', '3', '4'];
    p.def.skills.forEach((s, i) => {
      const b = el('button', 'skill', `<b>${s.name}</b><em>${this.touch ? '' : keyOf[i]}</em><i class="cd"></i><small>${s.cost ? s.cost : ''}</small>`);
      b.setAttribute('aria-label', s.name);
      this.bindBtn(b, ('skill' + (i + 1)) as Act);
      wrap.appendChild(b); this.skillEls.push(b);
    });
    const u = el('button', 'skill ultb', `<b>${p.def.ult.name}</b><em>${this.touch ? '' : 'R'}</em><i class="cd"></i>`);
    u.setAttribute('aria-label', '궁극기');
    this.bindBtn(u, 'ult'); wrap.appendChild(u); this.ultBtn = u;
    this.root.appendChild(wrap);

    if (this.touch) {
      const pad = el('div', 'pad');
      const mk = (cls: string, label: string, act: Act) => { const b = el('button', 'pb ' + cls, label); b.setAttribute('aria-label', label); this.bindBtn(b, act); pad.appendChild(b); return b; };
      mk('light', '약', 'light'); mk('heavy', '강', 'heavy'); mk('dodge', '회피', 'dodge');
      const g = mk('guard', '방어', 'guard');
      // 방어 버튼을 짧게 톡 누르면 패링
      g.addEventListener('pointerdown', () => this.input.down('parry'));
      mk('stand', p.stand ? '수호령' : '호흡', 'stand');
      mk('lock', '락온', 'lock');
      this.root.appendChild(pad);
      this.buildJoystick();
    } else {
      const hint = el('div', 'hud-keys', 'WASD 이동 · 좌클릭 약 · 우클릭 강 · Space 회피 · Shift 방어 · Q 패링 · E 수호령 · F 점프 · Tab 락온 · Esc 메뉴');
      this.root.appendChild(hint);
    }
  }

  private bindBtn(b: HTMLElement, act: Act) {
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); this.input.touchMode = this.input.touchMode || e.pointerType === 'touch'; this.input.down(act); b.classList.add('on'); audio.unlock(); });
    const up = (e: Event) => { e.preventDefault(); this.input.up(act); b.classList.remove('on'); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
  }

  /** 왼쪽 아래 가상 조이스틱. 왼쪽 절반 아무 곳이나 누르면 그 자리로 옮겨 와요. */
  private buildJoystick() {
    const zone = el('div', 'joy-zone');
    const base = el('div', 'joy'), knob = el('div', 'knob');
    base.appendChild(knob); zone.appendChild(base); this.root.appendChild(zone);
    const s = JSON.parse(localStorage.getItem('jbb-save') ?? '{}')?.settings ?? {};
    const home = () => { base.style.left = (s.joystickX ?? 0.22) * 100 + '%'; base.style.top = (s.joystickY ?? 0.78) * 100 + '%'; };
    home();
    let id = -1, cx = 0, cy = 0;
    zone.addEventListener('pointerdown', (e) => {
      if (id !== -1) return;
      id = e.pointerId; zone.setPointerCapture(id);
      const r = zone.getBoundingClientRect();
      cx = e.clientX; cy = e.clientY;
      base.style.left = ((cx - r.left) / r.width) * 100 + '%'; base.style.top = ((cy - r.top) / r.height) * 100 + '%';
      base.classList.add('on'); audio.unlock();
    });
    zone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const dx = e.clientX - cx, dy = e.clientY - cy, R = 50, l = Math.min(R, Math.hypot(dx, dy)), a = Math.atan2(dy, dx);
      knob.style.transform = `translate(${Math.cos(a) * l}px, ${Math.sin(a) * l}px)`;
      this.input.joy.x = (Math.cos(a) * l) / R; this.input.joy.y = -(Math.sin(a) * l) / R;
    });
    const end = (e: PointerEvent) => { if (e.pointerId !== id) return; id = -1; knob.style.transform = ''; this.input.joy.x = this.input.joy.y = 0; base.classList.remove('on'); home(); };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  }

  update(dt: number) {
    const p = this.p, b = this.battle;
    const r = Math.max(0, p.hp / p.maxHp);
    this.hp.style.width = r * 100 + '%';
    this.lagW += (r - this.lagW) * Math.min(1, dt * 2.5);
    if (this.lagW < r) this.lagW = r;
    this.hpLag.style.width = this.lagW * 100 + '%';
    this.hp.classList.toggle('low', r < 0.3);
    this.res.style.width = (p.res / p.def.resource.max) * 100 + '%';
    this.ult.style.width = p.ult + '%';
    this.ult.parentElement!.classList.toggle('full', p.ult >= 100);
    this.ultBtn?.classList.toggle('ready', p.ult >= 100);
    p.def.skills.forEach((s, i) => {
      const cd = p.cds[s.id] ?? 0, e = this.skillEls[i];
      (e.querySelector('.cd') as HTMLElement).style.height = (cd > 0 ? (cd / s.cd) * 100 : 0) + '%';
      e.classList.toggle('nores', p.res < s.cost);
    });
    (this.ultBtn!.querySelector('.cd') as HTMLElement).style.height = (100 - p.ult) + '%';
    // 콤보
    if (p.stats.combo >= 2) { this.combo.innerHTML = `<b>${p.stats.combo}</b> HIT`; this.combo.classList.add('on'); } else this.combo.classList.remove('on');
    // 보스 체력
    const boss = b.world.fighters.find((f) => f.def.kind === 'boss' && f.team === 'enemy' && (f.alive || f.removeT < 2));
    this.boss.classList.toggle('hidden', !boss);
    if (boss) {
      this.bossName.textContent = `${boss.def.name}${boss.def.phases ? '  ' + '◆'.repeat(boss.phase + 1) + '◇'.repeat(boss.def.phases.length - boss.phase) : ''}`;
      this.bossFill.style.width = Math.max(0, boss.hp / boss.maxHp) * 100 + '%';
    }
    // 적 머리 위 체력바
    for (const f of b.world.fighters) {
      if (f.team !== 'enemy' || f.def.kind === 'boss') continue;
      let bar = this.bars.get(f);
      if (!bar) { bar = el('div', 'ebar', '<i></i>'); this.root.appendChild(bar); this.bars.set(f, bar); }
      const s = b.toScreen(f.pos.clone().setY(f.pos.y + f.height + 0.35));
      if (!s || !f.alive) { bar.style.display = 'none'; continue; }
      bar.style.display = '';
      bar.style.transform = `translate(${s.x - 30}px, ${s.y}px)`;
      (bar.firstChild as HTMLElement).style.width = (f.hp / f.maxHp) * 100 + '%';
      const st = f.status;
      bar.dataset.s = st.stun || st.seal ? '기절' : st.confuse ? '혼란' : st.freeze ? '동결' : st.overload ? '폭주' : st.root ? '속박' : '';
    }
    for (const [f, bar] of this.bars) if (!b.world.fighters.includes(f)) { bar.remove(); this.bars.delete(f); }
    // 락온 표시
    const t = p.lockOn && p.target?.alive ? p.target : null;
    this.reticle.classList.toggle('hidden', !t);
    if (t) { const s = b.toScreen(t.pos.clone().setY(t.pos.y + t.height * 0.55)); if (s) this.reticle.style.transform = `translate(${s.x}px, ${s.y}px)`; }
  }

  banner(text: string, sub = '') {
    const e = el('div', 'banner', `<b>${text}</b>${sub ? `<span>${sub}</span>` : ''}`);
    this.root.appendChild(e); setTimeout(() => e.remove(), 2200);
  }
  story(text: string) {
    if (!text) return;
    const e = el('div', 'story', text);
    this.root.appendChild(e); setTimeout(() => e.remove(), 4200);
  }
  bossIntro(name: string, title: string, line: string) {
    const e = el('div', 'boss-intro', `<div class="bi-title">${title}</div><div class="bi-name">${name}</div>${line ? `<div class="bi-line">「${line}」</div>` : ''}`);
    this.root.appendChild(e); setTimeout(() => e.remove(), 3300);
  }
  /** 궁극기: 만화 패널 컷인 */
  mangaPanels(f: Fighter, kind: string) {
    const c = hex(f.def.hitColor);
    const e = el('div', 'manga', `
      <div class="mp p1" style="--c:${c}"><span>${f.def.name}</span></div>
      <div class="mp p2" style="--c:${c}"><span>${f.def.stand ? f.def.stand.name : '호흡'}</span></div>
      <div class="mp p3" style="--c:${c}"><b>${f.def.ult.name}</b></div>`);
    e.dataset.kind = kind;
    this.root.appendChild(e); setTimeout(() => e.remove(), 1500);
  }
  hurt() { this.root.classList.remove('hurt'); void this.root.offsetWidth; this.root.classList.add('hurt'); }
  deny(i: number) {
    const e = i < 0 ? this.ultBtn : this.skillEls[i];
    if (!e) return;
    e.classList.remove('deny'); void e.offsetWidth; e.classList.add('deny');
  }
  clear() { this.root.innerHTML = ''; this.bars.clear(); }
}

export { THREE };
