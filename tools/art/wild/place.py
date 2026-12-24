"""Where the rocks of the wild map lie, and the land under them. Pure sums: no Blender here."""
import math, numpy as np
from lay import free_at, fbm, sstep, CAMF, MAP, RIVER, seg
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


def land(x, z):
    """Height of the ground outside the walkable part (inside it: zero)."""
    x, z = np.asarray(x, np.float64), np.asarray(z, np.float64); sh = x.shape; x, z = np.atleast_1d(x).ravel(), np.atleast_1d(z).ravel(); f = free_at(x, z); n = fbm(x, z, 0.35, 4, 5) - 0.5; far = samp(FARSIDE, x, z); near = samp(NEARSIDE, x, z); d = np.maximum(0, -f)
    isl = 1.15 * sstep(0.3, 2.6, d) * np.minimum(1, hmax(x, z) / 3.0) + n * 0.5 * sstep(0.5, 2, d)
    up = 0.8 * sstep(0.2, 2.0, d) + np.maximum(0, d - 1.6) * 0.42 + n * 1.6 * sstep(1, 5, d); up = np.minimum(up, 6 + n * 3)
    dn = 0.25 * sstep(0.2, 1.2, d) * (0.6 + n) - 9.5 * sstep(2.0 + n * 1.6, 5.0 + n * 2, d) - 1.2 * sstep(5, 14, d)
    h = isl * (1 - np.maximum(far, near)) + up * far + dn * near; h = np.where(d > 0, h + 0.06 * sstep(0.02, 0.25, d) * sstep(1.8, 1.0, d), 0); return h.reshape(sh) if sh else float(h[0])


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
    return L


# plants that stand on their own and move in the wind. kind: crown, palm, bush, teal, fern, taro. s: size; k: how much light reaches them
VAR = dict(crown=6, palm=3, bush=4, teal=4, fern=4, taro=4)
SIZE = dict(crown=(1.55, 1.9), palm=(1.7, 1.5), bush=(0.95, 0.95), teal=(0.95, 0.95), fern=(0.95, 0.85), taro=(0.85, 0.95))   # reach out, reach up at s = 1


def tops(L, S):
    """Height of the highest thing at every cell, and how steep it is there."""
    H = land(XX, ZZ).astype(np.float32); w, h = XX.shape[1], XX.shape[0]
    for q in L:
        V = S[(q['k'], q['s'])][0][::7]; c, s = math.cos(-q['yaw']), math.sin(-q['yaw']); x, y, z = V[:, 0] * q['sx'], V[:, 1] * q['sy'], V[:, 2]; x = x - q['lean'] * z * q['sz']; X, Y, Z = c * x - s * y + q['x'], s * x + c * y - q['z'], z * q['sz'] + q['y']; i, j = np.floor((X - BX[0]) * RES).astype(int), np.floor((-Y - BX[2]) * RES).astype(int); k = (i >= 0) & (j >= 0) & (i < w) & (j < h); np.maximum.at(H, (j[k], i[k]), Z[k])
    m = ndi.minimum_filter(H, 3); return H, ndi.maximum_filter(H, 3) - m


def plants(L, S, seed=21, box=(-58, 58, -31, 31)):
    TOP, STEEP = tops(L, S); top = lambda x, z: samp(TOP, x, z, 0); flat = STEEP < 1.5
    g = np.random.default_rng(seed); P, T = [], []; inb = (XX > box[0]) & (XX < box[1]) & (ZZ > box[2]) & (ZZ < box[3])
    def add(kind, x, z, y, s, k=1.0): P.append(dict(kind=kind, v=int(g.integers(VAR[kind])), x=x, z=z, y=y, s=s, k=k, hue=g.normal(0, 1)))
    def tree(x, z, y, h, r, s, n, roots, k=1.0, palm=False):
        lx, lz = g.normal(0, 0.12, 2) * h; top = (x + lx, z + lz, y + h); T.append(dict(x=x, z=z, y=y, h=h, r=r, top=top, roots=roots, seed=int(g.integers(1e6)), palm=palm))
        if palm: add('palm', top[0], top[1], top[2] - 0.15, s, k); return
        a0 = g.uniform(0, 6.28)
        for i in range(n):
            a = a0 + 6.28 * i / max(1, n - 1); q = 0 if i == 0 else s * g.uniform(0.75, 1.1); add('crown', top[0] + math.cos(a) * q, top[1] + math.sin(a) * q, top[2] - (0.15 if i == 0 else g.uniform(0.35, 0.85) * s), s * (1.0 if i == 0 else g.uniform(0.62, 0.9)), k)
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
        if g.random() < 0.18 or t > h + 0.7: continue
        add('bush' if q < .26 else 'teal' if q < .5 else 'fern' if q < .82 else 'taro', x, z, t - 0.12 * s, s)
    # low growth along every wall's foot, in drifts
    for x, z in pick(inb & (FREE < -0.12) & (FREE > -0.8), 0.82, seed + 6):
        n = float(fbm(np.array(x), np.array(z), 0.42, 3, 33)); h = float(hmax(x, z))
        if n < 0.45 or g.random() < 0.22: continue
        q = float(fbm(np.array(x), np.array(z), 0.3, 2, 47)); add('fern' if q < 0.44 else 'taro' if q < 0.52 else 'teal' if q < 0.60 else 'bush', x, z, -0.03, min(0.95, 0.34 + h * 0.24) * g.uniform(0.6, 1.0))
    # the side by the eye: low things on the lip, more hanging down the cliff, the roof of the forest far below
    for x, z in pick(inb & (NEARSIDE > 0.6) & (FREE < -0.9) & (FREE > -3.2), 1.3, seed + 7): h = float(hmax(x, z)); q = g.random(); add('fern' if q < .35 else 'bush' if q < .6 else 'teal' if q < .85 else 'taro', x, z, float(top(x, z)) - 0.05, min(1.1, 0.3 + h * 0.3) * g.uniform(0.65, 1.0))
    for x, z in pick(inb & (NEARSIDE > 0.6) & (FREE < -3.2) & (FREE > -7), 1.7, seed + 8): q = g.random(); add('fern' if q < .3 else 'bush' if q < .6 else 'teal', x, z, float(top(x, z)) - 0.1, g.uniform(0.9, 1.5), 0.8)
    for x, z in pick(inb & (NEARSIDE > 0.5) & (FREE < -5.5), 2.5, seed + 9): d = -float(free_at(x, z)); add('crown' if g.random() < 0.85 else 'palm', x, z, float(land(x, z)) + g.uniform(1.2, 3.0) - 0.05 * d, g.uniform(1.1, 1.7), 0.6)
    return P, T


if __name__ == '__main__':
    from PIL import Image, ImageDraw
    L = rocks(); print(len(L), {k: sum(q['k'] == k for q in L) for k in range(5)}); im = np.stack([np.where(FREE > 0, 200, 60), np.where(FREE > 0, 190, 80 + 100 * FARSIDE), np.where(FREE > 0, 150, 60 + 100 * NEARSIDE)], -1).astype(np.uint8); im = Image.fromarray(im).resize((XX.shape[1] * 3, XX.shape[0] * 3)); d = ImageDraw.Draw(im); K = RES * 3
    for q in L:
        c, s = math.cos(q['yaw']), math.sin(q['yaw']); P = [(q['x'] + c * a * q['sx'] / 2 - s * b * q['sy'] / 2, q['z'] + s * a * q['sx'] / 2 + c * b * q['sy'] / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; d.polygon([((u - BX[0]) * K, (v - BX[2]) * K) for u, v in P], outline=(255, 60 + int(q['sz'] * 30), 0)); 
    im.save('/tmp/work/w/place.png'); print(im.size)
    S = {}; P, T = plants([], S); from collections import Counter; print(len(P), Counter(p['kind'] for p in P), len(T))
