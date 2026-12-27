// 소리는 모두 즉석에서 합성한다.
let ac, out, noise, wind; export const vol = { v: 0.8 };
export function wake() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C(); out = ac.createGain(); out.gain.value = vol.v; const c = ac.createDynamicsCompressor(); out.connect(c).connect(ac.destination);
  noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  wind = n(0, 0.028, 'lowpass', 420, 0, true); const l = ac.createOscillator(), g = ac.createGain(); l.frequency.value = 0.13; g.gain.value = 190; l.connect(g).connect(wind.f.frequency); l.start();
}
export function setVolume(v) { vol.v = v; if (out) out.gain.value = v; }
function n(at, gain, type, freq, dur, loop, to, q = 0.7) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + at; s.buffer = noise; s.loop = !!loop; f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q; if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(gain, t); if (!loop) g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(f).connect(g).connect(out); s.start(t, Math.random()); if (!loop) s.stop(t + dur); return { f, g }; }
function o(at, gain, type, a, b, dur) { const s = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at; s.type = type; s.frequency.setValueAtTime(a, t); s.frequency.exponentialRampToValueAtTime(b, t + dur); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(g).connect(out); s.start(t); s.stop(t + dur); }
const S = {
  shot() { n(0, 1.5, 'highpass', 900, 0.09); n(0, 1.6, 'lowpass', 5200, 0.55, 0, 180); o(0, 1.4, 'sine', 170, 34, 0.38); n(0.22, 0.4, 'lowpass', 1500, 1.7, 0, 160); n(0.5, 0.16, 'lowpass', 900, 2.1, 0, 120); },
  bolt() { n(0, 0.3, 'bandpass', 2600, 0.05, 0, 0, 5); n(0.13, 0.26, 'bandpass', 1700, 0.08, 0, 0, 4); n(0.34, 0.34, 'bandpass', 2200, 0.05, 0, 0, 5); o(0.35, 0.09, 'square', 420, 190, 0.05); },
  slow() { o(0, 0.55, 'sine', 95, 28, 1.5); n(0, 0.3, 'lowpass', 1400, 1.4, 0, 70); },
  fly() { n(0, 0.34, 'bandpass', 380, 1.1, 0, 2300, 3); },
  wood() { n(0, 1.1, 'bandpass', 1900, 0.13, 0, 700, 1.2); o(0, 0.8, 'triangle', 240, 70, 0.16); for (let i = 0; i < 7; i++) n(0.05 + Math.random() * 0.45, 0.2, 'bandpass', 1300 + Math.random() * 2600, 0.04, 0, 0, 6); },
  bone() { for (let i = 0; i < 6; i++) n(i * 0.021 + Math.random() * 0.02, 0.85 - i * 0.1, 'bandpass', 1500 + Math.random() * 1900, 0.045, 0, 500, 3); o(0, 0.8, 'triangle', 330, 60, 0.14); },
  flesh() { n(0, 0.9, 'lowpass', 900, 0.26, 0, 110); o(0, 0.8, 'sine', 120, 38, 0.24); n(0.06, 0.32, 'bandpass', 620, 0.3, 0, 210, 2); },
  burst() { n(0, 1, 'lowpass', 2600, 0.12, 0, 260); n(0.03, 0.7, 'bandpass', 900, 0.45, 0, 160, 1.6); o(0, 0.7, 'sine', 210, 45, 0.16); for (let i = 0; i < 6; i++) o(0.08 + Math.random() * 0.4, 0.1, 'sine', 500 + Math.random() * 500, 190, 0.05); },
  fall() { o(0, 0.8, 'sine', 95, 36, 0.24); n(0, 0.45, 'lowpass', 520, 0.24, 0, 90); },
  step() { n(0, 0.09, 'lowpass', 850, 0.09, 0, 260); }, tick() { o(0, 0.12, 'square', 1250, 1150, 0.035); }, beat() { o(0, 0.55, 'sine', 62, 38, 0.14); o(0.19, 0.4, 'sine', 56, 34, 0.16); },
  scope() { n(0, 0.12, 'bandpass', 3200, 0.04, 0, 0, 6); }, go() { o(0, 0.2, 'triangle', 392, 392, 0.12); o(0.1, 0.2, 'triangle', 587, 587, 0.22); }, dirt() { n(0, 0.5, 'lowpass', 1200, 0.3, 0, 150); },
  win() { [392, 494, 587, 784].forEach((f, i) => o(i * 0.13, 0.22, 'triangle', f, f, 0.4)); }, lose() { [330, 277, 220].forEach((f, i) => o(i * 0.2, 0.22, 'triangle', f, f * 0.97, 0.5)); },
};
export const play = k => { if (ac && ac.state === 'running' && vol.v > 0) S[k](); };
export const buzz = p => { try { navigator.vibrate?.(p); } catch { /* 지원하지 않는 기기 */ } };
