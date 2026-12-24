/**
 * 효과음 합성기(Web Audio). 음원 파일 없이 노이즈·오실레이터로 만들어요.
 * 캐릭터마다 tone(재질감)과 pitch 를 달리해 같은 동작도 다른 소리가 나요.
 * 음악·음성은 아직 없고, music/voice 버스를 따로 두어 나중에 붙일 수 있어요.
 */
export type Tone = 'brass' | 'wood' | 'glass' | 'metal' | 'organic' | 'bell';
export type Sfx = 'light' | 'heavy' | 'hit' | 'hitHeavy' | 'dodge' | 'parry' | 'guard' | 'summon' | 'dismiss' | 'skill' | 'ult' | 'break' | 'ui' | 'uiOk' | 'shot' | 'whoosh' | 'rush' | 'boom' | 'timestop' | 'timeresume' | 'erase' | 'heal' | 'levelup';

class AudioManager {
  ctx: AudioContext | null = null;
  sfxBus!: GainNode;
  musicBus!: GainNode; // ponytail: 음악은 아직 없음. 트랙을 추가하면 이 버스에 연결
  volume = 0.7;
  private noiseBuf!: AudioBuffer;
  private last = new Map<string, number>();

  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return;
    this.ctx = new C();
    const comp = this.ctx.createDynamicsCompressor();
    comp.connect(this.ctx.destination);
    this.sfxBus = this.ctx.createGain(); this.sfxBus.gain.value = this.volume; this.sfxBus.connect(comp);
    this.musicBus = this.ctx.createGain(); this.musicBus.connect(comp);
    const len = this.ctx.sampleRate;
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  setVolume(v: number) { this.volume = v; if (this.sfxBus) this.sfxBus.gain.value = v; }

  private noise(t: number, dur: number, f: number, q: number, gain: number, type: BiquadFilterType = 'bandpass', sweep = 0) {
    const c = this.ctx!;
    const s = c.createBufferSource(); s.buffer = this.noiseBuf;
    const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
    if (sweep) fl.frequency.exponentialRampToValueAtTime(Math.max(40, f * sweep), t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(fl).connect(g).connect(this.sfxBus);
    s.start(t, Math.random() * 0.5, dur + 0.05);
  }
  private osc(t: number, dur: number, f0: number, f1: number, gain: number, type: OscillatorType = 'sine') {
    const c = this.ctx!;
    const o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.sfxBus);
    o.start(t); o.stop(t + dur + 0.02);
  }

  play(name: Sfx, opt: { pitch?: number; tone?: Tone; gain?: number } = {}) {
    if (!this.ctx || this.volume <= 0) return;
    // 같은 소리가 한 프레임에 너무 많이 겹치지 않게
    const now = this.ctx.currentTime;
    if ((this.last.get(name) ?? 0) > now - 0.025) return;
    this.last.set(name, now);
    const p = opt.pitch ?? 1, G = opt.gain ?? 1, t = now;
    const tone = opt.tone ?? 'wood';
    const toneF = { brass: 900, wood: 650, glass: 2400, metal: 1500, organic: 450, bell: 1900 }[tone];
    switch (name) {
      case 'light': this.noise(t, 0.08, 1800 * p, 1.2, 0.35 * G, 'bandpass', 0.5); this.osc(t, 0.06, 220 * p, 90, 0.25 * G, 'triangle'); break;
      case 'heavy': this.noise(t, 0.22, 900 * p, 0.8, 0.5 * G, 'lowpass', 0.3); this.osc(t, 0.25, 160 * p, 45, 0.5 * G, 'sine'); break;
      case 'whoosh': this.noise(t, 0.18, 600 * p, 2, 0.25 * G, 'bandpass', 4); break;
      case 'hit': this.noise(t, 0.09, toneF * p, 3, 0.45 * G, 'bandpass', 0.6); this.osc(t, 0.08, 300 * p, 120, 0.3 * G, tone === 'metal' || tone === 'glass' ? 'square' : 'triangle'); break;
      case 'hitHeavy': this.noise(t, 0.3, toneF * 0.6 * p, 1.5, 0.6 * G, 'lowpass', 0.2); this.osc(t, 0.35, 120 * p, 35, 0.7 * G, 'sine'); this.osc(t, 0.12, toneF * p, toneF * 0.5, 0.15 * G, 'sawtooth'); break;
      case 'rush': this.noise(t, 0.05, 2200 * p, 2, 0.25 * G); this.osc(t, 0.05, 260 * p, 140, 0.2 * G, 'triangle'); break;
      case 'dodge': this.noise(t, 0.25, 400, 1.5, 0.3 * G, 'bandpass', 5); break;
      case 'parry': this.osc(t, 0.5, 1800, 1700, 0.35 * G, 'triangle'); this.osc(t, 0.5, 2700, 2650, 0.2 * G, 'sine'); this.noise(t, 0.1, 5000, 2, 0.3 * G, 'highpass'); break;
      case 'guard': this.noise(t, 0.1, 700, 1, 0.35 * G, 'lowpass'); this.osc(t, 0.1, 180, 120, 0.3 * G, 'square'); break;
      case 'summon': this.osc(t, 0.5, 180 * p, 720 * p, 0.25 * G, 'sawtooth'); this.noise(t, 0.5, 800, 1, 0.2 * G, 'bandpass', 4); this.osc(t + 0.1, 0.5, toneF * p, toneF * 1.5 * p, 0.12 * G, 'sine'); break;
      case 'dismiss': this.osc(t, 0.35, 700 * p, 150 * p, 0.2 * G, 'sawtooth'); break;
      case 'skill': this.osc(t, 0.35, toneF * 0.5 * p, toneF * p, 0.2 * G, 'square'); this.noise(t, 0.3, 1200, 1, 0.2 * G, 'bandpass', 2); break;
      case 'ult': this.osc(t, 1.2, 60, 240, 0.5 * G, 'sawtooth'); this.osc(t, 1.2, 90, 360, 0.3 * G, 'square'); this.noise(t, 1.2, 300, 0.7, 0.4 * G, 'lowpass', 6); break;
      case 'break': this.noise(t, 0.45, 500, 0.8, 0.6 * G, 'lowpass', 0.3); this.noise(t, 0.2, 2500, 1, 0.3 * G, 'bandpass'); this.osc(t, 0.3, 90, 40, 0.4 * G, 'sine'); break;
      case 'boom': this.noise(t, 0.9, 300, 0.6, 0.9 * G, 'lowpass', 0.15); this.osc(t, 0.8, 80, 25, 0.9 * G, 'sine'); break;
      case 'shot': this.osc(t, 0.12, 1400 * p, 300 * p, 0.25 * G, 'square'); this.noise(t, 0.08, 3000, 2, 0.2 * G, 'highpass'); break;
      case 'timestop': this.osc(t, 1.4, 900, 60, 0.45 * G, 'sine'); this.osc(t, 1.4, 1350, 90, 0.25 * G, 'triangle'); this.noise(t, 0.3, 6000, 1, 0.3 * G, 'highpass'); break;
      case 'timeresume': this.osc(t, 0.6, 60, 700, 0.35 * G, 'sine'); break;
      case 'erase': this.osc(t, 1.2, 220, 110, 0.35 * G, 'sawtooth'); this.osc(t, 1.2, 233, 117, 0.3 * G, 'sawtooth'); break;
      case 'heal': this.osc(t, 0.4, 660, 990, 0.2 * G, 'sine'); this.osc(t + 0.1, 0.4, 880, 1320, 0.15 * G, 'sine'); break;
      case 'levelup': [523, 659, 784, 1046].forEach((f, i) => this.osc(t + i * 0.09, 0.3, f, f, 0.2 * G, 'square')); break;
      case 'ui': this.osc(t, 0.05, 900, 700, 0.15 * G, 'square'); break;
      case 'uiOk': this.osc(t, 0.08, 700, 1200, 0.18 * G, 'square'); break;
    }
  }
}

export const audio = new AudioManager();
