import * as THREE from 'three';
import { StandSpec } from '../types';
import { buildRig, RigModel } from './Rig';
import { Animator } from './Animator';

/**
 * 수호령(스탠드): 본체와 별개의 모델·리그·애니메이터를 가진 독립 캐릭터.
 * - 평소엔 본체 어깨 뒤에 떠서 따라다니고(부드러운 추종 + 둥실거림)
 * - 수호령 공격 때는 본체 앞으로 튀어나가 같은 동작을 동기화해 재생해요.
 * - ACT 단계가 있는 수호령은 setAct 로 외형을 교체해요.
 */
export class Stand {
  model!: RigModel;
  anim!: Animator;
  root = new THREE.Group();
  shown = false;
  fade = 0;            // 0~1 소환 연출
  strike = 0;          // >0 이면 앞으로 나가 공격 중
  act = 0;
  private bob = Math.random() * 10;
  private t = 0;

  constructor(public spec: StandSpec, scene: THREE.Object3D, public owner: { root: THREE.Object3D; yaw: number }) {
    this.build(spec.acts ? spec.acts[0] : spec.body);
    scene.add(this.root);
    this.root.visible = false;
  }

  private build(body: StandSpec['body']) {
    if (this.model) this.root.remove(this.model.root);
    this.model = buildRig(body, 'stand', body.wood, this.spec.opacity, this.spec.glow);
    this.root.add(this.model.root);
    const prev = this.anim;
    this.anim = new Animator(this.model, 'boxer', { stride: 1, bounce: 0.6, swagger: 0 });
    if (prev) this.anim.action = prev.action;
  }

  setAct(i: number) {
    if (!this.spec.acts) return;
    this.act = Math.max(0, Math.min(this.spec.acts.length - 1, i));
    this.build(this.spec.acts[this.act]);
  }

  summon(on: boolean) { this.shown = on; if (on) this.root.visible = true; }

  /** 수호령 동작 재생(본체 동작과 같은 키포즈·시간) */
  play(keys: { t: number; pose: string }[], dur: number) {
    this.anim.play(keys, dur, 'full', 30);
    this.strike = dur;
    this.root.visible = true;
  }

  update(dt: number, time: number) {
    this.t += dt;
    const want = this.shown || this.strike > 0 ? 1 : 0;
    this.fade += (want - this.fade) * Math.min(1, dt * 8);
    if (this.fade < 0.02 && !want) this.root.visible = false;
    this.strike = Math.max(0, this.strike - dt);
    const o = this.owner.root.position, yaw = this.owner.yaw;
    const fw = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), rt = new THREE.Vector3(-fw.z, 0, fw.x);
    const small = this.model.height < 1.2;
    const target = this.strike > 0
      ? o.clone().addScaledVector(fw, small ? 0.9 : 1.15).add(new THREE.Vector3(0, small ? 1.0 : 0.15, 0))
      : o.clone().addScaledVector(fw, -0.55).addScaledVector(rt, -0.75).add(new THREE.Vector3(0, (small ? 1.3 : 0.45) + Math.sin(this.t * 2 + this.bob) * 0.08, 0));
    this.root.position.lerp(target, Math.min(1, dt * (this.strike > 0 ? 22 : 7)));
    let dy = yaw - this.root.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    this.root.rotation.y += dy * Math.min(1, dt * 12);
    this.root.scale.setScalar(0.6 + 0.4 * this.fade);
    this.anim.setBase(this.strike > 0 ? 'idle' : 'stand');
    this.anim.update(dt);
    for (const m of this.model.materials) {
      const u = (m as THREE.ShaderMaterial).uniforms;
      if (u) { u.uTime.value = time; u.uFade.value = this.fade; }
      else (m as THREE.MeshBasicMaterial).opacity = 0.55 * this.fade;
    }
  }

  /** 시간 정지 등으로 멈춘 동안: 포즈 유지 */
  freeze() { this.anim.apply(); }

  worldPos() { return this.root.position.clone(); }
  dispose(scene: THREE.Object3D) { scene.remove(this.root); }
}
