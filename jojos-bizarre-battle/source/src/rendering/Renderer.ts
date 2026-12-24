import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export type Quality = 'low' | 'medium' | 'high' | 'ultra';

/**
 * 렌더러 + 후처리.
 * 만화 연출 패스: 시간 정지(흑백·색 반전 파동), 시간 삭제(붉은 왜곡), 비네트, 대비 보정.
 * 품질 설정에 따라 그림자·블룸·픽셀 비율을 나눠 모바일 최적화 여지를 둬요.
 */
const ComicShader = {
  uniforms: {
    tDiffuse: { value: null },
    uStop: { value: 0 },       // 시간 정지 0~1
    uRipple: { value: -1 },    // 반전 파동 반지름(0~1.5), -1 이면 끔
    uErase: { value: 0 },      // 시간 삭제 0~1
    uCenter: { value: new THREE.Vector2(0.5, 0.5) },
    uAspect: { value: 1 },
    uTime: { value: 0 },
    uVignette: { value: 0.35 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uStop, uRipple, uErase, uAspect, uTime, uVignette; uniform vec2 uCenter; varying vec2 vUv;
    void main(){
      vec2 uv = vUv;
      if (uErase > 0.0) uv += vec2(sin(uv.y * 40.0 + uTime * 8.0), cos(uv.x * 30.0 + uTime * 6.0)) * 0.004 * uErase;
      vec4 c = texture2D(tDiffuse, uv);
      float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      vec3 stopCol = clamp((vec3(g) - 0.5) * 1.35 + 0.47, 0.0, 1.0) * vec3(0.9, 0.95, 1.08);
      c.rgb = mix(c.rgb, stopCol, uStop * 0.9);
      if (uRipple >= 0.0) {
        float d = length((vUv - uCenter) * vec2(uAspect, 1.0));
        float k = uRipple - d; c.rgb = mix(c.rgb, vec3(1.0) - c.rgb, smoothstep(0.0, 0.04, k) * smoothstep(0.32, 0.12, k) * 0.85);
      }
      if (uErase > 0.0) { c.rgb = mix(c.rgb, vec3(g * 1.2, g * 0.2, g * 0.35), uErase * 0.65); }
      float v = length(vUv - 0.5);
      c.rgb *= 1.0 - smoothstep(0.45, 0.9, v) * uVignette;
      c.rgb = (c.rgb - 0.5) * 1.06 + 0.5;
      gl_FragColor = c;
    }`,
};

export class Renderer {
  r: THREE.WebGLRenderer;
  composer: EffectComposer;
  comic: ShaderPass;
  bloom: UnrealBloomPass;
  quality: Quality = 'ultra';
  private renderPass: RenderPass;

  constructor(public canvas: HTMLCanvasElement, public scene: THREE.Scene, public camera: THREE.PerspectiveCamera) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.r.toneMapping = THREE.ACESFilmicToneMapping;
    this.r.toneMappingExposure = 1.05;
    this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.composer = new EffectComposer(this.r);
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.5, 0.82);
    this.composer.addPass(this.bloom);
    this.comic = new ShaderPass(ComicShader);
    this.composer.addPass(this.comic);
    this.composer.addPass(new OutputPass());
    addEventListener('resize', () => this.resize());
    this.setQuality('ultra');
  }

  setQuality(q: Quality) {
    this.quality = q;
    const dpr = Math.min(devicePixelRatio, { low: 1, medium: 1.25, high: 1.75, ultra: 2 }[q]);
    this.r.setPixelRatio(dpr);
    this.r.shadowMap.enabled = q !== 'low';
    this.bloom.enabled = q === 'high' || q === 'ultra';
    this.resize();
    this.scene.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m) m.needsUpdate = true; });
  }

  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight;
    this.r.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.comic.uniforms.uAspect.value = w / h;
  }

  render(t: number) {
    this.comic.uniforms.uTime.value = t;
    if (this.quality === 'low') this.r.render(this.scene, this.camera);
    else this.composer.render();
  }

  setScene(s: THREE.Scene, c: THREE.PerspectiveCamera) {
    this.scene = s; this.camera = c;
    this.renderPass.scene = s; this.renderPass.camera = c;
    this.resize();
  }
}
