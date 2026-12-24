import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BoneName, BONES } from '../types';
import { AnimTarget } from './Animator';

/**
 * GLB 교체 시스템.
 * public/assets/models/characters/<캐릭터id>.glb 가 있으면 절차적 목각인형 대신 그 모델을 써요.
 * 파일마다 본 이름이 다르므로 아래 별칭 표로 표준 본 이름에 연결해요(Mixamo, VRM, Blender Rigify 등).
 * GLB 에 idle/walk/run/attack/hit 같은 이름의 애니메이션이 있으면 AnimationMixer 로 재생하고,
 * 없으면 절차적 애니메이터가 연결된 본을 직접 움직여요. 전투 로직은 모델과 무관하게 그대로 동작해요.
 */
const ALIASES: Record<BoneName, string[]> = {
  hips: ['hips', 'pelvis', 'mixamorighips', 'root_hips', 'j_bip_c_hips'],
  spine: ['spine', 'spine1', 'mixamorigspine', 'j_bip_c_spine'],
  chest: ['chest', 'spine2', 'upperchest', 'mixamorigspine2', 'j_bip_c_chest'],
  neck: ['neck', 'mixamorigneck', 'j_bip_c_neck'],
  head: ['head', 'mixamorighead', 'j_bip_c_head'],
  leftShoulder: ['leftshoulder', 'shoulderl', 'lshoulder', 'clavicle_l', 'mixamorigleftshoulder', 'j_bip_l_shoulder'],
  rightShoulder: ['rightshoulder', 'shoulderr', 'rshoulder', 'clavicle_r', 'mixamorigrightshoulder', 'j_bip_r_shoulder'],
  leftUpperArm: ['leftupperarm', 'leftarm', 'upperarml', 'upper_arml', 'mixamorigleftarm', 'j_bip_l_upperarm'],
  rightUpperArm: ['rightupperarm', 'rightarm', 'upperarmr', 'upper_armr', 'mixamorigrightarm', 'j_bip_r_upperarm'],
  leftLowerArm: ['leftlowerarm', 'leftforearm', 'forearml', 'lowerarml', 'mixamorigleftforearm', 'j_bip_l_lowerarm'],
  rightLowerArm: ['rightlowerarm', 'rightforearm', 'forearmr', 'lowerarmr', 'mixamorigrightforearm', 'j_bip_r_lowerarm'],
  leftHand: ['lefthand', 'handl', 'mixamoriglefthand', 'j_bip_l_hand'],
  rightHand: ['righthand', 'handr', 'mixamorigrighthand', 'j_bip_r_hand'],
  leftUpperLeg: ['leftupperleg', 'leftupleg', 'thighl', 'upperlegl', 'mixamorigleftupleg', 'j_bip_l_upperleg'],
  rightUpperLeg: ['rightupperleg', 'rightupleg', 'thighr', 'upperlegr', 'mixamorigrightupleg', 'j_bip_r_upperleg'],
  leftLowerLeg: ['leftlowerleg', 'leftleg', 'shinl', 'calfl', 'lowerlegl', 'mixamorigleftleg', 'j_bip_l_lowerleg'],
  rightLowerLeg: ['rightlowerleg', 'rightleg', 'shinr', 'calfr', 'lowerlegr', 'mixamorigrightleg', 'j_bip_r_lowerleg'],
  leftFoot: ['leftfoot', 'footl', 'mixamorigleftfoot', 'j_bip_l_foot'],
  rightFoot: ['rightfoot', 'footr', 'mixamorigrightfoot', 'j_bip_r_foot'],
};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9_]/g, '').replace(/[:.]/g, '');

export interface GLBModel {
  root: THREE.Group;
  target: AnimTarget;
  mixer: THREE.AnimationMixer | null;
  clips: Record<string, THREE.AnimationAction>;
}

const loader = new GLTFLoader();
const missing = new Set<string>();

export async function tryLoadGLB(id: string, height: number): Promise<GLBModel | null> {
  if (missing.has(id)) return null;
  const url = `${import.meta.env.BASE_URL}assets/models/characters/${id}.glb`;
  try {
    const head = await fetch(url, { method: 'HEAD' });
    if (!head.ok || !(head.headers.get('content-type') ?? '').match(/gltf|octet|glb|model/)) { missing.add(id); return null; }
    const gltf = await loader.loadAsync(url);
    const scene = gltf.scene;
    // 키에 맞춰 크기 조정
    const box = new THREE.Box3().setFromObject(scene);
    const h = box.max.y - box.min.y || 1;
    scene.scale.setScalar(height / h);
    scene.position.y = -box.min.y * (height / h);
    const bones: Partial<Record<BoneName, THREE.Object3D>> = {};
    const all: THREE.Object3D[] = [];
    scene.traverse((o) => { if ((o as THREE.Bone).isBone || o.type === 'Object3D') all.push(o); if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
    for (const n of BONES) {
      const want = ALIASES[n];
      const hit = all.find((o) => want.includes(norm(o.name)));
      if (hit) bones[n] = hit;
    }
    if (!bones.hips) console.warn(`[GLB] ${id}: hips 본을 찾지 못해 절차적 애니메이션은 일부만 적용돼요.`);
    const bind: Partial<Record<BoneName, THREE.Quaternion>> = {};
    const rest: Partial<Record<BoneName, THREE.Vector3>> = {};
    for (const n of BONES) if (bones[n]) { bind[n] = bones[n]!.quaternion.clone(); rest[n] = bones[n]!.position.clone(); }
    const root = new THREE.Group();
    root.add(scene);
    let mixer: THREE.AnimationMixer | null = null;
    const clips: Record<string, THREE.AnimationAction> = {};
    if (gltf.animations.length) {
      mixer = new THREE.AnimationMixer(scene);
      for (const c of gltf.animations) clips[c.name.toLowerCase()] = mixer.clipAction(c);
    }
    return { root, target: { bones, rest, bind, height }, mixer, clips };
  } catch (e) {
    missing.add(id);
    console.info(`[GLB] ${id}.glb 없음 → 절차적 모델 사용`);
    return null;
  }
}

/** GLB 클립 재생(크로스페이드). 해당 이름의 클립이 없으면 false 를 돌려 절차적 애니메이션이 대신해요. */
export function playClip(m: GLBModel, name: string, fade = 0.15, once = false): boolean {
  const a = m.clips[name];
  if (!a) return false;
  const cur = Object.values(m.clips).find((c) => c.isRunning() && c !== a);
  a.reset();
  a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
  a.clampWhenFinished = once;
  a.play();
  if (cur) cur.crossFadeTo(a, fade, false);
  return true;
}
