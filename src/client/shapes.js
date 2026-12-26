// Skills drawn as shapes with body, not as flat pictures: blade cuts, shock walls, pillars, comet tails and bursts of force on the ground.
// One strip of triangles bends into every one of them and one shader paints them, so a whole fight's worth is a single draw call.
import * as THREE from 'three';
import { KEEP } from './fx.js';

const PI = Math.PI, TAU = PI * 2, R = Math.random;
export const SH = { cut: 0, wall: 1, pillar: 2, tail: 3, burst: 4, beam: 5, coil: 6 };

// Three kinds of torn light in one small picture that repeats: soft cloud (r), long fibres (g), veins (b)
function torn(n = 128) {
  const grid = (w, h, s) => { const a = new Float32Array(w * h); let q = s; for (let i = 0; i < a.length; i++) { q = (q * 16807) % 2147483647; a[i] = q / 2147483647; } return (x, y) => { x = ((x % w) + w) % w; y = ((y % h) + h) % h; const i = x | 0, j = y | 0, u = x - i, v = y - j, k = u * u * (3 - 2 * u), l = v * v * (3 - 2 * v), i1 = (i + 1) % w, j1 = (j + 1) % h; return (a[j * w + i] * (1 - k) + a[j * w + i1] * k) * (1 - l) + (a[j1 * w + i] * (1 - k) + a[j1 * w + i1] * k) * l; }; };
  const oct = (fx, fy, s, k) => { const g = []; for (let i = 0; i < k; i++) g.push(grid(fx << i, fy << i, s + i * 97)); return (x, y) => { let a = 0, w = 0.5, t = 0; g.forEach((f, i) => { a += f(x * (fx << i), y * (fy << i)) * w; t += w; w *= 0.55; }); return a / t; }; };
  const c = oct(4, 4, 11, 4), f = oct(2, 14, 71, 3), v1 = oct(4, 4, 311, 3), v2 = oct(5, 5, 911, 3), d = new Uint8Array(n * n * 4), st = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (y * n + x) * 4, u = x / n, v = y / n; d[i] = st(0.22, 0.78, c(u, v)) * 255; d[i + 1] = st(0.24, 0.76, f(u, v)) * 255; d[i + 2] = Math.pow(1 - Math.min(1, Math.abs(v1(u, v) - v2(u, v)) * 5), 2) * 255; d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

const VS = /* glsl */`
  attribute vec4 a, b, c, d, e; varying vec2 q; varying vec4 vA, vB, vN; varying vec3 vC; varying float kind;
  // a: place, kind · b: way, lean, size, width · c: colour, strength · d: second colour, seed · e: age 0..1, sweep, extra, heat
  float ez(float x){ x=1.-clamp(x,0.,1.); return 1.-x*x*x; }
  void main(){
    float u=position.x, v=position.y; kind=a.w; q=vec2(u,v); vA=e; vB=d; vC=c.rgb; float t=e.x; vec3 w=a.xyz; float al=c.a;
    vec3 f=vec3(cos(b.x),0.,sin(b.x)), s=vec3(-f.z,0.,f.x), U=vec3(0.,1.,0.);
    if(kind<.5){ // a cut: a crescent in a leaning plane, opening outward as it goes
      float g=(u-.5)*e.y, r=b.z*(.88+.16*ez(t*1.6)), bow=pow(max(sin(3.14159*pow(clamp(u,0.,1.),.78)),0.),.62), wd=b.w*bow*(1.-.35*t);
      float k=r-wd*(1.-v); vec3 S=s*cos(b.y)+U*sin(b.y), F=normalize(f+U*e.z); w+=F*cos(g)*k+S*sin(g)*k; }
    else if(kind<1.5){ // a wall of force running outward over the ground
      float g=u*6.283185, r=b.z*mix(e.z,1.,ez(t)); float h=b.w*(1.-t*.55); w+=(vec3(cos(g),0.,sin(g)))*(r+v*v*h*.42)+U*v*h; }
    else if(kind<2.5){ // a pillar
      float g=u*6.283185; float r=b.z*(1.-.55*smoothstep(.45,1.,t))*(1.+.35*pow(1.-v,5.)); w+=(vec3(cos(g),0.,sin(g)))*r+U*v*b.w*ez(t*2.4+.15); }
    else if(kind<3.5||(kind>4.5&&kind<5.5)){ // a tail behind something, or a beam: always turned to the eye
      float L=b.z; vec3 dr=normalize(f*cos(b.y)+U*sin(b.y)); vec3 p=w+dr*(kind<3.5?-u:u)*L; vec3 h=normalize(cross(dr,cameraPosition-p)); float hw=kind<3.5?b.w*min(1.,sqrt(u*9.+.02))*pow(1.-u,.55):b.w*min(1.,min(u*8.,(1.-u)*8.)+.35)*(1.-t*t); w=p+h*(v*2.-1.)*hw; }
    else if(kind<4.5){ // a burst on the ground: whole, or a wedge of one
      float g=(u-.5)*e.y, r=b.z*mix(e.z,1.,ez(t)); if(b.y>.5){ vec3 X=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), Y=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]); g+=b.x; w+=(X*cos(g)+Y*sin(g))*r*v; } else { w+=(f*cos(g)+s*sin(g))*r*v; w.y+=.03; } vA.z=b.z; }
    else { // a coil winding up round something
      float g=u*e.y+t*6.; float r=b.z*(1.+.25*sin(u*3.1416)); w+=(vec3(cos(g),0.,sin(g)))*r+U*(u*b.w*ez(t*2.)+(v-.5)*e.z*sin(3.1416*u)); }
    vN=vec4(0.,0.,1.,al); vec4 m=viewMatrix*vec4(w,1.); if(kind<.5||kind>2.5&&kind<3.5||kind>3.5&&kind<4.5&&b.y>.5) m.xyz*=1.-.5/max(1.,length(m.xyz)); gl_Position=projectionMatrix*m; vN.xyz=vec3(gl_Position.xy,gl_Position.w); }`;
const FS = /* glsl */`
  uniform vec4 uKeep[2]; uniform sampler2D n; uniform float uT; varying vec2 q; varying vec4 vA, vB, vN; varying vec3 vC; varying float kind;
  float sm(float a,float b,float x){ x=clamp((x-a)/(b-a),0.,1.); return x*x*(3.-2.*x); }
  float keep(float k){ vec2 m=vN.xy/vN.z; float s=1.; for(int i=0;i<2;i++) s=min(s,mix(k,1.,smoothstep(.40,1.25,length((m-uKeep[i].xy)/uKeep[i].zw)))); return s; }
  void main(){
    float t=vA.x, u=q.x, v=q.y, sd=vB.w, al=0., hot=0., mixc=0.; float ker=1.;
    if(kind<.5){ // long fibres torn along the way the edge went, a hot lip, a dark tail
      vec3 k=texture2D(n,vec2(u*.42-t*.5+sd,v*.62+sd*3.)).rgb, k2=texture2D(n,vec2(u*1.3-t*1.1+sd,v*.42+sd)).rgb;
      float hd=sm(0.,.34,t)*1.12, tl=sm(.16,1.,t)*1.25-.12; float go=sm(hd,hd-.06,u)*sm(tl-.02,tl+.40,u+(k.g-.5)*.5);
      float bd=sm(-.10,.70,v+(k.g-.5)*.9); float lip=sm(.78,.95,v)*sm(1.,.975,v), edge=sm(1.,.965,v);
      al=go*edge*(bd*(.62+.5*k.g)+lip*1.1); hot=lip*(.55+.7*k2.r)+pow(max(0.,bd*k.g),4.)*.6*sm(.45,.9,v); mixc=sm(.10,.86,v*.9+(k.g-.5)*.7); ker=keep(.72); }
    else if(kind<1.5){ // tongues of force standing on the ground
      vec3 k=texture2D(n,vec2(v*.22-t*.7+sd,u*3.+sd)).rgb, k2=texture2D(n,vec2(u*5.+sd,v*.5-t*.9)).rgb; float x=1.-v; float top=.22+.95*pow(k.g*.7+k2.r*.3,1.6)*(1.-t*.35); float fl=sm(top,top-.45,v);
      al=fl*(.20+.95*k.g)*(.25+.75*x)*sm(1.,.45,t)*sm(0.,.05,t); hot=pow(fl*k.g,2.)*.5*x*x*(1.-t*.5); mixc=x*.55+k.g*.6; ker=keep(.45); }
    else if(kind<2.5){ // threads of light running up
      vec3 k=texture2D(n,vec2(v*.35-uT*1.3+sd,u*2.+sd)).rgb, k2=texture2D(n,vec2(v*.18-uT*.8,u*1.+sd*2.)).rgb; float x=pow(1.-v,1.3), th=sm(.45,.95,k.g*.65+k2.g*.45);
      al=x*(.14+1.1*th)*sm(1.,.5,t)*sm(0.,.10,t)*sm(0.,.02,v); hot=sm(.70,1.,k.g)*th*x*.9+sm(.12,.0,v)*.5; mixc=.35+th*.7; ker=keep(.55); }
    else if(kind<3.5){
      float y=abs(v*2.-1.); vec3 k=texture2D(n,vec2(u*.8-uT*2.4+sd,v*.6+sd)).rgb; float core=sm(.50,.0,y+u*.6), body=sm(1.,.30,y+(k.g-.5)*1.0*u+u*.10);
      al=(body*(.45+.65*k.g)*(1.-u*.7)+core*(1.-u))*sm(1.,.86,u); hot=core*(1.-u*.9)*1.1+pow(k.g*body,4.)*.4*(1.-u); mixc=(1.-u)*.75+core*.4; ker=keep(.85); }
    else if(kind<4.5){ // rays thrown out from the middle, their tips torn to points
      float soft=step(vA.w,0.), sp=vA.y, big=max(sm(1.6,4.5,vA.z),soft), na=max(2.,floor((sp*.64+.3)*(1.+big*.8))); if(sp<6.2) na=sp*(.64+.4*big);
      vec3 wv=texture2D(n,vec2(u*max(1.,floor(sp*.32+.2))+sd,v*.35-t*.15+sd)).rgb; float ua=u+(wv.r-.5)*(.020+.030*big)*(.3+v)*6.283/sp;
      vec3 k=texture2D(n,vec2(v*.20-t*.30+sd,ua*na+sd)).rgb, k2=texture2D(n,vec2(v*.10-t*.12+sd,ua*na*2.+sd*2.)).rgb, k3=texture2D(n,vec2(ua*na+sd,v*.9-t*.3)).rgb; float f=k.g*.55+k2.g*.45+(wv.r-.5)*.35*big;
      float side=sp>6.2?1.:sm(0.,.07,u+(f-.5)*.06)*sm(1.,.93,u); f=mix(f,wv.r*.55+k3.r*.45,soft*.85); float tip=mix(.46,.72,soft)+mix(.54,.28,soft)*sm(.28,.74,f), in1=sm(tip,tip-.34,v), rim=sm(tip-.44,tip-.10,v)*in1; float hol=sm(t*1.30-.50,t*1.30+.12,v+(f-.5)*.45);
      float ray=mix(sm(.34+t*.30,.74+t*.14,f),.55,max(sm(1.6,.7,vA.z)*.6,soft*.35)); float lit=sm(1.5,.6,vA.z); float fog=sm(.30,.80,wv.r*.6+k3.r*.5)*sm(1.,.72,v)*sm(.25,.75,v);
      al=side*(rim*(.18+.80*ray)+in1*(.10+.45*ray)*sm(0.,.4,v)+sm(1.,.0,v)*(.40+lit*.35)+k3.b*in1*.22+fog*big*.35)*hol*sm(1.,.30,t); hot=rim*ray*mix(sm(.62,.86,f),sm(tip-.16,tip-.05,v)*1.3,soft)*(1.05-t*1.2)+k3.b*in1*.30*(1.-t)+sm(.30,.0,t)*.7*sm(.9,.1,v); mixc=.10+v*.35+ray*.60; ker=keep(.72); }
    else if(kind<5.5){
      float y=abs(v*2.-1.); vec3 k=texture2D(n,vec2(u*1.2-uT*3.+sd,v*.5+sd)).rgb; float core=sm(.42,.02,y), body=sm(1.,.15,y+(k.g-.5)*.9);
      al=(body*(.40+.65*k.g)+core)*sm(1.,.45,t); hot=core*1.1+pow(k.g*body,3.)*.5; mixc=1.-y*.7; ker=keep(.8); }
    else {
      float y=abs(v*2.-1.); vec3 k=texture2D(n,vec2(u*1.4-t*1.6+sd,v*.5+sd)).rgb; float ln=sm(1.,.1,y+(k.g-.5)*.9); al=ln*(.45+.65*k.g)*sm(0.,.12,u)*sm(1.,.8,u)*sm(1.,.6,t)*sm(u*.7,u*.7+.12,t*2.); hot=sm(.35,.0,y)*.6*k.r; mixc=1.-y*.6; ker=keep(.7); }
    al=clamp(al,0.,1.15)*vN.w*ker; if(al<.006) discard; hot=clamp(hot*abs(vA.w),0.,1.);
    vec3 c=mix(vB.rgb*1.0,vC*1.25,clamp(mixc,0.,1.)); float pk=max(vC.r,max(vC.g,vC.b)); vec3 w=mix(vC/max(pk,.05),vec3(1.,.985,.95),.5)*1.5; c=mix(c,w,hot);
    float cov=mix(.80,.55,hot); gl_FragColor=vec4(c*min(al,1.),min(al,1.)*cov);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

const N = 20, SEG = 40, ROW = 3;
export class Shapes {
  constructor(max = 90, low = false) {
    this.max = max; this.n = 0; this.L = []; this.free = []; this.time = 0;
    const g = this.g = new THREE.InstancedBufferGeometry(), sg = low ? 28 : SEG, p = [], ix = [];
    for (let j = 0; j <= ROW; j++) for (let i = 0; i <= sg; i++) p.push(i / sg, j / ROW, 0);
    for (let j = 0; j < ROW; j++) for (let i = 0; i < sg; i++) { const k = j * (sg + 1) + i; ix.push(k, k + 1, k + sg + 1, k + 1, k + sg + 2, k + sg + 1); }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix);
    const b = this.b = new THREE.InstancedInterleavedBuffer(this.d = new Float32Array(max * N), N, 1); b.setUsage(THREE.DynamicDrawUsage);
    'abcde'.split('').forEach((k, i) => g.setAttribute(k, new THREE.InterleavedBufferAttribute(b, 4, i * 4)));
    const m = this.m = new THREE.ShaderMaterial({ uniforms: { n: { value: torn() }, uT: { value: 0 }, uKeep: KEEP }, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 18;
  }
  // write one shape for this frame only
  now(k, x, h, y, way, lean, size, width, c, al, c2, seed, t, span, ex, heat) {
    if (this.n >= this.max) return; const d = this.d; let i = this.n++ * N;
    d[i++] = x; d[i++] = h; d[i++] = y; d[i++] = k; d[i++] = way; d[i++] = lean; d[i++] = size; d[i++] = width; d[i++] = c[0]; d[i++] = c[1]; d[i++] = c[2]; d[i++] = al; d[i++] = c2[0]; d[i++] = c2[1]; d[i++] = c2[2]; d[i++] = seed; d[i++] = t; d[i++] = span; d[i++] = ex; d[i] = heat;
  }
  // one that lives by itself. o: x h y, way lean, r (size) w (width), c c2, a, life, span, ex, heat, wait, fol, vx vy
  put(k, o) { if (this.L.length >= this.max) this.free.push(this.L.shift()); const p = this.free.pop() || {}; p.k = k; p.x = o.x; p.h = o.h ?? 0.05; p.y = o.y; p.way = o.way || 0; p.lean = o.lean || 0; p.r = o.r ?? 1; p.w = o.w ?? 0.5; p.c = o.c; p.c2 = o.c2 || o.c; p.a = o.a ?? 1; p.t = -(o.wait || 0); p.life = o.life ?? 0.35; p.span = o.span ?? TAU; p.ex = o.ex ?? 0; p.heat = o.heat ?? 1; p.fol = o.fol || null; p.vx = o.vx || 0; p.vy = o.vy || 0; p.seed = R() * 7; this.L.push(p); return p; }
  clear() { this.L.length = 0; this.n = 0; }
  step(dt) {
    this.time += dt; this.m.uniforms.uT.value = this.time; let w = 0; const L = this.L;
    for (let i = 0; i < L.length; i++) {
      const p = L[i]; p.t += dt; if (p.t >= p.life) { p.fol = null; this.free.push(p); continue; } L[w++] = p; if (p.t < 0) continue; p.x += p.vx * dt; p.y += p.vy * dt;
      const f = p.fol; this.now(p.k, p.x + (f ? f.x : 0), p.h + (f && f.y || 0), p.y + (f ? f.z : 0), p.way, p.lean, p.r, p.w, p.c, p.a, p.c2, p.seed, Math.max(0.001, p.t / p.life), p.span, p.ex, p.heat);
    }
    L.length = w; this.g.instanceCount = this.n; this.mesh.visible = this.n > 0; if (this.n) { this.b.clearUpdateRanges(); this.b.addUpdateRange(0, this.n * N); this.b.needsUpdate = true; } this.n = 0;
  }
}
