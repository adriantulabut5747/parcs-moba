// The three maps: where you can walk, where the brush is, where everything stands. All three keep the same bones (one lane,
// two towers and a core a side, a jungle above and below, a pit in each half of the river), so a match is fair on any of them;
// the paths, brush and camps differ. Everything is turned half way round for the other side: (x, y) becomes (-x, -y).
import { clamp, len } from './math.js';

export const W = 104; // the world's size, in units
export const H = 46;
export const CELL = 0.5;
export const GW = W / CELL;
export const GH = H / CELL;

const both = (a) => a.concat(a.map((s) => (s.length === 5 ? [-s[0], -s[1], -s[2], -s[3], s[4]] : [-s[0], -s[1], s[2]])));

// Walkable ground: [x1, y1, x2, y2, r] capsules. Islands: [x, y, r].
const MAPS = [
  {
    key: 'crownfall', name: 'Crownfall', line: 'A broken palace above the clouds, at sunrise',
    walk: both([
      [-41, 0, -37, 0, 8.6], [-40, 0, 0, 0, 5.4],
      // own upper jungle (the tide camp)
      [-34, -6, -28, -12.5, 2.7], [-28, -12.5, -21, -13.2, 2.8], [-21, -13.4, -21, -13.4, 4.3], [-21, -13, -10, -13.4, 2.5], [-10.5, -13.6, -10.5, -13.6, 3.6],
      [-10, -13.4, 0, -14, 2.6], [0, -14.4, 0, -14.4, 5.2], [0, -14, 0, 0, 2.9], [-20, -11, -17.5, -4, 2.1], [-10, -12, -7.6, -4, 2],
      // own lower jungle (the ember camp)
      [-34, 6, -29, 12.5, 2.7], [-29, 12.5, -23, 13.4, 2.8], [-22.5, 13.4, -22.5, 13.4, 4.3], [-22, 13.4, -10, 13, 2.5], [-11, 13.4, -11, 13.4, 3.4],
      [-22, 11, -20, 4, 2.1],
    ]),
    rock: both([[-15.6, -13.2, 1.1], [-26.5, 9.6, 0.9]]),
    brush: both([[-4.6, -4.7, -1.8, -4.9, 1.15], [-14.6, 4.7, -12, 4.9, 1.1], [-5.6, -13.4, -4, -13.8, 1.2], [-27.4, -13.6, -26, -13.8, 1.1], [-16.6, 13.2, -15, 13, 1.15]]),
    camps: both([[-21, -13.8, 1], [-22.8, 13.8, 2], [-10.5, -14, 3], [-11, 13.8, 3]]),
    pits: [[0, -15, 5], [0, 15, 4]],
  },
  {
    key: 'lanterndeep', name: 'Lantern Deep', line: 'A drowned temple town, lit by its lanterns',
    walk: both([
      [-41, 0, -37, 0, 8.6], [-40, 0, 0, 0, 5.4],
      [-35, -6.5, -31, -14, 2.6], [-31, -14, -20, -15, 2.4], [-24, -14.6, -24, -14.6, 4.1], [-20, -15, -12, -11.4, 2.3], [-12.4, -11.6, -12.4, -11.6, 3.5],
      [-12, -11.4, 0, -14, 2.4], [0, -14.4, 0, -14.4, 5.4], [0, -14, 0, 0, 3.1], [-25, -12, -25, -4, 2.1], [-13, -10, -12, -4, 2.2],
      [-35, 6.5, -30, 11.6, 2.6], [-30, 11.6, -20, 11.8, 2.5], [-20, 12.4, -20, 12.4, 4.2], [-20, 13, -11, 15.6, 2.4], [-10.6, 15, -10.6, 15, 3.5], [-10, 15, 0, 14.4, 2.4],
      [-19, 10, -16.5, 4, 2.1],
    ]),
    rock: both([[-17.2, -12.6, 0.9], [-28, 12.4, 0.8]]),
    brush: both([[-6.8, 4.7, -4, 4.9, 1.15], [-18, -4.7, -15.4, -4.9, 1.1], [-6.6, -12.6, -5, -13, 1.2], [-31.2, -12, -31.4, -13.4, 1.1], [-15.6, 14.2, -14, 14.8, 1.1], [-12.6, -6.8, -12.6, -7.6, 1.1]]),
    camps: both([[-24.2, -15, 1], [-20, 13, 2], [-12.6, -12.2, 3], [-10.6, 15.6, 3]]),
    pits: [[0, -15, 5], [0, 15, 4]],
  },
  {
    key: 'rootwild', name: 'Rootwild', line: 'A stone ridge through deep jungle, corner to corner',
    // One lane between two walls of rock, stepped back in the middle for tall grass, camps in pockets right beside it.
    walk: both([
      [-41, 0, -37, 0, 8.6], [-40, 0, 0, 0, 5.5],
      [-9.6, -5, -5.4, -5, 2.3], [-10.6, 5, -6.6, 5, 2.2],
      // the tide's pocket and the way behind the rocks to the great pit
      [-21.5, -11, -21.5, -11, 4.3], [-21.2, -9, -20.4, -4, 2.5], [-21, -11.4, -11, -12.6, 2.2], [-11, -12.6, 0, -12.8, 2.3],
      [0, -12.8, 0, -12.8, 5.2], [0, -12, 0, 0, 3.2],
      // the first pack, close to home
      [-31.4, -11, -31.4, -11, 3.5], [-31.4, -8, -32, -4, 2.3],
      // the ember's pocket, the second pack and the way to the lower pit
      [-24.5, 11, -24.5, 11, 4.3], [-24, 9, -23, 4, 2.5], [-24, 11.6, -13, 12.4, 2.2], [-13, 12.2, -13, 12.2, 3.6], [-13, 12.4, 0, 12.8, 2.2],
    ]),
    rock: [],
    brush: both([[-9.4, -5.8, -5.6, -5.8, 1.35], [-10.4, 5.8, -6.8, 5.8, 1.3], [-17.8, 4.9, -15.4, 4.9, 1.1], [-16.6, -11.9, -14.6, -12.2, 1.2], [-20, 12, -18, 12.1, 1.2], [-29.2, -5.6, -27.4, -5.2, 1.1]]),
    camps: both([[-21.5, -11.8, 1], [-24.5, 11.8, 2], [-31.4, -11.6, 3], [-13, 12.8, 3]]),
    pits: [[0, -13.6, 5], [0, 13.4, 4]],
  },
];

export const BASE_X = 40; // the core
export const HOME_X = 45.6; // where you wake up
export const TOWERS = [[-13.4, 0], [-26.6, 0]]; // outer, inner; the core stands at -BASE_X
export const BRUSH_PAD = 0.25;

function capsule(px, py, s) {
  const dx = s[2] - s[0];
  const dy = s[3] - s[1];
  const l = dx * dx + dy * dy;
  const t = l ? clamp(((px - s[0]) * dx + (py - s[1]) * dy) / l, 0, 1) : 0;
  const x = px - s[0] - dx * t;
  const y = py - s[1] - dy * t;
  return Math.sqrt(x * x + y * y) - s[4];
}
// Where two paths meet, the corner is rounded off instead of pinched.
const smin = (a, b, k) => {
  const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1);
  return b + (a - b) * h - k * h * (1 - h);
};

const built = [];
export function getMap(n) {
  if (built[n]) return built[n];
  const m = { ...MAPS[n], n };
  // How far each grid corner is from the nearest wall (positive inside the walkable ground).
  const free = new Float64Array((GW + 1) * (GH + 1));
  for (let j = 0; j <= GH; j++) {
    for (let i = 0; i <= GW; i++) {
      const x = i * CELL - W / 2;
      const y = j * CELL - H / 2;
      let d = 99;
      for (const s of m.walk) d = smin(d, capsule(x, y, s), 1.6);
      for (const r of m.rock) {
        const dx = x - r[0];
        const dy = y - r[1];
        d = Math.max(d, r[2] - Math.sqrt(dx * dx + dy * dy));
      }
      free[j * (GW + 1) + i] = -d;
    }
  }
  m.free = free;
  const br = new Uint8Array(GW * GH);
  for (let j = 0; j < GH; j++)
    for (let i = 0; i < GW; i++) {
      const x = (i + 0.5) * CELL - W / 2;
      const y = (j + 0.5) * CELL - H / 2;
      for (let b = 0; b < m.brush.length; b++) if (capsule(x, y, m.brush[b]) < BRUSH_PAD) br[j * GW + i] = b + 1;
    }
  m.br = br;
  built[n] = m;
  return m;
}
export const MAP_INFO = MAPS.map((m, n) => ({ n, key: m.key, name: m.name, line: m.line }));

// Room to the nearest wall at a point.
export function room(m, x, y) {
  const gx = clamp((x + W / 2) / CELL, 0, GW - 0.001);
  const gy = clamp((y + H / 2) / CELL, 0, GH - 0.001);
  const i = Math.floor(gx);
  const j = Math.floor(gy);
  const u = gx - i;
  const v = gy - j;
  const o = j * (GW + 1) + i;
  const f = m.free;
  return (f[o] * (1 - u) + f[o + 1] * u) * (1 - v) + (f[o + GW + 1] * (1 - u) + f[o + GW + 2] * u) * v;
}
const G = 0.25;
// Moves a round body out of the wall, sliding along it. Writes u.x, u.y; says whether it touched.
export function unstick(m, u, r) {
  let hit = false;
  for (let n = 0; n < 3; n++) {
    const d = room(m, u.x, u.y);
    if (d >= r) break;
    hit = true;
    const gx = room(m, u.x + G, u.y) - room(m, u.x - G, u.y);
    const gy = room(m, u.x, u.y + G) - room(m, u.x, u.y - G);
    const l = Math.sqrt(gx * gx + gy * gy);
    if (l < 1e-6) {
      u.x *= 0.98;
      u.y *= 0.9;
      continue;
    }
    const k = (r - d) / l;
    u.x += gx * k;
    u.y += gy * k;
  }
  return hit;
}
export function brushAt(m, x, y) {
  const i = Math.floor((x + W / 2) / CELL);
  const j = Math.floor((y + H / 2) / CELL);
  return i < 0 || j < 0 || i >= GW || j >= GH ? 0 : m.br[j * GW + i];
}
// The nearest standable point to (x, y).
export function landing(m, x, y, r) {
  const p = { x: clamp(x, -W / 2 + 1, W / 2 - 1), y: clamp(y, -H / 2 + 1, H / 2 - 1) };
  for (let k = 0; k < 40 && room(m, p.x, p.y) < r; k++) unstick(m, p, r);
  return p;
}

// ---------- Ways round (bots and right-click to move): A* over one-unit squares ----------
const NW = W;
const NH = H;
const navs = [];
function nav(m) {
  if (navs[m.n]) return navs[m.n];
  const c = new Float32Array(NW * NH);
  for (let j = 0; j < NH; j++)
    for (let i = 0; i < NW; i++) {
      const d = room(m, i + 0.5 - W / 2, j + 0.5 - H / 2);
      c[j * NW + i] = d < 0.6 ? 0 : d < 1.2 ? 1.6 : 1;
    }
  return (navs[m.n] = c);
}
export function path(m, x0, y0, x1, y1) {
  const c = nav(m);
  const near = (x, y) => {
    const p = landing(m, x, y, 0.65);
    let bi = Math.floor(p.x + W / 2);
    let bj = Math.floor(p.y + H / 2);
    if (c[bj * NW + bi]) return bj * NW + bi;
    let best = 1e9;
    let at = -1;
    for (let j = bj - 3; j <= bj + 3; j++)
      for (let i = bi - 3; i <= bi + 3; i++) {
        if (i < 0 || j < 0 || i >= NW || j >= NH || !c[j * NW + i]) continue;
        const d = (i - bi) * (i - bi) + (j - bj) * (j - bj);
        if (d < best) {
          best = d;
          at = j * NW + i;
        }
      }
    return at;
  };
  const a = near(x0, y0);
  const b = near(x1, y1);
  if (a < 0 || b < 0) return [[x1, y1]];
  const g = new Float32Array(NW * NH).fill(1e9);
  const from = new Int32Array(NW * NH).fill(-1);
  const bx = b % NW;
  const by = (b / NW) | 0;
  const h = (n) => len((n % NW) - bx, ((n / NW) | 0) - by);
  const heap = [[h(a), a]];
  g[a] = 0;
  const up = (e) => {
    heap.push(e);
    let i = heap.length - 1;
    while (i) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      for (;;) {
        let k = i * 2 + 1;
        if (k >= heap.length) break;
        if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++;
        if (heap[i][0] <= heap[k][0]) break;
        [heap[k], heap[i]] = [heap[i], heap[k]];
        i = k;
      }
    }
    return top;
  };
  while (heap.length) {
    const [, n] = pop();
    if (n === b) break;
    const i = n % NW;
    const j = (n / NW) | 0;
    for (let dj = -1; dj <= 1; dj++)
      for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ii = i + di;
        const jj = j + dj;
        if (ii < 0 || jj < 0 || ii >= NW || jj >= NH) continue;
        const o = jj * NW + ii;
        if (!c[o] || (di && dj && (!c[j * NW + ii] || !c[jj * NW + i]))) continue;
        const q = g[n] + c[o] * (di && dj ? 1.414 : 1);
        if (q < g[o]) {
          g[o] = q;
          from[o] = n;
          up([q + h(o), o]);
        }
      }
  }
  if (from[b] < 0 && a !== b) return [[x1, y1]];
  const pts = [];
  for (let n = b; n >= 0 && n !== a; n = from[n]) pts.push([(n % NW) + 0.5 - W / 2, ((n / NW) | 0) + 0.5 - H / 2]);
  pts.reverse();
  // Pull the string tight: skip corners you can see past.
  const see = (ax, ay, cx, cy) => {
    const l = len(cx - ax, cy - ay);
    for (let s = 0.5; s < l; s += 0.5) if (room(m, ax + ((cx - ax) * s) / l, ay + ((cy - ay) * s) / l) < 0.62) return false;
    return true;
  };
  const out = [];
  let px = x0;
  let py = y0;
  for (let i = 0; i < pts.length; ) {
    let k = i;
    while (k + 1 < pts.length && k - i < 14 && see(px, py, pts[k + 1][0], pts[k + 1][1])) k++;
    out.push(pts[k]);
    [px, py] = pts[k];
    i = k + 1;
  }
  if (out.length) {
    const e = landing(m, x1, y1, 0.6);
    out[out.length - 1] = [e.x, e.y];
  } else out.push([x1, y1]);
  return out;
}
