// Deterministic maths for the match rules. Only + - * / and sqrt are used, because those give the same bits on every
// phone and browser; Math.sin and friends don't, and one different bit would split an online match in two.
export const TAU = 6.283185307179586;
export const PI = 3.141592653589793;
export const TICK = 30; // steps per second
export const DT = 1 / TICK;
export const sec = (s) => Math.round(s * TICK);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const len = (x, y) => Math.sqrt(x * x + y * y);
export const dist = (a, b) => len(a.x - b.x, a.y - b.y);

export function wrap(a) {
  while (a > PI) a -= TAU;
  while (a < -PI) a += TAU;
  return a;
}
export function sin(x) {
  x = wrap(x);
  if (x > PI / 2) x = PI - x;
  else if (x < -PI / 2) x = -PI - x;
  const q = x * x;
  return x * (1 + q * (-1 / 6 + q * (1 / 120 + q * (-1 / 5040 + q * (1 / 362880 - q / 39916800)))));
}
export const cos = (x) => sin(x + PI / 2);
function atan01(z) {
  // |z| <= 1; two half-angle folds, then the series
  const a = z / (1 + Math.sqrt(1 + z * z));
  const b = a / (1 + Math.sqrt(1 + a * a));
  const q = b * b;
  return 4 * b * (1 + q * (-1 / 3 + q * (1 / 5 + q * (-1 / 7 + q * (1 / 9 - q / 11)))));
}
export function atan2(y, x) {
  const ax = x < 0 ? -x : x;
  const ay = y < 0 ? -y : y;
  if (ax === 0 && ay === 0) return 0;
  let r = ax >= ay ? atan01(ay / ax) : PI / 2 - atan01(ax / ay);
  if (x < 0) r = PI - r;
  return y < 0 ? -r : r;
}
// The match's own dice: one number of state, stepped the same way on both sides.
export function rand(S) {
  S.rng = (S.rng + 0x6d2b79f5) | 0;
  let t = Math.imul(S.rng ^ (S.rng >>> 15), 1 | S.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
// A deep copy of plain state (numbers, strings, arrays, objects), quicker than structuredClone.
export function clone(o) {
  if (o === null || typeof o !== 'object') return o;
  if (Array.isArray(o)) {
    const n = o.length;
    const r = new Array(n);
    for (let i = 0; i < n; i++) {
      const v = o[i];
      r[i] = v !== null && typeof v === 'object' ? clone(v) : v;
    }
    return r;
  }
  const r = {};
  for (const k in o) {
    const v = o[k];
    r[k] = v !== null && typeof v === 'object' ? clone(v) : v;
  }
  return r;
}
