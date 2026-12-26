// What lives here besides the fighters: birds that peck by the way and burst up when someone comes near, white ones passing high over,
// butterflies and dragonflies, fish in the stream, rings on the water, wet feet. Nothing here touches the rules of the match.
import * as THREE from 'three';
import { mat, COMMON } from './world.js';
import { F, C, rr } from './fx.js';

const PI = Math.PI, TAU = PI * 2, R = Math.random, { sin, cos, hypot, min, max, atan2, sqrt } = Math;
export const RIPS = 8;
const END = '\n#include <colorspace_fragment>';
const quadsOf = (P, K, I) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('k', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); return g; };
const inst = (g, n, parts) => { const w = parts.reduce((a, p) => a + p[1], 0), b = new THREE.InstancedInterleavedBuffer(new Float32Array(n * w), w); b.setUsage(THREE.DynamicDrawUsage); let o = 0; for (const [k, c] of parts) { g.setAttribute(k, new THREE.InterleavedBufferAttribute(b, c, o)); o += c; } g.instanceCount = 0; return b; };

// A small bird: a round body, a fan of a tail, two wings that bend at the wrist and lie back when it stands.
function birdShape() {
  const P = [], K = [], I = [], ring = [[-0.30, 0.02, 0.02], [-0.16, 0.085, 0], [0, 0.115, 0], [0.13, 0.10, 0.03], [0.22, 0.082, 0.085], [0.30, 0.070, 0.10], [0.355, 0.03, 0.09], [0.45, 0.002, 0.07]], n = 7;
  ring.forEach(([z, r, y], j) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU; P.push(cos(a) * r, y + sin(a) * r, z); K.push(0, j > 5 ? 2 : j / 7, sin(a)); } }); for (let j = 0; j < ring.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + ((i + 1) % n); I.push(a, b, a + n, b, b + n, a + n); }
  const quad = (v, k) => { const o = P.length / 3; v.forEach((q) => P.push(...q)); k.forEach((q) => K.push(...q)); for (let i = 0; i < v.length - 2; i += 2) I.push(o + i, o + i + 1, o + i + 2, o + i + 1, o + i + 3, o + i + 2); };
  quad([[-0.045, 0.03, -0.24], [0.045, 0.03, -0.24], [-0.09, 0.02, -0.46], [0.09, 0.02, -0.46], [-0.05, 0, -0.64], [0.05, 0, -0.64]], [[3, 0, 0], [3, 0, 0], [3, 0.6, 0], [3, 0.6, 0], [3, 1, 0], [3, 1, 0]]);
  for (const s of [-1, 1]) quad([[0.04, 0.12, -0.17], [0.16, 0.165, -0.20], [0.29, 0.175, -0.20], [0.42, 0.135, -0.20], [0.54, 0.055, -0.21], [0.64, -0.055, -0.22], [0.70, -0.17, -0.235]].flatMap(([x, f, b]) => [[x * s, 0.06, f], [x * s, 0.06, b]]), [0, 0.18, 0.38, 0.57, 0.75, 0.90, 1].flatMap((u) => [[s, u, 0], [s, u, 1]]));
  return quadsOf(P, K, I);
}
const BIRDV = /* glsl */`
  attribute vec3 k; attribute vec4 iP,iA; attribute vec3 iC,iD; attribute float iY; varying vec3 vP,vC,vK,vD;
  void main(){ vec3 p=position; vK=k; vD=iD; float wing=step(.5,abs(k.x))*step(abs(k.x),1.5);
    if(wing>.5){ float s=k.x, l=abs(p.x)-.05, a=sin(iA.y)*.85+.12, b=a+sin(iA.y-1.0)*.75, m=min(l,.27), o=max(0.,l-.27); vec3 fl=vec3(s*(.05+cos(a)*m+cos(b)*o),p.y+sin(a)*m+sin(b)*o,p.z-o*.25*(1.-sin(iA.y))); vec3 fo=vec3(s*(.085+.030*(1.-k.y)-.05*k.y),p.y+.02-(.5-k.z)*-.06-k.y*.03,.12-l*.80-k.z*.12); p=mix(fl,fo,iA.x); }
    if(k.x>2.5) p.x*=mix(1.5,.55,iA.x);
    if(k.x==0.&&p.z>.14) { p.y-=iA.x*max(0.,-iA.w)*.0; }
    float c=cos(iA.z), s=sin(iA.z); p=vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z); c=cos(iA.w); s=sin(iA.w); p=vec3(p.x,c*p.y+s*p.z,-s*p.y+c*p.z); c=cos(iY); s=sin(iY); p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)*iP.w+iP.xyz;
    vC=k.x==0.?mix(mix(iC*.72,iC,k.y),vec3(.10,.08,.06),step(1.5,k.y))*(k.z<-.2?1.25:1.):iC;
    #ifdef SHADE
      p.xz-=uSun.xz/uSun.y*p.y; vC=vec3(.40*smoothstep(12.,1.,p.y)); p.y=.05;
    #endif
    vP=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;

function butterflyShape() { const P = [], K = [], I = []; for (const s of [-1, 1]) { const o = P.length / 3; for (const [x, z] of [[0, -1], [1, -1], [0, 1], [1, 1]]) { P.push(x * s, 0, z); K.push(s, x, z); } I.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } return quadsOf(P, K, I); }
function fishShape() { const P = [], K = [], I = [], n = 9; for (let i = 0; i <= n; i++) { const t = i / n; for (const s of [-1, 1]) { P.push(s, 0, t); K.push(s, t, 0); } if (i) { const o = i * 2; I.push(o - 2, o - 1, o, o - 1, o + 1, o); } } return quadsOf(P, K, I); }

const COLS = [[[0.62, 0.045, 0.03], [0.03, 0.10, 0.36]], [[0.13, 0.34, 0.06], [0.05, 0.16, 0.22]], [[0.04, 0.20, 0.46], [0.02, 0.05, 0.14]], [[0.20, 0.36, 0.05], [0.42, 0.08, 0.03]]], WHITE = [[0.95, 0.95, 0.88], [0.80, 0.86, 0.86]];
const WINGS = [[0.95, 0.36, 0.02], [0.05, 0.36, 0.95], [0.92, 0.58, 0.02], [0.85, 0.12, 0.10], [0.04, 0.55, 0.42]];

export class Life {
  constructor(w, U, mask, q) {
    this.w = w; this.U = U; this.q = q; this.M = mask; this.s = 1; this.t = 0; this.rip = 0; const S = this.scene = new THREE.Group(); S.name = 'life'; this.wetFeet = new Map();
    const put = (g, m, o) => { const e = new THREE.Mesh(g, m); e.frustumCulled = false; e.renderOrder = o; S.add(e); return e; }, u = { ...U }, hi = q.high ? 1 : 0;
    // birds and the shadows they throw
    const N = this.nb = hi ? 26 : 18, g = birdShape(); this.bb = inst(g, N, [['iP', 4], ['iA', 4], ['iC', 3], ['iD', 3], ['iY', 1]]); this.bg = g;
    put(g, mat({ u, side: THREE.DoubleSide, v: BIRDV, f: `#include <common>
      ${COMMON} ${w.paint} varying vec3 vP,vC,vK,vD; void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(cross(dFdx(vP),dFdy(vP))); if(dot(N,V)<0.) N=-N; vec3 b=vC;
        // the wing: small feathers on the shoulder, a bright bar, long dark ones with pale edges and a cut hem
        if(abs(vK.x)>.5&&abs(vK.x)<1.5){ float u=vK.y, v=vK.z, q=u*11.+v*u*1.6, f=fract(q), hem=abs(f-.5)*2.; if(v>1.-.20*hem*hem*(.35+u)||u>1.-.10*hem) discard; float sh=smoothstep(.60,.50,v+u*.34), bar=smoothstep(.72,.62,v+u*.34)*(1.-sh); vec3 fl=mix(vD,vD*.28,smoothstep(.25,.85,u*.8+v*.3))*(.72+.45*smoothstep(.0,.35,f)); fl=mix(fl,vD*1.7+.04,smoothstep(.12,.0,f)*.35); b=mix(fl,mix(vD,vec3(.80,.62,.16),.40),bar*.8); b=mix(b,vC*(.80+.32*step(.5,fract(q*.5+floor(v*9.)*.5))),sh); }
        if(vK.x>2.5){ float v=vK.y, x=abs(fract(vK.y*2.+.5)-.5); b=mix(vC*.8,vD*.7,smoothstep(.15,.8,v)); }
        vec3 c=look(b)*.74*uFill*(vec3(1.,.86,.62)*1.55*saturate(dot(N,uSun))+mix(vec3(.16,.20,.12),vec3(.50,.66,.72),N.y*.5+.5)); c+=lamps(c,vP); gl_FragColor=vec4(done(c,vP,0.).rgb,1.); ${END} }` }), 3);
    put(g, mat({ u, side: THREE.DoubleSide, transparent: true, depthWrite: false, defines: { SHADE: 1 }, v: 'uniform vec3 uSun;' + BIRDV, f: 'varying vec3 vP,vC,vK,vD; void main(){ gl_FragColor=vec4(0.,.01,.015,vC.r); }' }), 4);
    // butterflies and dragonflies find their own way, no work for the processor
    const B = this.spots(hi ? 38 : 20, 0.1, 1.8, 0), D = this.spots(0, -99, 99, 1), A = [], c = []; B.forEach(([x, z], i) => { A.push(x, z, R(), 0); c.push(...WINGS[i % WINGS.length]); }); D.forEach(([x, z], i) => { A.push(x, z, R(), 1); c.push(...(i % 2 ? [0.10, 0.75, 0.85] : [0.95, 0.25, 0.12])); });
    { const g = butterflyShape(); g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(A), 4)); g.setAttribute('iC', new THREE.InstancedBufferAttribute(new Float32Array(c), 3)); g.instanceCount = A.length / 4;
      this.fly = put(g, mat({ u, side: THREE.DoubleSide, v: `attribute vec3 k,iC; attribute vec4 iA; uniform float uTime,uSide; varying vec3 vP,vC,vN; varying vec4 vK;
        vec3 at(float t,float s,float d){ float a=s*40.; return vec3(sin(t*.43+a)*1.3+sin(t*1.21+a*2.)*.5, .75+.55*sin(t*.71+a*3.)+.11*sin(t*(d>.5?1.7:5.3)+a), cos(t*.37+a*1.7)*1.3+cos(t*1.07+a)*.5)*mix(1.,1.4,d)*vec3(1.,mix(1.,.62,d),1.); }
        void main(){ float s=iA.z, d=iA.w, t=uTime*mix(1.,1.0,d)+floor(uTime*.55+s*9.)*d*1.6+smoothstep(.0,.35,fract(uTime*.55+s*9.))*d*1.6; vec3 c=at(t,s,d), e=at(t+.06,s,d)-c; float y=atan(e.x,e.z), a=d>.5?.10+.32*sin(uTime*70.+s*50.):.20+1.05*abs(sin(uTime*(8.+s*5.)+s*50.)); float z=d>.5?.22:.155;
          vec3 p=vec3(k.x*k.y*cos(a),k.y*sin(a),k.z)*z; float C=cos(y), S=sin(y); p=vec3(C*p.x+S*p.z,p.y+p.z*.25,-S*p.x+C*p.z); vN=vec3(-S*0.-k.x*sin(a)*C,cos(a),k.x*sin(a)*S); p+=c+vec3(iA.x,0.,iA.y)*uSide; p.y=max(p.y,.25); vP=p; vC=iC; vK=vec4(k.y,k.z,d,s); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`.replace('uniform float uTime,uSide', 'uniform float uTime,uSide'), f: `#include <common>
        ${COMMON} ${w.paint} varying vec3 vP,vC,vN; varying vec4 vK;
        void main(){ vec2 q=vK.xy; vec3 c; if(vK.z<.5){ float a=length((q-vec2(.47,.33))*mat2(.88,.47,-.47,.88)*vec2(1.72,2.35)), b=length((q-vec2(.34,-.33))*mat2(.94,-.34,.34,.94)*vec2(2.6,2.05)); float r=min(a,b); if(r>1.&&q.x>.055) discard; if(q.x<.055&&abs(q.y)>.55) discard; float rim=smoothstep(.70,.80,r), sp=smoothstep(.16,.10,length(q-vec2(.62,.50)))+smoothstep(.12,.07,length(q-vec2(.42,-.62))); c=mix(vC*(.70+.6*r),vec3(.03,.025,.03),rim*.92); c=mix(c,vec3(1.,.95,.85),clamp(sp,0.,1.)*.55); c=mix(c,vec3(.03),smoothstep(.07,.05,q.x)); }
          else { float w1=abs(q.y-.30-q.x*.10), w2=abs(q.y+.02+q.x*.06); float r=min(w1*(3.4+2.6*(1.-q.x)),w2*(3.1+2.6*(1.-q.x))); bool bd=q.x<.075; if(!bd&&(r>1.||q.x>.97)) discard; if(bd&&abs(q.y)>.98) discard; c=bd?vC*(.8+.5*step(.5,fract(q.y*5.))):mix(vC*.30+vec3(.05,.13,.12),vec3(.02,.05,.06),smoothstep(.45,.9,r)); }
          vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; c=look(c)*(vec3(1.,.88,.66)*1.25*max(.25,abs(dot(n,uSun)))+vec3(.34,.42,.40)); c+=lamps(c,vP); gl_FragColor=vec4(done(c,vP,0.).rgb,1.); ${END} }` }), 3); this.uS = this.fly.material.uniforms.uSide = { value: 1 }; }
    // fish: long soft shapes under the skin of the water
    this.fish = this.spots(hi ? 12 : 9, -99, 99, 2).map(([x, z], i) => ({ x, z, a: R() * TAU, v: 0.5, ph: R() * 9, fl: 0, s: rr(0.24, 0.36), c: i % 4 === 1 ? 1 : i % 4 === 3 ? 0.2 : R() }));
    { const g = fishShape(), n = this.fish.length; this.fb = inst(g, n, [['iP', 4], ['iA', 4]]); this.fg = g;
      const V = `attribute vec3 k; attribute vec4 iP,iA; uniform float uTime; varying vec2 vK; varying vec3 vP; varying vec2 vA; void main(){ float t=k.y, w=(sin(min(1.,t*1.10)*2.9)*.15+.012)*step(t,.86)+step(.86,t)*(t-.80)*.95; vec2 p=vec2(k.x*w+sin(iA.x-t*4.2)*.105*(t*t+.12),.42-t)*iP.w*2.; float C=cos(iP.z), S=sin(iP.z); vec2 o=vec2(C*p.x+S*p.y,-S*p.x+C*p.y);
        vP=vec3(iP.x+o.x,.035,iP.y+o.y); vP.xz+=vec2(sin(vP.z*7.+uTime*2.1),cos(vP.x*6.+uTime*1.8))*.022;
        #ifdef BED
          vP.xz+=vec2(.30,.16)*uSide;
        #endif
        vK=vec2(k.x,t); vA=iA.yz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
      put(g, mat({ u: { ...u, uSide: this.uS }, transparent: true, depthWrite: false, side: THREE.DoubleSide, defines: { BED: 1 }, v: 'uniform float uSide;' + V, f: 'varying vec2 vK,vA; varying vec3 vP; void main(){ gl_FragColor=vec4(.0,.018,.020,vA.y*.34*(1.-smoothstep(.2,1.,abs(vK.x)))); }' }), 2.4);
      put(g, mat({ u, transparent: true, depthWrite: false, side: THREE.DoubleSide, v: V, f: `#include <common>
        ${COMMON} ${w.paint} varying vec2 vK,vA; varying vec3 vP; void main(){ float n=texture2D(uNoise,vK*vec2(.11,.42)+vA.x*7.).r, m=smoothstep(.40,.52,n*.7+vA.x*.34); vec3 c=mix(vec3(.62,.60,.50),vec3(.80,.20,.025),m); c=mix(c,vec3(.05,.07,.07),smoothstep(.62,.68,texture2D(uNoise,vK*vec2(.2,.7)+vA.x*3.+.5).g)*.7); c*=mix(1.05,.35,vK.x*vK.x);
          // the water lies over them: green takes the red out, light nets slide across, ripples break the shape
          float w=texture2D(uNoise,vP.xz*.30+uTime*vec2(.012,.05)).g, r=abs(texture2D(uNoise,vP.xz*.42-uTime*vec2(.03,.018)).r-.5); c=mix(c*vec3(.62,.92,.82),vec3(.035,.175,.150),.40); c*=.80+.75*smoothstep(.045,.0,r); float a=vA.y*(1.-smoothstep(.55,1.,abs(vK.x)))*mix(1.,.5,step(.86,vK.y))*mix(.34,.80,smoothstep(.38,.62,w)); c=look(c)*.80; gl_FragColor=vec4(done(c,vP,0.).rgb,a); ${END} }` }), 2.5); }
    // the flocks
    this.birds = []; this.perch = this.spots(260, 0.35, 2.6, 0); const fl = Math.floor((N - 5) / 3); for (let k = 0; k < fl; k++) { const p = this.perch[(R() * this.perch.length) | 0], col = (w.look.birds || COLS)[k % COLS.length]; for (let i = 0; i < 3; i++) this.birds.push({ fk: k, m: 0, x: p[0] + rr(-0.7, 0.7), y: 0, z: p[1] + rr(-0.7, 0.7), a: R() * TAU, t: R() * 3, ph: R() * 9, s: rr(0.58, 0.70), c: col, roll: 0, pit: 0, hop: 0 }); }
    this.flocks = Array.from({ length: fl }, () => ({ p: null, wait: 0 })); this.over = { t: -rr(18, 40), n: 0 }; this.high = Array.from({ length: 5 }, (_, i) => ({ c: WHITE, s: rr(0.62, 0.74), ph: i * 1.3, i }));
  }
  // art place → what the painted map says: depth of water, how far inside the walls
  look(x, z) { const { M } = this, i = (((x * this.s + 54) / 108) * 540) | 0, j = (((z * this.s + 20) / 40) * 200) | 0; if (i < 0 || j < 0 || i > 539 || j > 199) return [-2, -5, 0]; const o = (j * 540 + i) * 4; return [(M[o] / 255 - 0.5) * 4, (M[o + 2] / 255 - 0.5) * 10, M[o + 1] / 255]; }
  wet(x, z) { return this.look(x, z)[0]; }
  spots(n, a, b, water) { const o = []; for (let k = 0; k < 9000 && o.length < n; k++) { const x = water ? rr(-5, 5) : rr(-40, 40), z = rr(-19, 19), [w, e] = this.look(x, z); if (water ? w > (water > 1 ? 0.75 : 0.1) && Math.abs(z) < 18 : w < -0.4 && e > a && e < b) { if (o.every((p) => hypot(p[0] - x, p[1] - z) > (n > 100 ? 1.1 : water ? 1.0 : 2.2))) o.push([x, z]); } } return o; }
  // the second player looks from the other end: all of it is turned half round with the land
  turn(s) { if (this.s === s) return; this.s = s; this.uS.value = s; for (const l of [this.birds, this.fish, this.perch]) for (const p of l) { if (Array.isArray(p)) { p[0] *= -1; p[1] *= -1; } else { p.x *= -1; p.z *= -1; p.m = 0; p.y = 0; } } }
  ripple(x, z, k = 1) { const L = this.U.uRip.value, r = L[this.rip++ % (this.q.high ? RIPS : 5)]; r.set(x, z, 0, k); }
  splash(fx, x, z, k, dx = 0, dz = 0) {
    const w = this.wet(x, z); if (w < -0.05) return false; this.ripple(x, z, k); const n = 3 + k * 4; fx.many(n, () => { const a = R() * TAU, s = rr(0.6, 1.9) * k; return { x: x + cos(a) * 0.12, y: 0.12, z: z + sin(a) * 0.12, vx: cos(a) * s + dx * 0.8, vz: sin(a) * s + dz * 0.8, vy: rr(1.5, 3.2) * (0.6 + k * 0.4), g: 11, f: F.drop, s: [rr(0.05, 0.10) * (0.7 + k * 0.3), 0.03], c: C.foam, a: 0.85, add: 0.35, heat: 0.6, life: rr(0.28, 0.5), vr: 5 }; });
    fx.put({ x, y: 0.10, z, m: 3, f: F.crown, s: [0.22 * k + 0.1, 0.42 * k + 0.12], c: C.foam, a: 0.55, add: 0.3, heat: 0.5, life: 0.26 }); return true;
  }
  // a foot comes down: rings and drops in the stream, dark wet prints for a few steps after, a breath of dust on dry earth
  foot(fx, e, x, z, side, h = 1) {
    if (this.splash(fx, x + cos(e.a) * 0.16 * side, z - sin(e.a) * 0.16 * side, 0.75 * h, sin(e.a), cos(e.a))) { this.wetFeet.set(e.id, 7); return 'water'; }
    const [, , g] = this.look(x, z), n = this.wetFeet.get(e.id) || 0, px = x + cos(e.a) * 0.17 * side, pz = z - sin(e.a) * 0.17 * side; if (n > 0) this.wetFeet.set(e.id, n - 1);
    if (n > 0 || g < 0.35) fx.put({ x: px, y: 0.05, z: pz, m: 1, f: F.drop, r: -e.a, w: 0.62, h: 1, s: [0.20 * h, 0.20 * h], c: n > 0 ? [0.012, 0.018, 0.016] : [0.05, 0.035, 0.02], a: n > 0 ? 0.20 + n * 0.055 : 0.26, add: 0, heat: 0, in: 0.02, out: 0.6, life: n > 0 ? 2.6 : 1.5, z0: 0.02 });
    if (n <= 0 && g < 0.35) fx.put({ x: px, y: 0.12, z: pz, vy: 0.25, f: F.dust, s: [0.12, 0.42 * h], r: R() * 6, c: [0.46, 0.36, 0.24], a: 0.16, add: 0, heat: 0, life: 0.55 });
    else if (g > 0.55 && R() < 0.35) fx.put({ x: px, y: 0.12, z: pz, vx: rr(-0.7, 0.7), vz: rr(-0.7, 0.7), vy: rr(1, 1.8), g: 5, f: F.leaf, s: [0.07, 0.06], r: R() * 6, vr: rr(-8, 8), c: C.leaf, a: 0.9, add: 0, heat: 0.1, life: 0.6 });
    return g > 0.5 ? 'grass' : 'earth';
  }
  step(dt, v) {
    const { cx, cz } = v, U = this.U, a = this.bb.array; this.t += dt; for (const r of U.uRip.value) r.z += dt;
    const near = []; for (const e of v.ents.values()) if (e.on && !e.dead && (e.k === 0 || e.spd > 0.4) && e.fade > 0.4) near.push(e);
    // flocks far behind come round to where the eye is; a flock that is crowded goes
    let seen = 0; for (let k = 0; k < this.flocks.length; k++) { const f = this.flocks[k]; f.near = 1e9; } for (const b of this.birds) { const f = this.flocks[b.fk]; f.near = min(f.near, hypot(b.x - cx, b.z - cz)); } for (const f of this.flocks) if (f.near < 15) seen++;
    for (let k = 0; k < this.flocks.length; k++) {
      const f = this.flocks[k]; f.wait -= dt; let go = 0; if (f.wait <= 0) { for (const b of this.birds) if (b.fk === k && !b.m) for (const e of near) if (hypot(b.x - e.sx, b.z - e.sy) < (e.k === 0 ? 2.7 : 2.0)) go = e; if (!go && seen < 2 && f.near > 24) go = 1; }
      if (!go) continue; let best = null, bs = 1e9; for (let i = 0; i < 26; i++) { const p = this.perch[(R() * this.perch.length) | 0]; if (!p) break; const d = hypot(p[0] - cx, p[1] - cz); let c = go === 1 ? Math.abs(d - 7) : Math.abs(hypot(p[0] - go.sx, p[1] - go.sy) - 13) + max(0, d - 14) * 0.5; for (const e of near) if (hypot(p[0] - e.sx, p[1] - e.sy) < 5) c += 30; if (c < bs) { bs = c; best = p; } } if (!best) continue;
      f.wait = rr(5, 8); seen += go === 1 ? 1 : 0; let i = 0; for (const b of this.birds) if (b.fk === k) { if (go === 1) { const q = R() * TAU; b.x = cx + cos(q) * 22; b.z = cz + sin(q) * 22; b.y = 5; } b.m = 1; b.t = -0.10 * i++ - R() * 0.06; b.x0 = b.x; b.z0 = b.z; b.y0 = b.y; b.x1 = best[0] + rr(-0.8, 0.8); b.z1 = best[1] + rr(-0.8, 0.8); const L = hypot(b.x1 - b.x0, b.z1 - b.z0); b.T = L / 7.5 + 0.7; b.hi = rr(3.0, 4.6); b.bow = rr(-0.25, 0.25) * L; }
      if (go !== 1) { const b = this.birds.find((q) => q.fk === k); v.snd({ k: 'step', u: -1, g: 'flutter', b: 1 }, b.x, b.z); v.fx.many(4, () => ({ x: b.x + rr(-0.4, 0.4), y: 0.4, z: b.z + rr(-0.4, 0.4), vx: rr(-0.8, 0.8), vz: rr(-0.8, 0.8), vy: rr(0.6, 1.6), g: 0.9, dr: 1.4, f: F.feather, s: [0.13, 0.12], r: R() * 6, vr: rr(-3, 3), c: b.c[R() < 0.5 ? 0 : 1], a: 0.95, add: 0, heat: 0.2, life: rr(0.9, 1.5) })); }
    }
    let n = 0; const out = (b, x, y, z, fold) => { if (n >= this.nb || hypot(x - cx, z - cz) > 30) return; const o = n++ * 15; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = b.s; a[o + 4] = fold; a[o + 5] = b.ph; a[o + 6] = b.roll || 0; a[o + 7] = b.pit || 0; a[o + 8] = b.c[0][0]; a[o + 9] = b.c[0][1]; a[o + 10] = b.c[0][2]; a[o + 11] = b.c[1][0]; a[o + 12] = b.c[1][1]; a[o + 13] = b.c[1][2]; a[o + 14] = b.a; };
    for (const b of this.birds) {
      b.t += dt; if (b.m) {
        if (b.t < 0) { out(b, b.x, b.y + 0.12 * b.s, b.z, 0.5); continue; } const u = min(1, b.t / b.T), e = u * u * (3 - 2 * u) * 0.55 + u * 0.45, dx = b.x1 - b.x0, dz = b.z1 - b.z0, L = hypot(dx, dz) || 1, w = sin(u * PI) * b.bow, x = b.x0 + dx * e - (dz / L) * w, z = b.z0 + dz * e + (dx / L) * w, y = b.y0 * (1 - e) + sin(PI * u ** 0.75) * b.hi, h = atan2(x - b.x, z - b.z); let d = h - b.a; d = atan2(sin(d), cos(d)); if (u > 0.001) { b.roll += (max(-0.9, min(0.9, -d * 9)) - b.roll) * min(1, dt * 6); b.a += d * min(1, dt * 14); } b.pit = max(-0.6, min(0.7, (y - b.y) / max(1e-3, dt) * 0.10)); b.x = x; b.y = y; b.z = z; b.ph += dt * (u < 0.35 ? 30 : u > 0.85 ? 26 : 19); if (u >= 1) { b.m = 0; b.y = 0; b.t = 0; b.hop = 0; b.nx = rr(0.4, 1.6); } out(b, x, y + 0.12 * b.s, z, u > 0.96 ? (u - 0.96) * 25 : 0); continue; }
      // on the ground: look about, peck, hop
      if (b.t > (b.nx || 1)) { b.t = 0; b.nx = rr(0.5, 2.2); const q = R(); b.peck = q < 0.6 ? 1 : 0; if (q > 0.45) { b.a += rr(-1.2, 1.2); b.hop = 0.24; } }
      if (b.hop > 0) { b.hop -= dt; const x = b.x + sin(b.a) * dt * 1.2, z = b.z + cos(b.a) * dt * 1.2, [w, e2] = this.look(x, z); if (w < -0.2 && e2 > 0.2) { b.x = x; b.z = z; } }
      const pk = b.peck && b.t < 0.7 ? max(0, sin(b.t * 18)) : 0; b.roll = 0; b.pit += (-(pk * 0.85) + 0.18 - b.pit) * min(1, dt * 18); out(b, b.x, 0.12 * b.s + max(0, sin(max(0, b.hop) / 0.24 * PI)) * 0.13, b.z, 1);
    }
    // the white ones that only pass over
    const H = this.over; H.t += dt; if (H.t > 7) { H.t = -rr(28, 55); } else if (H.t > 0 && !H.on) { H.on = 1; H.a = R() * TAU; H.y = rr(6, 8.5); H.x = cx - sin(H.a) * 24 + rr(-4, 4); H.z = cz - cos(H.a) * 24 + rr(-4, 4); } if (H.t < 0) H.on = 0;
    if (H.on) for (const b of this.high) { const k = b.i, sd = k % 2 ? 1 : -1, r = Math.ceil(k / 2), f = H.t * 7.2 - r * 0.95, x = H.x + sin(H.a) * f + cos(H.a) * sd * r * 0.8, z = H.z + cos(H.a) * f - sin(H.a) * sd * r * 0.8; b.a = H.a; b.ph += dt * (sin(H.t * 1.1 + k) > -0.35 ? 7.5 : 1.2); b.roll = sin(H.t * 0.7 + k) * 0.12; b.pit = 0; out(b, x, H.y + sin(H.t * 1.7 + k) * 0.25, z, 0); }
    this.bg.instanceCount = n; this.bb.needsUpdate = true;
    // fish keep to deep water and shoot off from feet
    const q = this.fb.array; let m = 0; for (const f of this.fish) {
      let fx = 0, fz = 0; for (const e of near) { const dx = f.x - e.sx, dz = f.z - e.sy, d = hypot(dx, dz); if (d < 2.4) { fx += dx / (d * d + 0.1); fz += dz / (d * d + 0.1); f.fl = 1; } } f.fl = max(0, f.fl - dt * 1.1);
      const g = 0.7, w0 = this.wet(f.x, f.z), wx = this.wet(f.x + g, f.z) - this.wet(f.x - g, f.z), wz = this.wet(f.x, f.z + g) - this.wet(f.x, f.z - g), sh = max(0, 1.0 - w0) * 2.2; let tx = sin(f.a) + wx * sh + fx * 4 + sin(this.t * 0.35 + f.ph) * 0.35, tz = cos(f.a) + wz * sh + fz * 4; if (Math.abs(f.z) > 17.5) tz -= Math.sign(f.z) * 3; let d = atan2(tx, tz) - f.a; d = atan2(sin(d), cos(d)); f.a += d * min(1, dt * (2 + f.fl * 7)); f.v += (0.35 + 0.3 * sin(this.t * 0.6 + f.ph * 3) + f.fl * 3.6 - f.v) * min(1, dt * 5); const nx = f.x + sin(f.a) * f.v * dt, nz = f.z + cos(f.a) * f.v * dt; if (this.wet(nx, nz) > 0.25) { f.x = nx; f.z = nz; } else f.a += dt * 5; f.ph2 = (f.ph2 || f.ph) + dt * (4 + f.v * 7);
      if (hypot(f.x - cx, f.z - cz) > 28) continue; const o = m++ * 8; q[o] = f.x; q[o + 1] = f.z; q[o + 2] = f.a; q[o + 3] = f.s; q[o + 4] = f.ph2; q[o + 5] = f.c; q[o + 6] = max(0, min(1, (w0 - 0.15) * 1.6)) * 0.9; q[o + 7] = 0;
    } this.fg.instanceCount = m; this.fb.needsUpdate = true;
  }
}
