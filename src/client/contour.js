// The edge of the walkable ground as closed loops, read off the map's distance field. Used by the workshop to lay stone along
// it, by the ground itself and by the small map.
import { getMap, W, H, CELL, GW, GH } from '../sim/map.js';

export function loops(n, level = 0) {
  const m = getMap(n), f = m.free, w = GW + 1;
  const segs = new Map();
  const at = (i, j) => (i < 0 || j < 0 || i > GW || j > GH ? -9 : f[j * w + i]) - level;
  const key = (p) => Math.round(p[0] * 4096) + ',' + Math.round(p[1] * 4096);
  const X = (i) => i * CELL - W / 2, Y = (j) => j * CELL - H / 2;
  const put = (a, b) => { segs.set(key(a), [a, b]); };
  for (let j = -1; j <= GH; j++)
    for (let i = -1; i <= GW; i++) {
      const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1);
      const k = (a > 0) | ((b > 0) << 1) | ((c > 0) << 2) | ((d > 0) << 3);
      if (!k || k === 15) continue;
      const P = [
        () => [X(i) + CELL * (a / (a - b)), Y(j)], () => [X(i + 1), Y(j) + CELL * (b / (b - c))],
        () => [X(i) + CELL * (d / (d - c)), Y(j + 1)], () => [X(i), Y(j) + CELL * (a / (a - d))],
      ];
      // walkable side on the left of the way it runs
      const T = { 1: [[0, 3]], 2: [[1, 0]], 3: [[1, 3]], 4: [[2, 1]], 5: [[0, 1], [2, 3]], 6: [[2, 0]], 7: [[2, 3]], 8: [[3, 2]], 9: [[0, 2]], 10: [[3, 0], [1, 2]], 11: [[1, 2]], 12: [[3, 1]], 13: [[0, 1]], 14: [[3, 0]] }[k];
      for (const [p, q] of T) put(P[p](), P[q]());
    }
  const out = [];
  while (segs.size) {
    const [k0, s0] = segs.entries().next().value;
    const l = [];
    let k = k0, s = s0;
    while (s) { segs.delete(k); l.push(s[0]); k = key(s[1]); s = segs.get(k); }
    if (l.length > 7) out.push(l);
  }
  return out;
}

// Evenly spaced points along a loop, softened a little.
export function even(l, step, soft = 2) {
  let p = l;
  for (let r = 0; r < soft; r++) p = p.map((q, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length]; return [(a[0] + q[0] * 2 + b[0]) / 4, (a[1] + q[1] * 2 + b[1]) / 4]; });
  const n = p.length, L = [0];
  for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; L.push(L[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const k = Math.max(8, Math.round(L[n] / step)), o = [];
  for (let i = 0, j = 0; i < k; i++) {
    const t = (L[n] * i) / k;
    while (L[j + 1] < t) j++;
    const u = (t - L[j]) / (L[j + 1] - L[j] || 1), a = p[j], b = p[(j + 1) % n];
    o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
  }
  return o;
}
