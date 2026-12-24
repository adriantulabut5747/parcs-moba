// Living grass: every tuft a handful of real blades that lean in the wind and part around whoever walks through.
import * as THREE from 'three';

export const GRASS = {
  crownfall: { lo: [0.050, 0.075, 0.018], hi: [0.52, 0.50, 0.13], alt: [0.36, 0.46, 0.12], fl: [0.95, 0.62, 0.66], fn: 0.05 },
  lanterndeep: { lo: [0.010, 0.036, 0.022], hi: [0.17, 0.34, 0.15], alt: [0.10, 0.27, 0.19], fl: [0.72, 0.80, 0.98], fn: 0.05 },
  rootwild: { lo: [0.020, 0.060, 0.012], hi: [0.36, 0.56, 0.12], alt: [0.20, 0.46, 0.13], fl: [0.98, 0.66, 0.20], fn: 0.04 },
};

function tuft(blades, segs) {
  let s = 4021; const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; };
  const P = [], N = [], B = [], I = [];
  for (let b = 0; b < blades; b++) {
    const a = (b / blades) * 6.2832 + rnd() * 0.9, r = 0.03 + rnd() * 0.13, L = 0.72 + rnd() * 0.42, w = 0.050 + rnd() * 0.030, out = 0.16 + rnd() * 0.34, tw = a + (rnd() - 0.5) * 1.6;
    const ox = Math.cos(a) * r, oz = Math.sin(a) * r, dx = Math.cos(a), dz = Math.sin(a), sx = -Math.sin(tw), sz = Math.cos(tw), id = rnd(), o = P.length / 3;
    for (let k = 0; k <= segs; k++) {
      const v = k / segs, y = L * (v - 0.16 * v * v * v), q = out * v * v, h = w * (k === segs ? 0 : (1 - v) ** 0.55 * (0.75 + 0.7 * v));
      const nx = Math.cos(tw), nz = Math.sin(tw);
      for (const e of k === segs ? [0] : [-1, 1]) { P.push(ox + dx * q + sx * h * e, y, oz + dz * q + sz * h * e); N.push(nx * 0.75 + sx * e * 0.35, 0.55, nz * 0.75 + sz * e * 0.35); B.push(v, id); }
    }
    for (let k = 0; k < segs; k++) { const i = o + k * 2; if (k === segs - 1) I.push(i, i + 1, i + 2); else I.push(i, i + 1, i + 2, i + 1, i + 3, i + 2); }
  }
  return { P: new Float32Array(P), N: new Float32Array(N), B: new Float32Array(B), I: new Uint16Array(I) };
}

export function grassMaterial(U, COMMON, TAIL, t, meta, L) {
  const g = GRASS[L.key];
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    uniforms: Object.assign({}, U, { tB: { value: t.b }, tL: { value: t.l }, uS: { value: new THREE.Vector2(meta.w, meta.h) }, gLo: { value: new THREE.Vector3(...g.lo) }, gHi: { value: new THREE.Vector3(...g.hi) }, gAlt: { value: new THREE.Vector3(...g.alt) }, gFl: { value: new THREE.Vector3(...g.fl) }, gFn: { value: g.fn } }),
    vertexShader: /* glsl */`#include <common>
      attribute vec2 blade, iP; attribute vec4 iK; varying vec3 vP,vN,vL,vC; varying vec2 vB; varying float vS;
      uniform sampler2D tB,tL,uNoise; uniform vec2 uS; uniform float uTime; uniform vec4 uGP[4]; uniform vec3 gLo,gHi,gAlt,gFl; uniform float gFn;
      void main(){ float s=iK.x*255./180., a=iK.y*6.2832, kind=floor(iK.z*2.55+.5); vec2 c=iP*(32767./500.); float ca=cos(a), sa=sin(a);
        vec3 p=position*vec3(mix(1.,1.35,step(.5,kind))*(.55+.45*s),1.,mix(1.,1.35,step(.5,kind))*(.55+.45*s)); p.y*=s; p.xz=mat2(ca,-sa,sa,ca)*p.xz; vec3 n=normal; n.xz=mat2(ca,-sa,sa,ca)*n.xz;
        float h=blade.x*blade.x*s; float gust=texture2D(uNoise,c*.021+vec2(uTime*.035,uTime*.012)).r; float w=(gust-.35)*1.1+sin(uTime*2.3+c.x*1.1+c.y*.8+blade.y*5.)*.10;
        p.xz+=vec2(.36,.15)*w*h; p.y-=abs(w)*h*.10;
        for(int i=0;i<4;i++){ vec2 d=c+p.xz*.5-uGP[i].xz; float l=length(d)+1e-3, f=smoothstep(uGP[i].w,uGP[i].w*.25,l)*step(uGP[i].y,9.); p.xz+=d/l*f*h*.62; p.y*=1.-f*.42; }
        vP=vec3(c.x+p.x,p.y,c.y+p.z); vN=n; vB=vec2(blade.x,s);
        vec2 uv=c/uS+.5; vec3 l0=texture2D(tL,uv).rgb; vL=l0*l0; vS=texture2D(tB,uv).g;
        vec3 hi=mix(gHi,gAlt,smoothstep(.3,.7,texture2D(uNoise,c*.06).g+iK.w*.3-.15)); float fl=step(1.-gFn,fract(iK.w*7.13+blade.y*3.7))*step(.45,s);
        vC=mix(mix(gLo,hi,pow(blade.x,1.25)),gFl,fl*smoothstep(.70,.86,blade.x));
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
    fragmentShader: /* glsl */`#include <common>
      ${COMMON}
      varying vec3 vP,vN,vL,vC; varying vec2 vB; varying float vS;
      void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(!gl_FrontFacing) N.xz=-N.xz; N=normalize(N+vec3(0.,.35,0.));
        float cl=clouds(vP), nl=saturate(dot(N,uSun)), back=saturate(dot(-V,uSun)*.5+.35)*vB.x;
        vec3 sun=uSunC*vS*cl; float ao=mix(.30,1.,vB.x);
        vec3 col=vC*(amb(vL)*ao*1.12+sun*(nl*.95+back*.55)*ao);
        vec3 H=normalize(uSun+V); col+=sun*pow(saturate(dot(N,H)),22.)*.16*vB.x+amb(vL)*.05*pow(1.-saturate(dot(N,V)),3.)*vB.x;
        for(int i=0;i<4;i++){ vec3 d=uLP[i].xyz-vP; float l2=dot(d,d), r=uLP[i].w; float f=saturate(1.-l2/(r*r)); if(f>0.) col+=uLC[i]*f*f*vC*(.35+.65*vB.x); }
        float fw=fow(vP); col=mix(col*vec3(.34,.40,.52),col,fw);
        gl_FragColor=vec4(col,1.); ${TAIL} }`,
  });
}

export function growGrass(U, COMMON, TAIL, { meta, A }, t, map, L, q) {
  const g = tuft(q.high ? 7 : 5, q.high ? 4 : 3), m = grassMaterial(U, COMMON, TAIL, t, map, L), out = [];
  const ip = A.p.a, ik = A.k.a, S = meta.starts, dens = q.dens ?? 1;
  for (let i = 0; i < 8; i++) {
    const a = S[i], n = S[i + 1] - a; if (!n) continue;
    // none through the seats at the two ends; thinner lawns on small phones, never the brush: it hides people
    const list = []; for (let j = a; j < a + n; j++) { if (Math.abs(ip[j * 2]) > 24500 && Math.abs(ip[j * 2 + 1]) < 1050) continue; if (dens > 0.99 || ik[j * 4 + 2] < 50 || (ik[j * 4 + 3] * 7) % 100 < dens * 100) list.push(j); }
    const c = list.length, P = new Int16Array(c * 2), K = new Uint8Array(c * 4); let x0 = 99, x1 = -99, z0 = 99, z1 = -99;
    for (let j = 0; j < c; j++) { const e = list[j]; P[j * 2] = ip[e * 2]; P[j * 2 + 1] = ip[e * 2 + 1]; for (let k = 0; k < 4; k++) K[j * 4 + k] = ik[e * 4 + k]; const x = P[j * 2] / 500, z = P[j * 2 + 1] / 500; x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    const b = new THREE.InstancedBufferGeometry(); b.instanceCount = c;
    b.setAttribute('position', new THREE.BufferAttribute(g.P, 3)); b.setAttribute('normal', new THREE.BufferAttribute(g.N, 3)); b.setAttribute('blade', new THREE.BufferAttribute(g.B, 2)); b.setIndex(new THREE.BufferAttribute(g.I, 1));
    b.setAttribute('iP', new THREE.InstancedBufferAttribute(P, 2, true)); b.setAttribute('iK', new THREE.InstancedBufferAttribute(K, 4, true));
    b.boundingSphere = new THREE.Sphere(new THREE.Vector3((x0 + x1) / 2, 0.5, (z0 + z1) / 2), Math.hypot(x1 - x0, z1 - z0) / 2 + 1);
    const o = new THREE.Mesh(b, m); o.matrixAutoUpdate = false; o.renderOrder = 0; o.name = 'grass' + i; out.push(o);
  }
  return out;
}
