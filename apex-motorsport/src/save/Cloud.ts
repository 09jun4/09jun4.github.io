// Google sign-in + account save (Firebase Auth + Firestore), modelled on
// track-master/circuit/js/cloud.js. Uses the site project, so signing in on
// the site signs in here too. Without config/SDK everything stays local.
//
// Firestore: apex_users/{uid} { save: JSON string, updatedAt } — owner only
// (rules: ../../firestore.rules).
import { sanitize, type Store } from './Save';

/* eslint-disable @typescript-eslint/no-explicit-any */
type SDK = any;
declare global {
  interface Window { FirebaseSDK?: SDK; APEX_FIREBASE_CONFIG?: Record<string, string> }
}

// SHA-256 of the site owner's lowercase Google e-mail (the address is not published).
const ADMIN_SHA256 = ['c94452ff79ea035becf03e8b1575c2728bd33fd4fab06e92a8091383399f1991'];

async function checkAdmin(u: { email?: string | null; emailVerified?: boolean }) {
  if (!u?.email || !u.emailVerified || !crypto?.subtle) return false;
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(u.email.trim().toLowerCase()));
    const hex = Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
    return ADMIN_SHA256.includes(hex);
  } catch {
    return false;
  }
}

/** Google blocks sign-in inside in-app webviews. Returns the app name or ''. */
export function inAppBrowser(): string {
  const ua = navigator.userAgent || '';
  if (!/Instagram|FBAN|FBAV|KAKAOTALK|NAVER\(inapp|Line\/|everytimeApp|DaumApps|wv\)/i.test(ua)) return '';
  if (/KAKAOTALK/i.test(ua)) return '카카오톡';
  if (/Instagram/i.test(ua)) return '인스타그램';
  if (/FBAN|FBAV/i.test(ua)) return '페이스북';
  if (/NAVER/i.test(ua)) return '네이버';
  return '앱';
}

export class Cloud {
  readonly enabled: boolean;
  state: 'out' | 'pending' | 'in' = 'out';
  user: { uid: string; name: string } | null = null;
  isAdmin = false;
  error = '';
  onChange: () => void = () => {};
  private auth: any;
  private db: any;
  private sdk: SDK;
  private provider: any;

  constructor(private store: Store) {
    const sdk = (this.sdk = window.FirebaseSDK);
    const cfg = window.APEX_FIREBASE_CONFIG ?? {};
    this.enabled = !!(sdk && cfg.apiKey && cfg.projectId);
    if (!this.enabled) return;
    // Default app name + default persistence so the site login carries over.
    const app = sdk.initializeApp(cfg);
    this.auth = sdk.getAuth(app);
    this.db = sdk.getFirestore(app);
    this.provider = new sdk.GoogleAuthProvider();
    this.provider.setCustomParameters({ prompt: 'select_account' });
    sdk.getRedirectResult(this.auth).catch((e: any) => this.fail(e));
    sdk.onAuthStateChanged(this.auth, (u: any) => this.authChanged(u));
  }

  private ref(uid: string) {
    return this.sdk.doc(this.db, 'apex_users', uid);
  }

  private errText(e: any) {
    const code = e?.code ?? '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return '';
    if (code === 'auth/unauthorized-domain') return '이 주소는 아직 로그인 허용 도메인에 등록되지 않았어요.';
    if (code === 'auth/network-request-failed' || code === 'unavailable') return '네트워크 연결을 확인해 주세요.';
    if (code === 'permission-denied') return '서버가 저장을 거부했어요. (보안 규칙 게시 필요)';
    return `로그인 중 문제가 생겼어요. (${code || 'unknown'})`;
  }

  private fail(e: any) {
    this.error = this.errText(e);
    this.onChange();
  }

  async signIn() {
    this.error = '';
    const app = inAppBrowser();
    if (app) {
      this.error = `${app} 안의 브라우저에서는 구글 로그인이 막혀 있어요. 오른쪽 위 메뉴에서 "다른 브라우저로 열기"를 눌러 크롬이나 사파리에서 열어 주세요.`;
      this.onChange();
      return;
    }
    if (!this.enabled) return;
    try {
      await this.sdk.signInWithPopup(this.auth, this.provider);
    } catch (e: any) {
      if (e?.code === 'auth/popup-blocked' || e?.code === 'auth/operation-not-supported-in-this-environment') {
        await this.sdk.signInWithRedirect(this.auth, this.provider);
      } else this.fail(e);
    }
  }

  signOut() {
    if (this.enabled) this.sdk.signOut(this.auth);
  }

  private async authChanged(u: any) {
    if (!u) {
      const was = this.state === 'in';
      this.state = 'out';
      this.user = null;
      this.isAdmin = this.store.admin = false;
      if (was || this.store.uid) this.store.detachAccount();
      this.onChange();
      return;
    }
    this.state = 'pending';
    this.user = { uid: u.uid, name: u.displayName ?? '' };
    this.store.status = 'loading';
    this.onChange();
    try {
      const [snap, admin] = await Promise.all([this.sdk.getDoc(this.ref(u.uid)), checkAdmin(u)]);
      if (this.user?.uid !== u.uid) return; // signed out meanwhile
      this.isAdmin = this.store.admin = admin;
      let remote = null;
      const d = snap.exists() ? snap.data() : null;
      if (d && typeof d.save === 'string') {
        try { remote = sanitize(JSON.parse(d.save)); } catch { remote = null; }
      }
      this.state = 'in';
      this.store.attachAccount(u.uid, remote, {
        set: (save) => this.sdk.setDoc(this.ref(u.uid), { save: JSON.stringify(save), updatedAt: this.sdk.serverTimestamp() }),
      });
      if (admin) this.store.grantAll(); // site owner: every car and part, unlimited money
    } catch (e) {
      console.error('[APEX] load failed', e);
      this.state = 'in';
      this.store.status = 'error';
      this.fail(e);
    }
    this.onChange();
  }
}
