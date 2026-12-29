// 소리는 실제 녹음(audio/*.mp3, bell만 합성). 같은 이름의 파일로 바꿔 넣으면 그대로 바뀐다. 출처는 README.
// 이름: [파일 수(1보다 크면 이름1, 이름2 … 중 하나를 무작위로), 크기, 음높이가 달라지는 폭]
const S = { shot: [1, 1.6, 0.02], bolt: [1, 0.55, 0.03], fly: [1, 0.5, 0.05], wood: [3, 0.75, 0.06], bone: [4, 1, 0.12], flesh: [3, 0.95, 0.1], burst: [2, 1.15, 0.1], fall: [1, 1, 0.05], dirt: [1, 0.6, 0.1], step: [6, 0.3, 0.08], heart: [1, 0.9, 0], scope: [1, 0.25, 0.05], tick: [1, 0.3, 0], sting: [1, 0.55, 0], bell: [1, 0.7, 0.06] };
const LOOP = { wind: 12, music: 48 }, PAD = 0.15;     // 반복 구간의 길이(초)와 앞뒤 여유
const file = n => fetch(new URL(`../audio/${n}.mp3`, import.meta.url)).then(r => { if (!r.ok) throw new Error(n + ' ' + r.status); return r.arrayBuffer(); }), raw = {}, buf = {};
for (const n of [...Object.entries(S).flatMap(([k, [c]]) => c > 1 ? Array.from({ length: c }, (_, i) => k + (i + 1)) : [k]), ...Object.keys(LOOP)]) { raw[n] = file(n); raw[n].catch(e => console.warn('sound', e)); }

let ac, out, music, muff; const vol = { all: 0.8, music: 0.7 };
/// 브라우저는 화면을 누른 뒤에만 소리를 허락한다.
export function wake() {
  if (ac) { if (ac.state !== 'running' && !document.hidden) ac.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  ac = new C(); out = ac.createGain(); out.connect(ac.createDynamicsCompressor()).connect(ac.destination); muff = ac.createBiquadFilter(); muff.frequency.value = 18000; music = ac.createGain(); muff.connect(music).connect(out); setVolume(vol.all, vol.music);
  for (const n in raw) raw[n].then(b => ac.decodeAudioData(b)).then(b => { buf[n] = b; if (LOOP[n]) loop(n); }).catch(e => console.warn('sound', n, e));
}
addEventListener('pointerdown', wake); addEventListener('keydown', wake); document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function loop(n) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + LOOP[n]; g.gain.setValueAtTime(0, ac.currentTime); g.gain.linearRampToValueAtTime(n === 'music' ? 0.5 : 0.22, ac.currentTime + 2.5); s.connect(g).connect(n === 'music' ? muff : out); s.start(0, PAD); }
export function setVolume(all, m) { vol.all = all; vol.music = m; if (ac) { out.gain.value = all; music.gain.value = m; } }
/// 슬로모션 동안 음악을 물속처럼 먹먹하게
export function muffle(on) { if (ac) muff.frequency.setTargetAtTime(on ? 320 : 18000, ac.currentTime, on ? 0.08 : 0.5); }
export function play(k, gain = 1, rate = 1) {
  if (ac?.state !== 'running') return; const [c, g, j] = S[k], b = buf[c > 1 ? k + (1 + Math.floor(Math.random() * c)) : k]; if (!b) return;
  const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = b; s.playbackRate.value = rate * (1 + (Math.random() - 0.5) * 2 * j); v.gain.value = g * gain; s.connect(v).connect(out); s.start();
}
export const buzz = p => { try { navigator.vibrate?.(p); } catch { /* 지원하지 않는 기기 */ } };
