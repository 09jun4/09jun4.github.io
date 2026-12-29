// 게임 진행: 메뉴, 턴, 조작, 화면 표시. 상대는 사람(net.js)이든 AI(ai.js)든 같은 메시지로 다룬다.
import * as T from 'three';
import { GLTFLoader } from '../vendor/GLTFLoader.js';
import { TURN, LASER_DELAY, WALL, HIDE_Z, STAND_Z, EYE_Y, WALK, REACH, GAME_VERSION, REGIONS, freshState, judge, speedOf, sway, exposed } from './rules.js';
import { Body } from './body.js';
import { Fx } from './fx.js';
import { buildRange, Wall } from './range.js';
import { Cine } from './cine.js';
import { AI } from './ai.js';
import * as net from './net.js';
import { play, muffle, wake, setVolume, buzz } from './sfx.js';
import { data, save, cloud, onChange } from './save.js';

const $ = id => document.getElementById(id), V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), now = () => performance.now() / 1000, ui = document.body.dataset;
const coarse = matchMedia('(pointer: coarse)').matches, low = coarse || (navigator.hardwareConcurrency || 8) <= 4, LEVELS = ['쉬움', '보통', '어려움'];

let renderer, scene, cam, range, fx, cine, P, laser, beam, glint;
const G = { phase: 'menu', me: 0, attacker: 0, turn: 0, peer: null, ai: null };
const pose = { x: 0, c: 0, m: 0, ph: 0, yaw: Math.PI, low: false }, aim = { x: 0, y: 1.3, s: false }, hold = {};
const eyeOf = i => V(0, EYE_Y, P[i].side * STAND_Z), foe = () => 1 - G.me;

// ---------------------------------------------------------------- 준비

async function boot() {
  let done = 0; const L = new GLTFLoader(), names = ['mannequin', 'rifle', 'cactus', 'barrel', 'barrels', 'fence', 'rock_large', 'rock_small', 'rock_tall'];
  try {
    renderer = new T.WebGLRenderer({ canvas: $('view'), antialias: !low || devicePixelRatio < 2, powerPreference: 'high-performance' });
    const a = Object.fromEntries(await Promise.all(names.map(async n => { const g = await L.loadAsync(`assets/${n}.glb`); $('bar').value = ++done; return [n, g]; })));
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    scene = new T.Scene(); cam = new T.PerspectiveCamera(45, 1, 0.04, 900); range = buildRange(scene, Object.fromEntries(names.slice(2).map(n => [n, a[n].scene])), low);
    fx = new Fx(scene, low ? { chunks: 240, drops: 240, decals: 100, puffs: 60 } : undefined); cine = new Cine(scene); cine.fov = setFov;
    P = [1, -1].map((side, i) => { const body = new Body(a.mannequin, { joint: i ? 0xa8321f : 0x2f5d8a }), wall = new Wall(side, low ? 1024 : 2048), gun = new T.Group(), m = a.rifle.scene.clone(); m.rotation.y = -Math.PI / 2; m.scale.setScalar(0.155); m.traverse(o => { o.castShadow = true; }); gun.add(m); scene.add(body.root, wall.root, gun); return { side, body, wall, gun, state: freshState(), name: '' }; });
    const dot = (c, s) => { const t = document.createElement('canvas'); t.width = t.height = 64; const g = t.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(0.16, c); r.addColorStop(0.4, c.replace('1)', '.3)')); r.addColorStop(1, c.replace('1)', '0)')); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const o = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(t), blending: T.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); o.scale.setScalar(s); o.visible = false; scene.add(o); return o; };
    laser = dot('rgba(255,40,20,1)', 0.34); glint = dot('rgba(255,225,170,1)', 0.9); beam = new T.Line(new T.BufferGeometry().setFromPoints([V(), V()]), new T.LineBasicMaterial({ color: 0xff3018, transparent: true, opacity: 0.4, blending: T.AdditiveBlending, depthWrite: false })); beam.frustumCulled = false; beam.visible = false; scene.add(beam);
    resize(); addEventListener('resize', resize); menu();
    // 킬캠에서 처음 쓰는 재질까지 미리 컴파일해서 끊김을 없앤다
    for (const p of P) { p.body.scan(V(0, 1, 0), 0.01); p.body.flesh.visible = true; } cine.bullet.visible = true; menuView(0); renderer.compile(scene, cam); renderer.render(scene, cam); for (const p of P) p.body.scan(V(), 0); cine.bullet.visible = false;
    requestAnimationFrame(loop); setInterval(() => { if (document.hidden) frame(0.05); }, 250);
  } catch (e) { console.error(e); $('load-m').textContent = '게임을 불러오지 못했어요. 새로고침하거나, 크롬·사파리 최신 버전에서 열어 주세요.'; return; }
  if (!data.ok) $('warn').showModal(); else invited();
}
function resize() { const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, low ? 1.5 : 2) * (G.q || 1)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
/// 세로 화면에서는 위아래를 넓혀 좌우 폭을 지킨다. exact면 짧은 변 기준으로 정확히.
function setFov(v, exact) { const a = cam.aspect, k = a >= 1 ? 1 : exact ? 1 / a : a ** -0.62, f = 2 * T.MathUtils.radToDeg(Math.atan(Math.tan(T.MathUtils.degToRad(v / 2)) * k)); if (Math.abs(cam.fov - f) > 0.01) { cam.fov = f; cam.updateProjectionMatrix(); } }

// ---------------------------------------------------------------- 메뉴

function menu() { muffle(false);
  G.phase = 'menu'; G.peer = G.ai = null; ui.screen = 'menu'; ui.phase = ''; delete ui.scope; document.exitPointerLock?.(); laser.visible = beam.visible = glint.visible = false; cine.on = cine.bullet.visible = cine.dark.visible = false;
  fx.wipe(); for (const p of P) { p.state = freshState(); p.body.heal(); p.body.root.visible = true; p.wall.reset(); } P[0].wall.hole(-0.9, 1.25); P[0].wall.hole(1.25, 0.8); P[1].wall.hole(0.5, 1.4); range.stands[1].visible = false; range.stands[-1].visible = true; paint();
}
function menuView(t) {
  const s = Math.sin(t * 0.09); P[0].body.setPose({ x: 0.45 + s * 0.3, c: 1, m: 0, ph: t, yaw: Math.PI }, HIDE_Z); P[0].gun.visible = false; shooter(1, { x: Math.sin(t * 0.3) * 0.9, y: 1.2 }, t); range.aimSun(11);
  const port = cam.aspect < 1; cam.position.set(port ? 2.4 + s : -1.9 + s, 1.75, port ? 17.4 : 15.6); cam.lookAt(port ? 0.4 : -1.1, port ? 0.35 : 1.15, 9); setFov(46);
}
function paint() {
  document.querySelectorAll('.seg button').forEach((b, i) => { b.setAttribute('aria-checked', i === data.level); b.tabIndex = i === data.level ? 0 : -1; }); $('nick').value = data.nick; setSens(data.sens); $('vol').value = data.vol; $('mus').value = data.mus; $('blood').checked = data.blood; setVolume(data.vol, data.mus);
  fx && (fx.blood = data.blood); P?.forEach(p => p.body.setGore(data.blood)); $('note').textContent = cloud.note;
  const w = data.win.map((n, i) => n + data.lose[i] ? `${LEVELS[i]} ${n}승 ${data.lose[i]}패` : '').filter(Boolean); if (data.fw + data.fl) w.push(`친구 ${data.fw}승 ${data.fl}패`); $('rec').textContent = w.length ? w.join(' · ') + ` · 명중률 ${Math.round(data.hits / Math.max(1, data.shots) * 100)}%` : '';
}
onChange(() => { if (G.phase === 'menu') paint(); else setVolume(data.vol, data.mus); });
const myName = () => { const n = net.clean(data.nick); return n.length >= 2 ? n : '저격수' + (G.anon ??= 100 + Math.random() * 900 | 0); };
const err = t => { $('msg').textContent = t; };

function invited() { const c = new URLSearchParams(location.search).get('room'); if (!c) return; $('code').value = c.toUpperCase().slice(0, 5); err('친구가 초대했어요. 입장을 누르면 시작해요.'); $('joinf').querySelector('button').focus(); }
$('warn-ok').onclick = () => { data.ok = true; data.blood = $('warn-blood').checked; save(); paint(); $('warn').close(); invited(); }; $('warn').addEventListener('cancel', e => e.preventDefault());
document.querySelectorAll('.seg button').forEach(b => { b.onclick = () => { data.level = +b.dataset.level; save(); paint(); }; b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { data.level = (data.level + d + 3) % 3; save(); paint(); document.querySelector('.seg [aria-checked=true]').focus(); } }; });
$('nick').onchange = () => { data.nick = net.clean($('nick').value); if (data.nick.length === 1) data.nick = ''; save(); paint(); }; for (const k of ['sens', 'sens-live']) $(k).oninput = () => { setSens(+$(k).value); save(); }; $('sens-live').onpointerup = () => $('view').focus(); $('vol').oninput = () => { data.vol = +$('vol').value; setVolume(data.vol, data.mus); save(); }; $('mus').oninput = () => { data.mus = +$('mus').value; setVolume(data.vol, data.mus); save(); }; $('blood').onchange = () => { data.blood = $('blood').checked; save(); paint(); };

$('vs-ai').onclick = () => { wake(); lock(); const ai = G.ai = new AI(data.level); G.peer = null; begin(0, `AI ${LEVELS[data.level]}`, Math.random() < 0.5 ? 0 : 1); };
const busy = b => { for (const x of [$('vs-friend'), $('joinf').querySelector('button')]) x.disabled = b; };
async function online(f) { wake(); if (!net.ready) { err('친구 대전은 준비 중이에요.'); return; } busy(true); err('서버에 연결하는 중이에요.'); try { const e = await f(); err(e || ''); } catch (e) { console.error(e); net.leave(); $('room').close(); err('서버에 연결하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'); } busy(false); }
const wait = (t, m, code) => { $('room-t').textContent = t; $('room-m').textContent = m; $('room-code').textContent = code || ''; $('room-share').hidden = !code; if (!$('room').open) $('room').showModal(); };
$('vs-friend').onclick = () => online(async () => { const c = await net.create(myName()); if (c) wait('친구를 기다리는 중', '링크를 보내거나 코드를 알려 주세요. 이 창을 닫으면 방이 사라져요.', c); });
$('joinf').onsubmit = e => { e.preventDefault(); const c = $('code').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length !== 5) { err('방 코드는 다섯 글자예요.'); return; } online(async () => { const m = await net.join(myName(), c); if (!m) wait('친구와 연결하는 중', '몇 초 걸릴 수 있어요.'); return m; }); };
$('room-share').onclick = async () => { const url = `${location.origin}${location.pathname}?room=${$('room-code').textContent}`; try { if (navigator.share && coarse) await navigator.share({ title: 'Shoot me if you can', text: '한 발로 맞혀 봐. 1:1 저격 대결 초대!', url }); else { await navigator.clipboard.writeText(url); $('room-m').textContent = '링크를 복사했어요. 친구에게 붙여 넣어 보내세요.'; } } catch (e) { if (e.name !== 'AbortError') $('room-m').textContent = url; } };
const cancelRoom = () => { net.leave(); $('room').close(); err(''); }; $('room-x').onclick = cancelRoom; $('room').addEventListener('cancel', cancelRoom);

net.on.open = ({ host, foe: name }) => { G.peer = { host, name }; G.ai = null; net.send({ t: 'hi', g: 'smiyc', v: GAME_VERSION }); clearTimeout(G.hiT); G.hiT = setTimeout(() => { net.leave(); $('room').close(); err('연결이 끊겼어요. 다시 초대해 주세요.'); }, 8000); };
net.on.lost = live => { clearTimeout(G.hiT); $('room').close(); if (!live || G.phase === 'menu') { err('친구와 연결하지 못했어요. 다시 시도해 주세요.'); return; } if (G.phase === 'over') { $('again').disabled = true; $('over-p').textContent = '상대가 나갔어요.'; return; } finish(true, '상대가 경기에서 나갔어요.'); $('again').disabled = true; };
net.on.msg = m => {
  if (m.t === 'hi') { if (m.g !== 'smiyc' || m.v !== GAME_VERSION) { net.leave(); $('room').close(); err('게임 버전이 달라요. 두 사람 모두 새로고침해 주세요.'); return; } clearTimeout(G.hiT); if (G.peer.host) { const first = Math.random() < 0.5 ? 0 : 1; net.send({ t: 'start', first }); begin(0, G.peer.name, first); } }
  else if (m.t === 'start') begin(1, G.peer.name, m.first);
  else if (m.t === 'aim') hear(m); else if (m.t === 'pose') { G.seen = m.p; G.seenAt = now(); }
  else if (m.t === 'shot' && G.phase === 'hide' && m.n === G.turn) { const o = resolve(G.me, snapshot(), { x: clamp(+m.x || 0, -3, 3), y: clamp(+m.y || 0, 0, 3) }); net.send({ t: 'res', n: G.turn, o }); cinema(o); }
  else if (m.t === 'res' && G.phase === 'wait' && m.n === G.turn) { const S = m.o.state, k = v => clamp(+v | 0, 0, 2); m.o.state = { hp: clamp(+S.hp || 0, 0, 100), arm: { L: k(S.arm.L), R: k(S.arm.R) }, leg: { L: k(S.leg.L), R: k(S.leg.R) } }; cinema(m.o); }     // 상대 기기에서 온 값이라 숫자로 걸러서 쓴다
  else if (m.t === 'rdy') { G.foeReady = m.n; sync(); } else if (m.t === 'again') { G.foeAgain = true; $('over-p').textContent = '상대가 한 판 더 하자고 해요.'; rematch(); }
};

// ---------------------------------------------------------------- 턴

function begin(me, name, first) {
  document.querySelectorAll('dialog[open]').forEach(d => d.close()); Object.assign(G, { me, turn: 0, attacker: first, first, foeReady: -1, myReady: -1, again: false, foeAgain: false, shots: 0, hits: 0, dealt: 0, foeShots: 0 }); ui.screen = 'game'; err('');
  fx.wipe(); for (const p of P) { p.state = freshState(); p.body.heal(); p.wall.reset(); p.body.injury = null; } P[me].name = myName(); P[1 - me].name = name; $('p0').querySelector('.name').textContent = P[me].name; $('p1').querySelector('.name').textContent = name; hud(); if (G.ai) G.ai.seen = []; pose.x = 0; $('view').focus(); turn();
}
function turn() {
  G.turn++; const shoot = G.attacker === G.me; G.phase = ui.phase = shoot ? 'aim' : 'hide'; G.end = now() + TURN + 1; G.sent = 0; G.trail = []; G.seen = null; G.sec = -1; G.t0 = now(); delete ui.scope; aim.s = false; for (const k in hold) hold[k] = false; $('b-scope').setAttribute('aria-pressed', false); setLow(false);
  for (const [i, p] of P.entries()) { const hide = i !== G.attacker; p.body.injury = p.state; p.body.rag = null; range.stands[p.side].visible = !hide || i !== G.me; p.gun.visible = !hide; p.body.root.visible = true; p.body.u.uCut.value[5] = 99; }
  if (shoot) { aim.x = 0; aim.y = 1.2; P[foe()].body.root.visible = false; } else { Object.assign(pose, { m: 0, c: 0, yaw: faceYaw(G.me) }); G.camX = pose.x; }
  if (G.ai) G.ai.start(shoot, P[1].state, P[shoot ? 1 : 0].wall.holes);
  $('role').textContent = shoot ? '쏠 차례' : '숨을 차례'; $('role').style.color = shoot ? '#ff9c82' : ''; big(shoot ? '쏘세요' : '숨으세요', '', 900); say(''); play('sting', 0.3, 1.3); if (shoot) { play('bolt'); buzz(30); }
  $('keys').textContent = shoot ? '마우스로 조준 · A / D 감도 · 우클릭 조준경 · 클릭 발사 · Esc 커서 보이기' : 'A / D 이동 · S 앉기 · C 앉은 채로 있기 · Esc 커서 보이기';
}
const faceYaw = i => P[i].side > 0 ? Math.PI : 0, r3 = v => Math.round(v * 1000) / 1000;
const snapshot = () => ({ x: r3(pose.x), c: r3(pose.c), m: r3(pose.m), ph: r3(pose.ph), yaw: r3(pose.yaw) });

/// 맞는 쪽 기기가 판정한다. 결과를 그대로 상대에게 보내므로 두 화면이 어긋나지 않는다.
function resolve(d, p, at) {
  const D = P[d], eye = eyeOf(1 - d), dir = V(at.x, at.y, D.side * WALL.z).sub(eye).normalize(); D.body.injury = D.state; D.body.root.visible = true; D.body.setPose(p, D.side * HIDE_Z);
  const tr = D.body.trace(eye, dir) || { segs: [], pieces: [] }, j = judge(D.state, tr.segs, tr.pieces), k = (D.side * HIDE_Z - eye.z) / dir.z, bx = eye.x + dir.x * k, by = eye.y + dir.y * k, top = p.c > 0.5 ? 1.2 : 1.8;
  return { d, p, at: { x: r3(at.x), y: r3(at.y) }, ...tr, ...j, miss: tr.segs.length ? 0 : Math.round(Math.hypot(Math.max(0, Math.abs(bx - p.x) - 0.2), Math.max(0, by - top)) * 100) };
}
function fire() {
  if (G.phase !== 'aim' || now() < G.end - TURN) return; const [sx, sy] = sway(P[G.me].state, now() - G.t0), at = { x: r3(aim.x + sx), y: r3(Math.max(0.02, aim.y + sy)) }; G.phase = 'wait'; G.shots++;
  if (G.ai) cinema(resolve(1, G.ai.last || { x: 0, c: 0, m: 0, ph: 0, yaw: 0 }, at)); else net.send({ t: 'shot', n: G.turn, ...at });
}
function cinema(o) {
  const D = P[o.d], A = P[1 - o.d], mine = 1 - o.d === G.me, aimAt = V(o.at.x, o.at.y, D.side * WALL.z), dir = aimAt.clone().sub(eyeOf(1 - o.d)).normalize(); G.phase = ui.phase = 'cine'; delete ui.scope; laser.visible = beam.visible = glint.visible = false; big(''); say(''); $('broken').replaceChildren(); $('skip').hidden = $('skip').disabled = false;
  if (G.ai && !mine) G.ai.remember(o.p); if (!mine) G.foeShots++;
  D.body.injury = D.state; D.body.root.visible = true; D.body.setPose(o.p, D.side * HIDE_Z); D.gun.visible = false; A.body.u.uCut.value[5] = 99; range.stands[D.side].visible = false; range.stands[A.side].visible = true; shooter(1 - o.d, o.at, 0);
  range.aimSun(D.side * 11.5);
  cine.start({ from: muzzle(A), eye: eyeOf(1 - o.d), aim: aimAt, side: D.side, recoil: (k, hit) => { if (hit && !A.body.flinch.length) A.body.hurt('DEF-spine003', dir.clone().negate(), 2.2); shooter(1 - o.d, o.at, 0, false, k, 1 / 240); }, out: o, body: D.body, wall: D.wall, fx,
    label: (n, kind) => { if ([...$('broken').children].some(l => l.textContent.startsWith(n))) return; const li = document.createElement('li'); li.className = kind; li.textContent = n + (kind === 'bone' ? ' 골절' : ' 파열'); $('broken').append(li); while ($('broken').children.length > 6) $('broken').firstChild.remove(); },
    end: () => { $('skip').hidden = true; const hit = o.segs.length; D.state = D.body.injury = o.state; hud();
      if (mine && hit) { G.hits++; G.dealt += o.dmg; } if (!hit) { big('빗나감', o.at.y > WALL.h ? '벽 위로 지나갔어요' : o.miss ? `${o.miss}cm 차이` : '바로 옆을 스쳤어요'); return; }
      const cut = o.cuts.find(c => c.kind !== 'neck'), main = ['brain', 'heart', 'cspine'].find(id => o.pieces.some(q => q.id === id)), nuts = o.pieces.filter(q => /^testis/.test(q.id)).map(q => q.id.at(-1)), both = new Set(nuts).size > 1, rod = o.pieces.some(q => q.id === 'penis'), where = main ? { brain: '뇌 관통', heart: '심장 관통', cspine: '목뼈 절단' }[main] : [...new Set(o.segs.map(s => (s.side ? (s.side === 'L' ? '왼쪽 ' : '오른쪽 ') : '') + REGIONS[s.r][0]))].slice(0, 3).join(' · ');
      big(both && !main && mine ? '알까기!' : o.kill ? (mine ? '사살' : '사망') : `-${o.dmg}`, cut && !both ? `${cut.side === 'L' ? '왼쪽' : '오른쪽'} ${cut.kind === 'arm' ? '팔' : '다리'} 절단` : main || !nuts.length && !rod ? where : both ? (rod ? '급소 전멸' : '고환 두 쪽 파열') : `급소 명중 · ${[nuts.length && (nuts[0] === 'L' ? '왼쪽' : '오른쪽') + ' 고환', rod && '음경'].filter(Boolean).join(', ')} 파열`); if (!mine) { $('hurt').classList.add('on'); buzz([120, 60, 200]); setTimeout(() => $('hurt').classList.remove('on'), 500); } },
    done: () => { big(''); $('broken').replaceChildren(); if (o.kill) { finish(mine); return; } G.phase = ui.phase = 'sync'; G.myReady = G.turn; if (G.ai) G.foeReady = G.turn; else net.send({ t: 'rdy', n: G.turn }); if (G.foeReady !== G.turn) say('상대를 기다리는 중'); sync(); } });
}
function sync() { if (G.phase === 'sync' && G.myReady === G.turn && G.foeReady === G.turn) { G.attacker = 1 - G.attacker; turn(); } }
function finish(won, why) {
  if (G.phase === 'over') return; G.phase = ui.phase = 'over'; cine.on = cine.bullet.visible = cine.dark.visible = false; delete ui.scope; big(''); say(''); document.exitPointerLock?.(); muffle(false); play('sting', 0.8, won ? 1 : 0.7); G.won = won;
  if (G.ai) data[won ? 'win' : 'lose'][G.ai.level]++; else data[won ? 'fw' : 'fl']++; data.shots += G.shots; data.hits += G.hits; save();
  $('over-t').textContent = won ? '이겼어요' : '졌어요'; $('over-p').textContent = why || (won ? '상대를 쓰러뜨렸어요.' : '상대의 총에 쓰러졌어요.'); $('over-d').replaceChildren(...[['내 사격', `${G.shots}발 중 ${G.hits}발 명중`], ['준 피해', G.dealt], ['남은 체력', P[G.me].state.hp], ['진행한 턴', G.turn]].flatMap(([a, b]) => { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; return [x, y]; })); $('again').disabled = false; $('again').textContent = '한 판 더'; $('over').showModal();
}
/// 다음 판은 진 사람이 먼저 쏜다.
function rematch() { if (G.phase !== 'over' || !G.again || !G.foeAgain) return; begin(G.me, P[foe()].name, G.won ? foe() : G.me); }
$('again').onclick = () => { wake(); lock(); G.again = true; if (G.ai) G.foeAgain = true; else { net.send({ t: 'again' }); if (!G.foeAgain) { $('again').disabled = true; $('again').textContent = '상대를 기다리는 중'; } } rematch(); };
const home = () => { $('over').close(); if (!G.ai) net.leave(); menu(); }; $('home').onclick = home; $('over').addEventListener('cancel', e => { e.preventDefault(); home(); });
$('quit').onclick = () => { if (now() - (G.askQuit || -9) < 3) { G.askQuit = 0; $('quit').textContent = '나가기'; home(); return; } G.askQuit = now(); $('quit').textContent = '한 번 더 누르면 나가요'; setTimeout(() => { $('quit').textContent = '나가기'; }, 3000); };
const skip = () => { cine.skip(); $('skip').disabled = cine.fast; }; $('skip').onclick = skip;

// ---------------------------------------------------------------- 표시

function hud() {
  [G.me, foe()].forEach((i, k) => { const s = P[i].state, el = $('p' + k), hp = el.querySelector('.hp'); hp.firstChild.style.transform = `scaleX(${s.hp / 100})`; hp.classList.toggle('low', s.hp <= 35); hp.setAttribute('aria-valuenow', s.hp);
    el.querySelector('.inj').textContent = ['arm', 'leg'].flatMap(p => ['L', 'R'].map(d => s[p][d] ? `${d === 'L' ? '왼' : '오른'}${p === 'arm' ? '팔' : '다리'} ${['', '골절', '절단'][s[p][d]]}` : '')).filter(Boolean).join(', ');
    // 거울처럼 보이도록 왼쪽 팔다리를 그림의 오른쪽에 둔다
    el.querySelector('.doll').innerHTML = `<circle cx="20" cy="9" r="6.5"/><path d="M20 22v18" style="stroke-width:12"/><path class="j${s.arm.R}" d="M9 22L6 40"/><path class="j${s.arm.L}" d="M31 22L34 40"/><path class="j${s.leg.R}" d="M16 48L14 72"/><path class="j${s.leg.L}" d="M24 48L26 72"/>`; });
}
let bigT; function big(t, sub = '', ms) { clearTimeout(bigT); const b = $('big'); b.classList.toggle('on', !!t); if (t) { b.textContent = ''; const d = document.createElement('div'); d.append(t); if (sub) { const s = document.createElement('small'); s.textContent = sub; d.append(s); } b.append(d); if (ms) bigT = setTimeout(() => b.classList.remove('on'), ms); } }
const say = t => { if ($('say').textContent !== t) $('say').textContent = t; };

// ---------------------------------------------------------------- 조작

const touch = coarse; let lockOK = !coarse && !!$('view').requestPointerLock;
function lock() { if (lockOK && !document.pointerLockElement) { try { $('view').requestPointerLock()?.catch?.(() => {}); } catch { lockOK = false; } } }
document.addEventListener('pointerlockerror', () => { G.lockFail = (G.lockFail || 0) + 1; if (G.lockFail > 2) lockOK = false; });
function moveAim(dx, dy, k) { if (G.phase !== 'aim') return; const s = k * data.sens * P[G.me].side; aim.x = clamp(aim.x + dx * s, -2.6, 2.6); aim.y = clamp(aim.y - dy * k * data.sens, 0.05, 2.6); }
function setSens(v) { data.sens = clamp(Math.round(v * 10) / 10, 0.3, 2.5); $('sens').value = $('sens-live').value = data.sens; $('sens-n').textContent = data.sens.toFixed(1); }
function scope(on = !aim.s) { if (G.phase !== 'aim' && on) return; aim.s = on; on ? ui.scope = 1 : delete ui.scope; $('b-scope').setAttribute('aria-pressed', on); play('scope'); }
function setLow(on) { pose.low = on; $('b-low').setAttribute('aria-pressed', on); }
const drag = new Map(), view = $('view');
view.addEventListener('pointerdown', e => { wake(); if (G.phase === 'cine') return; if (e.pointerType === 'mouse') { if (e.button === 2) { scope(); return; } if (e.button) return; if (G.phase === 'aim' && (document.pointerLockElement === view || !lockOK && !drag.size)) { if (lockOK) fire(); else drag.set(e.pointerId, [e.clientX, e.clientY]); } else if (G.phase === 'aim' || G.phase === 'hide') lock(); return; } drag.set(e.pointerId, [e.clientX, e.clientY]); view.setPointerCapture(e.pointerId); });
view.addEventListener('pointermove', e => { const d = drag.get(e.pointerId); if (!d) return; moveAim(e.clientX - d[0], e.clientY - d[1], aim.s ? 0.0036 : 0.011); d[0] = e.clientX; d[1] = e.clientY; });
for (const k of ['pointerup', 'pointercancel']) view.addEventListener(k, e => drag.delete(e.pointerId));
document.addEventListener('mousemove', e => { if (document.pointerLockElement === view) moveAim(e.movementX, e.movementY, aim.s ? 0.0021 : 0.0068); }); document.addEventListener('contextmenu', e => e.preventDefault());
const KEYS = { KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', KeyS: 'low', ArrowDown: 'down', ArrowUp: 'up', KeyW: 'up' };
addEventListener('keydown', e => { if (ui.screen !== 'game' || e.target.closest('dialog, input')) return; const k = KEYS[e.code], tune = G.phase === 'aim' && { KeyA: -0.1, KeyD: 0.1 }[e.code]; if (tune) { if (!e.repeat) { setSens(data.sens + tune); save(); } return; } if (k) { hold[k] = true; e.preventDefault(); } if (e.repeat) return;
  if (G.phase === 'cine') { if (e.code === 'KeyF') skip(); } else if (G.phase === 'aim') { if (['Space', 'Enter'].includes(e.code) && e.target.tagName !== 'BUTTON') { e.preventDefault(); fire(); } if (['KeyQ', 'ShiftLeft', 'KeyE'].includes(e.code)) scope(); } else if (e.code === 'KeyC') setLow(!pose.low); });
addEventListener('keyup', e => { if (KEYS[e.code]) hold[KEYS[e.code]] = false; }); addEventListener('blur', () => { for (const k in hold) hold[k] = false; });
document.querySelectorAll('[data-hold]').forEach(b => { const s = on => e => { e.preventDefault(); wake(); hold[b.dataset.hold] = on; b.classList.toggle('held', on); }; b.addEventListener('pointerdown', s(true)); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(k, s(false)); });
const tap = (id, f) => { $(id).addEventListener('pointerdown', e => { e.preventDefault(); wake(); f(); }); $(id).addEventListener('click', e => { if (!e.detail) f(); }); }; tap('b-low', () => setLow(!pose.low)); tap('b-scope', () => scope()); tap('b-fire', fire);
$('pad-hide').addEventListener('contextmenu', e => e.preventDefault());

// ---------------------------------------------------------------- 매 프레임

/// 소총을 겨눈 자세. fp면 1인칭 화면용으로 총을 눈 오른쪽 아래에 둔다.
function shooter(i, at, t, fp, kick = 0, dt = 0) {
  const p = P[i], eye = eyeOf(i), dir = V(at.x, at.y, -p.side * WALL.z).sub(eye).normalize(), right = V().crossVectors(dir, V(0, 1, 0)).normalize(), up = V().crossVectors(right, dir), B = p.body;
  B.setPose({ x: 0, c: 0, m: 0, ph: t, yaw: faceYaw(i) - 0.55 }, p.side * (STAND_Z + 0.02), 1); p.gun.visible = true; p.gun.position.copy(eye).addScaledVector(right, fp ? 0.1 : 0.03).addScaledVector(up, fp ? -0.135 : -0.115).addScaledVector(dir, fp ? 0.36 : 0.3); p.gun.position.addScaledVector(dir, -0.1 * kick).addScaledVector(up, 0.012 * kick); p.gun.lookAt(p.gun.position.clone().add(dir).addScaledVector(up, 0.06 * kick)); if (dt) B.tickFlinch(dt);
  const g = p.gun.position, h = (a, b, c) => g.clone().addScaledVector(dir, a).addScaledVector(up, b).addScaledVector(right, c); B.reach('R', h(-0.1, -0.05, 0.02), V(0, -1, 0).addScaledVector(right, 0.9)); B.reach('L', h(0.16, -0.068, -0.05), V(0, -1, 0).addScaledVector(right, -0.4)); B.cradle(right.clone().multiplyScalar(0.85).addScaledVector(dir, 0.527), up); B.root.updateMatrixWorld(true);
}
const muzzle = p => { p.gun.updateMatrixWorld(true); return V(0, 0.0625, 0.823).applyMatrix4(p.gun.matrixWorld); };
/// 상대가 보내온 조준점. 0.5초 뒤에 레이저 점으로 보인다.
function hear(m) { (G.trail ||= []).push({ at: now(), x: +m.x || 0, y: +m.y || 0, s: !!m.s }); if (G.trail.length > 60) G.trail.shift(); }
const delayed = () => { const t = now() - LASER_DELAY; return G.trail?.filter(a => a.at <= t).pop(); };

function frame(dt) {
  const t = now(); let phys = dt;
  if (G.phase === 'menu') menuView(t); else if (G.phase === 'cine') { phys = cine.tick(dt, cam); const D = P[cine.out.d].body; if (D.rag) D.tick(phys); else if (cine.on && cine.shown && cine.hit) cine.stagger(phys); }
  else if (G.phase === 'over') { const D = P[cine.out?.d ?? 0].body; if (D.rag) D.tick(dt); cam.position.x += Math.sin(t * 0.4) * dt * 0.06; }
  else if (G.phase === 'hide') hiding(dt, t); else if (G.phase === 'aim' || G.phase === 'wait') aiming(dt, t);
  if (G.phase === 'hide' || G.phase === 'aim') { const left = G.end - t, s = clamp(Math.ceil(left), 0, TURN); if (s !== G.sec) { G.sec = s; $('sec').textContent = s; $('sec').classList.toggle('hot', s <= 3); if (s <= 3 && s) { play('tick'); if (G.phase === 'hide') play('heart'); } } if (left <= 0 && G.phase === 'aim') fire(); }
  fx.tick(phys, dt);
}
function hiding(dt, t) {
  const me = P[G.me], sp = speedOf(me.state), low = pose.low || hold.low || hold.down, d = ((hold.right ? 1 : 0) - (hold.left ? 1 : 0)) * me.side, was = pose.x; pose.x = clamp(pose.x + d * WALK * sp * (low ? 0.6 : 1) * dt, -REACH, REACH); const moving = Math.abs(pose.x - was) > 1e-5;
  pose.c += clamp((low ? 1 : 0) - pose.c, -dt * 5, dt * 5); pose.m += ((moving ? 1 : 0) - pose.m) * Math.min(1, dt * 9); const ps = pose.ph; pose.ph += dt * (moving ? 0.55 + 0.45 * sp : 1); if (moving && Math.floor(ps * 2.1) !== Math.floor(pose.ph * 2.1)) play('step');
  const want = moving ? d * Math.PI / 2 : faceYaw(G.me); let dy = (want - pose.yaw + Math.PI) % (2 * Math.PI) - Math.PI; if (dy < -Math.PI) dy += 2 * Math.PI; pose.yaw += dy * Math.min(1, dt * 10);
  me.body.setPose(pose, me.side * HIDE_Z);
  if (!G.ai && t - G.sent > 0.09) { const open = exposed(pose, me.wall.holes); if (open || G.wasOpen) { G.sent = t; net.send({ t: 'pose', p: open ? { ...snapshot(), dir: moving ? d : 0 } : null }, false); } G.wasOpen = open; }
  if (G.ai) { const open = exposed(pose, me.wall.holes), a = G.ai.shoot(t < G.end - TURN ? 0 : dt, open ? { ...pose, dir: moving ? d : 0 } : null); hear(a); if (a.fire && t > G.end - TURN + 0.5 || t > G.end) { cinema(resolve(G.me, snapshot(), { x: r3(a.x), y: r3(Math.max(0.02, a.y)) })); return; } }
  const a = delayed() || { x: 0, y: 1.2, s: false }, F = P[foe()]; shooter(foe(), a, t); const spot = V(a.x, a.y, me.side * WALL.z), behind = spot.clone().setZ(me.side * (WALL.z + 0.045)); laser.visible = !!G.trail.length && me.wall.inside(a.x, a.y); laser.position.copy(behind); laser.scale.setScalar(0.3 + Math.sin(t * 23) * 0.02); beam.visible = true; beam.geometry.setFromPoints([muzzle(F), spot]); glint.visible = a.s; glint.position.copy(eyeOf(foe())).add(V(0, -0.02, -F.side * 0.6)); glint.scale.setScalar(0.5 + Math.sin(t * 5) * 0.15);
  if (t > G.end + 0.4 && !G.ai) say('상대의 사격을 기다리는 중'); range.aimSun(me.side * 11.5);
  G.camX += (pose.x * 0.62 - G.camX) * Math.min(1, dt * 5); const port = cam.aspect < 1; cam.position.set(G.camX, port ? 2.95 : 2.55, me.side * (HIDE_Z + (port ? 5.6 : 4))); cam.lookAt(G.camX * 0.92, port ? 1.25 : 1.45, me.side * 10); setFov(port ? 44 : 50);
}
function aiming(dt, t) {
  const me = P[G.me], F = P[foe()], k = (aim.s ? 0.55 : 1.7) * dt * data.sens; if (hold.left || hold.right || hold.up || hold.down || hold.low) { aim.x = clamp(aim.x + ((hold.right ? 1 : 0) - (hold.left ? 1 : 0)) * k * me.side, -2.6, 2.6); aim.y = clamp(aim.y + ((hold.up ? 1 : 0) - (hold.down || hold.low ? 1 : 0)) * k, 0.05, 2.6); }
  const [sx, sy] = sway(me.state, t - G.t0), a = { x: aim.x + sx, y: aim.y + sy }; hear({ ...a, s: aim.s });
  if (G.ai) { const q = G.ai.hide(dt, delayed()); let dy = ((q.dir ? q.dir * Math.PI / 2 : faceYaw(1)) - (G.ai.yaw || 0) + Math.PI) % (2 * Math.PI) - Math.PI; if (dy < -Math.PI) dy += 2 * Math.PI; G.ai.yaw += dy * Math.min(1, dt * 10); G.ai.last = { x: r3(q.x), c: r3(q.c), m: r3(q.m), ph: r3(q.ph), yaw: r3(G.ai.yaw) }; G.seen = exposed(q, F.wall.holes) ? G.ai.last : null; G.seenAt = t; }
  else if (t - G.sent > 0.06) { G.sent = t; net.send({ t: 'aim', x: r3(a.x), y: r3(a.y), s: aim.s ? 1 : 0 }, false); }
  // 숨은 상대는 구멍 뒤에 있을 때만 화면에 존재한다
  const see = G.seen && t - G.seenAt < 0.6; F.body.root.visible = !!see; if (see) { const s = G.seen, q = G.shown && t - G.shownAt < 0.3 ? G.shown : { ...s }; for (const n of ['x', 'c', 'm']) q[n] += (s[n] - q[n]) * Math.min(1, dt * 14); q.yaw = s.yaw; q.ph = s.ph; G.shown = q; G.shownAt = t; F.body.setPose(q, F.side * HIDE_Z); }
  shooter(G.me, a, t, true); me.body.u.uCut.value[5] = 1.44; me.body.root.visible = me.gun.visible = !aim.s; range.aimSun(F.side * 11.5);
  cam.position.copy(eyeOf(G.me)); cam.lookAt(a.x, a.y, F.side * WALL.z); setFov(aim.s ? 6.8 : 44, aim.s);
  if (!touch && lockOK && document.pointerLockElement !== view && G.phase === 'aim') say('화면을 클릭하면 마우스로 조준할 수 있어요'); else if (G.phase === 'wait') say(''); else say('');
}
let last = 0, slow = 0; function loop(ms) { requestAnimationFrame(loop); const raw = (ms - last) / 1000, dt = Math.min(0.05, raw); last = ms; if (document.hidden) return; if (raw < 0.5) { slow = slow * 0.97 + raw * 0.03; if (slow > 0.034 && (G.q || 1) > 0.55) { G.q = (G.q || 1) - 0.15; slow = 0.02; resize(); } } frame(dt); renderer.render(scene, cam); }

if (['localhost', '127.0.0.1'].includes(location.hostname)) window.__g = { G, P: () => P, pose, aim, data, resolve, cinema, cine: () => cine, fire, begin, frame, render: () => renderer.render(scene, cam), cam: () => cam, fx: () => fx, AI };
boot();
