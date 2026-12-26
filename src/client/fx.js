// Everything that flashes, flies apart, smokes, glows or marks the ground. Four things are drawn, one call each:
// sprites (from the painted sheet), ribbons (trails, ropes, lightning), marks (aim lines, danger circles) and real little models.
import * as THREE from 'three';
import { Shapes } from './shapes.js';

const V3 = THREE.Vector3, PI = Math.PI, TAU = PI * 2;
const R = Math.random;
const rr = (a, b) => a + R() * (b - a);
export const F = { glow: 0, core: 1, spark: 2, star: 3, ring: 4, wave: 5, smoke: 6, smoke2: 7, wisp: 8, flame: 9, flame2: 10, arc: 11, arc2: 12, claw: 13, leaf: 14, petal: 15, feather: 16, drop: 17, crown: 18, foam: 19, ink: 20, ink2: 21, chip: 22, dust: 23, crack: 24, crack2: 25, circle: 26, rune: 27, bolt: 28, bolt2: 29, bubble: 30, paper: 31, ember: 32, surf: 33, brush: 34, wind: 35, shaft: 36, scorch: 37, pool: 38, moss: 39, chev: 40, plus: 41, speed: 42, burst: 43, glint: 44, swirl: 45, net: 46, donut: 47 };
const col = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export const C = {
  gold: col('#ffc24a'), amber: col('#ff9a2e'), white: col('#fff4e0'), fire: col('#ff6a1e'), red: col('#ff3b2a'), blood: col('#b3121c'), blue: col('#5cb8ff'), sea: col('#39c6d8'), deep: col('#1673a8'), foam: col('#dff6ff'), ink: col('#0c0b14'), inkb: col('#2b2f55'), dark: col('#15141c'), smoke: col('#6d6a72'), dust: col('#b8a58a'), stone: col('#8d8272'), moss: col('#6f9a3a'), leaf: col('#86b84a'), root: col('#6b4a2c'), pink: col('#ff8fa8'), petal: col('#ffb3bd'), paper: col('#f4e6c8'), volt: col('#8fe4ff'), heal: col('#7dff9a'), silver: col('#dfe8f2'), steel: col('#b9c8da'), crow: col('#23202e'), brass: col('#d8a24a'), wood: col('#9a6a3c'),
};

// how much of a glow is light on top (1) and how much covers what is behind it (0): bright maps need cover, or everything burns to white
export const ADD = { value: 1 };
// The two fighters keep a clear place on the screen: big smoke and glow thin out where they stand (x, y, half width, half height, in clip space).
export const KEEP = { value: [new THREE.Vector4(9, 9, 1, 1), new THREE.Vector4(9, 9, 1, 1)] };
const CLEAR = 'uniform vec4 uKeep[2]; varying vec4 vN; float clear_(float k){ vec2 n=vN.xy/vN.z; float s=1.; for(int i=0;i<2;i++) s=min(s,mix(k,1.,smoothstep(.40,1.25,length((n-uKeep[i].xy)/uKeep[i].zw)))); return s; }';
const LOOKV = /* glsl */`
  attribute vec4 iP, iS, iC, iF; attribute vec3 iD; varying vec2 vU; varying vec4 vC, vF, vN; varying vec2 vQ;
  void main(){
    vec2 q=position.xy; vQ=q; vC=iC; vF=iF; float m=iS.w; vec3 w;
    vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
    float c=cos(iP.w), s=sin(iP.w); vec2 p=vec2(q.x*iS.x*c-q.y*iS.y*s, q.x*iS.x*s+q.y*iS.y*c);
    if(m<.5) w=iP.xyz+r*p.x+u*p.y;
    else if(m<1.5) w=iP.xyz+vec3(p.x,0.,-p.y);                    // lying down
    else if(m<2.5){ vec3 d=iD; float l=length(d); d/=max(l,1e-4); vec3 v=normalize(cameraPosition-iP.xyz); vec3 h=normalize(cross(v,d)); w=iP.xyz+d*q.x*iS.x+h*q.y*iS.y; } // along its way
    else { vec3 v=cameraPosition-iP.xyz; v.y=0.; v=normalize(v); vec3 h=vec3(v.z,0.,-v.x); w=iP.xyz+h*p.x+vec3(0.,p.y,0.); }       // standing up
    float f=iS.z; vec2 cell=vec2(mod(f,8.),floor(f/8.)); vec2 g=q*.5+.5; vU=(cell+vec2(g.x,1.-g.y)*.984+.008)/vec2(8.,6.);
    vec4 e=viewMatrix*vec4(w,1.); e.xyz*=1.-iF.w/max(1.,length(e.xyz)); gl_Position=projectionMatrix*e; vN=vec4(gl_Position.xy,gl_Position.w,smoothstep(.30,.80,max(iS.x,iS.y))); }`;
const LOOKF = /* glsl */`
  ${CLEAR} uniform sampler2D t; uniform float uAdd; varying vec2 vU; varying vec4 vC, vF;
  void main(){ vec3 k=texture2D(t,vU).rgb; float a=k.r*vC.a*mix(1.,clear_(.26),vN.w); if(vF.y>0.) a*=smoothstep(vF.y-.22,vF.y,k.b); if(a<.004) discard;
    float ad=vF.x*uAdd, hot=k.g*k.g*vF.z*(.55+.45*uAdd); vec3 q=vC.rgb*mix(.72,1.,uAdd);
    vec3 c=mix(q*(.55+.65*k.g*(1.-vF.x)+.45*vF.x),mix(q,vec3(1.,.97,.92)*max(1.,max(q.r,max(q.g,q.b))),.58),hot);
    gl_FragColor=vec4(c*a,a*(1.-ad));\n#include <tonemapping_fragment>\n
    #include <colorspace_fragment> }`;

class Sprites {
  constructor(tex, max) {
    this.max = max; this.n = 0;
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const b = this.b = new THREE.InstancedInterleavedBuffer(this.d = new Float32Array(max * 19), 19, 1); b.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('iP', new THREE.InterleavedBufferAttribute(b, 4, 0)); g.setAttribute('iS', new THREE.InterleavedBufferAttribute(b, 4, 4)); g.setAttribute('iC', new THREE.InterleavedBufferAttribute(b, 4, 8)); g.setAttribute('iF', new THREE.InterleavedBufferAttribute(b, 4, 12)); g.setAttribute('iD', new THREE.InterleavedBufferAttribute(b, 3, 16));
    const m = this.m = new THREE.ShaderMaterial({ uniforms: { t: { value: tex }, uAdd: ADD, uKeep: KEEP }, vertexShader: LOOKV, fragmentShader: LOOKF, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation, premultipliedAlpha: true, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20;
  }
  add(x, y, z, rot, w, h, f, mode, r, g, b, a, add, ero, heat, z0, dx = 0, dy = 0, dz = 0) {
    if (this.n >= this.max) return; const d = this.d; let i = this.n++ * 19;
    d[i++] = x; d[i++] = y; d[i++] = z; d[i++] = rot; d[i++] = w; d[i++] = h; d[i++] = f; d[i++] = mode; d[i++] = r; d[i++] = g; d[i++] = b; d[i++] = a; d[i++] = add; d[i++] = ero; d[i++] = heat; d[i++] = z0; d[i++] = dx; d[i++] = dy; d[i] = dz;
  }
  flush() { this.g.instanceCount = this.n; this.mesh.visible = this.n > 0; if (this.n) { this.b.clearUpdateRanges(); this.b.addUpdateRange(0, this.n * 19); this.b.needsUpdate = true; } this.n = 0; }
}

// Ribbons: each frame every live strip writes its own points; joined by collapsed triangles.
class Ribbons {
  constructor(tex, max = 3000) {
    this.max = max; this.n = 0; this.ni = 0; const g = this.g = new THREE.BufferGeometry();
    this.p = new Float32Array(max * 3); this.c = new Float32Array(max * 4); this.u = new Float32Array(max * 3); this.ix = new Uint16Array(max * 3);
    for (const [k, a, n] of [['position', this.p, 3], ['aC', this.c, 4], ['aU', this.u, 3]]) g.setAttribute(k, new THREE.BufferAttribute(a, n).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(new THREE.BufferAttribute(this.ix, 1).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.ShaderMaterial({
      uniforms: { t: { value: tex }, uAdd: ADD, uNoise: { value: null }, uT: { value: 0 }, uKeep: KEEP }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: 'attribute vec4 aC; attribute vec3 aU; varying vec4 vC, vN; varying vec3 vU; void main(){ vC=aC; vU=aU; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); vN=vec4(gl_Position.xy,gl_Position.w,1.); }',
      // kind 0: a blade's sweep (bright lip, torn tail) · 1: soft beam · 2: rope · 3: dark ink or smoke
      fragmentShader: `${CLEAR} uniform sampler2D uNoise; uniform float uT, uAdd; varying vec4 vC; varying vec3 vU; void main(){ float k=vU.z, v=vU.y, a=vC.a*clear_(.55), add=1.; vec3 c=vC.rgb;
        if(k<.5){ float n=texture2D(uNoise,vec2(vU.x*.8-uT*.6,v*.9)).b; float lip=smoothstep(.70,.96,v); a*=pow(v,1.6)*(.35+.85*n)*smoothstep(1.,.965,v); c=mix(c,vec3(1.,.97,.92)*1.25,lip*.75); a=min(1.,a*(1.+lip)); }
        else if(k<1.5){ float e=1.-abs(v*2.-1.); a*=e*e; c=mix(c,vec3(1.3),smoothstep(.6,1.,e)); }
        else if(k<2.5){ float e=abs(v*2.-1.); a*=smoothstep(1.,.8,e); c*=.55+.6*(1.-e)+.25*sin(vU.x*70.+v*5.); add=0.; }
        else { float n=texture2D(uNoise,vec2(vU.x*.7-uT*.2,v*.8)).b; float e=1.-abs(v*2.-1.); a*=smoothstep(.0,.5,e+n*.6-.35); add=0.; }
        if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-add*uAdd));\n#include <tonemapping_fragment>\n
        #include <colorspace_fragment> }`,
    });
    this.m = m; this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 19;
  }
  // pts: [ax,ay,az, bx,by,bz, r,g,b,a] a pair of edges at every step
  strip(pts, n, kind) {
    if (n < 2 || this.n + n * 2 > this.max || this.ni + n * 6 > this.ix.length) return; const { p, c, u, ix } = this; let k = this.n, q = this.ni;
    for (let i = 0; i < n; i++) {
      const o = i * 10;
      for (let j = 0; j < 2; j++) { p[k * 3] = pts[o + j * 3]; p[k * 3 + 1] = pts[o + j * 3 + 1]; p[k * 3 + 2] = pts[o + j * 3 + 2]; c[k * 4] = pts[o + 6]; c[k * 4 + 1] = pts[o + 7]; c[k * 4 + 2] = pts[o + 8]; c[k * 4 + 3] = pts[o + 9]; u[k * 3] = i / (n - 1); u[k * 3 + 1] = j; u[k * 3 + 2] = kind; k++; }
      if (i) { ix[q++] = k - 4; ix[q++] = k - 3; ix[q++] = k - 2; ix[q++] = k - 3; ix[q++] = k - 1; ix[q++] = k - 2; }
    }
    this.n = k; this.ni = q;
  }
  flush() {
    const g = this.g; g.setDrawRange(0, this.ni); this.mesh.visible = this.ni > 0;
    if (this.ni) for (const [a, w] of [[g.attributes.position, 3], [g.attributes.aC, 4], [g.attributes.aU, 3]]) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * w); a.needsUpdate = true; }
    if (this.ni) { g.index.clearUpdateRanges(); g.index.addUpdateRange(0, this.ni); g.index.needsUpdate = true; }
    this.n = 0; this.ni = 0;
  }
}

// Marks on the ground, cut from distance formulas so they stay sharp.
export const MK = { disc: 0, ring: 1, line: 2, cone: 3, range: 4, foot: 5, bar: 6, water: 7, storm: 8 };
class Marks {
  constructor(max = 48) {
    this.max = max; this.n = 0; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 1, 1, 0, 1, 1, 0, -1, -1, 0, -1]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const b = this.b = new THREE.InstancedInterleavedBuffer(this.d = new Float32Array(max * 16), 16, 1); b.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('a', new THREE.InterleavedBufferAttribute(b, 4, 0)); g.setAttribute('b', new THREE.InterleavedBufferAttribute(b, 4, 4)); g.setAttribute('c', new THREE.InterleavedBufferAttribute(b, 4, 8)); g.setAttribute('d', new THREE.InterleavedBufferAttribute(b, 4, 12));
    const m = this.m = new THREE.ShaderMaterial({
      uniforms: { uT: { value: 0 }, uAdd: ADD, uNoise: { value: null } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: `attribute vec4 a,b,c,d; varying vec2 q; varying vec4 B,K; varying float kind, fill; void main(){ kind=b.w; K=c; B=b; fill=d.x; vec2 h=b.xy; vec2 p=position.xz*h; q=position.xz*h; float s=sin(a.w),k=cos(a.w); vec3 w=vec3(a.x+p.x*k-p.y*s,a.y,a.z+p.x*s+p.y*k); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: `uniform float uT, uAdd; uniform sampler2D uNoise; varying vec2 q; varying vec4 B,K; varying float kind, fill;
        float sm(float a,float b,float x){ return smoothstep(a,b,x); }
        void main(){ float a=0., w=max(fwidth(q.x),.012), g=0.; vec2 h=B.xy; float n=texture2D(uNoise,q*.11+uT*.03).b;
          if(kind<1.5){ float r=length(q)/h.x, e=w/h.x; float rim=sm(1.,1.-e*1.5,r)*sm(1.-.03-e*2.,1.-.018,r); float in1=sm(1.,1.-e*1.5,r);
            float t=atan(q.y,q.x); float dash=step(.12,fract(t/6.28318*24.+uT*.12)); float rim2=sm(.90,.89,r)*sm(.878,.888,r)*dash;
            float f=fill>=0.?sm(fill,fill-.03,r):1.; a=rim*.95+rim2*.5+in1*(.015+.16*pow(r,6.))*(.5+1.*n)+in1*f*step(0.,fill)*(.02+.10*r*r)*(.55+.9*n)+(fill>=0.?sm(fill+.012,fill,r)*sm(fill-.03,fill-.005,r)*in1*.8:0.); g=rim+rim2;
            if(kind>.5){ a=rim+in1*r*r*r*r*.18; } }
          else if(kind<2.5){ float x=q.x/h.x*.5+.5; float y=abs(q.y)/h.y; float e=w/h.y; float tip=1.-sm(.93,1.,x+y*.05); float side=sm(1.,1.-e*1.6,y)*sm(.86-e*2.,.93,y);
            float chev=fract((q.x-abs(q.y)*.55)*.42-uT*.9); chev=sm(.0,.12,chev)*sm(.42,.30,chev); a=(sm(1.,1.-e*1.5,y)*(.13+.10*y+chev*.16)+side*.85)*sm(0.,.10,x)*tip; float head=sm(1.,.97,x)*sm(.955,.97,x)*sm(1.,.95,y); a=max(a,head*.9*tip); g=side+head+chev*.3; }
          else if(kind<3.5){ float r=length(q)/h.x; float t=abs(atan(q.y,q.x)); float an=B.z; float e=w/h.x; float in1=sm(1.,1.-e*1.5,r)*sm(an,an-e*1.5/max(r,.05),t); float rim=in1*max(sm(.955-e,.97,r),sm(an-.05/max(r,.1),an-.03/max(r,.1),t)); a=in1*(.12+.18*r*r)+rim*.8*sm(.03,.12,r); g=rim; }
          else if(kind<4.5){ float r=length(q)/h.x; float e=w/h.x; float rim=sm(1.,1.-e*1.5,r)*sm(1.-e*2.5-.004,1.-e*1.5,r); a=rim*.75+sm(1.,.9,r)*sm(.82,1.,r)*.10; g=rim; }
          else if(kind<5.5){ float r=length(q)/h.x; float t=atan(q.y,q.x); float rim=sm(1.,.965,r)*sm(.885,.915,r), soft=sm(1.,.88,r)*sm(.45,.93,r); a=rim*.9+soft*.20; g=rim*.6; }
          else if(kind>7.5){ // a snowstorm seen from above: blue ice under it, snow torn round and round, a ragged wall at the edge
            float r=length(q)/h.x, t=atan(q.y,q.x)/6.28318, T=uT*B.z; float s1=textureLod(uNoise,vec2(t+r*.42-T*.42,r*1.15+.1),0.).b, s2=textureLod(uNoise,vec2(t*2.+r*.9-T*.62+.3,r*2.3-.2),0.).b, s3=textureLod(uNoise,q*.16+vec2(.2,T*.02),0.).b;
            float ed=r+(s1-.5)*.16; float body=sm(1.,.93,ed); if(body<.004) discard;
            float st=sm(.50,.72,s1*.62+s2*.42)*sm(.06,.3,r), fine=sm(.60,.74,s2)*sm(.1,.4,r), wall=sm(.74,.95,ed)*(.35+.65*sm(.36,.62,s2)), eye=sm(.26,.05,r);
            vec3 ice=mix(vec3(.045,.15,.31),vec3(.15,.34,.53),s3*.8+r*.3); vec3 c=mix(ice,vec3(.74,.86,.95),clamp(st*.72+fine*.35+wall*.8,0.,1.)); a=body*clamp((1.-fill)*(.40+.18*r)+st*.42+fine*.22+wall*.42-eye*.15,0.,.94)*K.a;
            gl_FragColor=vec4(c*K.rgb*a,a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            return; }
          else if(kind>6.5){ // standing water: a deep body, light netting on the floor of it, a torn lip of foam
            float r=length(q)/h.x, t=atan(q.y,q.x), T=uT; vec2 sw=vec2(cos(T*.35),sin(T*.35)); vec2 p=q*.23; float n1=texture2D(uNoise,p*1.3+vec2(T*.05,-T*.03)).b, n2=texture2D(uNoise,vec2(p.x*sw.x-p.y*sw.y,p.x*sw.y+p.y*sw.x)*1.2-vec2(T*.04,T*.045)+.37).b;
            float ed=r+(n1-.5)*.13; float body=sm(1.,.955,ed); if(body<.004) discard;
            float net=1.-abs(n1-n2)*7.5; net=sm(.25,1.,net); float net2=sm(.80,1.,1.-abs(n1+n2-1.)*6.);
            float lip=sm(.84,.965,ed)*body*(.55+.45*sm(.35,.6,n2)); float in2=sm(.70,.80,ed)*sm(.88,.80,ed)*sm(.5,.62,n1);
            float deep=sm(.95,.15,r); vec3 c=mix(K.rgb*.62,K.rgb*.20,deep); c+=K.rgb*(net*.55+net2*.25)*(.45+.55*r); c=mix(c,vec3(.80,.95,.97),clamp(lip*.92+in2*.45,0.,1.)); c+=vec3(.9,1.,1.)*pow(net*net2,3.)*.7;
            a=body*mix(.70,.90,max(deep*.8,lip))*K.a; gl_FragColor=vec4(c*a,a);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
            return; }
          else { float x=q.x/h.x, y=abs(q.y)/h.y; a=sm(1.,.8,y)*sm(1.,.98,abs(x))*(.2+.5*y); g=a; }
          a*=K.a; if(a<.004) discard; vec3 c=mix(K.rgb*mix(.62,1.,uAdd),vec3(1.,.98,.94),g*.30); gl_FragColor=vec4(c*a,a*(1.-.5*uAdd));\n#include <tonemapping_fragment>\n
          #include <colorspace_fragment> }`,
    });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 12;
  }
  add(kind, x, z, rot, hx, hy, c, al = 1, fill = -1, ang = 0, y = 0.045) { if (this.n >= this.max) return; const d = this.d; let i = this.n++ * 16; d[i++] = x; d[i++] = y; d[i++] = z; d[i++] = rot; d[i++] = hx; d[i++] = hy; d[i++] = ang; d[i++] = kind; d[i++] = c[0]; d[i++] = c[1]; d[i++] = c[2]; d[i++] = al; d[i] = fill; }
  flush() { this.g.instanceCount = this.n; this.mesh.visible = this.n > 0; if (this.n) { this.b.clearUpdateRanges(); this.b.addUpdateRange(0, this.n * 16); this.b.needsUpdate = true; } this.n = 0; }
}

const _a = new V3(), _b = new V3(), _c = new V3();
export class Fx {
  constructor(A, U, q) {
    this.q = q; this.U = U; this.time = 0;
    this.sp = new Sprites(A.fx, q.parts); this.rb = new Ribbons(A.fx); this.mk = new Marks(); this.sh = new Shapes(q.dens < 0.6 ? 60 : 110, !!q.low);
    this.rb.m.uniforms.uNoise.value = this.mk.m.uniforms.uNoise.value = U.uNoise.value;
    this.group = new THREE.Group(); this.group.add(this.mk.mesh, this.sh.mesh, this.rb.mesh, this.sp.mesh);
    this.P = []; this.free = []; this.trails = []; this.lights = []; this.ropes = []; this.soon = []; this.shake = 0; this.shx = 0; this.shz = 0;
    this.dens = q.dens ?? 1;
  }
  clear() { this.sh.clear(); this.P.length = 0; this.trails.length = 0; this.lights.length = 0; this.ropes.length = 0; this.soon.length = 0; this.shake = 0; }
  // One sprite. s: [start, end] size, c colour, a opacity, life seconds; the rest as needed.
  put(o) {
    if (this.P.length > this.q.parts * 1.2) return null;
    const p = this.free.pop() || {};
    p.t = -(o.wait || 0); p.life = o.life || 0.4; p.f = o.f || 0; p.m = o.m || 0; p.x = o.x; p.y = o.y ?? 0.8; p.z = o.z;
    p.vx = o.vx || 0; p.vy = o.vy || 0; p.vz = o.vz || 0; p.g = o.g || 0; p.dr = o.dr || 0;
    p.s0 = o.s ? o.s[0] : 0.3; p.s1 = o.s ? o.s[1] : 0.3; p.se = o.se ?? 1; p.w = o.w || 1; p.h = o.h || 1; p.r = o.r ?? 0; p.vr = o.vr || 0;
    const c = o.c || C.white, k = o.k ?? 1; p.cr = c[0] * k; p.cg = c[1] * k; p.cb = c[2] * k; const e = o.c2; p.c2 = e ? 1 : 0; if (e) { p.er = e[0] * k; p.eg = e[1] * k; p.eb = e[2] * k; }
    p.a = o.a ?? 1; p.add = o.add ?? 1; p.heat = o.heat ?? 0.8; p.in = o.in ?? 0.08; p.out = o.out ?? 0.4; p.ero = o.ero || 0; p.z0 = o.z0 ?? 0.15; p.fl = o.fl ?? 0; p.fol = o.fol || null; p.fy = o.fy || 0;
    this.P.push(p); return p;
  }
  many(n, fn) { n = Math.max(1, Math.round(n * this.dens)); for (let i = 0; i < n; i++) this.put(fn(i / n, i)); }
  after(t, fn) { this.soon.push([t, fn]); }
  light(x, y, z, c, k, r, life = 0.3, fol = null) { this.lights.push({ x, y, z, c, k: k > 5 ? 5 + (k - 5) * 0.4 : k, r, t: 0, life, fol }); }
  kick(k, x = 0, z = 0) { this.shake = Math.min(1.2, Math.max(this.shake, k)); this.shx = x; this.shz = z; }
  rope(o) { this.ropes.push(o); return o; }
  // A blade's path: src() fills two points; it lives while on, then runs out.
  trail(src, c, o = {}) { const t = { src, c, n: 0, max: o.max || 14, pts: [], on: true, a: o.a ?? 0.9, life: o.life || 0.16, kind: o.kind || 0, w: o.w || 0 }; this.trails.push(t); return t; }

  step(dt, cam) {
    this.time += dt; const P = this.P, sp = this.sp; let w = 0;
    for (let i = this.soon.length - 1; i >= 0; i--) { const s = this.soon[i]; if ((s[0] -= dt) <= 0) { this.soon.splice(i, 1); s[1](); } }
    for (let i = 0; i < P.length; i++) {
      const p = P[i]; p.t += dt;
      if (p.t >= p.life) { this.free.push(p); p.fol = null; continue; }
      P[w++] = p; if (p.t < 0) continue;
      const d = p.dr ? Math.exp(-p.dr * dt) : 1; p.vx *= d; p.vz *= d; p.vy = p.vy * d - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.vr * dt;
      if (p.y < 0.04 && p.vy < 0 && p.g > 0) { p.y = 0.04; p.vy *= -0.32; p.vx *= 0.6; p.vz *= 0.6; p.vr *= 0.5; }
      const t = p.t / p.life, e = p.se === 1 ? 1 - (1 - t) * (1 - t) : p.se === 2 ? 1 - (1 - t) ** 4 : t, s = p.s0 + (p.s1 - p.s0) * e;
      let a = p.a * (t < p.in ? t / p.in : 1) * (t > 1 - p.out ? (1 - t) / p.out : 1); if (p.fl) a *= 0.75 + 0.25 * Math.sin(p.t * 40 + i);
      // big soft light would lie over the fighters like a sheet: the larger it is, the thinner it gets; painted wheels on the ground stay faint
      const wide = s * Math.max(p.w, p.h); if (p.add > 0.5 && wide > 0.8) a /= 1 + (wide - 0.8) * (p.m === 1 ? 0.28 : 0.55); if (p.m === 1 && (p.f === F.circle || p.f === F.rune)) a *= 0.5;
      let r = p.cr, g = p.cg, b = p.cb; if (p.c2) { r += (p.er - r) * t; g += (p.eg - g) * t; b += (p.eb - b) * t; }
      let x = p.x, y = p.y, z = p.z; if (p.fol) { x += p.fol.x; z += p.fol.z; y += p.fol.y || 0; }
      sp.add(x, y, z, p.r, s * p.w, s * p.h, p.f, p.m, r, g, b, a, p.add, p.ero ? p.ero * t * 1.25 + 0.001 : 0, p.heat, p.z0, p.vx, p.vy, p.vz);
    }
    P.length = w;
    this.doTrails(dt, cam); this.doRopes(dt, cam); this.doLights(dt);
    this.shake = Math.max(0, this.shake - dt * 3.2 * (0.35 + this.shake));
    this.rb.m.uniforms.uT.value = this.mk.m.uniforms.uT.value = this.time;
    this.sp.flush(); this.rb.flush(); this.mk.flush(); this.sh.step(dt);
  }
  doTrails(dt) {
    const buf = this._t || (this._t = new Float32Array(10 * 48));
    this.trails = this.trails.filter((t) => {
      for (const p of t.pts) p[6] += dt;
      if (t.on) { const p = [0, 0, 0, 0, 0, 0, 0]; if (t.src(p)) t.pts.push(p); }
      while (t.pts.length && (t.pts[0][6] > t.life || t.pts.length > t.max)) t.pts.shift();
      const n = t.pts.length; if (n < 2) return t.on || n > 0;
      // the points are joined by curves so a quick swing is round, not a fan of flat pieces
      const m = Math.min(46, (n - 1) * 3 + 1);
      for (let i = 0; i < m; i++) {
        const f = (i / (m - 1)) * (n - 1), k = Math.min(n - 2, f | 0), u = f - k, p0 = t.pts[Math.max(0, k - 1)], p1 = t.pts[k], p2 = t.pts[k + 1], p3 = t.pts[Math.min(n - 1, k + 2)], u2 = u * u, u3 = u2 * u, o = i * 10;
        for (let j = 0; j < 6; j++) buf[o + j] = 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * u3);
        const age = (p1[6] + (p2[6] - p1[6]) * u) / t.life, a = Math.max(0, 1 - age) * Math.min(1, f / 1.2);
        buf[o + 6] = t.c[0]; buf[o + 7] = t.c[1]; buf[o + 8] = t.c[2]; buf[o + 9] = a * t.a;
      }
      this.rb.strip(buf, m, t.kind); return true;
    });
  }
  // ropes, beams and lightning: always turned to the eye
  doRopes(dt, cam) {
    const buf = this._r || (this._r = new Float32Array(10 * 40)); const e = cam.position;
    this.ropes = this.ropes.filter((r) => {
      r.t = (r.t || 0) + dt; if (r.life && r.t > r.life) return false; if (r.on === false) return false; if (r.get && !r.get(r)) return false;
      const n = r.n || 16, al = (r.a ?? 1) * (r.life ? 1 - (r.t / r.life) ** 2 : 1); _a.set(r.x, r.y, r.z); _b.set(r.x2, r.y2, r.z2); const len = _a.distanceTo(_b), dx = (_b.x - _a.x) / (len || 1), dz = (_b.z - _a.z) / (len || 1);
      if (r.jag) { const step = r.t * 24 | 0; if (step !== r.st) { r.st = step; r.o = Array.from({ length: n }, (_, i) => { const q = Math.sin((i / (n - 1)) * PI); return [(R() - 0.5) * r.jag * q, (R() - 0.5) * r.jag * q]; }); } }
      let px = 0, py = 0, pz = 0;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1), s = Math.sin(u * PI), o = i * 10; let x = _a.x + (_b.x - _a.x) * u, y = _a.y + (_b.y - _a.y) * u - s * (r.sag || 0), z = _a.z + (_b.z - _a.z) * u;
        if (r.jag) { x += -dz * r.o[i][0]; z += dx * r.o[i][0]; y += r.o[i][1]; }
        const q = i ? [x - px, y - py, z - pz] : [_b.x - _a.x, _b.y - _a.y - 0.01, _b.z - _a.z]; px = x; py = y; pz = z;
        _c.set(q[0], q[1], q[2]).cross(new V3(e.x - x, e.y - y, e.z - z)).normalize().multiplyScalar((r.w || 0.03) * (r.taper ? 0.25 + 0.75 * s : 1));
        buf[o] = x - _c.x; buf[o + 1] = y - _c.y; buf[o + 2] = z - _c.z; buf[o + 3] = x + _c.x; buf[o + 4] = y + _c.y; buf[o + 5] = z + _c.z; buf[o + 6] = r.c[0]; buf[o + 7] = r.c[1]; buf[o + 8] = r.c[2]; buf[o + 9] = al;
      }
      this.rb.strip(buf, n, r.kind ?? 2); return true;
    });
  }
  doLights(dt) {
    const L = this.lights, U = this.U; let w = 0;
    for (const l of L) { l.t += dt; if (l.t < l.life && l.life > 0) L[w++] = l; } L.length = w;
    const now = L.map((l) => [l.k * (1 - l.t / l.life) ** 1.4, l]).sort((a, b) => b[0] * b[1].r - a[0] * a[1].r);
    for (let i = 0; i < U.uLP.value.length; i++) { const e = now[i], p = U.uLP.value[i], c = U.uLC.value[i]; if (!e) { p.set(0, -50, 0, 1); c.set(0, 0, 0); continue; } const l = e[1]; p.set(l.x + (l.fol ? l.fol.x : 0), l.y, l.z + (l.fol ? l.fol.z : 0), l.r); c.set(l.c[0], l.c[1], l.c[2]).multiplyScalar(e[0] * (0.3 + 0.7 * ADD.value) * 0.72); }
  }
}
export { R as rnd, rr };
