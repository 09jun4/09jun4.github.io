// 개발용 미리보기: 목각인형 리그와 스탠드, 포즈 확인
import * as THREE from 'three';
import { buildRig } from '../characters/Rig';
import { Animator } from '../characters/Animator';
import { Renderer } from '../rendering/Renderer';
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x30303a);
const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100); cam.position.set(2.2, 1.6, 5.2); cam.lookAt(0, 1.0, 0);
const R = new Renderer(document.getElementById('c') as HTMLCanvasElement, scene, cam);
scene.add(new THREE.HemisphereLight(0xdde8ff, 0x403530, 1.2));
const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(3, 6, 4); sun.castShadow = true; scene.add(sun);
const g = new THREE.Mesh(new THREE.CircleGeometry(6, 40), new THREE.MeshToonMaterial({ color: 0x55505a })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g);
const q = new URLSearchParams(location.search);
const pose = q.get('pose') ?? 'ready';
const hero = buildRig({ height: 1.85, shoulder: 1.15, bulk: 1.1, head: 1, leg: 0.5, wood: 0xc89a64, joint: 0x7a4f2a, accent: 0x2a3550, extras: ['coat', 'hat', 'belt'] });
hero.root.position.x = -0.6; scene.add(hero.root);
const stand = buildRig({ height: 2.05, shoulder: 1.3, bulk: 1.2, head: 0.95, leg: 0.52, wood: 0x6a5acd, joint: 0xffd34d, accent: 0x9ad0ff, extras: ['crest', 'pads', 'gauntlet', 'scarf'] }, 'stand', 0x7a6cff, 0.55, 0.7);
stand.root.position.set(0.7, 0.3, -0.4); scene.add(stand.root);
const a1 = new Animator(hero, 'cool'), a2 = new Animator(stand, 'boxer');
if (pose !== 'ready') { a1.play([{ t: 0, pose }, { t: 1, pose }], 99); a2.play([{ t: 0, pose: 'rushA' }, { t: 1, pose: 'rushA' }], 99); }
let t = 0;
const loop = () => { t += 1 / 60; a1.update(1 / 60); a2.update(1 / 60); for (const m of stand.materials) if ((m as any).uniforms) (m as any).uniforms.uTime.value = t; R.render(t); requestAnimationFrame(loop); };
loop();
