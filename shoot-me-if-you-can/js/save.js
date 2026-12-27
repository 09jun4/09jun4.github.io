// 기록과 설정. 기본은 브라우저 저장, 구글로 로그인하면 계정(Firestore smiyc_users/{uid})에도 저장한다.
const KEY = 'smiyc', FRESH = () => ({ nick: '', sens: 1, vol: 0.8, mus: 0.7, blood: true, level: 1, ok: false, win: [0, 0, 0], lose: [0, 0, 0], fw: 0, fl: 0, shots: 0, hits: 0 });
let uid = '', auth = null, timer = 0;
const slot = () => KEY + (uid ? ':' + uid : ''), read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
export const data = Object.assign(FRESH(), read(KEY)); export const cloud = { note: '' }; let changed = () => {};
export const onChange = f => { changed = f; };
const put = () => { try { localStorage.setItem(slot(), JSON.stringify(data)); } catch { /* 저장 공간이 막힌 브라우저 */ } };
export function save() { put(); if (uid) { clearTimeout(timer); timer = setTimeout(push, 1200); } }
const ref = () => auth.F.doc(auth.db, 'smiyc_users', uid);
async function push() { if (!uid) return; try { await auth.F.setDoc(ref(), { save: JSON.stringify(data), updatedAt: auth.F.serverTimestamp() }); cloud.note = ''; } catch (e) { console.warn('save', e); cloud.note = e.code === 'permission-denied' ? '서버 규칙이 아직 게시되지 않아 이 기기에만 저장돼요.' : '지금은 이 기기에만 저장돼요.'; changed(); } }
const load = d => { for (const k in data) delete data[k]; Object.assign(data, FRESH(), d); changed(); };

import('../../js/auth.js').then(a => {
  auth = a; const app = a.inAppBrowser(); if (app) cloud.note = a.inAppText(app);
  a.onUser(async ({ user }) => {
    if (!user) { if (uid) { uid = ''; load(read(KEY)); } changed(); return; }
    if (uid === user.uid) return; const id = uid = user.uid; let remote = null, failed = false;
    try { const d = await a.F.getDoc(ref()); if (d.exists()) remote = JSON.parse(d.data().save); } catch (e) { failed = true; console.warn('load', e); cloud.note = '계정 기록을 불러오지 못해 이 기기의 기록을 써요.'; }
    if (id !== uid) return; const guest = read(KEY), local = read(slot());
    if (remote || local) load(remote || local); else if (guest) { load(guest); localStorage.removeItem(KEY); }
    put(); if (!remote && !failed) push(); changed();
  });
}).catch(e => console.warn('login off', e));
