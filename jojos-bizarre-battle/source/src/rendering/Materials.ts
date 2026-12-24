import * as THREE from 'three';

// 셀 셰이딩: 3단 톤 램프 + 림 라이트 + 계단형 하이라이트. 재질은 색·옵션별로 캐시해 재사용해요.
const ramp = (() => {
  const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

const cache = new Map<string, THREE.Material>();

export function toon(color: number, opts: { rim?: number; spec?: number; emissive?: number } = {}): THREE.MeshToonMaterial {
  const key = `t${color}_${opts.rim ?? 0.35}_${opts.spec ?? 0.25}_${opts.emissive ?? 0}`;
  let m = cache.get(key) as THREE.MeshToonMaterial | undefined;
  if (m) return m;
  m = new THREE.MeshToonMaterial({ color, gradientMap: ramp, emissive: opts.emissive ?? 0 });
  const rim = opts.rim ?? 0.35, spec = opts.spec ?? 0.25;
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 vdir = normalize(vViewPosition);
      float fres = pow(1.0 - clamp(dot(normal, vdir), 0.0, 1.0), 3.0);
      outgoingLight += vec3(${rim.toFixed(3)}) * smoothstep(0.45, 0.6, fres) * diffuseColor.rgb * 1.4;
      float hl = dot(normal, normalize(vec3(0.35, 0.75, 0.55)));
      outgoingLight += vec3(${spec.toFixed(3)}) * step(0.93, hl);
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => key;
  cache.set(key, m);
  return m;
}

const hull = (w: number) => (s: THREE.WebGLProgramParametersWithUniforms) => {
  s.vertexShader = s.vertexShader.replace('#include <skinning_vertex>', `#include <skinning_vertex>
    #ifdef USE_SKINNING
      transformed += normalize(objectNormal) * ${w.toFixed(4)};
    #else
      transformed += normalize(normal) * ${w.toFixed(4)};
    #endif`);
};

/** 뒤집힌 껍질(inverted hull) 외곽선. 스키닝 이후 법선 방향으로 밀어내요. */
export function outline(width = 0.018, color = 0x111111): THREE.MeshBasicMaterial {
  const key = `o${width}_${color}`;
  let m = cache.get(key) as THREE.MeshBasicMaterial | undefined;
  if (m) return m;
  m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  m.onBeforeCompile = hull(width);
  m.customProgramCacheKey = () => key;
  cache.set(key, m);
  return m;
}

/**
 * 스탠드 재질: 프레넬 림 + 발광 + 투명. 깊이 프리패스(standDepth)를 먼저 그려
 * 스탠드 내부가 서로 비치거나 정렬이 깨지는 문제를 막아요.
 */
export function standMat(color: number, opacity: number, glow: number): THREE.ShaderMaterial {
  const m = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity }, uGlow: { value: glow }, uTime: { value: 0 }, uFade: { value: 1 } },
    vertexShader: `
      #include <common>
      #include <skinning_pars_vertex>
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        #include <project_vertex>
        vN = normalize(transformedNormal); vV = normalize(-mvPosition.xyz); vY = (modelMatrix * vec4(transformed,1.0)).y;
      }`,
    fragmentShader: `
      uniform vec3 uColor; uniform float uOpacity; uniform float uGlow; uniform float uTime; uniform float uFade;
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){
        float nd = clamp(dot(vN, vV), 0.0, 1.0);
        float fres = pow(1.0 - nd, 2.2);
        float band = step(0.5, nd) * 0.25 + 0.55;                       // 셀 톤
        float scan = 0.06 * sin(vY * 40.0 - uTime * 6.0);                // 흐르는 에너지 결
        vec3 col = uColor * band + uColor * fres * (1.2 + uGlow) + vec3(1.0) * smoothstep(0.75, 0.95, fres) * 0.5;
        col += uColor * uGlow * 0.35;
        float a = clamp(uOpacity * (0.55 + fres * 0.9) + scan, 0.0, 1.0) * uFade;
        gl_FragColor = vec4(col, a);
      }`,
    transparent: true,
    depthWrite: false,
    depthFunc: THREE.LessEqualDepth,
  });
  return m;
}

export const standDepth = new THREE.MeshBasicMaterial({ colorWrite: false });

export function standOutline(color: number): THREE.MeshBasicMaterial {
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide, transparent: true, opacity: 0.55, depthWrite: false });
  m.onBeforeCompile = hull(0.024);
  m.customProgramCacheKey = () => 'so';
  return m;
}

export const ghostMat = (color: number) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
