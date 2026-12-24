import type { Game, Mode } from '../core/Game';
import { HEROES, BOSSES, ENEMIES, STAGES, findDef } from '../data/registry';
import { LORE } from '../data/lore';
import { FighterDef } from '../types';
import * as Save from '../core/Save';
import { audio } from '../core/Audio';
import { expToNext, LevelResult } from '../progression/Progress';
import type { BattleResult } from '../modes/Battle';
import { KEYMAP } from '../core/Input';
import type { Quality } from '../rendering/Renderer';

/**
 * 메뉴 화면들(만화책풍: 검정·흰색·강렬한 포인트 컬러).
 */
const hex = (n: number) => '#' + n.toString(16).padStart(6, '0');
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));
const statBar = (label: string, v: number, max: number) => `<div class="stat"><span>${label}</span><i><b style="width:${Math.min(100, (v / max) * 100)}%"></b></i><em>${Math.round(v)}</em></div>`;

export class Screens {
  root: HTMLElement;
  constructor(public g: Game) {
    this.root = document.createElement('div');
    this.root.className = 'screens';
    g.ui.appendChild(this.root);
  }

  clear() { this.root.innerHTML = ''; this.root.className = 'screens'; }
  private mount(cls: string, html: string) {
    this.root.className = 'screens ' + cls;
    this.root.innerHTML = html;
    this.root.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => audio.play('ui')));
    return this.root;
  }
  private on(sel: string, fn: (e: HTMLElement) => void) { this.root.querySelectorAll<HTMLElement>(sel).forEach((e) => e.addEventListener('click', () => fn(e))); }

  title() {
    this.g.showIdle();
    this.mount('title', `
      <div class="burst"></div>
      <h1 class="logo"><small>JOJO'S</small>BIZARRE<br>BATTLE</h1>
      <p class="tag">등불의 혈통 · 3D 수호령 액션</p>
      <button class="press">PRESS START</button>
      <p class="note">팬 프로젝트 · 오리지널 캐릭터</p>`);
    const go = () => { audio.unlock(); audio.play('uiOk'); this.menu(); removeEventListener('keydown', key); };
    const key = (e: KeyboardEvent) => { if (e.code === 'Enter' || e.code === 'Space') go(); };
    addEventListener('keydown', key);
    this.on('.press', go);
  }

  menu() {
    this.g.showIdle();
    const s = this.g.save;
    this.mount('menu', `
      <div class="burst"></div>
      <h1 class="logo small"><small>JOJO'S</small>BIZARRE BATTLE</h1>
      <nav class="menu-list">
        <button data-go="campaign"><b>CAMPAIGN</b><span>캠페인 · ${s.campaign.cleared}/6 챕터</span></button>
        <button data-go="free"><b>FREE BATTLE</b><span>자유 전투</span></button>
        <button data-go="rush"><b>BOSS RUSH</b><span>보스 러시${s.bossRushBest ? ' · 최고 ' + s.bossRushBest + '초' : ''}</span></button>
        <button data-go="view"><b>CHARACTER</b><span>캐릭터 · 의상</span></button>
        <button data-go="ency"><b>ENCYCLOPEDIA</b><span>도감 · 관계도</span></button>
        <button data-go="settings"><b>SETTINGS</b><span>설정</span></button>
      </nav>`);
    this.on('[data-go]', (e) => {
      const go = e.dataset.go!;
      if (go === 'ency') this.encyclopedia('edmund');
      else if (go === 'settings') this.settings();
      else this.select(go as Mode);
    });
  }

  /** 캐릭터 선택(3D 모델·수호령·능력치·기술·패시브·궁극기) */
  select(mode: Mode, idx = 0) {
    const g = this.g;
    const def = HEROES[idx];
    const prog = Save.charProgress(g.save, def.id);
    const costume = prog.costume;
    g.showPreview(def, costume);
    const L = prog.lv - 1;
    const hp = def.stats.hp * (1 + 0.06 * L), atk = def.stats.atk * (1 + 0.05 * L), dfn = def.stats.def * (1 + 0.02 * L) * 100;
    const action = { campaign: '챕터 선택', free: '대전 설정', rush: '보스 러시 시작', view: '' }[mode];
    this.mount('select', `
      <header class="sel-head"><button class="back" aria-label="뒤로">◀</button><h2>${{ campaign: 'CAMPAIGN', free: 'FREE BATTLE', rush: 'BOSS RUSH', view: 'CHARACTER' }[mode]}</h2></header>
      <div class="roster">${HEROES.map((h, i) => `<button class="chip ${i === idx ? 'on' : ''}" data-i="${i}" style="--c:${hex(h.hitColor)}"><b>${h.name.split(' ')[0]}</b><small>CH.${h.chapter}</small></button>`).join('')}</div>
      <section class="sel-info" style="--c:${hex(def.hitColor)}">
        <div class="sel-title"><small>${def.title}</small><h3>${def.name}</h3><span class="lv">Lv.${prog.lv} <i><b style="width:${(prog.exp / expToNext(prog.lv)) * 100}%"></b></i></span></div>
        <p class="profile">${LORE[def.id]?.profile ?? ''}</p>
        <div class="tags"><span>${def.stand ? '수호령: ' + def.stand.name : '호흡 사용자'}</span><span>자원: ${def.resource.name}</span><span>${LORE[def.id]?.traits.split('.')[0] ?? ''}</span></div>
        ${statBar('체력', hp, 2400)}${statBar('공격', atk, 120)}${statBar('방어', dfn, 220)}${statBar('속도', def.stats.speed * 10, 70)}
        <div class="costumes"><b>의상</b>${def.costumes.map((c, i) => `<button class="cos ${i === costume ? 'on' : ''}" data-c="${i}" style="--a:${hex(c.wood)};--b:${hex(c.accent)}" aria-label="${c.name}">${c.name}</button>`).join('')}</div>
        <details open><summary>기술</summary><ul class="skills">
          ${def.skills.map((s, i) => `<li><b>${i + 1}. ${s.name}</b> <small>쿨 ${s.cd}s${s.cost ? ' · ' + def.resource.name + ' ' + s.cost : ''}</small><p>${s.desc}</p></li>`).join('')}
          <li class="ult"><b>R. ${def.ult.name}</b> <small>궁극기</small><p>${def.ult.desc}</p></li>
          <li><b>콤보</b><p>${def.combo.map((m) => m.name).join(' → ')} / 강공격: ${def.heavy.name}${def.launcher ? ' / 약 2타 뒤 강공격: ' + def.launcher.name + '(띄우기)' : ''}</p></li>
        </ul></details>
        <details><summary>패시브</summary><ul class="passives">${def.passives.map((p) => `<li class="${p.lv <= prog.lv ? 'got' : ''}"><b>Lv.${p.lv} ${p.name}</b> ${p.desc}</li>`).join('')}</ul></details>
        ${action ? `<button class="go">${action} ▶</button>` : ''}
      </section>`);
    this.on('.back', () => this.menu());
    this.on('.chip', (e) => this.select(mode, +e.dataset.i!));
    this.on('.cos', (e) => { prog.costume = +e.dataset.c!; g.persist(); this.select(mode, idx); });
    const left = (e: KeyboardEvent) => {
      if (!this.root.classList.contains('select')) { removeEventListener('keydown', left); return; }
      if (e.code === 'ArrowRight') { removeEventListener('keydown', left); this.select(mode, (idx + 1) % HEROES.length); }
      if (e.code === 'ArrowLeft') { removeEventListener('keydown', left); this.select(mode, (idx + HEROES.length - 1) % HEROES.length); }
    };
    addEventListener('keydown', left);
    this.on('.go', () => {
      audio.play('uiOk');
      if (mode === 'campaign') this.chapters(def, costume);
      else if (mode === 'free') this.freeSetup(def, costume);
      else if (mode === 'rush') this.g.bossRushStart(def, costume);
    });
  }

  chapters(def: FighterDef, costume: number) {
    this.g.showIdle();
    const cleared = this.g.save.campaign.cleared;
    this.mount('chapters', `
      <header class="sel-head"><button class="back">◀</button><h2>CAMPAIGN</h2></header>
      <div class="chapter-list">${STAGES.map((s, i) => `
        <button class="chapter ${i > cleared ? 'locked' : ''} ${i < cleared ? 'clear' : ''}" data-i="${i}" ${i > cleared ? 'disabled' : ''}>
          <small>${s.part}</small><b>${s.name}</b><span>${s.subtitle}</span><em>${i < cleared ? 'CLEAR' : i === cleared ? 'NEW' : '잠김'}</em>
        </button>`).join('')}</div>
      <p class="hint">챕터를 깨면 다음 챕터로 자동으로 이어져요.</p>`);
    this.on('.back', () => this.select('campaign', HEROES.indexOf(def)));
    this.on('.chapter', (e) => { audio.play('uiOk'); this.g.campaign(def, costume, +e.dataset.i!); });
  }

  freeSetup(def: FighterDef, costume: number) {
    this.g.showIdle();
    const f = this.g.free ??= { hero: def, costume, opp: 'ghoul', count: 2, diff: 1, stage: 'manor' };
    f.hero = def; f.costume = costume;
    const opts = [
      ['일반 적', ENEMIES.map((e) => [e.id, e.name])],
      ['보스', BOSSES.map((e) => [e.id, e.name])],
      ['영웅', HEROES.filter((h) => h.id !== def.id).map((e) => [e.id, e.name])],
    ] as const;
    this.mount('free', `
      <header class="sel-head"><button class="back">◀</button><h2>FREE BATTLE</h2></header>
      <form class="free-form">
        <label>플레이어 <b>${def.name}</b></label>
        <label for="opp">상대</label>
        <select id="opp">${opts.map(([g2, list]) => `<optgroup label="${g2}">${list.map(([id, n]) => `<option value="${id}" ${id === f.opp ? 'selected' : ''}>${n}</option>`).join('')}</optgroup>`).join('')}</select>
        <label for="cnt">적의 수 <output id="cntv">${f.count}</output></label>
        <input id="cnt" type="range" min="1" max="3" value="${f.count}">
        <label for="diff">난이도</label>
        <select id="diff">${[[0.75, '쉬움'], [1, '보통'], [1.35, '어려움'], [1.7, '악몽']].map(([v, n]) => `<option value="${v}" ${v === f.diff ? 'selected' : ''}>${n}</option>`).join('')}</select>
        <label for="arena">아레나</label>
        <select id="arena">${STAGES.map((s) => `<option value="${s.id}" ${s.id === f.stage ? 'selected' : ''}>${s.name}</option>`).join('')}</select>
        <button type="submit" class="go">전투 시작 ▶</button>
      </form>`);
    const q = <T extends HTMLElement>(s: string) => this.root.querySelector(s) as T;
    q<HTMLInputElement>('#cnt').addEventListener('input', (e) => (q('#cntv').textContent = (e.target as HTMLInputElement).value));
    this.on('.back', () => this.select('free', HEROES.indexOf(def)));
    q<HTMLFormElement>('.free-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const opp = q<HTMLSelectElement>('#opp').value;
      if (!findDef(opp)) return;
      f.opp = opp;
      f.count = Math.max(1, Math.min(3, Math.round(+q<HTMLInputElement>('#cnt').value || 1)));
      f.diff = [0.75, 1, 1.35, 1.7].includes(+q<HTMLSelectElement>('#diff').value) ? +q<HTMLSelectElement>('#diff').value : 1;
      f.stage = STAGES.some((s) => s.id === q<HTMLSelectElement>('#arena').value) ? q<HTMLSelectElement>('#arena').value : 'manor';
      audio.play('uiOk');
      this.g.freeBattle();
    });
  }

  rushPrep(hero: FighterDef, i: number, carry: { hpRatio: number; ult: number }, next: () => void, quit: () => void) {
    const b = BOSSES[i];
    this.mount('rushprep', `
      <div class="burst"></div>
      <h2>BOSS ${i + 1} / ${BOSSES.length}</h2>
      <div class="next-boss" style="--c:${hex(b.hitColor)}"><small>${b.title}</small><b>${b.name}</b><p>${LORE[b.id]?.traits ?? ''}</p></div>
      <div class="carry"><span>${hero.name}</span>${statBar('체력', carry.hpRatio * 100, 100)}${statBar('궁극기', carry.ult, 100)}<p>정비: 체력 25% 회복 후 출발해요.</p></div>
      <div class="row"><button class="go">출발 ▶</button><button class="quit">그만두기</button></div>`);
    this.on('.go', next); this.on('.quit', quit);
  }

  result(hero: FighterDef, r: BattleResult, s: { rank: string; lv: LevelResult }, o: { title: string; next?: (() => void) | null; nextLabel?: string; autoNext?: boolean; retry: () => void; back: () => void; ending?: boolean }) {
    const t = Math.round(r.time);
    this.mount('result', `
      <div class="burst"></div>
      <h2 class="res-title">${o.title}</h2>
      ${o.ending ? '<p class="ending">등불의 혈통 · 완결. 모든 챕터를 클리어했어요!</p>' : ''}
      <div class="res-grid">
        <div class="rank r${s.rank}">${s.rank}</div>
        <table>
          <tr><th>클리어 시간</th><td>${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}</td></tr>
          <tr><th>총 피해량</th><td>${Math.round(r.dealt).toLocaleString()}</td></tr>
          <tr><th>받은 피해량</th><td>${Math.round(r.taken).toLocaleString()}</td></tr>
          <tr><th>최대 콤보</th><td>${r.maxCombo}</td></tr>
          <tr><th>처치</th><td>${r.kills}</td></tr>
          <tr><th>패링 성공</th><td>${r.parries}</td></tr>
          <tr><th>회피</th><td>${r.dodges}</td></tr>
          <tr><th>획득 경험치</th><td>+${s.lv.exp}</td></tr>
          <tr><th>레벨</th><td>${s.lv.from === s.lv.to ? 'Lv.' + s.lv.to : `Lv.${s.lv.from} → <b class="up">Lv.${s.lv.to}</b>`}</td></tr>
        </table>
      </div>
      ${s.lv.unlocked.length ? `<p class="unlock">패시브 해금: ${s.lv.unlocked.map(esc).join(', ')}</p>` : ''}
      <div class="row">
        ${o.next ? `<button class="next">${o.nextLabel} ▶ <small class="auto"></small></button>` : ''}
        <button class="retry">다시 하기</button><button class="back">메뉴로</button>
      </div>`);
    if (s.lv.to > s.lv.from) audio.play('levelup');
    let timer = 0;
    if (o.next && o.autoNext) {
      let n = 8;
      const tick = () => { const a = this.root.querySelector('.auto'); if (!a) return; a.textContent = `(${n})`; if (n-- <= 0) { o.next!(); return; } timer = window.setTimeout(tick, 1000); };
      tick();
    }
    const stop = () => clearTimeout(timer);
    this.on('.next', () => { stop(); o.next!(); });
    this.on('.retry', () => { stop(); o.retry(); });
    this.on('.back', () => { stop(); o.back(); });
    void hero;
  }

  pause() {
    this.mount('pause', `<div class="pause-box"><h2>PAUSE</h2><button class="resume">계속하기</button><button class="retire">포기하고 결과 보기</button><p class="hint">${Object.entries(KEYMAP).map(([k, a]) => `${k.replace('Key', '').replace('Digit', '')}: ${a}`).join(' · ')}</p></div>`);
    this.on('.resume', () => this.g.pause());
    this.on('.retire', () => { this.clear(); this.g.retire(); });
  }

  /** 도감: 프로필·등장 챕터·관계·사건·능력·기술·수호령·전투 특징·설정 + 관계도 */
  encyclopedia(id: string) {
    this.g.showIdle();
    const all = [...HEROES, ...BOSSES];
    const d = findDef(id)!, L = LORE[id];
    const st = STAGES.find((s) => s.chapter === d.chapter);
    // 관계도(SVG): 영웅 6명은 위쪽 줄, 보스 6명은 아래쪽 줄
    const W = 600, H = 260;
    const pos = (x: FighterDef) => { const i = x.chapter - 1; return { x: 50 + i * 100, y: x.kind === 'hero' ? 60 : 200 }; };
    const edges: string[] = [];
    for (const x of all) for (const r of LORE[x.id]?.relations ?? []) {
      const y = findDef(r.id); if (!y || x.id > r.id && LORE[r.id]?.relations.some((q) => q.id === x.id)) continue;
      const a = pos(x), b = pos(y), hl = x.id === id || r.id === id;
      edges.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="${hl ? 'hl' : ''}"/>${hl ? `<text x="${(a.x + b.x) / 2}" y="${(a.y + b.y) / 2 - 4}" class="el">${esc(r.label)}</text>` : ''}`);
    }
    const nodes = all.map((x) => { const p = pos(x); return `<g class="node ${x.id === id ? 'on' : ''}" data-id="${x.id}" tabindex="0" role="button" aria-label="${x.name}"><circle cx="${p.x}" cy="${p.y}" r="24" fill="${hex(x.hitColor)}"/><text x="${p.x}" y="${p.y + (x.kind === 'hero' ? -32 : 42)}">${esc(x.name.split(' ')[0])}</text></g>`; }).join('');
    this.mount('ency', `
      <header class="sel-head"><button class="back">◀</button><h2>ENCYCLOPEDIA</h2></header>
      <svg class="relmap" viewBox="0 0 ${W} ${H}" role="img" aria-label="인물 관계도">${edges.join('')}${nodes}</svg>
      <article class="ency-body" style="--c:${hex(d.hitColor)}">
        <small>${d.kind === 'hero' ? '플레이어블' : '보스'} · ${st?.part ?? ''} ${st?.name ?? ''}</small>
        <h3>${d.name} <em>${d.title}</em></h3>
        <dl>
          <dt>프로필</dt><dd>${L.profile}</dd>
          <dt>시대</dt><dd>${L.era}</dd>
          <dt>주요 관계</dt><dd>${L.relations.map((r) => `<a href="#" data-id="${r.id}">${findDef(r.id)?.name}</a>(${r.label})`).join(', ')}</dd>
          <dt>주요 사건</dt><dd><ol>${L.events.map((e) => `<li>${e}</li>`).join('')}</ol></dd>
          <dt>능력</dt><dd>${d.stand ? `수호령 <b>${d.stand.name}</b>` : d.kind === 'hero' ? '태양 호흡(호흡 에너지)' : '고유 능력'} · 자원: ${d.resource.name}</dd>
          <dt>기술</dt><dd><ul>${d.skills.map((s) => `<li><b>${s.name}</b> — ${s.desc}</li>`).join('')}${d.kind === 'hero' ? `<li><b>${d.ult.name}</b>(궁극기) — ${d.ult.desc}</li>` : ''}</ul></dd>
          <dt>전투 특징</dt><dd>${L.traits}</dd>
          <dt>설정</dt><dd>${L.lore}</dd>
        </dl>
      </article>`);
    this.on('.back', () => this.menu());
    this.root.querySelectorAll<HTMLElement>('[data-id]').forEach((n) => {
      n.addEventListener('click', (e) => { e.preventDefault(); audio.play('ui'); this.encyclopedia(n.dataset.id!); });
      n.addEventListener('keydown', (e) => { if ((e as KeyboardEvent).key === 'Enter') this.encyclopedia(n.dataset.id!); });
    });
  }

  settings() {
    this.g.showIdle();
    const s = this.g.save.settings;
    this.mount('settings', `
      <header class="sel-head"><button class="back">◀</button><h2>SETTINGS</h2></header>
      <form class="free-form">
        <label for="q">그래픽 품질</label>
        <select id="q">${(['low', 'medium', 'high', 'ultra'] as Quality[]).map((q) => `<option value="${q}" ${q === s.quality ? 'selected' : ''}>${{ low: '낮음(모바일 절전)', medium: '보통', high: '높음', ultra: '울트라' }[q]}</option>`).join('')}</select>
        <label for="v">효과음 볼륨 <output id="vv">${Math.round(s.sfx * 100)}</output></label>
        <input id="v" type="range" min="0" max="100" value="${Math.round(s.sfx * 100)}">
        <label>PC 키 배치</label>
        <p class="keys">WASD 이동 · 마우스 카메라 · 좌클릭 약공격 · 우클릭 강공격 · Space 회피 · Shift 방어 · Q 패링 · E 수호령 · 1~4 기술 · R 궁극기 · Tab 락온 · F 점프 · Esc 메뉴</p>
        <button type="button" class="reset danger">저장 데이터 초기화</button>
        <p class="hint">진행 상황은 이 브라우저에 자동 저장돼요.</p>
      </form>`);
    const q = <T extends HTMLElement>(x: string) => this.root.querySelector(x) as T;
    q<HTMLSelectElement>('#q').addEventListener('change', (e) => { s.quality = (e.target as HTMLSelectElement).value as Quality; this.g.renderer.setQuality(s.quality); this.g.persist(); });
    q<HTMLInputElement>('#v').addEventListener('input', (e) => { s.sfx = +(e.target as HTMLInputElement).value / 100; q('#vv').textContent = String(Math.round(s.sfx * 100)); audio.setVolume(s.sfx); this.g.persist(); audio.play('ui'); });
    let armed = false;
    this.on('.reset', (e) => {
      if (!armed) { armed = true; e.textContent = '한 번 더 누르면 초기화돼요'; return; }
      this.g.save = Save.reset(); this.g.renderer.setQuality(this.g.save.settings.quality); this.settings();
    });
    this.on('.back', () => this.menu());
  }
}
