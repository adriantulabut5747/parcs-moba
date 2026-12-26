// Real people. A body is told where the hands, the feet and the blade should be, and the bones find their own way there:
// elbows and knees bend from the ends, wrists share their twist with the forearm, cloth and hair hang and swing.
import { Quaternion, Vector3 } from 'three';
import { Body, CLIPS } from './rig.js';
import { MOVES } from './moves.js';

const PI = Math.PI, TAU = PI * 2, D = PI / 180;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
// what a pose holds, in this order
export const CH = { hp: 3, hr: 3, sp: 3, hd: 3, g: 3, b: 3, lh: 3, lw: 3, on: 1, os: 1, fL: 5, fR: 5, cR: 1, cL: 1, rt: 3, ry: 3, sq: 1, blink: 1, seal: 1, el: 2, kn: 2, sh: 1, cl: 2, br: 1, um: 1, us: 1, sn: 1, dr: 1, ar: 1, sl: 1 };
export const AT = {}; let NC = 0; for (const k in CH) { AT[k] = NC; NC += CH[k]; } AT.eL = AT.el; AT.eR = AT.el + 1; // (one elbow at a time)
const ON = [AT.on, AT.os, AT.br, AT.seal, AT.blink, AT.um, AT.sn, AT.ar];
const LEGS = []; for (const k of ['hp', 'hr', 'fL', 'fR', 'kn']) for (let i = 0; i < CH[k]; i++) LEGS.push(AT[k] + i);

const LAG = []; for (const [k, s] of [['hp', -0.020], ['hr', -0.022], ['fL', -0.020], ['fR', -0.020], ['sp', -0.008], ['hd', -0.030], ['b', 0.010], ['lw', 0.012]]) for (let i = 0; i < CH[k]; i++) LAG[AT[k] + i] = s; // seconds

// ---------------------------------------------------------------- moves: a few poses, joined by curves that never overshoot
function flat(p) { const o = []; for (const k in p) { const v = Array.isArray(p[k]) ? p[k] : [p[k]]; v.forEach((x, i) => { if (x != null) o.push([AT[k] + i, x]); }); } return o; }
export function move(d, hit, idle, keys, o = {}) {
  const T = Array.from({ length: NC }, () => null), rest = !o.hold && !o.loop, end = o.end || idle;
  // a blow travels: the feet and hips go first, the back follows, then the arm, and the blade comes last
  const lag = (c, t) => (o.loop || o.hold || t <= 0 || t >= 1 ? t : clamp(t + (LAG[c] || 0) / d, 0.001, 0.999));
  for (const [t, p] of keys) for (const [c, v] of flat(p)) (T[c] ||= []).push([lag(c, t), v]);
  const tr = []; for (let c = 0; c < NC; c++) { let k = T[c]; if (!k) continue; const a = k[0][0], z = k[k.length - 1][0]; if (k[0][0] > 0) k.unshift([0, o.loop ? k[k.length - 1][1] : idle[c]]); if (k[k.length - 1][0] < 1) k.push([1, o.loop ? k[0][1] : rest ? end[c] : k[k.length - 1][1]]); tr.push([c, curve(k, o.loop), o.loop ? 0 : a, rest ? z : 1]); }
  return { d, hit, tr, ...o };
}
function curve(k, loop) {
  const n = k.length, x = k.map((q) => q[0]), y = k.map((q) => q[1]), h = [], s = [], m = new Array(n).fill(0); for (let i = 0; i < n - 1; i++) { h.push(x[i + 1] - x[i]); s.push((y[i + 1] - y[i]) / h[i]); }
  const at = (a, b, ha, hb) => (a * b <= 0 ? 0 : (3 * (ha + hb)) / ((2 * hb + ha) / a + (hb + 2 * ha) / b));
  for (let i = 1; i < n - 1; i++) m[i] = at(s[i - 1], s[i], h[i - 1], h[i]);
  if (loop && n > 2) m[0] = m[n - 1] = at(s[n - 2], s[0], h[n - 2], h[0]);
  return { x, y, m, n };
}
function val(c, t) { const { x, y, m, n } = c; if (t <= x[0]) return y[0]; if (t >= x[n - 1]) return y[n - 1]; let i = 0; while (t > x[i + 1]) i++; const h = x[i + 1] - x[i], u = (t - x[i]) / h, v = 1 - u; return y[i] * (1 + 2 * u) * v * v + y[i + 1] * u * u * (3 - 2 * u) + h * u * v * (m[i] * v - m[i + 1] * u); }

// ---------------------------------------------------------------- small tools
const soft = (v, lo, hi, b = 12) => (v > hi - b ? hi - b + b * (1 - Math.exp(-(v - hi + b) / b)) : v < lo + b ? lo + b - b * (1 - Math.exp((v - lo - b) / b)) : v);   // eases up to a limit, never past it
const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), Q = () => new Quaternion(), X = V(1), Y = V(0, 1), Z = V(0, 0, 1);
const t0 = V(), t1 = V(), t2 = V(), t3 = V(), t4 = V(), q0 = Q(), q1 = Q(), q2 = Q(), q3 = Q();
const euler = (q, p, y, r) => { q.setFromAxisAngle(Y, y * D); q3.setFromAxisAngle(X, p * D); q.multiply(q3); q3.setFromAxisAngle(Z, r * D); return q.multiply(q3); };
// the turn that carries one pair of directions onto another
function basis(q, a, b) { const c = t3.crossVectors(a, b).normalize(), e = t4.crossVectors(c, a).normalize(); const m00 = a.x, m10 = a.y, m20 = a.z, m01 = e.x, m11 = e.y, m21 = e.z, m02 = c.x, m12 = c.y, m22 = c.z, tr = m00 + m11 + m22; let s;
  if (tr > 0) { s = 0.5 / Math.sqrt(tr + 1); q.set((m21 - m12) * s, (m02 - m20) * s, (m10 - m01) * s, 0.25 / s); } else if (m00 > m11 && m00 > m22) { s = 2 * Math.sqrt(1 + m00 - m11 - m22); q.set(0.25 * s, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s); } else if (m11 > m22) { s = 2 * Math.sqrt(1 + m11 - m00 - m22); q.set((m01 + m10) / s, 0.25 * s, (m12 + m21) / s, (m02 - m20) / s); } else { s = 2 * Math.sqrt(1 + m22 - m00 - m11); q.set((m02 + m20) / s, (m12 + m21) / s, 0.25 * s, (m10 - m01) / s); } return q.normalize(); }
const twistOf = (q, ax, out) => { const d = q.x * ax.x + q.y * ax.y + q.z * ax.z; out.set(ax.x * d, ax.y * d, ax.z * d, q.w); const l = out.length(); return l < 1e-6 ? out.identity() : (out.w < 0 ? out.set(-out.x, -out.y, -out.z, -out.w) : out).normalize(); };

export class Person extends Body {
  constructor(fig, key) {
    const M = MOVES[key](move, AT, NC, fig.meta); super(fig, M); this.key = key; const F = () => new Float32Array(NC); this.p = F(); this.off = F(); this.last = F(); this.b0 = F(); this.sx = F(); this.sv = F(); this.last.set(M.idle); this.mt = fig.meta; this.nb = 2 + Math.random() * 3; this.bk = 0; this.fr = 1; this.gd = null; this.psi = { L: 0, R: 0 }; this.fv = { L: 0, R: 0 }; this.fp = null;
    const R = (this.R = {}); for (const [n, , x, y, z] of fig.meta.bones) R[n] = V(x, y, z); this.W = {}; this.P = {}; for (const n of ['hips', 'spine', 'chest', 'neck', 'head', 'hat', 'clavL', 'clavR', 'armL', 'armR', 'foreL', 'foreR', 'handL', 'handR', 'legL', 'legR', 'shinL', 'shinR', 'footL', 'footR', 'weapR', 'saya']) { this.W[n] = Q(); this.P[n] = R[n]?.clone() || V(); }
    const K = fig.meta.kat, v = (a) => V(...a), S = (this.S = {}), G = M.grip;
    for (const [s, g] of [['R', 1], ['L', -1]]) { const mir = (a) => { const w = v(a); w.x *= g; return w; }, k = mir(K.k), e = mir(K.edge), c = mir(K.c), H = R['hand' + s], o = (S[s] = { k, e, inv: basis(Q(), k, e).invert(), c: c.clone().sub(H), g, fl: V().crossVectors(k, e).normalize() });
      const A = R['arm' + s], E = R['fore' + s]; o.a = A.distanceTo(E); o.b = E.distanceTo(H); o.d0 = E.clone().sub(A).normalize(); o.d1 = H.clone().sub(E).normalize(); o.n = V().crossVectors(o.d0, o.d1).normalize(); o.i0 = basis(Q(), o.d0, o.n).invert(); o.i1 = basis(Q(), o.d1, o.n).invert();
      const kn = V(); for (const i of [2, 3, 4, 5]) kn.addScaledVector(R['f' + i + '1' + s], 0.25); const f = R['f31' + s].clone().add(R['f41' + s]).multiplyScalar(0.5).sub(H).normalize(), pal = c.clone().sub(kn).addScaledVector(f, -0.012).normalize(); o.fx = V().crossVectors(f, pal).normalize(); o.f = f; o.pal = pal; o.c.addScaledVector(pal, G.off[0]).addScaledVector(f, G.off[1]); // where the middle of a handle lies in the closed hand
      const pc = mir(G.pinch.c), pu = mir(G.pinch.up), pi = mir(G.pinch.in); o.pinch = { c: pc, inv: basis(Q(), pu, pi).invert() };
      const a = R['f11' + s], b = R['f12' + s], t = R['f13' + s]; o.tx = V().crossVectors(t0.copy(b).sub(a), t1.copy(t).sub(b)).normalize();
      const lA = R['leg' + s], lK = R['shin' + s], lF = R['foot' + s], l = (o.leg = { a: lA.distanceTo(lK), b: lK.distanceTo(lF), d0: lK.clone().sub(lA).normalize(), d1: lF.clone().sub(lK).normalize() }); l.h = V(-1, 0, 0); l.i0 = basis(Q(), l.d0, l.h).invert(); l.i1 = basis(Q(), l.d1, l.h).invert(); l.ball = R['toe' + s].clone().sub(lF); l.ank = lF.y; l.x = lF.x; }
    const Y_ = fig.meta.saya; if (Y_ && fig.B.sp_sc_0) { const h = R.sp_sc_0, m = v(Y_.m), e = v(Y_.e), d = e.clone().sub(m).normalize(); this.sy = { h, m: m.clone().sub(h), d, len: e.distanceTo(h), long: v(Y_.long), g: m.clone().sub(h).addScaledVector(d, G.koi), inv: null, x: V(), v: V(), live: false }; }
    this.sp = cloth(fig, this);
  }
  play(cl, o = {}) { let k = cl; for (const n in CLIPS) if (CLIPS[n] === cl) { k = this.M.set[n] || this.M.set.STUDY; break; } this.act = { cl, k, t: 0, r: 1, ...o }; if (k.hold && o.hold == null && !k.loop) this.act.hold = false; this.jolt(Math.max(k.blend ?? 0.12, o.blend ?? 0)); }
  step(dt, { mv = 0, spd = 0, scale = 1 } = {}) {
    const p = this.p, M = this.M, a = this.act, I = M.idle; this.t += dt; this.mv += (mv - this.mv) * Math.min(1, dt * 12); const m = smooth(this.mv), k0 = 1 - m; p.set(I);
    // after a blow he stays in the guard it ended in for a moment, then settles, one foot after the other
    if (this.gd) { const g = this.gd; g.t += dt; const u = (g.t - g.hold) / g.out; if (u >= 1 || m > 0.99) this.gd = null; else for (let i = 0; i < NC; i++) { const w = i >= AT.fL && i < AT.fL + 5 ? 1 - smooth(u / 0.5) : i >= AT.fR && i < AT.fR + 5 ? 1 - smooth((u - 0.42) / 0.5) : 1 - smooth(u); p[i] += (g.p[i] - I[i]) * w * k0; } }
    // standing: he breathes in quicker than he breathes out, his weight goes from foot to foot, and the blade follows late
    { const L = M.life, br = (t) => { const f = t / L.breath - Math.floor(t / L.breath); return (f < 0.4 ? smooth(f / 0.4) : 1 - smooth((f - 0.4) / 0.6)) * 2 - 1; }, T = this.t, b = br(T), b1 = br(T - 0.16), b2 = br(T - 0.30), w = (t) => Math.sin(t * L.sway) * 0.85 + Math.sin(t * L.sway * 0.43 + 1.3) * 0.45, bz = br(T - 0.10), s0 = w(T), s1 = w(T - 0.22), s2 = w(T - 0.45), n = Math.sin(T * 0.53 + 0.6) * Math.sin(T * 0.31), k = k0 * L.k; this.air = b;
      p[AT.hp] += s0 * 0.036 * k; p[AT.hp + 1] += (b * 0.017 - Math.abs(s0) * 0.010) * k; p[AT.hp + 2] += (Math.sin(T * L.sway * 0.7) * 0.014 - b * 0.006) * k; p[AT.hr] -= b * 1.4 * k; p[AT.hr + 1] += s0 * 3.6 * k; p[AT.hr + 2] -= s0 * 2.6 * k;
      p[AT.sp] -= bz * (2 + 1.6 * k0); p[AT.sp + 1] -= s1 * 4.4 * k; p[AT.sp + 2] += s1 * 3.6 * k; p[AT.hd] += b1 * (1 + 1.4 * k0); p[AT.hd + 1] += n * 11 * k; p[AT.hd + 2] -= s1 * 1.4 * k;
      p[AT.g] += s2 * 2.6 * k; p[AT.g + 2] += b1 * 0.020 * k; p[AT.b] += s2 * 4.5 * k; p[AT.b + 1] += b2 * 5 * k; p[AT.b + 2] += s2 * 4 * k; p[AT.lh + 2] += b1 * 0.016; p[AT.cl] += bz * 4 + 1.5; p[AT.cl + 1] += b1 * 4 + 1.5; p[AT.cR] += 0.02 * Math.max(0, Math.sin(T * 0.9)) ** 8; }
    if (m > 0.004) { this.ph = (this.ph + (dt * (spd || 5) / scale / M.run.len) * TAU) % TAU; const r = (this.br ||= new Float32Array(NC)); M.run.at(r, this.ph, spd / scale); for (let i = 0; i < NC; i++) p[i] += (r[i] - p[i]) * m; }
    let cut = 0;
    if (a) { a.t += dt * a.r; const c = a.k; let t = a.at != null ? a.at : a.t / c.d; if (a.loop || c.loop) t %= 1; const done = t >= 1 && !a.hold && !a.loop && !c.loop && a.at == null; t = Math.min(1, t); const lw = m > 0 && !a.solid && !c.solid ? m : 0, en = c.end; cut = a.at != null ? 2 : 1;
      this.b0.set(p); // at both ends a move grows out of whatever the body was doing
      for (const [ch, cu, ta, tb] of c.tr) { let v = val(cu, t); const e = t < ta ? 1 - smooth(t / ta) : t > tb ? smooth((t - tb) / (1 - tb)) : 0; if (e) v += (p[ch] - I[ch]) * e; p[ch] += (v - p[ch]) * (LEGS.includes(ch) ? 1 - lw : 1); }
      if (c.fx) c.fx(p, t, a);
      if (done) { this.act = null; if (en && m < 0.3) { this.gd = { p: en, t: 0, hold: c.rest ?? 0.30, out: c.settle ?? 0.85 }; } else { p.set(this.b0); this.jolt(c.out ?? 0.16); } } }
    if (this.jl) { for (let i = 0; i < NC; i++) this.off[i] = this.off[i] - p[i]; for (const i of [AT.rt, AT.rt + 1, AT.rt + 2]) while (Math.abs(this.off[i]) > 180) this.off[i] -= Math.sign(this.off[i]) * 360; this.jl = 0; }
    if (this.fade > 0) { this.fade = Math.max(0, this.fade - dt * this.fs); const w = smooth(this.fade); for (let i = 0; i < NC; i++) p[i] += this.off[i] * w; }
    for (const i of ON) p[i] = clamp(p[i], 0, 1); // a hand is on the scabbard or it isn't: a curve that overshoots must not ask for more
    this.last.set(p);
    if (this.flinch > 0) { this.flinch = Math.max(0, this.flinch - dt * 5); const w = this.flinch * this.flinch; p[AT.sp] -= 11 * w; p[AT.sp + 1] += 7 * w; p[AT.hd] -= 9 * w; p[AT.hp + 2] -= 0.03 * w; p[AT.cl] += 6 * w; p[AT.cl + 1] += 6 * w; p[AT.blink] = Math.max(p[AT.blink], w); }
    this.weigh(dt, cut === 2, m);
    // eyes close now and then
    this.nb -= dt; if (this.nb < 0) { this.bk = 1; this.nb = 1.6 + Math.random() * 4; } if (this.bk > 0) { this.bk = Math.max(0, this.bk - dt * 7); p[AT.blink] = Math.max(p[AT.blink], Math.sin(PI * this.bk) ** 0.7); }
    this.apply(dt); this.sp?.step(dt);
  }
  // Heavy things come late and swing past: the head, the back, the free arm. Feet leave the ground to travel.
  weigh(dt, still, m) {
    const p = this.p, x = this.sx, v = this.sv; if (still || !this.wt || dt > 0.2) { x.set(p); v.fill(0); this.wt = 1; this.fp = null; return; }
    const free = clamp(1 - Math.max(p[AT.on], p[AT.os], p[AT.br]), 0, 1), n = Math.max(1, Math.ceil(dt * 120)), h = dt / n;
    for (const [c, k, f, z, w] of [[AT.hd, 3, 3.4, 0.70, 1], [AT.sp, 3, 7.5, 0.60, 1], [AT.lh, 3, 3.6, 0.58, free], [AT.lw, 3, 3.2, 0.5, free], [AT.b, 3, 9, 0.62, 1], [AT.cl, 2, 5, 0.6, 1]]) for (let i = c; i < c + k; i++) { const W2 = (TAU * f) ** 2, Z2 = 2 * z * TAU * f; for (let j = 0; j < n; j++) { v[i] += h * (W2 * (p[i] - x[i]) - Z2 * v[i]); x[i] += h * v[i]; } p[i] += (x[i] - p[i]) * w; }
    if (dt < 1e-5) return; const q = (this.fp ||= { L: [p[AT.fL], p[AT.fL + 2]], R: [p[AT.fR], p[AT.fR + 2]] });
    for (const s of ['L', 'R']) { const f = AT['f' + s], sp = Math.hypot(p[f] - q[s][0], p[f + 2] - q[s][1]) / dt; q[s][0] = p[f]; q[s][1] = p[f + 2]; this.fv[s] += (Math.min(sp, 6) - this.fv[s]) * Math.min(1, dt * 26); const up = clamp((this.fv[s] - 0.05) * 0.17, 0, 0.10) * (1 - m); if (up > p[f + 1]) { p[f + 4] += (up - p[f + 1]) * 150; p[f + 1] = up; } }
  }
  apply(dt = 0) {
    const p = this.p, B = this.B, W = this.W, P = this.P, R = this.R, S = this.S; const v3 = (o, k) => o.set(p[AT[k]], p[AT[k] + 1], p[AT[k] + 2]);
    // the trunk
    const sq = p[AT.sq]; B.root.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5); euler(B.root.quaternion, p[AT.rt], p[AT.rt + 1], p[AT.rt + 2]); B.root.position.set(p[AT.ry + 2], p[AT.ry], p[AT.ry + 1]);
    euler(W.hips, p[AT.hr], p[AT.hr + 1], p[AT.hr + 2]); const hip = P.hips.copy(R.hips).add(v3(t0, 'hp'));
    // the feet: standing on the ball when the heel is up, on the heel when the toes are
    const foot = (this.ft ||= { L: { q: Q(), a: V() }, R: { q: Q(), a: V() } }), put = (s, pit) => { const l = S[s].leg, f = AT['f' + s], o = foot[s]; o.pit = pit; q0.setFromAxisAngle(Y, p[f + 3] * D); q1.setFromAxisAngle(X, pit * D); o.q.multiplyQuaternions(q0, q1); t0.copy(pit > 0 ? l.ball : t1.set(0, -l.ank, -0.05)); o.a.set(p[f], l.ank + p[f + 1], p[f + 2]).add(t1.copy(t0).applyQuaternion(q0)).sub(t2.copy(t0).applyQuaternion(o.q)); };
    for (const s of ['L', 'R']) put(s, p[AT['f' + s] + 4]);
    for (let n = 0; n < 2; n++) for (const s of ['L', 'R']) { const l = S[s].leg; t0.copy(R['leg' + s]).sub(R.hips).applyQuaternion(W.hips).add(hip); const d = t0.distanceTo(foot[s].a), mx = (l.a + l.b) * 0.985; if (d > mx && p[AT['f' + s] + 1] < 0.12) hip.y -= Math.min(0.2, (d - mx) * 1.05); }
    B.hips.position.copy(hip); B.hips.quaternion.copy(W.hips);
    // an ankle only bends so far: past that the heel comes up
    for (const s of ['L', 'R']) { const f = AT['f' + s]; this.leg(s, foot[s], p[AT.kn + (s === 'L' ? 0 : 1)], p[f + 1], foot[s].pit, p[f + 3]); if (p[f + 1] < 0.03) { t0.copy(P['shin' + s]).sub(P['foot' + s]).applyQuaternion(q0.copy(foot[s].q).invert()); const lean = Math.atan2(t0.z, t0.y) / D; if (lean > 30) { put(s, foot[s].pit + Math.min(46, (lean - 30) * 1.25)); this.leg(s, foot[s], p[AT.kn + (s === 'L' ? 0 : 1)], p[f + 1], foot[s].pit, p[f + 3]); } } }
    // the back turns more the higher it goes
    euler(q0, p[AT.sp] * 0.42, p[AT.sp + 1] * 0.34, p[AT.sp + 2] * 0.46); B.spine.quaternion.copy(q0); W.spine.multiplyQuaternions(W.hips, q0); P.spine.copy(R.spine).sub(R.hips).applyQuaternion(W.hips).add(hip);
    euler(q0, p[AT.sp] * 0.58, p[AT.sp + 1] * 0.66, p[AT.sp + 2] * 0.54); B.chest.quaternion.copy(q0); W.chest.multiplyQuaternions(W.spine, q0); P.chest.copy(R.chest).sub(R.spine).applyQuaternion(W.spine).add(P.spine);
    if (B.rib) { const b = (this.air || 0) * 0.5 + 0.5; B.rib.scale.set(1 + b * 0.022, 1 + b * 0.014, 1 + b * 0.052); B.rib.position.copy(R.rib).sub(R.chest); B.rib.position.y += b * 0.004; B.rib.position.z += b * 0.003; }
    // the head keeps its own aim, as far as a neck allows
    euler(q1, p[AT.hd] - (this.gaze ? this.gaze * 46 * (0.5 + 0.5 * Math.cos(this.f.mesh.rotation.y)) : 0), p[AT.hd + 1] + (this.eyes || 0), p[AT.hd + 2]); q2.copy(W.chest).invert().multiply(q1); if (q2.w < 0) q2.set(-q2.x, -q2.y, -q2.z, -q2.w); const an = 2 * Math.acos(clamp(q2.w, -1, 1)), mx = 72 * D; if (an > mx) q2.copy(q3.identity().slerp(q2, mx / an)); q3.identity().slerp(q2, 0.42); B.neck.quaternion.copy(q3); B.head.quaternion.copy(q0.copy(q3).invert().multiply(q2)); W.neck.multiplyQuaternions(W.chest, q3); W.head.multiplyQuaternions(W.chest, q2); P.neck.copy(R.neck).sub(R.chest).applyQuaternion(W.chest).add(P.chest); P.head.copy(R.head).sub(R.neck).applyQuaternion(W.neck).add(P.neck);
    if (R.hat) { W.hat.copy(W.head); P.hat.copy(R.hat).sub(R.head).applyQuaternion(W.head).add(P.head); }
    const bl = p[AT.blink]; for (const s of ['L', 'R']) if (B['lid' + s]) B['lid' + s].quaternion.setFromAxisAngle(X, bl * (this.M.lid || 36) * D);
    // the blade: where it's held, and how the wrist that holds it is bent, tipped and turned
    const cy = R.chest.y + (P.chest.y - R.chest.y) * 0.8, az = p[AT.g] * D, r = p[AT.g + 1]; const G = (this.G ||= V()).set(P.chest.x + Math.sin(az) * r, cy + p[AT.g + 2], P.chest.z + Math.cos(az) * r);
    const o = S.R, K = (this.K ||= V()), Ed = (this.Ed ||= V()), qs = (this.qs ||= Q()); this.arm('R', null, G, 0, o.c, 0, dt);
    q0.copy(W.handR).multiply(q1.setFromAxisAngle(o.fl, o.slip * D)); qs.copy(q0); K.copy(o.k).applyQuaternion(qs); Ed.copy(o.e).applyQuaternion(qs); G.copy(o.c).applyQuaternion(W.handR).add(P.handR);
    const gd = Math.max(0.004, 0.0095 + 0.0009 * o.slip); G.addScaledVector(K, gd); // the more the sword tips in the hand, the further forward it is held, so the guard stays clear of the first finger
    if (B.weapR) { B.weapR.quaternion.copy(q1.copy(W.handR).invert().multiply(qs)); W.weapR.copy(qs); B.weapR.position.copy(o.k).applyQuaternion(q1).multiplyScalar(gd).add(o.c); P.weapR.copy(G); }
    // the left hand: on the hilt, on the scabbard, on the brim of the hat, or free
    this.saya(dt); const on = p[AT.on], os = p[AT.os], bm = p[AT.br], az2 = p[AT.lh] * D, r2 = p[AT.lh + 1], T = (this.TL ||= V()).set(P.chest.x + Math.sin(az2) * r2, cy + p[AT.lh + 2], P.chest.z + Math.cos(az2) * r2), l = S.L, c = (this.cl ||= V()).copy(l.c); let ql = null, w = 0; const Y1 = this.sy;
    if (Y1 && os > 0.001) { t0.copy(Y1.g).applyQuaternion(W.saya).add(P.saya); T.lerp(t0, os); if (os >= on && os >= bm) { ql = basis(this.ql ||= Q(), t1.copy(Y1.d).negate().applyQuaternion(W.saya), t2.copy(Y1.eg ||= this.koi()).applyQuaternion(W.saya)).multiply(l.inv); w = os; } }
    if (on > 0.001) { t0.copy(G).addScaledVector(K, p[AT.sl] - (this.M.grip.two ?? 0.107) - gd); T.lerp(t0, on); if (on > os && on >= bm) { ql = basis(this.ql ||= Q(), K, Ed).multiply(l.inv); w = on; } }
    // the bowstring: three fingers hooked on it, the forearm behind the arrow
    const nk = this.M.nock, sn = nk ? p[AT.sn] : 0; if (sn > 0.001) { t0.copy(G).addScaledVector(K, nk.up).addScaledVector(Ed, nk.at(p[AT.dr])); T.lerp(t0, sn); ql = basis(this.ql ||= Q(), K, Ed).multiply(l.inv); w = sn; c.addScaledVector(l.f, nk.hook * sn); }
    if (bm > 0.001 && this.M.hat) { const h = this.M.hat, a = h.at * D; t1.set(...h.n).normalize(); t2.set(Math.sin(a), 0, Math.cos(a)); t2.addScaledVector(t1, -t2.dot(t1)).normalize(); t0.set(...h.c).addScaledVector(t2, h.r - 0.012).sub(R.head).applyQuaternion(W.head).add(P.head); T.lerp(t0, bm); if (bm > os && bm > on) { ql = basis(this.ql ||= Q(), t1.applyQuaternion(W.head), t2.negate().applyQuaternion(W.head)).multiply(l.pinch.inv); w = bm; } c.lerp(l.pinch.c, bm); }
    this.arm('L', ql, T, w, c, bm > 0.5 ? 0 : 1, dt);
    this.fingers('R', p[AT.cR], smooth((p[AT.cR] - 0.55) / 0.4), 0, 0, 0); this.fingers('L', p[AT.cL], on, os, p[AT.seal], bm);
    this.M.prop?.(this, p, AT, dt);
  }
  koi() { const a = V(...this.mt.saya.long), d = this.sy.d; a.addScaledVector(d, -a.dot(d)).normalize(); if (this.M.grip.koiroll) a.applyAxisAngle(d, this.M.grip.koiroll * D); return a; }
  // The scabbard hangs from the belt: it swings, it knocks against the leg, and it stays put while the hand holds it.
  saya(dt) {
    const y = this.sy; if (!y) return; const W = this.W, P = this.P, R = this.R, B = this.B.sp_sc_0, m = this.f.mesh, os = this.p[AT.os]; P.saya.copy(y.h).sub(R.hips).applyQuaternion(W.hips).add(P.hips); const aim = t0.copy(y.d).applyQuaternion(W.hips).multiplyScalar(y.len).add(P.saya);
    if (!y.live || !(y.x.lengthSq() < 1e4) || this.act?.at != null) { y.x.copy(aim); y.v.set(0, 0, 0); y.live = true; }
    // reckoned in his own frame; turning on the spot drags it behind
    const ry = m.rotation.y, dr = Math.atan2(Math.sin(ry - (y.ry ?? ry)), Math.cos(ry - (y.ry ?? ry))); y.ry = ry; if (Math.abs(dr) < 1) { t1.copy(y.x).sub(P.saya).applyAxisAngle(Y, -dr * (1 - os)); y.x.copy(P.saya).add(t1); }
    const n = Math.max(1, Math.ceil(dt * 120)), h = Math.min(dt, 0.1) / n, k = 260 + 2400 * os, c = 2 * Math.sqrt(k) * (0.36 + 0.6 * os);
    for (let i = 0; i < n; i++) { y.v.addScaledVector(t1.copy(aim).sub(y.x), h * k).multiplyScalar(Math.max(0, 1 - h * c)); y.v.y -= h * 5 * (1 - os); y.x.addScaledVector(y.v, h);
      for (const q of ['L', 'R']) for (const f of [0.45, 0.75, 1]) { const pt = t1.copy(P.saya).lerp(y.x, f), lo = pt.y < P['shin' + q].y, A = lo ? P['shin' + q] : P['leg' + q], C = lo ? P['foot' + q] : P['shin' + q], ab = t2.copy(C).sub(A), u = clamp(t3.copy(pt).sub(A).dot(ab) / ab.lengthSq(), 0, 1), rr = (lo ? 0.105 : 0.125) - 0.02 * u; t3.copy(A).addScaledVector(ab, u); t4.copy(pt).sub(t3); const l = t4.length(); if (l < rr && l > 1e-4) { t4.multiplyScalar(((rr - l) / l) / f); y.x.add(t4); y.v.addScaledVector(t4, 0.3 / Math.max(h, 1e-3) * 0.2); } }
      t1.copy(y.x).sub(P.saya).normalize(); y.x.copy(P.saya).addScaledVector(t1, y.len); y.v.addScaledVector(t1, -y.v.dot(t1)); }
    q0.setFromUnitVectors(t1.copy(y.d).applyQuaternion(W.hips), t2.copy(y.x).sub(P.saya).normalize()); W.saya.multiplyQuaternions(q0, W.hips); if (B) B.quaternion.copy(q0.copy(W.hips).invert().multiply(W.saya));
  }
  // Shoulder to hand. qh: how the hand must be turned (w = 0: free), T: where the thing it holds is, c: where in the hand it lies, sl: a handle can lie more or less slantwise
  arm(s, qh, T, w, c, sl, dt) {
    const p = this.p, B = this.B, W = this.W, P = this.P, R = this.R, o = this.S[s], L = s === 'L', g = L ? 1 : -1, qc = W['clav' + s], cn = P['clav' + s].copy(R['clav' + s]).sub(R.chest).applyQuaternion(W.chest).add(P.chest), H = (o.H ||= V()), hand = W['hand' + s], Sh = P['arm' + s], E = P['fore' + s], up = p[AT.cl + (L ? 0 : 1)], pole = (o.pole ||= V()), side = (o.side ||= V()), d = (o.dv ||= V()), u = (o.u ||= V()), f = (o.fv ||= V()), n = (o.nn ||= V()), qa = W['arm' + s], qf = W['fore' + s], fr = (this.qfree ||= {})[s] || (this.qfree[s] = Q().copy(W.chest)), loc = (o.loc ||= Q()), tw = (o.tw ||= Q()), rv = (o.rv ||= V());
    const held = qh ? w : 0, search = held > 0.35; let slip = 0, ps = search ? this.psi[s] : 0, ca = 1, sa = 0, l = 1; const e0 = p[AT.el + (L ? 0 : 1)] * D * g;
    const elbow = (a) => { t1.copy(pole).multiplyScalar(Math.cos(a)).addScaledVector(side, Math.sin(a)); E.copy(Sh).addScaledVector(d, o.a * ca).addScaledVector(t1, o.a * sa); u.copy(E).sub(Sh).normalize(); f.copy(H).sub(E).normalize(); n.crossVectors(u, f).normalize(); basis(qf, f, n).multiply(o.i1); };
    // how a wrist sits: rv.x bent (+ to the palm), rv.y tipped (+ to the little finger), rv.z the forearm's turn from thumb-up (+ palm up)
    const wrist = () => { loc.copy(qf).invert().multiply(hand); twistOf(loc, o.d1, tw); q2.copy(tw).invert().multiply(loc); if (q2.w < 0) q2.set(-q2.x, -q2.y, -q2.z, -q2.w); const h = Math.sqrt(Math.max(0, 1 - q2.w * q2.w)), a = h < 1e-5 ? 2 : (2 * Math.atan2(h, q2.w)) / h; rv.set(a * (q2.x * o.fx.x + q2.y * o.fx.y + q2.z * o.fx.z) / D, (-g * a * (q2.x * o.pal.x + q2.y * o.pal.y + q2.z * o.pal.z)) / D, 0); let z = (-g * 2 * Math.atan2(tw.x * o.d1.x + tw.y * o.d1.y + tw.z * o.d1.z, tw.w)) / D - 38; z -= 360 * Math.round(z / 360); rv.z = z; return rv; };
    const ov = (x, a, b) => (x < a ? a - x : x > b ? x - b : 0) ** 2;
    for (let it = 0; it < 4; it++) {
      hand.copy(fr); if (qh) { q1.copy(qh); if (sl && slip) q1.multiply(q0.setFromAxisAngle(o.fl, -slip * D)); hand.slerp(q1, w); }
      H.copy(c).applyQuaternion(hand).multiplyScalar(-1).add(T);
      // the collarbone and the shoulder blade go with the arm: a third of every lift is theirs
      t0.copy(H).sub(cn).normalize(); q0.copy(W.chest).invert(); t0.applyQuaternion(q0); const rise = clamp((t0.y + 0.35) * 24 + up, -8, 34), fw = clamp((t0.z - 0.25) * 20 * (t0.x * g > -0.2 ? 1 : 1.4), -16, 22); euler(q1, 0, -g * fw, g * rise); B['clav' + s].quaternion.copy(q1); qc.multiplyQuaternions(W.chest, q1); Sh.copy(R['arm' + s]).sub(R['clav' + s]).applyQuaternion(qc).add(cn);
      d.copy(H).sub(Sh); l = d.length(); const mx = (o.a + o.b) * 0.975; d.multiplyScalar(1 / l); o.cut = Math.max(0, l - mx); if (l > mx) { H.addScaledVector(d, mx - l); l = mx; } l = Math.max(l, Math.abs(o.a - o.b) + 0.06);
      // the elbow hangs down and out; it lifts when the hand goes over the shoulder
      const hi = smooth((H.y - Sh.y + 0.05) / 0.35); pole.set(g * (0.55 + 0.6 * hi), -0.80 + 0.55 * hi, -0.42 + 0.45 * hi).applyQuaternion(W.chest); pole.addScaledVector(d, -pole.dot(d)).normalize(); if (e0) pole.applyAxisAngle(d, e0); side.crossVectors(d, pole); ca = clamp((o.a * o.a + l * l - o.b * o.b) / (2 * o.a * l), -1, 1); sa = Math.sqrt(1 - ca * ca);
      // and it finds the place where the wrist is easiest
      if (search && it === 1) { let bi = 0, bc = 1e18; const C = []; for (let i = 0; i < 13; i++) { const a = (i - 6) * 13 * D; elbow(a); wrist(); t2.copy(E).sub(P.chest).applyQuaternion(q0.copy(W.chest).invert()); const inn = Math.max(0, 0.21 - t2.x * g) * (t2.z < 0.16 ? 1 : 0.3), hs = Math.max(0, E.y - Math.max(Sh.y, H.y) - 0.02), v = 4 * ov(rv.x, -38, 34) + 4 * ov(rv.y, -12, 26) + 2.5 * ov(rv.z, -58, 62) + 0.10 * rv.x * rv.x + 0.12 * (rv.y - 8) ** 2 + 0.03 * rv.z * rv.z + 0.055 * (a / D) ** 2 + 26000 * inn * inn + 30000 * hs * hs; C.push(v); if (v < bc) { bc = v; bi = i; } }
        let a = bi - 6; if (bi > 0 && bi < 12) { const x = C[bi - 1], y = C[bi], z = C[bi + 1], q = x - 2 * y + z; if (q > 1e-6) a += clamp((0.5 * (x - z)) / q, -0.5, 0.5); } const go = a * 13 * D; ps = this.act?.at != null || !dt ? go : ps + (go - ps) * (1 - Math.exp(-dt * 26)); this.psi[s] = ps; }
      elbow(ps * (search ? 1 : 0)); wrist();
      if (sl && held > 0.4) slip = clamp(slip + (rv.y - 9) * 0.8, -15, 13) * clamp(held * 2 - 0.8, 0, 1);
      if (held < 0.999) { const k = L ? AT.lw : AT.b, x = p[k], y = p[k + 1], z = p[k + 2]; t0.copy(o.fx).multiplyScalar(x * D).addScaledVector(o.pal, -g * y * D); const a = t0.length(); q1.setFromAxisAngle(a > 1e-6 ? t0.multiplyScalar(1 / a) : o.fx, a); q0.setFromAxisAngle(o.d1, -g * (z + 38) * D); fr.multiplyQuaternions(qf, q0.multiply(q1)); if (!L) slip = clamp((y - 9) * 0.85, -15, 18); }
    }
    // no wrist goes past what a wrist can do
    const x = soft(rv.x, -56, 54), yy = soft(rv.y, -22, 34, 8), z = soft(rv.z, -88, 86); o.over = Math.hypot(x - rv.x, yy - rv.y, z - rv.z); o.wr = [rv.x, rv.y, rv.z]; if (o.over > 0.05) { t0.copy(o.fx).multiplyScalar(x * D).addScaledVector(o.pal, -g * yy * D); const a = t0.length(); q1.setFromAxisAngle(a > 1e-6 ? t0.multiplyScalar(1 / a) : o.fx, a); q2.setFromAxisAngle(o.d1, -g * (z + 38) * D); hand.multiplyQuaternions(qf, q2.multiply(q1)); }
    P['hand' + s].copy(H); o.slip = slip; basis(qa, u, n).multiply(o.i0);
    // give each bone its share: the upper arm and the forearm take their twist lower down, the joints turn half way
    q0.copy(qc).invert().multiply(qa); twistOf(q0, o.d0, q1); q2.copy(q0).multiply(q3.copy(q1).invert()); if (q2.w < 0) q2.set(-q2.x, -q2.y, -q2.z, -q2.w); B['arm' + s].quaternion.copy(q2); B['armt' + s].quaternion.copy(q1);
    if (B['sho' + s]) B['sho' + s].quaternion.identity().slerp(q2, 0.5); if (B['paul' + s]) { const a = 2 * Math.acos(clamp(q2.w, -1, 1)), k = Math.min(0.62, (62 * D) / Math.max(a, 1e-4)), b = B['paul' + s]; b.quaternion.identity().slerp(q2, k); t0.copy(o.d0).applyQuaternion(q2); const lift = smooth((t0.y - o.d0.y) / 1.4); b.position.copy(R['arm' + s]).sub(R['clav' + s]); b.position.y += 0.020 * lift; b.position.x += g * 0.012 * lift; }
    q0.copy(qa).invert().multiply(qf); B['fore' + s].quaternion.copy(q0); if (B['elb' + s]) B['elb' + s].quaternion.identity().slerp(q0.w < 0 ? q0.set(-q0.x, -q0.y, -q0.z, -q0.w) : q0, 0.5);
    q0.copy(qf).invert().multiply(hand); twistOf(q0, o.d1, q1); B['foret' + s].quaternion.copy(q1); B['hand' + s].quaternion.copy(q0); if (B['wri' + s]) { q2.copy(q0).multiply(q3.copy(q1).invert()); if (q2.w < 0) q2.set(-q2.x, -q2.y, -q2.z, -q2.w); B['wri' + s].quaternion.copy(q3.identity().slerp(q2, 0.5)).multiply(q1); }
  }
  leg(s, f, kn, up, pit, yaw) {
    const B = this.B, W = this.W, P = this.P, R = this.R, l = this.S[s].leg, H = P['leg' + s].copy(R['leg' + s]).sub(R.hips).applyQuaternion(W.hips).add(P.hips), A = P['foot' + s].copy(f.a), g = s === 'L' ? 1 : -1;
    const d = t0.copy(A).sub(H); let len = d.length(); const mx = (l.a + l.b) * 0.992; d.multiplyScalar(1 / len); if (len > mx) { A.copy(H).addScaledVector(d, mx); len = mx; }
    // the knee looks between where the foot and the hips point, a little out
    const hy = Math.atan2(2 * (W.hips.w * W.hips.y + W.hips.x * W.hips.z), 1 - 2 * (W.hips.y * W.hips.y + W.hips.x * W.hips.x)), a = (yaw * D * 0.62 + hy * 0.38) + g * 0.10 + kn * D * g; t1.set(Math.sin(a), 0.06, Math.cos(a)); if (Math.abs(d.dot(t1)) > 0.93) t1.y += 0.6; t1.addScaledVector(d, -t1.dot(d)).normalize();
    const ca = clamp((l.a * l.a + len * len - l.b * l.b) / (2 * l.a * len), -1, 1), sa = Math.sqrt(1 - ca * ca), K = P['shin' + s].copy(H).addScaledVector(d, l.a * ca).addScaledVector(t1, l.a * sa); const n = (l.nn ||= V()).crossVectors(d, t1).normalize();
    basis(W['leg' + s], t2.copy(K).sub(H).normalize(), n).multiply(l.i0); basis(W['shin' + s], t2.copy(A).sub(K).normalize(), n).multiply(l.i1); q0.copy(W.hips).invert().multiply(W['leg' + s]); if (q0.w < 0) q0.set(-q0.x, -q0.y, -q0.z, -q0.w); B['leg' + s].quaternion.copy(q0); if (B['hpj' + s]) B['hpj' + s].quaternion.identity().slerp(q0, 0.5);
    q0.copy(W['leg' + s]).invert().multiply(W['shin' + s]); if (q0.w < 0) q0.set(-q0.x, -q0.y, -q0.z, -q0.w); B['shin' + s].quaternion.copy(q0); if (B['kne' + s]) B['kne' + s].quaternion.identity().slerp(q0, 0.5); B['foot' + s].quaternion.copy(q0.copy(W['shin' + s]).invert().multiply(f.q)); W['foot' + s].copy(f.q);
    B['toe' + s].quaternion.setFromAxisAngle(X, -clamp(pit, 0, 48) * D * (1 - smooth(up / 0.06)));
  }
  // c: how far the free hand closes, 0 flat to 1 a fist · on, os: closed round the hilt, round the scabbard · seal: two fingers up · bm: finger and thumb on the brim
  fingers(s, c, on, os, seal, bm) {
    const G = this.M.grip, o = this.S[s], B = this.B, m = s === 'L' ? -1 : 1, F = (this.fg ||= { L: null, R: null })[s] ||= new Float32Array(21), H = G.hand, k = clamp(c, 0, 1) * 2, i0 = k < 1 ? 0 : 1, u0 = k - i0; for (let i = 0; i < 21; i++) F[i] = H[i0][i] + (H[i0 + 1][i] - H[i0][i]) * smooth(u0);
    const lay = (I, T, w) => { if (w <= 0.001) return; const N = I.length - 1, sl = clamp(o.slip || 0, I[0], I[N]); let a = 0; while (a < N - 1 && sl > I[a + 1]) a++; const u = (sl - I[a]) / (I[a + 1] - I[a]); for (let i = 0; i < 21; i++) F[i] += (T[a][i] + (T[a + 1][i] - T[a][i]) * u - F[i]) * w; };
    if (os >= on) { lay(G.s, G.hilt, on); lay(G.ss, G.sheath, os); } else { lay(G.ss, G.sheath, os); lay(G.s, G.hilt, on); } if (bm > 0.001) for (let i = 0; i < 21; i++) F[i] += (G.pinch.f[i] - F[i]) * bm; if (seal > 0.001) for (let i = 0; i < 8; i++) F[i] *= 1 - seal * 0.94;
    for (let i = 0; i < 4; i++) for (let j = 1; j < 4; j++) { const q = B['f' + (i + 2) + j + s].quaternion; q.setFromAxisAngle(o.fx, F[i * 4 + j] * D); if (j === 1) q.premultiply(q1.setFromAxisAngle(o.pal, F[i * 4] * m * D)); }
    t0.set(F[16], F[17] * m, F[18] * m).multiplyScalar(D); const l = t0.length(); B['f11' + s].quaternion.setFromAxisAngle(l > 1e-5 ? t0.multiplyScalar(1 / l) : X, l); B['f12' + s].quaternion.setFromAxisAngle(o.tx, F[19] * D); B['f13' + s].quaternion.setFromAxisAngle(o.tx, F[20] * D);
  }
}

// how far a straw hat stands out from its own rim, from the tip (0) to the edge (1)
const HATP = [[0.02, 0.126], [0.10, 0.121], [0.30, 0.101], [0.52, 0.065], [0.76, 0.028], [0.95, 0.004], [1, -0.004], [1.2, -0.020]], cone = (q) => { for (let i = 1; i < HATP.length; i++) if (q < HATP[i][0]) { const [a, u] = HATP[i - 1], [b, v] = HATP[i]; return u + (v - u) * Math.max(0, (q - a) / (b - a)); } return -0.020; };

// ---------------------------------------------------------------- cloth and hair
// Every panel is a strip of real width: two rows of points down its edges, held together along, across and slantwise, that fall, drag in the
// air, fold only so far, and lie on whatever is under them. Lengths are metres of his own body, whatever size he is drawn at.
const LIFT = 0.9; // a leg raised straight out in front: the cloth over it lies on top
function cloth(fig, body) {
  const M = fig.meta, KM = body.M, R = body.R, ch = new Map(); for (const [n, p, x, y, z] of M.bones) if (n.startsWith('sp_') && n !== 'sp_sc_0') { const k = n.replace(/_\d+$/, ''); let c = ch.get(k); if (!c) ch.set(k, (c = { k, par: M.bones[p][0], b: [], r: [] })); c.b.push(fig.B[n]); c.r.push(V(x, y, z)); }
  // ---- what the cloth can touch: limbs, trunk, scabbard, blade
  const caps = [], cap = (id, tag, ra, rb) => { const c = { id, tag, ra, rb, a: V(), b: V(), a0: V(), b0: V(), a1: V(), b1: V(), on: true }; caps.push(c); return c; }, Bd = KM.body;
  for (const s of ['L', 'R']) { cap('leg' + s, 'leg' + s, Bd.leg[0], Bd.leg[1]); cap('shin' + s, 'leg' + s, Bd.shin[0], Bd.shin[1]); cap('foot' + s, 'leg' + s, Bd.foot[0], Bd.foot[1]); cap('arm' + s, 'arm' + s, Bd.arm[0], Bd.arm[1]); cap('fore' + s, 'arm' + s, Bd.fore[0], Bd.fore[1]); cap('hand' + s, 'arm' + s, Bd.hand[0], Bd.hand[1]); }
  for (const t of Bd.trunk) Object.assign(cap(t.b, 'trunk', t.r, t.r), { t }); if (M.saya) cap('saya', 'saya', M.saya.r[0] * 0.86, M.saya.r[1]); const Bl = { a: 0.10, b: 0.90, ra: 0.012, rb: 0.006, ...KM.blade }; if (M.kat) cap('blade', 'blade', Bl.ra, Bl.rb); if (Bd.head) cap('head', 'head', Bd.head.r, Bd.head.r2 || Bd.head.r);
  const REST = { a: V(), b: V() }, ends = (c, P, W, o0, o1) => { // where a capsule runs, in his own frame
    const d = c.id, s = d.slice(-1); if (c.t) { const t = c.t, q = W ? W[t.b] : null; o0.set(t.x, t.y, t.z).sub(R[t.b]); o1.set(-t.x, t.y, t.z).sub(R[t.b]); if (q) { o0.applyQuaternion(q); o1.applyQuaternion(q); } const p = P ? P[t.b] : R[t.b]; o0.add(p); o1.add(p); return; }
    if (d === 'head') { const h = Bd.head; o0.set(...h.c).sub(R.head); o1.set(...(h.c2 || h.c)).sub(R.head); if (W) { o0.applyQuaternion(W.head); o1.applyQuaternion(W.head); } o0.add((P || R).head); o1.add((P || R).head); return; }
    const J = P || R; if (d.startsWith('leg')) { o0.copy(J['leg' + s]); o1.copy(J['shin' + s]); } else if (d.startsWith('shin')) { o0.copy(J['shin' + s]); o1.copy(J['foot' + s]); } else if (d.startsWith('foot')) { o0.set(0, -0.02, -0.03); o1.copy(R['toe' + s]).sub(R['foot' + s]).multiplyScalar(1.35); o1.y += 0.02; if (W) { o0.applyQuaternion(W['foot' + s]); o1.applyQuaternion(W['foot' + s]); } o0.add(J['foot' + s]); o1.add(J['foot' + s]); }
    else if (d.startsWith('arm')) { o0.copy(J['arm' + s]); o1.copy(J['fore' + s]); } else if (d.startsWith('fore')) { o0.copy(J['fore' + s]); o1.copy(J['hand' + s]); } else if (d.startsWith('hand')) { const f = body.S[s].f; o0.copy(f).multiplyScalar(0.03); o1.copy(f).multiplyScalar(0.105); if (W) { o0.applyQuaternion(W['hand' + s]); o1.applyQuaternion(W['hand' + s]); } o0.add(J['hand' + s]); o1.add(J['hand' + s]); }
    else if (d === 'saya') { const y = body.sy; o0.copy(y.m); o1.copy(y.d).multiplyScalar(y.len); if (W) { o0.applyQuaternion(W.saya); o1.applyQuaternion(W.saya); o0.add(P.saya); o1.add(P.saya); } else { o0.add(y.h); o1.add(y.h); } }
    else { const k = body.S.R.k; if (W) { o0.copy(body.K).multiplyScalar(Bl.a).add(body.G); o1.copy(body.K).multiplyScalar(Bl.b).add(body.G); } else { const c0 = M.kat.c; o0.copy(k).multiplyScalar(Bl.a).add(t0.set(...c0)); o1.copy(k).multiplyScalar(Bl.b).add(t0.set(...c0)); } } };
  // legs are as thick as what he wears on them, measured off his own surface: 14 steps down, 24 round
  const TN = 14, AN = 24, shape = (c) => { const s = c.id.slice(-1), up = c.id.startsWith('leg'), G = fig.mesh.geometry?.attributes; if (!G?.skinIndex || !KM.body.worn) return; const own = new Set(M.bones.map(([n], i) => (n === (up ? 'leg' : 'shin') + s || n === (up ? 'hpj' : 'kne') + s ? i : -1))), A = R[(up ? 'leg' : 'shin') + s], B = R[(up ? 'shin' : 'foot') + s], ax = B.clone().sub(A), l2 = ax.lengthSq(), d = ax.clone().normalize(), e1 = V(0, 0, 1).addScaledVector(d, -d.z).normalize(), e2 = V().crossVectors(d, e1), T0 = new Float32Array(TN * AN), p = V(), pos = G.position, ji = G.skinIndex, jw = G.skinWeight;
    for (let i = 0; i < pos.count; i++) { let w = 0; for (let k = 0; k < 4; k++) if (own.has(ji.array[i * 4 + k])) w += jw.array[i * 4 + k]; if (w < (up ? 60 : 110)) continue; p.set(pos.array[i * 3], pos.array[i * 3 + 1], pos.array[i * 3 + 2]).sub(A); const u = p.dot(ax) / l2; if (u < -0.12 || u > 1.06) continue; p.addScaledVector(ax, -u); const r = p.length(); if (r > 0.2) continue; const a = ((Math.atan2(p.dot(e2), p.dot(e1)) / (2 * Math.PI) + 1) * AN) % AN, q = Math.round(clamp(u, 0, 1) * (TN - 1)) * AN + (Math.round(a) % AN); if (r > T0[q]) T0[q] = r; }
    // places with no point of their own take their neighbours', and a bump reaches a little past itself
    for (let z = 0; z < 6; z++) { const T1 = T0.slice(); for (let i = 0; i < TN; i++) for (let j = 0; j < AN; j++) if (!T1[i * AN + j]) { let v = 0, m = 0; for (const [k, l] of [[0, 1], [0, AN - 1], [1, 0], [-1, 0]]) { const y = i + k; if (y < 0 || y >= TN) continue; const r = T1[y * AN + ((j + l) % AN)]; if (r) { v += r; m++; } } if (m) T0[i * AN + j] = v / m; } }
    for (let z = 0; z < 2; z++) { const T1 = T0.slice(); for (let i = 0; i < TN; i++) for (let j = 0; j < AN; j++) { const q = []; for (let k = -1; k < 2; k++) for (let l = -1; l < 2; l++) q.push(T1[clamp(i + k, 0, TN - 1) * AN + ((j + l + AN) % AN)]); q.sort((x, y) => x - y); T0[i * AN + j] = Math.min(T1[i * AN + j], q[5] + 0.004); } } // no lone spikes: a tassel that slides into one is thrown off
    let mx = 0; for (const r of T0) mx = Math.max(mx, r); if (!mx) return; Object.assign(c, { tb: T0, mx, e1, e2, E1: e1.clone(), E2: e2.clone() }); };
  const rad = (g, u, x, y, z) => { const E = g.E1, F = g.E2, a = ((Math.atan2(x * F.x + y * F.y + z * F.z, x * E.x + y * E.y + z * E.z) / (2 * Math.PI) + 1) * AN) % AN, j = Math.floor(a), fa = a - j, j1 = (j + 1) % AN, v = u * (TN - 1), i = Math.min(TN - 2, Math.floor(v)), fv = v - i, B = g.tb, k = i * AN; return (B[k + j] * (1 - fa) + B[k + j1] * fa) * (1 - fv) + (B[k + AN + j] * (1 - fa) + B[k + AN + j1] * fa) * fv; };
  for (const c of caps) if (c.id.startsWith('leg') || c.id.startsWith('shin')) shape(c);
  const near = (p, a, b, ra, rb, g) => { t1.copy(b).sub(a); const u = clamp(t2.copy(p).sub(a).dot(t1) / Math.max(1e-9, t1.lengthSq()), 0, 1); t1.multiplyScalar(u).add(a); return t1.distanceTo(p) - (g?.tb ? rad(g, u, p.x - t1.x, p.y - t1.y, p.z - t1.z) : ra + (rb - ra) * u); };
  const bow = (c) => { const G = fig.mesh.geometry?.attributes; if (!G?.skinIndex) return null; const own = new Map(); M.bones.forEach(([n], i) => { if (n.startsWith(c.k + '_')) own.set(i, +n.split('_').pop()); }); const nr = []; for (let i = 0; i < c.n; i++) { const y = c.r[i + 1].clone().sub(c.r[i]).normalize(), x = c.ax.clone().addScaledVector(y, -c.ax.dot(y)).normalize(), z = V().crossVectors(x, y); if (z.dot(c.out) < 0) z.negate(); nr.push(z); }
    const vs = [], pos = G.position.array, ji = G.skinIndex.array, jw = G.skinWeight.array; for (let i = 0; i < G.position.count; i++) { let w = 0; for (let k = 0; k < 4; k++) if (own.has(ji[i * 4 + k])) w += jw[i * 4 + k]; if (w > 200) vs.push(V(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2])); }
    return (p) => { const row = Math.min(c.n - 1, Math.max(0, Math.floor(p.q.reduce((q, x) => q + (x - c.i0 - ((x - c.i0) % 2)) / 2, 0) / p.q.length))), n = (p.nr = nr[row]); let m = 0; for (const v of vs) { t1.copy(v).sub(p.r); const d = t1.dot(n); if (t1.addScaledVector(n, -d).lengthSq() < 0.0014) m = Math.max(m, -d); } return Math.min(m, 0.05); }; };
  // ---- the strips
  const L = []; let np = 0;
  for (const c of ch.values()) { const t = M.tips[c.k]; c.r.push(t ? V(...t) : c.r[c.r.length - 1].clone().add(V(0, -0.1, 0))); const n = (c.n = c.b.length), key = c.k.replace('sp_', ''), o = (c.o = Object.assign({ w: null, ax: null, damp: 1.4, bend: 0.03, fold: 60, cone: 80, kn: 1.2, kt: 0.35, m: 0.010, hit: 'leg trunk', out: null, fl: 0, g: 1, cap: 7, lie: null }, KM.cloth[key] || KM.cloth[key.replace(/[LRAB01]$/, '')])); c.key = key;
    c.C = o.w ? 2 : 1; const ax = (c.ax = o.ax ? V(...o.ax).normalize() : V(1, 0, 0)); c.len = []; c.dir = []; c.ri = []; for (let i = 0; i < n; i++) { const d = c.r[i + 1].clone().sub(c.r[i]); c.len.push(d.length()); d.normalize(); c.dir.push(d); if (o.w) { const a = ax.clone().addScaledVector(d, -ax.dot(d)).normalize(); c.ri.push(basis(Q(), d, a).invert()); } }
    c.i0 = np; np += (n + 1) * c.C; c.rp = []; for (let i = 0; i <= n; i++) { const hw = o.w ? (o.w[0] + (o.w[1] - o.w[0]) * (i / n)) / 2 : 0; if (c.C === 2) { c.rp.push(c.r[i].clone().addScaledVector(ax, -hw), c.r[i].clone().addScaledVector(ax, hw)); } else c.rp.push(c.r[i].clone()); }
    c.out = o.out ? V(...o.out).normalize() : null; c.sum = [0]; for (const l of c.len) c.sum.push(c.sum[c.sum.length - 1] + l);
    // links: a, b, rest length, how much of the error is put right at a time, only-push (-1) or both ways (0) or only-pull (1)
    const id = (i, k) => c.i0 + i * c.C + k, K = (c.links = []), len = (a, b) => c.rp[a - c.i0].distanceTo(c.rp[b - c.i0]); for (let i = 0; i <= n; i++) { if (c.C === 2 && i) K.push([id(i, 0), id(i, 1), len(id(i, 0), id(i, 1)), 1, 0]); if (i < n) for (let k = 0; k < c.C; k++) { K.push([id(i, k), id(i + 1, k), len(id(i, k), id(i + 1, k)), 1, 0]); if (c.C === 2) K.push([id(i, k), id(i + 1, 1 - k), len(id(i, k), id(i + 1, 1 - k)), 0.35, 0]); }
      if (i < n - 1) for (let k = 0; k < c.C; k++) { const a = id(i, k), b = id(i + 2, k), l = len(a, b); K.push([a, b, l * Math.cos(o.fold * 0.5 * D), 0.9, -1]); if (o.bend) K.push([a, b, l, o.bend, 0]); } }
    // the places on a strip that can touch something
    const P = (c.pts = []), add = (...q) => { const m = q.filter((x) => x >= c.i0 + c.C).length; if (m) P.push({ q, w: 1 / q.length, m: q.length / m, e: q.length === 1, r: q.reduce((v, x) => v.addScaledVector(c.rp[x - c.i0], 1 / q.length), V()), off: null }); }; for (let i = 0; i <= n; i++) { if (i) for (let k = 0; k < c.C; k++) add(id(i, k)); if (c.C === 2 && i) add(id(i, 0), id(i, 1)); if (i < n) { for (let k = 0; k < c.C; k++) add(id(i, k), id(i + 1, k)); if (c.C === 2) add(id(i, 0), id(i, 1), id(i + 1, 0), id(i + 1, 1)); } }
    // a panel is cut to go round him, so its edges stand nearer to him than its two rows of points: `in` is by how much
    const nIn = c.C === 2 && c.out && KM.body.worn ? bow(c) : null; for (const p of P) p.in = nIn ? nIn(p) : 0;
    c.caps = caps.filter((q) => o.hit.split(' ').some((h) => q.tag === h || q.tag === h + 'L' || q.tag === h + 'R')); for (const p of P) { p.off = c.caps.map((q) => { ends(q, null, null, REST.a, REST.b); return q.id === 'blade' || q.tag.startsWith('arm') ? o.m : Math.min(o.m, near(t3.copy(p.r).addScaledVector(p.nr || t3, p.in ? -p.in : 0), REST.a, REST.b, q.ra, q.rb, q) - 0.003) + p.in; }); }
    L.push(c); }
  for (const c of L) c.ov = (c.o.over || '').split(' ').map((k) => L.find((g) => g.key === k && g.C === 2 && g.out)).filter(Boolean);
  // strips cut from one sheet are sewn edge to edge, so a cape can't come apart
  const Gs = []; for (const c of L) { const m = c.o.sewn && /^(.*?)(\d+)$/.exec(c.key), g = m && Gs.find((q) => q.n === m[1]); if (!g) { Gs.push({ n: m ? m[1] : null, c: [c], s: [] }); continue; } const b = g.c[g.c.length - 1]; g.c.push(c); let e = null; for (const k of [0, 1]) for (const j of [0, 1]) { const d = b.rp[b.n * 2 + k].distanceTo(c.rp[c.n * 2 + j]); if (!e || d < e[0]) e = [d, k, j]; } for (let i = 1; i <= Math.min(b.n, c.n); i++) { const A = b.i0 + i * 2 + e[1], B = c.i0 + i * 2 + e[2]; g.s.push([A, B, b.rp[A - b.i0].distanceTo(c.rp[B - c.i0]), c.o.sewn, 0]); } }
  const px = new Float64Array(np * 3), pv = new Float64Array(np * 3), ov = new Float64Array(np * 3), im = new Uint8Array(np); for (const c of L) for (let i = c.C; i < c.rp.length; i++) im[c.i0 + i] = 1;
  const mq = Q(), mp = V(), sc = V(), wr = Q(), pq = Q(), a = V(), b = V(), n = V(), hp = V(), hn = V(), hf = V(), hp0 = V(), hn0 = V(), hf0 = V(), hv = V(), bk = V(), bf = V(), tq = Q(), par = Q(), last = V(); let live = false, wasY = 0, T = Math.random() * 50, frames = 0;
  const fold = (o, q, pp) => o.applyQuaternion(q).add(pp); // to the world
  const link = (l) => { const i = l[0] * 3, j = l[1] * 3, x = px[j] - px[i], y = px[j + 1] - px[i + 1], z = px[j + 2] - px[i + 2], d = Math.sqrt(x * x + y * y + z * z) || 1e-9, e = d - l[2]; if ((l[4] < 0 && e > 0) || (l[4] > 0 && e < 0)) return; const wa = im[l[0]], wb = im[l[1]], w = wa + wb; if (!w) return; const k = (e / d / w) * l[3]; if (wa) { px[i] += x * k; px[i + 1] += y * k; px[i + 2] += z * k; } if (wb) { px[j] -= x * k; px[j + 1] -= y * k; px[j + 2] -= z * k; } };
  const push = (p, x, y, z) => { const k = p.m / (p.q.length * p.w); for (const q of p.q) if (im[q]) { const i = q * 3; px[i] += x * k; px[i + 1] += y * k; px[i + 2] += z * k; } };
  const calm = (p, x, y, z, k) => { k *= p.m / (p.q.length * p.w); for (const q of p.q) if (im[q]) { const i = q * 3; pv[i] += x * k; pv[i + 1] += y * k; pv[i + 2] += z * k; } }; // being moved out of the way must not kick it
  const S = {
    L, caps, px, wind: new Vector3(), air: 2.8, reset() { live = false; }, lay() { for (const c of caps) ends(c, body.P, body.W, c.a1, c.b1); }, get live() { return live; },
    step(dt) {
      const m = fig.mesh; m.updateWorldMatrix(true, false); fig.B.root.updateMatrix(); m.matrixWorld.decompose(mp, mq, sc); const s = sc.x || 1, W = body.W, P = body.P, rt = fig.B.root; if (!(s > 0.01)) return; mp.multiplyScalar(1 / s); wr.copy(mq).multiply(rt.quaternion); mp.add(a.copy(rt.position).applyQuaternion(mq)); const floor = m.matrixWorld.elements[13] / s + 0.012;
      if (live) { let z = 0; for (let i = 0; i < np * 3; i++) z += px[i]; if (!(Math.abs(z) < 1e7)) live = false; } // one bad number would spread to all of it: hang everything afresh
      T += dt; let first = !live; if (live && last.distanceTo(mp) > 0.9) { a.copy(mp).sub(last); for (let i = 0; i < np; i++) { px[i * 3] += a.x; px[i * 3 + 1] += a.y; px[i * 3 + 2] += a.z; } for (const c of caps) { c.a0.add(a); c.b0.add(a); } for (const c of L) for (const q of c.pin0) q.add(a); hp0.add(a); } last.copy(mp);
      { const y = 2 * Math.atan2(wr.y, wr.w); let d = y - wasY; d -= Math.round(d / (2 * Math.PI)) * 2 * Math.PI; wasY = y; if (live && Math.abs(d) > 0.8) { d -= Math.sign(d) * 0.8; const cs = Math.cos(d), sn = Math.sin(d), tr = (x, z, X_, Z_) => [X_ + (x - X_) * cs + (z - Z_) * sn, Z_ + (z - Z_) * cs - (x - X_) * sn], tv = (v) => { [v.x, v.z] = tr(v.x, v.z, mp.x, mp.z); }; for (let i = 0; i < np * 3; i += 3) { [px[i], px[i + 2]] = tr(px[i], px[i + 2], mp.x, mp.z); [ov[i], ov[i + 2]] = tr(ov[i], ov[i + 2], 0, 0); } for (const c of caps) { tv(c.a1); tv(c.b1); } for (const c of L) for (const q of c.pin1) tv(q); tv(hp); } } // a spin of half a turn in one picture takes the cloth with it
      // where everything stands now; between frames it is taken to move evenly
      for (const c of caps) { if (!first) { c.a0.copy(c.a1); c.b0.copy(c.b1); } ends(c, P, W, c.a1, c.b1); fold(c.a1, wr, mp); fold(c.b1, wr, mp); if (first) { c.a0.copy(c.a1); c.b0.copy(c.b1); } if (c.tb) { tq.copy(wr).multiply(W[c.id]); c.E1.copy(c.e1).applyQuaternion(tq); c.E2.copy(c.e2).applyQuaternion(tq); } if (c.id === 'blade') c.on = dt > 0 ? c.b0.distanceTo(c.b1) / dt < 5 : true; }
      const hat = KM.hat; if (hat) { if (!first) { hp0.copy(hp); hn0.copy(hn); hf0.copy(hf); } hp.set(...hat.c).sub(R.head).applyQuaternion(W.head).add(P.head); fold(hp, wr, mp); tq.copy(wr).multiply(W.head); hn.set(...hat.n).applyQuaternion(tq); hf.set(0, 0, 1).applyQuaternion(tq); if (first) { hp0.copy(hp); hn0.copy(hn); hf0.copy(hf); } }
      fold(bk.set(0, 0.20, -0.075).applyQuaternion(W.chest).add(P.chest), wr, mp); bf.set(0, 0, 1).applyQuaternion(W.chest).applyQuaternion(wr);
      for (const c of L) { c.pq = (c.pq || Q()).copy(wr).multiply(W[c.par]); c.pin0 ||= c.rp.slice(0, c.C).map(() => V()); c.pin1 ||= c.rp.slice(0, c.C).map(() => V()); for (let k = 0; k < c.C; k++) { if (!first) c.pin0[k].copy(c.pin1[k]); fold(c.pin1[k].copy(c.rp[k]).sub(R[c.par]).applyQuaternion(W[c.par]).add(P[c.par]), wr, mp); if (first) c.pin0[k].copy(c.pin1[k]); } if (c.out) (c.on = c.on || V()).copy(c.out).applyQuaternion(c.pq); (c.xw ||= V()).copy(c.ax).applyQuaternion(c.pq); (c.d0 ||= V()).copy(c.dir[0]).applyQuaternion(c.pq);
        if (first) for (let i = 0; i < c.rp.length; i++) { fold(a.copy(c.rp[i]).sub(R[c.par]).applyQuaternion(W[c.par]).add(P[c.par]), wr, mp); const j = (c.i0 + i) * 3; px[j] = a.x; px[j + 1] = a.y; px[j + 2] = a.z; ov[j] = ov[j + 1] = ov[j + 2] = 0; } }
      let k, h; if (first) { k = 70; h = 1 / 100; } else { const q = Math.min(dt, 0.09); k = Math.ceil(q * 115); h = k ? q / k : 0; } live = true; frames++;
      if (h > 1e-6) for (let z = 1; z <= k; z++) this.sub(h, first ? 1 : z / k, floor, first ? Math.max(0, 1 - z / 40) : 0);
      this.pose();
    },
    sub(h, u, floor, calm) {
      // a breeze through the trees: it swells and drops, turns a little, and has quick small gusts in it
      const gu = 0.5 + 0.5 * Math.sin(T * 0.83) * Math.sin(T * 0.31 + 0.9) + 0.22 * Math.sin(T * 2.9 + 1.7 * Math.sin(T * 0.9)), ga = 0.35 * Math.sin(T * 0.53 + 1), gs = S.air * (0.25 + 0.75 * gu);
      const wx = S.wind.x + gs * Math.cos(ga), wy = S.wind.y + gs * 0.10 * Math.sin(T * 1.7), wz = S.wind.z - gs * (0.35 + Math.sin(ga));
      for (const c of caps) { c.a.lerpVectors(c.a0, c.a1, u); c.b.lerpVectors(c.b0, c.b1, u); } const hat = KM.hat; if (hat) { a.lerpVectors(hp0, hp, u); hv.copy(a); }
      for (const G of Gs) { for (const c of G.c) { const o = c.o, C = c.C, n1 = c.n; for (let q = 0; q < C; q++) { const j = (c.i0 + q) * 3; a.lerpVectors(c.pin0[q], c.pin1[q], u); pv[j] = px[j] = a.x; pv[j + 1] = px[j + 1] = a.y; pv[j + 2] = px[j + 2] = a.z; }
        const dm = Math.exp(-h * (o.damp + calm * 30));
        for (let i = 1; i <= n1; i++) { // the face of the cloth here, for the air
          const j0 = (c.i0 + (i - 1) * C) * 3, j1 = (c.i0 + i * C) * 3; a.set(px[j1] - px[j0], px[j1 + 1] - px[j0 + 1], px[j1 + 2] - px[j0 + 2]).normalize(); if (C === 2) { b.set(px[j1 + 3] - px[j1], px[j1 + 4] - px[j1 + 1], px[j1 + 5] - px[j1 + 2]); n.crossVectors(a, b).normalize(); }
          for (let q = 0; q < C; q++) { const j = j1 + q * 3; let vx = ov[j] * dm, vy = ov[j + 1] * dm, vz = ov[j + 2] * dm; const rx = vx - wx, ry = vy - wy, rz = vz - wz, sp = Math.sqrt(rx * rx + ry * ry + rz * rz); let ex, ey, ez;
            if (C === 2) { const vn = rx * n.x + ry * n.y + rz * n.z, f = Math.min(0.9, h * o.kn * (0.7 + 0.5 * Math.abs(vn))) * vn, g = Math.min(0.9, h * o.kt), w = o.fl ? h * o.fl * sp * Math.sin(T * (7 + sp * 1.6) - i * 1.5 + c.i0 + q * 0.5) * (i / n1) : 0; ex = -(f - w) * n.x - g * rx; ey = -(f - w) * n.y - g * ry; ez = -(f - w) * n.z - g * rz; }
            else { const al = rx * a.x + ry * a.y + rz * a.z, f = Math.min(0.9, h * o.kn), g = Math.min(0.9, h * o.kt); ex = -f * (rx - al * a.x) - g * al * a.x; ey = -f * (ry - al * a.y) - g * al * a.y; ez = -f * (rz - al * a.z) - g * al * a.z; }
            vx += ex; vy += ey - 9.8 * o.g * h; vz += ez; if (o.up != null && vy > o.up) vy = o.up; const v = Math.sqrt(vx * vx + vy * vy + vz * vz), mx = o.cap; if (v > mx) { const f = mx / v; vx *= f; vy *= f; vz *= f; } pv[j] = px[j]; pv[j + 1] = px[j + 1]; pv[j + 2] = px[j + 2]; px[j] += vx * h; px[j + 1] += vy * h; px[j + 2] += vz * h; } }
        }
        for (let it = 0; it < 3; it++) { for (const c of G.c) { const o = c.o, C = c.C, n1 = c.n; for (const l of c.links) link(l);
          // it's sewn on at the top, so it can't stand up from there
          { const cs = Math.cos(o.cone * D), l = c.len[0]; for (let q = 0; q < C; q++) { const i = (c.i0 + q) * 3, j = (c.i0 + C + q) * 3; a.set(px[j] - px[i], px[j + 1] - px[i + 1], px[j + 2] - px[i + 2]); const al = a.dot(c.d0), r = a.addScaledVector(c.d0, -al).length(); if (al < l * cs) { const na = l * cs, nr = Math.min(r, l * Math.sin(o.cone * D)), f = r > 1e-6 ? nr / r : 0; px[j] = px[i] + c.d0.x * na + a.x * f; px[j + 1] = px[i + 1] + c.d0.y * na + a.y * f; px[j + 2] = px[i + 2] + c.d0.z * na + a.z * f; } } }
          // a skirt panel can turn its edge to you but not its back
          if (o.turn && C === 2 && c.on) { const X_ = c.xw; for (let i = 1; i <= n1; i++) { const j = (c.i0 + i * 2) * 3; a.set(px[j + 3] - px[j], px[j + 4] - px[j + 1], px[j + 5] - px[j + 2]); const l = a.length(); if (l < 1e-5) continue; const k = a.dot(X_) / l; if (k >= o.turn) continue; const e = Math.min(0.5, o.turn - k) * l * 0.5; px[j] -= X_.x * e; px[j + 1] -= X_.y * e; px[j + 2] -= X_.z * e; px[j + 3] += X_.x * e; px[j + 4] += X_.y * e; px[j + 5] += X_.z * e; } }
          if (o.lie != null) { for (let q = 0; q < C; q++) { const y0 = px[(c.i0 + q) * 3 + 1], w = clamp((y0 - floor - 0.3) / 0.4, 0, 1); if (w) for (let i = 1; i <= n1; i++) { const j = (c.i0 + i * C + q) * 3 + 1, e = px[j] - (y0 - o.lie * c.sum[i]); if (e > 0) { const d = e * 0.45 * w; px[j] -= d; pv[j] -= d * 0.5; } } } }
          }
          for (const l of G.s) link(l);
          for (const c of G.c) { if (it) S.touch(c, floor, it === 2); if (it === 2 && c.ov.length) S.over(c); } }
        for (const c of G.c) for (let i = c.C; i < c.rp.length; i++) { const j = (c.i0 + i) * 3; ov[j] = (px[j] - pv[j]) / h; ov[j + 1] = (px[j + 1] - pv[j + 1]) / h; ov[j + 2] = (px[j + 2] - pv[j + 2]) / h; } }
    },
    touch(c, floor, fin) {
      const o = c.o, hat = KM.hat;
      for (const p of c.pts) { let x = 0, y = 0, z = 0; for (const q of p.q) { const i = q * 3; x += px[i]; y += px[i + 1]; z += px[i + 2]; } x *= p.w; y *= p.w; z *= p.w;
        for (let ci = 0; ci < c.caps.length; ci++) { const g = c.caps[ci]; if (!g.on) continue; const A = g.a, B = g.b, dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z, L2 = dx * dx + dy * dy + dz * dz; let u = L2 > 1e-9 ? ((x - A.x) * dx + (y - A.y) * dy + (z - A.z) * dz) / L2 : 0; u = u < 0 ? 0 : u > 1 ? 1 : u; const of = p.off[ci], qx = x - A.x - dx * u, qy = y - A.y - dy * u, qz = z - A.z - dz * u, d2 = qx * qx + qy * qy + qz * qz; let r = g.ra + (g.rb - g.ra) * u + of, ux, uy, uz, e; if (g.tb) { const m = g.mx + of; if (d2 > m * m) continue; r = rad(g, u, qx, qy, qz) + of; }
          const N = c.on; if (N && !(o.soft && N.x * dx + N.y * dy + N.z * dz < 0.45 * Math.sqrt(L2)) && g.tag !== 'saya' && g.tag !== 'blade' && (o.behind || !g.tag.startsWith('arm'))) { // cloth that lies over a leg stays on its own side of it
            let nx = N.x, ny = N.y, nz = N.z; if (g.tb) { const k = (nx * dx + ny * dy + nz * dz) / Math.sqrt(L2); if (k > 0) { nx -= c.d0.x * k * LIFT; ny -= c.d0.y * k * LIFT; nz -= c.d0.z * k * LIFT; } } if (u > 0 && u < 1) { const k = (nx * dx + ny * dy + nz * dz) / L2; nx -= dx * k; ny -= dy * k; nz -= dz * k; } const nl = Math.sqrt(nx * nx + ny * ny + nz * nz); if (nl > 0.35) { nx /= nl; ny /= nl; nz /= nl; const bn = qx * nx + qy * ny + qz * nz, bt = d2 - bn * bn; if (g.tb) { const h = Math.sqrt(Math.max(1e-4, (g.ra + (g.rb - g.ra) * u) ** 2 - bt)) - bn; r = rad(g, u, qx + nx * h, qy + ny * h, qz + nz * h) + of; } if (bn < 0.25 * r && bn > -0.30 && bt < r * r) { e = Math.sqrt(r * r - bt) - bn; if (e > 0) { e = Math.min(e, 0.05); ux = nx; uy = ny; uz = nz; push(p, ux * e, uy * e, uz * e); x += ux * e; y += uy * e; z += uz * e; if (o.soft) calm(p, ux * e, uy * e, uz * e, o.soft); } continue; } } }
          if (d2 >= r * r || d2 < 1e-10) continue; const d = Math.sqrt(d2); e = (o.soft ? Math.min(r - d, 0.004) : r - d) / d; push(p, qx * e, qy * e, qz * e); x += qx * e; y += qy * e; z += qz * e; if (o.soft) calm(p, qx * e, qy * e, qz * e, o.soft);
          if (fin && p.e) { const j = p.q[0] * 3, f = 0.12; pv[j] += (px[j] - pv[j]) * f; pv[j + 1] += (px[j + 1] - pv[j + 1]) * f; pv[j + 2] += (px[j + 2] - pv[j + 2]) * f; } }
        if (y < floor) { push(p, 0, floor - y, 0); y = floor; if (p.e) { const j = p.q[0] * 3; pv[j] += (px[j] - pv[j]) * 0.5; pv[j + 2] += (px[j + 2] - pv[j + 2]) * 0.5; } }
        // the charm swings out past the edge of the hat, never up over it
        if (o.edge != null && hat) { const ax = x - hv.x, ay = y - hv.y, az = z - hv.z, k = ax * hn.x + ay * hn.y + az * hn.z, bx = ax - hn.x * k, by = ay - hn.y * k, bz = az - hn.z * k, q = Math.sqrt(bx * bx + by * by + bz * bz) / hat.r, e = k - cone(1) - Math.max(0, q - 1.05) * hat.r * o.edge + 0.01; if (e > 0) { push(p, -hn.x * e, -hn.y * e, -hn.z * e); x -= hn.x * e; y -= hn.y * e; z -= hn.z * e; if (p.e) { const j = p.q[0] * 3; for (let i = 0; i < 3; i++) pv[j + i] += (px[j + i] - pv[j + i]) * 0.3; } } }
        // hair and scarf keep under the brim and behind his face
        if (o.brim && hat) { { const f = (x - bk.x) * bf.x + (y - bk.y) * bf.y + (z - bk.z) * bf.z; if (f > 0) { const e = Math.min(0.03, f * 0.5); push(p, -bf.x * e, -bf.y * e, -bf.z * e); x -= bf.x * e; y -= bf.y * e; z -= bf.z * e; } } const ax = x - hv.x, ay = y - hv.y, az = z - hv.z, k = ax * hn.x + ay * hn.y + az * hn.z, bx = ax - hn.x * k, by = ay - hn.y * k, bz = az - hn.z * k, q = Math.sqrt(bx * bx + by * by + bz * bz) / hat.r; if (q < 1.04 && k > -0.30) { const lim = cone(Math.min(q, 1)) - o.brim, e = k - lim; if (e > 0 && e < 0.4) { push(p, -hn.x * e, -hn.y * e, -hn.z * e); x -= hn.x * e; y -= hn.y * e; z -= hn.z * e; } } const f = ax * hf.x + ay * hf.y + az * hf.z + 0.055; if (f > 0 && q < 1.2 && k > -0.26) { push(p, -hf.x * f, -hf.y * f, -hf.z * f); x -= hf.x * f; y -= hf.y * f; z -= hf.z * f; } }
      }
    },
    // where two pieces hang one over the other, the outer one stays outside
    over(c) {
      for (const g of c.ov) { const N = g.on, m = c.o.lap ?? 0.014;
        for (let j = 0; j < g.n; j++) { const i = (g.i0 + j * 2) * 3, F = (k) => (px[i + k] + px[i + 3 + k] + px[i + 6 + k] + px[i + 9 + k]) * 0.25; const mx = F(0), my = F(1), mz = F(2);
          a.set(px[i + 6] + px[i + 9] - px[i] - px[i + 3], px[i + 7] + px[i + 10] - px[i + 1] - px[i + 4], px[i + 8] + px[i + 11] - px[i + 2] - px[i + 5]).multiplyScalar(0.5); b.set(px[i + 3] + px[i + 9] - px[i] - px[i + 6], px[i + 4] + px[i + 10] - px[i + 1] - px[i + 7], px[i + 5] + px[i + 11] - px[i + 2] - px[i + 8]).multiplyScalar(0.5);
          n.crossVectors(a, b).normalize(); if (n.dot(N) < 0) n.negate(); const la = 1 / (a.lengthSq() + 1e-9), lb = 1 / (b.lengthSq() + 1e-9);
          for (const p of c.pts) { let x = 0, y = 0, z = 0; for (const q of p.q) { const h = q * 3; x += px[h]; y += px[h + 1]; z += px[h + 2]; } x = x * p.w - mx; y = y * p.w - my; z = z * p.w - mz; const s = x * n.x + y * n.y + z * n.z; if (s >= m || s < -0.07) continue; const u = Math.abs((x * a.x + y * a.y + z * a.z) * la), v = Math.abs((x * b.x + y * b.y + z * b.z) * lb); if (u > 0.56 || v > 0.58) continue;
            const e = Math.min(0.02, (m - s) * 0.6), k = (p.m / (p.q.length * p.w)) * e; for (const q of p.q) if (im[q]) { const h = q * 3; px[h] += n.x * k; px[h + 1] += n.y * k; px[h + 2] += n.z * k; pv[h] += n.x * k * 0.85; pv[h + 1] += n.y * k * 0.85; pv[h + 2] += n.z * k * 0.85; } } } }
    },
    // the bones follow the strips, twist and all
    pose() {
      for (const c of L) { par.copy(c.pq); for (let i = 0; i < c.n; i++) { const j0 = (c.i0 + i * c.C) * 3, j1 = j0 + c.C * 3; if (c.C === 2) { a.set(px[j1] + px[j1 + 3] - px[j0] - px[j0 + 3], px[j1 + 1] + px[j1 + 4] - px[j0 + 1] - px[j0 + 4], px[j1 + 2] + px[j1 + 5] - px[j0 + 2] - px[j0 + 5]).normalize(); b.set(px[j1 + 3] - px[j1] + px[j0 + 3] - px[j0], px[j1 + 4] - px[j1 + 1] + px[j0 + 4] - px[j0 + 1], px[j1 + 5] - px[j1 + 2] + px[j0 + 5] - px[j0 + 2]); basis(tq, a, b.normalize()).multiply(c.ri[i]); }
          else { a.set(px[j1] - px[j0], px[j1 + 1] - px[j0 + 1], px[j1 + 2] - px[j0 + 2]).normalize(); b.copy(c.dir[i]).applyQuaternion(par); tq.setFromUnitVectors(b, a).multiply(par); }
          c.b[i].quaternion.copy(q2.copy(par).invert().multiply(tq)); par.copy(tq); } }
    },
  }; return S;
}
export const clipBy = (body, n) => body.M.set[n] || body.M[n.replace(/\d+$/, '')]?.[+n.slice(-1) - 1];
