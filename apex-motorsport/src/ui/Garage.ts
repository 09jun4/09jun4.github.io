// Garage: part upgrades, setup sliders, dyno and gear charts for the selected car.
// The setup panel is also used live in the pause menu (bindSetup).
import { tuned, type Store, type Tuned } from '../save/Save';
import { applyParts, clampSetup, dyno, fits, gearSpeeds, getField, GRADES, PART_IDS, PART_INFO, setField, setupFields, type PartId } from '../tuning/Tuning';
import { partPrice } from '../career/Career';
import type { Preview } from '../render/Preview';

export const cr = (n: number) => `${Math.round(n).toLocaleString()} CR`;

// Chart colours: tuned = emphasis (violet), stock = context (neutral gray, dashed + legend).
const C_TUNED = '#9887ef', C_STOCK = '#6b7380', C_GRID = '#232a34', C_TEXT = '#e8ecf1', C_DIM = '#8b95a3';

export function setupHtml(t: Tuned): string {
  const fields = setupFields(t.spec);
  let html = '', group = '';
  fields.forEach((f, i) => {
    if (f.group !== group) {
      html += `${group ? '</div>' : ''}<h4>${f.group}</h4><div class="s-grid">`;
      group = f.group;
    }
    const r = f.range(t.spec, t.parts), v = getField(t.setup, f);
    const id = `sf-${i}`;
    html += r
      ? `<label class="s-row" for="${id}"><span>${f.label}</span><input id="${id}" type="range" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${v}" data-f="${i}"><output data-o="${i}">${f.show(v)}</output><small>${f.unit}</small></label>`
      : `<div class="s-row off"><span>${f.label}</span><em>${f.key === 'wing' ? '윙 없음 — 에어로 파츠 Sport 이상' : '오픈 디퍼렌셜 — 디퍼렌셜 업그레이드 필요'}</em></div>`;
  });
  return html + '</div>';
}

/** Live slider handling; `get` returns the car being edited, onChange applies it. */
export function bindSetup(el: HTMLElement, get: () => Tuned | null, onChange: () => void) {
  el.addEventListener('input', (e) => {
    const inp = e.target as HTMLInputElement;
    if (inp.dataset.f === undefined) return;
    const t = get();
    if (!t) return;
    const fields = setupFields(t.spec);
    setField(t.setup, fields[Number(inp.dataset.f)], Number(inp.value));
    Object.assign(t.setup, clampSetup(t.spec, t.parts, t.setup)); // keeps gears in order
    el.querySelectorAll<HTMLInputElement>('input[data-f]').forEach((x) => {
      const f = fields[Number(x.dataset.f)], v = getField(t.setup, f);
      if (x !== inp) x.value = String(v);
      const o = el.querySelector(`[data-o="${x.dataset.f}"]`);
      if (o) o.textContent = f.show(v);
    });
    onChange();
  });
}

const stat = (label: string, a: number, b: number, d: number, unit: string, lowerBetter = false) => {
  const diff = b - a, better = lowerBetter ? diff < 0 : diff > 0;
  const delta = Math.abs(diff) > 10 ** -d / 2 ? `<i class="${better ? 'up' : 'down'}">${diff > 0 ? '+' : '−'}${Math.abs(diff).toFixed(d)}</i>` : '';
  return `<div class="g-stat"><small>${label}</small><b>${b.toFixed(d)}<span>${unit}</span></b>${delta}<em>순정 ${a.toFixed(d)}</em></div>`;
};

export class Garage {
  readonly root = document.createElement('div');
  onBack: () => void = () => {};
  onStart: () => void = () => {};
  private tab: 'parts' | 'setup' | 'dyno' = 'parts';
  private t: Tuned | null = null;
  private confirm = ''; // part grade waiting for a second click to buy: "<part>:<grade>"

  constructor(parent: HTMLElement, private store: Store, private preview: Preview) {
    this.root.className = 'menu garage';
    this.root.hidden = true;
    parent.append(this.root);
    this.root.addEventListener('click', (e) => this.click(e));
    bindSetup(this.root, () => this.t, () => { this.store.save(); this.summary(); this.drawGears(); this.preview.setup(this.t!.setup); });
    this.root.addEventListener('change', (e) => {
      const x = e.target as HTMLInputElement;
      if (x.dataset.act === 'xray') { this.store.data.settings.xray = x.checked; this.store.save(); this.preview.setXray(x.checked); }
    });
  }

  open() {
    this.root.hidden = false;
    this.render();
  }

  private render() {
    const t = (this.t = tuned(this.store.data, this.store.data.carId));
    const s = t.spec;
    const tabs = ([['parts', '부품 Parts'], ['setup', '세팅 Setup'], ['dyno', '다이노 · 기어 Dyno']] as const)
      .map(([k, l]) => `<button role="tab" aria-selected="${this.tab === k}" class="${this.tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('');
    this.root.innerHTML = `
      <header class="g-head"><button class="ghost" data-act="back">← 메뉴</button>
        <div class="g-title"><small>${s.maker} · ${s.engine.label} · ${s.drive.layout}</small><b>${s.name}</b></div>
        <button class="primary g-go" data-act="start">주행 시작</button></header>
      <div class="g-top"><div class="g-view"><label class="tog mini g-xray"><input type="checkbox" data-act="xray" ${this.store.data.settings.xray ? 'checked' : ''}><span>투시</span><small>차체를 투명하게 — 서스펜션 보기</small></label></div><div class="g-sum"></div></div>
      <nav class="tabs" role="tablist">${tabs}</nav>
      <div class="g-body">${this.body(t)}</div>`;
    this.root.querySelector('.g-view')!.prepend(this.preview.canvas);
    this.preview.show(t.spec, t.setup);
    this.preview.setXray(this.store.data.settings.xray);
    this.summary();
    if (this.tab === 'dyno') this.drawDyno();
  }

  private body(t: Tuned) {
    if (this.tab === 'parts') {
      const own = this.store.data.bought[t.base.id] ?? {}, money = this.store.funds;
      return `<p class="g-note">부품은 다음 주행부터 적용돼요. 등급을 올리면 차의 물리 수치가 실제로 바뀌어요. 산 등급까지는 자유롭게 바꿔 끼울 수 있어요 (가격 버튼을 한 번 더 누르면 구매). 보유 <b>${cr(money)}</b></p><div class="parts">${PART_IDS.map((id) => {
        const info = PART_INFO[id], cur = t.parts[id] ?? 0, has = own[id] ?? 0;
        const btn = (g: string, i: number) => {
          if (i <= has) return `<button role="radio" aria-checked="${cur === i}" class="${cur === i ? 'on' : ''}" data-part="${id}" data-g="${i}">${g}</button>`;
          const price = partPrice(t.base, id, i), wait = this.confirm === `${id}:${i}`;
          return `<button role="radio" aria-checked="false" class="buy ${wait ? 'wait' : ''}" data-part="${id}" data-g="${i}" ${price > money ? 'disabled' : ''} aria-label="${info.name} ${g} ${wait ? '구매 확인' : '구매'} ${cr(price)}">${g}<small>${wait ? '구매?' : cr(price)}</small></button>`;
        };
        const ctrl = fits(t.base, id)
          ? `<div class="grades" role="radiogroup" aria-label="${info.name} 등급">${GRADES.map(btn).join('')}</div>`
          : '<div class="grades na">해당 없음</div>';
        return `<div class="part"><div class="p-info"><b>${info.name}</b> <small>${info.en}</small><p>${info.what}</p></div>${ctrl}</div>`;
      }).join('')}</div>`;
    }
    if (this.tab === 'setup') return `<p class="g-note">값은 바로 저장되고, 주행 중 일시정지(Esc) 화면에서도 바꿀 수 있어요. 조절 범위는 서스펜션·변속기·디퍼렌셜 부품 등급에 따라 넓어져요.</p>
      <div class="setup">${setupHtml(t)}</div><button class="ghost" data-act="reset-setup">이 차 세팅을 기본값으로</button>`;
    return `<div class="legend"><span><i class="ln tuned"></i>튜닝 후</span><span><i class="ln stock"></i>순정</span></div>
      <div class="charts">
        <figure class="chart"><figcaption>출력 Power (PS) · 전 부하, 부스트 안정 상태</figcaption><canvas data-c="ps" aria-label="출력 곡선"></canvas><div class="tip" hidden></div></figure>
        <figure class="chart"><figcaption>토크 Torque (Nm)</figcaption><canvas data-c="nm" aria-label="토크 곡선"></canvas><div class="tip" hidden></div></figure>
        <figure class="chart"><figcaption>기어별 최고 속도 (리미터 기준, 공기저항 무시)</figcaption><canvas data-c="gears" aria-label="기어별 최고 속도"></canvas></figure>
      </div>
      <table class="sr-only"><caption>다이노 표</caption><tr><th>rpm</th><th>PS</th><th>Nm</th></tr>${dyno(t.spec, 500).pts.map((p) => `<tr><td>${p.rpm}</td><td>${p.ps.toFixed(0)}</td><td>${p.nm.toFixed(0)}</td></tr>`).join('')}</table>`;
  }

  private summary() {
    const t = this.t!, a = dyno(t.base), b = dyno(t.spec);
    const el = this.root.querySelector('.g-sum');
    if (!el) return;
    el.innerHTML = stat('최고 출력', a.ps, b.ps, 0, 'PS') + stat('최대 토크', a.nm, b.nm, 0, 'Nm') + stat('무게', t.base.mass, t.spec.mass, 0, 'kg', true)
      + stat('무게당 출력', t.base.mass / a.ps, t.spec.mass / b.ps, 2, 'kg/PS', true) + stat('변속 시간', t.base.gearbox.shiftTime, t.spec.gearbox.shiftTime, 3, 's', true)
      + stat('타이어 그립 μ', t.base.rear.tire.mu, t.spec.rear.tire.mu, 2, '');
    // the physics will slip an undersized clutch; say so before the player finds out on track
    if (b.nm > t.spec.clutchTorque) el.innerHTML += `<p class="warn g-warn">클러치 용량 ${Math.round(t.spec.clutchTorque)} Nm < 최대 토크 ${b.nm} Nm — 풀 부하에서 클러치가 미끄러져요. 클러치·플라이휠을 업그레이드하세요.</p>`;
  }

  private click(e: Event) {
    const el = e.target as HTMLElement;
    const tab = el.closest<HTMLElement>('[data-tab]')?.dataset.tab;
    if (tab) { this.tab = tab as typeof this.tab; this.render(); return; }
    const pb = el.closest<HTMLElement>('[data-part]');
    if (pb) { this.setPart(pb.dataset.part as PartId, Number(pb.dataset.g)); return; }
    const act = el.closest<HTMLElement>('[data-act]')?.dataset.act;
    if (act === 'back') { this.root.hidden = true; this.onBack(); }
    else if (act === 'start') { this.root.hidden = true; this.onStart(); }
    else if (act === 'reset-setup') { delete this.store.data.setups[this.t!.base.id]; this.store.save(); this.render(); }
  }

  private setPart(id: PartId, g: number) {
    const d = this.store.data, carId = this.t!.base.id;
    const has = d.bought[carId]?.[id] ?? 0;
    if (g > has) {
      // not bought yet: the first click asks, the second pays (money is checked again here)
      const price = partPrice(this.t!.base, id, g);
      if (this.confirm !== `${id}:${g}` || !this.store.spend(price)) { this.confirm = `${id}:${g}`; this.render(); return; }
      (d.bought[carId] ??= {})[id] = g;
    }
    this.confirm = '';
    const parts = (d.parts[carId] ??= {});
    const hadWing = this.t!.spec.aero.wingRange[1] > 0;
    if (g > 0) parts[id] = g; else delete parts[id];
    const spec = applyParts(this.t!.base, parts);
    const setup = clampSetup(spec, parts, d.setups[carId]);
    if (!hadWing && spec.aero.wingRange[1] > 0) setup.wing = spec.aero.wingAngle; // a freshly fitted wing starts at its base angle
    d.setups[carId] = setup;
    this.store.save();
    this.render();
  }

  // --- charts -------------------------------------------------------------------
  private drawDyno() {
    const t = this.t!;
    const a = dyno(t.base, 50), b = dyno(t.spec, 50);
    for (const key of ['ps', 'nm'] as const) {
      const cv = this.root.querySelector<HTMLCanvasElement>(`canvas[data-c="${key}"]`)!;
      const tip = cv.parentElement!.querySelector<HTMLElement>('.tip')!;
      const series = [
        { name: '순정', color: C_STOCK, dash: true, pts: a.pts.map((p) => [p.rpm, p[key]] as [number, number]) },
        { name: '튜닝 후', color: C_TUNED, dash: false, pts: b.pts.map((p) => [p.rpm, p[key]] as [number, number]) },
      ];
      const peak = key === 'ps' ? { v: b.ps, x: b.psRpm } : { v: b.nm, x: b.nmRpm };
      const unit = key === 'ps' ? 'PS' : 'Nm';
      const draw = (hx?: number) => lineChart(cv, series, unit, peak, hx);
      draw();
      cv.onpointermove = (e) => {
        const x = draw(e.offsetX);
        if (x === null) { tip.hidden = true; return; }
        const at = (pts: [number, number][]) => pts.reduce((m, p) => (Math.abs(p[0] - x) < Math.abs(m[0] - x) ? p : m));
        const s0 = at(series[0].pts), s1 = at(series[1].pts);
        tip.hidden = false;
        tip.innerHTML = `<b>${Math.round(s1[0]).toLocaleString()} rpm</b><span><i class="ln tuned"></i>튜닝 ${s1[1].toFixed(0)} ${unit}</span><span><i class="ln stock"></i>순정 ${s0[1].toFixed(0)} ${unit}</span>`;
        tip.style.left = `${Math.min(e.offsetX + 12, cv.clientWidth - 150)}px`;
      };
      cv.onpointerleave = () => { draw(); tip.hidden = true; };
    }
    this.drawGears();
  }

  private drawGears() {
    const cv = this.root.querySelector<HTMLCanvasElement>('canvas[data-c="gears"]');
    if (cv) gearChart(cv, gearSpeeds(this.t!.spec, this.t!.setup));
  }
}

function prep(cv: HTMLCanvasElement, h: number) {
  const w = cv.clientWidth || 600, dpr = Math.min(2, devicePixelRatio || 1);
  cv.style.height = `${h}px`;
  if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const g = cv.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  g.font = '12px system-ui, sans-serif';
  return { g, w, h };
}

/** Single-axis line chart. Returns the hovered x value (rpm) or null. */
function lineChart(cv: HTMLCanvasElement, series: { color: string; dash: boolean; pts: [number, number][] }[], unit: string, peak: { v: number; x: number }, hoverPx?: number): number | null {
  const { g, w, h } = prep(cv, 220);
  const L = 48, R = 14, T = 16, B = 26;
  const xs = series.flatMap((s) => s.pts.map((p) => p[0])), ys = series.flatMap((s) => s.pts.map((p) => p[1]));
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  const step = niceStep(Math.max(...ys) / 4);
  const y1 = Math.ceil(Math.max(...ys) / step) * step;
  const X = (x: number) => L + ((x - x0) / (x1 - x0)) * (w - L - R);
  const Y = (y: number) => h - B - (Math.max(0, y) / y1) * (h - T - B);
  // recessive grid + labels
  g.strokeStyle = C_GRID; g.lineWidth = 1; g.fillStyle = C_DIM; g.textAlign = 'right'; g.textBaseline = 'middle';
  for (let y = 0; y <= y1 + 1e-9; y += step) {
    g.beginPath(); g.moveTo(L, Math.round(Y(y)) + 0.5); g.lineTo(w - R, Math.round(Y(y)) + 0.5); g.stroke();
    g.fillText(String(y), L - 8, Y(y));
  }
  g.textAlign = 'center'; g.textBaseline = 'top';
  const every = w < 480 ? 2000 : 1000; // fewer ticks on narrow screens, none under the 'rpm' unit
  for (let x = Math.ceil(x0 / every) * every; x <= x1; x += every) if (X(x) < w - R - 36) g.fillText(`${x / 1000}k`, X(x), h - B + 7);
  g.textAlign = 'left'; g.fillText('rpm', w - R - 22, h - B + 7);
  for (const s of series) {
    g.strokeStyle = s.color; g.lineWidth = 2; g.lineJoin = 'round';
    g.setLineDash(s.dash ? [5, 4] : []);
    g.beginPath();
    s.pts.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))));
    g.stroke();
  }
  g.setLineDash([]);
  // peak marker on the tuned curve, labelled once
  const px = X(peak.x), py = Y(peak.v);
  g.fillStyle = C_TUNED; g.strokeStyle = '#151a21'; g.lineWidth = 2;
  g.beginPath(); g.arc(px, py, 4, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = C_TEXT; g.textAlign = px > w * 0.7 ? 'right' : 'left'; g.textBaseline = 'bottom';
  g.fillText(`${peak.v} ${unit} @ ${peak.x.toLocaleString()}`, px + (px > w * 0.7 ? -8 : 8), py - 4);
  if (hoverPx === undefined || hoverPx < L || hoverPx > w - R) return null;
  g.strokeStyle = C_DIM; g.lineWidth = 1;
  g.beginPath(); g.moveTo(Math.round(hoverPx) + 0.5, T); g.lineTo(Math.round(hoverPx) + 0.5, h - B); g.stroke();
  return x0 + ((hoverPx - L) / (w - L - R)) * (x1 - x0);
}

function gearChart(cv: HTMLCanvasElement, v: number[]) {
  const bh = 18, gap = 8;
  const { g, w } = prep(cv, v.length * (bh + gap) + 12);
  const L = 44, R = 70, max = Math.max(...v, 1);
  g.textBaseline = 'middle';
  v.forEach((kmh, i) => {
    const y = 6 + i * (bh + gap), bw = ((w - L - R) * kmh) / max;
    g.fillStyle = C_DIM; g.textAlign = 'right';
    g.fillText(`${i + 1}단`, L - 10, y + bh / 2);
    g.fillStyle = C_TUNED;
    g.beginPath(); g.roundRect(L, y, bw, bh, [0, 4, 4, 0]); g.fill();
    g.fillStyle = C_TEXT; g.textAlign = 'left';
    g.fillText(`${kmh.toFixed(0)} km/h`, L + bw + 8, y + bh / 2);
  });
}

function niceStep(raw: number) {
  const p = 10 ** Math.floor(Math.log10(raw)), n = raw / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}
