// Scene, lighting, sky and environment reflections.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';

export type Quality = 'low' | 'high';

export class Renderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(60, 1, 0.08, 6000);
  readonly sun: THREE.DirectionalLight;
  private sunDir = new THREE.Vector3();
  private sky: Sky;
  private hemi: THREE.HemisphereLight;
  private dayEnv: THREE.Texture | null = null;
  night = false;
  /** render scale picked from the frame time (1 = device pixels up to the quality cap) */
  scale = 1;
  private maxRatio: number;
  private slow = 0;
  private fast = 0;

  constructor(canvas: HTMLCanvasElement, public quality: Quality) {
    const r = new THREE.WebGLRenderer({ canvas, antialias: quality === 'high', powerPreference: 'high-performance', preserveDrawingBuffer: false });
    this.maxRatio = Math.min(devicePixelRatio, quality === 'high' ? 2 : 1.25);
    r.setPixelRatio(this.maxRatio);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.62;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    this.renderer = r;

    // Sky + sun
    const sky = new Sky();
    sky.scale.setScalar(5000);
    const u = sky.material.uniforms;
    u.turbidity.value = 2.2;
    u.rayleigh.value = 1.1;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.85;
    const elev = THREE.MathUtils.degToRad(38), azim = THREE.MathUtils.degToRad(215);
    this.sunDir.setFromSphericalCoords(1, Math.PI / 2 - elev, azim);
    u.sunPosition.value.copy(this.sunDir);
    this.scene.add(sky);
    this.sky = sky;

    // Image-based lighting from the same sky
    const pmrem = new THREE.PMREMGenerator(r);
    const envScene = new THREE.Scene();
    const sky2 = new Sky();
    sky2.scale.setScalar(1000);
    Object.assign(sky2.material.uniforms.sunPosition.value, this.sunDir);
    for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG'] as const) sky2.material.uniforms[k].value = u[k].value;
    envScene.add(sky2);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(900, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4a5a3a }));
    ground.position.y = -2;
    envScene.add(ground);
    this.scene.environment = pmrem.fromScene(envScene, 0.02).texture;
    this.scene.environmentIntensity = 0.75;
    pmrem.dispose();

    this.scene.fog = new THREE.Fog(0x9fb3c8, 700, 3200);
    const hemi = new THREE.HemisphereLight(0xcfe0ff, 0x56603e, 0.35);
    this.scene.add(hemi);
    this.hemi = hemi;
    const sun = new THREE.DirectionalLight(0xfff1dc, 3.0);
    sun.castShadow = true;
    const S = quality === 'high' ? (matchMedia('(pointer: coarse)').matches ? 2048 : 4096) : 1024; // phones: 4k shadow maps cost too much
    sun.shadow.mapSize.set(S, S);
    const ext = 60;
    Object.assign(sun.shadow.camera, { left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 600 });
    sun.shadow.bias = -0.0003;
    sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target);
    this.sun = sun;
    this.resize();
  }

  /** Night: no sky dome, a dim moon, dark fog; street lamps and windows carry the scene (emissive). */
  setNight(on: boolean) {
    if (on === this.night) return;
    this.night = on;
    this.dayEnv ??= this.scene.environment;
    this.sky.visible = !on;
    this.scene.background = on ? new THREE.Color(0x070a14) : null;
    (this.scene.fog as THREE.Fog).color.set(on ? 0x0b1020 : 0x9fb3c8);
    (this.scene.fog as THREE.Fog).far = on ? 1400 : 3200;
    this.sun.color.set(on ? 0x9fb4ff : 0xfff1dc);
    this.sun.intensity = on ? 0.35 : 3.0;
    this.hemi.intensity = on ? 0.5 : 0.35;
    this.hemi.color.set(on ? 0x5a6a9a : 0xcfe0ff);
    this.hemi.groundColor.set(on ? 0x2a2420 : 0x56603e);
    this.scene.environmentIntensity = on ? 0.12 : 0.75;
    this.renderer.toneMappingExposure = on ? 0.9 : 0.62;
  }

  /** Keep the shadow frustum centred on the focus point. */
  follow(p: THREE.Vector3) {
    this.sun.target.position.copy(p);
    this.sun.position.copy(p).addScaledVector(this.sunDir, 300);
  }

  /** vertical size of the drawn area / the screen (> 1 while gyro steering draws a larger area) */
  private fovK = 1;

  resize() {
    const c = this.renderer.domElement, W = innerWidth, H = innerHeight;
    // gyro steering turns the view back to keep the horizon level: draw a larger area at the same
    // scale (centred, the fov widened to match) so a tilt of up to 30° leaves no empty corner
    const g = c.dataset.gyro === '1', sn = 0.5, co = Math.cos(Math.PI / 6);
    const w = g ? W * co + H * sn : W, h = g ? W * sn + H * co : H;
    Object.assign(c.style, g ? { left: `${(W - w) / 2}px`, top: `${(H - h) / 2}px`, width: `${w}px`, height: `${h}px` } : { left: '', top: '', width: '', height: '' });
    this.fovK = h / H;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /** Dynamic resolution: drop the render scale after ~1.5 s under 50 fps, raise it after ~4 s over 58. */
  adapt(dt: number) {
    if (dt > 0.25) return; // tab switch / hitch, not load
    if (dt > 1 / 50) { this.slow += dt; this.fast = 0; } else if (dt < 1 / 58) { this.fast += dt; this.slow = 0; }
    const next = this.slow > 1.5 ? Math.max(0.5, this.scale - 0.1) : this.fast > 4 ? Math.min(1, this.scale + 0.1) : this.scale;
    if (next === this.scale) return;
    this.scale = next;
    this.slow = this.fast = 0;
    this.renderer.setPixelRatio(Math.max(0.6, this.maxRatio * next));
    this.resize();
  }

  render() {
    const cam = this.camera, f = cam.fov;
    if (this.fovK !== 1) { cam.fov = (2 * Math.atan(Math.tan((f * Math.PI) / 360) * this.fovK) * 180) / Math.PI; cam.updateProjectionMatrix(); }
    this.renderer.render(this.scene, cam);
    if (this.fovK !== 1) { cam.fov = f; cam.updateProjectionMatrix(); }
  }
}
