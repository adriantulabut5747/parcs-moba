// Turns the match (numbers) into what is seen: every unit a figure, moved smoothly between the rules' steps.
import * as THREE from 'three';
import { parse, geometry, figureMaterial, figure, slices, tipOf } from './figure.js';
import { Body, Beast, Cart, HERO_MOVES, CREEP_MOVES, CLIPS } from './rig.js';
import { Person } from './person.js';
import { figOf } from './who.js';
import { LOOK } from './world.js';
import { Wild } from './wild.js';
import { Fx, C, F, MK, ADD, KEEP } from './fx.js';
import { Vfx, TRAIL } from './vfx.js';
import { K, CREEP, MON, SIGHT } from '../sim/sim.js';
import { HERO } from '../sim/registry.js';
import { getMap } from '../sim/map.js';

const V3 = THREE.Vector3, PI = Math.PI, TAU = PI * 2;
export const HS = 1.15; // heroes stand a little larger than life
export const SIDE = ['#2f7dff', '#ff3a2c'];
const MONF = { [MON.TIDE]: 'tide', [MON.EMBER]: 'ember', [MON.PACK]: 'pack', [MON.LURK]: 'lurk', [MON.BOSS]: 'boss' };
const BEAST = { tide: { heavy: 1.6, stride: 0.9 }, ember: { heavy: 1.5, stride: 1.0 }, pack: { heavy: 0.8, stride: 1.0, wag: 2 }, lurk: { heavy: 1.2, stride: 0.9 }, boss: { heavy: 3, stride: 1.8 }, bear: { heavy: 1.5, stride: 1.2 }, little: { heavy: 1.2, stride: 0.6 }, greg: { heavy: 0.8, stride: 0.8, wag: 9 }, siege: { heavy: 1.4, stride: 0.75 } };
const MONS = { tide: 1.3, ember: 1.2, pack: 1.1, lurk: 1.15, boss: 1.15 };
const wrap = (a) => { a %= TAU; return a > PI ? a - TAU : a < -PI ? a + TAU : a; };
const lerp = (a, b, t) => a + (b - a) * t;

export class View {
  constructor(R, A, q) { this.R = R; this.A = A; this.q = q; this.kit = new Map(); this.cam = new THREE.PerspectiveCamera(36, 2, 1, 160); this.cx = 0; this.cz = 0; this.snd = () => {}; this.num = () => {}; this.time = 0; }

  // A figure's file and pictures, ready to be stood up any number of times.
  async figs(name) {
    let k = this.kit.get(name); if (k) return k;
    const s = this.q.tex, lo = this.q.low ? '_l' : '';
    const [b, c, n, r] = await Promise.all([this.A.bin(name + lo + '.bin'), this.A.tex(name + '_c' + s + '.webp', true), this.A.tex(name + '_n' + s + '.webp'), this.A.tex(name + '_r' + s + '.webp')]);
    if ((k = this.kit.get(name))) return k;
    const d = parse(b); k = { d, g: geometry(d), t: { c, n, r }, name }; this.kit.set(name, k); return k;
  }
  async bits() { let k = this.kit.get('bits'); if (k) return k; const s = this.q.tex; const [b, c, n, r] = await Promise.all([this.A.bin('bits.bin'), this.A.tex('bits_c' + s + '.webp', true), this.A.tex('bits_n' + s + '.webp'), this.A.tex('bits_r' + s + '.webp')]); const d = parse(b); k = { d, p: slices(d), t: { c, n, r } }; this.kit.set('bits', k); return k; }

  // the second eleven's things: gifts, cards, horses, ice, a motorcycle
  async bits2(kit) { const s = this.q.tex; const [b, c, n, r] = await Promise.all([this.A.bin('bits2.bin'), this.A.tex('bits2_c' + s + '.webp', true), this.A.tex('bits2_n' + s + '.webp'), this.A.tex('bits2_r' + s + '.webp')]); const p = slices(parse(b)); for (const k in p) p[k].userData = { ...p[k].userData, s: 1 }; Object.assign(kit.p, p); return { t: { c, n, r } }; }

  async load(map, heroes) {
    this.map = map; this.M = getMap(map); const L = this.L = LOOK[map], key = L.key, wk = L.wood || key, need = ['creeps/melee', 'creeps/ranged', 'creeps/siege', 'creeps/super', 'beasts/tide', 'beasts/ember', 'beasts/pack', 'beasts/lurk', 'beasts/boss', `maps/${wk}_tower`, `maps/${wk}_core`];
    for (const h of heroes) { const k = HERO[h].key; need.push(figOf(k)); if (k === 'emman') need.push('beasts/bear'); if (k === 'bourbon') need.push('beasts/little'); if (k === 'william') { need.push('beasts/greg', 'beasts/coil'); if (this.A.has('heroes/mech.bin')) need.push('heroes/mech'); } }
    const [w, bits, fx, lit, amb] = await Promise.all([
      Wild.load(map, this.R, this.A, { high: this.q.high, shadow: this.q.shadow, tile: this.q.tex, dens: this.q.dens, aa: this.q.aa }), this.bits(), this.A.tex('fx' + this.q.tex + '.webp', false, 'clamp'),
      this.A.pix(`maps/${key}_b.webp`, 416, 184), this.A.pix(`maps/${key}_l.webp`, 208, 92), ...need.map((n) => this.figs(n)),
    ]);
    this.w = w; this.U = w.U; this.bit = bits; this.lit = lit; this.amb = amb; this.scene = w.scene;
    this.fx = new Fx({ fx }, this.U, this.q); this.scene.add(this.fx.group); if (heroes.some((h) => h > 10)) this.bit2 = await this.bits2(bits); ADD.value = this.fx.add = L.add ?? 0.6;
    this.blob = this.blobs(); this.scene.add(this.blob.mesh);
    // what the team can't see is dimmed
    this.fowN = [104, 46]; this.fowD = new Uint8Array(104 * 46 * 4).fill(255); this.fowT = new Float32Array(104 * 46).fill(1); this.fow = new THREE.DataTexture(this.fowD, 104, 46); this.fow.minFilter = this.fow.magFilter = THREE.LinearFilter; this.fow.needsUpdate = true; this.U.uFow.value = this.fow; this.U.uFowK.value = 0.55;
    this.vfx = new Vfx(this);
    return this;
  }
  // round soft shadows under everyone, so feet touch the ground even where the sun doesn't reach
  blobs() {
    const n = 64, g = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2), m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, vertexShader: 'varying vec2 v; varying float a; void main(){ v=uv*2.-1.; a=instanceMatrix[1][1]; mat4 m=instanceMatrix; m[1][1]=1.; gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.); }', fragmentShader: 'varying vec2 v; varying float a; void main(){ float r=dot(v,v); if(r>1.) discard; gl_FragColor=vec4(.01,.008,.02,a*(1.-r)*(1.-r)); }' });
    const mesh = new THREE.InstancedMesh(g, m, n); mesh.frustumCulled = false; mesh.renderOrder = 11; mesh.count = 0; return { mesh, n: 0, m: new THREE.Matrix4(), add(x, y, z, r, a) { if (this.n >= n) return; this.m.makeScale(r * 2, a, r * 2).setPosition(x, y, z); mesh.setMatrixAt(this.n++, this.m); }, flush() { mesh.count = this.n; mesh.instanceMatrix.needsUpdate = true; this.n = 0; } };
  }
  start(S, me) {
    this.U.uMine.value = me ? -1 : 1; this.turn(me === 1);
    for (const e of this.ents?.values() || []) this.scene.remove(e.o);
    for (const p of this.pool ? [...this.pool.values()].flat() : []) this.scene.remove(p.o);
    this.S = S; this.me = me; this.my = me < 0 ? 0 : S.u[me].id; this.lock = 0; this.aim = null; this.ents = new Map(); this.gone = []; this.pool = new Map(); this.pr = new Map(); this.fx.clear(); this.vfx.reset(); this.fowT.fill(0.0); this.first = 1; this.win = 0; this.stop = 0;
    const u = S.u[me < 0 ? 0 : me]; this.cx = u.x; this.cz = u.y; this.tick(S);
  }
  team(t) { return this.me < 0 ? SIDE[t] ?? '#c9b48a' : t === 2 || t == null ? '#c9b48a' : t === (this.mt ?? this.me) ? SIDE[0] : SIDE[1]; }
  sees(u) { return this.me < 0 || u.t === this.me || (u.vis & (1 << this.me)) !== 0 || u.k === K.TOWER || u.k === K.CORE; }

  key(u) {
    if (u.k === K.HERO) return figOf(HERO[u.h].key);
    if (u.k === K.CREEP) return 'creeps/' + CREEP[u.n].replace('boss', 'super');
    const L = LOOK[this.map]; if (u.k === K.TOWER) return `maps/${L.wood || L.key}_tower`;
    if (u.k === K.CORE) return `maps/${L.wood || L.key}_core`;
    if (u.k === K.MON) return 'beasts/' + MONF[u.n];
    return u.n === 'double' ? 'heroes/euan' : 'beasts/' + u.n;
  }
  spawn(u) {
    const name = u.k === K.CREEP && u.n === 4 ? 'beasts/boss' : this.key(u); let e = this.pool.get(name)?.pop();
    if (!e) {
      const k = this.kit.get(name), mat = figureMaterial(k.t, { team: this.team(u.t), U: this.U, rim: 0.32, carve: u.k === K.TOWER || u.k === K.CORE ? 1 : 0, leaf: this.L.leafy, hewn: this.L.hewn, human: k.d.meta.rig === 'human' ? 1 : 0, toon: k.d.meta.toon }), f = figure(k.d, mat, k.g), rig = k.d.meta.rig, b = name.split('/')[1];
      const r = LOOK[this.map].rim; mat.userData.u.uRim.value.set(r[0], r[1], r[2], 0.34);
      let body = null;
      if (rig === 'quad') body = new Beast(f, BEAST[b]); else if (rig === 'cart') body = new Cart(f); else if (rig === 'human') body = new Person(f, HERO[u.h].key); else if (rig !== 'still') body = new Body(f, u.k === K.HERO ? HERO_MOVES[u.h] : u.n === 'double' ? HERO_MOVES[15] : CREEP_MOVES[b]);
      e = { o: f.mesh, f, mat, u: mat.userData.u, body, rig, name, q: b, B: f.B };
      if (u.k === K.HERO) { this.arm(e, k, u.h); body.gaze = 0.34; mat.userData.u.uRim.value.w = (rig === 'human' ? 0.60 : 0.62) * (this.L.edge || 1); }
      this.scene.add(e.o);
    }
    e.id = u.id; e.k = u.k; e.n = u.n; e.h = u.h; e.t = u.t; e.team = this.team(u.t); e.u.uTeam.value.set(e.team); e.u.uGone.value = 0; e.u.uCut.value = 99; e.u.uFlash.value.w = 0; e.u.uTint.value.w = 0; e.u.uFade.value = 1;
    e.scale = u.k === K.HERO ? HS * (e.rig === 'human' ? 1.42 : 1) : u.k === K.MON ? MONS[MONF[u.n]] : u.k === K.CREEP ? [0.84, 0.82, 1.15, 1.12, 1.0][u.n] : u.k === K.PET ? { bear: 1.15, little: 0.9, coil: 1, greg: 0.95, double: HS }[u.n] || 1 : 1;
    e.x = e.px = u.x; e.y = e.py = u.y; e.a = PI / 2 - u.f; e.h0 = e.h1 = 0; e.fade = this.sees(u) ? 1 : 0; e.dead = 0; e.age = 0; e.spd = 0; e.mv = 0; e.idle = Math.random() * 4; e.tr = null; e.mode = ''; e.flash = 0; e.sq = 0; e.hold = 0; e.up = 0; e.ox = e.oy = 0; e.lift = 0; e.big = 1; e.riding = ''; e.hid = 0; for (const n of ['weapR', 'weapL']) e.B[n]?.scale.setScalar(e.rig === 'human' ? 1.15 : 1);
    if (e.body) { e.body.dead = 0; e.body.a = null; e.body.act = null; e.body.flinch = 0; e.body.sp?.reset(); }
    e.o.visible = true; e.o.castShadow = this.q.shadow > 0; e.o.rotation.set(0, e.a, 0); this.ents.set(u.id, e); return e;
  }
  figure2(k, t) { const mat = figureMaterial(k.t, { team: this.team(t), U: this.U, rim: 0.32, human: k.d.meta.rig === 'human' ? 1 : 0, toon: k.d.meta.toon }), f = figure(k.d, mat, k.g); this.scene.add(f.mesh); f.mesh.castShadow = this.q.shadow > 0; return { o: f.mesh, f, u: mat.userData.u, B: f.B }; }
  // Which bones carry the steel, and how far it reaches: the trails follow these.
  arm(e, k, h) {
    e.arms = []; for (const n of ['weapR', 'weapL']) if (e.B[n]) { const t = tipOf(k.d, k.g, n); if (t) e.arms.push({ b: e.B[n], t: new V3(...t) }); }
    if (!e.arms.length) for (const n of ['handR', 'handL']) { const t = tipOf(k.d, k.g, n); if (t) e.arms.push({ b: e.B[n], t: new V3(...t).multiplyScalar(1.0) }); }
  }
  release(e) { e.o.visible = false; e.tr = null; let p = this.pool.get(e.name); if (!p) this.pool.set(e.name, (p = [])); p.push(e); }

  // Called after every step of the rules.
  tick(S, ev = S.ev) {
    this.S = S; const seen = new Set();
    for (const u of S.u) {
      if (u.k === K.HERO && u.dead && !this.ents.has(u.id)) continue;
      seen.add(u.id); let e = this.ents.get(u.id); if (e && (e.k !== u.k || (e.n !== u.n && u.k !== K.HERO))) { this.release(e); this.ents.delete(u.id); e = null; } if (!e) { e = this.spawn(u); if (!this.first) this.born(e, u); }
      const x = u.x, y = u.y; const d = Math.hypot(x - e.x, y - e.y);
      e.px = d > 2.6 ? x : e.x; e.py = d > 2.6 ? y : e.y; if (d > 2.6) e.body?.sp?.reset(); e.x = x; e.y = y; e.h0 = e.h1; e.h1 = this.height(u); e.un = u;
      e.spd = lerp(e.spd, d > 2.6 ? 0 : d * 30, 0.35);
    }
    for (const [id, e] of this.ents) if (!seen.has(id)) { this.ents.delete(id); e.un = null; if (!e.dead) this.kill(e); this.gone.push(e); }
    // shots
    const pr = this.pr; for (const p of S.pr) { let q = pr.get(p.id); if (!q || q.n.h !== p.h) { q = { px: p.x, py: p.y, x: p.x, y: p.y, n: p, new: 1 }; pr.set(p.id, q); } else { q.px = q.x; q.py = q.y; q.x = p.x; q.y = p.y; q.n = p; } q.tick = S.tick; }
    for (const [id, q] of pr) if (q.tick !== S.tick) { pr.delete(id); this.vfx.shotEnd(q); }
    for (const e of ev) this.vfx.on(e);
    if (S.tick % 6 === 0 || this.first) this.seeFow(S);
    if (S.over && !this.win) { this.win = 1; }
    this.first = 0;
  }
  // Online, a friend's late orders can move someone after the fact: they slide to the right place instead of jumping.
  shift(A, B) {
    const at = new Map(A.u.map((u) => [u.id, u])); for (const u of B.u) { const a = at.get(u.id), e = this.ents.get(u.id); if (!a || !e) continue; const dx = u.x - a.x, dy = u.y - a.y, d = Math.hypot(dx, dy); if (d < 0.002) continue; if (d > 3.5) { e.x = e.px = u.x; e.y = e.py = u.y; e.ox = e.oy = 0; continue; } e.x += dx; e.px += dx; e.y += dy; e.py += dy; e.ox = (e.ox || 0) - dx; e.oy = (e.oy || 0) - dy; }
  }
  height(u) {
    if (u.dash && u.dash.hop) { const t = 1 - u.dash.t / u.dash.T; return u.dash.hop * Math.sin(PI * Math.min(1, t)) ** (u.dash.hop > 3 ? 0.8 : 1); }
    for (const s of u.st) if (s.k === 'air') return 1.5 * Math.sin(PI * (1 - s.t / s.T)) * Math.min(1, s.T / 15);
    return 0;
  }
  born(e, u) { if (u.k === K.CREEP || u.k === K.MON || u.k === K.PET) { e.up = 1; if (u.k === K.PET && u.n !== 'greg') this.vfx.rise(u); } }
  kill(e) {
    e.dead = 0.001; e.deadT = e.k === K.HERO ? 2.6 : e.k === K.MON && e.n === MON.BOSS ? 2.4 : e.k === K.PET ? 0.6 : 1.25; e.tr = null;
    if (e.body instanceof Body) e.body.play(CLIPS.DEATH, { hold: true, solid: true, r: e.k === K.HERO ? 1 : 1.5 }); else if (e.body) e.body.dead = 0.001;
  }

  // The clip for what a hero is doing, unless a swing or a skill has the floor.
  state(e, u, dt) {
    const b = e.body; if (!(b instanceof Body) || e.dead) return;
    const st = u.m || {}; let m = '';
    if (u.dash && u.dash.hop < 3 && u.dash.h !== 'reeled' && u.dash.h !== 'glide' && u.dash.h !== 'recoil') m = 'DASH'; else if (st.air || (u.dash && u.dash.h === 'reeled')) m = 'AIR'; else if (st.stun) m = 'STUN'; else if (u.rec > 0) m = 'RECALL'; else if (this.S.over && u.k === K.HERO && this.S.win === u.t) m = 'WIN';
    for (const s of u.st) if (s.k === 'air' || s.k === 'lifted') m = 'AIR'; else if (s.k === 'bike') m = 'RIDE'; else if (s.k === 'chariot') m = 'STAND';
    if (m !== e.mode) { if (m) b.play(CLIPS[m], { loop: m === 'STUN' || m === 'RECALL' || m === 'WIN' || m === 'RIDE' || m === 'STAND', hold: true, solid: true }); else if (b.act && Object.values(CLIPS).includes(b.act.cl)) b.stop(); e.mode = m; }
    e.idle = !m && !b.act && e.mv < 0.1 ? e.idle + dt : 0; if (e.idle > 7) { b.play(CLIPS.STUDY); e.idle = -5; }
  }
  // Things the rules do to a body: grown, shrunk, lifted onto a bike, rolled up in a shell, wrapped in silk, gone behind a card
  guise(e, u, dt) {
    let big = 1, lift = 0, hid = 0, ice = 0, bare = 0, ride = '';
    for (const s of u.st) switch (s.k) {
      case 'small': big = 0.55; break; case 'swell': big = 1.35; break; case 'rolling': case 'cocoon': case 'gone': hid = 1; break; case 'iced': ice = 0.7; break; case 'frost': ice = Math.max(ice, 0.1 * s.v); break; case 'cold': case 'iceboots': ice = Math.max(ice, 0.25); break;
      case 'nospear': bare = 1; break; case 'bike': lift = 0.4; ride = 'bike'; break; case 'chariot': lift = 0.6; ride = 'chariot'; break;
    }
    if (u.dash && u.dash.h === 'bolt') hid = 1;
    if (u.h === 13 || u.h === 20) for (const p of this.S.pr) if (p.src === u.id && (p.h === 'cane' || p.h === 'blade')) bare = u.h === 13 ? 1 : 2;
    if (u.h === 7 && e.rig === 'human') { for (const p of this.S.pr) if (p.src === u.id && p.h === 'wind') bare = 1; for (const z of this.S.zn) if (z.src === u.id && z.h === 'brolly' && z.on) bare = 1; }
    if (u.h === 20 && !bare) for (const o of this.S.u) if (o.k === K.HERO && o.t !== u.t && o.st.some((s) => s.k === 'marked')) bare = 2;
    if (u.h >= 11 || u.h === 7) { const r = e.B.weapR, l = e.B.weapL; if (r) r.scale.setScalar(bare === 1 ? 0.001 : e.rig === 'human' ? 1.15 : 1); if (l && u.h === 20) l.scale.setScalar(bare === 2 ? 0.001 : 1); }
    e.big += (big - e.big) * Math.min(1, dt * 12); e.lift += (lift - e.lift) * Math.min(1, dt * 14); e.hid = hid; e.riding = ride;
    const w = e.u.uTint.value; if (ice || w.w > 0.003) { w.x = 0.42; w.y = 0.8; w.z = 1.1; w.w += (ice - w.w) * Math.min(1, dt * 10); }
  }
  // Which way the camera looks. In the wild places the lane climbs the picture, and each side has its own seat in the lower left.
  turn(back) { const y = this.yaw = this.L.yaw ? this.L.yaw + (back ? PI : 0) : 0; this.rt = [Math.cos(y), Math.sin(y)]; this.dn = [-Math.sin(y), Math.cos(y)]; this.flip = back && this.L.yaw ? -1 : 1; this.w.face?.(this.flip < 0); }
  // a step on the screen (right, down) as a way on the ground, leaning the way it looks
  onto(x, y) { if (!this.L.yaw) return [x, y]; const l = Math.hypot(x, y) || 1; let a = x, b = y / 0.86; const k = l / Math.hypot(a, b); a *= k; b *= k; return [this.rt[0] * a + this.dn[0] * b, this.rt[1] * a + this.dn[1] * b]; }
  near(x, z, up = 5, down = 0, side = 0) { const c = this.cull; if (!c) return true; const a = x - c[0], b = z - c[1], r = a * this.rt[0] + b * this.rt[1], d = a * this.dn[0] + b * this.dn[1]; return Math.abs(r) < c[2] + side && d > -c[3] - up && d < c[3] + down; }
  cam3(dt) {
    const S = this.S, me = this.me, c = this.cam; let tx = this.cx, tz = this.cz;
    const e = me >= 0 ? this.ents.get(S.u[me].id) : null;
    if (this.look) { tx = this.look[0]; tz = this.look[1]; } else if (e && e.un && !S.u[me].dead) { const lead = this.lead || [0, 0]; tx = e.sx + lead[0]; tz = e.sy + lead[1]; } else if (S.u[me < 0 ? 0 : me].dead && !this.over) { tx = this.cx; tz = this.cz; }
    const k = 1 - Math.exp(-dt * (this.look ? 5 : 11)); this.cx += (tx - this.cx) * k; this.cz += (tz - this.cz) * k;
    const x = Math.max(-43, Math.min(43, this.cx)), z = Math.max(-15, Math.min(15.5, this.cz));
    const zoom = this.zoom ?? 1, pitch = (this.pitch ?? 48) * PI / 180, D = (this.dist ?? this.L.dist ?? 20.5) * zoom, dn = this.dn, s = this.fx.shake * this.fx.shake * 0.35, t = this.time * 43;
    const o = 0.6 + D * Math.cos(pitch); c.position.set(x + dn[0] * o + Math.sin(t * 1.3) * s + this.fx.shx * s, D * Math.sin(pitch) + Math.sin(t * 1.7) * s * 0.6, z + dn[1] * o + Math.sin(t) * s);
    c.lookAt(x + dn[0] * 0.6 + Math.sin(t * 1.3) * s * 0.6, 0.6, z + dn[1] * 0.6); c.updateMatrixWorld(); this.fxz = [x, z];
    const hw = Math.tan(c.fov * PI / 360) * c.aspect * D; this.cull = [x, z, hw + 3, 12 * zoom];
  }
  light(e, x, z) {
    x *= this.flip; z *= this.flip;
    const a = Math.max(0, Math.min(415, ((x + 52) / 104) * 416 | 0)), b = Math.max(0, Math.min(183, ((z + 23) / 46) * 184 | 0)), v = this.lit[(b * 416 + a) * 4 + 1] / 255;
    const i = (Math.max(0, Math.min(91, b >> 1)) * 208 + (a >> 1)) * 4, L = this.amb, K1 = this.U.uIk.value, q = (j) => { const g = L[i + j] / 255; return Math.max(0.25, Math.min(1.7, g * g * K1 * 1.15 + 0.32)); };
    const u = e.u, k = e.ls ? 0.15 : 1; e.ls = 1; u.uVis.value += (v - u.uVis.value) * k; const m = u.uAmb.value; m.x += (q(0) - m.x) * k; m.y += (q(1) - m.y) * k; m.z += (q(2) - m.z) * k;
  }

  // dt real seconds, al how far between the last two steps (0..1)
  frame(dt, al) {
    const S = this.S, fx = this.fx, U = this.U, hs = this.stop > 0 ? 0.12 : 1; this.stop = Math.max(0, this.stop - dt); this.time += dt; U.uTime.value = this.time;
    const me = this.me >= 0 ? S.u[this.me] : null;
    for (const e of this.ents.values()) { e.sx = lerp(e.px, e.x, al); e.sy = lerp(e.py, e.y, al); if (e.ox || e.oy) { const k = Math.exp(-dt * 11); e.sx += e.ox *= k; e.sy += e.oy *= k; if (Math.abs(e.ox) + Math.abs(e.oy) < 0.004) e.ox = e.oy = 0; } }
    this.cam3(dt);
    const [cx, cz] = this.cull, dn = this.dn;
    for (const e of this.ents.values()) {
      const u = e.un, vis = this.sees(u) && !(u.away > 0 && !e.ov); e.age += dt;
      { const g = dt * (u.k === K.HERO ? 5 : 8); e.fade = vis ? Math.min(1, e.fade + g) : Math.max(0, e.fade - g); }
      let x = e.sx, y = e.sy; if (e.ov) { x = e.ov[0]; y = e.ov[1]; }
      const on = e.fade > 0.01 && this.near(x, y); e.on = on; e.o.visible = on; if (!on) continue;
      if (u.k === K.HERO && u.dead) { if (!e.dead) this.kill(e); } else if (e.dead && u.k === K.HERO && !u.dead) { e.dead = 0; e.u.uGone.value = 0; e.body.stop(0.01); e.fade = 1; e.o.castShadow = this.q.shadow > 0; }
      const h = lerp(e.h0, e.h1, al); let gy = 0;
      if (e.up > 0) { e.up = Math.max(0, e.up - dt * 2.6); }
      const turn = wrap((e.ov ? PI / 2 - e.ov[2] : PI / 2 - u.f) - e.a); if (u.k !== K.TOWER && u.k !== K.CORE) e.a += turn * Math.min(1, dt * (u.k === K.HERO ? 20 : 12)); else e.a = (this.flip < 0 ? PI : 0) + (this.L.watch ? -PI / 4 + (u.k === K.CORE ? 0 : (u.x < 0) === (this.flip > 0) ? this.L.watch : -this.L.watch) : 0);
      const mv = e.ov || (e.spd > 0.6 && !(u.m && (u.m.stun || u.m.root))) ? 1 : 0; e.mv = mv; e.gh = h;
      if (u.k === K.HERO && !e.dead) this.guise(e, u, dt, al);
      const s = e.scale * e.big * (e.up > 0 ? 1 - e.up * e.up * 0.6 : 1);
      e.o.position.set(x, gy + h + e.lift, y); if (e.hid) e.o.visible = false; e.o.rotation.y = e.a; e.o.scale.set(s, s, s);
      if (e.dead) { e.dead += dt; if (e.dead > e.deadT * 0.5) e.u.uGone.value = Math.min(1, (e.dead - e.deadT * 0.5) / (e.deadT * 0.5)); e.o.castShadow = e.u.uGone.value < 0.5 && this.q.shadow > 0; if (e.dead > e.deadT) e.o.visible = false; }
      this.state(e, u, dt);
      if (e.riding && !e.dead && (e.hum = (e.hum || 0) - dt) <= 0) { const q = e.riding === 'bike'; e.hum = q ? 0.5 : 0.19; if (q || mv) this.snd({ k: 'step', u: u.id, g: q ? 'purr' : 'trample', b: q ? 2 : 0.45 }, x, y); }
      if (e.body) { if (u.k === K.TOWER || u.k === K.CORE) continue; e.body.step(dt * hs * (u.m?.chill ? 0.7 : 1), { mv, spd: e.ov ? 11 : Math.max(2, e.spd), scale: s }); if (u.k === K.HERO && mv && !e.ov && !(u.dash) && e.body.ph != null) { const q = Math.cos(e.body.ph) > 0 ? 1 : 0; if (q !== e.ft) { e.ft = q; const hv = e.body.M.heavy > 1.2 ? 1.3 : 1, on = this.w.life && e.o.visible && e.fade > 0.4 ? this.w.life.foot(this.fx, e, x, y, q ? 1 : -1, hv) : ''; this.snd({ k: 'step', u: u.id, g: on === 'water' ? 'stepW' : this.L.wild ? (on === 'earth' ? 'stepS' : 'stepG') : Math.abs(y) < 5.6 || this.L.key === 'lanterndeep' ? 'stepS' : 'stepG', b: e.body.M.heavy > 1.2 ? 1.25 : e.body.M.sneak ? 0.5 : 1 }, x, y); } } }
      this.look1(e, u, dt, x, y, h, s);
      if (this.w.life && u.k !== K.HERO && e.spd > 0.6 && !e.dead && (e.wd = (e.wd || 0) - dt) <= 0) { e.wd = 0.24; if (this.near(x, y, 2, 2)) this.w.life.splash(this.fx, x, y, 0.55); }
    }
    // the fallen
    this.gone = this.gone.filter((e) => {
      e.dead += dt; const t = e.dead / e.deadT; e.u.uGone.value = Math.max(0, (t - 0.45) / 0.55); if (t >= 1) { this.release(e); return false; }
      e.o.visible = e.fade > 0.01 && this.near(e.x, e.y, 4, 4); if (e.body && e.o.visible) e.body.step(dt, {}); e.flash = Math.max(0, e.flash - dt * 6); e.u.uFlash.value.w = e.flash; e.o.castShadow = t < 0.6 && this.q.shadow > 0; return true;
    });
    this.vfx.frame(dt, al); this.blob.flush();
    this.keepClear(); fx.step(dt * hs, this.cam);
    this.w.aim(cx - dn[0] * 1.5, cz - dn[1] * 1.5);
    this.part(dt); this.w.life?.step(dt, this);
    this.fowStep(dt);
  }
  // Grass parts around whoever walks in it, and closes again a moment later
  part(dt) {
    const G = this.U.uGP.value; let i = 0;
    const put = (e, r) => { const v = G[i++], k = Math.min(1, dt * 11), far = v.y > 9 || Math.hypot(v.x - e.sx, v.z - e.sy) > 3; v.x = far ? e.sx : v.x + (e.sx - v.x) * k; v.z = far ? e.sy : v.z + (e.sy - v.z) * k; v.y = 0; v.w = far ? r * 0.3 : v.w + (r - v.w) * Math.min(1, dt * 7); };
    for (const e of this.ents.values()) { if (i > 3) break; if (e.on && e.k === K.HERO && !e.dead) put(e, 1.05); }
    for (const e of this.ents.values()) { if (i > 3) break; if (e.on && e.un.br && e.k !== K.HERO && !e.dead) put(e, 0.9); }
    for (; i < 4; i++) G[i].y = 99;
  }
  // Colour, flash, ghosting, contact shadow
  look1(e, u, dt, x, y, h, s) {
    const q = e.u; e.flash = Math.max(0, e.flash - dt * 7); q.uFlash.value.w = e.flash; this.light(e, x, y);
    let f = e.fade, ghost = 0; const m = u.m || {};
    if (m.inv || m.camo) ghost = 0.45; else if (u.br) ghost = 0.62; f *= ghost || 1; e.ff = e.ff == null ? f : e.ff + (f - e.ff) * Math.min(1, dt * 10); q.uFade.value = e.ff;
    if (e.k !== K.TOWER && e.k !== K.CORE && !e.dead) this.blob.add(x, 0.03, y, (e.k === K.HERO ? 0.62 : u.r * 1.35) * (1 + h * 0.12), (0.5 - Math.min(0.3, h * 0.08)) * e.ff);
  }
  seeFow(S) {
    const [w, h] = this.fowN, T = this.fowT; if (this.me < 0) { T.fill(1); return; } T.fill(0);
    for (const u of S.u) {
      if (u.t !== this.me || u.dead || u.k === K.PET && u.n === 'greg') continue; const r = u.k === K.HERO ? SIGHT + 0.6 : u.k === K.TOWER || u.k === K.CORE ? 10 : 8, x = u.x + 52, y = u.y + 23;
      for (let j = Math.max(0, y - r | 0); j <= Math.min(h - 1, y + r); j++) for (let i = Math.max(0, x - r | 0); i <= Math.min(w - 1, x + r); i++) { const d = Math.hypot(i + 0.5 - x, j + 0.5 - y), v = d < r - 1.6 ? 1 : d > r ? 0 : (r - d) / 1.6, k = j * w + i; if (v > T[k]) T[k] = v; }
    }
  }
  fowStep(dt) { this.fowA = (this.fowA || 0) + dt; if (this.fowA < 0.05) return; const k = Math.min(1, this.fowA * 6), D = this.fowD, T = this.fowT; this.fowA = 0; for (let i = 0; i < T.length; i++) { const v = D[i * 4] + (T[i] * 255 - D[i * 4]) * k; D[i * 4] = v; } this.fow.needsUpdate = true; }
  // screen place of a point in the world, in picture parts 0..1
  // where the two fighters stand on the screen, so big smoke and glow can thin out in front of them
  keepClear() {
    let i = 0; const v = this._k || (this._k = new V3());
    for (const e of this.ents.values()) { if (i > 1) break; if (e.k !== K.HERO || e.dead || !e.o.visible) continue; const h = (e.rig === 'human' ? 2.66 : 1.95) * HS, k = KEEP.value[i++], g = e.gh || 0; v.set(e.sx, g, e.sy).project(this.cam); const x = v.x, y = v.y; v.set(e.sx, g + h, e.sy).project(this.cam); const ry = Math.abs(v.y - y) * 0.62; k.set((x + v.x) / 2, (y + v.y) / 2, ry * 0.82 / this.cam.aspect, ry); }
    for (; i < 2; i++) KEEP.value[i].set(9, 9, 1, 1);
  }
  spot(x, y, z, out = {}) { const v = this._v || (this._v = new V3()); v.set(x, y, z).project(this.cam); out.x = v.x * 0.5 + 0.5; out.y = 0.5 - v.y * 0.5; out.z = v.z; return out; }
  // where a finger or the mouse touches the ground
  ground(px, py) { const v = new V3(px * 2 - 1, 1 - py * 2, 0.5).unproject(this.cam).sub(this.cam.position), p = this.cam.position, t = -p.y / v.y; return [p.x + v.x * t, p.z + v.z * t]; }
  size(w, h) { const f = this.L?.fov ?? 36; this.cam.aspect = w / h; this.cam.fov = w / h < 1.5 ? f * Math.min(1.5, 1.5 / (w / h)) ** 0.6 : f; this.cam.updateProjectionMatrix(); }
  dispose() { for (const m of this.w?.mats || []) m.dispose(); }
}
export { TRAIL };
