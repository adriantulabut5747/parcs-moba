// The ground, the cliffs, everything standing on them and what lies beyond. Light from the sky and the sun's shadows were
// traced in the workshop and are only read here; the moving things add their own shadow and up to four lights on top.
import * as THREE from 'three';
import { growGrass } from './grass.js';
import { parse } from './figure.js';

const V3 = THREE.Vector3;
export const LOOK = [
  {
    key: 'crownfall', sun: [1.0, 0.80, 0.56], sunK: 1.55, ind: 1.0, fog: [0.93, 0.78, 0.76], fogY: [-1.2, -6.8], exposure: 0.92,
    sky: [[-1, 0.98, 0.80, 0.72], [-0.05, 1.05, 0.84, 0.70], [0.12, 0.92, 0.80, 0.84], [1, 0.36, 0.52, 0.92]], disc: 9, env: 0.75,
    inlay: [0.95, 0.60, 0.20], below: 'cloud', tint: [1, 0.985, 0.96], lift: [0.012, 0.008, 0.02], sat: 1.10, rim: [1.0, 0.82, 0.62],
  },
  {
    key: 'lanterndeep', sun: [0.56, 0.72, 1.0], sunK: 1.25, ind: 2.1, cl: 0.45, warm: 5.0, fog: [0.035, 0.07, 0.10], fogY: [-0.7, -3.4], exposure: 1.15,
    sky: [[-1, 0.02, 0.05, 0.08], [0, 0.10, 0.18, 0.26], [0.2, 0.06, 0.11, 0.20], [1, 0.02, 0.035, 0.09]], disc: 2.5, env: 1.0,
    inlay: [0.72, 0.47, 0.19], below: 'water', wet: 1, tint: [0.96, 1.0, 1.05], lift: [0.0, 0.008, 0.02], sat: 1.12, rim: [0.5, 0.78, 1.0],
  },
  {
    key: 'rootwild', wild: true, tip: [5.29, 2.6], watch: 0.35, yaw: Math.PI / 4, fov: 28, dist: 26.7, sun: [1.0, 0.90, 0.66], sunK: 1.45, ind: 1.0, fog: [0.020, 0.058, 0.056], fogY: [-20, -30], exposure: 1.0, vig: 0.75,
    sky: [[-1, 0.05, 0.08, 0.04], [0, 0.22, 0.34, 0.30], [0.3, 0.36, 0.50, 0.50], [1, 0.42, 0.56, 0.60]], disc: 4, env: 0.8,
    tint: [1, 1, 1], lift: [0, 0, 0], sat: 1.0, rim: [0.85, 1.0, 0.86], grade: [1.0, 1.22, 9, 0], shadeTone: [0.74, 0.98, 1.14],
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

export function groundMaterial(U, t, meta, q) {
  return mat({
    shadow: true, defines: { HIGH: q.high ? 1 : 0, WET: meta.look.wet ? 1 : 0 },
    u: { ...U, tA: { value: t.a }, tB: { value: t.b }, tL: { value: t.l }, tI: { value: t.i }, c0: { value: t.c[0] }, c1: { value: t.c[1] }, c2: { value: t.c[2] }, c3: { value: t.c[3] }, n0: { value: t.n[0] }, n1: { value: t.n[1] }, n2: { value: t.n[2] }, n3: { value: t.n[3] }, uInlay: { value: new V3(...meta.look.inlay) }, uPx: { value: new THREE.Vector2(meta.w, meta.h) } },
    v: `${SHV}
      varying vec3 vP; varying vec2 vUv;
      void main(){ vUv=uv; vec4 worldPosition=modelMatrix*vec4(position,1.); vP=worldPosition.xyz; vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,
    f: `${SHF}
      ${COMMON}
      uniform sampler2D tA,tB,tL,tI,c0,c1,c2,c3,n0,n1,n2,n3; uniform vec3 uInlay; uniform vec2 uPx; varying vec3 vP; varying vec2 vUv;
      void main(){
        vec3 A=texture2D(tA,vUv).rgb, B=texture2D(tB,vUv).rgb, L=texture2D(tL,vUv).rgb; vec3 ind=amb(L*L);
        vec2 t=vP.xz/8., dx=dFdx(t), dy=dFdy(t);
        float w0=saturate(1.-A.r-A.g-A.b); vec4 w=vec4(w0,A);
        // the finer ground creeps along the joints of the coarser instead of fading over it
        vec3 q0=textureGrad(c0,t,dx,dy).rgb; float hh=dot(q0,vec3(.4));
        w=max(w-vec4(0.,hh*(1.-w.yzw)*.55),0.); w=pow(w,vec4(1.6)); w/=dot(w,vec4(1.));
        vec3 c=vec3(0.), n=vec3(0.);
        if(w.x>.02){ c+=w.x*q0; n+=w.x*textureGrad(n0,t,dx,dy).rgb; }
        if(w.y>.02){ c+=w.y*textureGrad(c1,t,dx,dy).rgb; n+=w.y*textureGrad(n1,t,dx,dy).rgb; }
        if(w.z>.02){ c+=w.z*textureGrad(c2,t,dx,dy).rgb; n+=w.z*textureGrad(n2,t,dx,dy).rgb; }
        if(w.w>.02){ c+=w.w*textureGrad(c3,t,dx,dy).rgb; n+=w.w*textureGrad(n3,t,dx,dy).rgb; }
        float sum=w.x*step(.02,w.x)+w.y*step(.02,w.y)+w.z*step(.02,w.z)+w.w*step(.02,w.w); c/=sum; n/=sum;
        float rough=n.b, metal=0.; vec2 nx=n.rg*2.-1.;
        float ma=texture2D(uNoise,vP.xz*.021).g; c*=mix(.86,1.12,ma);
        #if WET
          float pud=smoothstep(.30,.62,B.b+(.5-hh)*.55); rough=mix(rough*.78,.05,pud); nx=mix(nx,nx*.10+(texture2D(uNoise,vP.xz*.9+uTime*.05).rg-.5)*.05,pud); c*=mix(.88,.42,pud);
        #endif
        float s=texture2D(tI,vUv).r-.5, aa=max(fwidth(s),.008);
        if(s>-.12){
          vec2 e=vec2(.045)/vec2(116.,60.);
          vec2 g=vec2(texture2D(tI,vUv+vec2(e.x,0.)).r-texture2D(tI,vUv-vec2(e.x,0.)).r, texture2D(tI,vUv+vec2(0.,e.y)).r-texture2D(tI,vUv-vec2(0.,e.y)).r);
          float k=smoothstep(-aa,aa,s-.004), edge=smoothstep(.05,.0,s)*k, rimo=smoothstep(-.06,0.,s)*(1.-k);
          float w1=texture2D(uNoise,vP.xz*.31).r;
          c=mix(c*(1.-.45*rimo),uInlay*mix(.62,1.12,w1),k); metal=k; rough=mix(rough,mix(.24,.44,w1),k);
          nx=mix(nx,nx*.35,k)-vec2(g.x,-g.y)*edge*2.6; }
        vec3 N=normalize(vec3(nx.x,sqrt(max(.05,1.-dot(nx,nx))),-nx.y));
        float sh=getShadowMask(); float cl=clouds(vP);
        vec3 V=normalize(cameraPosition-vP);
        vec3 col=shade(c,N,V,rough,metal,ind,B.g*sh*cl,mix(1.,.72+.28*sh,.5)*1.,vP);
        float fw=fow(vP); col=mix(col*vec3(.34,.40,.52),col,fw);
        gl_FragColor=vec4(col,1.); ${TAIL} }`,
  });
}

export function propMaterial(U, t, o = {}) {
  return mat({
    shadow: true, side: THREE.DoubleSide, transparent: !!o.melt, defines: { CLIFF: o.cliff ? 1 : 0, MELT: o.melt ? 1 : 0, FIRE: o.fire ? 1 : 0, BANNER: o.ban ?? 0 },
    u: { ...U, tC: { value: t.c }, tN: { value: t.n }, tR: { value: t.r || t.c } },
    v: `${SHV}
      attribute vec4 lit; attribute float sway; varying vec3 vP,vN; varying vec2 vUv; varying vec4 vL; varying float vS; uniform float uTime;
      void main(){ vS=sway; vUv=uv; vL=vec4(lit.rgb*lit.rgb,lit.a); vec3 p=position;
        #if CLIFF
          vUv=vec2(uv.x*64.,uv.y);
        #endif
        if(sway>0.){ float h=max(0.,p.y-.6)*.35; float g=sin(uTime*1.3+p.x*.35+p.z*.25)*.6+sin(uTime*2.9+p.x*1.7+p.z*1.3)*.25; p.xz+=vec2(.075,.035)*g*h*sway; p.y+=sin(uTime*5.1+p.x*9.+p.z*7.)*.008*sway*h; }
        vec4 worldPosition=modelMatrix*vec4(p,1.); vP=worldPosition.xyz; vN=normal; vec3 transformedNormal=normalMatrix*normal;
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,
    f: `${SHF}
      ${COMMON}
      uniform sampler2D tC,tN,tR; uniform float uMine; varying vec3 vP,vN; varying vec2 vUv; varying vec4 vL; varying float vS;
      void main(){
        vec3 c=texture2D(tC,vUv).rgb;
        // the banners hang in the colour of the side whose half they stand in
        #if !CLIFF
        if(abs(vP.x)>9.&&(vS>.5||(BANNER==1&&abs(vP.x)>49.))){
          #if BANNER==2
            float k=smoothstep(2.4,4.2,c.r/(c.g+.004))*1.1;
          #else
            float k=smoothstep(1.35,1.9,c.b/(c.r+.004))*smoothstep(1.0,1.25,c.b/(c.g+.002));
          #endif
          c=mix(c,dot(c,vec3(.4,.5,.3))*(vP.x*uMine<0.?vec3(.34,1.02,3.1):vec3(4.6,.36,.24)),min(k,1.)); }
        #endif
        vec3 V=normalize(cameraPosition-vP);
        vec3 N0=normalize(vN); if(!gl_FrontFacing) N0=-N0;
        vec3 m=texture2D(tN,vUv).rgb; vec2 nx=m.rg*2.-1.; float rough,metal=0.,glow=0.;
        #if CLIFF
          rough=m.b; vec3 nm=vec3(nx.x,nx.y,sqrt(max(.05,1.-dot(nx,nx))));
        #else
          vec3 r=texture2D(tR,vUv).rgb; rough=r.g; metal=r.b; glow=r.r; vec3 nm=vec3(nx.x,-nx.y,max(.1,m.b*2.-1.)); nm.y=-nm.y;
        #endif
        vec3 p1=dFdx(vP),p2=dFdy(vP); vec2 u1=dFdx(vUv),u2=dFdy(vUv);
        vec3 q=cross(p2,N0),q2=cross(N0,p1); vec3 T=q*u1.x+q2*u2.x, Bt=q*u1.y+q2*u2.y; float im=inversesqrt(max(dot(T,T),dot(Bt,Bt))+1e-20);
        vec3 N=normalize(T*im*nm.x-Bt*im*nm.y+N0*nm.z);
        vec3 ind=amb(vL.rgb); float cl=clouds(vP);
        float sh=getShadowMask();
        vec3 col=shade(c,N,V,rough,metal,ind,vL.a*sh*cl,1.,vP);
        #if FIRE
          if(glow>.5&&c.r>c.g*1.8){ float nz=texture2D(uNoise,vec2((vP.x+vP.z)*.55,vP.y*.42-uTime*.85)).b, ny=texture2D(uNoise,vec2((vP.x-vP.z)*1.1+.3,vP.y*.8-uTime*1.4)).r; float fc=saturate(abs(dot(N0,V))), hot=saturate(fc*1.25-.28+(nz-.5)*1.5+(ny-.5)*.7); col=mix(vec3(.75,.085,.008),mix(vec3(2.1,.52,.05),vec3(3.6,2.0,.62),smoothstep(.45,1.,hot)),smoothstep(.0,.5,hot)); } else
        #endif
        #if !CLIFF
        // the glass at each end stirs in its side's colour
        if(glow>.4&&BANNER!=1&&abs(vP.x)>49.&&abs(vP.z)<1.7){ vec2 w=vP.zy*vec2(.16,.16); float a=texture2D(uNoise,w+vec2(uTime*.011,-uTime*.03)).g, b=texture2D(uNoise,w*1.9+vec2(-uTime*.02,uTime*.013)+a*.45).r; vec3 tc=vP.x*uMine<0.?vec3(.07,.34,1.5):vec3(1.5,.13,.07); col=tc*(.22+1.5*smoothstep(.30,.78,b))+vec3(1.1,1.05,1.)*smoothstep(.66,.86,b)*smoothstep(.35,.7,a)*1.3; glow=0.; }
        #endif
        col+=c*glow*3.4*(.85+.15*sin(uTime*9.+vP.x*3.)*sin(uTime*13.+vP.z*2.));
        float al=1.;
        #if MELT
          float wy=vP.y+(texture2D(uNoise,vec2(vP.x+vP.z,vP.y*1.6)*.06+uTime*.004).r-.5)*2.6; float fg=smoothstep(uFogY.x-.6,uFogY.y,wy); col=mix(col,uFogC,fg*.62); al=1.-smoothstep(uFogY.x-1.6,uFogY.y+.4,wy);
        #else
          float fg=smoothstep(uFogY.x,uFogY.y,vP.y); col=mix(col,uFogC,fg*.96);
        #endif
        float fw=fow(vP); col=mix(col*vec3(.36,.42,.54),col,fw);
        gl_FragColor=vec4(col,al); ${TAIL} }`,
  });
}

// Domes of three sizes, tiling: cloud tops from above, or the crowns of a forest. Made once.
export function puffTexture(n = 256) {
  let s = 20261; const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; };
  const d = new Uint8Array(n * n * 4), lay = [[46, 0.09, 0.17], [210, 0.035, 0.075], [900, 0.014, 0.032]];
  for (let c = 0; c < 3; c++) {
    const o = new Float32Array(n * n), id = c === 0 ? new Float32Array(n * n) : null;
    for (let i = 0; i < lay[c][0]; i++) {
      const x = rnd() * n, y = rnd() * n, r = (lay[c][1] + (lay[c][2] - lay[c][1]) * rnd() ** 1.6) * n, h = 0.62 + 0.38 * rnd(), q = rnd(), R = Math.ceil(r);
      for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) { const X = Math.floor(x) + a, Y = Math.floor(y) + b, u = (X - x) / r, v = (Y - y) / r, k = 1 - u * u - v * v; if (k <= 0) continue; const j = ((Y % n + n) % n) * n + ((X % n + n) % n), z = Math.sqrt(k) * h; if (z > o[j]) { o[j] = z; if (id) id[j] = q; } }
    }
    for (let i = 0; i < n * n; i++) { d[i * 4 + c] = o[i] * 255; if (id) d[i * 4 + 3] = 30 + id[i] * 225; }
  }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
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
const FLATV = `varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;

// The sea of cloud: heaped domes, walked through a few steps, lit from the side, with a paler floor far below them.
export function cloudMaterial(U, q) {
  return mat({
    defines: { STEPS: q.high ? 9 : 5 }, u: { ...U, uPuff: { value: puffTexture() } }, v: FLATV,
    f: `#include <common>
      ${COMMON}
      uniform sampler2D uPuff; varying vec3 vP;
      float hgt(vec2 p){ vec2 d=vec2(uTime*.16,uTime*.05); vec2 w=(textureLod(uNoise,(p+d)*.013,0.).rg-.5); vec2 q=p+d+w*5.; vec4 a=textureLod(uPuff,q*.026,.6), b=textureLod(uPuff,q*.047+.37,.6); float m=smoothstep(.34,.62,textureLod(uNoise,(p+d*.7)*.0085+.2,0.).r); return saturate((a.r*.60+b.g*.26+b.b*.14)*(.34+.80*m)); }
      void main(){ vec3 V=normalize(vP-cameraPosition); vec3 P=vP; float top=5.2; float st=top/float(STEPS);
        float h=0.,hp=0.; vec3 s=V/(-V.y)*st; vec3 Q=P-s*float(STEPS); float z=top;
        for(int i=0;i<=STEPS;i++){ hp=h; h=hgt(Q.xz)*top; if(z<=h||i==STEPS){ if(i>0){ float g0=max(z+st-hp,.001), g1=max(h-z,0.); float k=g0/(g0+g1); Q-=s*(1.-k); z+=st*(1.-k);
            #if STEPS > 5
              h=hgt(Q.xz)*top; g1=h-z; if(g1<0.){ Q+=s*.12; }
            #endif
            h=hgt(Q.xz)*top; } break; } Q+=s; z-=st; }
        h/=top; vec2 e=vec2(.42,0.); float hx=hgt(Q.xz+e.xy)-hgt(Q.xz-e.xy), hz=hgt(Q.xz+e.yx)-hgt(Q.xz-e.yx); vec3 N=normalize(vec3(-hx*3.4,1.,-hz*3.4));
        vec3 S=normalize(uSun*vec3(1.,.50,1.)); float l=saturate(dot(N,S)*.70+.30); float far=hgt(Q.xz+S.xz*2.2)-h; l*=1.-saturate(far*2.6)*.60;
        vec3 deep=vec3(.17,.24,.42), sh=vec3(.46,.45,.60), li=vec3(1.02,.70,.52), hi=vec3(1.45,1.16,.84);
        vec3 col=mix(deep,mix(sh,li,smoothstep(.16,.62,l)),smoothstep(.06,.46,h)); col=mix(col,hi,smoothstep(.60,.98,l)*smoothstep(.25,.7,h)*.8);
        float r=pow(1.-saturate(N.y),1.5); col+=uSunC*r*l*.10; float dst=length(vP-cameraPosition); col=mix(col,uFogC,smoothstep(38.,120.,dst)*.6);
        gl_FragColor=vec4(col,1.); ${TAIL} }`,
  });
}

// Night water: the lights of the town laid in it, broken by the waves, and slow rings where it meets the stone.
export function waterMaterial(U, q, t) {
  return mat({
    defines: { HIGH: q.high ? 1 : 0 }, u: { ...U, uWave: { value: waveTexture() }, tRef: { value: t.w }, tShore: { value: t.s } }, v: FLATV,
    f: `#include <common>
      ${COMMON}
      uniform sampler2D uWave,tRef,tShore; varying vec3 vP;
      void main(){ vec2 p=vP.xz; vec3 V=normalize(cameraPosition-vP); vec2 uv=(p+vec2(70.,36.))/vec2(140.,72.);
        vec3 a=texture2D(uWave,p*.105+vec2(.011,.017)*uTime).rgb-.5, b=texture2D(uWave,mat2(.8,.6,-.6,.8)*p*.19+vec2(-.021,.009)*uTime).rgb-.5; vec2 g=a.xy*1.0+b.xy*.75;
        #if HIGH
          vec3 c0=texture2D(uWave,mat2(.28,-.96,.96,.28)*p*.47+vec2(.03,.022)*uTime).rgb-.5; g+=c0.xy*.45;
        #endif
        float d=(texture2D(tShore,uv+g*.0011).r-.5)*-10.; float sh=smoothstep(3.6,.1,d);
        vec3 N=normalize(vec3(-g.x*.34,1.,-g.y*.34));
        float ca=pow(saturate(1.-abs(a.z+b.z)*2.6),5.);
        vec3 col=mix(vec3(.004,.016,.024),vec3(.012,.080,.086),sh); col+=vec3(.03,.13,.12)*ca*sh*.55;
        float fr=.055+.94*pow(1.-saturate(dot(N,V)),4.);
        vec3 R=reflect(-V,normalize(vec3(N.x*1.6,1.,N.z*1.6))); col+=textureLod(uEnv,R,1.6).rgb*(fr*2.4+.10);
        vec3 r1=texture2D(tRef,uv+g*vec2(.0056,.0120)).rgb; r1*=r1; col+=r1*sqrt(r1)*7.;
        vec3 r2=textureLod(tRef,uv,3.5).rgb; r2*=r2; col+=r2*r2*(.5+6.*ca)*.8;
        vec3 H=normalize(uSun+V); vec3 sp=texture2D(uWave,p*.83+vec2(-.05,.04)*uTime).rgb-.5; float gl=pow(saturate(dot(normalize(vec3(N.x*.9+sp.x*.30,1.,N.z*.9+sp.y*.30)),H)),700.); col+=uSunC*gl*1.6;
        float w=texture2D(uNoise,p*.05+uTime*.004).r; float ring=smoothstep(.80,1.,sin(d*8.5-uTime*1.05+w*9.))*smoothstep(1.5,.15,d)*(.35+.65*texture2D(uNoise,p*.21).g); float lip=smoothstep(.17,.03,abs(d-.06+a.z*.10));
        vec3 foam=vec3(.16,.30,.36)+r2*1.6; col+=foam*(ring*.32+lip*.55);
        for(int i=0;i<${MAXL};i++){ vec3 q=uLP[i].xyz-vP; float l2=dot(q,q), rr=uLP[i].w; float f=saturate(1.-l2/(rr*rr)); if(f>0.) col+=uLC[i]*f*f*(.06+pow(saturate(dot(N,normalize(normalize(q)+V))),90.)*1.6); }
        col=mix(col,uFogC,smoothstep(34.,95.,length(vP-cameraPosition))*.85);
        gl_FragColor=vec4(mix(col*.5,col,fow(vP)),1.); ${TAIL} }`,
  });
}

// The forest far below: crowns packed side by side, mist lying between them.
export function forestMaterial(U, q) {
  return mat({
    defines: { STEPS: q.high ? 10 : 5 }, u: { ...U, uPuff: { value: puffTexture() } }, v: FLATV,
    f: `#include <common>
      ${COMMON}
      uniform sampler2D uPuff; varying vec3 vP;
      vec4 crown(vec2 p){ vec2 w=textureLod(uNoise,p*.05,0.).rg-.5; vec4 a=textureLod(uPuff,(p+w*2.2)*.041,0.); float b=textureLod(uPuff,(p+w)*.098+.3,0.).g, c=textureLod(uPuff,p*.21+.6,0.).g; return vec4(saturate(a.r*.80+(b*.22+c*.10)*smoothstep(.12,.5,a.r)),b,c,a.a); }
      float hgt(vec2 p){ return crown(p).x; }
      void main(){ vec3 V=normalize(vP-cameraPosition); vec3 P=vP; float top=3.4; float st=top/float(STEPS);
        float h=0.,hp=0.; vec3 s=V/(-V.y)*st; vec3 Q=P-s*float(STEPS); float z=top;
        for(int i=0;i<=STEPS;i++){ hp=h; h=hgt(Q.xz)*top; if(z<=h||i==STEPS){ if(i>0){ float g0=max(z+st-hp,.001), g1=max(h-z,0.); float k=g0/(g0+g1); Q-=s*(1.-k); } break; } Q+=s; z-=st; }
        vec4 C=crown(Q.xz); h=C.x;
        vec2 e=vec2(.20,0.); float hx=hgt(Q.xz+e.xy)-hgt(Q.xz-e.xy), hz=hgt(Q.xz+e.yx)-hgt(Q.xz-e.yx);
        float lf=texture2D(uNoise,Q.xz*.42).b, lg=texture2D(uNoise,Q.xz*1.35).b, lh=texture2D(uNoise,Q.xz*2.9+.4).b;
        vec3 N=normalize(vec3(-hx*7.5+(lg-.5)*1.3,1.,-hz*7.5+(lh-.5)*1.3));
        vec3 S=normalize(uSun*vec3(1.,.55,1.)); float l=saturate(dot(N,S)*.85+.18); float shd=hgt(Q.xz+S.xz*1.7)-h; l*=1.-saturate(shd*3.2)*.8;
        float leaf=smoothstep(.25,.8,lf*.35+lg*.4+lh*.35);
        vec3 g1=vec3(.034,.086,.030), g2=vec3(.066,.104,.026), g3=vec3(.022,.068,.042), g4=vec3(.110,.078,.022);
        vec3 c=mix(g1,g2,smoothstep(.35,.6,C.a)); c=mix(c,g3,smoothstep(.30,.18,C.a)); c=mix(c,g4,smoothstep(.93,.97,C.a)*.8);
        float ao=smoothstep(.10,.62,h); ao*=.35+.65*smoothstep(.05,.7,C.y*.6+C.z*.5);
        vec3 col=c*(uSunC*l*2.5+vec3(.20,.32,.30)*(.5+.5*N.y))*(.55+.75*leaf)*ao;
        col+=uSunC*c*pow(saturate(l),4.)*leaf*.9;
        float n=texture2D(uNoise,Q.xz*.014+vec2(uTime*.006,uTime*.002)).r, n2=texture2D(uNoise,Q.xz*.045-vec2(uTime*.010,0.)).g; float dst=length(vP-cameraPosition);
        float m=saturate(.12+smoothstep(.60,.05,h)*(.50+.5*n2)+smoothstep(.46,.80,n*.7+n2*.3)*.62*(1.-h*.4)+smoothstep(34.,90.,dst)*.55);
        col=mix(col,vec3(.115,.195,.165)*(.75+.5*n2),m*.88);
        gl_FragColor=vec4(col,1.); ${TAIL} }`,
  });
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

export class World {
  // q: { high, shadow (map size), tile ('' or '_m') }; A: { bin(path), tex(path, srgb) } both giving promises
  static async load(n, R, A, q) {
    const w = new World(); const L = LOOK[n], k = 'maps/' + L.key;
    const t4 = [0, 1, 2, 3, 4], sfx = q.tile || '';
    const wet = L.below === 'water'; const [buf, gr, inl, a, b, l, pc, pn, pr, wr, ws, ...rest] = await Promise.all([
      A.bin(k + '.bin'), A.bin(k + '_g.bin'), A.tex(k + '_i' + sfx + '.webp', false, 'grey'), A.tex(k + '_a.webp', false, 'clamp'), A.tex(k + '_b.webp', false, 'clamp'), A.tex(k + '_l.webp', false, 'clamp'), A.tex(k + '_p_c' + sfx + '.webp', true), A.tex(k + '_p_n' + sfx + '.webp'), A.tex(k + '_p_r' + sfx + '.webp'), wet ? A.tex(k + '_w.webp', false, 'clamp') : null, wet ? A.tex(k + '_s.webp', false, 'clamp') : null,
      ...t4.map((i) => A.tex(k + `_t${i}_c${sfx}.webp`, true)), ...t4.map((i) => A.tex(k + `_t${i}_n${sfx}.webp`)),
    ]);
    w.build(n, R, parse(buf), { a, b, l, c: rest.slice(0, 5), n: rest.slice(5), p: { c: pc, n: pn, r: pr }, w: wr, s: ws, g: parse(gr), i: inl }, q);
    return w;
  }
  build(n, R, { meta, A }, t, q) {
    const L = this.look = LOOK[n], U = this.U = sharedUniforms();
    meta.look = L; this.meta = meta; this.n = n;
    const sun = new V3(...meta.sun);
    U.uSun.value.copy(sun); U.uSunC.value.set(...L.sun).multiplyScalar(L.sunK); U.uIk.value = meta.ik * L.ind; U.uEnvK.value = L.env; U.uFogC.value.set(...L.fog); U.uFogY.value.set(...L.fogY); U.uCl.value = L.cl ?? 1; U.uWarm.value = (L.warm ?? 0) * meta.ik;
    U.uNoise.value = noiseTexture(); U.uNoise.value.anisotropy = 1;
    const S = this.scene = new THREE.Scene();
    // what shiny things see
    const sk = skyScene(L, sun);
    const cr = new THREE.WebGLCubeRenderTarget(64, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    const cc = new THREE.CubeCamera(0.1, 100, cr); const tm = R.toneMapping; R.toneMapping = THREE.NoToneMapping; cc.update(R, sk); U.uEnv.value = cr.texture;
    const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(sk, 0.02).texture; pm.dispose(); R.toneMapping = tm;
    S.environmentIntensity = L.env;
    // one buffer for the whole place, cut in slices so what is off screen is skipped
    const s = meta.scale / 32767, pos = A.pos.a, N = A.pos.n;
    const P = new Float32Array(N * 3), sw = new Uint8Array(N);
    for (let i = 0; i < N; i++) { P[i * 3] = pos[i * 4] * s; P[i * 3 + 1] = pos[i * 4 + 1] * s; P[i * 3 + 2] = pos[i * 4 + 2] * s; sw[i] = pos[i * 4 + 3] >> 7; }
    const at = {
      position: new THREE.BufferAttribute(P, 3), normal: new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(A.nor.a, 4), 3, 0, true),
      uv: new THREE.BufferAttribute(A.uv.a, 2, true), lit: new THREE.BufferAttribute(A.col.a, 4, true), sway: new THREE.BufferAttribute(sw, 1, true),
    };
    const idx = new THREE.BufferAttribute(A.idx.a, 1);
    const pm_ = propMaterial(U, t.p, { fire: L.key === 'rootwild', ban: ['lanterndeep', 'crownfall', 'rootwild'].indexOf(L.key) }), cm = propMaterial(U, { c: t.c[4], n: t.n[4] }, { cliff: true, melt: L.below !== 'water' }), gm = groundMaterial(U, { ...t }, meta, q);
    this.mats = [pm_, cm, gm];
    for (const p of meta.parts) {
      const g = new THREE.BufferGeometry(); for (const [k, v] of Object.entries(at)) g.setAttribute(k, v);
      g.setIndex(idx); g.setDrawRange(p.start, p.count);
      if (p.lo) { g.boundingBox = new THREE.Box3(new V3(...p.lo), new V3(...p.hi)); g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere()); } else g.boundingSphere = new THREE.Sphere(new V3(), 90);
      const m = new THREE.Mesh(g, p.n === 'ground' ? gm : p.n === 'cliff' ? cm : pm_);
      m.receiveShadow = true; m.matrixAutoUpdate = false; m.renderOrder = p.n === 'ground' ? 1 : 0; m.name = p.n;
      S.add(m);
    }
    { const under = { cloud: [cloudMaterial, -10.5], water: [waterMaterial, meta.water ?? -1.05], deep: [forestMaterial, -9] }[L.below];
      const m = new THREE.Mesh(new THREE.PlaneGeometry(400, 300).rotateX(-Math.PI / 2), under[0](U, q, t)); m.position.y = under[1]; m.renderOrder = 2; m.frustumCulled = false; S.add(m); this.mats.push(m.material); }
    if (t.g) for (const o of growGrass(U, COMMON, TAIL, t.g, t, meta, L, q)) { S.add(o); this.mats[4] = o.material; }
    // the sun for everything that moves
    const d = this.sun = new THREE.DirectionalLight(new THREE.Color(...L.sun), L.sunK * Math.PI * 0.92);
    d.castShadow = q.shadow > 0; if (q.shadow) { d.shadow.mapSize.set(q.shadow, q.shadow); const c = d.shadow.camera; c.left = -21; c.right = 21; c.top = 17; c.bottom = -17; c.near = 1; c.far = 70; d.shadow.bias = -0.0006; d.shadow.normalBias = 0.025; d.shadow.radius = 2; }
    S.add(d, d.target);
    S.background = new THREE.Color(...L.fog);
    this.q = q;
  }
  // Keeps the shadow over what is seen, moving in whole texels so edges don't crawl.
  aim(x, z) {
    const d = this.sun, s = this.U.uSun.value, tx = 42 / (this.q.shadow || 1024);
    const r = new V3(0, 1, 0).cross(s).normalize(), u = s.clone().cross(r);
    const c = new V3(x, 0, z), a = Math.round(c.dot(r) / tx) * tx, b = Math.round(c.dot(u) / tx) * tx, e = c.dot(s);
    c.copy(r).multiplyScalar(a).addScaledVector(u, b).addScaledVector(s, e);
    d.target.position.copy(c); d.position.copy(c).addScaledVector(s, 34);
  }
}
