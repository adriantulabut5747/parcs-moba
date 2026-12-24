// The wild places. Floor, rocks, land and roots were stood up in the workshop and painted from the very angle the game looks from;
// here the paint goes back onto rough shapes, plants stand as leaves of their own, and everything that moves is worked out live:
// wind, water, drifting cloud, the shadows of whoever walks by, mist, light between the leaves.
import * as THREE from 'three';
import { parse } from './figure.js';
import { LOOK, MAXL, sharedUniforms, COMMON, TAIL, SHV, SHF, mat, noiseTexture, waveTexture, skyScene } from './world.js';

const V3 = THREE.Vector3, V2 = THREE.Vector2, V4 = THREE.Vector4, S5 = Math.SQRT1_2, P48 = (48 * Math.PI) / 180, T48 = Math.tan(P48), S48 = Math.sin(P48), C48 = Math.cos(P48);
const f = (n) => { const s = n.toFixed(6); return s; }, m3 = (m) => { const e = m.elements; return `mat3(${[...e].map(f).join(',')})`; };
// What the screen's film curve will do, undone beforehand, so painted colours arrive as painted.
const aIn = new THREE.Matrix3().set(0.59719, 0.35458, 0.04823, 0.076, 0.90834, 0.01566, 0.0284, 0.13383, 0.83777).invert(), aOut = new THREE.Matrix3().set(1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602).invert();
const PAINT = /* glsl */`
  uniform float uExp,uVig; uniform vec3 uDark,uAir; uniform vec2 uRes;
  vec3 untone(vec3 c){ vec3 y=min(${m3(aOut)}*min(c,vec3(.93)),vec3(.985)); vec3 A=1.-.983729*y, B=.0245786-.4329510*y, C=.000090537+.238081*y; vec3 v=(-B+sqrt(B*B+4.*A*C))/(2.*A); return max(${m3(aIn)}*v,0.)*.6/uExp; }
  float drift(vec3 P){ float a=texture2D(uNoise,P.xz*.013+vec2(uTime*.0052,uTime*.0026)).r, b=texture2D(uNoise,P.xz*.034-vec2(uTime*.0040,uTime*.0085)).g; return smoothstep(.30,.56,a*.72+b*.28); }
  vec3 lamps(vec3 c,vec3 P){ vec3 o=vec3(0.); for(int i=0;i<${MAXL};i++){ vec3 d=uLP[i].xyz-P; float l2=dot(d,d), r=uLP[i].w; float k=saturate(1.-l2/(r*r)); if(k>0.) o+=uLC[i]*k*k; } return o*(c*.85+.012); }
  vec4 done(vec3 c,vec3 P,float far){
    float dd=length(cameraPosition-P); c=mix(c,uAir*(1.+.0*dd),smoothstep(26.,50.,dd)*.42+far);
    c=mix(c*vec3(.40,.47,.56),c,fow(P));
    #ifdef TONE_MAPPING
      vec2 q=gl_FragCoord.xy/uRes-.5; c*=1.-dot(q,q)*uVig;
    #else
      c=untone(c);
    #endif
    return vec4(max(c,0.),1.); }
`;
const END = `
  #include <colorspace_fragment>`;

// The floor, with the stream lying in it.
function floorMaterial(U, t, reg, q) {
  return mat({
    shadow: true, defines: { HIGH: q.high ? 1 : 0 }, u: { ...U, tG: { value: t.g }, tM: { value: t.m }, tB: { value: t.b }, uWave: { value: t.w }, uReg: { value: reg } },
    v: `${SHV}
      varying vec3 vP; varying vec2 vO;
      void main(){ vO=position.xz; vec4 worldPosition=modelMatrix*vec4(position,1.); vP=worldPosition.xyz; vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,
    f: `${SHF}
      ${COMMON} ${PAINT}
      uniform sampler2D tG,tM,tB,uWave; uniform vec4 uReg; varying vec3 vP; varying vec2 vO;
      void main(){
        vec2 o=vO; vec3 M=texture2D(tM,(o+vec2(54.,20.))/vec2(108.,40.)).rgb; float w=(M.r-.5)*4., gr=M.g;
        float wind=texture2D(uNoise,o*.026+vec2(uTime*.034,uTime*.014)).r; vec2 off=gr*((wind-.5)*vec2(.07,.03)+.012*vec2(sin(uTime*2.3+o.x*3.1+o.y*1.7),cos(uTime*1.9+o.y*2.7)));
        float wet=smoothstep(-.22,.12,w); vec3 a=vec3(0.),b=vec3(0.); vec2 g=vec2(0.);
        if(wet>0.){ a=texture2D(uWave,o*vec2(.15,.105)+vec2(.006,.050)*uTime).rgb-.5; b=texture2D(uWave,mat2(.86,.5,-.5,.86)*o*.27+vec2(-.018,.072)*uTime).rgb-.5; g=a.xy+b.xy*.8; off+=g*(.05+.20*saturate(w))*wet; }
        vec3 c=texture2D(tG,(o+off-uReg.xy)*uReg.zw).rgb;
        #if HIGH
          float dt=texture2D(uNoise,o*1.55).b*.6+texture2D(uNoise,o*3.7+.3).b*.4; c*=1.+(dt-.5)*.34*(1.-wet);
        #endif
        c*=1.+gr*(wind-.48)*.55;
        float B=texture2D(tB,(o+vec2(52.,23.))/vec2(104.,46.)).r, sh=getShadowMask(), cl=drift(vP); float lit=B*sh*cl;
        c*=mix(vec3(1.),uDark,B*(1.-sh*mix(.38,1.,cl)));
        if(wet>0.){
          float d=smoothstep(-.05,1.5,w); vec3 V=normalize(cameraPosition-vP), N=normalize(vec3(-g.x*.55,1.,-g.y*.55));
          float ca=pow(saturate(1.-abs(a.z+b.z)*2.3),7.);
          vec3 s=c*mix(vec3(.74,.95,.96),vec3(.20,.60,.72),d)+mix(vec3(.004,.016,.018),vec3(.006,.050,.072),d); s+=vec3(.55,.90,.80)*ca*(.05+.11*lit)*(1.-d*.55);
          vec3 R=reflect(-V,normalize(vec3(N.x*1.5,1.,N.z*1.5))); float sk=texture2D(uNoise,R.xz*.34+vP.xz*.045+uTime*.004).g; vec3 sky=mix(vec3(.010,.045,.040),vec3(.20,.36,.38),smoothstep(.42,.74,sk));
          s=mix(s,sky,.10+.55*pow(1.-saturate(dot(N,V)),2.2));
          vec3 H=normalize(uSun+V); vec2 q=texture2D(uWave,o*.95+vec2(.03,.16)*uTime).rg-.5; float gl=pow(saturate(dot(normalize(vec3(-g.x*.55+q.x*.42,1.,-g.y*.55+q.y*.42)),H)),240.); s+=vec3(1.,.93,.74)*gl*(.25+.75*lit)*1.1;
          // the edge laps at the stones; threads of foam are drawn down the middle
          float n1=texture2D(uNoise,o*.42+vec2(0.,uTime*.05)).b, lap=w+a.z*.30+(n1-.5)*.34+sin(uTime*1.1+o.x*1.3+o.y*.9)*.05; float fo=smoothstep(.13,.02,abs(lap-.07))*.55+smoothstep(.10,.0,abs(lap-.36))*.18;
          float th=texture2D(uNoise,vec2(o.x*.50+a.x*.5,o.y*.060-uTime*.085)).b; fo+=smoothstep(.66,.80,th)*smoothstep(.1,.6,w)*.20;
          s=mix(s,vec3(.52,.68,.66)*(.42+.58*max(lit,.25)),saturate(fo)); c=mix(c,s,wet); }
        c+=lamps(c,vP);
        gl_FragColor=done(c,vP,0.); ${END} }`,
  });
}

// Rock, land and roots: the picture laid back on them along the line of sight.
function sceneMaterial(U, t, reg, q, aa) {
  const m = mat({
    u: { ...U, tS: { value: t.s }, tM: { value: t.m }, uReg: { value: reg } }, defines: { AA: aa ? 1 : 0 },
    v: `varying vec3 vP; varying vec2 vG,vO; void main(){ vO=position.xz; vG=position.xz+vec2(${f(S5)},${f(-S5)})*position.y/${f(T48)}; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    f: `#include <common>
      ${COMMON} ${PAINT}
      uniform sampler2D tS,tM; uniform vec4 uReg; varying vec3 vP; varying vec2 vG,vO;
      void main(){ vec4 s=texture2D(tS,(vG-uReg.xy)*uReg.zw);
        #if AA
          float al=saturate((s.a-.5)/max(fwidth(s.a),1e-3)+.5); if(al<.02) discard;
        #else
          float al=1.; if(s.a<.5) discard;
        #endif
        vec3 c=s.rgb; float l=dot(c,vec3(.3,.55,.15)); float cl=drift(vP); c*=mix(vec3(1.),uDark,smoothstep(.035,.20,l)*(1.-cl)*.72);
        float fr=(texture2D(tM,(vO+vec2(54.,20.))/vec2(108.,40.)).b-.5)*10.; float edge=max(smoothstep(-2.6,-5.,fr),max(smoothstep(50.,60.,abs(vO.x)),max(smoothstep(-19.,-25.,vO.y),smoothstep(19.,24.,vO.y))));
        float n=texture2D(uNoise,vP.xz*.022+vec2(uTime*.007,uTime*.003)).r; float mist=smoothstep(.42,.78,n+.16*(1.-vP.y*.35))*(.10+.30*edge);
        c+=lamps(c,vP); c=mix(c,uAir*1.5,mist); vec4 o=done(c,vP,edge*.34); gl_FragColor=vec4(o.rgb,al); ${END} }`,
  });
  m.alphaToCoverage = aa; return m;
}

// Every bush, fern, crown and reed: one flat leaf-picture each, turned to the eye, rooted where it grows, moving in the wind.
function cardMaterial(U, t, q, aa) {
  const m = mat({
    side: THREE.DoubleSide, u: { ...U, tC: { value: t.c } }, defines: { AA: aa ? 1 : 0 },
    v: `attribute vec4 iP,iT,iB,iV; attribute vec3 iK; varying vec2 vT; varying vec4 vC; varying vec3 vP; varying float vF; varying vec2 vO; uniform float uTime; uniform vec4 uGP[4]; uniform sampler2D uNoise;
      void main(){ float s=iP.w, flag=iK.x; vec2 q=position.xy; vec2 b=vec2(mix(iB.x,iB.y,q.x),mix(iB.z,iB.w,q.y))*s; float ph=iK.z*6.2832;
        vec3 right=vec3(${f(S5)},0.,${f(S5)}), up=vec3(${f(S48 * S5)},${f(C48)},${f(-S48 * S5)}) , eye=vec3(${f(-C48 * S5)},${f(S48)},${f(C48 * S5)});
        vec3 R=iP.xyz; vec3 W0=(modelMatrix*vec4(R,1.)).xyz; float hh=max(0.,b.y), tall=step(1.5,flag), tree=step(.5,flag)*(1.-tall);
        float gust=texture2D(uNoise,W0.xz*.026+vec2(uTime*.034,uTime*.014)).r-.42; float sw=gust*.30+sin(uTime*(1.7+iK.z)+ph)*.030+sin(uTime*3.7+ph*2.3)*.012;
        b.x+=sw*mix(hh*mix(.50,.95,tall),.34+.12*b.y,tree); b.y-=abs(sw)*hh*.22*(1.-tree)+tree*sw*.10*b.x;
        // reeds part for whoever walks through them
        float press=0.; if(tall>.5) for(int i=0;i<4;i++){ vec2 d=W0.xz-uGP[i].xz; float l=length(d)+1e-3, k=smoothstep(uGP[i].w*1.45,uGP[i].w*.35,l)*step(uGP[i].y,9.); vec2 rw=(modelMatrix*vec4(right,0.)).xz; b.x+=sign(dot(d,rw)+.01)*k*hh*.75; press=max(press,k); } b.y*=1.-press*.35;
        float t=b.y<0.?(.02-b.y*${f(C48)})/${f(S48)}:b.y*mix(.42,1.11,tall); t=mix(t,0.,tree);
        vec3 p=R+right*b.x+up*b.y; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; vec4 z=projectionMatrix*viewMatrix*modelMatrix*vec4(p+eye*t,1.); gl_Position.z=z.z/z.w*gl_Position.w;
        vT=vec2(mix(iT.x,iT.z,q.x),mix(iT.w,iT.y,q.y)); float sun=mix(mix(iV.x,iV.y,q.x),mix(iV.z,iV.w,q.x),q.y); vC=vec4(iK.y,sun,ph,q.y); vF=flag; vO=R.xz; }`,
    f: `#include <common>
      ${COMMON} ${PAINT}
      uniform sampler2D tC; varying vec2 vT; varying vec4 vC; varying vec3 vP; varying float vF; varying vec2 vO;
      void main(){ vec2 e=(texture2D(uNoise,vT*vec2(5.,7.)+vec2(vC.z*.3,uTime*.045)).gb-.5)*.0032*vC.w; vec4 s=texture2D(tC,vT+e);
        #if AA
          float al=saturate((s.a-.42)/max(fwidth(s.a),1e-3)+.5); if(al<.03) discard;
        #else
          float al=1.; if(s.a<.42) discard;
        #endif
        float hue=floor(vC.x)/128.-1., dk=fract(vC.x)*1.02; float cl=drift(vP); float sun=vC.y*mix(.30,1.,cl);
        vec3 c=s.rgb*(1.+hue*vec3(.34,.05,-.20))*dk; c*=mix(uDark*vec3(1.05,1.12,1.10),vec3(1.),smoothstep(.0,.9,sun));
        c*=mix(.66,1.,smoothstep(.0,.30,vC.w+step(.5,vF)*.3));
        float edge=max(smoothstep(50.,60.,abs(vO.x)),max(smoothstep(-19.,-25.,vO.y),smoothstep(19.,24.,vO.y)));
        c+=lamps(c,vP); vec4 o=done(c,vP,edge*.34); gl_FragColor=vec4(o.rgb,al); ${END} }`,
  });
  m.alphaToCoverage = aa; return m;
}

// Soft things in the air: mist lying in the hollows, shafts of light between the crowns, seeds, fireflies and a leaf now and then.
function airMaterial(U, kind) {
  const K = {
    mist: [`vec2 q=position.xy*2.; vec3 c=iA.xyz; c.x+=sin(uTime*.05+iB.y)*2.2; vec3 p=c+vec3(${f(S5)},0.,${f(S5)})*q.x*iA.w+vec3(${f(S5)},0.,${f(-S5)})*q.y*iA.w*iB.x; vA=iB.z; vT=q;`,
      `float r=dot(vT,vT); if(r>1.) discard; float n=texture2D(uNoise,vP.xz*.035+vec2(uTime*.010,-uTime*.006)).r*.6+texture2D(uNoise,vP.xz*.09-vec2(uTime*.013,0.)).g*.4; float a=(1.-r)*(1.-r)*smoothstep(.22,.78,n)*vA; vec3 c=uAir*2.3;`],
    ray: [`vec2 q=position.xy; vec3 d=normalize(vec3(-.85,1.18,-.50)); vec3 r=vec3(${f(S5)},0.,${f(S5)}); vec3 p=iA.xyz+d*(q.y+.5)*iB.x+r*q.x*iA.w*(1.+.5*(.5-q.y)); vA=iB.z*(.55+.45*sin(uTime*.35+iB.y)); vT=q*2.;`,
      `float s=1.-abs(vT.x); float n=texture2D(uNoise,vec2(vT.x*.35+vA*3.,uTime*.012)).b; float a=s*s*(.35+.65*n)*smoothstep(-1.,-.25,vT.y)*smoothstep(1.,.2,vT.y)*vA*drift(vP); vec3 c=vec3(.95,.86,.55);`],
  }[kind];
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: kind === 'ray' ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: Object.assign({}, U),
    vertexShader: `attribute vec4 iA; attribute vec3 iB; uniform float uTime; varying vec2 vT; varying vec3 vP; varying float vA; void main(){ ${K[0]} vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `#include <common>
      ${COMMON} ${PAINT} varying vec2 vT; varying vec3 vP; varying float vA; void main(){ ${K[1]} vec4 o=done(c,vP,0.); gl_FragColor=vec4(o.rgb,a*fow(vP)); ${END} }`,
  });
}
function moteMaterial(U) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: Object.assign({ uC: { value: new V3() } }, U),
    vertexShader: `attribute vec4 iA; uniform vec3 uC; uniform float uTime; varying vec2 vT; varying vec3 vP; varying vec2 vK; varying float vS;
      void main(){ float k=iA.w, leaf=step(.72,k), fly=step(.45,k)*(1.-leaf); vec3 v=mix(vec3(.35,-.10,.18),vec3(.9,-.75,.4),leaf)*(1.-fly); vec3 L=vec3(34.,mix(4.2,7.5,leaf),30.); vec3 q=iA.xyz*L+v*uTime*(.7+.6*fract(k*37.)); q.x+=sin(uTime*.9+k*90.)*.5; q.z+=cos(uTime*.7+k*70.)*.4; q=mod(q-uC*vec3(1.,0.,1.),L); vec3 c=q+uC*vec3(1.,0.,1.)-vec3(L.x*.5,0.,L.z*.5); c.y=max(.15,c.y);
        float sz=mix(mix(.035,.055,fly),.105,leaf); float a=uTime*(1.2+k*2.)+k*50.; vec2 e=position.xy; vec2 r=mix(e,vec2(e.x*cos(a)-e.y*sin(a)*.6,(e.x*sin(a)+e.y*cos(a)*.6)*cos(a*.7)),leaf); vec4 mv=viewMatrix*vec4(c,1.); mv.xy+=r*sz*2.; vP=c; vT=e*2.; vK=vec2(leaf,fly); float bl=pow(.5+.5*sin(uTime*(1.1+fract(k*13.))+k*60.),3.); vS=mix(mix(.55,bl,fly),1.,leaf)*smoothstep(0.,.8,q.y)*smoothstep(0.,2.5,min(min(q.x,L.x-q.x),min(q.z,L.z-q.z))); gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `#include <common>
      ${COMMON} ${PAINT} varying vec2 vT,vK; varying vec3 vP; varying float vS;
      void main(){ float r=length(vT); if(vK.x>.5){ float s=smoothstep(1.,.8,length(vT*vec2(1.,2.1))+abs(vT.x)*.25); if(s<.05) discard; vec3 c=mix(vec3(.16,.22,.035),vec3(.34,.20,.04),fract(vP.x*.0+vS*7.)); vec4 o=done(c*(1.-.35*abs(vT.y)),vP,0.); gl_FragColor=vec4(o.rgb*s*vS,s*vS); }
        else { float g=smoothstep(1.,0.,r); g*=g; vec3 c=mix(vec3(.62,.60,.40),vec3(.75,1.,.28),vK.y)*g*vS*mix(.30,1.,vK.y); vec4 o=done(c,vP,0.); gl_FragColor=vec4(o.rgb,0.); } ${END} }`,
  });
}

export class Wild {
  static async load(n, R, A, q) {
    const L = LOOK[n], k = 'maps/' + L.key, sfx = q.tile || ''; const c = 'clamp';
    const [buf, g0, g1, s0, s1, cards, b, m, mini] = await Promise.all([A.bin(k + '.bin'), A.tex(`${k}_ground0${sfx}.webp`, true, c), A.tex(`${k}_ground1${sfx}.webp`, true, c), A.tex(`${k}_scene0${sfx}.webp`, true, c), A.tex(`${k}_scene1${sfx}.webp`, true, c), A.tex(`${k}_cards${sfx}.webp`, true, c), A.tex(k + '_b.webp', false, c), A.tex(k + '_mask.webp', false, c), A.img(k + '_mini.webp')]);
    for (const t of [g0, g1, s0, s1]) t.anisotropy = q.high ? 8 : 2;
    const w = new Wild(); w.mini = mini; w.build(n, R, parse(buf), { g: [g0, g1], s: [s0, s1], c: cards, b, m }, q); return w;
  }
  build(n, R, { meta, A }, t, q) {
    const L = this.look = LOOK[n], U = this.U = sharedUniforms(); this.meta = meta; this.n = n; this.q = q; this.wild = true; this.R = R; const aa = q.aa !== false;
    this.sun0 = new V3(...meta.sun).normalize(); U.uSun.value.copy(this.sun0); U.uSunC.value.set(...L.sun).multiplyScalar(L.sunK); U.uIk.value = L.ind; U.uEnvK.value = L.env; U.uFogC.value.set(...L.fog); U.uFogY.value.set(-20, -30); U.uCl.value = 1;
    U.uNoise.value = noiseTexture(); U.uNoise.value.anisotropy = 1; Object.assign(U, { uExp: { value: L.exposure }, uVig: { value: L.vig ?? 0.6 }, uDark: { value: new V3(...(L.dark || meta.tint)) }, uAir: { value: new V3(...L.fog) }, uRes: { value: new V2(1, 1) } });
    const S = this.scene = new THREE.Scene(), G = this.G = new THREE.Group(); S.add(G); const wave = waveTexture(); this.mats = []; const put = (g, m, o, name) => { const e = new THREE.Mesh(g, m); e.renderOrder = o; e.name = name; e.frustumCulled = false; G.add(e); if (!this.mats.includes(m)) this.mats.push(m); return e; };
    // rock, land, roots: split where the two halves of the picture meet
    { const s = meta.scale / 32767, a = A.pos.a, N = A.pos.n, P = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) P[i] = a[i] * s; const pa = new THREE.BufferAttribute(P, 3), I = A.idx.a, half = [[], []]; for (let i = 0; i < I.length; i += 3) { let m = 0; for (let k = 0; k < 3; k++) { const j = I[i + k] * 3; m += P[j] + (S5 * P[j + 1]) / T48; } (m < 0 ? half[0] : half[1]).push(I[i], I[i + 1], I[i + 2]); }
      const r = meta.half.scene; half.forEach((ix, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setIndex(ix); put(g, sceneMaterial(U, { s: t.s[i], m: t.m }, new V4(r[i][0], r[i][2], 1 / (r[i][1] - r[i][0]), 1 / (r[i][3] - r[i][2])), q, aa), 0, 'scene' + i); }); }
    { const r = meta.half.ground; for (let i = 0; i < 2; i++) { const x0 = i ? 0 : -54, g = new THREE.PlaneGeometry(54, 40).rotateX(-Math.PI / 2).translate(x0 + 27, 0, 0); const e = put(g, floorMaterial(U, { g: t.g[i], m: t.m, b: t.b, w: wave }, new V4(r[i][0], r[i][2], 1 / (r[i][1] - r[i][0]), 1 / (r[i][3] - r[i][2])), q), 2, 'ground' + i); e.receiveShadow = true; } }
    this.cards(U, t, A, meta, q, aa, put); this.air(U, meta, q, put);
    const d = this.sun = new THREE.DirectionalLight(new THREE.Color(...L.sun), L.sunK * Math.PI * 0.92); d.castShadow = q.shadow > 0;
    if (q.shadow) { d.shadow.mapSize.set(q.shadow, q.shadow); const c = d.shadow.camera; c.left = -21; c.right = 21; c.top = 17; c.bottom = -17; c.near = 1; c.far = 70; d.shadow.bias = -0.0006; d.shadow.normalBias = 0.025; d.shadow.radius = 2; }
    S.add(d, d.target); S.background = new THREE.Color(0.004, 0.010, 0.010); S.environmentIntensity = L.env; this.face(false);
  }
  cards(U, t, A, meta, q, aa, put) {
    const n = A.cp.n, p = A.cp.a, k = A.ck.a, v = A.cv.a, sp = q.tile ? meta.spm : meta.sp, iP = new Float32Array(n * 4), iT = new Float32Array(n * 4), iB = new Float32Array(n * 4), iK = new Float32Array(n * 3), iV = new Uint8Array(v);
    for (let i = 0; i < n; i++) { const j = k[i * 4], u = sp[j], m = meta.sp[j]; for (let c = 0; c < 3; c++) iP[i * 4 + c] = p[i * 4 + c] / 400; iP[i * 4 + 3] = p[i * 4 + 3] / 8000; for (let c = 0; c < 4; c++) { iT[i * 4 + c] = u[c]; iB[i * 4 + c] = m[4 + c]; } iK[i * 3] = m[8]; iK[i * 3 + 1] = k[i * 4 + 1] + Math.min(0.98, k[i * 4 + 2] / 255 / 1.02); iK[i * 3 + 2] = k[i * 4 + 3] / 255; }
    const seg = 4, P = [], I = []; for (let j = 0; j <= seg; j++) for (let i = 0; i < 2; i++) P.push(i, j / seg, 0); for (let j = 0; j < seg; j++) { const a = j * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = new THREE.InstancedBufferGeometry(); g.instanceCount = n; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute('iP', new THREE.InstancedBufferAttribute(iP, 4)); g.setAttribute('iT', new THREE.InstancedBufferAttribute(iT, 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(iB, 4)); g.setAttribute('iK', new THREE.InstancedBufferAttribute(iK, 3)); g.setAttribute('iV', new THREE.InstancedBufferAttribute(iV, 4, true));
    put(g, cardMaterial(U, t, q, aa), 1, 'cards');
  }
  air(U, meta, q, put) {
    let s = 77; const rnd = () => { s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; };
    const quad = (rows, dy) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = rows.length; g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(rows.flatMap((r) => r.slice(0, 4))), 4)); if (dy) g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(rows.flatMap((r) => r.slice(4, 7))), 3)); return g; };
    const mist = [], rays = [];
    for (const [x, z, y, r, a] of meta.mist || []) mist.push([x, y, z, r, 0.55, rnd() * 6, a]);
    for (const [x, z, w, h, a] of meta.rays || []) rays.push([x, 0, z, w, h, rnd() * 6, a]);
    if (mist.length) put(quad(mist, 1), airMaterial(U, 'mist'), 8, 'mist'); if (rays.length) put(quad(rays, 1), airMaterial(U, 'ray'), 14, 'rays');
    const N = q.high ? 150 : 70, L = []; for (let i = 0; i < N; i++) L.push([rnd(), rnd(), rnd(), rnd()]); const m = moteMaterial(U); this.mote = m; const e = put(quad(L, 0), m, 15, 'motes'); this.G.remove(e); this.scene.add(e);
  }
  // Each side sees its own seat in the lower left: for the second the whole place is turned half round, which it is built to bear.
  face(back) {
    if (this.back === back) return; this.back = back; const { R, U, look: L, scene: S } = this, s = back ? -1 : 1; this.G.rotation.y = back ? Math.PI : 0; this.G.updateMatrixWorld(true); U.uSun.value.set(this.sun0.x * s, this.sun0.y, this.sun0.z * s);
    const sk = skyScene(L, U.uSun.value), cr = new THREE.WebGLCubeRenderTarget(64, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }), cc = new THREE.CubeCamera(0.1, 100, cr), tm = R.toneMapping; R.toneMapping = THREE.NoToneMapping; cc.update(R, sk); U.uEnv.value?.dispose?.(); U.uEnv.value = cr.texture;
    const pm = new THREE.PMREMGenerator(R); S.environment?.dispose?.(); S.environment = pm.fromScene(sk, 0.02).texture; pm.dispose(); R.toneMapping = tm;
  }
  aim(x, z) {
    const d = this.sun, s = this.U.uSun.value, tx = 42 / (this.q.shadow || 1024), r = new V3(0, 1, 0).cross(s).normalize(), u = s.clone().cross(r), c = new V3(x, 0, z), a = Math.round(c.dot(r) / tx) * tx, b = Math.round(c.dot(u) / tx) * tx, e = c.dot(s);
    c.copy(r).multiplyScalar(a).addScaledVector(u, b).addScaledVector(s, e); d.target.position.copy(c); d.position.copy(c).addScaledVector(s, 34); this.mote.uniforms.uC.value.set(x, 0, z); this.R.getDrawingBufferSize(this.U.uRes.value);
  }
}
