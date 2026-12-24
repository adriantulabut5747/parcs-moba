// Real people. A body is told where the hands, the feet and the blade should be, and the bones find their own way there:
// elbows and knees bend from the ends, wrists share their twist with the forearm, cloth and hair hang and swing.
import { Quaternion, Vector3 } from 'three';
import { Body, CLIPS } from './rig.js';
import { MOVES } from './moves.js';

const PI = Math.PI, TAU = PI * 2, D = PI / 180;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), smooth = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
// what a pose holds, in this order
export const CH = { hp: 3, hr: 3, sp: 3, hd: 3, g: 3, b: 3, lh: 3, lw: 3, on: 1, os: 1, fL: 5, fR: 5, cR: 1, cL: 1, rt: 3, ry: 3, sq: 1, blink: 1, seal: 1, el: 2, kn: 2, sh: 1, cl: 2 };
export const AT = {}; let NC = 0; for (const k in CH) { AT[k] = NC; NC += CH[k]; }
const LEGS = []; for (const k of ['hp', 'hr', 'fL', 'fR', 'kn']) for (let i = 0; i < CH[k]; i++) LEGS.push(AT[k] + i);

const LAG = []; for (const [k, s] of [['hp', -0.020], ['hr', -0.022], ['fL', -0.020], ['fR', -0.020], ['sp', -0.008], ['hd', -0.030], ['b', 0.010], ['lw', 0.012]]) for (let i = 0; i < CH[k]; i++) LAG[AT[k] + i] = s; // seconds

// ---------------------------------------------------------------- moves: a few poses, joined by curves that never overshoot
function flat(p) { const o = []; for (const k in p) { const v = Array.isArray(p[k]) ? p[k] : [p[k]]; v.forEach((x, i) => { if (x != null) o.push([AT[k] + i, x]); }); } return o; }
export function move(d, hit, idle, keys, o = {}) {
  const T = Array.from({ length: NC }, () => null), rest = !o.hold && !o.loop;
  // a blow travels: the feet and hips go first, the back follows, then the arm, and the blade comes last
  const lag = (c, t) => (o.loop || o.hold || t <= 0 || t >= 1 ? t : clamp(t + (LAG[c] || 0) / d, 0.001, 0.999));
  for (const [t, p] of keys) for (const [c, v] of flat(p)) (T[c] ||= []).push([lag(c, t), v]);
  const tr = []; for (let c = 0; c < NC; c++) { let k = T[c]; if (!k) continue; const a = k[0][0], z = k[k.length - 1][0]; if (k[0][0] > 0) k.unshift([0, o.loop ? k[k.length - 1][1] : idle[c]]); if (k[k.length - 1][0] < 1) k.push([1, o.loop ? k[0][1] : rest ? idle[c] : k[k.length - 1][1]]); tr.push([c, curve(k, o.loop), o.loop ? 0 : a, rest ? z : 1]); }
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
const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z), Q = () => new Quaternion(), X = V(1), Y = V(0, 1), Z = V(0, 0, 1);
const t0 = V(), t1 = V(), t2 = V(), t3 = V(), t4 = V(), q0 = Q(), q1 = Q(), q2 = Q(), q3 = Q();
const euler = (q, p, y, r) => { q.setFromAxisAngle(Y, y * D); q3.setFromAxisAngle(X, p * D); q.multiply(q3); q3.setFromAxisAngle(Z, r * D); return q.multiply(q3); };
// the turn that carries one pair of directions onto another
function basis(q, a, b) { const c = t3.crossVectors(a, b).normalize(), e = t4.crossVectors(c, a).normalize(); const m00 = a.x, m10 = a.y, m20 = a.z, m01 = e.x, m11 = e.y, m21 = e.z, m02 = c.x, m12 = c.y, m22 = c.z, tr = m00 + m11 + m22; let s;
  if (tr > 0) { s = 0.5 / Math.sqrt(tr + 1); q.set((m21 - m12) * s, (m02 - m20) * s, (m10 - m01) * s, 0.25 / s); } else if (m00 > m11 && m00 > m22) { s = 2 * Math.sqrt(1 + m00 - m11 - m22); q.set(0.25 * s, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s); } else if (m11 > m22) { s = 2 * Math.sqrt(1 + m11 - m00 - m22); q.set((m01 + m10) / s, 0.25 * s, (m12 + m21) / s, (m02 - m20) / s); } else { s = 2 * Math.sqrt(1 + m22 - m00 - m11); q.set((m02 + m20) / s, (m12 + m21) / s, 0.25 * s, (m10 - m01) / s); } return q.normalize(); }
const twistOf = (q, ax, out) => { const d = q.x * ax.x + q.y * ax.y + q.z * ax.z; out.set(ax.x * d, ax.y * d, ax.z * d, q.w); const l = out.length(); return l < 1e-6 ? out.identity() : (out.w < 0 ? out.set(-out.x, -out.y, -out.z, -out.w) : out).normalize(); };

export class Person extends Body {
  constructor(fig, key) {
    const M = MOVES[key](move, AT, NC); super(fig, M); this.key = key; this.p = new Float32Array(NC); this.off = new Float32Array(NC); this.last = new Float32Array(NC); this.b0 = new Float32Array(NC); this.last.set(M.idle); this.mt = fig.meta; this.lookX = this.lookY = 0; this.nb = 2 + Math.random() * 3; this.bk = 0; this.run = 0;
    const R = this.R = {}; for (const [n, , x, y, z] of fig.meta.bones) R[n] = V(x, y, z); this.W = {}; this.P = {}; for (const n of ['hips', 'spine', 'chest', 'neck', 'head', 'hat', 'clavL', 'clavR', 'armL', 'armR', 'foreL', 'foreR', 'handL', 'handR', 'legL', 'legR', 'shinL', 'shinR', 'footL', 'footR', 'weapR']) { this.W[n] = Q(); this.P[n] = R[n]?.clone() || V(); }
    const K = fig.meta.kat, v = (a) => V(...a), S = (this.S = {});
    for (const [s, g] of [['R', 1], ['L', -1]]) { const mir = (a) => { const w = v(a); w.x *= g; return w; }, k = mir(K.k), e = mir(K.edge), c = mir(K.c), H = R['hand' + s]; const o = (S[s] = { k, e, inv: basis(Q(), k, e).invert(), c: c.clone().sub(H), sg: g < 0 ? 1 : -1 });
      const A = R['arm' + s], E = R['fore' + s]; o.a = A.distanceTo(E); o.b = E.distanceTo(H); o.d0 = E.clone().sub(A).normalize(); o.d1 = H.clone().sub(E).normalize(); o.n = V().crossVectors(o.d0, o.d1).normalize(); o.i0 = basis(Q(), o.d0, o.n).invert(); o.i1 = basis(Q(), o.d1, o.n).invert();
      const kn = V(); for (const i of [2, 3, 4, 5]) kn.addScaledVector(R['f' + i + '1' + s], 0.25); const f = R['f31' + s].clone().add(R['f41' + s]).multiplyScalar(0.5).sub(H).normalize(), pal = c.clone().sub(kn).addScaledVector(f, -0.012).normalize(); o.fx = V().crossVectors(f, pal).normalize(); o.f = f; o.pal = pal; if (this.M.grip.off) o.c.addScaledVector(pal, this.M.grip.off[0]).addScaledVector(f, this.M.grip.off[1]); // the hilt lies deep in the hand
      const lA = R['leg' + s], lK = R['shin' + s], lF = R['foot' + s], l = (o.leg = { a: lA.distanceTo(lK), b: lK.distanceTo(lF), d0: lK.clone().sub(lA).normalize(), d1: lF.clone().sub(lK).normalize() }); l.n = V(-1, 0, 0); l.i0 = basis(Q(), l.d0, l.n).invert(); l.i1 = basis(Q(), l.d1, l.n).invert(); l.ball = R['toe' + s].clone().sub(lF); l.ank = lF.y; l.x = lF.x; }
    this.sp = cloth(fig, this);
  }
  play(cl, o = {}) { let k = cl; for (const n in CLIPS) if (CLIPS[n] === cl) { k = this.M.set[n] || this.M.set.STUDY; break; } this.act = { cl, k, t: 0, r: 1, ...o }; if (k.hold && o.hold == null && !k.loop) this.act.hold = false; this.jolt(Math.max(k.blend ?? 0.12, o.blend ?? 0)); }
  step(dt, { mv = 0, spd = 0, scale = 1 } = {}) {
    const p = this.p, M = this.M, a = this.act, I = M.idle; this.t += dt; this.mv += (mv - this.mv) * Math.min(1, dt * 12); const m = smooth(this.mv); p.set(I);
    // standing: breath, the weight going from foot to foot, a look around
    const br = Math.sin(this.t * 1.9), sw = Math.sin(this.t * 0.83), k0 = 1 - m; p[AT.hp + 1] += (br * 0.0035 - 0.002) * k0; p[AT.hp] += sw * 0.010 * k0; p[AT.hr + 2] += sw * 0.9 * k0; p[AT.sp] -= br * 1.5; p[AT.sp + 2] -= sw * 1.1 * k0; p[AT.hd] += br * 0.6; p[AT.hd + 1] += Math.sin(this.t * 0.41) * 4 * k0; p[AT.g + 2] += br * 0.006; p[AT.b + 1] += br * 1.6 + sw; p[AT.b] += sw * 1.8; p[AT.cl] += br * 1.4 + 1; p[AT.cl + 1] += br * 1.4 + 1;
    if (m > 0.004) { this.ph = (this.ph + (dt * (spd || 5) / scale / M.run.len) * TAU) % TAU; const r = (this.br ||= new Float32Array(NC)); M.run.at(r, this.ph, spd / scale); for (let i = 0; i < NC; i++) p[i] += (r[i] - p[i]) * m; }
    if (a) { a.t += dt * a.r; const c = a.k; let t = a.at != null ? a.at : a.t / c.d; if (a.loop || c.loop) t %= 1; const done = t >= 1 && !a.hold && !a.loop && !c.loop && a.at == null; t = Math.min(1, t); const lw = m > 0 && !a.solid && !c.solid ? m : 0;
      this.b0.set(p); // at both ends a move grows out of whatever the body was doing
      for (const [ch, cu, ta, tb] of c.tr) { let v = val(cu, t); const e = t < ta ? 1 - smooth(t / ta) : t > tb ? smooth((t - tb) / (1 - tb)) : 0; if (e) v += (p[ch] - I[ch]) * e; p[ch] += (v - p[ch]) * (LEGS.includes(ch) ? 1 - lw : 1); }
      if (c.fx) c.fx(p, t, a); if (done) { this.act = null; p.set(this.b0); this.jolt(c.out ?? 0.16); } }
    if (this.jl) { for (let i = 0; i < NC; i++) this.off[i] = this.off[i] - p[i]; for (const i of [AT.rt, AT.rt + 1, AT.rt + 2]) while (Math.abs(this.off[i]) > 180) this.off[i] -= Math.sign(this.off[i]) * 360; this.jl = 0; }
    if (this.fade > 0) { this.fade = Math.max(0, this.fade - dt * this.fs); const w = smooth(this.fade); for (let i = 0; i < NC; i++) p[i] += this.off[i] * w; }
    this.last.set(p);
    if (this.flinch > 0) { this.flinch = Math.max(0, this.flinch - dt * 5); const w = this.flinch * this.flinch; p[AT.sp] -= 11 * w; p[AT.sp + 1] += 7 * w; p[AT.hd] -= 9 * w; p[AT.hp + 2] -= 0.03 * w; p[AT.cl] += 6 * w; p[AT.cl + 1] += 6 * w; p[AT.blink] = Math.max(p[AT.blink], w); }
    // eyes close now and then
    this.nb -= dt; if (this.nb < 0) { this.bk = 1; this.nb = 1.6 + Math.random() * 4; } if (this.bk > 0) { this.bk = Math.max(0, this.bk - dt * 7); p[AT.blink] = Math.max(p[AT.blink], Math.sin(PI * this.bk) ** 0.7); }
    this.apply(dt); this.sp?.step(dt);
  }
  apply() {
    const p = this.p, B = this.B, W = this.W, P = this.P, R = this.R, S = this.S; const v3 = (o, k) => o.set(p[AT[k]], p[AT[k] + 1], p[AT[k] + 2]);
    // the trunk
    const sq = p[AT.sq]; B.root.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5); euler(B.root.quaternion, p[AT.rt], p[AT.rt + 1], p[AT.rt + 2]); B.root.position.set(p[AT.ry + 2], p[AT.ry], p[AT.ry + 1]);
    euler(W.hips, p[AT.hr], p[AT.hr + 1], p[AT.hr + 2]); const hip = P.hips.copy(R.hips).add(v3(t0, 'hp'));
    // the feet: standing on the ball when the heel is up, on the heel when the toes are
    const foot = {}; for (const s of ['L', 'R']) { const l = S[s].leg, f = AT['f' + s], pit = p[f + 4], o = (foot[s] = { q: this['qf' + s] ||= Q(), a: this['af' + s] ||= V() }); q0.setFromAxisAngle(Y, p[f + 3] * D); q1.setFromAxisAngle(X, pit * D); o.q.multiplyQuaternions(q0, q1); t0.copy(pit > 0 ? l.ball : t1.set(0, -l.ank, -0.05)); o.a.set(p[f], l.ank + p[f + 1], p[f + 2]).add(t1.copy(t0).applyQuaternion(q0)).sub(t2.copy(t0).applyQuaternion(o.q)); }
    for (let n = 0; n < 2; n++) for (const s of ['L', 'R']) { const l = S[s].leg; t0.copy(R['leg' + s]).sub(R.hips).applyQuaternion(W.hips).add(hip); const d = t0.distanceTo(foot[s].a), mx = (l.a + l.b) * 0.992; if (d > mx && p[AT['f' + s] + 1] < 0.12) hip.y -= Math.min(0.2, (d - mx) * 1.05); }
    B.hips.position.copy(hip); B.hips.quaternion.copy(W.hips);
    euler(q0, p[AT.sp] * 0.42, p[AT.sp + 1] * 0.42, p[AT.sp + 2] * 0.42); B.spine.quaternion.copy(q0); W.spine.multiplyQuaternions(W.hips, q0); P.spine.copy(R.spine).sub(R.hips).applyQuaternion(W.hips).add(hip);
    euler(q0, p[AT.sp] * 0.58, p[AT.sp + 1] * 0.58, p[AT.sp + 2] * 0.58); B.chest.quaternion.copy(q0); W.chest.multiplyQuaternions(W.spine, q0); P.chest.copy(R.chest).sub(R.spine).applyQuaternion(W.spine).add(P.spine);
    // the head keeps its own aim, as far as a neck allows
    euler(q1, p[AT.hd] - (this.gaze ? this.gaze * 46 * (0.5 + 0.5 * Math.cos(this.f.mesh.rotation.y)) : 0), p[AT.hd + 1] + (this.eyes || 0), p[AT.hd + 2]); q2.copy(W.chest).invert().multiply(q1); if (q2.w < 0) q2.set(-q2.x, -q2.y, -q2.z, -q2.w); const an = 2 * Math.acos(clamp(q2.w, -1, 1)), mx = 72 * D; if (an > mx) q2.copy(q3.identity().slerp(q2, mx / an)); q3.identity().slerp(q2, 0.42); B.neck.quaternion.copy(q3); B.head.quaternion.copy(q0.copy(q3).invert().multiply(q2)); W.neck.multiplyQuaternions(W.chest, q3); W.head.multiplyQuaternions(W.chest, q2); P.neck.copy(R.neck).sub(R.chest).applyQuaternion(W.chest).add(P.chest); P.head.copy(R.head).sub(R.neck).applyQuaternion(W.neck).add(P.neck);
    const bl = p[AT.blink]; for (const s of ['L', 'R']) if (B['lid' + s]) B['lid' + s].quaternion.setFromAxisAngle(X, bl * (this.M.lid || 36) * D);
    // the blade: where it's held, where it points, which way it cuts
    const az = p[AT.g] * D, r = p[AT.g + 1]; const G = (this.G ||= V()).set(P.chest.x + Math.sin(az) * r, R.chest.y + (P.chest.y - R.chest.y) * 0.8 + p[AT.g + 2], P.chest.z + Math.cos(az) * r);
    const y = p[AT.b] * D, pt = p[AT.b + 1] * D, rl = p[AT.b + 2] * D; const K = (this.K ||= V()).set(Math.sin(y) * Math.cos(pt), Math.sin(pt), Math.cos(y) * Math.cos(pt)), E0 = t0.set(Math.sin(y) * Math.sin(pt), -Math.cos(pt), Math.cos(y) * Math.sin(pt)); const Ed = (this.Ed ||= V()).crossVectors(K, E0).multiplyScalar(Math.sin(rl)).addScaledVector(E0, Math.cos(rl));
    const sw = basis((this.qs ||= Q()), K, Ed).multiply(S.R.inv); // the blade's own turn from rest
    this.arm('R', sw, G, 1);
    // the left hand: on the hilt, on the sheath, or free
    const on = p[AT.on], os = p[AT.os], az2 = p[AT.lh] * D, r2 = p[AT.lh + 1], T = (this.TL ||= V()).set(P.chest.x + Math.sin(az2) * r2, R.chest.y + (P.chest.y - R.chest.y) * 0.8 + p[AT.lh + 2], P.chest.z + Math.cos(az2) * r2);
    if (os > 0.001) { T.lerp(t0.copy(this.M.sheath).sub(R.hips).applyQuaternion(W.hips).add(hip), os); } let ql = null; if (os > 0.001 && this.M.sheathK) { ql = basis(this.ql ||= Q(), t1.copy(this.M.sheathK).applyQuaternion(W.hips), t2.copy(this.M.sheathE).applyQuaternion(W.hips)).multiply(S.L.inv); } if (on > os && on > 0.001) { ql = basis(this.ql ||= Q(), K, Ed).multiply(S.L.inv); T.lerp(t0.copy(this.G).addScaledVector(K, -0.105), on); }
    this.arm('L', ql, T, Math.max(on, this.M.sheathK ? os : 0));
    this.fingers(p[AT.cR], p[AT.cL], p[AT.seal]);
    for (const s of ['L', 'R']) this.leg(s, foot[s], p[AT.kn + (s === 'L' ? 0 : 1)], p[AT['f' + s] + 1], p[AT['f' + s] + 4], p[AT['f' + s] + 3]);
  }
  // Shoulder to hand. qh: how the hand must be turned (or free, w = 0), T: where the thing it holds is
  arm(s, qh, T, w) {
    const p = this.p, B = this.B, W = this.W, P = this.P, R = this.R, o = this.S[s], L = s === 'L', g = L ? 1 : -1, qc = W['clav' + s], cn = P['clav' + s].copy(R['clav' + s]).sub(R.chest).applyQuaternion(W.chest).add(P.chest), H = (o.H ||= V()), qw = (o.qw ||= Q()), hand = W['hand' + s], Sh = P['arm' + s], E = P['fore' + s];
    let slip = 0; const free = this.qfree ||= {}; const up = p[AT.cl + (L ? 0 : 1)];
    if (qh) hand.copy(qh); else hand.copy(W.chest);
    for (let it = 0; it < 3; it++) {
      if (w < 0.999) { const f = free[s] || (free[s] = Q().copy(W.chest)); if (it > 0 || !qh) hand.copy(f); if (qh) hand.slerp(q0.copy(qh), w); }
      if (qh && w > 0.5) { q0.setFromAxisAngle(t0.crossVectors(o.k, o.e).normalize(), slip); hand.multiply(q0.invert()); }
      H.copy(o.c).applyQuaternion(hand).multiplyScalar(-1).add(T);
      // the collarbone goes with the arm
      t0.copy(H).sub(cn).normalize(); q0.copy(W.chest).invert(); t0.applyQuaternion(q0); const rise = clamp((t0.y + 0.35) * 26 + up, -9, 30), fw = clamp((t0.z - 0.25) * 20 * (t0.x * g > -0.2 ? 1 : 1.4), -16, 22); euler(q1, 0, -g * fw, g * rise); B['clav' + s].quaternion.copy(q1); qc.multiplyQuaternions(W.chest, q1); Sh.copy(R['arm' + s]).sub(R['clav' + s]).applyQuaternion(qc).add(cn);
      const d = t0.copy(H).sub(Sh); let l = d.length(); const mx = (o.a + o.b) * 0.985; d.multiplyScalar(1 / l); if (l > mx) { const cut = l - mx; H.addScaledVector(d, -cut); if (it === 2) o.cut = cut; l = mx; } else if (it === 2) o.cut = 0; l = Math.max(l, Math.abs(o.a - o.b) + 0.06);
      // the elbow hangs down and out; it lifts when the hand goes over the shoulder
      const hi = smooth((H.y - Sh.y + 0.05) / 0.35); t1.set(g * (0.55 + 0.6 * hi), -0.80 + 0.55 * hi, -0.42 + 0.45 * hi).applyQuaternion(W.chest); t1.addScaledVector(d, -t1.dot(d)).normalize(); const swv = p[AT.el + (L ? 0 : 1)] * D * g; if (swv) t1.applyAxisAngle(d, swv);
      const ca = clamp((o.a * o.a + l * l - o.b * o.b) / (2 * o.a * l), -1, 1), sa = Math.sqrt(1 - ca * ca); E.copy(Sh).addScaledVector(d, o.a * ca).addScaledVector(t1, o.a * sa);
      const u = (o.u ||= V()).copy(E).sub(Sh).normalize(), f = (o.fv ||= V()).copy(H).sub(E).normalize(), n = (o.nn ||= V()).crossVectors(u, f).normalize(); basis(W['arm' + s], u, n).multiply(o.i0); basis(W['fore' + s], f, n).multiply(o.i1);
      if (qh && w > 0.5) { const th = Math.acos(clamp(t2.copy(o.k).applyQuaternion(qh).dot(f), -1, 1)) / D; slip = clamp((82 - th) * 0.5, -14, 34) * D * clamp(w * 2 - 1, 0, 1); }
      if (w < 0.999) { const k = AT.lw; euler(q0, 0, 0, 0); q0.setFromAxisAngle(o.d1, p[k + 1] * D * g); q1.setFromAxisAngle(o.fx, p[k] * D); q0.multiply(q1); q1.setFromAxisAngle(o.pal, p[k + 2] * D * g); q0.multiply(q1); (free[s] ||= Q()).multiplyQuaternions(W['fore' + s], q0); }
      if (qh && it < 2) hand.copy(qh);
    }
    P['hand' + s].copy(H); o.slip = slip / D;
    // give each bone its share: the upper arm and the forearm take their twist lower down
    q0.copy(qc).invert().multiply(W['arm' + s]); twistOf(q0, o.d0, q1); q2.copy(q0).multiply(q3.copy(q1).invert()); B['arm' + s].quaternion.copy(q2); B['armt' + s].quaternion.copy(q1); B['fore' + s].quaternion.copy(q0.copy(W['arm' + s]).invert().multiply(W['fore' + s]));
    q0.copy(W['fore' + s]).invert().multiply(hand); twistOf(q0, o.d1, q1); B['foret' + s].quaternion.copy(q1); B['hand' + s].quaternion.copy(q0);
    if (!L && B.weapR) { B.weapR.quaternion.copy(q1.copy(hand).invert().multiply(this.qs)); W.weapR.copy(this.qs); B.weapR.position.copy(o.c); t0.copy(o.c).applyQuaternion(hand).add(H); P.weapR.copy(t0); }
  }
  leg(s, f, kn, up, pit, yaw) {
    const B = this.B, W = this.W, P = this.P, R = this.R, l = this.S[s].leg, H = P['leg' + s].copy(R['leg' + s]).sub(R.hips).applyQuaternion(W.hips).add(P.hips), A = P['foot' + s].copy(f.a), g = s === 'L' ? 1 : -1;
    const d = t0.copy(A).sub(H); let len = d.length(); const mx = (l.a + l.b) * 0.9985; d.multiplyScalar(1 / len); if (len > mx) { A.copy(H).addScaledVector(d, mx); len = mx; }
    // the knee looks between where the foot and the hips point, a little out
    const hy = Math.atan2(2 * (W.hips.w * W.hips.y + W.hips.x * W.hips.z), 1 - 2 * (W.hips.y * W.hips.y + W.hips.x * W.hips.x)), a = (yaw * D * 0.62 + hy * 0.38) + g * 0.10 + kn * D * g; t1.set(Math.sin(a), 0.06, Math.cos(a)); if (Math.abs(d.dot(t1)) > 0.93) t1.y += 0.6; t1.addScaledVector(d, -t1.dot(d)).normalize();
    const ca = clamp((l.a * l.a + len * len - l.b * l.b) / (2 * l.a * len), -1, 1), sa = Math.sqrt(1 - ca * ca), K = P['shin' + s].copy(H).addScaledVector(d, l.a * ca).addScaledVector(t1, l.a * sa); const n = (l.nn ||= V()).crossVectors(t1, d).normalize().multiplyScalar(-1); n.crossVectors(d, t1).normalize();
    // the hinge at rest runs across the body
    if (!l.h) { l.h = V(-1, 0, 0); l.i0 = basis(Q(), l.d0, l.h).invert(); l.i1 = basis(Q(), l.d1, l.h).invert(); }
    basis(W['leg' + s], t2.copy(K).sub(H).normalize(), n).multiply(l.i0); basis(W['shin' + s], t2.copy(A).sub(K).normalize(), n).multiply(l.i1); B['leg' + s].quaternion.copy(q0.copy(W.hips).invert().multiply(W['leg' + s])); B['shin' + s].quaternion.copy(q0.copy(W['leg' + s]).invert().multiply(W['shin' + s])); B['foot' + s].quaternion.copy(q0.copy(W['shin' + s]).invert().multiply(f.q)); W['foot' + s].copy(f.q);
    B['toe' + s].quaternion.setFromAxisAngle(X, -clamp(pit, 0, 48) * D * (1 - smooth(up / 0.06)));
  }
  // c = 1 closes the hand round the handle, a little more makes a fist, 0 is flat
  fingers(r, l, seal) {
    const G = this.M.grip, I = G.s, N = I.length - 1;
    for (const [s, c] of [['R', r], ['L', l]]) { const o = this.S[s], B = this.B, m = s === 'L' ? -1 : 1, up = s === 'L' ? seal : 0;
      // the hilt lies more or less slantwise in the hand, and the fingers close to fit
      const sl = clamp(o.slip || 0, I[0], I[N]); let a = 0; while (a < N - 1 && sl > I[a + 1]) a++; const u = (sl - I[a]) / (I[a + 1] - I[a]), F0 = G.f[a], F1 = G.f[a + 1], T0 = G.t[a], T1 = G.t[a + 1], mix = (x, y) => x + (y - x) * u;
      for (let i = 0; i < 4; i++) { const g = F0[i], h = F1[i], k = c * (i < 2 ? 1 - up * 0.96 : 1), over = Math.max(0, k - 1) * 60; for (let j = 1; j < 4; j++) { const q = B['f' + (i + 2) + j + s].quaternion; q.setFromAxisAngle(o.fx, (mix(g[j], h[j]) * k + over) * D); if (j === 1) q.premultiply(q1.setFromAxisAngle(o.pal, mix(g[0], h[0]) * k * m * D)); } }
      if (!o.tx) { const a = this.R['f11' + s], b = this.R['f12' + s], e = this.R['f13' + s]; o.tx = V().crossVectors(t0.copy(b).sub(a), t1.copy(e).sub(b)).normalize(); }
      const k = Math.min(1, c); t0.set(mix(T0[0], T1[0]), mix(T0[1], T1[1]) * m, mix(T0[2], T1[2]) * m).multiplyScalar(k * D); const l = t0.length(); B['f11' + s].quaternion.setFromAxisAngle(l > 1e-5 ? t0.multiplyScalar(1 / l) : X, l); B['f12' + s].quaternion.setFromAxisAngle(o.tx, mix(T0[3], T1[3]) * k * D); B['f13' + s].quaternion.setFromAxisAngle(o.tx, mix(T0[4], T1[4]) * k * D); }
  }
}

// how far a straw hat stands out from its own rim, from the tip (0) to the edge (1)
const HATP = [[0.02, 0.126], [0.10, 0.121], [0.30, 0.101], [0.52, 0.065], [0.76, 0.028], [0.95, 0.004], [1, -0.004], [1.2, -0.020]], cone = (q) => { for (let i = 1; i < HATP.length; i++) if (q < HATP[i][0]) { const [a, u] = HATP[i - 1], [b, v] = HATP[i]; return u + (v - u) * Math.max(0, (q - a) / (b - a)); } return -0.020; };

// ---------------------------------------------------------------- cloth and hair: strings of points that swing, hang, and keep out of the legs and the back
function cloth(fig, body) {
  const M = fig.meta, ch = new Map(); for (const [n, p, x, y, z] of M.bones) if (n.startsWith('sp_')) { const k = n.replace(/_\d+$/, ''); let c = ch.get(k); if (!c) ch.set(k, (c = { k, par: M.bones[p][0], b: [], r: [] })); c.b.push(fig.B[n]); c.r.push(V(x, y, z)); }
  const L = []; for (const c of ch.values()) { const t = M.tips[c.k]; if (t) c.r.push(V(...t)); else c.r.push(c.r[c.r.length - 1].clone().add(V(0, -0.1, 0))); c.n = c.b.length; c.len = []; c.dir = []; for (let i = 0; i < c.n; i++) { const d = c.r[i + 1].clone().sub(c.r[i]); c.len.push(d.length()); c.dir.push(d.normalize()); } c.p = c.r.map(() => V()); c.v = c.r.map(() => V()); c.q = Q(); c.set = Object.assign({ st: 90, dr: 7, gr: 5, hang: 0.3, rad: 0.03, leg: 0 }, body.M.cloth[c.k.replace('sp_', '')] || body.M.cloth[c.k.replace(/^sp_|[LRAB01]$/g, '')]); L.push(c); }
  const mq = Q(), mp = V(), sc = V(), pq = Q(), a = V(), b = V(), w = V(), n = V(), rq = Q(), hn = V(), hf = V(), hp = V(), up = V(), pv = V(); let acc = 0, live = false;
  const seg = (x, A, C, r0, r1, k) => { a.copy(C).sub(A); const t = clamp(b.copy(x).sub(A).dot(a) / a.lengthSq(), 0, 1), r = r0 + (r1 - r0) * t; a.multiplyScalar(t).add(A); b.copy(x).sub(a); const d = b.length(); if (d < r && d > 1e-5) x.addScaledVector(b, ((r - d) / d) * k); };
  // the panels before and behind him lie over both legs, whichever is further out
  const F = V(), Lx = V(); const over = (x, J, s, side, r3) => { let need = -1e9; const at = x.dot(F) * side;
    for (const q of ['L', 'R']) { const A = J['leg' + q], K = J['shin' + q], T = J['foot' + q], lo = x.y < K.y, a0 = lo ? K : A, a1 = lo ? T : K, dy = a0.y - a1.y; if (dy < 0.12 * s) { if (lo) continue; const r = r3[1] * s; if (Math.abs(b.copy(K).sub(x).dot(Lx)) < 0.17 * s && x.y < K.y + r) need = Math.max(need, K.dot(F) * side + r); continue; } const t = clamp((a0.y - x.y) / dy, 0, 1), r = (lo ? r3[1] + (r3[2] - r3[1]) * t : r3[0] + (r3[1] - r3[0]) * t) * s; b.copy(a0).lerp(a1, t); const lt = a.copy(x).sub(b).dot(Lx) * (q === 'L' ? -1 : 1), la = Math.max(0, lt > 0 ? lt - 0.17 * s : -lt - 0.055 * s); if (la < r) need = Math.max(need, b.dot(F) * side + Math.sqrt(r * r - la * la)); }
    if (need > at) x.addScaledVector(F, side * Math.min(0.12 * s, need - at) * 0.85); };
  const S = {
    L, wind: new Vector3(), reset() { live = false; },
    step(dt) {
      const m = fig.mesh; m.updateWorldMatrix(true, false); fig.B.root.updateMatrix(); a.set(0, 0, 0); m.matrixWorld.decompose(mp, mq, sc); const s = sc.x, R = body.R, W = body.W, P = body.P, rt = fig.B.root;
      // everything is reckoned in the world, so running and turning pull at it
      const world = (v, o) => o.copy(v).applyQuaternion(rt.quaternion).add(rt.position).applyQuaternion(mq).multiplyScalar(s).add(mp), wq = (q, o) => o.copy(mq).multiply(rt.quaternion).multiply(q);
      acc = Math.min(acc + dt, 0.07); const H = 1 / 60; let k = Math.floor(acc / H + 0.001); acc -= k * H; if (!live) { k = 1; } wq(W.hips, rq); F.set(0, 0, 1).applyQuaternion(rq).setY(0).normalize(); Lx.set(F.z, 0, -F.x);
      const J = {}; if (k) for (const j of ['legL', 'shinL', 'footL', 'legR', 'shinR', 'footR']) J[j] = world(P[j], V()); const hat = body.M.hat; if (hat) { hp.set(...hat.c).sub(R.head).applyQuaternion(W.head).add(P.head); wq(W.head, rq); world(hp, hp); hn.set(...hat.n).applyQuaternion(rq); }
      const T = body.M.tor; if (T && k) for (const t of T) { const at = (v, o) => world(o.set(...v).sub(R[t.b]).applyQuaternion(W[t.b]).add(P[t.b]), o); at(t.a, (t.A ??= V())); at(t.c, (t.C ??= V())); }
      for (const c of L) {
        wq(W[c.par], pq); const o = c.set; if (o.with) pq.slerp(wq(W['leg' + c.k.slice(-1)], q3), o.with); w.copy(c.r[0]).sub(R[c.par]).applyQuaternion(W[c.par]).add(P[c.par]); world(w, w); if (!live) { c.p[0].copy(w); for (let i = 0; i < c.n; i++) { c.p[i + 1].copy(c.dir[i]).applyQuaternion(pq).multiplyScalar(c.len[i] * s).add(c.p[i]); c.v[i + 1].set(0, 0, 0); } c.p0 = w.clone(); }
        for (let z = 0; z < k; z++) {
          c.p[0].copy(c.p0).lerp(w, (z + 1) / k);
          for (let i = 0; i < c.n; i++) { const x = c.p[i + 1], v = c.v[i + 1], l = c.len[i] * s; n.copy(c.dir[i]).applyQuaternion(pq); if (o.hang) { up.set(0, -1, 0); n.lerp(up, o.hang * (1 - 0.35 * i / c.n)).normalize(); } n.multiplyScalar(l).add(c.p[i]).sub(x); // where it would like to be
            if (n.lengthSq() > 6) { x.add(n); v.set(0, 0, 0); continue; }
            v.addScaledVector(n, H * o.st); v.y -= H * o.gr * s; v.addScaledVector(S.wind, H * (o.air ?? 1)); v.multiplyScalar(Math.max(0, 1 - H * o.dr)); pv.copy(x); x.addScaledVector(v, H);
            if (o.leg) { const h = o.rad * s, [ra, rb, rc] = body.M.legs; for (const q of ['L', 'R']) { seg(x, J['leg' + q], J['shin' + q], ra * s + h, rb * s + h, 0.8); seg(x, J['shin' + q], J['foot' + q], rb * s + h, rc * s + h, 0.8); } }
            if (o.over) { over(x, J, s, o.over, o.over > 0 ? body.M.fore : body.M.aft); const top = c.p[i].y - l * (i ? 0.72 : 0.60); if (x.y > top) x.y = top; }
            if (o.tor && T) for (const t of T) seg(x, t.A, t.C, (t.r[0] + o.tor) * s, (t.r[1] + o.tor) * s, 0.9);
            // hair stays under the brim
            if (o.back && hat) { const h = a.copy(x).sub(hp).dot(hn) / s, q = a.addScaledVector(hn, -h * s).length() / (s * hat.r); if (q < 2.4) { const d = h - cone(Math.min(q, 1)) + o.rad; if (d > 0 && d < 0.55) x.addScaledVector(hn, -d * s * (q < 1.6 ? 0.95 : 0.95 * (2.4 - q) / 0.8)); }
              const f = a.copy(x).sub(hp).dot(hf.set(0, 0, 1).applyQuaternion(rq)) / s + 0.05; if (f > 0) x.addScaledVector(hf, -f * s * 0.8); }   // and behind his face
            a.copy(x).sub(c.p[i]); const dl = a.length() || 1; x.copy(c.p[i]).addScaledVector(a, l / dl); if (x.y < 0.02 * s + mp.y - 0.05 && o.leg) x.y = 0.02 * s + mp.y - 0.05; v.copy(x).sub(pv).multiplyScalar(1 / H); const sp = v.length(), mx = 9 * s; if (sp > mx) v.multiplyScalar(mx / sp); }
        }
        c.p0.copy(w); // turn the bones to follow
        const par = c.q.copy(pq); for (let i = 0; i < c.n; i++) { const B = c.b[i]; n.copy(c.p[i + 1]).sub(c.p[i]).normalize(); a.copy(c.dir[i]).applyQuaternion(par); q0.setFromUnitVectors(a, n); q1.copy(q0).multiply(par); B.quaternion.copy(q2.copy(par).invert().multiply(q1)); if (i === 0) { } par.copy(q1); }
      }
      live = true;
    },
  }; return S;
}
export const clipBy = (body, n) => body.M.set[n] || body.M[n.replace(/\d+$/, '')]?.[+n.slice(-1) - 1];
