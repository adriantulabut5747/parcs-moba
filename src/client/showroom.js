// The room behind the menus: one hero, lit like a figure in a glass case, before a view of the land they fight in.
import * as THREE from 'three';
import { parse, geometry, figureMaterial, figure } from './figure.js';
import { Body, HERO_MOVES, CLIPS } from './rig.js';
import { Person } from './person.js';
import { WHO, figOf } from './who.js';
import { HERO } from '../sim/registry.js';

const V3 = THREE.Vector3, PI = Math.PI;
const LIT = { // per place: key light, its strength, sky, floor, rim
  crownfall: { key: '#ffdcae', k: 2.7, at: [2.6, 5, 4.2], rim: '#ffd9a0', rk: 2.6, rat: [-3.2, 3.4, -3.6], sky: [0.46, 0.50, 0.66], low: [0.30, 0.22, 0.09], env: 0.8 },
  lanterndeep: { key: '#d6ecff', k: 2.3, at: [2.6, 4.6, 3.8], rim: '#6fe6ff', rk: 3.4, rat: [-3.2, 3.6, -3.4], sky: [0.20, 0.38, 0.48], low: [0.06, 0.18, 0.18], env: 0.75 },
  rootwild: { key: '#fff0c4', k: 2.4, at: [2.4, 5.4, 3.6], rim: '#c8ffb0', rk: 2.2, rat: [-3.2, 4.2, -3.4], sky: [0.42, 0.56, 0.46], low: [0.16, 0.18, 0.09], env: 0.75 },
};
export class Showroom {
  constructor(R, A, q) {
    this.R = R; this.A = A; this.q = q; this.S = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(24, 2, 0.1, 40); this.kit = new Map(); this.f = null; this.face = 0.42; this.rot = 0.42; this.to = 0.42; this.x = 0; this.tx = 0; this.t = 0; this.dolly = 1; this.k = 0; this.dim = 0; this.tdim = 0;
    // the picture at the back, filling the screen whatever its shape
    this.bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { t: { value: null }, a: { value: new THREE.Vector4(1, 1, 0, 0) }, d: { value: 0 }, f: { value: 0 }, uL: { value: 0.75 }, bl: { value: 0 }, lin: { value: 0 } },
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,.9999,1.); }',
      fragmentShader: `uniform sampler2D t; uniform vec4 a; uniform float d,f,uL,bl,lin; varying vec2 v; void main(){ vec2 u=(v-.5)*a.xy+.5+a.zw; u.y=1.-u.y; vec3 c=textureLod(t,u,bl).rgb; if(bl>.5){ c=vec3(0.); for(int i=0;i<16;i++){ float q=float(i)+.5, r=sqrt(q/16.)*.0048*bl, w=q*2.399963; c+=textureLod(t,u+vec2(cos(w),sin(w)*1.78)*r,max(0.,bl-1.2)).rgb; } c/=16.; }
        float l=smoothstep(.62,.0,v.x)*uL; c*=1.-l*.82; c*=1.-.55*smoothstep(.45,.0,v.y); vec2 q=v-.5; c*=1.-dot(q,q)*.75; c*=1.-d; c*=f; gl_FragColor=lin>.5?vec4(pow(c,vec3(2.2)),0.):vec4(c,1.); }` })); this.bg.frustumCulled = false; this.bg.renderOrder = -10; this.S.add(this.bg);
    this.key = new THREE.DirectionalLight('#fff', 2.6); this.key.castShadow = true; this.key.shadow.mapSize.set(q.high ? 2048 : 1024, q.high ? 2048 : 1024); this.key.shadow.bias = -0.0008; this.key.shadow.normalBias = 0.015; this.key.shadow.radius = 3; Object.assign(this.key.shadow.camera, { left: -1.8, right: 1.8, top: 2.6, bottom: -1.2, near: 0.5, far: 14 });
    this.rim = new THREE.DirectionalLight('#fff', 2); this.S.add(this.key, this.key.target, this.rim, this.rim.target); this.key.target.position.set(0, 0.8, 0); this.rim.target.position.set(0, 1, 0);
    // a low round stand with a gold lip
    const st = this.stand = new THREE.Group(), prof = [[0, 0], [0.92, 0], [0.95, -0.012], [0.965, -0.03], [0.965, -0.06], [0.93, -0.075], [0.93, -0.12], [1.05, -0.135], [1.08, -0.16], [1.08, -0.24], [1.2, -0.26], [1.2, -0.6]].map((p) => new THREE.Vector2(...p)); const lathe = (a, b) => new THREE.LatheGeometry(prof.slice(a, b), 96);
    this.stone = new THREE.MeshStandardMaterial({ color: '#2c272c', roughness: 0.42, metalness: 0.0 }); this.goldM = new THREE.MeshStandardMaterial({ color: '#e0a74a', roughness: 0.24, metalness: 1 }); for (const [a, b, m] of [[0, 2, this.stone], [1, 6, this.goldM], [5, 7, this.stone], [6, 9, this.stone], [8, 10, this.stone], [9, 12, this.stone]]) { const o = new THREE.Mesh(lathe(a, b), m); m.side = THREE.DoubleSide; o.receiveShadow = true; st.add(o); }
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.70, 0.725, 96).rotateX(-PI / 2), this.goldM); ring.position.y = 0.002; ring.receiveShadow = true; st.add(ring); this.S.add(st);
    // the dark under each foot, which goes as the foot leaves the ground
    const sg = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), dark = () => { const o = new THREE.Mesh(sg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, uniforms: { a: { value: 0 } }, vertexShader: 'varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform float a; varying vec2 v; void main(){ float r=max(0.,1.-dot(v,v)); gl_FragColor=vec4(0.,0.,0.,a*r*r); }' })); o.visible = false; o.renderOrder = 2; this.S.add(o); return o; }; this.under = { L: dark(), R: dark(), M: dark() };
    // dust in the light
    const n = 70, p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * 6; p[i * 3 + 1] = Math.random() * 3; p[i * 3 + 2] = (Math.random() - 0.5) * 4; s[i] = Math.random(); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('s', new THREE.BufferAttribute(s, 1));
    this.dust = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, toneMapped: false, uniforms: { t: { value: 0 }, h: { value: 600 }, c: { value: new THREE.Color('#ffdca0') } }, vertexShader: 'attribute float s; uniform float t,h; varying float a; void main(){ vec3 p=position; p.y=mod(p.y+t*(.05+s*.06),3.); p.x+=sin(t*.3+s*40.)*.25; a=(.25+.75*sin(t*.7+s*70.)*.5+.5)*smoothstep(0.,.4,p.y)*smoothstep(3.,2.2,p.y); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=(.012+.02*s)*h/-q.z*2.; }', fragmentShader: 'uniform vec3 c; varying float a; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=1.-dot(q,q); if(r<0.) discard; gl_FragColor=vec4(c*r*r*a*.35,1.); }' })); this.dust.frustumCulled = false; this.S.add(this.dust);
  }
  // a person is lit like a portrait: a soft warm key from the front, open shade, and a cool edge on both sides
  light() {
    const L = LIT[this.pl]; if (!L) return; const h = !!this.body?.M?.grip, w = new THREE.Color('#fff'); this.key.color.set(L.key).lerp(w, h ? 0.45 : 0); this.key.intensity = h ? 2.6 : L.k; this.key.position.set(...(h ? [2.5, 3.3, 4.4] : L.at)); this.rim.color.set(L.rim).lerp(w.set('#d6e8ff'), h ? 0.7 : 0); this.rim.intensity = h ? 4.0 : L.rk; this.rim.position.set(...(h ? [-3.2, 3.2, -2.6] : L.rat));
    if (h && !this.rim2) { this.rim2 = new THREE.DirectionalLight('#e6eeff', 0); this.rim2.position.set(3.4, 2.6, -2.8); this.rim2.target.position.set(0, 1, 0); this.S.add(this.rim2, this.rim2.target); } if (this.rim2) this.rim2.intensity = h ? 3.0 : 0; this.S.environmentIntensity = h ? 1.02 : L.env;
  }
  async place(key) {
    if (this.pl === key) return; this.pl = key; const L = LIT[key], t = await this.A.tex('ui/bg_' + key + '.webp', false, 'clamp'); if (this.pl !== key) return; this.bg.material.uniforms.t.value = t; this.bgA = t.image?.width ? t.image.width / t.image.height : 16 / 9; this.light(); this.frameBg();
    const e = new THREE.Scene(), m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new V3(...L.sky) }, b: { value: new V3(...L.low) }, k: { value: new THREE.Color(L.key) }, r: { value: new THREE.Color(L.rim) }, kd: { value: new V3(...L.at).normalize() }, rd: { value: new V3(...L.rat).normalize() } }, vertexShader: 'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b,k,r,kd,rd; varying vec3 p; void main(){ vec3 d=normalize(p); vec3 c=mix(b,a,smoothstep(-.25,.6,d.y)); c+=k*5.*pow(max(0.,dot(d,kd)),40.)+r*6.*pow(max(0.,dot(d,rd)),50.); c+=vec3(.9)*smoothstep(.06,.0,abs(d.x-.75))*smoothstep(.1,.3,d.y)*smoothstep(.9,.6,d.y); gl_FragColor=vec4(c,1.); }' }); e.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 20), m)); const pm = new THREE.PMREMGenerator(this.R), tm = this.R.toneMapping; this.R.toneMapping = THREE.NoToneMapping; this.S.environment?.dispose?.(); this.S.environment = pm.fromScene(e, 0.02).texture; this.light(); this.R.toneMapping = tm; pm.dispose(); m.dispose();
  }
  async fig(k) {
    let o = this.kit.get(k); if (o) return o; const n = figOf(k), s = this.q.tex && WHO.has(k) ? '' : this.q.tex, lo = ''; const [b, c, nn, r] = await Promise.all([this.A.bin(n + lo + '.bin'), this.A.tex(n + '_c' + s + '.webp', true), this.A.tex(n + '_n' + s + '.webp'), this.A.tex(n + '_r' + s + '.webp')]); if ((o = this.kit.get(k))) return o; const d = parse(b); o = { d, t: { c, n: nn, r }, g: geometry(d) }; this.kit.set(k, o); return o;
  }
  // who stands there, and in whose colours
  async show(h, o = {}) {
    this.want = h; const k = await this.fig(HERO[h].key); if (this.want !== h || this.h === h) return; const m = figureMaterial(k.t, { team: o.team || '#2f7dff', rim: 0.25, fine: 1, human: k.d.meta.rig === 'human' ? 1 : 0, toon: k.d.meta.toon }), f = figure(k.d, m, k.g); if (this.f) this.S.remove(this.f.mesh); this.f = f; this.h = h; this.body = k.d.meta.rig === 'human' ? new Person(f, HERO[h].key) : new Body(f, HERO_MOVES[h]); this.S.add(f.mesh); const wide = k.d.meta.rig === 'human' ? 1.3 : 1, face = wide > 1 ? -0.26 : 0.42;   /* a man crouched over his blade reads best with the blade side a little towards us */ if (face !== this.face) { this.face = this.rot = this.to = face; } this.stand.scale.set(wide, 1, wide); this.stone.color.set(wide > 1 ? '#17161a' : '#2c272c'); this.light(); this.k = 0; this.idle = 1.5; this.R.compile(this.S, this.cam); this.hello = 1;
  }
  // where his feet and hips are over the stand, and how high
  feet(m) {
    const P = this.body.P, on = !!this.body.M?.grip && !this.bare, c = Math.cos(m.rotation.y), s = Math.sin(m.rotation.y); for (const k in this.under) { const o = this.under[k]; o.visible = on; if (!on) continue; const p = P[k === 'M' ? 'hips' : 'foot' + k], t = k === 'M' ? p : P['toe' + k] || p, x = (p.x + t.x) / 2, z = (p.z + t.z) / 2, h = k === 'M' ? Math.max(0, p.y - 0.95) : Math.max(0, Math.min(p.y - 0.085, t.y - 0.02)); o.position.set(x * c + z * s, 0.004 + (k === 'M' ? 0 : 0.001), -x * s + z * c); const w = (k === 'M' ? 1.5 : 0.30) * (1 + h * 1.5), l = k === 'M' ? 1.5 : 0.46 * (1 + h * 1.5); o.scale.set(w, 1, l); o.rotation.y = k === 'M' ? 0 : Math.atan2(t.x - p.x, t.z - p.z) + m.rotation.y; o.material.uniforms.a.value = (k === 'M' ? 0.42 : 0.85) * Math.max(0, 1 - h * (k === 'M' ? 1.2 : 4)); }
  }
  act(i) { if (!this.body) return; const M = this.body.M; if (i === 'win') this.body.play(CLIPS.WIN, { solid: true }); else if (i < 0) this.body.play(M.atk[(this.an = ((this.an || 0) + 1) % M.atk.length)]); else if (M.sk[i]) this.body.play(Array.isArray(M.sk[i]) ? M.sk[i][0] : M.sk[i]); this.idle = 0; }
  // where in the picture the hero stands: -1 left, 1 right; near: bigger
  pose(x, near = 1, y = 0) { this.tx = x; this.near = near; this.ty = y; }
  size(w, h) { this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.dust.material.uniforms.h.value = this.R.domElement.height || h; this.frameBg(); }
  frameBg() { const a = this.cam.aspect, b = this.bgA || 16 / 9, v = this.bg.material.uniforms.a.value; if (a > b) v.set(1, b / a, 0, 0); else v.set(a / b, 1, 0, 0); v.x *= 0.97; v.y *= 0.97; }
  frame(dt) {
    this.t += dt; this.dust.material.uniforms.t.value = this.t; const k = 1 - Math.exp(-dt * 7); this.x += (this.tx - this.x) * k; this.dolly += ((this.near || 1) - this.dolly) * k; this.y0 = (this.y0 || 0) + ((this.ty || 0) - (this.y0 || 0)) * k; this.dim += (this.tdim - this.dim) * k; if (!this.hold) this.to += (this.face - this.to) * (1 - Math.exp(-dt * 0.35)) * 0.6; this.rot += (this.to - this.rot) * (1 - Math.exp(-dt * 12));
    const U = this.bg.material.uniforms; U.f.value = Math.min(1, U.f.value + (U.t.value ? dt * 2.2 : 0)); U.d.value = this.dim; U.bl.value = this.blur || 0; U.a.value.z = Math.sin(this.t * 0.13) * 0.006 - this.x * 0.01; U.uL.value = this.shade ?? 0.75;
    const D = 6.4 / this.dolly, half = Math.tan((this.cam.fov * PI) / 360) * D * this.cam.aspect; this.cam.position.set(-this.x * half, 1.22 + this.y0, D); this.cam.lookAt(-this.x * half, 0.94 + this.y0, 0);
    if (this.f) { const m = this.f.mesh; this.k = Math.min(1, this.k + dt * 3); const e = 1 - (1 - this.k) ** 3; m.rotation.y = this.rot + (1 - e) * 1.1; m.scale.setScalar(0.86 + 0.14 * e); if (this.hello && this.k > 0.55) { this.hello = 0; this.act(-1); } this.idle += dt; if (this.idle > 9 && !this.body.act) { this.idle = 0; if (Math.random() < 0.6) this.act(-1); else this.body.play(CLIPS.STUDY); } if (this.body.M?.grip) { let a = Math.atan2(this.cam.position.x, this.cam.position.z) - m.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a)) * 57.3; const w = this.body.act ? 0 : a > 80 || a < -80 ? 0 : 1, to = w * (Math.max(-52, Math.min(52, a)) * 0.92 - 6); this.body.eyes = (this.body.eyes || 0) + (to - (this.body.eyes || 0)) * Math.min(1, dt * 4); } this.body.step(dt, {}); this.stand.rotation.y = m.rotation.y; this.feet(m); }
    this.stand.visible = !!this.f && !this.bare; if (this.f) this.f.mesh.visible = !this.bare; this.dust.visible = !this.bare;
  }
  draw(post) { this.bg.material.uniforms.lin.value = post ? 1 : 0; if (post) post.render(this.S, this.cam, null, null); else this.R.render(this.S, this.cam); }
}
