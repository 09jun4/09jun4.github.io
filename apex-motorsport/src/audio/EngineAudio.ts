// Procedural car audio (Web Audio). The engine tone is a periodic wave at the
// firing frequency (rpm/60 · cylinders/2) whose harmonic recipe depends on the
// engine layout; load opens a filter and drives a waveshaper. Turbo whistle,
// blow-off, supercharger whine, intake, tire squeal, wind, backfire and
// shift clunks are layered on top. Cockpit view muffles the exterior.
import * as THREE from 'three';
import type { VehiclePhysics } from '../physics/VehiclePhysics';
import type { VehicleSpec } from '../vehicles/types';

const SOUND = 343; // m/s
const VOICES = 3; // nearest other cars that get a spatial engine voice

const RECIPES: Record<VehicleSpec['engine']['firing'], number[]> = {
  flatplane: [0, 1, 0.55, 0.42, 0.3, 0.26, 0.18, 0.14, 0.1, 0.08],
  crossplane: [0, 1, 0.35, 0.5, 0.2, 0.25, 0.1, 0.12],
  inline: [0, 1, 0.5, 0.32, 0.22, 0.12, 0.08, 0.05],
  boxer: [0, 1, 0.25, 0.55, 0.15, 0.3, 0.1],
  v6: [0, 1, 0.45, 0.4, 0.25, 0.22, 0.12],
  rotary: [0, 1, 0.7, 0.55, 0.45, 0.35, 0.3, 0.25, 0.2],
};

export class EngineAudio {
  ctx: AudioContext | null = null;
  private master!: GainNode;
  private exterior!: BiquadFilterNode;
  private eng!: OscillatorNode;
  private sub!: OscillatorNode;
  private engGain!: GainNode;
  private subGain!: GainNode;
  private engFilter!: BiquadFilterNode;
  private shaper!: WaveShaperNode;
  private intakeGain!: GainNode;
  private intakeFilter!: BiquadFilterNode;
  private turbo!: OscillatorNode;
  private turboGain!: GainNode;
  private whine!: OscillatorNode;
  private whineGain!: GainNode;
  private skidGain!: GainNode;
  private skidFilter!: BiquadFilterNode;
  private windGain!: GainNode;
  private noise!: AudioBuffer;
  private spec: VehicleSpec | null = null;
  private lastGear = 0;
  private lastThr = 0;
  private popT = 0;
  volume = 0.7;
  private voices: { osc: OscillatorNode; gain: GainNode; lp: BiquadFilterNode; pan: PannerNode; car: VehiclePhysics | null }[] = [];

  /** Must be called from a user gesture. */
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const ctx = (this.ctx = new AudioContext());
    this.master = ctx.createGain();
    this.master.gain.value = this.volume;
    this.exterior = ctx.createBiquadFilter();
    this.exterior.type = 'lowpass';
    this.exterior.frequency.value = 16000;
    this.exterior.connect(this.master);
    this.master.connect(ctx.destination);
    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    this.engFilter = ctx.createBiquadFilter();
    this.engFilter.type = 'lowpass';
    this.engFilter.Q.value = 1.2;
    this.shaper = ctx.createWaveShaper();
    this.shaper.curve = this.curve(1.5);
    this.engGain = ctx.createGain();
    this.eng = ctx.createOscillator();
    this.eng.connect(this.engGain).connect(this.shaper).connect(this.engFilter).connect(this.exterior);
    this.subGain = ctx.createGain();
    this.sub = ctx.createOscillator();
    this.sub.type = 'sine';
    this.sub.connect(this.subGain).connect(this.engFilter);
    this.eng.start();
    this.sub.start();

    const loop = (g: GainNode) => {
      const s = ctx.createBufferSource();
      s.buffer = this.noise;
      s.loop = true;
      s.connect(g);
      s.start(0, Math.random() * 2);
      return s;
    };
    this.intakeFilter = ctx.createBiquadFilter();
    this.intakeFilter.type = 'bandpass';
    this.intakeFilter.Q.value = 0.8;
    this.intakeGain = ctx.createGain();
    loop(this.intakeGain);
    this.intakeGain.connect(this.intakeFilter).connect(this.exterior);

    this.turbo = ctx.createOscillator();
    this.turbo.type = 'sine';
    this.turboGain = ctx.createGain();
    this.turboGain.gain.value = 0;
    this.turbo.connect(this.turboGain).connect(this.master);
    this.turbo.start();
    this.whine = ctx.createOscillator();
    this.whine.type = 'triangle';
    this.whineGain = ctx.createGain();
    this.whineGain.gain.value = 0;
    this.whine.connect(this.whineGain).connect(this.master);
    this.whine.start();

    this.skidFilter = ctx.createBiquadFilter();
    this.skidFilter.type = 'bandpass';
    this.skidFilter.frequency.value = 950;
    this.skidFilter.Q.value = 2.5;
    this.skidGain = ctx.createGain();
    this.skidGain.gain.value = 0;
    loop(this.skidGain);
    this.skidGain.connect(this.skidFilter).connect(this.master);

    const windF = ctx.createBiquadFilter();
    windF.type = 'lowpass';
    windF.frequency.value = 500;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0;
    loop(this.windGain);
    this.windGain.connect(windF).connect(this.master);
    if (this.spec) this.setCar(this.spec);
  }

  /** Other cars: the nearest few get an engine voice placed in 3D (HRTF panner) with Doppler on
   *  its pitch (Web Audio dropped panner Doppler, so the pitch is shifted by hand). */
  others(cars: VehiclePhysics[], cam: THREE.Camera, listenerVel: { x: number; y: number; z: number }) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime, L = ctx.listener, p = cam.position;
    const f = cam.getWorldDirection(this.tmpDir), up = this.tmpUp.set(0, 1, 0).applyQuaternion(cam.quaternion);
    if (L.positionX) {
      L.positionX.setTargetAtTime(p.x, t, 0.02); L.positionY.setTargetAtTime(p.y, t, 0.02); L.positionZ.setTargetAtTime(p.z, t, 0.02);
      L.forwardX.setTargetAtTime(f.x, t, 0.02); L.forwardY.setTargetAtTime(f.y, t, 0.02); L.forwardZ.setTargetAtTime(f.z, t, 0.02);
      L.upX.setTargetAtTime(up.x, t, 0.02); L.upY.setTargetAtTime(up.y, t, 0.02); L.upZ.setTargetAtTime(up.z, t, 0.02);
    } else { L.setPosition(p.x, p.y, p.z); L.setOrientation(f.x, f.y, f.z, up.x, up.y, up.z); } // old Safari
    // ponytail: sort every frame; fine for ≤ 8 cars
    const near = cars.map((c) => ({ c, d: (c.pos.x - p.x) ** 2 + (c.pos.z - p.z) ** 2 })).sort((a, b) => a.d - b.d).slice(0, VOICES).map((n) => n.c);
    while (this.voices.length < near.length) this.voices.push(this.voice());
    this.voices.forEach((v, i) => {
      const c = near[i];
      if (!c) { v.gain.gain.setTargetAtTime(0, t, 0.1); v.car = null; return; }
      if (v.car !== c) {
        v.car = c;
        const r = RECIPES[c.spec.engine.firing];
        v.osc.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(r.length), new Float32Array(r)));
      }
      v.pan.positionX.setTargetAtTime(c.pos.x, t, 0.02); v.pan.positionY.setTargetAtTime(c.pos.y, t, 0.02); v.pan.positionZ.setTargetAtTime(c.pos.z, t, 0.02);
      const dx = p.x - c.pos.x, dy = p.y - c.pos.y, dz = p.z - c.pos.z, d = Math.hypot(dx, dy, dz) || 1;
      // closing speed of the source towards the listener (relative velocity along the line)
      const vr = ((c.vel.x - listenerVel.x) * dx + (c.vel.y - listenerVel.y) * dy + (c.vel.z - listenerVel.z) * dz) / d;
      const dop = SOUND / (SOUND - Math.max(-SOUND / 2, Math.min(SOUND / 2, vr)));
      const e = c.spec.engine, rpm = Math.max(600, c.tel.rpm), thr = c.engine.throttle;
      const f0 = (rpm / 60) * (e.cylinders / 2) * (e.firing === 'rotary' ? 1.5 : 1) * dop;
      v.osc.frequency.setTargetAtTime(f0, t, 0.03);
      v.lp.frequency.setTargetAtTime(400 + f0 * 2 + thr * 2500, t, 0.05);
      v.gain.gain.setTargetAtTime(0.18 + 0.32 * thr, t, 0.05);
    });
  }

  private tmpDir = new THREE.Vector3();
  private tmpUp = new THREE.Vector3();

  private voice() {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator(), gain = ctx.createGain(), lp = ctx.createBiquadFilter();
    const pan = new PannerNode(ctx, { panningModel: 'HRTF', distanceModel: 'inverse', refDistance: 5, maxDistance: 600, rolloffFactor: 1.3 });
    lp.type = 'lowpass';
    gain.gain.value = 0;
    osc.connect(lp).connect(gain).connect(pan).connect(this.exterior);
    osc.start();
    return { osc, gain, lp, pan, car: null };
  }

  private curve(k: number) {
    const n = 1024, c = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      c[i] = Math.tanh(k * x) / Math.tanh(k);
    }
    return c;
  }

  setCar(spec: VehicleSpec) {
    this.spec = spec;
    if (!this.ctx) return;
    const r = RECIPES[spec.engine.firing];
    const real = new Float32Array(r.length), imag = new Float32Array(r);
    this.eng.setPeriodicWave(this.ctx.createPeriodicWave(real, imag));
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.master) this.master.gain.value = v;
  }

  private burst(freq: number, q: number, dur: number, gain: number, type: BiquadFilterType = 'bandpass') {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(this.exterior);
    s.start(t, Math.random());
    s.stop(t + dur + 0.05);
  }

  private thunk() {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const t = ctx.currentTime;
    o.frequency.setValueAtTime(90, t);
    o.frequency.exponentialRampToValueAtTime(40, t + 0.08);
    g.gain.setValueAtTime(0.25, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.12);
  }

  update(car: VehiclePhysics, dt: number, cockpit: boolean) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.spec) return;
    const t = this.ctx.currentTime, s = this.spec.engine, tel = car.tel;
    const rpm = Math.max(300, tel.rpm);
    const f0 = (rpm / 60) * (s.cylinders / 2) * (s.firing === 'rotary' ? 1.5 : 1);
    const thr = car.engine.throttle * (car.engine.cut ? 0.25 : 1);
    const load = Math.max(0, Math.min(1, car.engine.torque / 400 + 0.15));
    const k = 0.04;
    this.eng.frequency.setTargetAtTime(f0, t, 0.01);
    this.sub.frequency.setTargetAtTime(f0 / 2, t, 0.01);
    this.engGain.gain.setTargetAtTime(0.35 + 0.65 * thr, t, k);
    this.subGain.gain.setTargetAtTime(s.firing === 'crossplane' ? 0.35 : s.firing === 'boxer' ? 0.25 : 0.08, t, k);
    this.engFilter.frequency.setTargetAtTime(300 + f0 * 2.5 + thr * 3500 * (0.5 + rpm / s.limiter), t, k);
    this.intakeFilter.frequency.setTargetAtTime(f0 * 3, t, k);
    this.intakeGain.gain.setTargetAtTime(0.02 + 0.12 * thr * (rpm / s.limiter), t, k);
    if (s.turbo) {
      this.turbo.frequency.setTargetAtTime(1800 + tel.boost * 5200, t, 0.05);
      this.turboGain.gain.setTargetAtTime(Math.min(0.06, tel.boost * 0.045) * (cockpit ? 0.6 : 1), t, 0.05);
      if (car.engine.bovEvent > 0) this.burst(2800, 0.9, 0.35, 0.18 * Math.min(1, car.engine.bovEvent));
    }
    if (s.supercharger) {
      this.whine.frequency.setTargetAtTime((rpm / 60) * s.supercharger.pulley * 9, t, 0.02);
      this.whineGain.gain.setTargetAtTime(0.012 + tel.boost * 0.03, t, 0.05);
    }
    // backfire / overrun pops on a sharp lift at high rpm
    this.popT -= dt;
    if (this.lastThr > 0.6 && thr < 0.15 && rpm > s.redline * 0.55) this.popT = 0.6;
    if (this.popT > 0 && Math.random() < dt * 14) this.burst(180 + Math.random() * 300, 0.7, 0.07, 0.35, 'lowpass');
    this.lastThr = thr;
    if (tel.gear !== this.lastGear) { this.thunk(); this.lastGear = tel.gear; }
    // tires
    let slip = 0;
    for (let i = 0; i < 4; i++) if (tel.load[i] > 0) slip = Math.max(slip, Math.min(1.5, tel.rho[i] - 0.95) * Math.min(1, tel.load[i] / 4000));
    const v = Math.abs(tel.speed);
    this.skidGain.gain.setTargetAtTime(Math.max(0, slip) * 0.35 * Math.min(1, v / 4), t, 0.04);
    this.skidFilter.frequency.setTargetAtTime(700 + Math.min(600, v * 8), t, 0.1);
    this.windGain.gain.setTargetAtTime(Math.min(0.35, (v * v) / 30000) * (cockpit ? 0.5 : 1), t, 0.1);
    this.exterior.frequency.setTargetAtTime(cockpit ? 1800 : 16000, t, 0.1);
    this.engFilter.gain.value = load;
  }
}
