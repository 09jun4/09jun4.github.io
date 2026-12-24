import * as THREE from 'three';
import { FighterDef } from '../types';
import { Fighter } from '../characters/Fighter';
import { Effects } from '../rendering/Effects';
import { audio } from '../core/Audio';

/**
 * 캐릭터 선택 화면의 3D 무대. 캐릭터가 포즈를 잡으면 수호령(또는 호흡 오라)이 함께 등장하는 시네마틱 연출.
 */
export class Preview {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  fx: Effects;
  f: Fighter | null = null;
  t = 0;
  private spot: THREE.SpotLight;
  private lines: THREE.Mesh;

  constructor(overlay: HTMLElement) {
    this.fx = new Effects(overlay);
    const s = this.scene;
    s.background = new THREE.Color(0x111111);
    s.add(this.fx.group);
    s.add(new THREE.HemisphereLight(0xffffff, 0x333344, 1.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 6, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); s.add(key);
    const rim = new THREE.DirectionalLight(0xff4fd8, 2); rim.position.set(-4, 3, -5); s.add(rim);
    this.spot = new THREE.SpotLight(0xffe27a, 40, 20, 0.5, 0.6); this.spot.position.set(0, 8, 2); s.add(this.spot, this.spot.target);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 48), new THREE.MeshToonMaterial({ color: 0x2a2a30 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
    // 만화풍 집중선 배경
    const c = document.createElement('canvas'); c.width = c.height = 512;
    const x = c.getContext('2d')!;
    x.fillStyle = '#151515'; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) { const a = Math.random() * Math.PI * 2, w = 0.004 + Math.random() * 0.012; x.fillStyle = `rgba(255,255,255,${0.05 + Math.random() * 0.12})`; x.beginPath(); x.moveTo(256, 256); x.arc(256, 256, 400, a, a + w); x.fill(); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    this.lines = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ map: tex, fog: false }));
    this.lines.position.set(0, 2, -6); s.add(this.lines);
    this.camera.position.set(0, 1.6, 7);
  }

  show(def: FighterDef, costume: number, level: number) {
    if (this.f) this.f.dispose(this.scene);
    const f = new Fighter(def, 'player', level, costume);
    f.yaw = 0.25;
    this.scene.add(f.root);
    f.attachStand(this.scene);
    f.tryGLB();
    this.f = f; this.t = 0;
    f.anim.play([{ t: 0, pose: 'ready' }, { t: 0.25, pose: 'pose_A' }, { t: 0.55, pose: 'pose_B' }, { t: 0.8, pose: 'pose_point' }, { t: 1, pose: 'ready' }], 2.2, 'full', 16);
    f.after(0.7, () => {
      if (f.stand) { f.stand.summon(true); audio.play('summon', { pitch: def.voice.pitch }); }
      this.fx.ring(new THREE.Vector3(0, 0.05, 0), def.hitColor, 3, 0.7);
      this.fx.burst(new THREE.Vector3(0, 1.2, 0), def.stand?.color ?? def.ripple ?? 0xffffff, 60, 6, 0.4, 0.8, 0);
    });
    (this.lines.material as THREE.MeshBasicMaterial).color.set(def.hitColor).lerp(new THREE.Color(0xffffff), 0.6);
  }

  update(dt: number) {
    this.t += dt;
    const f = this.f;
    if (f) {
      for (const t of [...f.timers]) { t.t -= dt; if (t.t <= 0) { f.timers.splice(f.timers.indexOf(t), 1); t.fn(); } }
      f.anim.setBase('idle'); f.anim.update(dt);
      f.yaw = 0.25 + Math.sin(this.t * 0.4) * 0.25;
      f.root.rotation.y = f.yaw;
      f.stand?.update(dt, this.t);
      if (f.def.ripple && Math.random() < 0.4) this.fx.aura(f.pos, f.def.ripple, 1, 0.6);
    }
    // 카메라 돌리 인
    const k = Math.min(1, this.t / 1.2), e = 1 - Math.pow(1 - k, 3);
    const h = f?.def.body.height ?? 1.8;
    // 세로 화면(모바일)은 아래 절반을 정보 패널이 가리므로 더 멀리서, 인물을 위쪽에 둬요.
    const tall = this.camera.aspect < 1;
    this.camera.position.set(Math.sin(this.t * 0.2) * 0.6 + (tall ? 0 : 0.9), 1.1 + h * 0.25, (7.5 - e * 1.6) * (tall ? 1.75 : 1));
    this.camera.lookAt(tall ? 0 : 0.7, h * (tall ? 0.05 : 0.55), 0);
    this.lines.rotation.z += dt * 0.05;
    this.fx.update(dt, this.camera);
  }
}
