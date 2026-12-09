// Main menu and pause menu. Tabs: career (pick an event, then a car that may enter it), free race
// (pick a race, then one of your cars of that class), dealership (buy cars) and settings.
import type { Cloud } from '../save/Cloud';
import { inAppBrowser } from '../save/Cloud';
import { tuned, type Settings, type Store, type Tuned } from '../save/Save';
import { VEHICLES, vehicleById } from '../vehicles';
import type { Category, VehicleSpec } from '../vehicles/types';
import { dyno } from '../tuning/Tuning';
import { bindSetup, cr, setupHtml } from './Garage';
import { askMotion } from './Touch';
import { CAMERA_LABEL, CAMERA_MODES } from '../render/CameraRig';
import { DIFF_LABEL, DIFFICULTIES } from '../ai/AIDriver';
import { EVENT_INFO, EVENTS, type EventKind } from '../race/index';
import { CIRCUITS } from '../tracks/index';
import { carPrice, careerEvent, LADDERS, tierOpen, type CareerEvent } from '../career/Career';

const CAT: Record<Category, string> = { gt: 'GT', drag: 'DRAG', street: 'STREET' };
/** which cars may enter each free race */
export const EVENT_CATS: Record<EventKind, Category[]> = { practice: ['street', 'gt', 'drag'], drag: ['drag'], gt: ['gt'], sprint: ['street'], drift: ['street'] };
const KIND: Record<string, string> = { gt: '서킷', sprint: '스프린트', drift: '드리프트', drag: '드래그' };
type Tab = 'career' | 'free' | 'shop' | 'settings';

const photo = (id: string) => `<img class="car-img" src="assets/cars/${id}.jpg" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`;
const tunedPs = (d: Store['data'], id: string) => dyno(tuned(d, id).spec).ps;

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
  tab: Tab = 'career';
  cat: Category = 'street';
  /** the career event picked (null in free race) */
  event: CareerEvent | null = null;
  private buying = ''; // car waiting for the second click to buy

  constructor(parent: HTMLElement, private store: Store, private cloud: Cloud) {
    this.root.className = 'menu';
    this.pause.className = 'menu pause';
    this.pause.hidden = true;
    parent.append(this.root, this.pause);
    this.pickDefaultEvent();
    this.render();
    this.root.addEventListener('click', (e) => this.click(e));
    this.root.addEventListener('change', (e) => this.change(e));
    this.pause.addEventListener('click', (e) => this.click(e));
    this.pause.addEventListener('change', (e) => this.change(e));
    bindSetup(this.pause, () => this.live(), () => { this.store.save(); this.onSetup(); });
  }

  /** first open event without a podium in this ladder */
  private pickDefaultEvent() {
    const d = this.store.data, l = LADDERS.find((x) => x.cat === this.cat)!;
    let pick: CareerEvent | null = null;
    l.tiers.forEach((t, i) => { if (this.store.admin || tierOpen(d.career, l, i)) for (const e of t.events) if (!pick && (d.career[e.id] ?? 99) > 3) pick = e; });
    this.event = pick ?? l.tiers[0].events[0];
  }

  /** Cars of these classes in the garage; with a power cap, those over it are listed but locked. */
  private carList(cats: Category[], maxPs = Infinity) {
    const d = this.store.data;
    const mine = d.owned.map(vehicleById).filter((v) => cats.includes(v.category));
    if (!mine.length) return `<p class="empty">이 레이스에 나갈 수 있는 ${cats.map((c) => CAT[c]).join('·')} 차가 없어요. <button class="ghost" data-tab="shop" data-cat="${cats[0]}">딜러에서 사기</button></p>`;
    if (!mine.some((v) => v.id === d.carId && tunedPs(d, v.id) <= maxPs)) {
      const ok = mine.find((v) => tunedPs(d, v.id) <= maxPs);
      if (ok) { d.carId = ok.id; this.store.save(); }
    }
    return `<div class="cars">${mine.map((base) => this.carCard(base, maxPs)).join('')}</div>`;
  }

  private carCard(base: VehicleSpec, maxPs: number) {
    const d = this.store.data, v = tuned(d, base.id).spec, p = dyno(v), r = d.records[v.id] ?? {};
    const mod = Object.keys(d.parts[v.id] ?? {}).length, over = p.ps > maxPs, sel = v.id === d.carId && !over;
    return `<button class="car ${sel ? 'sel' : ''}" data-car="${v.id}" aria-pressed="${sel}" ${over ? 'disabled' : ''}>
      ${photo(v.id)}
      <div class="car-top"><span class="cat">${CAT[v.category]}</span>${mod ? `<span class="tuned">튜닝 ${mod}</span>` : ''}<span class="dim">${v.maker}</span></div>
      <div class="car-name">${v.name}</div>
      <div class="car-spec">${v.engine.label} · ${v.drive.layout} · ${Math.round(v.mass)} kg</div>
      <div class="car-nums"><div><b>${p.ps}</b><small>PS</small></div><div><b>${p.nm}</b><small>Nm</small></div><div><b>${(v.mass / p.ps).toFixed(2)}</b><small>kg/PS</small></div></div>
      ${over ? `<p class="warn">출력 제한 초과 (${p.ps} PS > ${maxPs} PS) — 튜닝을 낮추면 나갈 수 있어요</p>` : ''}
      <div class="car-rec">${r.lap ? `<span>베스트 랩 ${r.lap.toFixed(3)}s</span>` : ''}${r.ev?.drag ? `<span>드래그 ${r.ev.drag.toFixed(3)}s</span>` : ''}${r.ev?.drift ? `<span>드리프트 ${Math.round(r.ev.drift)}</span>` : ''}</div>
    </button>`;
  }

  private career() {
    const d = this.store.data, l = LADDERS.find((x) => x.cat === this.cat)!;
    const chips = LADDERS.map((x) => `<button class="chip ${x.cat === this.cat ? 'on' : ''}" data-cat="${x.cat}" aria-pressed="${x.cat === this.cat}">${x.name}</button>`).join('');
    const tiers = l.tiers.map((t, i) => {
      const open = this.store.admin || tierOpen(d.career, l, i);
      const evs = t.events.map((e) => {
        const best = d.career[e.id], sel = this.event?.id === e.id;
        return `<button class="ev ${sel ? 'sel' : ''}" data-cev="${e.id}" aria-pressed="${sel}" ${open ? '' : 'disabled'}>
          <b>${e.name}</b><span>${KIND[e.kind]} · ${DIFF_LABEL[e.level].split(' ')[0]}${e.laps ? ` · ${e.laps}랩` : ''}</span>
          <span>우승 ${cr(e.prize[0])}${e.kind === 'drift' ? ` · 목표 ${e.goals![2].toLocaleString()}점` : ''}</span>
          ${best && best <= 3 ? `<em class="podium p${best}">${best}위</em>` : ''}</button>`;
      }).join('');
      return `<div class="tier ${open ? '' : 'locked'}"><h3>${t.name} <small>${isFinite(t.maxPs) ? `${t.maxPs} PS 이하` : '출력 제한 없음'}${open ? '' : ' · 앞 단계의 모든 이벤트에서 3위 안에 들면 열려요'}</small></h3><div class="evs">${evs}</div></div>`;
    }).join('');
    const e = this.event && careerEvent(this.event.id);
    const pick = e ? `<h2 class="mt">출전 차량 <small>${e.tier.name} · ${e.event.name}</small></h2>${this.carList([l.cat], e.tier.maxPs)}` : '';
    return `<div class="chips">${chips}</div><p class="dim">${l.desc}</p>${tiers}${pick}${this.goRow('레이스 시작')}`;
  }

  private free(s: Settings) {
    const ev = s.event, lvl = (dis = false) => `<label>AI 난이도 <select data-set="aiLevel" ${dis ? 'disabled' : ''}>${DIFFICULTIES.map((k) => `<option value="${k}" ${s.aiLevel === k ? 'selected' : ''}>${DIFF_LABEL[k]}</option>`).join('')}</select></label>`;
    const cards = EVENTS.map((k) => `<button class="ev ${k === ev ? 'sel' : ''}" data-ev="${k}" aria-pressed="${k === ev}"><b>${EVENT_INFO[k].name}</b><span>${EVENT_INFO[k].desc}</span><span class="dim">${EVENT_CATS[k].map((c) => CAT[c]).join(' · ')}</span></button>`).join('');
    let opts = '';
    if (ev === 'practice') opts = `<label>AI 상대 <select data-set="aiCount">${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<option value="${k}" ${s.aiCount === k ? 'selected' : ''}>${k ? k + '대' : '없음 (혼자 주행)'}</option>`).join('')}</select></label>${lvl(!s.aiCount)}`;
    else if (ev === 'drag') opts = `${lvl()}<label class="tog mini"><input type="checkbox" data-set="launchControl" ${s.launchControl ? 'checked' : ''}><span>런치 컨트롤</span><small>정지 상태에서 회전수 제한 (투스텝)</small></label>`;
    else if (ev === 'gt') opts = `<label>서킷 <select data-set="circuit">${CIRCUITS.map((c) => `<option value="${c.id}" ${s.circuit === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select></label><label>랩 <select data-set="laps"><option value="2" ${s.laps === 2 ? 'selected' : ''}>2랩</option><option value="3" ${s.laps === 3 ? 'selected' : ''}>3랩</option></select></label>${lvl()}`;
    else opts = lvl();
    return `<p class="dim">1. 레이스를 고르세요 (자유 레이스는 상금이 없어요)</p><div class="evs">${cards}</div><div class="sets ai-row">${opts}</div>
      <h2 class="mt">2. 차량 <small>${EVENT_CATS[ev].map((c) => CAT[c]).join(' · ')}</small></h2>${this.carList(EVENT_CATS[ev])}${this.goRow(ev === 'practice' ? '주행 시작' : '레이스 시작')}`;
  }

  private shop() {
    const d = this.store.data;
    const chips = (['street', 'gt', 'drag'] as const).map((c) => `<button class="chip ${c === this.cat ? 'on' : ''}" data-cat="${c}" aria-pressed="${c === this.cat}">${CAT[c]}</button>`).join('');
    const cards = VEHICLES.filter((v) => v.category === this.cat).map((v) => {
      const p = dyno(v), price = carPrice(v), own = d.owned.includes(v.id), wait = this.buying === v.id;
      const act = own ? '<span class="owned">보유 중</span>' : `<button class="${wait ? 'primary' : ''}" data-buy="${v.id}" ${price > this.store.funds ? 'disabled' : ''}>${wait ? `${cr(price)} 구매 확인` : price > this.store.funds ? `${cr(price)} · 잔액 부족` : `구매 ${cr(price)}`}</button>`;
      return `<div class="car shop">${photo(v.id)}<div class="car-top"><span class="cat">${CAT[v.category]}</span><span class="dim">${v.maker}</span></div>
        <div class="car-name">${v.name}</div><div class="car-spec">${v.engine.label} · ${v.drive.layout} · ${Math.round(v.mass)} kg</div>
        <div class="car-nums"><div><b>${p.ps}</b><small>PS</small></div><div><b>${p.nm}</b><small>Nm</small></div><div><b>${(v.mass / p.ps).toFixed(2)}</b><small>kg/PS</small></div></div>
        <p class="car-blurb">${v.blurb}</p>${act}</div>`;
    }).join('');
    return `<div class="chips">${chips}</div><p class="dim">보유 ${cr(this.store.funds)} · 상금은 커리어 이벤트에서 벌어요</p><div class="cars">${cards}</div>`;
  }

  private goRow(label: string) {
    const ok = this.store.data.owned.includes(this.store.data.carId);
    return `<div class="go-row sticky"><button class="garage-btn" data-act="garage" ${ok ? '' : 'disabled'}>차고 · 튜닝</button><button class="primary" data-act="start" ${ok ? '' : 'disabled'}>${label}</button></div>`;
  }

  private aids(s: Settings) {
    const tog = (k: keyof Settings, label: string, hint: string) =>
      `<label class="tog"><input type="checkbox" data-set="${k}" ${s[k] ? 'checked' : ''}><span>${label}</span><small>${hint}</small></label>`;
    return `<div class="aids">
      ${tog('autoShift', '자동 변속', '끄면 Shift/Ctrl(또는 E/Q)로 직접 변속')}
      ${tog('autoClutch', '자동 클러치', '끄면 Z 키가 클러치 페달')}
      ${tog('steeringAssist', '조향 보조', '키보드·터치 조향을 속도에 맞게 제한')}
      ${tog('xray', '차체 반투명', '차고와 주행 중에 서스펜션·바퀴가 보이게')}
    </div>`;
  }

  private settings(s: Settings) {
    return `<div class="sets">
      <label>물리 주기 <select data-set="hz"><option value="120" ${s.hz === 120 ? 'selected' : ''}>120 Hz (기본)</option><option value="240" ${s.hz === 240 ? 'selected' : ''}>240 Hz (고정밀)</option></select></label>
      <label>그래픽 <select data-set="quality"><option value="high" ${s.quality === 'high' ? 'selected' : ''}>높음</option><option value="low" ${s.quality === 'low' ? 'selected' : ''}>낮음</option></select></label>
      <label>카메라 <select data-set="camera">${CAMERA_MODES.map((m) => `<option value="${m}" ${s.camera === m ? 'selected' : ''}>${CAMERA_LABEL[m]}</option>`).join('')}</select></label>
      <label>터치 조작 <select data-set="touch"><option value="auto" ${s.touch === 'auto' ? 'selected' : ''}>자동</option><option value="on" ${s.touch === 'on' ? 'selected' : ''}>켜기</option><option value="off" ${s.touch === 'off' ? 'selected' : ''}>끄기</option></select></label>
      <label>터치 조향 <select data-set="steerMode"><option value="slider" ${s.steerMode === 'slider' ? 'selected' : ''}>슬라이드</option><option value="buttons" ${s.steerMode === 'buttons' ? 'selected' : ''}>버튼 (◀ ▶)</option><option value="gyro" ${s.steerMode === 'gyro' ? 'selected' : ''}>자이로 (기울이기)</option></select></label>
      ${s.steerMode === 'gyro' ? `<label>자이로 감도 <input type="range" min="10" max="60" step="5" value="${70 - s.gyroSens}" data-set="gyroSens" aria-label="자이로 감도: 오른쪽일수록 조금만 기울여도 많이 꺾여요"><small class="dim">${s.gyroSens}° 기울이면 끝까지</small></label>` : ''}
      <label>볼륨 <input type="range" min="0" max="1" step="0.05" value="${s.volume}" data-set="volume"></label>
    </div>`;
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
    const m = this.root.querySelector('.money');
    if (m) m.textContent = cr(this.store.funds);
  }

  render() {
    const d = this.store.data, s = d.settings, live = this.live();
    const tabs = ([['career', '커리어'], ['free', '자유 레이스'], ['shop', '딜러'], ['settings', '설정']] as const)
      .map(([k, l]) => `<button role="tab" aria-selected="${this.tab === k}" class="${this.tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('');
    const body = this.tab === 'career' ? this.career() : this.tab === 'free' ? this.free(s) : this.tab === 'shop' ? this.shop()
      : `<div class="row2"><div><h2>운전</h2>${this.aids(s)}</div><div><h2>설정</h2>${this.settings(s)}</div></div><p class="dim mt">로그인하면 돈·차고·튜닝·세팅·기록이 구글 계정에 저장돼서 다른 기기에서도 이어져요.</p>`;
    this.root.innerHTML = `
      <header class="m-head"><div class="logo">APEX<span>MOTORSPORT</span></div><b class="money" aria-label="보유 금액">${cr(this.store.funds)}</b><div class="acct-wrap">${this.account()}</div></header>
      <nav class="tabs" role="tablist">${tabs}</nav>
      <section>${body}</section>
      <footer class="m-foot">W/S 가속·브레이크 · A/D 조향 · Space 핸드브레이크(드리프트 시작) · Shift/Ctrl 변속 · 1–7 H 패턴(드래그) · Z 클러치 · C 카메라 · R 리셋 · Esc 일시정지
        · <a href="/feedback/?work=/apex-motorsport/">의견 남기기</a> · <a href="/">작품 목록</a></footer>`;
    this.pause.innerHTML = `<div class="p-box"><h2>일시정지</h2>
      <div class="p-btns"><button class="primary" data-act="resume">계속</button><button data-act="reset">차 리셋 (R)</button><button data-act="exit">메뉴로</button></div>
      <h3>운전 (즉시 적용)</h3>${this.aids(s)}${this.settings(s)}
      ${live ? `<details class="p-setup"><summary>차량 세팅 (즉시 적용)</summary><div class="setup">${setupHtml(live)}</div></details>` : ''}</div>`;
  }

  private click(e: Event) {
    const t = e.target as HTMLElement;
    const d = this.store.data;
    const tab = t.closest<HTMLElement>('[data-tab]');
    if (tab) {
      this.tab = tab.dataset.tab as Tab;
      if (tab.dataset.cat) this.cat = tab.dataset.cat as Category;
      if (this.tab !== 'career') this.event = null; else this.pickDefaultEvent();
      this.buying = '';
      this.render();
      return;
    }
    const cat = t.closest<HTMLElement>('[data-cat]');
    if (cat) { this.cat = cat.dataset.cat as Category; if (this.tab === 'career') this.pickDefaultEvent(); this.buying = ''; this.render(); return; }
    const cev = t.closest<HTMLElement>('[data-cev]');
    if (cev) { this.event = careerEvent(cev.dataset.cev!)?.event ?? null; this.render(); return; }
    const evb = t.closest<HTMLElement>('[data-ev]');
    if (evb) { d.settings.event = evb.dataset.ev as EventKind; this.store.save(); this.render(); return; }
    const car = t.closest<HTMLElement>('[data-car]');
    if (car) { d.carId = car.dataset.car!; this.store.save(); this.render(); return; }
    const buy = t.closest<HTMLElement>('[data-buy]')?.dataset.buy;
    if (buy) {
      const v = vehicleById(buy), price = carPrice(v);
      if (this.buying !== buy) { this.buying = buy; this.render(); return; }
      if (!d.owned.includes(buy) && this.store.spend(price)) { d.owned.push(buy); d.carId = buy; this.store.save(); }
      this.buying = '';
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
    else if (k === 'gyroSens') s[k] = 70 - Number(t.value); // slider right = more sensitive (fewer degrees)
    else s[k] = t.value;
    this.store.save();
    if (k === 'steerMode' && t.value === 'gyro') void askMotion();
    if (k === 'aiCount' || k === 'circuit' || k === 'steerMode' || k === 'gyroSens') this.render();
    this.onSettings(this.store.data.settings);
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
