// What each blow, skill, shot and mark looks like. Things that last are drawn from the match itself; things that happen once from its events.
import * as THREE from 'three';
import { Fx, C, F, MK, rr } from './fx.js';
import { SH } from './shapes.js';
import { figureMaterial, loose } from './figure.js';
import { figOf } from './who.js';
import { Body, HERO_MOVES, CREEP_MOVES } from './rig.js';
import { K, MON } from '../sim/sim.js';
import { HERO } from '../sim/registry.js';
import { TRAIL2, QUIET, ELEC, more } from './vfx2.js';
// the thing in flight: whose hand it left, which of their bones, how big, how far up from the grip its middle is
const OWN = { umbrella: ['mae', /^(weapR|umb)/, 1.6, 0.95] };

const WAKE = [0.16, 0.44, 1.25];
const PI = Math.PI, TAU = PI * 2, V3 = THREE.Vector3, R = Math.random, cos = Math.cos, sin = Math.sin;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const hex = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
// each hero's own light: main, deep, and what their steel leaves in the air
const WATER = hex('#2fa9b5');
export const TRAIL = [
  { a: C.gold, b: C.amber, k: 0 }, { a: hex('#ffd9a0'), b: C.wood, k: 0 }, { a: hex('#ffb35c'), b: C.blood, k: 0 }, { a: hex('#ffb648'), b: C.stone, k: 0 }, { a: hex('#8fe9e4'), b: C.sea, k: 0 },
  { a: hex('#1b1826'), b: C.silver, k: 3 }, { a: hex('#ffd068'), b: C.volt, k: 0 }, { a: C.petal, b: C.pink, k: 0 }, { a: hex('#9fc6ff'), b: hex('#ff4a3a'), k: 0 }, { a: C.ink, b: C.inkb, k: 3 }, { a: C.gold, b: hex('#ff8a1e'), k: 0 },
  ...TRAIL2,
];
const GOLD = C.gold;

// the darker, fuller side of a colour
const deep = (c, k = 0.55) => {
  const lo = Math.min(c[0], c[1], c[2]), h = Math.max(c[0], c[1], c[2]);
  if (h - lo < 0.24 * h && h > 0.35) return c[0] > c[2] + 0.02 ? [h * k * 0.8, h * k * 0.36, h * k * 0.06] : [h * k * 0.1, h * k * 0.2, h * k * 0.75];
  const m = lo * 0.8, q = h / Math.max(0.02, h - m); return [(c[0] - m) * q * k, (c[1] - m) * q * k, (c[2] - m) * q * k];
};
const full = (c, k = 0.45) => {
  const lo = Math.min(c[0], c[1], c[2]), h = Math.max(c[0], c[1], c[2]);
  if (h - lo < 0.24 * h && h > 0.35) return c[0] > c[2] + 0.02 ? [h * 0.95, h * 0.6, h * 0.2] : [h * 0.26, h * 0.42, h * 0.95]; // whites and silvers: warm or cool body, the heat stays white
  const m = lo * k, q = h / Math.max(0.02, h - m); return [(c[0] - m) * q, (c[1] - m) * q, (c[2] - m) * q];
};
const SOFT = new Set([C.sea, C.foam, WATER, C.ink, C.inkb, C.petal, C.smoke, C.dark, C.crow, TRAIL[4].a, TRAIL[12].a, TRAIL[12].b, TRAIL[18].a, TRAIL[18].b]); // water, ink, jelly and petals burst in soft rolls, not in rays
// how long and how wide a thing's wake is, and its colour if not the hero's; 0 for things that roll, crawl or flow
const WAKES = { slide: 0, lash: 0, greg: 0, tide: 0, surge: 0, net: [1.2, 0.3, [0.8, 0.7, 0.45]], reel: [1.6, 0.28], tower: 0, creep: [1.2, 0.16, C.amber], long: [6.5, 0.62], rico: [3.4, 0.4], rico2: [2.8, 0.34], star: [3.6, 0.72, WAKE], wind: [2.6, 0.7, C.petal], snuff: [2.6, 0.42] };
export class Vfx {
  constructor(v) { this.v = v; this.fx = v.fx; this.pool = {}; this.live = []; this.acc = new Map(); this.reset(); this.team = [0, 1, 2].map((t) => { const m = figureMaterial(v.bit.t, { U: v.U, rim: 0.3 }); return m; }); const L = v.w?.loose; this.loose = L ? { g: L.g, m: figureMaterial(L.t, { U: v.U, rim: 0.12, env: 0.8 }) } : null; this.loose?.m.color.setRGB(0.60, 0.53, 0.44); this.team2 = v.bit2 ? [0, 1, 2].map(() => figureMaterial(v.bit2.t, { U: v.U, rim: 0.3 })) : null; }
  reset() { this.reset2(); for (const m of this.live || []) this.free(m); this.live = []; this.acc?.clear(); this.pops = []; this.stroke = new Map(); this.walls = new Map(); this.mechs?.forEach((m) => (m.o.visible = false)); this.mechs = this.mechs || new Map(); }
  // ---- small models
  // a hero's own weapon in flight, when the hero is one of the real people
  own(name) {
    const o = OWN[name], k = o && this.v.kit.get(figOf(o[0])); if (!k || k.d.meta.rig !== 'human') return null;
    if (!k.loose) { k.loose = loose(k.d, k.g, o[1], o[2], o[3]); k.loose.userData.m = [0, 1, 2].map((t) => figureMaterial(k.t, { U: this.v.U, rim: 0.3, human: 1 })); (this.owns ||= []).push(k.loose.userData.m); } return k.loose;
  }
  bit(name, t = 2) { const p = this.pool[name] || (this.pool[name] = []); let m = p.pop(); if (!m) { const O = this.own(name), L = O ? { g: O, m: null } : name === 'boulder' && this.loose; m = new THREE.Mesh(L ? L.g : this.v.bit.p[name], this.team[0]); m.userData.m = L ? L.m : null; m.castShadow = this.v.q.shadow > 0; m.frustumCulled = true; m.userData.n = name; m.rotation.order = 'YXZ'; this.v.scene.add(m); } m.material = m.userData.m || (m.geometry.userData.m || (m.geometry.userData.s ? this.team2 : this.team))[t]; m.visible = true; m.scale.setScalar(1); m.rotation.set(0, 0, 0); return m; }
  free(m) { m.visible = false; this.pool[m.userData.n].push(m); }
  use(name, t, x, h, y, a = 0, s = 1, p = 0, r = 0) { const m = this.bit(name, t); m.position.set(x, h, y); m.rotation.set(p, PI / 2 - a, r); m.scale.setScalar(s); this.live.push(m); return m; }
  // something thrown that falls on its own
  pop(name, x, h, y, o = {}) { const m = this.bit(name, o.t ?? 2); m.position.set(x, h, y); m.scale.setScalar(o.s || 1); const p = { m, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, g: o.g ?? 14, rx: o.rx ?? rr(-9, 9), ry: o.ry ?? rr(-9, 9), rz: o.rz ?? rr(-9, 9), t: 0, life: o.life || 1, s: o.s || 1, fn: o.fn, floor: o.floor ?? 0.05 }; this.pops.push(p); return p; }
  chips(x, y, n, o = {}) { n = Math.ceil(n * this.fx.dens); for (let i = 0; i < n; i++) { const a = R() * TAU, s = rr(1.5, 4.5) * (o.k || 1); this.pop(i & 1 ? 'chip' : 'chipd', x + cos(a) * 0.2, o.h || 0.3, y + sin(a) * 0.2, { vx: cos(a) * s, vz: sin(a) * s, vy: rr(1.8, 4.9) * (o.k || 1), s: (i % 4 ? rr(0.28, 0.66) : rr(0.7, 1.05)) * (o.s || 1), life: rr(0.5, 0.95) }); } }
  every(key, dt, rate, fn) { let a = (this.acc.get(key) || 0) + dt * rate * this.fx.dens; let g = 0; while (a >= 1 && g++ < 6) { a -= 1; fn(); } this.acc.set(key, a % 1); }
  E(id) { return this.v.ents.get(id); }
  seen(x, y) { return this.v.near(x, y, 4, 2, 2); }

  // ---- brushes everyone uses
  sparks(x, h, y, c, n = 8, o = {}) { const fx = this.fx, sp = o.sp || 6; fx.many(n, () => { const a = o.a != null ? o.a + rr(-1, 1) * (o.w ?? 0.6) : R() * TAU, s = rr(0.35, 1) * sp; return { x, y: h, z: y, vx: cos(a) * s, vz: sin(a) * s, vy: rr(-0.2, 1) * sp * (o.up ?? 0.7), g: o.g ?? 11, dr: 2.2, f: F.spark, m: 2, s: [rr(0.16, 0.34) * (o.s || 1), 0.05], h: 0.22, c, k: o.k ?? 1.5, life: rr(0.18, 0.42) * (o.life || 1), heat: 1 }; }); }
  dust(x, y, n = 5, o = {}) { const c = o.c || this.dustC(); this.fx.many(n, () => { const a = R() * TAU, s = rr(0.4, 1.6) * (o.k || 1); return { x: x + cos(a) * (o.r || 0.2), y: rr(0.1, 0.35), z: y + sin(a) * (o.r || 0.2), vx: cos(a) * s, vz: sin(a) * s, vy: rr(0.2, 0.7), dr: 3, f: R() < 0.5 ? F.smoke : F.dust, s: [0.2 * (o.s || 1), rr(0.45, 0.8) * (o.s || 1)], r: R() * TAU, vr: rr(-1, 1), c, a: o.a ?? 0.42, add: 0, heat: 0, ero: 1, life: rr(0.45, 0.85) * (o.life || 1), out: 0.6 }; }); }
  dustC() { return [hex('#c9ab8c'), hex('#6d7f86'), hex('#7a7458')][this.v.map] || C.dust; }
  ring(x, y, r, c, life = 0.4, o = {}) {
    if (o.f != null || (o.from ?? 0.25) >= 1) return void this.fx.put({ x, y: o.h ?? 0.06, z: y, f: o.f ?? F.wave, m: 1, s: [r * (o.from ?? 0.25), r * 1.05], se: 2, c, k: o.k ?? 1.4, a: o.a ?? 0.9, life, in: 0.02, out: 0.7, r: R() * TAU, wait: o.wait, add: o.add ?? (this.v.map ? 1 : 0.42), heat: o.heat ?? 0.45, z0: 0.02 });
    const a = o.a ?? 0.9; this.burst(x, y, r * 1.04, c, { life: life * 1.35, a, wait: o.wait, ex: o.from, heat: o.heat != null ? 0.4 + o.heat : 1, h: o.h }); if (r > 1.35 && !o.flat) this.wall(x, y, r * 0.98, 0.35 + r * 0.24, c, { life: life * 1.15, a: a * 0.75, wait: o.wait });
  }
  // ---- shapes with body: c the colour, c2 its dark side
  cut(x, h, y, a, r, c, o = {}) { return this.fx.sh.put(SH.cut, { x, h, y, way: a, lean: o.lean ?? 0, r, w: o.w ?? r * 0.44, span: (o.span ?? 2.5) * (o.side ?? 1), c: full(c), c2: o.c2 || deep(c), a: o.a ?? 1, life: o.life ?? 0.32, ex: o.up ?? 0, heat: o.heat ?? 1, wait: o.wait, fol: o.fol }); }
  burst(x, y, r, c, o = {}) { return this.fx.sh.put(SH.burst, { x, h: o.h ?? 0.05, y, way: o.way ?? R() * TAU, lean: o.face || 0, r, span: o.span ?? TAU, c: full(c), c2: o.c2 || deep(c), a: o.a ?? 0.9, life: o.life ?? 0.55, ex: o.ex ?? 0.22, heat: (o.heat ?? 1) * (SOFT.has(c) || o.soft ? -1 : 1), wait: o.wait, fol: o.fol }); }
  wall(x, y, r, h, c, o = {}) { return this.fx.sh.put(SH.wall, { x, h: 0.03, y, r, w: h, c: full(c), c2: o.c2 || deep(c), a: o.a ?? 0.8, life: o.life ?? 0.45, ex: o.ex ?? 0.25, heat: o.heat ?? 1, wait: o.wait, fol: o.fol }); }
  pillar(x, y, r, h, c, o = {}) { return this.fx.sh.put(SH.pillar, { x, h: 0.03, y, r, w: h, c: full(c), c2: o.c2 || deep(c), a: o.a ?? 0.9, life: o.life ?? 0.6, heat: o.heat ?? 1, wait: o.wait, fol: o.fol }); }
  coil(x, y, r, h, c, o = {}) { return this.fx.sh.put(SH.coil, { x, h: o.h ?? 0.1, y, r, w: h, ex: o.w ?? 0.5, span: o.span ?? 9, c: full(c), c2: o.c2 || deep(c), a: o.a ?? 0.9, life: o.life ?? 0.6, heat: o.heat ?? 1, wait: o.wait, fol: o.fol }); }
  beam(x, h, y, a, len, w, c, o = {}) { return this.fx.sh.put(SH.beam, { x, h, y, way: a, lean: o.up ?? 0, r: len, w, c: full(c), c2: o.c2 || deep(c), a: o.a ?? 1, life: o.life ?? 0.3, heat: o.heat ?? 1, wait: o.wait }); }
  // for this frame only: the light a thing drags behind it
  tail(x, h, y, a, len, w, c, o = {}) { this.fx.sh.now(SH.tail, x, h, y, a, o.up ?? 0, len, w, full(c), o.a ?? 1, o.c2 || deep(c), (o.id || 0) * 1.37 % 7, 0.2, 1, 0, o.heat ?? 1); }
  at(n) { return { get x() { return n.sx ?? n.x; }, get z() { return n.sy ?? n.y; }, get y() { return n.gh || 0; } }; }
  flash(x, h, y, c, s = 0.8, life = 0.14, o = {}) { this.fx.put({ x, y: h, z: y, f: o.f ?? F.glow, s: [s, s * 1.3], c, k: o.k ?? 1.6, life, in: 0.01, out: 0.8, r: R() * TAU, z0: 0.6, a: (o.a ?? 1) * (s > 1.2 ? 0.62 : 0.85) }); }
  mark(x, y, r, f, c, life, o = {}) { this.fx.put({ x, y: 0.035, z: y, f, m: 1, s: [r * (o.from ?? 1), r], se: 2, c, k: o.k ?? 1, a: o.a ?? 0.8, life, in: 0.02, out: o.out ?? 0.5, r: o.r ?? R() * TAU, add: o.add ?? 0, heat: o.heat ?? 0, ero: o.ero ?? 0, z0: 0.01 }); }
  puff(x, y, c, n = 10, o = {}) { this.fx.many(n, () => { const a = R() * TAU, s = rr(0.6, 2.6) * (o.k || 1); return { x: x + cos(a) * 0.3, y: rr(0.2, 1.4), z: y + sin(a) * 0.3, vx: cos(a) * s, vz: sin(a) * s, vy: rr(0.1, 1.2), dr: 3.4, f: [F.smoke, F.smoke2, F.wisp][(R() * 3) | 0], s: [0.45 * (o.s || 1), rr(0.8, 1.35) * (o.s || 1)], r: R() * TAU, vr: rr(-1.4, 1.4), c, a: o.a ?? 0.75, add: 0, heat: 0.1, ero: 0.9, life: rr(0.5, 1.0) * (o.life || 1), out: 0.5, in: 0.04 }; }); }
  petals(x, y, r, n = 14, o = {}) { this.fx.many(n, () => { const a = R() * TAU, s = rr(1, 3.4) * Math.sqrt(r); return { x: x + cos(a) * 0.2, y: rr(0.4, 1.4), z: y + sin(a) * 0.2, vx: cos(a) * s, vz: sin(a) * s, vy: rr(0.5, 2.6), g: 2.4, dr: 2.4, f: o.f ?? F.petal, s: [rr(0.09, 0.17), rr(0.08, 0.15)], r: R() * TAU, vr: rr(-7, 7), c: o.c || (R() < 0.6 ? C.petal : C.paper), k: 1.1, a: 1, add: 0.05, heat: 0.2, life: rr(0.6, 1.25), out: 0.3 }; }); }
  drops(x, h, y, c, n = 8, o = {}) { this.fx.many(n, () => { const a = o.a != null ? o.a + rr(-1, 1) * 0.7 : R() * TAU, s = rr(1, 4) * (o.k || 1); return { x, y: h, z: y, vx: cos(a) * s, vz: sin(a) * s, vy: rr(1.4, 4.6) * (o.k || 1), g: 13, dr: 0.8, f: F.drop, m: 2, s: [rr(0.08, 0.17) * (o.s || 1), 0.05], h: 0.6, c, k: o.gl ?? 1.1, add: o.add ?? 0.25, heat: 0.6, life: rr(0.35, 0.7), out: 0.3 }; }); }
  splash(x, y, r, o = {}) { const c = o.c || C.foam; this.fx.put({ x, y: 0.05, z: y, f: F.foam, m: 1, s: [r * 0.3, r], se: 2, c, k: 0.9, a: 0.9, add: 0, heat: 0.3, life: 0.6, in: 0.02, out: 0.6, r: R() * TAU, z0: 0.02 }); this.fx.many(4, (t, i) => ({ x: x + cos(t * TAU) * r * 0.35, y: 0.45 * r * 0.5, z: y + sin(t * TAU) * r * 0.35, f: F.crown, m: 3, s: [r * 0.22, r * 0.52], w: 1, c, k: 0.95, a: 0.8, add: 0, heat: 0.3, life: 0.42, se: 2, out: 0.6, in: 0.02 })); this.drops(x, 0.4, y, c, 10 * (o.n || 1), { k: 0.9 + r * 0.15 }); }
  crack(x, y, r, c = GOLD, life = 1.6) { // split ground: white hot for a blink, then its own colour cooling in a dark cut
    const f = R() < 0.5 ? F.crack : F.crack2, a = R() * TAU, m = this.v.map; this.mark(x, y, r, f, [0.02, 0.015, 0.02], life * 1.7, { r: a, a: 0.9, from: 0.6 }); const o = { x, y: 0.045, z: y, f, m: 1, s: [r * 0.6, r], se: 2, in: 0.01, r: a, z0: 0.02 };
    this.fx.put({ ...o, c: full(c), k: m ? 1.5 : 1.1, a: 0.95, life: life * 0.62, out: 0.95, heat: m ? 0.5 : 0.4, add: m ? 0.75 : 0.6 }); this.fx.put({ ...o, y: 0.047, c, k: m ? 2.2 : 1.35, a: 0.9, life: life * 0.2, out: 0.9, heat: 1, add: 1 });
  }
  slashAt(x, h, y, a, c, r = 1, o = {}) {
    if (o.m === 1) return void this.cut(x - cos(a) * r * 0.5, h, y - sin(a) * r * 0.5, a, r * 1.5, c, { life: (o.life ?? 0.2) * 1.5, span: 3.4 });
    const q = r * 1.75, lean = o.lean ?? rr(0.35, 1.05) * (R() < 0.5 ? -1 : 1), dark = o.add === 0; this.cut(x - cos(a) * q * 0.72, h - 0.1, y - sin(a) * q * 0.72, a, q, c, { life: (o.life ?? 0.2) * 1.55, lean, side: R() < 0.5 ? -1 : 1, span: 2.3, heat: dark ? 0.1 : 1, a: dark ? 0.9 : 1, wait: o.wait });
  }
  // the small star of a hit landing
  hit(x, h, y, c, k = 1, dark = 0) { const f = full(c); this.burst(x, y, 1.05 * k, c, { h, face: 1, life: 0.26, ex: 0.35 }); this.fx.put({ x, y: h, z: y, f: F.star, s: [0.5 * k, 1.5 * k], se: 2, c: f, k: 1.8, life: 0.16, in: 0.01, out: 0.75, r: R() * TAU, z0: 0.7 }); this.flash(x, h, y, f, 0.8 * k, 0.15); this.sparks(x, h, y, c, 9 * k, { sp: 7 * Math.sqrt(k), s: 1.45, life: 1.3 }); }

  // ---- once
  on(e) {
    const v = this.v, fx = this.fx, S = v.S, f = this[(e.k === 'fx' ? 'x_' + e.f : 'e_' + e.k)];
    v.snd(e, e.x, e.y); if (f) { if (e.x != null && !this.seen(e.x, e.y) && e.k !== 'tower' && e.k !== 'win') return; f.call(this, e, v, fx, S); }
  }
  tint(id) { const e = this.E(id); return e && e.k === K.HERO ? TRAIL[e.h] : { a: C.white, b: C.amber, k: 0 }; }
  e_atk(e, v) {
    const n = this.E(e.u); if (!n || !n.body || n.dead) return; const b = n.body;
    if (n.k === K.HERO || b instanceof Body) {
      const M = b.M.atk; if (!M) return; const c = M[e.n % M.length], w = Math.max(3, e.w); b.play(c, { r: (c.hit * c.d * 30) / w, blend: 0.06 }); n.idle = 0;
      if (n.k === K.HERO && ![0, 1, 15, 21].includes(n.h)) { this.sweep(n, 0.12 * (w / 10), (w / 30) + 0.12, HERO[n.h].kind === 'Ranged' ? 0.5 : 1); if (HERO[n.h].kind !== 'Ranged') this.swing(n, e, w / 30); }
    } else if (b.play) b.play(n.k === K.MON && n.n === MON.BOSS ? 'bite' : 'bite', (e.w / 30) / 0.44);
    if (n.k === K.HERO && this.sweepH?.has(n.h)) return;
  }
  // the cut itself, laid out flat so it reads from above; every fighter's own shape
  swing(n, e, T) {
    const id = n.id, side = e.n & 1 ? -1 : 1; this.fx.after(Math.max(0, T - 0.045), () => {
      const m = this.E(id), t = this.E(e.tg); if (!m || m.dead || !m.on) return; const x = m.sx ?? m.x, y = m.sy ?? m.y, a = t ? Math.atan2(t.y - y, t.x - x) : m.f ?? 0, C1 = TRAIL[m.h], fx = this.fx, dx = cos(a), dy = sin(a);
      const arc = (r, h, o = {}) => { const thin = o.f === F.arc, q = r * 1.42, sd = o.side ?? side, dark = o.add === 0; this.cut(x + dx * (o.d ?? 0.0), h + 0.18, y + dy * (o.d ?? 0.0), a + (o.r ?? 0), q, o.c || C1.a, { w: q * (thin ? 0.34 : 0.5), side: sd, span: o.span ?? 2.7, lean: o.lean ?? sd * 0.16, a: (o.a ?? 1) * (dark ? 0.9 : 1), life: (o.life ?? 0.22) * 1.5, wait: o.wait, heat: dark ? 0.12 : 1, c2: o.c2 || (o.c ? null : deep(C1.k === 3 ? C1.b : mix(C1.a, C1.b, 0.7), 0.75)) }); };
      switch (m.h) {
        case 2: arc(1.9, 0.75); arc(1.75, 0.7, { c: C.blood, add: 0, k: 1, a: 0.8, wait: 0.03 }); break; // a felling axe: wide and heavy
        case 3: fx.put({ x: x + dx * 1.15, y: 0.75, z: y + dy * 1.15, f: F.wave, s: [0.35, 0.95], se: 2, c: C1.a, k: 1.4, life: 0.2, r: R() * 6, z0: 0.7 }); this.dust(x + dx * 1.2, y + dy * 1.2, 3, { k: 1.3 }); break; // stone fists: a blunt knock
        case 4: arc(1.95, 0.8, { f: F.arc, v: 7 }); this.drops(x + dx * 1.2, 0.8, y + dy * 1.2, C.sea, 4, { a: a + side * 0.6, k: 0.8 }); break; // a rod's whip, wet
        case 5: arc(1.5, 0.8, { c: C.ink, add: 0, k: 1, heat: 0, a: 0.95, life: 0.28 }); arc(1.45, 0.86, { f: F.arc, c: C.silver, side: -side, wait: 0.02 }); break; // two sickles, one dark, one bright
        case 6: arc(1.7, 0.75, { c: C.brass }); this.sparks(x + dx * 1.3, 0.8, y + dy * 1.3, C.volt, 5, { a, w: 1, sp: 5 }); break; // a wrench that throws sparks
        case 8: arc(1.85, 0.8, { f: F.arc, k: 1.7, v: 9, life: 0.18 }); arc(1.6, 0.84, { f: F.arc, c: C1.b, k: 1.2, v: 7, wait: 0.025, a: 0.85 }); break; // a katana: thin, long, gone; red behind it
        case 10: arc(1.9, 0.7, { r: 0 }); this.ring(x + dx * 1.4, y + dy * 1.4, 1.0, C1.b, 0.28, { a: 0.7 }); this.dust(x + dx * 1.4, y + dy * 1.4, 3); break; // a war maul
        default: this.swing2(m, e, x, y, a, dx, dy, side, arc);
      }
    });
  }
  // a weapon's path while it is swung
  sweep(n, from, to, a = 1) {
    if (!n.arms || !n.arms.length) return; const T = TRAIL[n.h], fx = this.fx, arm = n.arms; n.trN = (n.trN || 0) + 1; const id = n.trN;
    fx.after(from, () => {
      if (n.trN !== id || n.dead || !n.o.visible) return;
      for (const m of arm) { const p = new V3(), q = new V3(), hu = n.rig === 'human'; const t = fx.trail((o) => { if (n.trN !== id || n.dead || !n.on) { t.on = false; return false; } m.b.updateWorldMatrix(true, false); q.copy(m.t).multiplyScalar(hu ? 0.55 : 0.34).applyMatrix4(m.b.matrixWorld); p.copy(m.t).multiplyScalar(1.12).applyMatrix4(m.b.matrixWorld); o[0] = q.x; o[1] = q.y; o[2] = q.z; o[3] = p.x; o[4] = p.y; o[5] = p.z; return true; }, T.a, { kind: T.k, a: (hu ? 0.7 : 0.85) * a, life: 0.17 }); fx.after(Math.max(0.05, to - from), () => (t.on = false)); }
    });
  }
  e_cast(e, v, fx) {
    const n = this.E(e.u); if (!n || n.dead || !(n.body instanceof Body)) return; const c = n.body.M.sk[e.s - 1]; if (!c) return; n.idle = 0;
    const T = e.T; n.body.play(c, { r: T <= 2 ? 1.25 : (c.hit * c.d * 30) / T, solid: true, blend: 0.05 }); if (T <= 2) n.body.act.t = c.hit * c.d * 0.75; n.mode = '';
    if ([2, 5, 6, 8, 10, 7, 12, 14, 17, 19, 20].includes(n.h)) this.sweep(n, Math.max(0, T / 30 - 0.14), T / 30 + 0.16);
    const t = TRAIL[n.h]; if (T > 3) { const y = 1.0; fx.many(5, () => { const a = R() * TAU, r = rr(0.6, 1.1); return { x: e.x + cos(a) * r, y: rr(0.3, 1.6), z: e.y + sin(a) * r, vx: -cos(a) * r * 3.4, vz: -sin(a) * r * 3.4, vy: 0.3, f: F.ember, s: [0.05, 0.02], c: t.k === 3 ? t.b : t.a, k: 1.6, life: 0.24 }; }); }
    const cc = t.k === 3 ? t.b : t.a, me = this.at(n);
    if (e.s === 2) { const L = Math.max(0.55, T / 30 + 0.25); this.pillar(0, 0, 0.95, 4.2, cc, { life: L, fol: me, a: 0.75, heat: 0.6 }); this.coil(0, 0, 0.95, 2.3, cc, { life: L, fol: me, w: 0.6, span: 11 }); this.burst(e.x, e.y, 2.3, cc, { life: L, a: 0.7, ex: 0.1, heat: 0.55 }); fx.put({ x: 0, y: 0.06, z: 0, fol: me, f: F.rune, m: 1, s: [1.1, 1.75], se: 2, c: full(cc), k: 1.5, a: 0.9, life: L, vr: 1.6, out: 0.4 }); fx.light(e.x, 1.4, e.y, cc, 8, 8, L); }
    else { this.burst(e.x, e.y, 1.25, cc, { life: 0.4, a: 0.55 }); this.coil(0, 0, 0.72, 1.5, cc, { life: 0.42, fol: me, w: 0.42, span: 8, a: 0.8 }); }
  }
  e_halt(e) { const n = this.E(e.u); if (n && n.body instanceof Body && !n.dead) { n.trN = (n.trN || 0) + 1; n.body.stop(0.12); } }
  e_hit(e, v, fx) { // steel meets something
    const by = this.E(e.by), t = this.E(e.u); if (!t) return; const h = Math.min(1.2, t.k === K.HERO ? 1.0 : t.k === K.TOWER || t.k === K.CORE ? 1.1 : 0.7); const gap = by ? Math.hypot(by.x - e.x, by.y - e.y) : 0, q = gap > 0.01 ? Math.min(0.25, 0.42 / gap) : 0, x = by ? e.x + (by.x - e.x) * q : e.x, y = by ? e.y + (by.y - e.y) * q : e.y;
    if (by && by.k === K.HERO) {
      const T = TRAIL[by.h], a = Math.atan2(e.y - by.y, e.x - by.x); const build = t.k === K.TOWER || t.k === K.CORE;
      if (e.p) this.land(by.h, x, h, y, a, T);
      else if (by.h === 3) { this.hit(x, h, y, T.a, 1.35); this.chips(x, y, 3, { h: 0.8, k: 0.6, s: 0.7 }); this.dust(x, y, 3); } else if (T.k === 3) { this.slashAt(x, h, y, a, C.silver, 0.95); this.slashAt(x, h, y, a, C.ink, 1.1, { add: 0, k: 1, life: 0.26 }); this.fx.many(4, () => ({ x, y: h, z: y, vx: rr(-2, 2), vz: rr(-2, 2), vy: rr(0.5, 2.4), g: 3, dr: 2, f: F.feather, s: [0.13, 0.12], r: R() * TAU, vr: rr(-5, 5), c: C.crow, add: 0, heat: 0.05, life: rr(0.4, 0.8) })); }
      else { this.slashAt(x, h, y, a, T.a, 0.95); this.hit(x, h, y, T.a, 1.05); }
      if (build) this.chips(x, y, 2, { h: 0.9, k: 0.7, s: 0.8 }); else if (by.h === 2 || by.h === 8 || by.h === 5 || by.h === 17 || by.h === 20 || by.h === 14) this.drops(x, h, y, C.blood, 4, { a, s: 0.8, add: 0, gl: 1 });
      if (by.id === v.my || t.id === v.my) { fx.kick(0.2 + (by.h === 3 || by.h === 10 || by.h === 2 ? 0.12 : 0), cos(a), sin(a)); if (t.k === K.HERO) v.stop = 0.045; }
    } else { this.flash(x, h, y, C.white, 0.35, 0.09); this.sparks(x, h, y, C.white, 3, { sp: 3.4, s: 0.7 }); }
  }
  // a skill landing on someone: every hero's weapon leaves its own kind of blow
  blow(h, x, z, y, a, T, k) {
    const fx = this.fx, X = (r, c, o = {}) => { this.cut(x - cos(a) * r * 0.75, z - 0.1, y - sin(a) * r * 0.75, a, r, c, { span: 2.4, lean: 0.75, life: 0.36, ...o }); };
    switch (h) {
      case 2: X(2.2 * k, T.a, { lean: 1.15, w: 1.15 * k }); this.hit(x, z, y, T.a, 0.9 * k); this.chips(x, y, 5, { h: 0.8, k: 0.9 }); break; // an axe: one heavy bite
      case 5: X(1.9 * k, C.silver, { lean: 0.8 }); X(2.1 * k, C.ink, { lean: -0.8, side: -1, wait: 0.05, heat: 0.1, c2: [0.02, 0.015, 0.04] }); fx.many(6, () => ({ x, y: z, z: y, vx: rr(-3, 3), vz: rr(-3, 3), vy: rr(0.5, 3), g: 3, dr: 2, f: F.feather, s: [0.18, 0.14], r: R() * TAU, vr: rr(-5, 5), c: C.crow, add: 0, heat: 0.05, life: rr(0.5, 0.9) })); this.flash(x, z, y, C.silver, 0.8 * k, 0.14); break;
      case 8: X(2.0 * k, T.a, { lean: 0.95, w: 0.7 }); X(2.0 * k, T.a, { lean: -0.55, side: -1, wait: 0.06, w: 0.7 }); this.flash(x, z, y, T.a, 1.0 * k, 0.15); this.sparks(x, z, y, C.silver, 8, { a, w: 1, sp: 9, s: 1.3 }); break;
      case 14: fx.sh.put(SH.beam, { x: x - cos(a) * 1.5, h: z, y: y - sin(a) * 1.5, way: a, r: 3.6 * k, w: 0.42 * k, c: full(T.a), c2: deep(T.b), life: 0.26 }); this.hit(x, z, y, T.a, k); break; // a spear goes through
      case 17: for (let i = -1; i < 2; i++) X((1.75 + i * 0.34) * k, T.a, { lean: 0.9, w: 0.3, wait: 0.02 * (i + 1) }); this.flash(x, z, y, T.b, 0.9 * k, 0.15); this.sparks(x, z, y, T.b, 8, { sp: 7, s: 1.2 }); break; // claws
      case 20: X(1.8 * k, C.red, { lean: 1.2, w: 0.42 }); X(1.8 * k, C.red, { lean: 0.2, side: -1, wait: 0.05, w: 0.42 }); this.drops(x, z, y, C.blood, 8, { a, s: 1.1, add: 0, gl: 1 }); this.flash(x, z, y, C.red, 0.8 * k, 0.14); break;
      case 3: case 10: this.hit(x, z, y, T.a, k); this.burst(x, y, 1.7 * k, h === 3 ? C.amber : T.b, { life: 0.5 }); this.chips(x, y, 6, { k: 1.1 }); this.dust(x, y, 7, { k: 1.6 }); break; // stone and maul shake the ground
      case 6: case 11: { const c = h === 6 ? C.volt : ELEC; this.hit(x, z, y, c, 0.9 * k); for (let i = 0; i < 4; i++) { const b = R() * TAU, r = rr(0.8, 1.5) * k; this.zap(x, z, y, x + cos(b) * r, rr(0.05, 1.7), y + sin(b) * r, c, 0.2, 0.07); } break; }
      case 0: case 1: fx.sh.put(SH.beam, { x: x - cos(a) * 0.9, h: z, y: y - sin(a) * 0.9, way: a, r: 2.6 * k, w: 0.3 * k, c: full(T.a), c2: deep(T.b), life: 0.24 }); this.land(h, x, z, y, a, T, 0.95 * k); break;
      case 7: this.land(h, x, z, y, a, T, 0.8 * k); this.petals(x, y, 1.1, 12); this.burst(x, y, 1.6 * k, C.petal, { life: 0.55 }); break;
      case 4: case 12: case 18: this.splash(x, y, 1.0 * k); this.burst(x, y, 1.6 * k, T.a, { life: 0.5, soft: 1 }); this.flash(x, z, y, T.a, 0.9 * k, 0.15); this.drops(x, z, y, T.a, 10, { a, k: 1.1 }); break;
      case 9: this.land(h, x, z, y, a, T, 0.8 * k); X(1.7 * k, C.ink, { lean: 0.5, w: 0.9, heat: 0.05, c2: [0.02, 0.02, 0.05] }); break; // a wet brush across them
      case 16: case 21: this.land(h, x, z, y, a, T, 0.95 * k); this.shards(x, z, y, 8, T.a, { k: 1.15, s: 1.4 }); break;
      default: this.land(h, x, z, y, a, T, k);
    }
  }
  // a shot arriving: it breaks into whatever it was made of
  land(h, x, z, y, a, T, k = 0.8) {
    const fx = this.fx; this.hit(x, z, y, T.k === 3 ? mix(T.b, C.silver, 0.3) : T.a, k);
    if (h === 7) this.petals(x, y, 0.8, 6); else if (h === 9) { this.drops(x, z, y, C.inkb, 7, { a, add: 0, gl: 0.6, s: 1.1 }); this.mark(x + cos(a) * 0.4, y + sin(a) * 0.4, 0.42, R() < 0.5 ? F.ink : F.ink2, C.ink, 1.1, { a: 0.8, from: 0.4, ero: 0.9 }); }
    else if (h === 13) { this.snow(x, y, 0.3, 7); this.ribbons(x, y, 4); } else if (h === 15) fx.many(5, () => ({ x, y: z, z: y, vx: cos(a) * rr(0.5, 3) + rr(-1.4, 1.4), vz: sin(a) * rr(0.5, 3) + rr(-1.4, 1.4), vy: rr(0.8, 3), g: 6, dr: 1.6, f: F.paper, s: [rr(0.08, 0.14), 0.06], r: R() * TAU, vr: rr(-12, 12), c: T.a, k: 1.1, add: 0.05, heat: 0.2, life: rr(0.4, 0.7) }));
    else if (h === 16 || h === 21) { this.shards(x, z, y, 7, T.a, { a, k: 0.8 }); h === 16 && this.snow(x, y, 0.3, 4); } else if (h === 18) this.drops(x, z, y, T.a, 9, { a, k: 0.9 }); else { this.streak(x, z, y, a, T.a, 1.3); this.sparks(x, z, y, T.a, 5, { a, w: 0.5, sp: 8 }); if (h === 1) this.chips(x, y, 2, { h: z, k: 0.6, s: 0.7 }); }
  }
  e_dmg(e, v) { const n = this.E(e.u); if (!n) return;
    if (!e.b && !e.d && e.by && this.seen(e.x, e.y)) { const by = this.E(e.by), t = v.time; if (by && by.k === K.HERO && !(t - n.blown < 0.14)) { n.blown = t; const a = Math.atan2(e.y - by.y, e.x - by.x), k = n.k === K.HERO ? Math.min(1.45, 0.85 + e.v / 1100) : 0.7; this.blow(by.h, e.x - cos(a) * 0.15, n.k === K.HERO ? 1 : 0.7, e.y - sin(a) * 0.15, a, TRAIL[by.h], k); } }
    if (!e.d) { n.flash = Math.max(n.flash, n.k === K.HERO ? 0.55 : n.k === K.TOWER || n.k === K.CORE ? 0.16 : 0.75); if (n.body) n.body.flinch = 1; } if (e.c && this.seen(e.x, e.y)) { this.fx.put({ x: e.x, y: 1.2, z: e.y, f: F.star, s: [0.3, 1.2], se: 2, c: GOLD, k: 1.8, life: 0.2, r: R(), z0: 0.8 }); this.sparks(e.x, 1.0, e.y, GOLD, 6, { sp: 7 }); } v.num(e, n); }
  e_fire() {}
  e_die(e, v, fx) { const n = this.E(e.u); const x = e.x, y = e.y; if (e.kk === K.HERO) { fx.light(x, 1.5, y, C.white, 8, 7, 0.5); this.ring(x, y, 2.6, [1, 0.35, 0.25], 0.7); this.puff(x, y, C.dark, 8, { a: 0.5 }); fx.many(16, () => { const a = R() * TAU, r = rr(0, 0.6); return { x: x + cos(a) * r, y: rr(0.2, 1), z: y + sin(a) * r, vy: rr(1, 3.2), vx: rr(-0.4, 0.4), vz: rr(-0.4, 0.4), f: F.ember, s: [rr(0.05, 0.1), 0.02], c: GOLD, k: 1.8, life: rr(0.8, 1.8), wait: rr(0.4, 1.2) }; }); if (n && n.id === v.my) fx.kick(0.6); } else if (e.kk !== K.TOWER && e.kk !== K.CORE) fx.many(8, () => ({ x: x + rr(-0.4, 0.4), y: rr(0.2, 0.8), z: y + rr(-0.4, 0.4), vy: rr(0.6, 1.8), f: F.ember, s: [0.06, 0.02], c: C.amber, k: 1.5, life: rr(0.5, 1), wait: rr(0.5, 0.9) })); }
  e_gold(e, v, fx) { if (e.u !== v.my || !e.l) return; for (let i = 0; i < 3; i++) this.pop('coin', e.x, 0.6, e.y, { vx: rr(-1.6, 1.6), vz: rr(-1.6, 1.6), vy: rr(3.4, 5.4), s: 0.95, life: 0.55 + i * 0.06, fn: () => {} }); v.num(e); this.fx.put({ x: e.x, y: 0.8, z: e.y, f: F.star, s: [0.15, 0.6], c: GOLD, k: 1.6, life: 0.25, z0: 0.5 }); }
  e_level(e, v, fx) { const n = this.E(e.u); if (!n) return; const p = { get x() { return n.sx ?? n.x; }, get z() { return n.sy ?? n.y; } }; fx.put({ x: 0, y: 2.2, z: 0, fol: p, f: F.shaft, m: 3, s: [0.9, 1.15], h: 2.4, c: GOLD, k: 1.5, life: 0.9, in: 0.12, out: 0.5 }); fx.put({ x: 0, y: 0.06, z: 0, fol: p, f: F.rune, m: 1, s: [0.7, 1.7], se: 2, c: GOLD, k: 1.6, life: 0.95, r: 0, vr: 1.2, out: 0.5 }); fx.many(14, () => { const a = R() * TAU, r = rr(0.4, 0.9); return { x: cos(a) * r, y: 0.1, z: sin(a) * r, fol: p, vy: rr(1.5, 4), f: F.ember, s: [0.07, 0.02], c: GOLD, k: 2, life: rr(0.5, 1), wait: R() * 0.3 }; }); fx.light(n.x, 1.5, n.y, GOLD, 7, 6, 0.8); }
  e_heal(e, v, fx) { const n = this.E(e.u); if (!n || n.k !== K.HERO || !n.on || e.v < 40) return; fx.many(5, () => ({ x: n.sx + rr(-0.5, 0.5), y: rr(0.3, 1.1), z: n.sy + rr(-0.4, 0.4), vy: rr(0.9, 1.7), f: F.plus, s: [rr(0.09, 0.16), 0.06], c: C.heal, k: 1.4, life: rr(0.5, 0.9), wait: R() * 0.2 })); v.num(e, n); }
  e_shield(e, v, fx) { const n = this.E(e.u); if (!n || !n.on) return; fx.put({ x: n.sx, y: 0.95, z: n.sy, f: F.bubble, s: [1.5, 1.17], se: 2, c: C.steel, k: 0.75, a: 0.6, life: 0.28, z0: 0.6 }); }
  e_plate(e) { this.chips(e.x, e.y, 6, { h: 1.6 }); this.sparks(e.x, 1.6, e.y, GOLD, 10); }
  e_blink(e, v, fx) { const n = this.E(e.u); const T = n && n.k === K.HERO ? TRAIL[n.h] : { a: GOLD }; const c = T.k === 3 ? C.silver : T.a; for (const [x, y] of [[e.x, e.y], [e.x2, e.y2]]) { this.ring(x, y, 1.3, c, 0.35); fx.put({ x, y: 1, z: y, f: F.star, s: [0.4, 1.7], c, k: 1.6, life: 0.22, z0: 0.6 }); } fx.rope({ x: e.x, y: 0.9, z: e.y, x2: e.x2, y2: 0.9, z2: e.y2, w: 0.35, c, kind: 1, life: 0.22, taper: 1 }); if (n?.body?.sp) n.body.sp.reset(); }
  e_reap(e, v, fx) { this.ring(e.x, e.y, 1.6, C.red, 0.5); this.slashAt(e.x, 1, e.y, 0, C.red, 1.6, { life: 0.3 }); this.flash(e.x, 1, e.y, C.red, 1.4, 0.25); fx.light(e.x, 1.4, e.y, C.red, 7, 6, 0.4); }
  e_cull(e, v, fx) { this.slashAt(e.x, 0.9, e.y, 0, GOLD, 1.4, { life: 0.28 }); fx.rope({ x: e.x + 0.3, y: 9, z: e.y - 0.4, x2: e.x, y2: 0.3, z2: e.y, w: 0.22, c: GOLD, kind: 1, jag: 0.8, life: 0.25 }); this.ring(e.x, e.y, 1.4, GOLD, 0.4); }
  e_spell(e, v, fx) { const n = this.E(e.u); if (!n) return; const p = { get x() { return n.sx ?? n.x; }, get z() { return n.sy ?? n.y; } }; const c = [GOLD, hex('#bff0ff'), C.heal, C.white, C.steel, C.red, C.red, GOLD][e.v] || GOLD; fx.put({ x: 0, y: 0.06, z: 0, fol: p, f: F.rune, m: 1, s: [0.6, 1.5], se: 2, c, k: 1.4, life: 0.55, vr: 2, out: 0.5 }); if (e.v === 1) fx.many(8, () => ({ x: rr(-0.5, 0.5), y: rr(0.3, 1.4), z: rr(-0.5, 0.5), fol: p, f: F.wind, s: [0.5, 0.9], c, a: 0.6, life: 0.4, wait: R() * 0.5, r: R() })); }
  e_use(e, v) { this.e_spell({ u: e.u, v: 0 }, v, this.fx); }
  e_homed(e, v, fx) { fx.put({ x: e.x, y: 3, z: e.y, f: F.shaft, m: 3, s: [1, 1.2], h: 3, c: GOLD, k: 1.7, life: 0.7, out: 0.6 }); this.ring(e.x, e.y, 2, GOLD, 0.5); }
  e_rise(e, v, fx) { const n = this.E(e.u); if (n) this.e_homed({ x: n.x, y: n.y }, v, fx); }
  e_tshot(e, v, fx) { const n = this.E(e.u); if (!n || !n.on) return; const h = v.L.tip ? v.L.tip[+(n.k === K.CORE)] : n.k === K.CORE ? 2.9 : 3.7, c = hex(n.team); fx.put({ x: n.x, y: h, z: n.y, f: F.star, s: [0.8, 2.2], c, k: 2, life: 0.2, z0: 0.8 }); this.flash(n.x, h, n.y, c, 1.3, 0.16); fx.light(n.x, h - 0.6, n.y, c, 9, 7, 0.25); }
  e_thit(e, v, fx) { const c = e.c || C.amber; this.hit(e.x, 0.9, e.y, c, 1.5); this.ring(e.x, e.y, 1.3, c, 0.3); fx.light(e.x, 1.2, e.y, c, 6, 5, 0.22); if (e.u === v.my) fx.kick(0.5); }
  e_slam(e, v, fx) { this.crack(e.x, e.y, e.r * 0.95, C.fire, 1.8); this.ring(e.x, e.y, e.r * 1.15, C.amber, 0.5); this.dust(e.x, e.y, 14, { r: e.r * 0.6, k: 2, s: 1.6 }); this.chips(e.x, e.y, 10, { k: 1.2, s: 1.4 }); fx.kick(0.7); fx.light(e.x, 1, e.y, C.fire, 10, 8, 0.4); }
  e_slamup(e, v) { const n = this.E(e.u); n?.body?.play?.('slam', e.T / 30 / 0.55); (this.slams ||= []).push({ x: e.x, y: e.y, r: e.r, t: 0, T: e.T / 30 }); }
  e_pounce(e) { this.E(e.u)?.body?.play?.('hop', 0.36); }
  e_bite(e) { this.fx.put({ x: e.x, y: 0.7, z: e.y, f: F.claw, s: [0.4, 0.7], c: C.white, k: 1.5, life: 0.2, r: rr(-0.5, 0.5), z0: 0.6 }); this.drops(e.x, 0.7, e.y, C.blood, 3, { add: 0, s: 0.8 }); }
  e_petgone(e) { this.puff(e.x, e.y, e.n === 'coil' ? C.volt : this.dustC(), 6, { a: 0.5 }); if (e.n !== 'bear') this.chips(e.x, e.y, 4); }
  e_clunk(e) { this.sparks(e.x, 0.9, e.y, C.white, 6); this.chips(e.x, e.y, 2, { h: 0.8, k: 0.6 }); }
  e_bolt(e, v, fx) { this.zap(e.x, 9, e.y, e.x, 0.2, e.y, C.volt, 0.28); this.ring(e.x, e.y, 1.3, C.volt, 0.3); this.flash(e.x, 0.7, e.y, C.volt, 1.1); fx.light(e.x, 1.5, e.y, C.volt, 8, 6, 0.25); }
  e_arc(e) { this.zap(e.x, 1, e.y, e.x2, 0.9, e.y2, C.volt, 0.2); this.sparks(e.x2, 0.9, e.y2, C.volt, 5); }
  e_snip(e) { this.slashAt(e.x, 1, e.y, 0, C.silver, 1.2); this.hit(e.x, 1, e.y, C.silver, 1.2); }
  zap(x, h, y, x2, h2, y2, c, life = 0.2, w = 0.07) { const o = { x, y: h, z: y, x2, y2: h2, z2: y2, c, kind: 1, jag: 0.55, life, n: 14 }; this.fx.rope({ ...o, w: w * 2.6, a: 0.5 }); this.fx.rope({ ...o, w: w * 1.1, jag: 0.4 }); }
  e_tower(e, v, fx) {
    const x = e.x, y = e.y; for (const n of v.ents.values()) if ((n.k === K.TOWER || n.k === K.CORE) && Math.abs(n.x - x) < 0.5 && Math.abs(n.y - y) < 0.5) { n.fall = 0.001; n.u.uGlow.value = 0.15; }
    fx.kick(1.1); fx.light(x, 2, y, C.fire, 16, 12, 1.1); this.ring(x, y, 5, C.amber, 0.8); this.flash(x, 1.8, y, C.amber, 4, 0.35); this.crack(x, y, 3, C.fire, 3);
    for (let i = 0; i < 3; i++) fx.after(i * 0.16, () => { this.dust(x, y, 16, { r: 1.2, k: 2.6, s: 2.6, life: 1.6 }); this.chips(x, y, 12, { h: 2.4 - i * 0.7, k: 1.25, s: 2.1 }); this.puff(x, y, this.dustC(), 8, { s: 1.8, a: 0.6, life: 1.6 }); });
    fx.many(26, () => ({ x: x + rr(-1, 1), y: rr(0.4, 3), z: y + rr(-1, 1), vx: rr(-2, 2), vz: rr(-2, 2), vy: rr(1, 5), dr: 1.2, f: F.ember, s: [rr(0.06, 0.13), 0.02], c: C.fire, c2: C.red, k: 2.2, life: rr(0.8, 2.2) }));
  }
  e_bossdown(e, v, fx) { fx.kick(0.9); }
  e_buff(e, v, fx) { const n = this.E(e.u); if (!n) return; const c = e.v === MON.TIDE ? C.sea : e.v === MON.EMBER ? C.fire : GOLD; this.ring(n.x, n.y, 1.8, c, 0.6); fx.put({ x: n.x, y: 1.8, z: n.y, f: F.shaft, m: 3, s: [0.8, 1], h: 2, c, k: 1.4, life: 0.6 }); }
  e_dawned(e, v, fx) { const n = this.E(e.u); if (n) { this.e_homed({ x: n.x, y: n.y }, v, fx); this.ring(n.x, n.y, 3, GOLD, 0.7); } }
  e_learn() {}
  rise(u) { this.dust(u.x, u.y, 8, { r: 0.5, s: 1.2 }); if (u.n !== 'coil') this.chips(u.x, u.y, 5); }

  // ---- heroes' own
  x_puff(e) { this.puff(e.x, e.y, e.c === 'dark' ? C.dark : C.smoke, 14); this.fx.many(6, () => ({ x: e.x, y: 1, z: e.y, vx: rr(-2, 2), vz: rr(-2, 2), vy: rr(0, 2), g: 2, f: F.spark, m: 2, s: [0.12, 0.04], h: 0.25, c: GOLD, k: 1.6, life: 0.4 })); }
  x_broad(e, v) { this.hit(e.x, 1, e.y, GOLD, 1.6); this.ring(e.x, e.y, 1.1, GOLD, 0.25); }
  x_longhit(e, v, fx) { const a = Math.atan2(e.dy, e.dx); this.hit(e.x, 1, e.y, GOLD, 2.2); this.ring(e.x, e.y, 2.6, GOLD, 0.45); this.sparks(e.x, 1, e.y, GOLD, 24, { a, w: 0.5, sp: 13 }); fx.put({ x: e.x, y: 1, z: e.y, f: F.star, s: [1, 3.4], c: C.white, k: 1.8, life: 0.25, z0: 1 }); fx.light(e.x, 1.3, e.y, GOLD, 12, 8, 0.4); fx.kick(0.7, cos(a), sin(a)); v.stop = 0.07; }
  x_boulder(e, v, fx) { this.lob('boulder', e, e.T / 30, 3.2, 1); }
  // a thing thrown in an arc to a spot
  lob(name, e, T, top, s, o = {}) { const m = this.bit(name, o.t ?? 2), p = { m, t: 0, life: T, s, lob: [e.x, e.y, e.x2, e.y2, top], rx: o.rx ?? 7, ry: o.ry ?? 3, rz: o.rz ?? 0, end: o.end, grow: o.grow, trail: o.trail }; m.position.set(e.x, 1.2, e.y); m.scale.setScalar(s); this.pops.push(p); return p; }
  x_boulderhit(e, v, fx) { this.crack(e.x, e.y, e.r * 1.15, C.amber, 1.4); this.ring(e.x, e.y, e.r * 1.25, hex('#ffd9a0'), 0.4); this.dust(e.x, e.y, 12, { r: e.r * 0.5, k: 2, s: 1.4 }); this.chips(e.x, e.y, 9, { k: 1.1, s: 1.3 }); fx.kick(0.45); }
  x_nethit(e) { this.dust(e.x, e.y, 4); this.sparks(e.x, 0.8, e.y, C.white, 5); }
  x_slidehit(e, v, fx) { this.hit(e.x, 0.9, e.y, C.amber, 1.5); this.chips(e.x, e.y, 6); this.dust(e.x, e.y, 6, { s: 1.4 }); fx.kick(0.4); }
  x_toss(e, v) { if (e.w === 'gift') return void this.lob('gift', e, e.T / 30, 2.2, 1.35, { rx: 6, ry: 4, t: this.near(e.x, e.y, 13)?.t ?? 2 }); const n = { trap: 'trap', gill: 'gillnet', pot: 'pot' }[e.w]; this.lob(n, e, e.T / 30, e.w === 'gill' ? 2.6 : 1.8, e.w === 'gill' ? 0.6 : 1, { rx: e.w === 'gill' ? 0 : 9, ry: e.w === 'gill' ? 6 : 2, grow: e.w === 'gill' ? 1.6 : 0 }); }
  x_trapsnap(e, v, fx) { this.hit(e.x, 0.4, e.y, C.fire, 1.3); this.ring(e.x, e.y, 1.6, C.amber, 0.4); this.dust(e.x, e.y, 6); this.sparks(e.x, 0.3, e.y, GOLD, 12, { sp: 7 }); fx.kick(0.35); }
  x_bash(e, v, fx) { this.hit(e.x, 1, e.y, C.white, 1.9); this.ring(e.x, e.y, 1.7, C.amber, 0.35); this.dust(e.x, e.y, 6); fx.kick(0.55); v.stop = 0.05; }
  x_roar(e, v, fx) { for (let i = 0; i < 3; i++) this.ring(e.x, e.y, 2.4 + i * 0.8, C.amber, 0.5, { wait: i * 0.1, a: 0.7 }); this.puff(e.x, e.y, this.dustC(), 8, { a: 0.5 }); const n = { x: e.x, y: e.y }; this.chips(e.x, e.y, 5); fx.kick(0.5); }
  x_moss(e, v, fx) { this.mark(e.x, e.y, 1.3, F.moss, C.moss, 1.2, { a: 0.9 }); fx.many(10, () => { const a = R() * TAU, r = rr(0.4, 0.9); return { x: e.x + cos(a) * r, y: 0.1, z: e.y + sin(a) * r, vy: rr(0.6, 1.8), f: F.leaf, s: [0.1, 0.07], r: R() * TAU, vr: 3, c: C.leaf, add: 0.05, life: rr(0.6, 1.1) }; }); }
  x_lashhit(e) { this.chips(e.x, e.y, 4); this.dust(e.x, e.y, 5); this.hit(e.x, 0.7, e.y, hex('#c9e07a'), 1.1); }
  x_wallup(e, v, fx) { for (let i = -2; i <= 2; i++) { this.dust(e.x + e.dx * i, e.y + e.dy * i, 4, { s: 1.5, k: 1.4 }); this.chips(e.x + e.dx * i, e.y + e.dy * i, 3); } fx.kick(0.4); }
  x_quake(e, v, fx) { fx.many(9, () => { const a = R() * TAU, r = Math.sqrt(R()) * e.r; return { x: e.x + cos(a) * r, y: 0.2, z: e.y + sin(a) * r, vy: rr(1, 2.4), f: F.smoke, s: [0.3, 0.8], r: R() * 6, c: this.dustC(), a: 0.5, add: 0, ero: 1, life: 0.7 }; }); for (let i = 0; i < 5; i++) { const a = R() * TAU, r = Math.sqrt(R()) * e.r; this.chips(e.x + cos(a) * r, e.y + sin(a) * r, 2, { k: 1, s: 1.3 }); } this.ring(e.x, e.y, e.r, C.amber, 0.4, { a: 0.6 }); fx.kick(0.45); }
  x_lastburst(e, v, fx) { this.crack(e.x, e.y, e.r, C.fire, 2.4); this.ring(e.x, e.y, e.r * 1.25, C.amber, 0.55); this.ring(e.x, e.y, e.r * 0.9, C.white, 0.35); this.dust(e.x, e.y, 24, { r: e.r * 0.7, k: 2.6, s: 2 }); this.chips(e.x, e.y, 22, { k: 1.6, s: 1.8 }); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + rr(-0.2, 0.2), r = e.r * rr(0.45, 0.9); this.spike(e.x + cos(a) * r, e.y + sin(a) * r, a, rr(0.8, 1.35)); } fx.kick(1); fx.light(e.x, 1.4, e.y, C.fire, 16, 11, 0.7); v.stop = 0.06; }
  // rock pushed up out of the ground, gone again
  spike(x, y, a, s = 1, life = 0.9, n = 'rock') { const m = this.bit(n); m.position.set(x, -1, y); m.rotation.set(0.35, PI / 2 - a, 0); m.scale.setScalar(s); this.pops.push({ m, t: 0, life, s, up: [x, y] }); }
  x_hooked(e, v, fx) { this.hit(e.x, 1, e.y, C.sea, 1.6); this.splash(e.x, e.y, 1.1); fx.kick(0.4); (this.hooks ||= []).push({ u: e.u, by: e.by, t: 0 }); }
  x_gillhit(e, v, fx) { this.splash(e.x, e.y, e.r * 1.05); this.ring(e.x, e.y, e.r * 1.1, C.sea, 0.4); (this.nets ||= []).push({ x: e.x, y: e.y, r: e.r, t: 0 }); fx.kick(0.3); }
  x_floodend(e, v, fx) { this.splash(e.x, e.y, e.r * 1.15, { n: 3 }); this.ring(e.x, e.y, e.r * 1.35, WATER, 0.6, { heat: 0.25 }); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; this.drops(e.x + cos(a) * e.r * 0.7, 0.3, e.y + sin(a) * e.r * 0.7, C.foam, 3, { a, k: 1.5 }); } fx.kick(0.8); fx.light(e.x, 1.4, e.y, C.sea, 12, 10, 0.5); }
  x_feathers(e, v, fx) { this.puff(e.x, e.y, C.crow, 8, { a: 0.8 }); fx.many(14, () => { const a = R() * TAU, s = rr(1, 4); return { x: e.x, y: rr(0.4, 1.6), z: e.y, vx: cos(a) * s, vz: sin(a) * s, vy: rr(0.5, 3), g: 3, dr: 2.4, f: F.feather, s: [rr(0.15, 0.24), 0.14], r: R() * TAU, vr: rr(-6, 6), c: C.crow, add: 0, heat: 0.05, life: rr(0.6, 1.3) }; }); }
  x_cut(e, v, fx) { this.slashAt(e.x, 1, e.y, e.a, C.silver, 1.35); this.slashAt(e.x, 1, e.y, e.a, C.ink, 1.6, { add: 0, k: 1, life: 0.32 }); this.drops(e.x, 1, e.y, C.blood, 7, { a: e.a, add: 0 }); fx.kick(0.4); v.stop = 0.04; }
  x_smoke(e, v, fx) { this.puff(e.x, e.y, v.S && this.isShade(e) ? C.crow : hex('#a9b0bb'), 18, { s: 1.25, k: 1.3 }); this.ring(e.x, e.y, 1.9, C.silver, 0.35, { a: 0.6 }); }
  isShade(e) { for (const n of this.v.ents.values()) if (n.k === K.HERO && n.h === 5 && Math.hypot(n.x - e.x, n.y - e.y) < 1) return true; return false; }
  x_back(e) { this.slashAt(e.x, 1.1, e.y, 0, C.red, 0.8, { life: 0.22 }); this.fx.put({ x: e.x, y: 1.4, z: e.y, f: F.star, s: [0.3, 1], c: C.red, k: 1.8, life: 0.22, z0: 0.8 }); }
  x_hushcut(e, v, fx) { for (let i = 0; i < 3; i++) this.fx.after(i * 0.05, () => this.slashAt(e.x, 1, e.y, e.a, i & 1 ? C.silver : C.red, 1.6 + i * 0.2, { r: e.a + i * 1.1, life: 0.3 })); this.x_feathers(e, v, fx); this.ring(e.x, e.y, 2, C.silver, 0.4); fx.kick(0.7); v.stop = 0.07; fx.light(e.x, 1.3, e.y, C.red, 8, 6, 0.35); }
  x_snuffhit(e) { this.hit(e.x, 1, e.y, C.silver, 1); this.puff(e.x, e.y, C.crow, 5, { a: 0.6 }); }
  x_plant(e, v, fx) { this.dust(e.x, e.y, 6); this.ring(e.x, e.y, 1.4, C.volt, 0.4); this.sparks(e.x, 0.8, e.y, C.volt, 10); }
  x_mechslam(e, v, fx) { this.crack(e.x, e.y, e.r, C.brass, 2); this.ring(e.x, e.y, e.r * 1.2, C.brass, 0.5); this.dust(e.x, e.y, 18, { r: 1.4, k: 2.4, s: 1.8 }); this.chips(e.x, e.y, 12, { k: 1.3, s: 1.4 }); this.sparks(e.x, 0.5, e.y, C.volt, 20, { sp: 9 }); fx.light(e.x, 1.6, e.y, C.volt, 12, 9, 0.5); fx.kick(0.9); v.stop = 0.06; }
  x_mechhit(e, v, fx) { this.ring(e.x, e.y, e.r, C.brass, 0.35); this.dust(e.x, e.y, 7, { k: 1.5 }); this.chips(e.x, e.y, 4); this.sparks(e.x, 0.6, e.y, C.volt, 8); fx.kick(0.4); }
  x_zap(e, v, fx) { if (this.near(e.x, e.y, 11)) { this.bolt(e.x, 1.1, e.y, e.x2, 0.95, e.y2, e.big ? 0.3 : 0.22, e.big ? 0.13 : 0.08); this.flash(e.x2, 0.95, e.y2, C.gold, e.big ? 1.5 : 0.9, 0.14); this.sparks(e.x2, 0.95, e.y2, C.gold, e.big ? 12 : 7, { sp: 8 }); fx.light(e.x2, 1.4, e.y2, C.gold, e.big ? 9 : 5, 6, 0.2); if (e.big) fx.kick(0.3); return; } this.zap(e.x, 1.05, e.y, e.x2, 0.8, e.y2, C.volt, 0.22, 0.06); this.sparks(e.x2, 0.8, e.y2, C.volt, 6); fx.light(e.x, 1.4, e.y, C.volt, 4, 4, 0.15); }
  x_bitehit(e) { this.e_bite(e); this.hit(e.x, 0.8, e.y, C.white, 1.2); this.dust(e.x, e.y, 4); }
  x_petals(e, v, fx) { this.petals(e.x, e.y, e.r, 10 + e.r * 7); if (e.r > 1.5) { this.ring(e.x, e.y, e.r * 1.1, C.pink, 0.45); fx.light(e.x, 1.2, e.y, C.pink, 6, 6, 0.35); } }
  x_windhit(e) { this.petals(e.x, e.y, 1, 6); this.slashAt(e.x, 0.9, e.y, 0, C.petal, 0.9, { m: 1 }); }
  x_catch(e) { this.petals(e.x, e.y, 1, 8); this.ring(e.x, e.y, 1.1, C.petal, 0.3); }
  x_fold(e) { this.petals(e.x, e.y, 1, 7); }
  x_lampfall(e, v, fx) { const last = e.n >= 5; this.ring(e.x, e.y, e.r * (last ? 1.2 : 0.95), C.amber, 0.4, { a: last ? 1 : 0.7 }); for (let i = 0; i < (last ? 7 : 3); i++) { const a = R() * TAU, r = Math.sqrt(R()) * e.r * 0.85, x = e.x + cos(a) * r, y = e.y + sin(a) * r; this.flash(x, 0.4, y, C.amber, 0.8, 0.22); fx.many(6, () => ({ x, y: 0.2, z: y, vx: rr(-1.6, 1.6), vz: rr(-1.6, 1.6), vy: rr(1, 3.4), f: R() < 0.5 ? F.flame : F.flame2, s: [0.2, 0.42], c: C.amber, c2: C.fire, k: 1.5, life: rr(0.3, 0.55), r: rr(-0.4, 0.4), add: 0.8 })); this.mark(x, y, 0.5, F.scorch, [0.02, 0.01, 0.01], 1.6, { a: 0.7 }); this.petals(x, y, 1, 3, { f: F.paper, c: C.paper }); } fx.light(e.x, 1.6, e.y, C.amber, last ? 9 : 3.6, 8, 0.35); fx.kick(last ? 0.7 : 0.25); }
  x_lunge(e, v, fx) { const c = TRAIL[8].a; fx.many(6, (t) => ({ x: e.x, y: rr(0.5, 1.4), z: e.y, vx: cos(e.a) * rr(8, 14), vz: sin(e.a) * rr(8, 14), f: F.spark, m: 2, s: [0.9, 0.4], h: 0.08, c, k: 1.4, life: 0.16 })); this.dust(e.x, e.y, 3); }
  x_iai(e, v, fx) { const a = e.a + PI / 2; fx.rope({ x: e.x - cos(a) * 1.7, y: 0.7, z: e.y - sin(a) * 1.7, x2: e.x + cos(a) * 1.7, y2: 1.5, z2: e.y + sin(a) * 1.7, w: 0.12, c: C.white, kind: 1, life: 0.2, taper: 1 }); this.slashAt(e.x, 1.05, e.y, e.a, TRAIL[8].b, 1.5, { life: 0.28 }); this.hit(e.x, 1, e.y, C.white, 1.3); fx.kick(0.3); }
  x_leap(e) { this.dust(e.x, e.y, 9, { k: 1.6 }); this.ring(e.x, e.y, 1.6, C.silver, 0.35); }
  x_starhit(e) { this.hit(e.x, 0.95, e.y, C.silver, 0.9); }
  x_hawkhit(e, v, fx) { this.crack(e.x, e.y, e.r, hex('#bfe0ff'), 1.8); this.ring(e.x, e.y, e.r * 1.3, TRAIL[8].a, 0.5); this.ring(e.x, e.y, e.r * 0.8, TRAIL[8].b, 0.4, { wait: 0.05 }); fx.rope({ x: e.x, y: 8, z: e.y - 1, x2: e.x, y2: 0, z2: e.y, w: 0.32, c: TRAIL[8].a, kind: 1, life: 0.22, taper: 1 }); for (let i = 0; i < 4; i++) { const a = (i / 4) * PI + 0.3; fx.rope({ x: e.x - cos(a) * e.r, y: 0.15, z: e.y - sin(a) * e.r, x2: e.x + cos(a) * e.r, y2: 0.15, z2: e.y + sin(a) * e.r, w: 0.12, c: i & 1 ? TRAIL[8].b : C.white, kind: 1, life: 0.3, taper: 1 }); } this.dust(e.x, e.y, 14, { r: 1, k: 2.2, s: 1.4 }); this.chips(e.x, e.y, 9); this.fx.many(12, () => { const a = R() * TAU, s = rr(2, 6); return { x: e.x, y: 0.5, z: e.y, vx: cos(a) * s, vz: sin(a) * s, vy: rr(1, 4), g: 4, dr: 2, f: F.feather, s: [0.2, 0.16], r: R() * 6, vr: rr(-6, 6), c: R() < 0.35 ? TRAIL[8].b : hex('#3b4a7c'), add: 0, heat: 0.2, life: rr(0.5, 1) }; }); fx.light(e.x, 1.4, e.y, TRAIL[8].a, 12, 8, 0.4); fx.kick(0.85); v.stop = 0.06; }
  ink(x, y, r, n = 10) { this.mark(x, y, r, R() < 0.5 ? F.ink : F.ink2, C.ink, 2.2, { a: 0.92, from: 0.4, ero: 0.9 }); this.drops(x, 0.6, y, C.inkb, n, { add: 0, gl: 0.6, s: 1.3 }); this.fx.many(4, () => ({ x: x + rr(-0.3, 0.3), y: rr(0.4, 1.1), z: y + rr(-0.3, 0.3), vx: rr(-1, 1), vz: rr(-1, 1), vy: rr(0.2, 1), dr: 2, f: F.wisp, s: [0.4, 0.95], r: R() * 6, c: C.inkb, a: 0.7, add: 0, heat: 0.3, ero: 1, life: 0.6 })); }
  x_inkburst(e, v, fx) { this.ink(e.x, e.y, 1.5, 16); this.ring(e.x, e.y, 1.7, hex('#8fa2ff'), 0.4); this.flash(e.x, 1, e.y, hex('#8fa2ff'), 1.2, 0.2); fx.light(e.x, 1.2, e.y, hex('#7f92ff'), 7, 6, 0.35); }
  x_stroke(e, v, fx) { const n = 9; for (let i = 0; i < n; i++) { const t = i / (n - 1), x = e.x + (e.x2 - e.x) * t, y = e.y + (e.y2 - e.y) * t; fx.after(t * 0.12, () => { this.drops(x, 0.3, y, C.inkb, 3, { add: 0, gl: 0.6, s: 1.2 }); if (i % 3 === 1) this.ink(x, y, 0.5, 2); }); } fx.rope({ x: e.x, y: 0.5, z: e.y, x2: e.x2, y2: 0.5, z2: e.y2, w: 0.42, c: C.ink, kind: 3, life: 0.22, taper: 1 }); fx.rope({ x: e.x, y: 0.55, z: e.y, x2: e.x2, y2: 0.55, z2: e.y2, w: 0.10, c: hex('#9fb0ff'), kind: 1, life: 0.2, taper: 1 }); fx.kick(0.25); }
  x_blothit(e, v, fx) { this.ink(e.x, e.y, e.r * 1.1, 18); this.ring(e.x, e.y, e.r * 1.15, hex('#8fa2ff'), 0.45); fx.kick(0.35); fx.light(e.x, 1, e.y, hex('#7f92ff'), 6, 6, 0.3); }
  x_tidehit(e) { this.ink(e.x, e.y, 0.9, 8); this.hit(e.x, 1, e.y, hex('#9fb0ff'), 1.4); }
  x_maul(e, v, fx) { this.hit(e.x, 0.9, e.y, GOLD, 1.7); this.ring(e.x, e.y, 1.5, GOLD, 0.35); this.chips(e.x, e.y, 5); fx.kick(0.4); }
  x_dam(e, v, fx) { this.splash(e.x, e.y, e.r, { n: 1.6 }); this.crack(e.x, e.y, e.r * 0.9, C.sea, 1.4); this.ring(e.x, e.y, e.r * 1.2, GOLD, 0.45); this.chips(e.x, e.y, 8); fx.kick(0.6); fx.light(e.x, 1.3, e.y, C.sea, 9, 7, 0.4); }
  x_fallstart(e, v, fx) { (this.slams ||= []).push({ x: e.x, y: e.y, r: e.r, t: 0, T: e.T / 30, c: C.sea, water: 1 }); }
  x_cataract(e, v, fx) { this.splash(e.x, e.y, e.r * 1.2, { n: 3 }); this.crack(e.x, e.y, e.r, C.sea, 2); this.ring(e.x, e.y, e.r * 1.4, WATER, 0.6, { heat: 0.25 }); for (let i = 0; i < 7; i++) { const a = R() * TAU, r = R() * e.r * 0.7, x = e.x + cos(a) * r, y = e.y + sin(a) * r; fx.put({ x, y: 3.4, z: y, f: i & 1 ? F.shaft : F.flame, m: 3, s: [0.9, 1.1], h: 2.6, c: i & 1 ? WATER : C.foam, k: 0.9, a: 0.75, life: 0.5, add: 0.1, heat: 0.2, ero: 0.6, out: 0.6 }); } this.chips(e.x, e.y, 12); fx.light(e.x, 2, e.y, C.sea, 14, 10, 0.6); fx.kick(1); v.stop = 0.06; }

  shotEnd(q) { const p = q.n; if (!this.seen(q.x, q.y)) return; const t = p.tg && this.E(p.tg); if (p.h === 'net' || p.h === 'reel' || p.h === 'greg' || QUIET.has(p.h)) return; if (p.h === 'basic' || p.h === 'creep' || p.h === 'tower') { const h = t ? 0.95 : 0.8, x = t ? t.x : q.x, y = t ? t.y : q.y; if (p.h === 'tower') return void this.e_thit({ x, y, u: p.tg, c: hex(this.v.team(p.t)) }, this.v, this.fx); if (p.h === 'creep') { this.flash(x, h * 0.8, y, C.amber, 0.45, 0.12); this.sparks(x, 0.7, y, C.amber, 4, { sp: 3 }); return; } const s = this.v.S.u.find((u) => u.id === p.src), n = s ? s.h : 0; if (n === 7) { this.petals(x, y, 0.6, 6); this.flash(x, h, y, C.pink, 0.6); } else if (n === 9) this.ink(x, y, 0.45, 4); else { this.hit(x, h, y, TRAIL[n]?.a || GOLD, 1); if (t && t.k !== K.TOWER && t.k !== K.CORE) this.drops(x, h, y, C.blood, 3, { add: 0, s: 0.7 }); } } else if (p.h !== 'star' && p.h !== 'wind' && p.h !== 'tide' && p.h !== 'surge' && p.h !== 'lash') this.sparks(q.x, 0.9, q.y, C.white, 5); }

  // ---- as long as it lasts
  frame(dt, al) {
    const v = this.v, S = v.S, fx = this.fx, mk = fx.mk, tm = v.time; for (const m of this.live) this.free(m); this.live.length = 0;
    this.team.forEach((m, i) => { m.userData.u.uTeam.value.set(v.team(i)); m.userData.u.uVis.value = 1; });
    this.team2?.forEach((m, i) => { m.userData.u.uTeam.value.set(v.team(i)); m.userData.u.uVis.value = 1; });
    this.owns?.forEach((o) => o.forEach((m, i) => { m.userData.u.uTeam.value.set(v.team(i)); m.userData.u.uVis.value = 1; }));
    // thrown things
    this.pops = this.pops.filter((p) => {
      p.t += dt; const m = p.m, t = p.t / p.life; if (t >= 1) { p.end?.(); this.free(m); return false; }
      if (p.lob) { const [x, y, x2, y2, h] = p.lob; m.position.set(x + (x2 - x) * t, 1.2 * (1 - t) + h * 4 * t * (1 - t) + 0.1, y + (y2 - y) * t); m.rotation.x += p.rx * dt; m.rotation.y += p.ry * dt; m.scale.setScalar(p.s * (1 + (p.grow || 0) * t)); return true; }
      if (p.up) { const q = t < 0.12 ? t / 0.12 : t > 0.7 ? 1 - (t - 0.7) / 0.3 : 1; m.position.y = -1.1 * p.s * (1 - q); return true; }
      p.vy -= p.g * dt; m.position.x += p.vx * dt; m.position.y += p.vy * dt; m.position.z += p.vz * dt; m.rotation.x += p.rx * dt; m.rotation.y += p.ry * dt; m.rotation.z += p.rz * dt;
      if (m.position.y < p.floor && p.vy < 0) { m.position.y = p.floor; p.vy *= -0.35; p.vx *= 0.55; p.vz *= 0.55; p.rx *= 0.5; p.rz *= 0.5; } m.scale.setScalar(p.s * (t > 0.7 ? (1 - t) / 0.3 : 1)); return true;
    });
    if (this.slams) this.slams = this.slams.filter((s) => { s.t += dt; if (s.t >= s.T) return false; mk.add(MK.disc, s.x, s.y, 0, s.r, s.r, s.c || C.red, 0.95, s.t / s.T); return true; });
    if (this.hooks) this.hooks = this.hooks.filter((h) => { h.t += dt; const a = this.E(h.by), b = this.E(h.u); if (!a || !b || h.t > 0.7) return false; this.line(a, b.sx, 1, b.sy); this.every('hk' + h.u, dt, 30, () => this.splash1(b.sx, b.sy)); return true; });
    if (this.nets) this.nets = this.nets.filter((n) => { n.t += dt; if (n.t > 1.1) return false; const m = this.use('gillnet', 2, n.x, 0.12, n.y, 0, (n.r / 1.5) * Math.min(1, 0.7 + n.t * 3)); m.scale.y *= 0.5 * (1 - n.t * 0.6); return true; });
    this.frame2(dt); this.shots(dt, al); this.zones(dt, al); this.wallsUp(dt); this.units(dt, al); this.towers(dt); this.aim();
  }
  splash1(x, y) { this.fx.put({ x: x + rr(-0.3, 0.3), y: 0.2, z: y + rr(-0.3, 0.3), f: F.foam, m: 1, s: [0.2, 0.7], c: C.foam, a: 0.5, add: 0.3, life: 0.35 }); }
  // Harry's line, from the rod's tip
  line(e, x, h, y) { const p = new V3(e.sx, 1.8, e.sy); if (e.arms?.[0]) { const m = e.arms[0]; m.b.updateWorldMatrix(true, false); p.copy(m.t).applyMatrix4(m.b.matrixWorld); } this.fx.rope({ x: p.x, y: p.y, z: p.z, x2: x, y2: h, z2: y, w: 0.032, c: C.white, kind: 2, sag: 0.18, life: 1e-4, t: 0, n: 14 }); }
  shots(dt, al) {
    const v = this.v, fx = this.fx, S = v.S, my = v.my;
    for (const q of v.pr.values()) {
      const p = q.n; if (p.dl > 0) continue; const x = q.px + (q.x - q.px) * al, y = q.py + (q.y - q.py) * al; if (!this.seen(x, y)) { if (p.h === 'greg') this.greg(p, x, y); continue; }
      const mx = q.x - q.px, my_ = q.y - q.py, a = Math.abs(mx) + Math.abs(my_) > 0.01 ? Math.atan2(my_, mx) : Math.atan2(p.dy, p.dx), t = v.time; q.t = (q.t || 0) + dt; const dx = cos(a), dy = sin(a);
      const src = S.u.find((u) => u.id === p.src), hn = src && src.k === K.HERO ? src.h : -1, T = TRAIL[hn] || TRAIL[0]; const tr = (c, w = 0.09, len = 0.5) => fx.put({ x: x - dx * len * 0.4, y: 1, z: y - dy * len * 0.4, vx: dx * 0.01, vz: dy * 0.01, f: F.spark, m: 2, s: [len, len * 0.6], h: w / len, c, k: 1.4, life: 0.12, in: 0.01 });
      switch (p.h) {
        case 'basic':
          if (hn === 0) { const big = src.p.n === 0; this.use('arrow', p.t, x, 1.05, y, a, 1); tr(big ? GOLD : C.white, big ? 0.16 : 0.07, big ? 1.1 : 0.7); if (big) fx.sp.add(x + dx * 0.4, 1.05, y + dy * 0.4, 0, 0.4, 0.4, F.glow, 0, GOLD[0] * 1.6, GOLD[1] * 1.6, GOLD[2], 1, 1, 0, 1, 0.3); }
          else if (hn === 1) { this.use('hatchet', p.t, x, 1.0, y, a, 1, t * 26 + p.id); if (((t * 60) | 0) % 2) fx.put({ x, y: 1, z: y, f: F.arc, m: 0, s: [0.34, 0.3], c: T.a, k: 0.9, a: 0.5, life: 0.1, r: t * 26 }); }
          else if (hn === 7) { for (let i = 0; i < 3; i++) { const b = t * 14 + (i * TAU) / 3; fx.sp.add(x + cos(b) * 0.2, 1 + sin(b) * 0.2, y, b, 0.17, 0.17, F.petal, 0, C.petal[0] * 1.2, C.petal[1] * 1.2, C.petal[2] * 1.2, 1, 0.1, 0, 0.3, 0.2); } fx.sp.add(x, 1, y, 0, 0.5, 0.5, F.glow, 0, C.pink[0], C.pink[1], C.pink[2], 0.7, 1, 0, 0.6, 0.1); this.every('b' + p.id, dt, 26, () => this.petals1(x, y)); }
          else if (hn === 9) { fx.sp.add(x, 1, y, t * 9, 0.34, 0.34, F.ink, 0, 0.03, 0.03, 0.06, 1, 0, 0, 0.1, 0.2); fx.sp.add(x, 1, y, 0, 0.55, 0.55, F.glow, 0, 0.3, 0.36, 1, 0.5, 1, 0, 0.3, 0.1); this.every('b' + p.id, dt, 40, () => fx.put({ x, y: 1, z: y, f: F.drop, m: 2, vx: -dx, vz: -dy, vy: 0.5, g: 6, s: [0.12, 0.04], h: 0.7, c: C.ink, add: 0, life: 0.3 })); }
          else if (hn < 11 || !this.shot2(p, q, x, y, a, dx, dy, t, hn, src, tr, dt)) tr(T.a, 0.1, 0.6);
          break;
        case 'creep': { const c = C.amber; fx.sp.add(x, 0.85, y, 0, 0.24, 0.24, F.glow, 0, c[0] * 1.8, c[1] * 1.8, c[2] * 1.4, 1, 1, 0, 1, 0.2); this.every('b' + p.id, dt, 24, () => fx.put({ x, y: 0.85, z: y, f: F.ember, s: [0.1, 0.03], c, k: 1.4, life: 0.25 })); break; }
        case 'tower': { const c = hex(v.team(p.t)), t0 = this.E(p.src), t1 = this.E(p.tg); let h = 2; if (t0 && t1) { const d0 = Math.hypot(x - t0.x, y - t0.y), d1 = Math.hypot(t1.x - t0.x, t1.y - t0.y) || 1; h = 3.6 + (1 - 3.6) * Math.min(1, d0 / d1); } fx.sp.add(x, h, y, t * 7, 0.75, 0.75, F.star, 0, c[0] * 2, c[1] * 2, c[2] * 2, 1, 1, 0, 1, 0.3); fx.sp.add(x, h, y, 0, 0.62, 0.62, F.core, 0, c[0] * 1.6 + 0.4, c[1] * 1.6 + 0.4, c[2] * 1.6 + 0.4, 1, 1, 0, 1, 0.35); this.every('b' + p.id, dt, 60, () => fx.put({ x: x + rr(-0.1, 0.1), y: h + rr(-0.1, 0.1), z: y + rr(-0.1, 0.1), f: F.glow, s: [0.42, 0.1], c, k: 1.3, life: 0.28 })); break; }
        case 'rico': case 'rico2': this.use('longarrow', p.t, x, 1.05, y, a, p.h === 'rico' ? 0.85 : 0.7); tr(GOLD, 0.16, 1.2); this.every('b' + p.id, dt, 40, () => this.spark1(x, 1.05, y, GOLD)); break;
        case 'long': { this.use('longarrow', p.t, x, 1.1, y, a, 1.35); fx.sp.add(x + dx * 0.8, 1.1, y + dy * 0.8, 0, 1.0, 1.0, F.glow, 0, 2.2, 1.5, 0.6, 1, 1, 0, 1, 0.5); fx.put({ x: x - dx * 1.4, y: 1.1, z: y - dy * 1.4, vx: dx * 0.01, vz: dy * 0.01, f: F.spark, m: 2, s: [2.6, 2], h: 0.15, c: GOLD, k: 1.8, life: 0.3, in: 0.01 }); this.every('b' + p.id, dt, 90, () => this.spark1(x, 1.1, y, GOLD, 3)); if (q.new) { fx.kick(0.4); fx.light(x, 1.3, y, GOLD, 9, 7, 0.3); } q.new = 0; break; }
        case 'net': this.use('net', p.t, x, 0.95, y, t * 9, Math.min(1, 0.4 + q.t * 3)); break;
        case 'slide': { const m = this.use('boulder', 2, x, 1.0, y, a, 1.42, (q.t * p.sp) / 1.05); this.every('b' + p.id, dt, 26, () => this.dust(x - dx * 0.8, y - dy * 0.8, 1, { s: 1.6 })); this.every('c' + p.id, dt, 7, () => this.chips(x - dx, y - dy, 1)); fx.kick(0.16); break; }
        case 'lash': { this.every('r' + p.id, dt / fx.dens, 14, () => { const s = rr(-0.45, 0.45); this.spike(x - dy * s, y + dx * s, a + rr(-0.6, 0.6), rr(0.75, 1.15), 1.1, 'root'); this.dust(x, y, 2, { s: 1.1 }); this.chips(x, y, 1); }); break; }
        case 'reel': { this.use('hook', p.t, x, 1, y, a, 1.4); const e = this.E(p.src); if (e) this.line(e, x, 1, y); fx.sp.add(x, 1, y, 0, 0.45, 0.45, F.glow, 0, 0.3, 1, 1, 0.8, 1, 0, 0.6, 0.2); this.every('b' + p.id, dt, 30, () => this.drops(x, 1, y, C.foam, 1, { k: 0.4 })); break; }
        case 'snuff': this.use('feather', p.t, x, 1, y, a, 1.5, 0, t * 9); tr(C.silver, 0.08, 0.7); this.every('b' + p.id, dt, 30, () => fx.put({ x, y: 1, z: y, f: F.wisp, s: [0.2, 0.5], r: R() * 6, c: C.crow, a: 0.7, add: 0, ero: 1, life: 0.35 })); break;
        case 'greg': this.greg(p, x, y, a); this.every('b' + p.id, dt, 18, () => this.dust(x, y, 1)); break;
        case 'wind': { this.use('umbrella', p.t, x, 0.75, y, t * 22, 1.0); fx.put({ x, y: 0.7, z: y, f: F.arc2, m: 1, s: [1.05, 1.15], c: C.petal, k: 1, a: 0.55, life: 0.12, r: t * 22 }); this.every('b' + p.id, dt, 24, () => this.petals1(x, y)); break; }
        case 'star': { // a great shuriken: flat, spinning, with a blue wake and light on its points
          const g = Math.min(1, 0.5 + q.t * 5), sp = -t * 26 + p.id, m = this.use('star', p.t, x, 0.98, y, PI / 2, 2.05 * g, -PI / 2 + 0.22, sp); m.rotation.order = 'XYZ'; const b = p.keep ? 0.7 : 1;
          fx.put({ x, y: 0.96, z: y, f: F.arc2, m: 1, s: [0.95 * g, 1.0 * g], c: WAKE, k: 1.5 * b, a: 0.65, life: 0.09, in: 0.01, r: -sp }); fx.put({ x, y: 0.96, z: y, f: F.arc2, m: 1, s: [0.9 * g, 0.95 * g], c: C.silver, k: 1.0 * b, a: 0.5, life: 0.07, in: 0.01, r: -sp + PI });
          tr(WAKE, 0.34, 1.5); fx.sp.add(x, 0.98, y, 0, 0.9, 0.9, F.glow, 0, 0.12 * b, 0.35 * b, 1.0 * b, 0.55, 1, 0, 0.6, 0.1); this.every('b' + p.id, dt, 34, () => fx.put({ x: x - dx * 0.3, y: 0.98 + rr(-0.1, 0.1), z: y - dy * 0.3, vx: -dx * 1.4 + rr(-0.6, 0.6), vz: -dy * 1.4 + rr(-0.6, 0.6), f: F.spark, m: 2, s: [0.34, 0.06], h: 0.35, c: C.silver, k: 1.2, life: 0.22 })); break; }
        case 'tide': case 'surge': { const r = p.r, ink = hn === 9, n = Math.round(r * 2.6); for (let i = 0; i < n; i++) { const o = ((i + 0.5) / n - 0.5) * 2 * r, b = Math.cos((o / r) * 1.2) * 0.5; const wx = x - dy * o + dx * b, wy = y + dx * o + dy * b, wob = sin(t * 9 + i * 1.7) * 0.12; const c = ink ? [0.05, 0.055, 0.13] : C.sea; fx.sp.add(wx, 0.62 + wob, wy, 0, 0.62, 0.72, F.crown, 3, c[0], c[1], c[2], 0.95, ink ? 0 : 0.2, 0, ink ? 0.45 : 0.6, 0.2); } fx.sp.add(x - dx * 0.4, 0.08, y - dy * 0.4, a, r * 0.9, r, F.surf, 1, ...(ink ? [0.04, 0.045, 0.1] : [0.3, 0.8, 0.85]), 0.95, ink ? 0 : 0.2, 0, 0.5, 0.05); this.every('b' + p.id, dt, 40, () => { const o = rr(-r, r); if (ink) fx.put({ x: x - dy * o - dx, y: 0.04, z: y + dx * o - dy, f: R() < 0.5 ? F.ink : F.ink2, m: 1, s: [0.4, 0.75], r: R() * 6, c: C.ink, a: 0.85, add: 0, ero: 1, life: 1.2, z0: 0.02 }); this.drops(x - dy * o, 0.7, y + dx * o, ink ? C.inkb : C.foam, 1, { add: ink ? 0 : 0.3, gl: ink ? 0.7 : 1 }); }); fx.kick(0.18); break; }
        default: if (!this.shot2(p, q, x, y, a, dx, dy, t, hn, src, tr, dt)) tr(C.white);
      }
      const W = WAKES[p.h]; if (W !== 0) { // every flying thing drags its own light, as long as the way it has come
        const c = (W && W[2]) || T.a, bs = p.h === 'basic', far = q.t * (p.sp || 14) + 0.4, w = W ? W[1] : 0.30, ln = Math.min(far, W ? W[0] : 2.3); if (p.h !== 'tower' && (p.h !== 'creep' || !fx.low)) this.tail(x + dx * 0.25, (bs ? 1 : 0.98), y + dy * 0.25, a, ln, w, T.k === 3 && !W ? mix(T.b, C.silver, 0.4) : c, { id: p.id });
      }
      q.new = 0;
    }
    for (const e of v.ents.values()) if (e.ov && e.ovT !== S.tick) { if (e.un && !(e.un.away > 0)) e.ov = null; }
  }
  greg(p, x, y, a = 0) { for (const e of this.v.ents.values()) if (e.k === K.PET && e.n === 'greg' && e.un.own === p.src) { e.ov = [x, y, a]; e.ovT = this.v.S.tick; } }
  petals1(x, y) { this.fx.put({ x: x + rr(-0.3, 0.3), y: rr(0.6, 1.2), z: y + rr(-0.3, 0.3), vx: rr(-0.8, 0.8), vz: rr(-0.8, 0.8), vy: rr(-0.3, 0.6), g: 1.4, f: F.petal, s: [0.11, 0.08], r: R() * 6, vr: rr(-5, 5), c: R() < 0.6 ? C.petal : C.paper, add: 0.05, heat: 0.2, life: rr(0.4, 0.8) }); }
  spark1(x, h, y, c, k = 1) { this.fx.put({ x, y: h, z: y, vx: rr(-1, 1) * k, vz: rr(-1, 1) * k, vy: rr(-0.4, 1.2) * k, g: 4, f: F.spark, m: 2, s: [0.14, 0.05], h: 0.25, c, k: 1.6, life: rr(0.15, 0.35) }); }

  zones(dt) {
    const v = this.v, S = v.S, fx = this.fx, mk = fx.mk, t = v.time;
    for (const z of S.zn) {
      const e = z.fol ? this.E(z.src) : null, x = e ? e.sx : z.x, y = e ? e.sy : z.y; if (!this.seen(x, y)) continue; const k = z.age / z.T, mine = v.me < 0 || z.t === v.me, c = mine ? hex('#7fc4ff') : C.red, end = Math.min(1, (z.T - z.age) / 8, z.age / 4 + 0.25);
      switch (z.h) {
        case 'mark': mk.add(MK.disc, x, y, 0, z.r, z.r, c, 0.95, k); break;
        case 'trap': { this.use('trap', z.t, x, 0.02, y, z.id, z.age < 11 ? 0.001 : 1.1); mk.add(MK.ring, x, y, 0, z.r, z.r, c, mine ? 0.55 : 0.75); if (((t * 2 + z.id) | 0) % 3 === 0) fx.sp.add(x, 0.3, y, t, 0.22, 0.22, F.glint, 0, 1, 0.9, 0.7, 0.8, 1, 0, 1, 0.3); break; }
        case 'last': { mk.add(MK.disc, x, y, 0, z.r, z.r, C.amber, 0.8, k); fx.sp.add(x, 0.05, y, z.id, z.r, z.r, F.crack, 1, 2.4, 1.1, 0.3, 0.55 + 0.35 * sin(t * 18), 1, 0, 1, 0.02); this.every('z' + z.id, dt, 26, () => { const a = R() * TAU, r = Math.sqrt(R()) * z.r; fx.put({ x: x + cos(a) * r, y: 0.1, z: y + sin(a) * r, vy: rr(1.5, 4), f: F.ember, s: [0.09, 0.03], c: C.fire, k: 2, life: rr(0.3, 0.7) }); }); break; }
        case 'flood': case 'moat': case 'pool': {
          const r = z.r, a = Math.min(1, z.age / 3) * end; mk.add(MK.water, x, y, t * 0.12, r * 1.07 * Math.min(1, 0.55 + z.age / 8), r * 1.07 * Math.min(1, 0.55 + z.age / 8), WATER, a, -1, 0, 0.04); if (z.h !== 'pool') fx.sp.add(x, 0.07, y, -t * 1.6, r * 0.72, r * 0.72, F.swirl, 1, 0.55, 0.9, 0.95, a * 0.30, 0.1, 0, 0.3, 0.025);
          mk.add(MK.ring, x, y, 0, r, r, c, 0.4); this.every('z' + z.id, dt, z.h === 'flood' ? 34 : 18, () => { const b = R() * TAU, q = r * rr(0.75, 1); fx.put({ x: x + cos(b) * q, y: 0.32, z: y + sin(b) * q, vx: -sin(b) * 3, vz: cos(b) * 3, f: F.crown, m: 3, s: [0.2, 0.55], c: C.foam, a: 0.7, add: 0.3, life: 0.4, se: 2 }); this.drops(x + cos(b) * q, 0.2, y + sin(b) * q, C.foam, 1, { k: 0.7 }); }); break;
        }
        case 'brolly': { const m = this.use('umbrella', z.t, x, 0.62 + sin(t * 2.4) * 0.05, y, t * 1.6, Math.min(1, 0.5 + z.age / 8)); mk.add(MK.ring, x, y, 0, 0.8, 0.8, C.pink, 0.8 * end); fx.sp.add(x, 0.05, y, t * 0.7, 1.0, 1.0, F.rune, 1, 1, 0.55, 0.62, 0.55 * end, 1, 0, 0.6, 0.02); this.every('z' + z.id, dt, 5, () => this.petals1(x, y)); break; }
        case 'fall': {
          mk.add(MK.disc, x, y, 0, z.r, z.r, mine ? C.amber : C.red, 0.62 * end, k); const ev = 11;
          for (let i = 0; i < 4; i++) { const n = Math.floor(z.age / ev) + (i > 1 ? 1 : 0), ph = (z.age % ev) / ev - (i > 1 ? 1 : 0) * 1, g = Math.sin(n * 91.7 + i * 47.3 + z.id) * 43758.5; const q = g - Math.floor(g), w = ((g * 7.13) % 1 + 1) % 1; const a = q * TAU, r = Math.sqrt(w) * z.r * 0.8, h = (1 - ph) * 5; if (h > 7 || ph > 1) continue; this.use('lantern', z.t, x + cos(a) * r, h * 0.9 + 0.1, y + sin(a) * r, n + i, 1.15, sin(t * 6 + i) * 0.2); fx.sp.add(x + cos(a) * r, h * 0.9 + 0.35, y + sin(a) * r, 0, 0.8, 0.8, F.glow, 0, 2, 1, 0.35, 0.8, 1, 0, 0.8, 0.3); } break;
        }
        case 'log': this.use('log', 2, x, 0.02, y, z.f || 0, 1); mk.add(MK.ring, x, y, 0, 0.75, 0.75, C.silver, 0.6 * end); this.every('z' + z.id, dt, 5, () => fx.put({ x: x + rr(-0.4, 0.4), y: 0.3, z: y + rr(-0.4, 0.4), vy: 0.5, f: F.wisp, s: [0.25, 0.6], r: R() * 6, c: C.smoke, a: 0.4, add: 0, ero: 1, life: 0.8 })); break;
        case 'stroke': { const L = Math.hypot(z.x2 - z.x, z.y2 - z.y), a = Math.atan2(z.y2 - z.y, z.x2 - z.x), g = Math.min(1, z.age / 5); const cx = z.x + ((z.x2 - z.x) * g) / 2, cy = z.y + ((z.y2 - z.y) * g) / 2; fx.sp.add(cx, 0.05, cy, -a, (L * g) / 2 + 0.3, z.r * 1.05, F.brush, 1, 0.02, 0.02, 0.045, 0.95 * end, 0, 0, 0.12, 0.02); fx.sp.add(cx, 0.055, cy, -a, (L * g) / 2, z.r * 0.62, F.brush, 1, 0.10, 0.12, 0.34, 0.55 * end, 0, 0, 0.5, 0.025); break; }
        default: if (!this.zone2(z, x, y, k, mine, c, end, t, dt)) mk.add(MK.ring, x, y, 0, z.r, z.r, c, 0.6);
      }
    }
  }
  wallsUp(dt) {
    const v = this.v, S = v.S; const on = new Set();
    for (const w of S.wl) { on.add(w.id); const L = Math.hypot(w.x2 - w.x1, w.y2 - w.y1), a = Math.atan2(w.y2 - w.y1, w.x2 - w.x1), age = w.T - w.left, u = Math.min(1, age / 4, w.left / 7), n = 5; for (let i = 0; i < n; i++) { const q = (i + 0.5) / n; const h = Math.sin(i * 2.7 + w.id) * 0.12; this.use(i & 1 ? 'wall' : 'rock', w.t, w.x1 + (w.x2 - w.x1) * q, (u - 1) * 1.7 - h - 0.1, w.y1 + (w.y2 - w.y1) * q, a + PI / 2 + Math.sin(i * 5 + w.id) * 0.3, 1.12 + h); } }
  }
  // what clings to people
  units(dt, al) {
    const v = this.v, S = v.S, fx = this.fx, mk = fx.mk, t = v.time;
    for (const e of v.ents.values()) {
      const u = e.un; if (!e.on || !u || e.fade < 0.3 || e.k === K.TOWER || e.k === K.CORE) continue; const x = e.sx, y = e.sy, h = e.gh || 0, id = e.id, top = e.k === K.HERO ? 2.15 : 1.35; let sh = 0, shT = 0;
      if (e.k === K.HERO && !e.dead) { const mine = u.t === v.me; mk.add(MK.foot, x, y, 0, 0.72, 0.72, mine || v.me < 0 && !u.t ? hex('#4aa0ff') : hex('#ff4b3c'), e.id === v.my ? 0.85 : 0.6); if (e.id === v.lock) mk.add(MK.ring, x, y, 0, 1, 1, C.red, 1); }
      else if (e.id === v.lock) mk.add(MK.ring, x, y, 0, u.r + 0.35, u.r + 0.35, C.red, 0.9);
      if (e.dead) continue;
      let slow = 0; const spr = (f, h1, s, c, a = 1, add = 1, m = 0, r = 0) => fx.sp.add(x, h + h1, y, r, s, s, f, m, c[0], c[1], c[2], a, add, 0, 0.7, m === 1 ? 0.02 : 0.5);
      for (const s of u.st) {
        const f = Math.min(1, s.t / 6);
        switch (s.k) {
          case 'shield': sh += s.v; shT = Math.max(shT, f); break;
          case 'stun': for (let i = 0; i < 3; i++) { const b = t * 5 + (i * TAU) / 3; fx.sp.add(x + cos(b) * 0.42, h + top + 0.05 + sin(b * 2) * 0.04, y + sin(b) * 0.42, t * 3, 0.17, 0.17, F.star, 0, 2, 1.5, 0.5, f, 1, 0, 1, 0.3); } break;
          case 'slow': slow = 1; break;
          case 'sil': spr(F.ring, top + 0.2, 0.26, C.silver, f); break;
          case 'blind': { const r = this.any(16); if (r && r.un.t !== u.t) { spr(F.wisp, top - 0.5, 0.62, [0.8, 0.9, 1.0], 0.5 * f, 0, t * 1.4); if (this.any2 !== 1 && Math.random() < dt * 9) this.snow(x, y, 1, 0.7); } else spr(F.ink, top - 0.35, 0.4, C.ink, f, 0); break; }
          case 'netted': this.use('net', 2, x, 0.5 + h, y, id, 1.05, PI / 2 * 0); break;
          case 'trapped': this.use('trapshut', 2, x, 0.04, y, id, 1.15); break;
          case 'rooted': for (let i = 0; i < 3; i++) this.use('root', 2, x + cos(i * 2.1 + id) * 0.42, -0.1, y + sin(i * 2.1 + id) * 0.42, i * 2.1 + id + PI, 0.75); break;
          case 'root': mk.add(MK.ring, x, y, 0, 0.8, 0.8, C.amber, 0.8 * f); break;
          case 'mossed': for (let i = 0; i < 3; i++) { const b = t * 0.9 + (i * TAU) / 3; fx.sp.add(x + cos(b) * 0.75, h + 0.7 + sin(t * 2 + i) * 0.2, y + sin(b) * 0.75, b, 0.15, 0.15, F.leaf, 0, C.leaf[0], C.leaf[1], C.leaf[2], 1, 0.05, 0, 0.2, 0.1); } fx.sp.add(x, 0.04, y, id, 1.0, 1.0, F.moss, 1, C.moss[0], C.moss[1], C.moss[2], 0.8, 0, 0, 0.1, 0.01); break;
          case 'hot': fx.sp.add(x, h + 1, y, 0, 1.7, 1.7, F.glow, 0, 1.3, 0.8, 0.3, 0.4, 1, 0, 0.4, 0.3); this.every('h' + id, dt, 12, () => { const b = R() * TAU, r = rr(1, 3); fx.put({ x: x + cos(b) * r, y: 0.1, z: y + sin(b) * r, vy: 1.4, f: F.ember, s: [0.08, 0.02], c: C.amber, k: 1.8, life: 0.6 }); }); break;
          case 'snuffed': fx.sp.add(x, h + top + 0.35 + sin(t * 4) * 0.06, y, 0.4 + sin(t * 2) * 0.2, 0.26, 0.3, F.feather, 0, 0.12, 0.1, 0.16, 1, 0, 0, 0.1, 0.4); fx.sp.add(x, h + top + 0.35, y, 0, 0.42, 0.42, F.wisp, 0, 0.10, 0.09, 0.15, 0.7, 0, 0, 0.1, 0.38); break;
          case 'camo': case 'inv': this.every('i' + id, dt, 10, () => fx.put({ x: x + rr(-0.4, 0.4), y: rr(0.2, 1.4), z: y + rr(-0.4, 0.4), vy: 0.6, f: F.wisp, s: [0.3, 0.6], r: R() * 6, c: C.crow, a: 0.45, add: 0, ero: 1, life: 0.6 })); break;
          case 'hush': case 'fadehit': spr(F.swirl, 0.05, 0.9, C.silver, 0.35 * f, 1, 1, t * 3); break;
          case 'openshut': spr(F.rune, 0.06, 0.95, C.petal, 0.8 * f, 1, 1, t); break;
          case 'reach': fx.sp.add(x, h + 0.06, y, -(u.f) , 1.0, 1.0, F.arc2, 1, 1.4, 1.5, 1.8, 0.8, 1, 0, 0.6, 0.03); break;
          case 'ink': for (let i = 0; i < Math.min(3, s.v || 1); i++) { const b = t * 1.6 + (i * TAU) / 3; fx.sp.add(x + cos(b) * 0.5, h + top - 0.1, y + sin(b) * 0.5, b, 0.15, 0.17, F.drop, 0, 0.05, 0.05, 0.12, 1, 0, 0, 0.9, 0.3); } break;
          case 'blood': fx.sp.add(x, 0.05, y, t * 2, 1.0, 1.0, F.swirl, 1, 1.6, 0.2, 0.12, 0.8, 1, 0, 0.5, 0.02); break;
          case 'bleed': this.every('d' + id, dt, 5, () => this.drops(x, 0.9, y, C.blood, 1, { k: 0.3, add: 0 })); break;
          case 'burn': this.every('d' + id, dt, 16, () => fx.put({ x: x + rr(-0.3, 0.3), y: h + rr(0.2, 1.1), z: y + rr(-0.3, 0.3), vy: 1.2, f: R() < 0.5 ? F.flame : F.flame2, s: [0.18, 0.3], c: C.fire, k: 1.6, life: 0.35 })); break;
          case 'cinder': spr(F.donut, 0.06, 1.3 + 0.1 * sin(t * 6), C.fire, 0.4, 1, 1); break;
          case 'still': spr(F.bubble, 0.95, 1.15, hex('#bfe8ff'), 0.9); break;
          case 'dawn': spr(F.shaft, 1.3, 1.0, GOLD, 0.7); break;
          case 'spite': spr(F.claw, 0.06, 0.8, C.red, 0.8, 1, 1, t); break;
          case 'ember': case 'tide': if (e.k === K.HERO) { const c = s.k === 'ember' ? C.fire : C.sea; fx.sp.add(x, 0.05, y, t * (s.k === 'ember' ? 0.9 : -0.9), 0.98, 0.98, F.circle, 1, c[0] * 1.4, c[1] * 1.4, c[2] * 1.4, 0.5 * f, 1, 0, 0.6, 0.015); this.every(s.k + id, dt, 3, () => { const b = R() * TAU; fx.put({ x: x + cos(b) * 0.7, y: 0.1, z: y + sin(b) * 0.7, vy: 0.9, f: s.k === 'ember' ? F.ember : F.bubble, s: [0.09, 0.04], c, k: 1.4, life: 0.8 }); }); } break;
          case 'mech': break;
          case 'chill': spr(F.donut, 0.05, 0.8, hex('#9fdcff'), 0.4 * f, 1, 1); break;
          default: this.status2(s, e, u, x, y, h, f, t, dt, top, spr);
        }
      }
      if (e.k === K.HERO && u.h > 10) this.extra(e, u, x, y, h, t, dt);
      if (slow) { fx.sp.add(x, 0.05, y, t, 0.85, 0.85, F.swirl, 1, 0.35, 0.65, 1.2, 0.6, 1, 0, 0.5, 0.02); }
      if (sh > 0) fx.sp.add(x, h + 0.95, y, t * 0.5, 1.22, 1.22, F.bubble, 0, 0.42, 0.62, 0.95, (e.riding ? 0.16 : 0.5) * shT, 0.6, 0, 0.15, 0.75);
      if (u.rec > 0) { const q = 1 - u.rec / 150; fx.sp.add(x, 0.06, y, t * 0.8, 1.5, 1.5, F.circle, 1, 1.6, 1.1, 0.4, 0.9, 1, 0, 0.8, 0.02); fx.sp.add(x, 0.065, y, -t * 1.3, 1.1, 1.1, F.rune, 1, 1.6, 1.1, 0.4, 0.4 + q * 0.6, 1, 0, 0.8, 0.025); fx.sp.add(x, 1.9, y, 0, 1.0, 1.4 + q, F.shaft, 3, 1.4, 0.95, 0.35, 0.3 + 0.6 * q, 1, 0, 0.7, 0.2); this.every('rc' + id, dt, 16 + q * 20, () => { const b = R() * TAU, r = rr(0.7, 1.4); fx.put({ x: x + cos(b) * r, y: 0.1, z: y + sin(b) * r, vy: rr(1, 2.6), f: F.ember, s: [0.07, 0.02], c: GOLD, k: 2, life: rr(0.5, 1) }); }); }
      if (e.k === K.HERO && u.dash) this.every('ds' + id, dt, 40, () => { const c = TRAIL[u.h]; if (h < 0.5) this.dust(x, y, 1, { s: 0.9 }); fx.put({ x: x - cos(u.f) * 0.5, y: h + rr(0.3, 1.5), z: y - sin(u.f) * 0.5, vx: Math.cos(u.f) * 0.01, vz: Math.sin(u.f) * 0.01, f: F.spark, m: 2, s: [0.9, 0.5], h: 0.1, c: c.k === 3 ? c.b : c.a, k: 1.2, a: 0.8, life: 0.2 }); });
      else if (e.k === K.HERO && e.spd > 3) this.every('st' + id, dt, 5, () => this.dust(x - cos(u.f) * 0.3, y - sin(u.f) * 0.3, 1, { s: 0.5, a: 0.25 }));
      // some carry a light
      if (u.k === K.HERO && u.h === 4) { const L = e.B.weapL; if (L) { L.updateWorldMatrix(true, false); const p = _p.set(0, -0.35, 0).applyMatrix4(L.matrixWorld); fx.sp.add(p.x, p.y, p.z, 0, 0.75, 0.75, F.glow, 0, 1.7, 1.0, 0.4, 0.75 + 0.1 * sin(t * 11), 1, 0, 0.8, 0.3); } mk.add(MK.range, x, y, 0, 3.2, 3.2, C.amber, 0.28); }
      if (u.k === K.PET && u.n === 'coil') { fx.sp.add(x, 1.08, y, t * 3, 0.34, 0.34, F.star, 0, 0.8, 1.6, 2, 0.8, 1, 0, 1, 0.4); this.every('co' + id, dt, 8, () => this.zap(x, 1.05, y, x + rr(-0.5, 0.5), rr(0.4, 1.4), y + rr(-0.5, 0.5), C.volt, 0.09, 0.02)); if (u.t === v.me) mk.add(MK.range, x, y, 0, u.s.range, u.s.range, C.volt, 0.2); }
      if (u.k === K.MON && u.n === MON.EMBER) this.every('em' + id, dt, 9, () => fx.put({ x: x + rr(-0.5, 0.5), y: rr(0.7, 1.3), z: y + rr(-0.5, 0.5), vy: 0.9, f: F.ember, s: [0.1, 0.03], c: C.fire, k: 1.9, life: 0.7 }));
      if (u.k === K.MON && u.n === MON.BOSS) this.every('em' + id, dt, 12, () => fx.put({ x: x + rr(-1.2, 1.2), y: rr(0.3, 2.4), z: y + rr(-1.2, 1.2), vy: 0.8, f: F.ember, s: [0.12, 0.03], c: GOLD, k: 1.7, life: 1 }));
    }
    this.mechSuit(dt);
  }
  // William's walking suit takes his place while it lasts
  mechSuit(dt) {
    const v = this.v; for (const e of v.ents.values()) {
      if (e.k !== K.HERO || e.h !== 6 || !v.kit.has('heroes/mech')) continue; const on = e.un && !e.dead && e.un.st.some((s) => s.k === 'mech'); let m = this.mechs.get(e.id);
      if (!on) { if (m && m.o.visible) { m.o.visible = false; e.swap = 0; e.o.visible = e.on; } continue; }
      if (!m) { const k = v.kit.get('heroes/mech'); m = v.figure2(k, e.t); m.body = new Body(m.f, CREEP_MOVES.mech); this.mechs.set(e.id, m); }
      m.o.visible = e.on; e.o.visible = false; m.o.position.copy(e.o.position); m.o.rotation.y = e.a; m.o.scale.setScalar(HERO[6] ? 1.15 : 1); m.u.uTeam.value.set(e.team); m.u.uFlash.value.copy(e.u.uFlash.value); m.u.uVis.value = e.u.uVis.value; m.u.uAmb.value.copy(e.u.uAmb.value);
      const a = e.body.act; if (a && a !== m.src && a.cl) { m.src = a; const i = e.body.M.atk.indexOf(a.cl); if (i >= 0 && m.body.M.atk) { const c = m.body.M.atk[i % m.body.M.atk.length]; m.body.play(c, { r: (a.r * c.d * c.hit) / (a.cl.d * a.cl.hit) }); } } m.body.step(dt, { mv: e.mv, spd: e.spd, scale: 1.7 });
    }
  }
  towers(dt) {
    const v = this.v, S = v.S, fx = this.fx, mk = fx.mk, me = v.me >= 0 ? S.u[v.me] : null, t = v.time;
    for (const e of v.ents.values()) {
      if (e.k !== K.TOWER && e.k !== K.CORE) continue; const u = e.un; if (u.dead && !e.fall) { e.fall = 1; e.u.uGlow.value = 0.15; }
      if (e.fall) { e.fall = Math.min(1, e.fall + dt * 1.1); const H = v.L.tip ? 6.6 : e.k === K.CORE ? 3.4 : 4.4; e.u.uCut.value = H - (H - 1.0) * Math.min(1, e.fall * e.fall * 1.05); e.o.position.y = -0.25 * e.fall; if (e.on) this.every('sm' + e.id, dt, 5, () => fx.put({ x: e.x + rr(-0.6, 0.6), y: 0.9, z: e.y + rr(-0.6, 0.6), vy: rr(0.6, 1.2), vx: 0.3, f: R() < 0.5 ? F.smoke : F.smoke2, s: [0.5, 1.5], r: R() * 6, vr: 0.3, c: C.dark, a: 0.4, add: 0, ero: 0.9, life: 2.2, out: 0.6 })); continue; }
      const st = e.B; if (st.ring) st.ring.rotation.y += dt * 0.7; if (st.ring2) st.ring2.rotation.y -= dt * 0.5; if (st.top) st.top.position.y = (e.topY ??= st.top.position.y) + sin(t * 1.4 + e.x) * 0.04;
      e.flash = Math.max(0, e.flash - dt * 7); e.u.uFlash.value.w = e.flash; v.light(e, e.x + v.dn[0] * 1.8, e.y + v.dn[1] * 1.8); if (!e.on) continue;
      const c = hex(e.team), h = v.L.tip ? v.L.tip[+(e.k === K.CORE)] : e.k === K.CORE ? 2.6 : 3.75, foe = v.me >= 0 && u.t !== v.me; fx.sp.add(e.x, h, e.y, 0, 1.2, 1.2, F.glow, 0, c[0] * 1.2, c[1] * 1.2, c[2] * 1.2, 0.55 + 0.08 * sin(t * 3), 1, 0, 0.5, 0.6);
      const tg = u.tgt && this.E(u.tgt), rg = v.range || 7.2;
      if (foe && me && !me.dead) { const d = Math.hypot(me.x - u.x, me.y - u.y); if (d < rg + 3) mk.add(MK.range, e.x, e.y, 0, rg, rg, u.tgt === v.my ? C.red : C.amber, (u.tgt === v.my ? 1 : 0.65) * Math.min(1, (rg + 3 - d) / 1.5)); }
      if (tg && tg.k === K.HERO && tg.on) fx.rope({ x: e.x, y: h, z: e.y, x2: tg.sx, y2: 0.9, z2: tg.sy, w: 0.05, c: C.red, kind: 1, life: 1e-4, a: 0.7 + 0.3 * sin(t * 20) });
      if (u.sh > 0) { if (v.L.wild) mk.add(MK.ring, e.x, e.y, 0, 1.9, 1.9, c, 0.34); else fx.sp.add(e.x, 0.07, e.y, t * 0.25, 2.15, 2.15, F.circle, 1, GOLD[0], GOLD[1], GOLD[2], 0.5, 1, 0, 0.4, 0.02); }
      const sh = 1 - u.hp / u.mhp; if (sh > 0.5) this.every('br' + e.id, dt, sh * 6, () => fx.put({ x: e.x + rr(-0.7, 0.7), y: rr(0.8, 2.8), z: e.y + 0.6, vy: 1, f: R() < 0.5 ? F.flame : F.smoke, s: [0.3, 0.6], c: R() < 0.5 ? C.fire : C.dark, add: R() < 0.5 ? 0.8 : 0, life: 0.7, ero: 0.6 }));
    }
  }
  // where a skill will go, while the thumb is still on it
  aim() {
    const v = this.v, a = v.aim; if (!a || v.me < 0) return; const e = this.E(v.my); if (!e || e.dead) return; const mk = this.fx.mk, x = e.sx, y = e.sy, c = a.off ? C.red : hex('#7fd0ff'), r = a.range || 0; if (r && r < 30 && a.cast !== 'self') mk.add(MK.range, x, y, 0, r, r, c, 0.55);
    const I = a.ind || ['self', 1], an = Math.atan2(a.dy, a.dx), L = Math.min(r || 3, 22);
    if (I[0] === 'line') { const q = a.cast === 'point' ? Math.max(0.6, a.l) : L; mk.add(MK.line, x + (a.dx * q) / 2, y + (a.dy * q) / 2, an, q / 2, Math.max(0.3, I[1]), c, 1); if (a.cast === 'point') mk.add(MK.ring, x + a.dx * q, y + a.dy * q, 0, I[1], I[1], c, 1); }
    else if (I[0] === 'circle') mk.add(MK.disc, x + a.dx * a.l, y + a.dy * a.l, 0, I[1], I[1], c, 1);
    else if (I[0] === 'cone') mk.add(MK.cone, x, y, an, r, r, c, 1, -1, I[1]);
    else if (I[0] === 'wall') { mk.add(MK.line, x + a.dx * a.l + a.dy * 0, y + a.dy * a.l, an + PI / 2, I[1], 0.5, c, 1); }
    else if (I[0] === 'self') mk.add(MK.disc, x, y, 0, I[1], I[1], c, 0.9);
    if (a.tg) { const t = this.E(a.tg); if (t) mk.add(MK.ring, t.sx, t.sy, 0, 1.05, 1.05, C.red, 1); }
  }
}
const _p = new V3();
more(Vfx.prototype);
