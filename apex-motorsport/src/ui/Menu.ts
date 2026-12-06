// Main menu (car select, driving aids, settings, account) and pause menu.
import type { Cloud } from '../save/Cloud';
import { inAppBrowser } from '../save/Cloud';
import { tuned, type Settings, type Store, type Tuned } from '../save/Save';
import { VEHICLES } from '../vehicles';
import { dyno } from '../tuning/Tuning';
import { bindSetup, setupHtml } from './Garage';
import { CAMERA_LABEL, CAMERA_MODES } from '../render/CameraRig';
import { DIFF_LABEL, DIFFICULTIES } from '../ai/AIDriver';
import { EVENT_INFO, EVENTS, type EventKind } from '../race/index';
import { CIRCUITS } from '../tracks/index';

/** events that are playable in this build */
export const READY: EventKind[] = ['practice', 'drag', 'gt', 'sprint', 'drift'];

const CAT = { gt: 'GT', drag: 'DRAG', street: 'STREET' } as const;

const fmt = (t?: number) => (t ? `${Math.floor(t / 60)}:${(t % 60).toFixed(3).padStart(6, '0')}` : '—');

export class Menu {
  readonly root = document.createElement('div');
  readonly pause = document.createElement('div');
  onStart: () => void = () => {};
  onResume: () => void = () => {};
  onReset: () => void = () => {};
  onExit: () => void = () => {};
  onSettings: (s: Settings) => void = () => {};
  onGarage: () => void = () => {};
  /** The car being driven (pause menu live setup) and how to apply a change to it. */
  live: () => Tuned | null = () => null;
  onSetup: () => void = () => {};

  constructor(parent: HTMLElement, private store: Store, private cloud: Cloud) {
    this.root.className = 'menu';
    this.pause.className = 'menu pause';
    this.pause.hidden = true;
    parent.append(this.root, this.pause);
    this.render();
    this.root.addEventListener('click', (e) => this.click(e));
    this.root.addEventListener('change', (e) => this.change(e));
    this.pause.addEventListener('click', (e) => this.click(e));
    this.pause.addEventListener('change', (e) => this.change(e));
    bindSetup(this.pause, () => this.live(), () => { this.store.save(); this.onSetup(); });
  }

  private aids(s: Settings) {
    const tog = (k: keyof Settings, label: string, hint: string) =>
      `<label class="tog"><input type="checkbox" data-set="${k}" ${s[k] ? 'checked' : ''}><span>${label}</span><small>${hint}</small></label>`;
    return `<div class="aids">
      ${tog('abs', 'ABS', '바퀴 잠김 방지 — 제동 압력을 바퀴별로 풀었다 잡아요')}
      ${tog('tcs', 'TCS', '휠스핀 억제 — 엔진 점화를 줄여요')}
      ${tog('esc', 'ESC', '자세 제어 — 바퀴별 브레이크로 스핀을 막아요')}
      ${tog('autoShift', '자동 변속', '끄면 Shift/Ctrl(또는 E/Q)로 직접 변속')}
      ${tog('autoClutch', '자동 클러치', '끄면 Z 키가 클러치 페달')}
      ${tog('steeringAssist', '조향 보조', '키보드·터치 조향을 속도에 맞게 제한 (물리는 그대로)')}
    </div>`;
  }

  private settings(s: Settings) {
    return `<div class="sets">
      <label>물리 주기 <select data-set="hz"><option value="120" ${s.hz === 120 ? 'selected' : ''}>120 Hz (기본)</option><option value="240" ${s.hz === 240 ? 'selected' : ''}>240 Hz (고정밀)</option></select></label>
      <label>그래픽 <select data-set="quality"><option value="high" ${s.quality === 'high' ? 'selected' : ''}>높음</option><option value="low" ${s.quality === 'low' ? 'selected' : ''}>낮음</option></select></label>
      <label>카메라 <select data-set="camera">${CAMERA_MODES.map((m) => `<option value="${m}" ${s.camera === m ? 'selected' : ''}>${CAMERA_LABEL[m]}</option>`).join('')}</select></label>
      <label>터치 조작 <select data-set="touch"><option value="auto" ${s.touch === 'auto' ? 'selected' : ''}>자동</option><option value="on" ${s.touch === 'on' ? 'selected' : ''}>켜기</option><option value="off" ${s.touch === 'off' ? 'selected' : ''}>끄기</option></select></label>
      <label>볼륨 <input type="range" min="0" max="1" step="0.05" value="${s.volume}" data-set="volume"></label>
    </div>`;
  }

  private events(s: Settings) {
    const ev = s.event, lvl = (dis = false) => `<label>AI 난이도 <select data-set="aiLevel" ${dis ? 'disabled' : ''}>${DIFFICULTIES.map((k) => `<option value="${k}" ${s.aiLevel === k ? 'selected' : ''}>${DIFF_LABEL[k]}</option>`).join('')}</select></label>`;
    const cards = EVENTS.map((k) => {
      const ok = READY.includes(k);
      return `<button class="ev ${k === ev ? 'sel' : ''}" data-ev="${k}" aria-pressed="${k === ev}" ${ok ? '' : 'disabled'}><b>${EVENT_INFO[k].name}</b><span>${ok ? EVENT_INFO[k].desc : '준비 중'}</span></button>`;
    }).join('');
    let opts = '';
    if (ev === 'practice') opts = `<label>AI 상대 <select data-set="aiCount">${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<option value="${k}" ${s.aiCount === k ? 'selected' : ''}>${k ? k + '대' : '없음 (혼자 주행)'}</option>`).join('')}</select></label>${lvl(!s.aiCount)}`;
    else if (ev === 'drag') opts = `${lvl()}<label class="tog mini"><input type="checkbox" data-set="launchControl" ${s.launchControl ? 'checked' : ''}><span>런치 컨트롤</span><small>정지 상태에서 회전수 제한 (투스텝)</small></label>`;
    else if (ev === 'gt') opts = `<label>서킷 <select data-set="circuit">${CIRCUITS.map((c) => `<option value="${c.id}" ${s.circuit === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select></label><label>랩 <select data-set="laps"><option value="2" ${s.laps === 2 ? 'selected' : ''}>2랩</option><option value="3" ${s.laps === 3 ? 'selected' : ''}>3랩</option></select></label>${lvl()}`;
    else opts = lvl();
    const info = ev === 'gt' ? CIRCUITS.find((c) => c.id === s.circuit)?.desc ?? '' : '';
    return `<div class="evs">${cards}</div><div class="sets ai-row">${opts}</div>${info ? `<p class="ev-info">${info}</p>` : ''}`;
  }

  private account() {
    const c = this.cloud;
    const app = inAppBrowser();
    if (!c.enabled) return `<div class="acct"><span class="dim">브라우저에 저장 중</span></div>`;
    const status = { guest: '게스트 — 브라우저에 저장', loading: '불러오는 중…', synced: '계정에 저장됨', saving: '저장 중…', error: '저장 오류' }[this.store.status];
    const warn = app ? `<p class="warn">${app} 안의 브라우저에서는 구글 로그인이 막혀 있어요. 메뉴에서 "다른 브라우저로 열기"를 눌러 주세요.</p>` : '';
    const err = c.error ? `<p class="warn">${c.error}</p>` : '';
    if (c.state === 'in') return `<div class="acct"><span>${escapeHtml(c.user?.name || '드라이버')}${c.isAdmin ? ' <em>관리자</em>' : ''}</span><span class="dim">${status}</span><button data-act="logout" class="ghost">로그아웃</button></div>${err}`;
    return `<div class="acct"><span class="dim">${status}</span><button data-act="login" class="ghost">Google 로그인</button></div>${warn}${err}`;
  }

  /** Status-only refresh (keeps sliders being dragged intact). */
  refreshAccount() {
    const el = this.root.querySelector('.acct-wrap');
    if (el) el.innerHTML = this.account();
  }

  render() {
    const d = this.store.data, s = d.settings, live = this.live();
    const cards = VEHICLES.map((base) => {
      const v = tuned(d, base.id).spec, p = dyno(v), r = d.records[v.id] ?? {};
      const mod = Object.keys(d.parts[v.id] ?? {}).length;
      const sel = v.id === d.carId;
      return `<button class="car ${sel ? 'sel' : ''}" data-car="${v.id}" aria-pressed="${sel}">
        <div class="car-top"><span class="cat">${CAT[v.category]}</span>${mod ? `<span class="tuned">튜닝 ${mod}</span>` : ''}<span class="dim">${v.maker}</span></div>
        <div class="car-name">${v.name}</div>
        <div class="car-spec">${v.engine.label} · ${v.drive.layout} · ${Math.round(v.mass)} kg · ${Math.round(v.frontWeight * 100)}:${Math.round(100 - v.frontWeight * 100)}</div>
        <div class="car-nums"><div><b>${p.ps}</b><small>PS</small></div><div><b>${p.nm}</b><small>Nm</small></div><div><b>${(v.mass / p.ps).toFixed(2)}</b><small>kg/PS</small></div></div>
        <p class="car-blurb">${v.blurb}</p>
        <div class="car-rec"><span>랩 ${fmt(r.lap)}</span>${r.ev?.drag ? `<span>드래그 ${r.ev.drag.toFixed(3)}s</span>` : ''}${r.ev?.drift ? `<span>드리프트 ${Math.round(r.ev.drift)}</span>` : ''}<span>0→100 ${r.t100 ? r.t100.toFixed(2) + 's' : '—'}</span><span>100→0 ${r.b100 ? r.b100.toFixed(1) + 'm' : '—'}</span></div>
      </button>`;
    }).join('');
    this.root.innerHTML = `
      <header class="m-head"><div class="logo">APEX<span>MOTORSPORT</span></div><div class="acct-wrap">${this.account()}</div></header>
      <section><h2>차량 <small>Phase 5 · ${VEHICLES.length}대</small></h2><div class="cars">${cards}</div></section>
      <section class="row2">
        <div><h2>운전 보조</h2>${this.aids(s)}<h2 class="mt">설정</h2>${this.settings(s)}</div>
        <div><h2>이벤트</h2>
          ${this.events(s)}
          <div class="go-row"><button class="garage-btn" data-act="garage">차고 · 튜닝</button><button class="primary" data-act="start">${s.event === 'practice' ? '주행 시작' : '레이스 시작'}</button></div>
        </div>
      </section>
      <footer class="m-foot">W/S 가속·브레이크 · A/D 조향 · Space 핸드브레이크 · Shift/Ctrl 변속 · 1–7 H 패턴(드래그) · Z 클러치 · C 카메라 · R 리셋 · T 텔레메트리 · Esc 일시정지
        · <a href="/feedback/?work=/apex-motorsport/">의견 남기기</a> · <a href="/">작품 목록</a></footer>`;
    this.pause.innerHTML = `<div class="p-box"><h2>일시정지</h2>
      <div class="p-btns"><button class="primary" data-act="resume">계속</button><button data-act="reset">차 리셋 (R)</button><button data-act="exit">메뉴로</button></div>
      <h3>운전 보조 (즉시 적용)</h3>${this.aids(s)}${this.settings(s)}
      ${live ? `<details class="p-setup"><summary>차량 세팅 (즉시 적용)</summary><div class="setup">${setupHtml(live)}</div></details>` : ''}</div>`;
  }

  private click(e: Event) {
    const t = e.target as HTMLElement;
    const evb = t.closest<HTMLElement>('[data-ev]');
    if (evb) {
      this.store.data.settings.event = evb.dataset.ev as EventKind;
      this.store.save();
      this.render();
      return;
    }
    const car = t.closest<HTMLElement>('[data-car]');
    if (car) {
      this.store.data.carId = car.dataset.car!;
      this.store.save();
      this.render();
      return;
    }
    const act = t.closest<HTMLElement>('[data-act]')?.dataset.act;
    if (act === 'start') this.onStart();
    else if (act === 'garage') this.onGarage();
    else if (act === 'resume') this.onResume();
    else if (act === 'reset') this.onReset();
    else if (act === 'exit') this.onExit();
    else if (act === 'login') this.cloud.signIn();
    else if (act === 'logout') this.cloud.signOut();
  }

  private change(e: Event) {
    const t = e.target as HTMLInputElement;
    const k = t.dataset.set as keyof Settings | undefined;
    if (!k) return;
    const s = this.store.data.settings as unknown as Record<string, unknown>;
    if (t.type === 'checkbox') s[k] = t.checked;
    else if (k === 'hz' || k === 'aiCount' || k === 'laps') s[k] = Number(t.value);
    else if (k === 'volume') s[k] = Number(t.value);
    else s[k] = t.value;
    this.store.save();
    if (k === 'aiCount' || k === 'circuit') this.render();
    this.onSettings(this.store.data.settings);
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
