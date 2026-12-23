// 온라인 매칭: Firebase Realtime Database에서 두 사람을 짝짓고, 경기는 WebRTC로 서로 직접 주고받는다.
// 직접 연결이 막힌 네트워크에서는 데이터베이스를 거쳐 전달한다.
import config from './firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/12.8.0/';
const VERSION = '1';                 // 통신 형식이 바뀌면 올린다. 다른 버전끼리는 만나지 않는다
const ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }];
const local = ['localhost', '127.0.0.1'].includes(location.hostname), emulator = local && new URLSearchParams(location.search).get('emu');
const forceRelay = local && new URLSearchParams(location.search).has('relay');
const $ = id => document.getElementById(id);

let fb, db, uid, clock = 0;          // Firebase 함수들, 데이터베이스, 내 익명 ID, 서버와의 시계 차이
let run = 0;                         // 찾기나 경기가 바뀔 때마다 증가. 늦게 끝난 옛 작업을 버린다
let s = null;                        // 지금 진행 중인 방

const tell = (method, arg = '') => window.RFCNet.unity?.SendMessage('Online', method, arg);
const clean = t => t.replace(/[<>|\p{C}]/gu, '').trim().slice(0, 12);
const at = p => fb.ref(db, p);

async function ready() {
  if (uid) { fb.goOnline(db); return; }
  const [app, auth, rtdb] = await Promise.all(['app', 'auth', 'database'].map(m => import(`${SDK}firebase-${m}.js`)));
  fb = { ...rtdb };
  const a = app.initializeApp(emulator ? { apiKey: 'demo', projectId: 'demo-rfc', databaseURL: 'http://127.0.0.1:9000?ns=demo-rfc-default-rtdb' } : config, 'rfc');
  const au = auth.getAuth(a); db = fb.getDatabase(a);
  if (emulator) { auth.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true }); fb.connectDatabaseEmulator(db, '127.0.0.1', 9000); }
  await auth.setPersistence(au, auth.browserSessionPersistence);
  uid = (au.currentUser || (await auth.signInAnonymously(au)).user).uid;
  fb.onValue(at('.info/serverTimeOffset'), v => { clock = v.val() || 0; });
}

// ---------------------------------------------------------------- 방

function drop(room) {
  if (!room) return;
  room.off.splice(0).forEach(f => f()); clearInterval(room.beat); clearTimeout(room.giveUp);
  room.pc?.close(); room.pc = null;
}

/// 내가 앉아 있을 때만 대기 칸을 비운다. 첫 호출에는 값을 몰라 null이 오므로, 그때 그만두면 안 된다.
const vacate = slot => fb.runTransaction(slot, c => !c || c.id === uid ? null : undefined).catch(() => {});

async function makeRoom(me) {
  const id = fb.push(at('rooms')).key, r = at(`rooms/${id}`);
  await fb.set(r, { host: uid, hn: me.name });
  fb.onDisconnect(r).remove();
  return { ...me, id, r, host: true, off: [] };
}

function hostWaits(room, n) {
  room.off.push(fb.onValue(fb.child(room.r, 'gn'), v => {
    if (!v.exists() || n !== run || room.foe) return;
    room.foe = clean(v.val()) || 'PLAYER'; clearInterval(room.beat);
    if (room.slot) { fb.onDisconnect(room.slot).cancel(); vacate(room.slot); }
    if (room.code) fb.remove(room.code).catch(() => {});
    connect(room, n);
  }));
}

/// 다른 사람의 방에 들어간다. 그 사이 방이 사라졌으면 null.
async function enter(id, me) {
  const r = at(`rooms/${id}`);
  try {
    await fb.update(r, { guest: uid, gn: me.name });
    const v = (await fb.get(r)).val();
    if (!v?.host) return null;
    fb.onDisconnect(r).remove();
    return { ...me, id, r, host: false, off: [], foe: clean(v.hn) || 'PLAYER' };
  } catch { return null; }
}

/// 대기 칸은 하나다. 비어 있으면 내가 앉고, 누가 앉아 있으면 그 사람과 짝이 된다.
async function quick(me) {
  const n = ++run; await ready(); if (n !== run) return;
  const slot = at(`wait/${VERSION}`), room = await makeRoom(me); room.slot = slot;
  if (n !== run) { fb.remove(room.r); return; }
  s = room; hostWaits(room, n); status('상대를 찾는 중입니다. 더미로 연습하고 계세요.'); tell('OnSearching');
  const sit = async () => {
    let took = null;
    const res = await fb.runTransaction(slot, c => {
      took = c && c.id !== uid && Date.now() + clock - c.at < 25000 ? c : null;
      return took ? null : { id: uid, room: room.id, at: fb.serverTimestamp() };
    });
    if (n !== run || room.foe) { if (!took && res.committed) vacate(slot); return; }
    if (!took) { fb.onDisconnect(slot).remove(); return; }
    const joined = await enter(took.room, me);
    if (n !== run || room.foe) { if (joined) fb.remove(joined.r); return; }
    if (!joined) return sit();
    drop(room); fb.onDisconnect(slot).cancel(); fb.remove(room.r); s = joined; connect(joined, n);
  };
  await sit();
  if (s === room && !room.foe) room.beat = setInterval(() => sit().catch(console.error), 8000);
}

const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
async function createCode(me) {
  const n = ++run; await ready(); if (n !== run) return;
  const room = await makeRoom(me);
  const code = Array.from(crypto.getRandomValues(new Uint8Array(5)), b => LETTERS[b % LETTERS.length]).join('');
  room.code = at(`codes/${code}`);
  await fb.set(room.code, { id: uid, room: room.id, v: VERSION }); fb.onDisconnect(room.code).remove();
  if (n !== run) { fb.remove(room.r); fb.remove(room.code); return; }
  s = room; hostWaits(room, n); status('친구를 기다리는 중입니다.', code); tell('OnSearching');
}

async function joinCode(me, code) {
  const n = ++run; await ready(); if (n !== run) return true;
  const c = (await fb.get(at(`codes/${code}`))).val();
  if (!c) return '그 코드의 방이 없습니다. 코드를 다시 확인해 주세요.';
  if (c.v !== VERSION) return '게임 버전이 서로 다릅니다. 두 사람 모두 새로고침해 주세요.';
  const room = await enter(c.room, me);
  if (!room) return '이미 경기가 시작된 방입니다.';
  if (n !== run) { fb.remove(room.r); return true; }
  s = room; connect(room, n); status('친구와 연결하는 중입니다.'); tell('OnSearching');
  return true;
}

// ---------------------------------------------------------------- 연결

function connect(room, n) {
  status(`${room.foe} 님과 연결하는 중입니다.`);
  const mine = room.host ? 'h' : 'g', theirs = room.host ? 'g' : 'h', ref = k => fb.child(room.r, k);
  const pc = room.pc = new RTCPeerConnection({ iceServers: ICE });
  let early = [];                    // 상대 설명보다 먼저 온 후보
  const channels = { r: null, u: null };
  const opened = () => { if (channels.r?.readyState === 'open' && channels.u?.readyState === 'open' && !forceRelay) begin(room, n, false); };
  const adopt = (k, c) => { channels[k] = c; c.binaryType = 'arraybuffer'; c.onopen = opened; c.onmessage = e => receive(room, new Uint8Array(e.data)); c.onclose = () => { if (room.live && !room.relay) lost(room); }; opened(); };
  room.channels = channels;
  if (room.host) { adopt('r', pc.createDataChannel('r')); adopt('u', pc.createDataChannel('u', { ordered: false, maxRetransmits: 0 })); }
  else pc.ondatachannel = e => adopt(e.channel.label === 'r' ? 'r' : 'u', e.channel);
  pc.onicecandidate = e => { if (e.candidate && !room.live) fb.push(ref('c' + mine), JSON.stringify(e.candidate)).catch(() => {}); };
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' && room.live && !room.relay) lost(room); };
  const heard = async d => { await pc.setRemoteDescription(d); early.forEach(c => pc.addIceCandidate(c).catch(() => {})); early = null; };
  room.off.push(fb.onChildAdded(ref('c' + theirs), v => { const c = JSON.parse(v.val()); early ? early.push(c) : pc.addIceCandidate(c).catch(() => {}); }));
  room.off.push(fb.onValue(ref(room.host ? 'answer' : 'offer'), async v => {
    if (!v.exists() || pc.remoteDescription) return;
    try {
      await heard({ type: room.host ? 'answer' : 'offer', sdp: v.val() });
      if (!room.host) { await pc.setLocalDescription(await pc.createAnswer()); await fb.set(ref('answer'), pc.localDescription.sdp); }
    } catch (e) { console.warn('direct connection failed', e); }
  }));
  if (room.host) pc.createOffer().then(o => pc.setLocalDescription(o)).then(() => fb.set(ref('offer'), pc.localDescription.sdp)).catch(e => console.warn(e));
  // 직접 연결이 안 되면 방장이 우회를 정한다
  room.off.push(fb.onValue(ref('relay'), v => { if (v.val() && !room.live) begin(room, n, true); }));
  if (room.host) room.giveUp = setTimeout(() => { if (!room.live && n === run) fb.set(ref('relay'), true).catch(() => {}); }, forceRelay ? 500 : 7000);
  // 상대가 연결 전에 나갔다
  // 방이 지워지면 읽을 권한도 사라져서, 값 대신 취소로 알려올 수 있다
  const gone = () => { if (room.relay || !room.live) lost(room); };
  room.off.push(fb.onValue(ref('host'), v => { if (!v.exists()) gone(); }, gone));
  if (!room.host) room.giveUp = setTimeout(() => { if (!room.live) lost(room); }, 15000);
}

function begin(room, n, relay) {
  if (room.live || n !== run) return;
  room.live = true; room.relay = relay; clearTimeout(room.giveUp); window.RFCNet.inbox.length = 0;
  if (relay) {
    room.pc?.close(); const theirs = room.host ? 'g' : 'h';
    room.off.push(fb.onChildAdded(fb.child(room.r, 'm' + theirs), v => { receive(room, unpack(v.val())); fb.remove(v.ref).catch(() => {}); }));
    room.off.push(fb.onValue(fb.child(room.r, 'f' + theirs), v => { if (v.exists()) receive(room, unpack(v.val())); }));
  } else {
    // 서로 직접 이어졌으니 서버 접속은 끊어 자리를 비운다
    room.off.splice(0).forEach(f => f());
    setTimeout(async () => { if (s !== room) return; if (room.host) { fb.onDisconnect(room.r).cancel(); await fb.remove(room.r).catch(() => {}); } else fb.onDisconnect(room.r).cancel(); setTimeout(() => { if (s === room) fb.goOffline(db); }, 1500); }, 1500);
  }
  status(null);
  const names = room.host ? [room.name, room.foe] : [room.foe, room.name];
  tell('OnMatched', [room.host ? 1 : 0, relay ? 1 : 0, ...names].join('|'));
}

const BYE = 9;
const pack = u => btoa(String.fromCharCode(...u)), unpack = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));

function receive(room, u) {
  if (room !== s) return;
  if (u[0] === BYE) { lost(room); return; }
  const box = window.RFCNet.inbox; box.push(u); if (box.length > 200) box.shift();
}

function send(u, reliable) {
  const room = s; if (!room?.live) return;
  if (!room.relay) { const c = room.channels[reliable ? 'r' : 'u']; if (c.readyState === 'open' && (reliable || c.bufferedAmount < 20000)) c.send(u); return; }
  const mine = room.host ? 'h' : 'g';
  if (reliable) fb.push(fb.child(room.r, 'm' + mine), pack(u)).catch(() => {});
  else if (performance.now() - (room.sent || 0) > 60) { room.sent = performance.now(); fb.set(fb.child(room.r, 'f' + mine), pack(u)).catch(() => {}); }
}

function lost(room) {
  if (room !== s) return;
  const live = room.live; drop(room); s = null; run++;
  if (live) tell('OnLost');
  else { status(null); tell('OnCancelled'); open('상대와 연결하지 못했습니다. 다시 시도해 주세요.'); }
}

/// 찾기 취소, 또는 경기에서 나가기.
function leave() {
  run++; status(null); const room = s; s = null; if (!room) return;
  if (room.live) { s = room; send(new Uint8Array([BYE]), true); s = null; }
  const gone = () => { if (room.slot && !room.foe) vacate(room.slot); if (room.code) fb.remove(room.code).catch(() => {}); if (!room.live || room.relay) fb.remove(room.r).catch(() => {}); drop(room); };
  setTimeout(gone, room.live ? 300 : 0);
}

// ---------------------------------------------------------------- 화면

function status(text, code) {
  $('finding').hidden = !text; if (!text) return;
  $('findmsg').textContent = text; $('findcode').hidden = !code;
  if (code) $('findcode').textContent = code;
}

function say(t) { $('neterr').textContent = t || ''; }

function open(message) {
  const off = !config.apiKey && !emulator;
  $('nick').value = localStorage.getItem('rfc-nick') || '';
  say(off ? '온라인 대전은 준비 중입니다.' : message);
  for (const b of $('net').querySelectorAll('button:not(#netclose)')) b.disabled = off;
  if (!$('net').open) $('net').showModal();
}

async function go(action) {
  const name = clean($('nick').value) || 'PLAYER' + Math.floor(100 + Math.random() * 900);
  localStorage.setItem('rfc-nick', name); say('서버에 연결하는 중입니다.');
  const buttons = $('net').querySelectorAll('button:not(#netclose)'); buttons.forEach(b => { b.disabled = true; });
  try { const r = await action({ name }); if (typeof r === 'string') say(r); else $('net').close(); }
  catch (e) { console.error(e); run++; say('서버에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요.'); }
  buttons.forEach(b => { b.disabled = false; });
}

$('quick').onclick = () => go(quick);
$('create').onclick = () => go(createCode);
$('joinform').onsubmit = e => { e.preventDefault(); const c = $('code').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length !== 5) { say('다섯 글자 코드를 입력해 주세요.'); return; } go(me => joinCode(me, c)); };
$('netclose').onclick = () => { if (!s) run++; $('net').close(); };
$('net').addEventListener('close', () => { $('unity-canvas').focus(); tell('OnFormClosed'); });
$('findcancel').onclick = () => { leave(); $('unity-canvas').focus(); tell('OnCancelled'); };
$('findcode').onclick = () => navigator.clipboard?.writeText($('findcode').textContent).then(() => { $('findmsg').textContent = '코드를 복사했습니다. 친구에게 보내주세요.'; }, () => {});
addEventListener('pagehide', leave);

window.RFCNet = { inbox: [], unity: null, open, leave, send };
