// The ground, the cliffs, everything standing on them and what lies beyond. Light from the sky and the sun's shadows were
// traced in the workshop and are only read here; the moving things add their own shadow and up to four lights on top.
import * as THREE from 'three';

const V3 = THREE.Vector3;
export const LOOK = [
  {
    key: 'crownfall', wild: true, wood: 'rootwild', leafy: [2.30, 0.72, 0.09, 0.95], hewn: [1.16, 1.02, 0.86], birds: [[[0.40, 0.13, 0.03], [0.12, 0.08, 0.05]], [[0.05, 0.13, 0.30], [0.42, 0.44, 0.46]], [[0.52, 0.34, 0.05], [0.05, 0.045, 0.04]], [[0.20, 0.12, 0.07], [0.36, 0.24, 0.13]]], tip: [5.29, 2.6], watch: 0.35, yaw: Math.PI / 4, fov: 28, dist: 26.7, sun: [1.0, 0.87, 0.60], sunK: 1.50, ind: 1.0, fog: [0.050, 0.060, 0.066], fogY: [-20, -30], exposure: 1.0, vig: 0.55,
    sky: [[-1, 0.09, 0.07, 0.03], [0, 0.42, 0.36, 0.24], [0.3, 0.40, 0.50, 0.58], [1, 0.36, 0.52, 0.70]], disc: 4, env: 0.85,
    tint: [1, 1, 1], lift: [0, 0, 0], sat: 1.0, rim: [1.0, 0.92, 0.74], grade: [1.05, 1.42, 8, 0], shadeTone: [0.78, 0.93, 1.16],
    uStone: [1.26, 1.06, 0.84], uMoss: [1.90, 1.10, 0.62], uBark: [1.06, 1.0, 0.94], uWat: [0.002, 0.034, 0.060], mote: [0.52, 0.44, 1.5, 1.5], leaf: [[0.44, 0.060, 0.020], [0.66, 0.32, 0.040]], fly: [1.0, 0.86, 0.42],
  },
  {
    key: 'lanterndeep', wild: true, edge: 3.6, wood: 'rootwild', leafy: [0.22, 1.05, 0.92, 0.85], hewn: [0.86, 1.0, 1.08], birds: [[[0.05, 0.26, 0.34], [0.02, 0.07, 0.14]], [[0.30, 0.46, 0.50], [0.08, 0.16, 0.22]], [[0.04, 0.12, 0.30], [0.30, 0.42, 0.50]], [[0.42, 0.24, 0.06], [0.05, 0.10, 0.14]]], tip: [5.29, 2.6], watch: 0.35, yaw: Math.PI / 4, fov: 28, dist: 26.7, sun: [0.62, 0.84, 1.0], sunK: 1.15, ind: 1.0, fog: [0.006, 0.026, 0.040], fogY: [-20, -30], exposure: 1.0, vig: 0.72,
    sky: [[-1, 0.02, 0.05, 0.06], [0, 0.10, 0.22, 0.28], [0.3, 0.12, 0.26, 0.36], [1, 0.10, 0.20, 0.32]], disc: 2.5, env: 1.08, glow: 0.42, halo: 0.12,
    tint: [1, 1, 1], lift: [0, 0, 0], sat: 1.0, rim: [0.62, 0.92, 1.0], grade: [1.08, 1.15, 8, 0], shadeTone: [0.62, 0.92, 1.18],
    uStone: [0.86, 1.0, 1.12], uMoss: [0.36, 0.98, 1.35], uBark: [0.82, 0.96, 1.08], uWat: [0.001, 0.024, 0.070], uKey: [0.24, 0.34, 0.44], uFill: [0.30, 0.40, 0.50], uSheen: [0.34, 0.56, 0.72], mote: [2.0, 0.30, 1, 1.5], fly: [0.55, 1.0, 0.85],
  },
  {
    key: 'rootwild', wild: true, tip: [5.29, 2.6], watch: 0.35, yaw: Math.PI / 4, fov: 28, dist: 26.7, sun: [1.0, 0.90, 0.66], sunK: 1.45, ind: 1.0, fog: [0.020, 0.058, 0.056], fogY: [-20, -30], exposure: 1.0, vig: 0.6,
    sky: [[-1, 0.05, 0.08, 0.04], [0, 0.22, 0.34, 0.30], [0.3, 0.36, 0.50, 0.50], [1, 0.42, 0.56, 0.60]], disc: 4, env: 0.8,
    tint: [1, 1, 1], lift: [0, 0, 0], sat: 1.0, rim: [0.85, 1.0, 0.86], grade: [1.07, 1.40, 8, 0], shadeTone: [0.68, 0.94, 1.12],
  },
];

export const MAXL = 4;
// Light every drawn thing shares.
export function sharedUniforms() {
  const L = [];
  for (let i = 0; i < MAXL; i++) L.push(new THREE.Vector4(0, -50, 0, 1));
  const C = L.map(() => new V3());
  return {
    uTime: { value: 0 }, uSun: { value: new V3(0, 1, 0) }, uSunC: { value: new V3(1, 1, 1) }, uIk: { value: 1 }, uEnv: { value: null }, uEnvK: { value: 1 },
    uFogC: { value: new V3() }, uFogY: { value: new THREE.Vector2(-1, -6) }, uLP: { value: L }, uLC: { value: C }, uNoise: { value: null },
    uFow: { value: null }, uFowK: { value: 0 }, uCl: { value: 1 }, uWarm: { value: 0 }, uGP: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 99, 0, 1)) }, uMine: { value: 1 }, uTeamA: { value: new THREE.Color('#3f8cff') }, uTeamB: { value: new THREE.Color('#ff4a3d') },
  };
}

export const COMMON = /* glsl */`
  uniform vec3 uSun, uSunC, uFogC; uniform float uIk, uEnvK, uTime, uFowK, uCl, uWarm; uniform vec2 uFogY; uniform samplerCube uEnv; uniform sampler2D uNoise, uFow;
  uniform vec4 uLP[${MAXL}]; uniform vec3 uLC[${MAXL}];
  float D(float nh, float a){ float a2=a*a; float d=nh*nh*(a2-1.)+1.; return a2/(3.14159*d*d+1e-5); }
  vec3 shade(vec3 alb, vec3 N, vec3 V, float rough, float metal, vec3 ind, float vis, float ao, vec3 P){
    float ndl=saturate(dot(N,uSun)), ndv=saturate(dot(N,V))+1e-3;
    vec3 H=normalize(uSun+V); float nh=saturate(dot(N,H)), vh=saturate(dot(V,H));
    float a=max(.045,rough*rough);
    vec3 f0=mix(vec3(.04),alb,metal), dif=alb*(1.-metal);
    float k=a*.5; float vis1=.25/((ndl*(1.-k)+k)*(ndv*(1.-k)+k));
    vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
    vec3 sun=uSunC*ndl*vis;
    vec3 col=dif*(ind*ao+sun)+F*min(D(nh,a)*vis1,24.)*sun*3.14159*.32;
    vec3 R=reflect(-V,N);
    vec3 Fe=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-ndv,5.);
    float oc=saturate(dot(ind,vec3(.5))*1.6)*(.35+.65*ao);
    col+=textureLod(uEnv,R,sqrt(rough)*5.5).rgb*uEnvK*Fe*oc*(1.-.45*rough);
    for(int i=0;i<${MAXL};i++){ vec3 d=uLP[i].xyz-P; float l2=dot(d,d), r=uLP[i].w; float f=saturate(1.-l2/(r*r)); if(f>0.){ vec3 l=d*inversesqrt(l2+.01);
      float n=saturate(dot(N,l)*.8+.2); vec3 h=normalize(l+V); col+=uLC[i]*f*f*(dif*n+F*pow(saturate(dot(N,h)),40.)*(1.-rough)*1.5); } }
    return col; }
  vec3 amb(vec3 i){ float w=max(0.,i.r-i.b*.66); return i*uIk+vec3(1.,.50,.17)*w*uWarm; }
  float clouds(vec3 P){ return mix(1.,smoothstep(.30,.62,texture2D(uNoise,P.xz*.011+vec2(uTime*.0042,uTime*.0021)).r),uCl); }
  float fow(vec3 P){ return uFowK<=0.?1.:mix(1.,texture2D(uFow,vec2((P.x+52.)/104.,(P.z+23.)/46.)).r,uFowK); }
`;
export const TAIL = /* glsl */`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`;

export const SHV = `#include <common>
  #include <shadowmap_pars_vertex>`;
export const SHF = `#include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>`;

export function mat(o) {
  const m = new THREE.ShaderMaterial({
    vertexShader: o.v, fragmentShader: o.f, lights: !!o.shadow, defines: o.defines || {}, side: o.side ?? THREE.FrontSide,
    transparent: !!o.transparent, depthWrite: o.depthWrite ?? true, blending: o.blending ?? THREE.NormalBlending,
    uniforms: o.shadow ? THREE.UniformsUtils.clone(THREE.UniformsLib.lights) : {},
  });
  Object.assign(m.uniforms, o.u); // shared by reference on purpose
  return m;
}

// Small waves from every side, tiling: their slope in red and green, their height in blue.
export function waveTexture(n = 256) {
  let s = 907; const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; };
  const W = []; for (let i = 0; i < 26; i++) { const a = rnd() * 6.2832, k = 2 + rnd() ** 1.5 * 13, kx = Math.round(Math.cos(a) * k), ky = Math.round(Math.sin(a) * k), l = Math.hypot(kx, ky); if (l) W.push([kx, ky, 1 / l ** 1.05, rnd() * 6.2832]); }
  const f = new Float32Array(n * n * 3); let mg = 0, mh = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let gx = 0, gy = 0, h = 0; for (const [kx, ky, a, p] of W) { const t = ((kx * x + ky * y) / n) * 6.2832 + p, c = Math.cos(t) * a; h += Math.sin(t) * a; gx += c * kx; gy += c * ky; } const j = (y * n + x) * 3; f[j] = gx; f[j + 1] = gy; f[j + 2] = h; mg = Math.max(mg, Math.abs(gx), Math.abs(gy)); mh = Math.max(mh, Math.abs(h)); }
  // kept in half floats: in bytes the slopes come out in steps, and the water shows them as little bricks
  const d = new Uint16Array(n * n * 4), hf = THREE.DataUtils.toHalfFloat; for (let i = 0; i < n * n; i++) { d[i * 4] = hf(.5 + f[i * 3] / mg * .5); d[i * 4 + 1] = hf(.5 + f[i * 3 + 1] / mg * .5); d[i * 4 + 2] = hf(.5 + f[i * 3 + 2] / mh * .5); d[i * 4 + 3] = hf(1); }
  const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

// Soft tiling noise, two kinds in one picture. Made once, small.
export function noiseTexture(n = 256) {
  const f = (seed, oct, base) => {
    const o = new Float32Array(n * n); let amp = 1, tot = 0;
    for (let k = 0; k < oct; k++) {
      const g = base << k, v = new Float32Array(g * g); let s = seed + k * 7919;
      for (let i = 0; i < v.length; i++) { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0; v[i] = ((s ^ (s >>> 13)) >>> 0) / 4294967296; }
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const u = (x / n) * g, w = (y / n) * g, i = u | 0, j = w | 0; let a = u - i, b = w - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
        const p = v[j * g + i], q = v[j * g + ((i + 1) % g)], r = v[((j + 1) % g) * g + i], t = v[((j + 1) % g) * g + ((i + 1) % g)];
        o[y * n + x] += amp * (p + (q - p) * a + (r - p) * b + (p - q - r + t) * a * b);
      }
      tot += amp; amp *= 0.5;
    }
    let lo = 9, hi = -9; for (const q of o) { lo = Math.min(lo, q); hi = Math.max(hi, q); }
    return o.map((q) => (q - lo) / (hi - lo));
  };
  const a = f(11, 5, 4), b = f(71, 6, 3 + 1), c = f(131, 4, 16), d = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { d[i * 4] = a[i] * 255; d[i * 4 + 1] = b[i] * 255; d[i * 4 + 2] = c[i] * 255; d[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

export function skyScene(L, sun) {
  const s = new THREE.Scene();
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { k: { value: L.sky.map((q) => new THREE.Vector4(...q)) }, d: { value: sun }, c: { value: new V3(...L.sun) }, p: { value: L.disc } },
    vertexShader: 'varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform vec4 k[4]; uniform vec3 d,c; uniform float p; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 q=k[0].yzw; for(int i=1;i<4;i++) q=mix(q,k[i].yzw,smoothstep(k[i-1].x,k[i].x,n.y));
      float s=max(0.,dot(n,d)); q+=c*(pow(s,220.)*p+pow(s,14.)*.55); gl_FragColor=vec4(q,1.); }`,
  });
  s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), m));
  return s;
}
