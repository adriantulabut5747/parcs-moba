"""Where the rocks of the wild map lie, and the land under them. Pure sums: no Blender here."""
import math, numpy as np
from lay import Fields, free_at, fbm, sstep, CAMF, MAP, RIVER, seg
from scipy import ndimage as ndi

BX = (-66.0, 66.0, -34.0, 34.0); RES = 4
_x = BX[0] + (np.arange(int((BX[1] - BX[0]) * RES)) + 0.5) / RES; _z = BX[2] + (np.arange(int((BX[3] - BX[2]) * RES)) + 0.5) / RES
XX, ZZ = np.meshgrid(_x, _z); FREE = free_at(XX, ZZ)
# outside of everything: walls that touch the edge of the picture
_lab, _n = ndi.label(FREE < 0); _e = set(np.unique(np.concatenate([_lab[0], _lab[-1], _lab[:, 0], _lab[:, -1]]))) - {0}
OUT = np.isin(_lab, list(_e)); 


def samp(A, x, z, order=1):
    o = ndi.map_coordinates(A.astype(np.float32), [(np.atleast_1d(z) - BX[2]) * RES - 0.5, (np.atleast_1d(x) - BX[0]) * RES - 0.5], order=order, mode='nearest'); return o if np.ndim(x) else float(o[0])


# how far one can look past a point, away from the eye, before the next walkable ground: tall things need room behind them
def _behind():
    L = np.full(FREE.shape, 40.0, np.float32)
    for k in range(120, -1, -1):
        d = k * 0.25; f = samp(FREE, (XX + CAMF[0] * d).ravel(), (ZZ + CAMF[1] * d).ravel()).reshape(XX.shape); L = np.where(f > 0.25, d, L)
    return L
BEHIND = _behind()
NEARSIDE = ndi.gaussian_filter((OUT & (ZZ > -3) & (XX + ZZ < 50.5)).astype(np.float32), 1.3 * RES)  # the side by the eye, where the ground falls away
NEARSIDE = np.clip(NEARSIDE * 1.6 - 0.3, 0, 1) * OUT; FARSIDE = OUT * (1 - NEARSIDE)   # and the wall at the back of the picture

def hmax(x, z): return np.clip(samp(BEHIND, x, z) / 0.92 + 0.30, 0.42, 9.0)


# the great old things, one by one (great.py sculpts them): shape (0 elder, 1 twins, 2 stump, 3 log, 4 knot, 5 the step of a fall), x, z, turn, size, height of its foot
GREAT = [(0, -20.4, -18.3, 0.5, 1.0, 0.0), (1, -8.8, -18.2, 0.2, 0.95, 0.0), (0, 10.2, -18.7, -1.1, 1.05, 0.0), (1, 21.8, -18.0, -0.5, 1.0, 0.0), (0, -41.6, -12.2, 2.4, 1.0, 0.0), (1, 32.6, -11.6, 1.0, 0.95, 0.0), (0, 45.2, -11.2, -2.3, 0.95, 0.0),
         (2, -15.8, -7.75, 0.3, 0.74, 0.0), (4, -7.0, -8.75, 1.2, 0.70, 0.0), (4, 9.2, -8.4, 2.6, 0.66, 0.0), (2, 17.2, -7.7, 2.2, 0.72, 0.0), (4, -27.3, -8.6, -0.6, 0.78, 0.0),
         (3, -16.6, 7.75, 0.12, 0.78, 0.0), (4, -8.2, 8.9, 0.4, 0.66, 0.0), (2, 14.6, 8.0, 1.0, 0.72, 0.0), (3, 8.1, 8.95, 2.95, 0.62, 0.0),
         (5, 1.55, -20.3, 0.42, 1.0, 0.0), (5, 4.55, -8.0, 1.25, 0.46, 0.0), (5, 4.45, 8.35, 1.15, 0.36, 0.0), (5, -1.85, 20.2, 0.30, 0.86, -3.72)]
ROOM = (2.5, 2.7, 1.7, 0, 1.6, 0)   # how far round each no other stone stands, at size 1


def room(x, z, pad=0.0):
    """For any points: how deep inside the room of a great thing (over 0: inside), and the height its foot asks of the ground there."""
    x, z = np.asarray(x, np.float64), np.asarray(z, np.float64); D = np.full(np.broadcast(x, z).shape, -99.0); Y = np.zeros(D.shape); W = np.zeros(D.shape)
    for s, a, b, yaw, k, y in GREAT:
        dx, dz = (x - a) / k, (z - b) / k; c, n = math.cos(yaw), math.sin(yaw); u, v = c * dx + n * dz, -n * dx + c * dz   # its own axes: u across, v toward where a fall runs
        if s == 3: d = 1.35 - np.hypot(u - np.clip(u, -3.3, 3.9), v)
        elif s == 5: d = np.minimum(4.3 - np.abs(u), np.minimum(v + 3.7, 2.3 - v))
        else: d = ROOM[s] - np.hypot(u, v)
        w = sstep(-1.5, 0.1, d); t = np.full(D.shape, y); 
        if s == 5: t = np.where(np.abs(u) < 1.9, y + k * (3.9 * sstep(-2.2, -3.2, v)), y + k * 1.2 * sstep(1.0, -2.5, v)); t = np.where(y < -1, np.where(v < -1.2, -0.10, t), t)
        Y = np.where(w > W, t, Y); W = np.maximum(W, w); D = np.maximum(D, d * k + pad)
    return D, Y, W


def land(x, z):
    """Height of the ground outside the walkable part (inside it: zero)."""
    x, z = np.asarray(x, np.float64), np.asarray(z, np.float64); sh = x.shape; x, z = np.atleast_1d(x).ravel(), np.atleast_1d(z).ravel(); f = free_at(x, z); n = fbm(x, z, 0.35, 4, 5) - 0.5; far = samp(FARSIDE, x, z); near = samp(NEARSIDE, x, z); d = np.maximum(0, -f)
    isl = 1.15 * sstep(0.3, 2.6, d) * np.minimum(1, hmax(x, z) / 3.0) + n * 0.5 * sstep(0.5, 2, d)
    up = 0.8 * sstep(0.2, 2.0, d) + np.maximum(0, d - 1.6) * 0.42 + n * 1.6 * sstep(1, 5, d); up = np.minimum(up, 6 + n * 3)
    dn = 0.25 * sstep(0.2, 1.2, d) * (0.6 + n) - 3.1 * sstep(1.9 + n * 1.4, 4.4 + n * 2, d) - 1.6 * sstep(5, 14, d)
    h = isl * (1 - np.maximum(far, near)) + up * far + dn * near; h = np.where(d > 0, h + 0.06 * sstep(0.02, 0.25, d) * sstep(1.8, 1.0, d), 0); _, y0, w = room(x, z); h = np.where(d > 0, h * (1 - w) + y0 * w, h); return h.reshape(sh) if sh else float(h[0])


def pick(cond, r, seed, score=None):
    """Points spread at least r apart over the cells where cond holds; the best scored come first."""
    g = np.random.default_rng(seed); j, i = np.nonzero(cond); o = g.permutation(len(i)) if score is None else np.argsort(-(score[j, i] + g.uniform(0, 0.3, len(i)))); taken = {}; out = []
    X = _x[i] + g.uniform(-0.12, 0.12, len(i)); Z = _z[j] + g.uniform(-0.12, 0.12, len(i)); R = r if callable(r) else (lambda x, z: r)
    for k in o:
        x, z = X[k], Z[k]; rr = R(x, z); c = 1.0; q = (int(x // c), int(z // c)); m = int(math.ceil(rr / c)); ok = True
        for a in range(-m, m + 1):
            for b in range(-m, m + 1):
                for (u, v) in taken.get((q[0] + a, q[1] + b), ()):
                    if (u - x) ** 2 + (v - z) ** 2 < rr * rr: ok = False; break
                if not ok: break
            if not ok: break
        if ok: taken.setdefault(q, []).append((x, z)); out.append((x, z))
    return np.array(out).reshape(-1, 2)


def grad(x, z, e=0.3): return np.stack([free_at(x + e, z) - free_at(x - e, z), free_at(x, z + e) - free_at(x, z - e)], -1) / (2 * e)


NV = (4, 3, 1, 5, 10)  # how many looks of each kind the game carries
# kinds: 0 slab, 1 block, 2 flat, 3 crag, 4 small. A rock: kind, shape, x, z, y, yaw, sx, sy, sz (half-ish extents scale)
def rocks(seed=7, box=(-58, 58, -27, 27)):
    g = np.random.default_rng(seed); L = []; inb = (XX > box[0]) & (XX < box[1]) & (ZZ > box[2]) & (ZZ < box[3])
    def put(P, fn):
        for x, z in P:
            f = float(free_at(x, z)); gr = grad(np.array(x), np.array(z)); a = math.atan2(gr[1], gr[0]); q = fn(x, z, f, a)
            if q: L.append(q)
    # the face: rocks standing shoulder to shoulder along the wall
    def face(x, z, f, a):
        R = min(-f + 0.12, 1.55); H = hmax(x, z); far = samp(FARSIDE, x, z) > 0.5; h = min(H, (4.4 if far else 3.1)) * g.uniform(0.62, 1.0); h = max(0.5, h); w = R * g.uniform(1.15, 1.6)
        if g.random() < 0.13 and h < 3: return None
        k = 3 if h > 2.3 and g.random() < 0.55 else (0 if h > 1.3 else (1 if h > 0.8 else 2)); return dict(k=k, s=int(g.integers(10)), x=x, z=z, y=-0.18, yaw=a + g.normal(0, 0.35), sx=R * 2.0, sy=w * 2, sz=h * 1.12 + 0.2, lean=g.normal(0.0, 0.10), f=f)
    put(pick(inb & (FREE < -0.75) & (FREE > -1.5), 1.75, seed + 1, -np.abs(FREE + 1.1)), face)
    def back(x, z, f, a):
        far = samp(FARSIDE, x, z) > 0.5; near = samp(NEARSIDE, x, z) > 0.5
        if near: return None
        H = hmax(x, z); h = min(H, (6.0 if far else 3.6)) * g.uniform(0.6, 1.0); R = min(-f, 2.1) * g.uniform(0.8, 1)
        if g.random() < (0.35 if far else 0.42) or h < 0.7: return None
        k = 3 if h > 2.6 and g.random() < 0.6 else (0 if h > 1.5 else 1); return dict(k=k, s=int(g.integers(10)), x=x, z=z, y=-0.2, yaw=g.uniform(0, 6.28), sx=R * 1.9, sy=R * g.uniform(1.6, 2.4), sz=h * 1.1 + 0.3, lean=g.normal(0, 0.08), f=f)
    put(pick(inb & (FREE < -2.2) & (FREE > -9), 2.7, seed + 2), back)
    # the cliff under the near side: big pieces going down
    def drop(x, z, f, a):
        y = float(land(x, z)); R = g.uniform(1.1, 1.9); h = g.uniform(2.2, 4.2); return dict(k=(0, 3, 1)[int(g.integers(3))], s=int(g.integers(10)), x=x, z=z, y=y - h * 0.62, yaw=a + g.normal(0, .5), sx=R * 1.8, sy=R * g.uniform(1.8, 2.6), sz=h, lean=g.normal(0.06, 0.08), f=f)
    put(pick(inb & (NEARSIDE > 0.5) & (FREE < -2.3) & (FREE > -6.5), 2.1, seed + 3), drop)
    # stones fallen at the foot
    def foot(x, z, f, a):
        n = float(fbm(np.array(x), np.array(z), 0.5, 3, 19))
        if n < 0.44: return None
        s = g.uniform(0.28, 0.75) * (1 if f < 0.1 else 0.7); return dict(k=4, s=int(g.integers(10)), x=x, z=z, y=-0.08 * s, yaw=g.uniform(0, 6.28), sx=s * g.uniform(0.9, 1.4), sy=s * g.uniform(0.8, 1.2), sz=s * g.uniform(0.6, 0.95), lean=0, f=f)
    put(pick(inb & (FREE < 0.22) & (FREE > -0.55), 0.95, seed + 4), foot)
    for q in L: q['s'] %= NV[q['k']]
    for q in L:   # one stone turned so its split doesn't gape at the eye
        if abs(q['x'] + 25.82) < .05 and abs(q['z'] + 6.82) < .05: q['yaw'] += math.pi
    D = room(np.array([q['x'] for q in L]), np.array([q['z'] for q in L]))[0]; L = [q for q, d in zip(L, D) if d < (-0.28 * min(q['sx'], q['sy']) if q['k'] != 4 else 0.75)]
    return L + [dict(k=5, s=s, x=x, z=z, y=y, yaw=a, sx=k, sy=k, sz=k, lean=0.0, f=float(free_at(x, z))) for s, x, z, a, k, y in GREAT]


# plants that stand on their own and move in the wind. kind: crown, palm, bush, teal, fern, taro. s: size; k: how much light reaches them
VAR = dict(crown=6, palm=3, bush=4, teal=4, fern=4, taro=4, vine=3, bloom=4, caps=3, lily=2)
SIZE = dict(crown=(1.55, 1.9), palm=(1.7, 1.5), bush=(0.95, 0.95), teal=(0.95, 0.95), fern=(0.95, 0.85), taro=(0.85, 0.95), vine=(0.8, 0.3), bloom=(0.5, 0.6), caps=(0.4, 0.4), lily=(0.8, 0.1))   # reach out, reach up at s = 1


WET = Fields(RES, BX).water   # over 0 where the stream runs


def tops(L, S):
    """Height of the highest thing at every cell, and how steep it is there."""
    H = land(XX, ZZ).astype(np.float32); w, h = XX.shape[1], XX.shape[0]
    for q in L:
        V = S[(q['k'], q['s'])][0]; V = V[::7] if q['k'] < 5 else V[(V[:, 2] * q['sz'] + q['y'] < 5.2)][::3]; c, s = math.cos(-q['yaw']), math.sin(-q['yaw']); x, y, z = V[:, 0] * q['sx'], V[:, 1] * q['sy'], V[:, 2]; x = x - q['lean'] * z * q['sz']; X, Y, Z = c * x - s * y + q['x'], s * x + c * y - q['z'], z * q['sz'] + q['y']; i, j = np.floor((X - BX[0]) * RES).astype(int), np.floor((-Y - BX[2]) * RES).astype(int); k = (i >= 0) & (j >= 0) & (i < w) & (j < h); np.maximum.at(H, (j[k], i[k]), Z[k])
    m = ndi.minimum_filter(H, 3); return H, ndi.maximum_filter(H, 3) - m


def plants(L, S, seed=21, box=(-63, 63, -33, 33)):
    TOP, STEEP = tops(L, S); top = lambda x, z: samp(TOP, x, z, 0); flat = STEEP < 1.5
    g = np.random.default_rng(seed); P, T = [], []; inb = (XX > box[0]) & (XX < box[1]) & (ZZ > box[2]) & (ZZ < box[3])
    def add(kind, x, z, y, s, k=1.0): P.append(dict(kind=kind, v=int(g.integers(VAR[kind])), x=x, z=z, y=y, s=s, k=k, hue=g.normal(0, 1)))
    def tree(x, z, y, h, r, s, n, roots, k=1.0, palm=False):
        lx, lz = g.normal(0, 0.12, 2) * h; top = (x + lx, z + lz, y + h); T.append(dict(x=x, z=z, y=y, h=h, r=r, top=top, roots=roots, seed=int(g.integers(1e6)), palm=palm))
        if palm: add('palm', top[0], top[1], top[2] - 0.15, s, k); return
        a0 = g.uniform(0, 6.28)
        for i in range(n):
            a = a0 + 6.28 * i / max(1, n - 1); q = 0 if i == 0 else s * g.uniform(0.75, 1.1); add('crown', top[0] + math.cos(a) * q, top[1] + math.sin(a) * q, top[2] - (0.15 if i == 0 else g.uniform(0.35, 0.85) * s), s * (1.0 if i == 0 else g.uniform(0.62, 0.9)), k)
    def drift(x, z, lo=0.455):   # leaves gather in groups of a kind, a big one with small ones round it, and leave stone bare between
        n = float(fbm(np.array(x), np.array(z), 0.36, 2, 91)); q = float(fbm(np.array(x), np.array(z), 0.20, 2, 92)) + g.normal(0, 0.035)
        return (None, 0) if n < lo else ('bush' if q < 0.44 else 'teal' if q < 0.475 else 'fern' if q < 0.55 else 'taro', 0.72 + min(1.0, (n - lo) / 0.16) * 0.62)
    # the back wall: great old trees with roots over the rock, then roof after roof of leaves
    for x, z in pick(inb & (FARSIDE > 0.6) & (FREE < -2.4) & (FREE > -5.0), 4.6, seed + 1): y = float(land(x, z)); tree(x, z, y - 0.2, g.uniform(4.2, 6.4), g.uniform(0.34, 0.58), g.uniform(1.0, 1.35), int(g.integers(4, 7)), int(g.integers(4, 7)))
    for x, z in pick(inb & (FARSIDE > 0.6) & (FREE < -5.2) & (FREE > -17), lambda x, z: 2.7, seed + 2): d = -float(free_at(x, z)); y = float(land(x, z)); add('crown' if g.random() < 0.86 else 'palm', x, z, y + g.uniform(1.6, 3.6) + 0.1 * d, g.uniform(1.0, 1.6), 0.95)
    for x, z in pick(inb & (FARSIDE > 0.6) & (FREE < -0.7) & (FREE > -5.5) & (STEEP < 2.2), 1.25, seed + 3):
        y = float(top(x, z)); q = g.random()
        if g.random() < 0.2: continue
        add('bush' if q < .3 else 'teal' if q < .5 else 'fern' if q < .82 else 'taro', x, z, y - 0.15, g.uniform(0.75, 1.5))
    # the islands: small trees where there's room to stand tall, bushes and ferns elsewhere
    isl = inb & (FARSIDE < 0.3) & (NEARSIDE < 0.3)
    for x, z in pick(isl & (FREE < -1.3) & (BEHIND > 2.6), 3.1, seed + 4, BEHIND):
        h = float(hmax(x, z)); y = float(land(x, z)); t = float(top(x, z)); H = max(t + 0.9, min(4.0, h * 0.85)); tree(x, z, y - 0.15, H - y, g.uniform(0.17, 0.25), min(1.15, 0.30 * h) * g.uniform(0.8, 1.0), int(g.integers(4, 6)), 3, palm=g.random() < 0.25)
    for x, z in pick(isl & (FREE < -0.55) & flat, 0.98, seed + 5):
        h = float(hmax(x, z)); t = float(top(x, z)); q = g.random(); s = min(1.25, max(0.42, h * 0.5)) * g.uniform(0.6, 1.0)
        kd, m = drift(x, z)
        if kd is None or t > h + 0.7: continue
        s = min(1.3, s * m); add(kd, x, z, t - 0.10 * s, s)
    # low growth along every wall's foot, in drifts
    for x, z in pick(inb & (FREE < -0.12) & (FREE > -0.8), 0.82, seed + 6):
        n = float(fbm(np.array(x), np.array(z), 0.42, 3, 33)); h = float(hmax(x, z))
        if n < 0.45 or g.random() < 0.22: continue
        q = float(fbm(np.array(x), np.array(z), 0.3, 2, 47)); add('fern' if q < 0.44 else 'taro' if q < 0.52 else 'teal' if q < 0.60 else 'bush', x, z, -0.03, min(0.95, 0.34 + h * 0.24) * g.uniform(0.6, 1.0))
    # the back wall has no gaps: leaves fill every hollow between the stones
    for x, z in pick(inb & (FARSIDE > 0.6) & (FREE < -1.7) & (FREE > -6.5) & (TOP < 2.6), 1.7, seed + 14): add('crown' if g.random() < 0.6 else 'bush', x, z, float(top(x, z)) + g.uniform(0.0, 0.7), g.uniform(0.8, 1.25), 0.9)
    # creepers let down where a stone breaks off toward the eye
    ex, ez = -CAMF * 0.55; fall = TOP - samp(TOP, (XX + ex).ravel(), (ZZ + ez).ravel(), 0).reshape(XX.shape)
    for x, z in pick(inb & (fall > 1.15) & (FREE < -0.3) & (FREE > -4.5) & (TOP > 1.2) & (samp(TOP, (XX - ex * .6).ravel(), (ZZ - ez * .6).ravel(), 0).reshape(XX.shape) > TOP - 0.35), 1.9, seed + 11, fall):
        if g.random() < 0.40: continue
        y = float(top(x, z)); add('vine', x - CAMF[0] * 0.10, z - CAMF[1] * 0.10, y - 0.02, float(np.clip(min(y, float(samp(fall, x, z, 0)) + 0.4) / 2.0, 0.5, 1.25)) * g.uniform(0.75, 1.0))
    # flowers and mushrooms in drifts at the foot of the walls, a few on the green
    for x, z in pick(inb & (FREE < 0.35) & (FREE > -0.5), 0.72, seed + 12):
        n = float(fbm(np.array(x), np.array(z), 0.30, 2, 57)); w = float(samp(WET, x, z))
        if n < 0.53 or w > -0.5 or g.random() < 0.25: continue
        q = float(fbm(np.array(x), np.array(z), 0.16, 2, 58)); P.append(dict(kind='bloom', v=int((0, 2) [int(g.integers(2))] if q < 0.52 else 1 if q < 0.60 else 3), x=x, z=z, y=-0.02, s=g.uniform(0.62, 1.05), k=1.0, hue=g.normal(0, 0.4)))
    for x, z in pick(inb & (FREE < 0.12) & (FREE > -0.45), 2.6, seed + 13):
        if g.random() < 0.45 or float(samp(WET, x, z)) > -0.4: continue
        P.append(dict(kind='caps', v=int(g.integers(3)), x=x, z=z, y=-0.03, s=g.uniform(0.8, 1.35), k=1.0, hue=g.normal(0, 0.4)))
    for x, z in pick(inb & (WET > 0.35) & (FREE < 2.2) & (np.abs(ZZ) > 8.5) & (FREE > 0.2), 1.9, seed + 15): P.append(dict(kind='lily', v=int(g.integers(2)), x=x, z=z, y=0.02, s=g.uniform(0.7, 1.05), k=1.0, hue=g.normal(0, 0.3)))
    # the side by the eye: low things on the lip, more hanging down the cliff, the roof of the forest far below
    for x, z in pick(inb & (NEARSIDE > 0.6) & (FREE < -0.9) & (FREE > -3.2), 1.1, seed + 7):
        h = float(hmax(x, z)); kd, m = drift(x, z, 0.44)
        if kd: add(kd, x, z, float(top(x, z)) - 0.05, min(1.25, min(1.1, 0.3 + h * 0.3) * g.uniform(0.75, 1.0) * m))
    for x, z in pick(inb & (NEARSIDE > 0.6) & (FREE < -3.2) & (FREE > -7), 1.7, seed + 8): q = g.random(); add('fern' if q < .3 else 'bush' if q < .6 else 'teal', x, z, float(top(x, z)) - 0.1, g.uniform(0.9, 1.5), 0.8)
    for x, z in pick(inb & (NEARSIDE > 0.5) & (FREE < -3.9), lambda x, z: 1.75 + 0.05 * min(12, -float(free_at(x, z))), seed + 9):
        q = g.uniform(1.0, 1.65); palm = g.random() < 0.13; y = float(land(x, z)) + g.uniform(0.7, 2.0); top_ = float(hmax(x, z)) * 0.8 - 1.65 * q; add('palm' if palm else 'crown', x, z, min(y, top_), q, 0.8)
    # room for the great old things: nothing grows through a trunk or stands in a fall; ferns gather in the forks of the roots, leaves far up at the ends of the limbs
    D = room(np.array([q['x'] for q in P]), np.array([q['z'] for q in P]))[0]; P = [q for q, d in zip(P, D) if d < (-0.7 if q['kind'] in ('crown', 'palm') else 0.0)]; D = room(np.array([q['x'] for q in T]), np.array([q['z'] for q in T]))[0]; T = [q for q, d in zip(T, D) if d < -0.9]
    for s, x, z, yaw, k, y in GREAT:
        if s in (0, 1):
            for a in g.uniform(0, 6.28, 1) + np.arange(4) * 1.57: r = g.uniform(2.0, 3.4) * k; add('crown', x + math.cos(a) * r, z + math.sin(a) * r, y + g.uniform(7.4, 9.0), g.uniform(1.25, 1.6), 1.0)
        n = (9, 9, 6, 5, 7, 0)[s]
        for a in g.uniform(0, 6.28, 1) + np.arange(n) * 6.28 / max(1, n):
            r = {0: 2.35, 1: 2.4, 2: 1.75, 3: 1.5, 4: 1.9}[s] * k * g.uniform(0.95, 1.35); u, v = x + math.cos(a) * r, z + math.sin(a) * r; f = float(free_at(u, v)); h = float(hmax(u, v))
            if f > 0.12 or float(samp(WET, u, v)) > 0.1: continue
            q = g.random(); add('fern' if q < .62 else 'taro' if q < .8 else 'caps', u, v, float(top(u, v)) * 0.75 - 0.05, min(1.15, 0.35 + h * 0.2) * g.uniform(0.7, 1.05) if q < .8 else g.uniform(0.9, 1.4))
        if s == 5 and y > -1:
            for sg in (-1, 1):
                for m in range(3 if k > 0.8 else 2): c, n_ = math.cos(yaw), math.sin(yaw); uu, vv = sg * g.uniform(2.2, 3.9) * k, g.uniform(0.2, 2.1) * k; u, v = x + c * uu - n_ * vv, z + n_ * uu + c * vv; add(('fern', 'taro', 'fern')[m], u, v, float(top(u, v)) - 0.08, g.uniform(0.6, 0.95) * (0.45 + 0.55 * k))
    return P, T


def creep(L, S, seed=77):
    """Old roots that climb down off the stones and run along the foot of the wall: [(points in the game's axes, radii)]."""
    TOP, _ = tops(L, S); g = np.random.default_rng(seed); out = []; f = lambda p: float(free_at(np.array(p[0]), np.array(p[1])))
    for x, z in pick((FREE < -0.7) & (FREE > -1.6) & (TOP > 0.7) & (TOP < 3.4) & (np.abs(XX) < 50) & (np.abs(ZZ) < 20), 4.6, seed):
        if g.random() < 0.35 or room(x, z)[0] > -1.2: continue
        p = np.array([x, z]); sd = 1 if g.random() < 0.5 else -1; r0 = g.uniform(0.15, 0.30); P = [p.copy()]; ln = g.uniform(3.2, 6.0); st = 0.16; ph = g.uniform(0, 6)
        for k in range(int(ln / st)):
            v = f(p); gr = grad(np.array(p[0]), np.array(p[1])); gr = gr / (np.linalg.norm(gr) + 1e-6); tn = np.array([-gr[1], gr[0]]) * sd; w = float(sstep(-0.55, 0.05, v)); d = gr * (1 - w) * 0.9 + tn * (0.35 + w) - gr * max(0, v - 0.12) * 2.2 + tn[::-1] * np.array([1, -1]) * math.sin(k * 0.33 + ph) * 0.22; p = p + d / (np.linalg.norm(d) + 1e-6) * st; P.append(p.copy())
        P = np.array(P); t = np.linspace(0, 1, len(P)); R = r0 * (1 - 0.72 * t ** 1.3); fr = free_at(P[:, 0], P[:, 1]); y = np.where(fr < -0.05, np.maximum(samp(TOP, P[:, 0], P[:, 1]), 0), 0); y = np.maximum(ndi.maximum_filter1d(y, 3), 0); y = ndi.gaussian_filter1d(y, 1.6) + R * 0.35 + 0.05 * np.sin(t * 17 + ph) * (y < 0.2); y[-3:] -= np.array([0.02, 0.07, 0.14]); y[:5] -= np.array([0.62, 0.40, 0.22, 0.10, 0.03]); i = np.unique(np.round(np.linspace(0, len(P) - 1, 13)).astype(int)); out.append((np.stack([P[:, 0], y, P[:, 1]], 1)[i], R[i]))
    return out


if __name__ == '__main__':
    from PIL import Image, ImageDraw
    L = rocks(); print(len(L), {k: sum(q['k'] == k for q in L) for k in range(5)}); im = np.stack([np.where(FREE > 0, 200, 60), np.where(FREE > 0, 190, 80 + 100 * FARSIDE), np.where(FREE > 0, 150, 60 + 100 * NEARSIDE)], -1).astype(np.uint8); im = Image.fromarray(im).resize((XX.shape[1] * 3, XX.shape[0] * 3)); d = ImageDraw.Draw(im); K = RES * 3
    for q in L:
        c, s = math.cos(q['yaw']), math.sin(q['yaw']); P = [(q['x'] + c * a * q['sx'] / 2 - s * b * q['sy'] / 2, q['z'] + s * a * q['sx'] / 2 + c * b * q['sy'] / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; d.polygon([((u - BX[0]) * K, (v - BX[2]) * K) for u, v in P], outline=(255, 60 + int(q['sz'] * 30), 0)); 
    im.save('/tmp/work/w/place.png'); print(im.size)
    S = {}; P, T = plants([], S); from collections import Counter; print(len(P), Counter(p['kind'] for p in P), len(T))
