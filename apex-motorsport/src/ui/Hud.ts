// In-game HUD (speed, rpm, gear, boost, aids, timing) and the telemetry panel.
import type { VehiclePhysics } from '../physics/VehiclePhysics';

const el = (tag: string, cls: string, html = '') => {
  const e = document.createElement(tag);
  e.className = cls;
  e.innerHTML = html;
  return e;
};
const fmt = (t: number) => {
  if (!(t > 0)) return '--:--.---';
  const m = Math.floor(t / 60), s = t - m * 60;
  return `${m}:${s < 10 ? '0' : ''}${s.toFixed(3)}`;
};

export class Hud {
  readonly root = el('div', 'hud');
  private speed = el('div', 'hud-speed');
  private gear = el('div', 'hud-gear');
  private rpmBar = el('div', 'hud-rpm-fill');
  private rpmTxt = el('div', 'hud-rpm-txt');
  private shift = el('div', 'hud-shift');
  private boost = el('div', 'hud-boost');
  private aids = el('div', 'hud-aids');
  private timing = el('div', 'hud-timing');
  private tests = el('div', 'hud-tests');
  private warn = el('div', 'hud-warn');
  readonly tele = el('div', 'tele');
  private gball = el('div', 'gball-dot');
  private teleBody = el('div', 'tele-body');
  private toastEl = el('div', 'hud-toast');
  private toastT = 0;
  pos = ''; // race position, e.g. '3/8'
  race = false; // a race draws its own timing panel

  constructor(parent: HTMLElement) {
    const cluster = el('div', 'hud-cluster');
    const rpm = el('div', 'hud-rpm');
    rpm.append(this.rpmBar);
    cluster.append(this.shift, rpm, this.rpmTxt, this.speed, el('div', 'hud-unit', 'km/h'), this.gear, this.boost, this.aids);
    const g = el('div', 'gball');
    g.append(this.gball);
    this.tele.append(el('div', 'tele-title', 'TELEMETRY <span>T</span>'), g, this.teleBody);
    this.tele.hidden = true;
    this.root.append(cluster, this.timing, this.tests, this.warn, this.tele, this.toastEl);
    parent.append(this.root);
  }

  toast(text: string, t = 2.5) {
    this.toastEl.textContent = text;
    this.toastEl.classList.add('on');
    this.toastT = t;
  }

  update(car: VehiclePhysics, dt: number, lap: { cur: number; last: number; best: number; lap: number }, tests: { t100: number; b100: number; maxLat: number }) {
    const t = car.tel, s = car.spec;
    this.speed.textContent = String(Math.round(Math.abs(t.speed) * 3.6));
    this.gear.textContent = t.gear === 0 ? 'N' : t.gear < 0 ? 'R' : String(t.gear);
    const frac = Math.min(1, t.rpm / s.engine.limiter);
    this.rpmBar.style.width = `${frac * 100}%`;
    this.rpmBar.classList.toggle('red', t.rpm > s.engine.redline * 0.97);
    this.rpmTxt.textContent = `${Math.round(t.rpm)} rpm`;
    this.shift.classList.toggle('on', t.rpm > s.engine.redline * 0.94 && t.gear > 0);
    const fi = s.engine.turbo || s.engine.supercharger;
    this.boost.hidden = !fi;
    if (fi) this.boost.innerHTML = `BOOST <b>${t.boost.toFixed(2)}</b> bar`;
    const a = car.assists, st = car.settings;
    this.aids.innerHTML = [
      ['ABS', st.abs, a.absActive], ['TCS', st.tcs, a.tcsActive], ['ESC', st.esc, a.escActive],
    ].map(([n, on, act]) => `<span class="${on ? 'on' : 'off'} ${act ? 'act' : ''}">${n}</span>`).join('') +
      `<span class="on">${st.autoShift ? 'AUTO' : 'MANUAL'}</span>`;
    this.timing.hidden = this.tests.hidden = this.race;
    if (!this.race) this.timing.innerHTML = (this.pos ? `<div><small>POS</small><b>${this.pos}</b></div>` : '') + `<div><small>LAP ${lap.lap}</small><b>${fmt(lap.cur)}</b></div><div><small>LAST</small>${fmt(lap.last)}</div><div><small>BEST</small>${fmt(lap.best)}</div>`;
    this.tests.innerHTML = `<div><small>0→100</small>${tests.t100 ? tests.t100.toFixed(2) + ' s' : '—'}</div><div><small>100→0</small>${tests.b100 ? tests.b100.toFixed(1) + ' m' : '—'}</div><div><small>MAX G</small>${tests.maxLat.toFixed(2)}</div>`;
    const w: string[] = [];
    if (t.balance === 'under') w.push('UNDERSTEER');
    if (t.balance === 'over') w.push('OVERSTEER');
    if (t.overRev) w.push('OVER-REV');
    const sp = car.drivenMask().some((d, i) => d && t.kappa[i] > s.rear.tire.peakSlip * 2.5 && t.load[i] > 0);
    if (sp) w.push('WHEELSPIN');
    if (t.kappa.some((k, i) => k < -0.5 && t.load[i] > 0 && Math.abs(t.speed) > 3)) w.push('LOCK-UP');
    this.warn.textContent = w.join(' · ');
    if (this.toastT > 0) {
      this.toastT -= dt;
      if (this.toastT <= 0) this.toastEl.classList.remove('on');
    }
    if (!this.tele.hidden) this.telemetry(car);
  }

  private telemetry(car: VehiclePhysics) {
    const t = car.tel;
    this.gball.style.transform = `translate(${-t.latG * 40}px, ${t.lonG * 40}px)`;
    const names = ['FL', 'FR', 'RL', 'RR'];
    const cell = (i: number) => {
      const rho = t.rho[i];
      const col = rho < 0.8 ? '#3ad07a' : rho < 1.05 ? '#ffd23a' : '#ff4d4d';
      return `<div class="tw"><div class="tw-h">${names[i]} <i style="background:${col}"></i></div>
        <div>Fz <b>${(t.load[i] / 1000).toFixed(2)}</b> kN</div>
        <div>κ <b>${t.kappa[i].toFixed(3)}</b></div>
        <div>α <b>${t.alphaDeg[i].toFixed(1)}</b>°</div>
        <div>susp <b>${(t.comp[i] * 1000).toFixed(0)}</b> mm</div>
        <div class="dim">${t.surface[i]}</div></div>`;
    };
    this.teleBody.innerHTML = `<div class="tw-grid">${cell(0)}${cell(1)}${cell(2)}${cell(3)}</div>
      <div class="tl">
        <div>Steer <b>${t.steerDeg.toFixed(1)}</b>°</div><div>Yaw <b>${(t.yawRate * 57.3).toFixed(0)}</b>°/s</div>
        <div>β <b>${t.betaDeg.toFixed(1)}</b>°</div><div>Lat/Lon <b>${t.latG.toFixed(2)} / ${t.lonG.toFixed(2)}</b> g</div>
        <div>Throttle <b>${(t.throttle * 100).toFixed(0)}</b>%</div><div>Brake <b>${(t.brake * 100).toFixed(0)}</b>%</div>
        <div>Clutch <b>${(t.clutch * 100).toFixed(0)}</b>%</div><div>Engine <b>${car.engine.torque.toFixed(0)}</b> Nm</div>
        <div>Drag <b>${(t.drag / 1000).toFixed(2)}</b> kN</div><div>Downforce <b>${(t.downforce / 1000).toFixed(2)}</b> kN</div>
        <div>Physics <b>${car.world.hz}</b> Hz × ${car.substeps}</div>
      </div>`;
  }
}
