// What every hero's moves are made with: smooth curves, a way to write a pose, a runner, and the way a closed hand sits on a handle.
const { sin, cos, PI } = Math, TAU = PI * 2;
export const mono = (k) => { const n = k.length, x = k.map((q) => q[0]), y = k.map((q) => q[1]), h = [], s = [], m = []; for (let i = 0; i < n - 1; i++) { h.push(x[i + 1] - x[i]); s.push((y[i + 1] - y[i]) / h[i]); } const at = (a, b, ha, hb) => (a * b <= 0 ? 0 : (3 * (ha + hb)) / ((2 * hb + ha) / a + (hb + 2 * ha) / b)); for (let i = 1; i < n - 1; i++) m[i] = at(s[i - 1], s[i], h[i - 1], h[i]); m[0] = m[n - 1] = at(s[n - 2], s[0], h[n - 2], h[0]);
  return (t) => { t -= Math.floor(t); let i = 0; while (i < n - 2 && t > x[i + 1]) i++; const H = h[i], u = (t - x[i]) / H, v = 1 - u; return y[i] * (1 + 2 * u) * v * v + y[i + 1] * u * u * (3 - 2 * u) + H * u * v * (m[i] * v - m[i + 1] * u); }; };

// every finger is bent until its own skin rests on what it holds; the tables are for a handle lying more or less slantwise
export const GRIP = { off: [-0.0105, -0.040], koi: 0.090, koiroll: 168, s: [-16, -4, 8, 20],
        hilt: [[-3.3, 81.3, 35.6, 27.8, -0.7, 70.7, 68.1, 41.6, 1.3, 56.6, 74.5, 43.5, 1.7, 21.9, 76.7, 45.8, 33.5, 17.0, 0.1, 38.2, 7.6], [-0.4, 64.6, 50.7, 35.5, 0.8, 67.7, 70.6, 42.5, 2.4, 65.3, 67.6, 40.4, 1.5, 50.0, 66.0, 36.8, 31.9, 4.5, -0.1, 21.8, 18.9], [-0.5, 32.4, 69.6, 42.8, 2.1, 62.3, 74.7, 43.2, 3.5, 70.8, 62.2, 38.0, 2.3, 72.0, 47.9, 28.6, 34.3, -15.0, 3.4, 14.3, 9.6], [2.0, -2.9, 71.2, 47.1, 2.3, 54.1, 79.8, 46.9, 4.7, 74.1, 59.0, 36.1, 3.2, 91.7, 26.3, 13.6, 31.3, -21.8, 4.1, 11.7, 9.0]],
        ss: [-6, 8], sheath: [[0, 53.0, 59.2, 36.3, 0, 58.7, 76.8, 43.1, 2.3, 50.7, 77.9, 43.1, 1.9, 25.3, 77.3, 45.2, 33.0, -3.3, 2.0, 23.2, 7.4], [0, 14.6, 73.4, 45.8, 0, 53.9, 79.6, 46.1, 3.0, 58.8, 72.5, 39.2, 1.9, 55.0, 63.2, 36.2, 32.6, -16.1, 4.7, 15.3, 10.9]],
        // open, loose, a fist
        hand: [[3, 3, 5, 4, 0, 5, 7, 5, -3, 7, 9, 6, -7, 9, 11, 8, 4, 0, 0, 4, 6], [2, 20, 30, 18, 0, 28, 37, 22, -2, 34, 42, 25, -4, 38, 44, 26, 14, 6, 2, 14, 18], [-1.6, 43.1, 93.4, 52.9, 1.9, 66.0, 103.3, 54.6, 3.0, 75.8, 91.8, 54.0, 0, 82.8, 75.3, 44.0, 31.6, 12.1, 9.2, 43.9, 30.9]],
        pinch: { f: [1, 44, 44, 16, -1, 48, 46, 18, 0, 58, 58, 28, 0, 62, 60, 30, 28.9, -49.4, 88.5, 50.0, 57.3], c: [0.0315, -0.0783, 0.0939], up: [0.3182, -0.631, 0.7075], in: [0.7698, -0.2635, -0.5813] } };

// a pose is the channels it names, on top of another pose
export const poser = (AT, NC) => (o, b) => { const p = b ? new Float32Array(b) : new Float32Array(NC); for (const k in o) if (AT[k] != null) [].concat(o[k]).forEach((v, i) => (p[AT[k] + i] = v)); if (o._w != null) p._w = o._w; if (o._l != null) p._l = o._l; return p; };

// The runner. One foot is down for `st` of a step and slides back exactly as fast as the ground goes by, so nobody skates.
//   len: metres a full step covers; z0: how far in front the foot lands; lift: how high it swings; wide: how far apart the feet run
//   hip: how low and how much it bobs, hr/sp/hd: lean, turn, tilt; arm(S, a, b, u): the arms
export function runner(idle, AT, o) {
  const { len = 2.5, st = 0.34, z0 = 0.33, lift = 0.30, back = -0.60, wide = 0.075, toe = 74, out = 3, hip = [-0.07, 0.036, 0.018], hr = [12, 14, 5], sp = [14, 20, 6], hd = [0, 2], arm } = o;
  const fz = mono([[0, z0], [st * 0.55, z0 - len * st * 0.55], [st, z0 - len * st], [0.42, back], [0.55, back * 0.58], [0.7, z0 * 0.48], [0.84, z0 * 1.42], [0.93, z0 * 1.33], [1, z0]]), fy = mono([[0, 0], [st, 0], [0.42, lift * 0.40], [0.53, lift], [0.66, lift * 0.90], [0.8, lift * 0.5], [0.92, lift * 0.2], [1, 0]]), fp = mono([[0, 2], [0.12, 2], [0.22, 18], [st, 50], [0.42, toe], [0.55, toe], [0.7, toe * 0.4], [0.84, -8], [0.94, -4], [1, 2]]);
  return { len, hold: arm.hold, holdL: arm.holdL, at(r, ph, spd) {
    r.set(idle); const u = ph / TAU, a = (q) => cos(TAU * (u - q)), b = (q) => cos(2 * TAU * (u - q)), S = (k, ...v) => v.forEach((x, i) => (r[AT[k] + i] = x));
    for (const [k, g, q] of [['fL', 1, 0], ['fR', -1, 0.5]]) { const w = (u + q) % 1; S(k, g * wide, fy(w), w < st ? z0 - len * w : fz(w), g * out, fp(w)); }
    // hips lead the step, the shoulders answer it, the arms come after
    S('hp', hip[2] * a(0.15), hip[0] - hip[1] * b(0.14), 0); S('hr', hr[0], -hr[1] * a(0.97), hr[2] * a(0.14)); S('sp', sp[0] + 3 * b(0.12), sp[1] * a(0.03), -sp[2] * a(0.16)); S('hd', hd[0] + hd[1] * b(0.22), 0, 0); S('os', 0); S('on', 0); S('br', 0); S('cl', 3 * b(0.2), 3 * b(0.2));
    arm(S, a, b, u, spd);
  } };
}
