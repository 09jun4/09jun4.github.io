// 친구 대전: 방 코드로 만나고, 경기는 WebRTC로 서로 직접 주고받는다. 막힌 네트워크에서는 데이터베이스로 우회한다.
// ragdoll-fighting/online.js 와 같은 서버 구조(codes, rooms)를 쓰므로 규칙을 새로 게시할 필요가 없다.
import { MATCH } from './firebase-config.js';
const SDK = 'https://www.gstatic.com/firebasejs/13.1.0/', ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }];
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', forceRelay = new URLSearchParams(location.search).has('relay');
let fb, db, uid, run = 0, s = null;
export const on = { open() {}, msg() {}, lost() {} };
export const ready = !!MATCH.apiKey, clean = t => String(t || '').replace(/[<>|\p{C}]/gu, '').trim().slice(0, 12);
const at = p => fb.ref(db, p), pack = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))), unpack = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t), c => c.charCodeAt(0))));

async function boot() {
  if (uid) { fb.goOnline(db); return; }
  const [app, auth, rtdb] = await Promise.all(['app', 'auth', 'database'].map(m => import(`${SDK}firebase-${m}.js`)));
  const a = app.initializeApp(MATCH, 'smiyc-match'), au = auth.getAuth(a); await auth.setPersistence(au, auth.browserSessionPersistence);
  const u = (au.currentUser || (await auth.signInAnonymously(au)).user).uid; fb = rtdb; db = fb.getDatabase(a); uid = u;
}
function drop(r) { r.off.splice(0).forEach(f => f()); clearTimeout(r.giveUp); r.pc?.close(); r.pc = null; }

export async function create(name) {
  const n = ++run; await boot(); if (n !== run) return null;
  const id = fb.push(at('rooms')).key, r = at(`rooms/${id}`), room = { id, r, host: true, off: [], name };
  await fb.set(r, { host: uid, hn: name }); fb.onDisconnect(r).remove();
  const code = Array.from(crypto.getRandomValues(new Uint8Array(5)), b => LETTERS[b % LETTERS.length]).join('');
  room.code = at(`codes/${code}`); await fb.set(room.code, { id: uid, room: id, v: '1' }); fb.onDisconnect(room.code).remove();
  if (n !== run) { fb.remove(r); fb.remove(room.code); return null; }
  s = room; room.off.push(fb.onValue(fb.child(r, 'gn'), v => { if (!v.exists() || n !== run || room.foe) return; room.foe = clean(v.val()) || '친구'; fb.remove(room.code).catch(() => {}); connect(room, n); }));
  return code;
}
/// 성공하면 null, 아니면 안내 문구.
export async function join(name, code) {
  const n = ++run; await boot(); if (n !== run) return null;
  const c = (await fb.get(at(`codes/${code}`))).val(); if (!c) return '그 코드의 방이 없어요. 친구가 방을 열어 둔 상태인지 확인해 주세요.';
  const r = at(`rooms/${c.room}`); let v;
  try { await fb.update(r, { guest: uid, gn: name }); v = (await fb.get(r)).val(); } catch { return '이미 경기가 시작된 방이에요.'; }
  if (!v?.host) return '방이 방금 닫혔어요. 친구에게 새 링크를 받아 주세요.';
  fb.onDisconnect(r).remove(); if (n !== run) { fb.remove(r); return null; }
  s = { id: c.room, r, host: false, off: [], name, foe: clean(v.hn) || '친구' }; connect(s, n); return null;
}

function connect(room, n) {
  const mine = room.host ? 'h' : 'g', theirs = room.host ? 'g' : 'h', ref = k => fb.child(room.r, k), pc = room.pc = new RTCPeerConnection({ iceServers: ICE }), ch = room.ch = {}; let early = [];
  const opened = () => { if (ch.r?.readyState === 'open' && ch.u?.readyState === 'open' && !forceRelay) begin(room, n, false); };
  const adopt = c => { ch[c.label] = c; c.onopen = opened; c.onmessage = e => receive(room, JSON.parse(e.data)); c.onclose = () => { if (room.live && !room.relay) lost(room); }; opened(); };
  if (room.host) { adopt(pc.createDataChannel('r')); adopt(pc.createDataChannel('u', { ordered: false, maxRetransmits: 0 })); } else pc.ondatachannel = e => adopt(e.channel);
  pc.onicecandidate = e => { if (e.candidate && !room.live) fb.push(ref('c' + mine), JSON.stringify(e.candidate)).catch(() => {}); };
  pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' && room.live && !room.relay) lost(room); };
  room.off.push(fb.onChildAdded(ref('c' + theirs), v => { const c = JSON.parse(v.val()); early ? early.push(c) : pc.addIceCandidate(c).catch(() => {}); }));
  room.off.push(fb.onValue(ref(room.host ? 'answer' : 'offer'), async v => { if (!v.exists() || pc.remoteDescription) return;
    try { await pc.setRemoteDescription({ type: room.host ? 'answer' : 'offer', sdp: v.val() }); early.forEach(c => pc.addIceCandidate(c).catch(() => {})); early = null; if (!room.host) { await pc.setLocalDescription(await pc.createAnswer()); await fb.set(ref('answer'), pc.localDescription.sdp); } } catch (e) { console.warn('direct connection failed', e); } }));
  if (room.host) pc.createOffer().then(o => pc.setLocalDescription(o)).then(() => fb.set(ref('offer'), pc.localDescription.sdp)).catch(e => console.warn(e));
  room.off.push(fb.onValue(ref('relay'), v => { if (v.val() && !room.live) begin(room, n, true); }));
  const gone = () => { if (room.relay || !room.live) lost(room); };
  room.off.push(fb.onValue(ref('host'), v => { if (!v.exists()) gone(); }, gone));
  room.giveUp = room.host ? setTimeout(() => { if (!room.live && n === run) fb.set(ref('relay'), true).catch(() => {}); }, forceRelay ? 500 : 7000) : setTimeout(() => { if (!room.live) lost(room); }, 16000);
}
function begin(room, n, relay) {
  if (room.live || n !== run) return; room.live = true; room.relay = relay; clearTimeout(room.giveUp); const theirs = room.host ? 'g' : 'h';
  if (relay) { room.pc?.close(); room.off.push(fb.onChildAdded(fb.child(room.r, 'm' + theirs), v => { receive(room, unpack(v.val())); fb.remove(v.ref).catch(() => {}); })); room.off.push(fb.onValue(fb.child(room.r, 'f' + theirs), v => { if (v.exists()) receive(room, unpack(v.val())); })); }
  else { room.off.splice(0).forEach(f => f()); setTimeout(async () => { if (s !== room) return; fb.onDisconnect(room.r).cancel(); if (room.host) await fb.remove(room.r).catch(() => {}); setTimeout(() => { if (s === room) fb.goOffline(db); }, 1500); }, 1500); }
  on.open({ host: room.host, foe: room.foe });
}
function receive(room, m) { if (room !== s) return; m.t === 'bye' ? lost(room) : on.msg(m); }
export function send(m, reliable = true) {
  const room = s; if (!room?.live) return;
  if (!room.relay) { const c = room.ch[reliable ? 'r' : 'u']; if (c.readyState === 'open' && (reliable || c.bufferedAmount < 20000)) c.send(JSON.stringify(m)); return; }
  const mine = room.host ? 'h' : 'g';
  if (reliable) fb.push(fb.child(room.r, 'm' + mine), pack(m)).catch(() => {}); else if (performance.now() - (room.sent || 0) > 90) { room.sent = performance.now(); fb.set(fb.child(room.r, 'f' + mine), pack(m)).catch(() => {}); }
}
function lost(room) { if (room !== s) return; const live = room.live; drop(room); s = null; run++; on.lost(live); }
export function leave() {
  run++; const room = s; if (!room) return; if (room.live) send({ t: 'bye' }); s = null;
  setTimeout(() => { if (room.code) fb.remove(room.code).catch(() => {}); if (!room.live || room.relay) fb.remove(room.r).catch(() => {}); drop(room); }, room.live ? 300 : 0);
}
addEventListener('pagehide', leave);
