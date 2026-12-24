"""The great old things of the wild map: two giant trees, a broken stump, a hollow fallen trunk, a knot of roots. Grown as fields, thinned for the
game, their bark, moss and mushrooms laid on one sheet.
python great.py shapes      sculpts them  -> $W/great_<n>.npz (fine and thin)
python great.py skin [size] paints them   -> assets/maps/<key>_great_c (colour, shade in alpha), _great_n (facing, glow in alpha), great.npz for gather.py"""
from wk import *
import json
OUT = os.environ.get('OUTDIR', '/tmp/work/bake'); KEY = os.environ.get('KEY', 'rootwild'); DEST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../assets/maps/') + KEY; WORK = '/tmp/work/w'
NAMES = ('elder', 'twins', 'stump', 'log', 'knot', 'fall'); THIN = dict(elder=1700, twins=1900, stump=1000, log=800, knot=1100, fall=1300)


# ---------------------------------------------------------------- limbs: chains of round pieces
def curve(P, n=22):
    """A smooth line through a few points (x, y, z, radius)."""
    P = np.asarray(P, np.float64); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); out = []; m = len(P) - 1
    for u in np.linspace(0, m, n):
        i = min(int(u), m - 1); t = u - i; a, b, c, d = Q[i:i + 4]; out.append(0.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out, np.float32)


def near(q, C):
    """Distance to a chain's skin, how far along, and which way round, for points q (n, 3)."""
    d = np.full(len(q), 1e9, np.float32); S = np.zeros(len(q), np.float32); A = np.zeros(len(q), np.float32); R = np.zeros(len(q), np.float32); L = 0.0; up = np.array([0.31, 0.95, 0.05])
    for i in range(len(C) - 1):
        a, b = C[i, :3], C[i + 1, :3]; ab = b - a; l = float(np.linalg.norm(ab)) + 1e-6; w = q - a; t = np.clip(w @ ab / (l * l), 0, 1); e = w - t[:, None] * ab; r = C[i, 3] + (C[i + 1, 3] - C[i, 3]) * t; m = np.sqrt((e * e).sum(1)); k = m - r; h = k < d; n = ab / l; u = np.cross(n, up); u /= np.linalg.norm(u) + 1e-6; v = np.cross(n, u)
        d = np.where(h, k, d); S = np.where(h, L + t * l, S); A = np.where(h, np.arctan2(e @ v, e @ u), A); R = np.where(h, r, R); L += l
    return d, S, A, R


def field(chains, extra=None, hold=0.55):
    """All limbs grown into one another."""
    B = [(C[:, :3].min(0) - C[:, 3].max() - hold, C[:, :3].max(0) + C[:, 3].max() + hold) for C, _ in chains]
    def f(P):
        P = np.asarray(P, np.float32); sh = P.shape[:-1]; q = P.reshape(-1, 3); d = np.full(len(q), 1.5, np.float32)
        for (C, k), (lo, hi) in zip(chains, B):
            m = np.nonzero(((q > lo) & (q < hi)).all(1))[0]
            if not len(m): continue
            e = near(q[m], C)[0]; o = d[m]; h = np.maximum(k - np.abs(o - e), 0) / k; d[m] = np.minimum(o, e) - h * h * k * 0.25
        if extra is not None: d = extra(q, d)
        return d.reshape(sh)
    return f


def roots(g, n, a0, reach, r0, h0, hub, skip=None, wob=0.42, fork=0.6, bias=None):
    """Roots that leave the trunk high, fall steeply, then wander off over the ground."""
    L = []
    for i in range(n):
        a = a0 + TAU * i / n + g.normal(0, 0.16); ln = reach * g.uniform(0.72, 1.12) * (bias(a) if bias else 1); r = r0 * g.uniform(0.8, 1.2); h = h0 * g.uniform(0.75, 1.25); ph = g.uniform(0, 6); s = np.linspace(0, 1, 9); th = a + wob * np.sin(s * 3.6 + ph) * s - wob * math.sin(ph) * s * 0.3; rho = hub * 0.62 + ln * s ** 0.92; rr = r * (1 - s) ** 0.72 + 0.055; z = h * np.exp(-s * 5.2) + rr * 0.32 + 0.10 * np.sin(s * 9 + ph) * s * (1 - s) * 2 - 0.16 * s ** 5; P = np.stack([np.cos(th) * rho, np.sin(th) * rho, z, rr], 1); L.append((curve(P, 26), 0.42))
        if g.random() < fork:
            j = int(g.integers(3, 6)); p = P[j]; sd = 1 if g.random() < 0.5 else -1; l2 = ln * (1 - s[j]) * g.uniform(0.7, 1.0); b = th[j] + sd * g.uniform(0.5, 0.9); t = np.linspace(0, 1, 6); Q = np.stack([p[0] + np.cos(b + sd * 0.4 * t) * l2 * t, p[1] + np.sin(b + sd * 0.4 * t) * l2 * t, p[2] * (1 - t) + 0.03 - 0.10 * t ** 3, p[3] * 0.72 * (1 - t) ** 0.8 + 0.045], 1); L.append((curve(Q, 14), 0.2))
    return L


def helix(R, z0, z1, turns, a0, r, off=0.02, n=60, lean=lambda z: (0, 0)):
    s = np.linspace(0, 1, n); z = z0 + (z1 - z0) * s; a = a0 + TAU * turns * s; rad = np.array([R(q) for q in z]) + off; c = np.array([lean(q) for q in z]); return np.stack([c[:, 0] + np.cos(a) * rad, c[:, 1] + np.sin(a) * rad, z, r * (1.0 - 0.45 * s)], 1).astype(np.float32)


def caps(L, seed=1):
    """Shelf mushrooms: half plates that grow out of the bark. L: (x, y, z, outward angle, size)."""
    V, F, K = [], [], []; g = np.random.default_rng(seed)
    for x, y, z, a, s in L:
        n = 13; k = len(V); rows = [(0.0, 0.10, 0), (0.45, 0.16, 0), (0.80, 0.11, 0), (0.97, 0.03, 1), (1.0, -0.02, 2), (0.80, -0.05, 2), (0.0, -0.14, 2)]
        for u, h, kd in rows:
            for j in range(n):
                b = (j / (n - 1) - 0.5) * PI * 1.16; e = u * s * (1 + 0.09 * math.sin(j * 1.9 + s * 9)) * (1.0 - 0.18 * abs(math.sin(b))); X, Y = math.cos(b) * e - 0.12 * s, math.sin(b) * e; V.append((x + math.cos(a) * X - math.sin(a) * Y, y + math.sin(a) * X + math.cos(a) * Y, z + h * s + 0.05 * s * math.sin(j * 1.3) * u)); K.append(kd)
        for i in range(len(rows) - 1):
            for j in range(n - 1): F += [(k + i * n + j, k + (i + 1) * n + j, k + (i + 1) * n + j + 1), (k + i * n + j, k + (i + 1) * n + j + 1, k + i * n + j + 1)]
    return np.array(V, np.float32).reshape(-1, 3), np.array(F, np.int32).reshape(-1, 3), np.array(K, np.float32)


# which way the eye looks from, in Blender's axes: (-1, -1) on the ground. Faces worth seeing look that way.
EYEA = -3 * PI / 4


def elder():
    g = np.random.default_rng(3); R = lambda z: 1.18 - 0.055 * z + 0.95 * math.exp(-max(0, z) * 1.25); ln = lambda z: (0.26 * math.sin(z * 0.42), 0.20 * math.sin(z * 0.33 + 1) - 0.17)
    T = np.array([(*ln(z), z, R(z)) for z in np.linspace(-0.8, 9.4, 26)], np.float32); C = [(T, 0.5)] + roots(g, 8, 0.2, 3.5, 0.50, 2.3, 1.7, fork=0.75, bias=lambda a: 1.18 if math.cos(a - EYEA) > 0.2 else 0.9)
    for a, z, l in ((0.4, 6.6, 3.2), (2.6, 7.4, 3.0), (4.4, 7.0, 3.4)): t = np.linspace(0, 1, 6); C.append((curve(np.stack([ln(z)[0] + np.cos(a) * (0.6 + l * t), ln(z)[1] + np.sin(a) * (0.6 + l * t), z + 1.9 * t ** 0.8, 0.44 * (1 - t) + 0.12], 1), 10), 0.45))
    C += [(helix(lambda z: R(z) * 1.02, 0.6, 8.6, 1.35, 3.4, 0.11, lean=ln), 0.05), (helix(lambda z: R(z) * 1.02, 0.9, 7.0, -0.9, 5.0, 0.085, lean=ln), 0.05)]
    # burls, and a hollow as tall as a hero that looks at the eye
    def ex(q, d):
        for a, z, r in ((EYEA + 0.95, 2.6, 0.55), (EYEA - 1.15, 3.8, 0.48), (EYEA + 0.35, 5.4, 0.42)): c = np.array([math.cos(a) * R(z) * 0.86, math.sin(a) * R(z) * 0.86, z], np.float32); e = np.sqrt(((q - c) ** 2).sum(1)) - r; h = np.maximum(0.45 - np.abs(d - e), 0) / 0.45; d = np.minimum(d, e) - h * h * 0.45 * 0.25
        a = EYEA - 0.22; c = np.array([math.cos(a) * 1.50, math.sin(a) * 1.50, 1.25], np.float32); o = q - c; u = -math.sin(a) * o[:, 0] + math.cos(a) * o[:, 1]; w = math.cos(a) * o[:, 0] + math.sin(a) * o[:, 1]; e = (np.sqrt((u / 0.46) ** 2 + (w / 1.05) ** 2 + ((o[:, 2] - 0.10 * u) / 0.88) ** 2) - 1) * 0.46; h = np.maximum(0.16 - np.abs(d + e), 0) / 0.16; return np.maximum(d, -e) + h * h * 0.16 * 0.25
    S = [(math.cos(a) * R(z) * 0.98 + ln(z)[0], math.sin(a) * R(z) * 0.98 + ln(z)[1], z, a, s) for a, z, s in ((EYEA + 0.62, 2.15, 0.62), (EYEA + 0.78, 2.72, 0.50), (EYEA + 0.55, 3.20, 0.40), (EYEA - 0.75, 3.05, 0.56), (EYEA - 0.62, 3.62, 0.42), (EYEA - 0.92, 4.3, 0.34))]
    return field(C, ex), C, caps(S), (-5.0, -5.0, -0.45), (5.0, 5.0, 9.3), None


def twins():
    g = np.random.default_rng(12); C = []; ph = 0.7
    ax = lambda k, z: (math.cos(ph + k * PI + z * 0.42) * (0.78 + 0.05 * z), math.sin(ph + k * PI + z * 0.42) * (0.78 + 0.05 * z))
    for k, r in ((0, 0.92), (1, 0.76)): C.append((np.array([(*ax(k, z), z, r * (1.06 - 0.05 * z) + 0.55 * math.exp(-max(0, z) * 1.4)) for z in np.linspace(-0.8, 9.2, 28)], np.float32), 0.34))
    C += roots(g, 6, 0.9, 3.4, 0.42, 1.8, 1.7, fork=0.7, bias=lambda a: 1.2 if math.cos(a - EYEA) > 0.1 else 0.85)
    # roots that stand off the ground like legs, high enough to see under
    for a, l, h, r in ((EYEA + 0.55, 3.9, 2.0, 0.30), (EYEA - 0.65, 3.6, 1.7, 0.26), (EYEA - 0.05, 3.2, 1.35, 0.24)):
        t = np.linspace(0, 1, 8); s = 0.8 + l * t; z = 2.4 * (1 - t) ** 2.2 + h * np.sin(np.clip(t * 1.10, 0, 1) * PI) * 0.72 - 0.25 * t ** 6; C.append((curve(np.stack([np.cos(a + 0.18 * np.sin(t * 5)) * s, np.sin(a + 0.18 * np.sin(t * 5)) * s, z, r * (1.15 - 0.62 * t)], 1), 24), 0.25))
    C += [(helix(lambda z: 1.62 - 0.02 * z, 1.0, 8.4, 1.1, 2.0, 0.10), 0.05)]
    S = []
    for k, da, z, s in ((0, 0.5, 2.5, 0.52), (0, 0.35, 3.0, 0.42), (1, -0.4, 2.0, 0.55), (1, -0.55, 2.6, 0.44), (0, 0.6, 3.5, 0.32)): c = ax(k, z); a = EYEA + da; S.append((c[0] + math.cos(a) * 0.80, c[1] + math.sin(a) * 0.80, z, a, s))
    return field(C), C, caps(S, 2), (-5.2, -5.2, -0.45), (5.2, 5.2, 9.2), None


def stump():
    g = np.random.default_rng(21); R = lambda z: 1.32 + 0.70 * math.exp(-max(0, z) * 1.9); C = [(np.array([(0.02 * z, 0.03 * z, z, R(z)) for z in np.linspace(-0.7, 2.9, 12)], np.float32), 0.4)] + roots(g, 8, 0.5, 2.1, 0.38, 1.25, 1.65, fork=0.6)
    def ex(q, d):
        a = np.arctan2(q[:, 1], q[:, 0]); r = np.hypot(q[:, 0], q[:, 1]); n = fbm(np.cos(a) * 2.2 + 9, np.sin(a) * 2.2 + r * 0.25, 1.0, 3, 5) - 0.5
        # broken off long ago: a tall splinter at the back, worn low toward the eye; hollow in the middle
        rim = 1.62 + 0.55 * np.cos(a - EYEA - PI) + 1.5 * n + 0.13 * np.abs(((a * 11 / PI) % 1) - 0.5) * 2; top = q[:, 2] - rim; d = np.where(np.abs(top) < 1.0, np.maximum(d, top), np.where(top > 0, np.maximum(d, top), d))
        w = np.sqrt((r / 0.98) ** 2 + ((q[:, 2] - 1.95) / 1.05) ** 2) - 1; w = w * 0.9 + 0.05 * np.sin(a * 9); h = np.maximum(0.12 - np.abs(d + w), 0) / 0.12; return np.maximum(d, -w) + h * h * 0.12 * 0.25
    S = [(math.cos(a) * R(z) * 0.96, math.sin(a) * R(z) * 0.96, z, a, s) for a, z, s in ((EYEA + 0.75, 0.95, 0.52), (EYEA + 0.95, 1.36, 0.40), (EYEA + 0.55, 1.28, 0.30), (EYEA - 0.65, 1.08, 0.46), (EYEA - 0.85, 0.66, 0.38))]
    return field(C, ex), C, caps(S, 3), (-3.7, -3.7, -0.4), (3.7, 3.7, 2.7), 'cut'


def log():
    g = np.random.default_rng(31); R = lambda x: 0.92 + 0.035 * x + 0.07 * math.sin(x * 1.7); C = [(np.array([(x, 0.16 * math.sin(x * 0.7), 0.60 + 0.05 * x, R(x)) for x in np.linspace(-3.5, 3.5, 20)], np.float32), 0.4)]
    # torn-up roots at the thick end, two broken limbs
    for i in range(7): a = TAU * i / 7 + g.normal(0, .2); t = np.linspace(0, 1, 6); l = g.uniform(0.9, 1.6); C.append((curve(np.stack([3.2 + l * t * 0.62, np.cos(a) * (0.55 + l * t * 0.95), 0.80 + np.sin(a) * (0.55 + l * t * 0.85), 0.30 * (1 - t) ** 0.8 + 0.05], 1), 10), 0.32))
    C += [(curve([(-0.9, 0.2, 1.2, 0.34), (-1.2, 0.35, 1.75, 0.28), (-1.35, 0.4, 2.1, 0.24)], 8), 0.3), (curve([(1.1, -0.7, 0.9, 0.26), (0.9, -1.25, 1.15, 0.20), (0.8, -1.6, 1.25, 0.17)], 8), 0.3)]
    def ex(q, d):
        e = np.hypot(q[:, 1] + 0.10, q[:, 2] - 0.45) - 0.66 - 0.05 * np.sin(np.arctan2(q[:, 2] - 0.45, q[:, 1]) * 7); e = np.maximum(e, q[:, 0] + 0.6); n = fbm(q[:, 1] * 1.3 + 4, q[:, 2] * 1.3, 1.0, 3, 8) - 0.5; d = np.maximum(d, -(q[:, 0] + 3.0 + n * 1.3)); h = np.maximum(0.10 - np.abs(d + e), 0) / 0.10; return np.maximum(d, -e) + h * h * 0.1 * 0.25
    S = [(x, y, z, a, s) for x, y, z, a, s in ((-1.9, -0.80, 0.95, -PI / 2, 0.38), (-1.45, -0.86, 0.72, -PI / 2, 0.46), (-0.2, -0.88, 1.0, -PI / 2, 0.42), (0.25, -0.92, 0.70, -PI / 2, 0.34), (1.9, -0.93, 1.05, -PI / 2, 0.40))]
    return field(C, ex), C, caps(S, 4), (-3.6, -2.5, -0.4), (4.7, 2.5, 2.7), 'cut'


def knot():
    """A tree that gripped a boulder and outgrew it: roots over stone, a short thick trunk that forks."""
    g = np.random.default_rng(43); C = [(curve([(0.1, 0.1, 0.7, 1.05), (0.05, 0.05, 1.5, 0.74), (-0.15, 0.1, 2.3, 0.56), (0.05, 0.25, 3.2, 0.46)], 14), 0.4), (curve([(-0.1, 0.05, 2.0, 0.45), (-0.7, -0.15, 2.7, 0.34), (-1.0, -0.2, 3.4, 0.26)], 10), 0.35), (curve([(0.05, 0.15, 2.4, 0.42), (0.75, 0.5, 3.0, 0.30), (1.1, 0.65, 3.6, 0.22)], 10), 0.35)]
    for i in range(10):
        a = 0.3 + TAU * i / 10 + g.normal(0, 0.14); l = g.uniform(1.8, 3.0); t = np.linspace(0, 1, 9); s = 0.45 + l * t; bump_ = 1.05 * np.sqrt(np.clip(1 - (s / 1.75) ** 2, 0, 1)); r = g.uniform(0.20, 0.34) * (1.1 - 0.85 * t) + 0.03; w = 0.35 * np.sin(t * 6 + i * 2.1) * t; C.append((curve(np.stack([np.cos(a + w) * s, np.sin(a + w) * s, bump_ + 0.35 * (1 - t) ** 3 + r * 0.5 - 0.12 * t ** 4, r], 1), 26), 0.12))
    rk = rock_field(77, (3.0, 2.9, 2.0), sides=7, tilt=0.25, top=0.4, cham=8, strata=0.05, cuts=1, cw=0.4, chip=0.0)
    def ex(q, d): e = rk(q - np.array([0, 0, 0.12], np.float32)); return np.minimum(d, e)
    S = [(math.cos(a) * r, math.sin(a) * r, z, a, s) for a, r, z, s in ((EYEA + 0.3, 0.70, 1.75, 0.34), (EYEA + 0.5, 0.62, 2.1, 0.28), (EYEA - 0.5, 0.74, 1.55, 0.36))]
    return field(C, ex), C, caps(S, 5), (-3.7, -3.7, -0.4), (3.7, 3.7, 3.9), 'rock'


def fall():
    """The step a stream comes down: two ledges between shoulders of stone, an old root over one of them. The water runs toward -y."""
    B = [((3.7, 3.6, 4.5), (0, 1.75, 2.10), 5, 0.2), ((3.0, 1.9, 2.3), (0.25, -0.15, 0.95), 6, 0.12), ((2.7, 3.6, 5.9), (-2.75, 0.75, 2.55), 7, 0.5), ((2.4, 3.3, 5.3), (2.70, 0.95, 2.25), 8, 0.45), ((1.6, 1.4, 1.5), (-2.15, -1.75, 0.45), 9, 0.3), ((1.2, 1.1, 1.0), (2.05, -1.45, 0.30), 10, 0.3), ((0.8, 0.7, 0.55), (0.55, -1.95, 0.05), 11, 0.3), ((0.75, 0.8, 0.8), (0.42, 0.12, 4.28), 12, 0.3), ((1.5, 1.7, 2.4), (-3.7, -1.0, 0.9), 13, 0.4), ((1.4, 1.6, 2.0), (3.6, -0.6, 0.7), 14, 0.4)]
    R = [(rock_field(500 + s, sz, sides=6, tilt=0.16, top=tp, cham=9, strata=0.06, cuts=1, cw=0.35, rough=0.02), np.array(at, np.float32), sz) for sz, at, s, tp in B]
    C = [(curve([(2.9, 1.6, 5.0, 0.30), (2.75, 0.2, 5.05, 0.25), (2.35, -0.75, 4.1, 0.21), (2.45, -0.95, 2.6, 0.18), (2.0, -1.35, 1.3, 0.14), (2.5, -2.0, 0.25, 0.09)], 26), 0.12), (curve([(2.75, 0.2, 5.0, 0.20), (3.15, -0.75, 4.3, 0.15), (3.3, -1.0, 2.7, 0.12), (3.9, -1.5, 1.0, 0.08)], 18), 0.1), (curve([(-3.0, 1.2, 5.55, 0.24), (-2.5, -0.2, 5.5, 0.19), (-1.85, -1.1, 4.5, 0.15), (-2.0, -1.2, 2.8, 0.12), (-2.6, -1.4, 1.7, 0.08)], 22), 0.1)]
    def ex(q, d):
        for f, at, sz in R: m = (np.abs(q - at) < np.array(sz, np.float32) * 0.72 + 0.35).all(1); e = np.full(len(q), 1.5, np.float32); e[m] = f(q[m] - at); d = np.minimum(d, e)
        return d
    S = [(2.55, -0.98, 2.1, -PI / 2, 0.34), (2.4, -0.90, 3.2, -PI / 2, 0.42), (-1.85, -1.25, 3.4, -PI / 2, 0.36)]
    return field(C, ex), C, caps(S, 6), (-4.7, -2.9, -0.4), (4.6, 3.7, 6.0), 'rock'


def sheet():
    """The water that falls over it: every thread of the stream follows the stone, leaps where the stone breaks off, and lands on the next.
    -> points, (across, along), (how white, how near the edge), triangles."""
    f = fall()[0]; X = np.linspace(-1.62, 1.62, 19); Y = np.arange(3.2, -2.6, -0.05); Zs = np.arange(5.2, -0.1, -0.03); H = np.zeros((len(X), len(Y)), np.float32)
    for i, x in enumerate(X):
        P = np.stack(np.broadcast_arrays(np.float32(x), Y[:, None].astype(np.float32), Zs[None].astype(np.float32)), -1); d = f(P); hit = d < 0; H[i] = np.where(hit.any(1), Zs[np.argmax(hit, 1)], -0.1)
    from scipy import ndimage as ndi; W = np.zeros_like(H); A = np.zeros_like(H); H = ndi.gaussian_filter(H, (0.5, 0.6))
    for i in range(len(X)):
        z = H[i, 0] + 0.09; v = 0.0; hitz = 0
        for j in range(len(Y)):
            fl = H[i, j] + 0.07
            if j: v += 11.0 * 0.05; z -= v * 0.05
            if z < fl: A[i, j] = min(1, max(0, v - 1.2) * 0.35); v = min(max(0, (W[i, j - 1] - fl) / 0.05) if j else 0, 0.6); z = fl
            W[i, j] = z = max(z, 0.02)
    W = ndi.gaussian_filter(W, (0.7, 0.8)); n = 34; V, U, K = [], [], []
    for i, x in enumerate(X):
        e = np.nonzero(W[i] < 0.08)[0]; e = e[0] + 1 if len(e) else len(Y); y, z, a = Y[:e], W[i, :e], ndi.gaussian_filter1d(A[i, :e], 1.5); s = np.r_[0, np.cumsum(np.hypot(np.diff(y), np.diff(z)))]; q = np.linspace(0, 1, n) ** 0.95 * s[-1]; yy, zz = np.interp(q, s, y), np.interp(q, s, z); st = np.clip(-np.gradient(zz) / (np.hypot(np.gradient(yy), np.gradient(zz)) + 1e-6), 0, 1)
        for k in range(n): V.append((x + 0.05 * math.sin(k * 0.9 + i), yy[k], zz[k])); U.append(((x + 1.62) / 3.24, q[k])); K.append((max(st[k], np.interp(q[k], s, a)), min(1, (n - 1 - k) / 3)))
    F = [t for i in range(len(X) - 1) for k in range(n - 1) for t in ((i * n + k, i * n + k + 1, (i + 1) * n + k + 1), (i * n + k, (i + 1) * n + k + 1, (i + 1) * n + k))]
    return np.array(V, np.float32), np.array(U, np.float32), np.array(K, np.float32), np.array(F, np.int32)


def bare(V, F):
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    m = len(V); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]]]); _, l = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (m, m)), directed=False); c = np.bincount(l); F = F[c[l[F[:, 0]]] > m * 0.02]; F = F[~(V[F][:, :, 2] < -0.18).all(1)]; u, i = np.unique(F, return_inverse=True); V, F = V[u], i.reshape(-1, 3); w = V - V.mean(0); vol = (np.cross(w[F[:, 0]], w[F[:, 1]]) * w[F[:, 2]]).sum(); return V, (F if vol > 0 else F[:, ::-1])


def vnorm(V, F): fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, k], fn) for k in range(3)]; return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)


def grain(V, C):
    """Every point's place on its limb: how far along, how far round (in units), how thick, how far off the limb's skin."""
    D = np.full(len(V), 1e9, np.float32); S = np.zeros(len(V)); A = np.zeros(len(V)); R = np.zeros(len(V)); W = np.zeros(len(V))
    for i, (c, _) in enumerate(C): d, s, a, r = near(V, c); h = d < D; D = np.where(h, d, D); S = np.where(h, s, S); A = np.where(h, a, A); R = np.where(h, r, R); W = np.where(h, i, W)
    return S, A, R, D, W


def sculpt(name):
    f, C, cp, lo, hi, kind = globals()[name](); res = 0.040 if name in ('elder', 'twins') else 0.030; V, F = bare(*march(f, lo, hi, res)); N = vnorm(V, F); s, a, r, off, wh = grain(V, C)
    # bark: deep plaited furrows that run with the limb
    u = np.stack([np.cos(a), np.sin(a)], 1) * (r * 1.9)[:, None]; n1 = vnoise(u[:, 0] * 3.1 + wh * 7 + s * 0.35, u[:, 1] * 3.1 + s * 0.42, 5) - .5; n2 = vnoise(u[:, 0] * 6.3 + s * 0.8 + wh * 3, u[:, 1] * 6.3 - s * 0.7, 9) - .5; rid = 1 - np.abs(n1) * 4.2; rid2 = 1 - np.abs(n2) * 4.2; amp = np.clip(r * 0.16, 0.012, 0.115); on = np.clip(1 - np.abs(off) / 0.25, 0, 1) if kind else 1.0
    V2 = V + N * ((rid * 0.62 + rid2 * 0.38 - 0.35) * amp * on)[:, None]; cv, cf, ck = cp; k = np.zeros(len(V)); cut = np.clip(np.abs(off) / 0.16 - 0.4, 0, 1) if kind else np.zeros(len(V)); say(name, len(V), len(F))
    # the thin one follows the big shape only
    v, t = bare(*march(f, lo, hi, 0.085)); o = mesh('d', v, t, smooth=False); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = THIN[name] / len(t); g = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); g.calc_loop_triangles(); p = np.empty(len(g.vertices) * 3, np.float32); g.vertices.foreach_get('co', p); q = np.empty(len(g.loop_triangles) * 3, np.int32); g.loop_triangles.foreach_get('vertices', q); p, q = p.reshape(-1, 3), q.reshape(-1, 3); bpy.data.objects.remove(o)
    # thin mushrooms: every third step round, top, rim and underside
    n = 13; K = len(cv) // (7 * n); TV, TF = [], []
    for i in range(K):
        w = cv[i * 7 * n:(i + 1) * 7 * n].reshape(7, n, 3); b = len(TV) * 7
        G = np.stack([w[0], w[2], w[4], w[6]])[:, ::2]; TV.append(G.reshape(-1, 3)); m = G.shape[1]; b = sum(len(x) for x in TV[:-1])
        for y in range(3):
            for x in range(m - 1): TF += [(b + y * m + x, b + (y + 1) * m + x, b + (y + 1) * m + x + 1), (b + y * m + x, b + (y + 1) * m + x + 1, b + y * m + x + 1)]
    tv = np.concatenate([p] + TV); tf = np.concatenate([q, np.array(TF, np.int32).reshape(-1, 3) + len(p)]); say('thin', len(tf))
    if name == 'fall': v2, u2, k2, f2 = sheet(); np.savez(WORK + '/great_sheet.npz', V=v2, U=u2, K=k2, F=f2); say('water', len(f2))
    np.savez('%s/great_%s.npz' % (WORK, name), V=V2.astype(np.float32), F=F, s=s, a=a, r=r, wh=wh, cut=cut, cv=cv, cf=cf, ck=ck, v=tv.astype(np.float32), f=tf, kind=np.array([dict(cut=1, rock=2).get(kind, 0)]))


def fine():
    """The full shapes for shade and for whatever grows on them: S[(5, i)] = (V, F)."""
    out = {}
    for i, n in enumerate(NAMES):
        p = '%s/great_%s.npz' % (WORK, n)
        if os.path.exists(p): Z = np.load(p); out[(5, i)] = (Z['V'], Z['F'])
    return out


def charts(V, F, cone=74):
    """Cuts a skin into few patches, each grown while it still faces much one way. -> patch of every face, {edge: is it a cut}."""
    import heapq; n = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); ar = np.linalg.norm(n, axis=1) + 1e-12; n = n / ar[:, None]; E = {}
    for i, t in enumerate(F.tolist()):
        for u, v in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): E.setdefault((min(u, v), max(u, v)), []).append(i)
    nb = [[] for _ in F]; [(nb[f[0]].append(f[1]), nb[f[1]].append(f[0])) for f in E.values() if len(f) == 2]; lab = np.full(len(F), -1); k = 0; lim = math.cos(math.radians(cone))
    for s in np.argsort(-ar):
        if lab[s] >= 0 or ar[s] < 1e-9: continue
        m = n[s] * ar[s]; h = [(0.0, int(s))]
        while h:
            _, i = heapq.heappop(h)
            if lab[i] >= 0: continue
            q = m / np.linalg.norm(m)
            if n[i] @ q < lim: continue
            lab[i] = k; m = m + n[i] * ar[i]; [heapq.heappush(h, (float(1 - n[j] @ q), j)) for j in nb[i] if lab[j] < 0]
        k += 1
    # crumbs join the patch they share most edge with
    for _ in range(3):
        cnt = np.bincount(np.maximum(lab, 0), minlength=k)
        for i in np.nonzero(cnt[lab] < 12)[0]:
            c = [lab[j] for j in nb[i] if lab[j] != lab[i] and n[i] @ n[j] > 0.1]
            if c: lab[i] = max(set(c), key=c.count)
    lab = np.where(lab < 0, k, lab); _, lab = np.unique(lab, return_inverse=True); return lab, {e: len(f) != 2 or lab[f[0]] != lab[f[1]] for e, f in E.items()}


def skin(kind):
    t = NT('great' + kind); p = t.pos(); sep = t.n('ShaderNodeSeparateXYZ'); t.put(sep.inputs[0], t.at('gr')); al, ar, wh = sep.outputs[0], sep.outputs[1], sep.outputs[2]; oz = t.n('ShaderNodeSeparateXYZ'); t.put(oz.inputs[0], p); z = oz.outputs[2]; nz = t.nz(); cut, cp, gl, rk = (t.at(n, out='Fac') for n in ('cut', 'cap', 'glow', 'rk')); pt = t.at('cv', out='Fac')
    # wood that runs with the limb: long fibres, plates, pale worn ridges, black furrows
    co = t.n('ShaderNodeCombineXYZ'); t.put(co.inputs[0], t.mul(ar, 7.0)); t.put(co.inputs[1], t.mul(al, 0.9)); t.put(co.inputs[2], wh); fib = t.noise(1.0, 5, 0.65, vec=co.outputs[0]); co2 = t.n('ShaderNodeCombineXYZ'); t.put(co2.inputs[0], t.mul(ar, 2.6)); t.put(co2.inputs[1], t.mul(al, 0.55)); t.put(co2.inputs[2], wh); pl = t.noise(1.0, 4, 0.6, vec=co2.outputs[0], dist=0.6); n = t.noise(0.55, 3); f = t.noise(9, 4, 0.6)
    c = t.mix(t.ramp(n, 0.32, 0.68), srgb('#5e4a37'), srgb('#7b6a55')); c = t.mix(t.ramp(pl, 0.40, 0.62, 0, 0.70), c, srgb('#94826a')); c = t.mix(t.ramp(fib, 0.50, 0.34, 0, 0.72), c, srgb('#33271c')); c = t.mix(t.ramp(fib, 0.58, 0.74, 0, 0.5), c, srgb('#a99679'))
    c = t.mix(t.ramp(t.add(pt, t.mul(t.sub(fib, 0.5), 0.5)), 0.25, 1.1, 0, 0.75), c, srgb('#b7a585')); c = t.mix(t.ramp(pt, -0.12, -0.85, 0, 0.85), c, srgb('#1d1812'))
    # lichen: pale green coins; damp and dark near the ground
    lv = t.vor(3.4, vec=t.warp(p, 0.3)); c = t.mix(t.mul(t.ramp(lv, 0.32, 0.16), t.ramp(t.noise(0.9, 3), 0.52, 0.62, 0, 0.62)), c, srgb('#a3ad84')); c = t.mix(t.ramp(t.add(z, t.mul(t.sub(n, 0.5), 1.4)), 1.0, 0.0, 0, 0.55), c, srgb('#2c2a1a'))
    # broken wood: rings and splinters, silvered by weather
    rr = t.n('ShaderNodeVectorMath', operation='LENGTH'); fl = t.n('ShaderNodeVectorMath', operation='MULTIPLY'); t.put(fl.inputs[0], t.at('lp')); fl.inputs[1].default_value = (1, 1, 0); t.t.links.new(fl.outputs[0], rr.inputs[0]); wv = t.math('SINE', t.add(t.mul(rr.outputs['Value'], 52.0), t.mul(n, 14.0))); w = t.mix(t.ramp(wv, -0.6, 0.8), srgb('#6d5538'), srgb('#c0a274')); w = t.mix(t.ramp(f, 0.45, 0.70, 0, 0.45), w, srgb('#8b8371')); w = t.mix(t.ramp(pt, -0.05, -0.8, 0, 0.8), w, srgb('#20180f')); c = t.mix(cut, c, w)
    # the boulder inside the knot
    st = t.mix(t.ramp(t.noise(1.1, 4), 0.35, 0.65), srgb('#59676a'), srgb('#8b8c80')); st = t.mix(t.ramp(pt, 0.2, 1.1, 0, 0.8), st, srgb('#b9b7a2')); st = t.mix(t.ramp(pt, -0.15, -0.9, 0, 0.75), st, srgb('#27332f')); c = t.mix(rk, c, st)
    # moss lies on what looks up, thick as a blanket, and creeps up the shaded side
    lum = t.noise(3.0, 4, 0.65); g = t.n('ShaderNodeNewGeometry'); s2 = t.n('ShaderNodeSeparateXYZ'); t.t.links.new(g.outputs['Normal'], s2.inputs[0]); side = t.add(t.mul(s2.outputs[0], 0.16), t.mul(s2.outputs[1], -0.12)); lowr = t.ramp(z, 4.2, 0.2, 0, 0.34)
    mo = t.mul(t.ramp(t.add(t.add(nz, side), t.add(lowr, t.mul(t.sub(lum, 0.5), 1.25))), 0.42, 0.66), t.ramp(t.add(t.noise(0.55, 3), t.mul(t.sub(lum, 0.5), 0.45)), 0.34, 0.45)); lk = t.noise(15, 3, 0.6); gr = t.mix(t.ramp(t.noise(1.0, 3), 0.35, 0.65), srgb('#3a5626'), srgb('#71873a')); gr = t.mix(t.ramp(lk, 0.40, 0.68), t.mix(1.0, gr, np.array([.48, .54, .50]), 'MULTIPLY'), t.mix(1.0, gr, np.array([1.40, 1.32, 1.05]), 'MULTIPLY')); mo = t.mul(mo, t.sub(1.0, cp)); c = t.mix(mo, c, gr)
    # mushrooms: honey plates banded with cream, their edge and gills lit from inside
    cr = t.n('ShaderNodeSeparateXYZ'); bd = t.math('SINE', t.add(t.mul(t.at('capr', out='Fac'), 21.0), t.mul(n, 5.0))); cc = t.mix(t.ramp(bd, -1.0, 1.0), srgb('#8f5a2e'), srgb('#b98349')); cc = t.mix(t.ramp(t.at('capr', out='Fac'), 0.80, 1.0), cc, srgb('#e8d6a0')); cc = t.mix(gl, cc, srgb('#f4f3b4')); c = t.mix(cp, c, cc)
    h = t.add(t.add(t.mul(fib, 1.1), t.mul(pl, 0.5)), t.mul(mo, t.add(0.9, t.mul(lk, 1.2)))); p2 = t.skin(c, 0.9, t.bump(h, 0.075), spec=0.0)
    e = t.n('ShaderNodeEmission'); s = {'c': c, 'g': gl}.get(kind)
    if s is not None: t.put(e.inputs[0], s); [t.t.links.remove(l) for l in list(t.out.inputs[0].links)]; t.t.links.new(e.outputs[0], t.out.inputs[0])
    return t.m


def paint(size):
    from PIL import Image; from scipy import ndimage as ndi
    sc = reset(1, denoise=False); hi, lo = [], []; W = 14.0
    for i, n in enumerate(NAMES):
        Z = np.load('%s/great_%s.npz' % (WORK, n)); at = np.array([(i % 3) * W, (i // 3) * W, 0], np.float32); V, F = Z['V'], Z['F']; r = Z['r']; kd = int(Z['kind'][0]); cut = Z['cut']; at_ = {'gr': np.stack([Z['s'], Z['a'] * np.maximum(r, 0.15), Z['wh'] * 1.37], 1), 'lp': V, 'cut': cut if kd == 1 else cut * 0, 'rk': cut if kd == 2 else cut * 0, 'cap': cut * 0, 'glow': cut * 0, 'capr': cut * 0, 'cv': bent(V, F)}; hi.append(mesh('h%d' % i, V + at, F, None, at_))
        cv, cf, ck = Z['cv'], Z['cf'], Z['ck']; m = np.zeros(len(cv)); u = np.tile(np.repeat([0.0, .45, .80, .97, 1.0, .8, 0], 13), len(cv) // 91); hi.append(mesh('c%d' % i, cv + at, cf, None, {'gr': np.zeros((len(cv), 3)), 'lp': cv, 'cut': m, 'rk': m, 'cap': m + 1, 'glow': np.clip(ck, 0, 1) * np.where(ck == 1, 0.55, 1.0), 'capr': u, 'cv': m})); lo.append((Z['v'] + at, Z['f'])); say('in', n)
    n0 = np.cumsum([0] + [len(v) for v, f in lo]); o = mesh('low', np.concatenate([v for v, f in lo]), np.concatenate([f + a for (v, f), a in zip(lo, n0)])); me = o.data; me.uv_layers.new(name='bake'); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.delete_loose(); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.object.mode_set(mode='OBJECT'); ne = len(me.edges); ev = np.empty(ne * 2, np.int32); me.edges.foreach_get('vertices', ev); ev = np.sort(ev.reshape(-1, 2), 1); co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); fv = np.empty(len(me.polygons) * 3, np.int32); me.polygons.foreach_get('vertices', fv); lab, adj = charts(co.reshape(-1, 3), fv.reshape(-1, 3)); key = {(u, v): s for (u, v), s in adj.items()}; seam = np.array([key.get((u, v), True) for u, v in ev.tolist()]); me.edges.foreach_set('use_seam', seam); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.unwrap(method='ANGLE_BASED', margin=0.001); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT'); print('charts', lab.max() + 1)
    # what stands high above the picture needs few dots
    uv = np.empty(len(me.loops) * 2, np.float32); L = me.uv_layers['bake'].data; L.foreach_get('uv', uv); uv = uv.reshape(-1, 2); lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lv); co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    key = np.round(np.concatenate([uv * 8192, co[lv] * 100], 1)).astype(np.int64); _, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.ravel(); a, b = inv[0::3], inv[1::3]; c = inv[2::3]; m = inv.max() + 1; _, lab = connected_components(coo_matrix((np.ones(len(a) * 2), (np.r_[a, b], np.r_[b, c])), (m, m)), directed=False); lab = lab[inv]; k = lab.max() + 1; cnt = np.bincount(lab, minlength=k); hz = np.bincount(lab, co[lv][:, 2], k) / cnt; mid = np.stack([np.bincount(lab, uv[:, i], k) / cnt for i in (0, 1)], 1); sc_ = np.interp(hz, [0, 3.2, 5.0, 8.0], [1.0, 1.0, 0.62, 0.36]); uv = mid[lab] + (uv - mid[lab]) * sc_[lab][:, None]; L.foreach_set('uv', uv.ravel().astype(np.float32)); print('islands', k)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(margin=0.0022, rotate=True); bpy.ops.object.mode_set(mode='OBJECT'); say('thin', len(me.polygons))
    img = {}; mt = NT('target'); tx = mt.n('ShaderNodeTexImage'); mt.skin(np.array([.5, .5, .5])); me.materials.clear(); me.materials.append(mt.m); mt.t.nodes.active = tx
    b = sc.render.bake; b.use_selected_to_active = True; b.cage_extrusion = 0.22; b.max_ray_distance = 0.55; b.margin = 8; b.margin_type = 'EXTEND'; b.normal_space = 'OBJECT'; c = sc.cycles
    for key in ('c', 'g', 'n', 'a'):
        M = skin(key)
        for h in hi: h.data.materials.clear(); h.data.materials.append(M)
        im = bpy.data.images.new(key, size, size, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; tx.image = im; c.samples = {'c': 2, 'g': 1, 'n': 3, 'a': 10}[key]; bpy.ops.object.select_all(action='DESELECT'); [h.select_set(True) for h in hi]; o.select_set(True); bpy.context.view_layer.objects.active = o
        if key == 'a': sc.world = bpy.data.worlds.new('w'); sc.world.light_settings.distance = 2.2; g = mesh('fl', np.array([(-20, -20, 0), (60, -20, 0), (60, 40, 0), (-20, 40, 0)], np.float32), np.array([[0, 1, 2, 3]]))
        bpy.ops.object.bake(type={'c': 'EMIT', 'g': 'EMIT', 'n': 'NORMAL', 'a': 'AO'}[key]); a = np.empty(size * size * 4, np.float32); im.pixels.foreach_get(a); img[key] = a.reshape(size, size, 4)[::-1, :, :3].copy(); say('baked', key)
    ao = ndi.gaussian_filter(ndi.median_filter(img['a'][..., 0], 3), 0.8); miss = img['c'].sum(2) < 1e-4; ix = ndi.distance_transform_edt(miss, return_distances=False, return_indices=True); img = {k: v[ix[0], ix[1]] for k, v in img.items()}; ao = ao[ix[0], ix[1]]; col = to_srgb(img['c']); N = img['n'] * 2 - 1; N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-6; G = np.stack([N[..., 0], N[..., 2], -N[..., 1]], -1) * 0.5 + 0.5; gl = ndi.gaussian_filter(img['g'][..., 0], 0.7)
    def out(a, n, z, q, alpha): im = Image.fromarray(np.clip(a * 255 + .5, 0, 255).astype(np.uint8)).resize((z, z), Image.LANCZOS); im.putalpha(Image.fromarray(np.clip(alpha * 255 + .5, 0, 255).astype(np.uint8)).resize((z, z), Image.LANCZOS)); im.save(DEST + n, 'WEBP', quality=q, method=4, exact=True); return os.path.getsize(DEST + n)
    for sfx, z in (('', size), ('_m', size // 2)): print(sfx, out(col, '_great_c%s.webp' % sfx, z, 86, ao), out(G, '_great_n%s.webp' % sfx, z, 88, gl))
    me.calc_loop_triangles(); nt = len(me.loop_triangles); tl = np.empty(nt * 3, np.int32); me.loop_triangles.foreach_get('loops', tl); lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lv); co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers['bake'].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); P = co[lv[tl]]; U = uv[tl]; at = np.round(P[:, :2].reshape(-1, 3, 2).mean(1) / W).astype(int); own = np.repeat(at[:, 0] + at[:, 1] * 3, 3); D = {}
    for i in range(len(NAMES)): m = own == i; p = P[m] - np.array([(i % 3) * W, (i // 3) * W, 0], np.float32); u = U[m]; key = np.round(np.concatenate([p * 2048, u * 16384], 1)).astype(np.int64); _, ix, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); D['p%d' % i] = p[ix]; D['u%d' % i] = np.stack([u[ix][:, 0], 1 - u[ix][:, 1]], 1); D['f%d' % i] = inv.reshape(-1, 3).astype(np.uint32); print(NAMES[i], 'verts', len(ix), 'tris', len(inv) // 3)
    np.savez(OUT + '/great.npz', **D); Image.fromarray(np.concatenate([np.clip(col * 255, 0, 255).astype(np.uint8), np.clip(G * 255, 0, 255).astype(np.uint8)], 1)).resize((1600, 800), Image.LANCZOS).save('/tmp/work/w/great.jpg', quality=88); say('done')


def show(names, spp=24):
    """A look from the game's own slant."""
    sc = reset(spp); M = skin('n')
    for i, n in enumerate(names):
        Z = np.load('%s/great_%s.npz' % (WORK, n)); x = i * 6.2; at = np.array([x, -x, 0], np.float32); V, F = Z['V'], Z['F']; kd = int(Z['kind'][0]); cut = Z['cut']; mesh('h', V + at, F, M, {'gr': np.stack([Z['s'], Z['a'] * np.maximum(Z['r'], 0.15), Z['wh'] * 1.37], 1), 'lp': V, 'cut': cut if kd == 1 else cut * 0, 'rk': cut if kd == 2 else cut * 0, 'cap': cut * 0, 'glow': cut * 0, 'capr': cut * 0, 'cv': bent(V, F)}); cv, cf, ck = Z['cv'], Z['cf'], Z['ck']; m = np.zeros(len(cv)); u = np.tile(np.repeat([0.0, .45, .80, .97, 1.0, .8, 0], 13), len(cv) // 91); mesh('c', cv + at, cf, M, {'gr': np.zeros((len(cv), 3)), 'lp': cv, 'cut': m, 'rk': m, 'cap': m + 1, 'glow': np.clip(ck, 0, 1) * np.where(ck == 1, 0.55, 1.0), 'capr': u, 'cv': m})
    if 'fall' in names: Z = np.load(WORK + '/great_sheet.npz'); x = names.index('fall') * 6.2; t = NT('wt'); mesh('wt', Z['V'] + np.array([x, -x, 0], np.float32), Z['F'], t.skin(srgb('#d8eef0'), 0.3))
    t = NT('g'); mesh('fl', np.array([(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], np.float32), np.array([[0, 1, 2, 3]]), t.skin(srgb('#4a5a2c'), 0.95)); sky(k=0.9); sun(3.2); c = (len(names) - 1) * 3.1; k = 1.0; print(game_eye(c + 1.2, c * 1.0 - 1.2, 1400, 700)); shoot('/tmp/work/w/%s.png' % os.environ.get('OUT', 'gshow')); say('shot')


if __name__ == '__main__':
    w = sys.argv[1]
    if w == 'shapes':
        reset(1); [sculpt(n) for n in (sys.argv[2].split(',') if len(sys.argv) > 2 else NAMES)]
    if w == 'show': show(sys.argv[2].split(','))
    if w == 'skin': paint(int(sys.argv[2]) if len(sys.argv) > 2 else 2048)
