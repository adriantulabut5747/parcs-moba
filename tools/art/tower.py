"""The towers and the cores. python tower.py crownfall|lanterndeep|rootwild tower|core"""
import os, sys, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mapkit import *
import kit

land, what = sys.argv[1:3]
reset()
RT = lambda a, ax='Z': Matrix.Rotation(a, 4, ax)
TR = lambda *v: Matrix.Translation(v)
bones = [('root', None, (0, 0, 0)), ('body', 'root', (0, 0, 0.2))]
sig = plain('signal', '#e8f4ff', rgh=0.08, emi=1.0)
dim = plain('signald', '#c8d4e0', rgh=0.12, emi=0.35)
tb = cloth('team', '#e9e4da', None, folds=0.5, wear=0.2)
tm = metal('teamm', '#e2e6ea', rgh=0.35)


def crystal(c, r, h, bone, n=6, seed=1, mat=None, team=1):
    rn = random.Random(seed)
    k = [rn.uniform(0.85, 1.12) for _ in range(n)]
    V = [Vector((0, 0, -h * 0.5))]
    for z, s in ((-0.22, 0.86), (0.12, 1.0), (0.30, 0.62)):
        for i in range(n):
            a = TAU * (i + (0.5 if z == 0.12 else 0)) / n
            V.append(Vector((math.cos(a) * r * s * k[i], math.sin(a) * r * s * k[i], h * z)))
    V.append(Vector((0, 0, h * 0.5)))
    F = [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]
    for j in range(2):
        for i in range(n):
            a, b = 1 + j * n + i, 1 + j * n + (i + 1) % n
            c0, d = a + n, b + n
            F += [(a, b, c0), (b, d, c0)] if j == 0 else [(a, d, c0), (a, b, d)]
    F += [(1 + 2 * n + i, 1 + 2 * n + (i + 1) % n, 1 + 3 * n) for i in range(n)]
    return part(V, F, mat or sig, bone=bone, team=team, flat=True, M=Matrix.Translation(c), bevel=0.012)


def around(n, fn, turn=0.0):
    for i in range(n):
        k = len(PARTS)
        fn(i)
        M = RT(turn + TAU * i / n)
        for o in PARTS[k:]:
            o.data.transform(M)


def octa(r, z0, z1, mat, bone='body', r1=None, bevel=0.03, n=8):
    r1 = r1 or r
    return lathe([(0, z0), (r * 1.082, z0), (r1 * 1.082, z1), (0, z1)], mat, n=n, bone=bone, M=RT(PI / n), angle=20)


def shield(z, y, k, bone='body'):
    """A coat of arms: two crossed blades under a little crown."""
    plate([(-0.24 * k, 0.28 * k), (0.24 * k, 0.28 * k), (0.24 * k, -0.04 * k), (0.0, -0.34 * k), (-0.24 * k, -0.04 * k)], 0.05, tm, bone=bone, bevel=0.012, M=TR(0, y, z) @ RT(PI / 2, 'X'), team=1)


if land == 'crownfall':
    m = stone('marble', '#ece3d3', '#b3a893', rgh=0.36, scale=0.7, crack=0.5, wear=0.5, wearcol='#fff8e8'); w = stone('worn', '#cfc0a5', '#8f826c', rgh=0.62, scale=1.0, crack=0.8, wear=0.6)
    g = gold('gold', '#e2a93c'); gd = gold('goldd', '#a8701e')
    if what == 'tower':
        bones += [('top', 'body', (0, 0, 3.75)), ('ring', 'body', (0, 0, 3.35))]
        octa(1.42, 0, 0.16, w); octa(1.24, 0.16, 0.34, m); octa(1.0, 0.34, 1.02, m, r1=0.90); octa(1.06, 1.02, 1.16, m)
        lathe([(1.0, 1.155), (1.02, 1.18), (1.0, 1.205), (0.90, 1.205)], g, n=32, bone='body')
        def butt(i):
            box((0.98, 0, 0.62), (0.42, 0.34, 0.92), m, bone='body', bevel=0.03, taper=0.86); box((0.99, 0, 1.12), (0.50, 0.42, 0.10), m, bone='body', bevel=0.02)
            lathe([(0.0, 1.17), (0.12, 1.17), (0.14, 1.22), (0.05, 1.28), (0.12, 1.38), (0.10, 1.48), (0.0, 1.62)], g, n=12, bone='body', c=(1.0, 0, 0))
        around(4, butt, PI / 4)
        for a in range(4):
            k = len(PARTS); shield(0.70, -0.985, 1.0); box((0, -0.955, 0.68), (0.62, 0.05, 0.60), gd, bone='body', bevel=0.02)
            for o in PARTS[k:]: o.data.transform(RT(a * PI / 2))
        # the shaft: fluted, narrowing
        n = 16
        lathe([(0.72, 1.18), (0.74, 1.24), (0.64, 1.32), (0.56, 1.42), (0.50, 1.9), (0.47, 2.35), (0.48, 2.42)], m, n=n * 2, bone='body', fn=lambda a, t: (1.0 if int(round(a / TAU * n * 2)) % 2 else 0.91, 0))
        lathe([(0.60, 1.32), (0.63, 1.35), (0.60, 1.38), (0.5, 1.38)], g, n=32, bone='body'); lathe([(0.45, 2.36), (0.54, 2.40), (0.54, 2.46), (0.45, 2.48)], g, n=32, bone='body')
        # banners in the side's colour down four faces
        def bn(i):
            def f(u, v):
                x = (u - 0.5) * 0.34
                return Vector((x, -(0.60 - 0.05 * v + 0.02 * math.sin(u * 9 + v * 4)), 2.34 - v * 0.92 - (0.14 * (1 - abs(u - 0.5) * 2) if v > 0.95 else 0)))
            sheet(f, 6, 7, tb, bone='body', su=0.35, sv=1.0, solid=0.014, team=1)
        around(4, bn)
        # the crown on top, open, eight points, holding the light
        lathe([(0.42, 2.46), (0.50, 2.50), (0.80, 2.66), (0.98, 2.80), (1.0, 2.90), (0.86, 2.92), (0.5, 2.86), (0.0, 2.84)], m, n=32, bone='body')
        lathe([(0.97, 2.80), (1.05, 2.84), (1.05, 2.92), (0.97, 2.95), (0.90, 2.92)], g, n=40, bone='body')
        def pt(i):
            big = i % 2 == 0
            h = 1.0 if big else 0.55
            V = []
            for k in range(7):
                q = k / 6
                ww = (0.24 if big else 0.17) * (1 - q) ** 0.75 * (1 + 0.4 * math.sin(q * PI))
                r = 0.96 + 0.20 * math.sin(q * PI * 0.6) - (0.22 * q * q if big else 0)
                V += [Vector((r, -ww, 2.88 + h * q)), Vector((r + 0.045, 0, 2.88 + h * q)), Vector((r, ww, 2.88 + h * q))]
            part(V, [(j * 3 + s, j * 3 + s + 1, j * 3 + s + 4, j * 3 + s + 3) for j in range(6) for s in range(2)], g, bone='body', solid=0.06, angle=50)
            if big: ball((1.07, 0, 3.06), (0.05, 0.075, 0.10), sig, n=10, m=8, bone='body', team=1)
        around(8, pt)
        lathe([(0.0, 2.84), (0.34, 2.84), (0.36, 2.90), (0.20, 2.98), (0.16, 3.05), (0.0, 3.05)], gd, n=20, bone='body')
        band((0, 0, 3.35), (0.62, 0.62), 0.045, 0.035, g, bone='ring', n=36, tilt=None)
        for i in range(4): ball((math.cos(i * PI / 2) * 0.62, math.sin(i * PI / 2) * 0.62, 3.35), 0.055, sig, n=8, m=6, bone='ring', team=1)
        crystal((0, 0, 3.75), 0.36, 1.25, 'top')
        tr, lo = 11000, 4200
    else:
        bones += [('top', 'body', (0, 0, 2.55)), ('ring', 'body', (0, 0, 1.7)), ('ring2', 'body', (0, 0, 2.3))]
        octa(2.15, 0, 0.18, w, n=12); octa(1.9, 0.18, 0.38, m, n=12); octa(1.62, 0.38, 0.56, m, n=12)
        lathe([(1.62, 0.55), (1.66, 0.58), (1.62, 0.61), (1.4, 0.61)], g, n=48, bone='body')
        lathe([(0.0, 0.56), (1.28, 0.56), (1.22, 0.78), (0.86, 0.96), (0.70, 1.02), (0.0, 1.02)], m, n=32, bone='body')
        def arm_(i):
            # four gilded wings that cradle the heart
            V, W = [], []
            pts = bez([Vector((1.30, 0, 0.55)), Vector((1.62, 0, 1.2)), Vector((1.42, 0, 2.05)), Vector((0.98, 0, 2.75)), Vector((1.12, 0, 3.35))], 12)
            tube(pts, lambda t: (0.17 * (1 - t) ** 0.7 + 0.02, 0.11 * (1 - t) ** 0.7 + 0.015), g, n=8, steps=14, bone='body', up=(0, 1, 0))
            for k in range(4):
                q = Vector((1.40 + 0.08 * k - 0.07 * k * k * 0.6, 0, 1.05 + 0.42 * k))
                spike(tuple(q), (1, 0, 0.75 + 0.25 * k), 0.62 - 0.09 * k, 0.16, 0.05, g, bone='body', steps=5, curl=(-0.1, 0, 0.18))
            box((1.62, 0, 0.36), (0.55, 0.46, 0.46), m, bone='body', bevel=0.04)
            ball((1.80, 0, 0.66), 0.10, sig, n=10, m=8, bone='body', team=1)
        around(4, arm_, PI / 4)
        for a in range(4):
            k = len(PARTS); shield(0.62, -1.40, 1.0)
            for o in PARTS[k:]: o.data.transform(RT(a * PI / 2))
        band((0, 0, 1.7), (1.02, 1.02), 0.07, 0.05, g, bone='ring', n=48)
        for i in range(8): spike((math.cos(i * TAU / 8) * 1.05, math.sin(i * TAU / 8) * 1.05, 1.7), (math.cos(i * TAU / 8), math.sin(i * TAU / 8), 0), 0.20, 0.10, 0.04, g, bone='ring', steps=3)
        band((0, 0, 2.3), (0.82, 0.82), 0.05, 0.04, gd, bone='ring2', n=40)
        crystal((0, 0, 2.05), 0.62, 2.3, 'top', n=7)
        for i in range(5):
            a = TAU * i / 5
            crystal((math.cos(a) * 0.52, math.sin(a) * 0.52, 1.30), 0.17, 0.75, 'body', n=5, seed=i + 3)
        tr, lo = 12000, 4600

elif land == 'lanterndeep':
    m = stone('stone', '#4a5a5e', '#1f2a2f', moss=('#4c6b4e', 0.62), rgh=0.5, scale=0.9, crack=0.9, wear=0.6, wearcol='#8ea2a4'); wd = wood('lacq', '#7a2418', '#3a0e0a', rgh=0.35, scale=1.2, wear=0.5, wearcol='#c4663c')
    rf = plain('tile', '#1f3f46', rgh=0.28, wear=0.7, wearcol='#6fa3a6', ao=0.7); g = gold('brass', '#c98f3a'); gd = gold('brassd', '#7f5420'); pa = plain('paper', '#fff0d0', rgh=0.6, emi=0.85)
    def roof(z, r, h, up=0.22, n=4, seg=10):
        """A hipped roof whose corners turn up."""
        V = []
        N = n * seg
        for j in range(5):
            t = j / 4
            for i in range(N):
                a = TAU * i / N
                c = abs(((a / TAU * n) % 1) - 0.0); c = min(c, 1 - c) * 2  # 0 at a corner, 1 mid-side
                sq = math.cos(PI / n) / math.cos(((a + 0) % (TAU / n)) - PI / n)
                rr = lerp(r, 0.10, t ** 0.75) * sq * (1 + 0.05 * (1 - c) ** 3 * (1 - t))
                V.append(Vector((math.cos(a) * rr, math.sin(a) * rr, z + h * t ** 1.5 + up * (1 - c) ** 3 * (1 - t) ** 2 + (0.018 if (i % 2) else 0))))
        F = [(j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i) for j in range(4) for i in range(N)]
        part(V, F, rf, bone='body', solid=0.06, angle=35)
        for i in range(n):
            a = TAU * i / n
            p = [V[j * N + i * seg] + Vector((0, 0, 0.035)) for j in range(5)]
            tube(p, 0.035, g, n=6, steps=8, bone='body'); ball(p[0] + Vector((math.cos(a) * 0.03, math.sin(a) * 0.03, 0.05)), 0.06, g, n=8, m=6, bone='body')
            tube([p[0] - Vector((0, 0, 0.06)), p[0] - Vector((0, 0, 0.26))], 0.008, gd, n=4, steps=2, bone='body')
            ball(p[0] - Vector((0, 0, 0.32)), (0.05, 0.05, 0.07), sig, n=8, m=6, bone='body', team=1)
    if what == 'tower':
        bones += [('top', 'body', (0, 0, 2.7)), ('ring', 'body', (0, 0, 2.7))]
        octa(1.42, -0.1, 0.18, m, n=8); octa(1.18, 0.18, 0.40, m, n=8)
        for i in range(4):
            a = PI / 4 + i * PI / 2
            d = Vector((math.cos(a), math.sin(a), 0))
            tube([d * 0.98 + Vector((0, 0, 0.38)), d * 0.80 + Vector((0, 0, 1.7))], (0.10, 0.09), wd, n=10, steps=3, bone='body'); lathe([(0.13, 0.38), (0.16, 0.44), (0.12, 0.52)], g, n=10, bone='body', c=tuple(d * 0.98))
        box((0, 0, 0.95), (1.05, 1.05, 1.2), m, bone='body', bevel=0.05, taper=0.88)
        for a in range(4):
            k = len(PARTS); shield(1.0, -0.56, 0.9); box((0, -0.51, 1.0), (0.66, 0.06, 0.72), gd, bone='body', bevel=0.02)
            for o in PARTS[k:]: o.data.transform(RT(a * PI / 2))
        for z in (1.62, 1.76): box((0, 0, z), (1.62 if z < 1.7 else 1.8, 1.62 if z < 1.7 else 1.8, 0.10), wd, bone='body', bevel=0.02)
        k = len(PARTS); roof(1.80, 1.62, 0.62)
        for o in PARTS[k:]: o.data.transform(RT(PI / 4))
        # the lamp room
        octa(0.72, 2.18, 2.30, wd, n=8)
        for i in range(8):
            a = TAU * i / 8
            tube([(math.cos(a) * 0.66, math.sin(a) * 0.66, 2.28), (math.cos(a) * 0.66, math.sin(a) * 0.66, 3.12)], 0.04, g, n=6, steps=2, bone='body')
        octa(0.72, 3.08, 3.18, wd, n=8)
        k = len(PARTS); roof(3.16, 1.22, 0.60, up=0.2, n=4)
        for o in PARTS[k:]: o.data.transform(RT(PI / 4))
        lathe([(0.0, 3.72), (0.14, 3.74), (0.16, 3.80), (0.07, 3.86), (0.12, 3.96), (0.09, 4.08), (0.02, 4.22), (0.0, 4.5)], g, n=14, bone='body')
        crystal((0, 0, 2.7), 0.40, 0.86, 'top', n=8); band((0, 0, 2.7), (0.55, 0.55), 0.04, 0.02, g, bone='ring', n=28)
        tr, lo = 11500, 4400
    else:
        bones += [('top', 'body', (0, 0, 2.2)), ('ring', 'body', (0, 0, 1.6)), ('ring2', 'body', (0, 0, 2.6))]
        octa(2.15, -0.1, 0.18, m, n=8); octa(1.85, 0.18, 0.36, m, n=8); octa(1.5, 0.36, 0.56, m, n=8)
        # a brass lotus opens round the pearl
        for j, (cnt, r, L, tilt_, z) in enumerate(((8, 0.95, 1.25, 0.45, 0.55), (8, 0.70, 1.35, 0.85, 0.62), (6, 0.45, 1.2, 1.15, 0.7))):
            def pet(i):
                V = []
                for k in range(7):
                    q = k / 6
                    ww = 0.40 * math.sin(min(1, 0.18 + q * 0.95) * PI) ** 0.8 * (1 if j < 2 else 0.85)
                    a = tilt_ + 0.5 * q
                    x, zz = r + math.cos(a) * L * q * 0.8, z + math.sin(a) * L * q
                    V += [Vector((x, -ww, zz + 0.09)), Vector((x + 0.03, 0, zz - 0.02)), Vector((x, ww, zz + 0.09))]
                part(V, [(a_ * 3 + s, a_ * 3 + s + 1, a_ * 3 + s + 4, a_ * 3 + s + 3) for a_ in range(6) for s in range(2)], g if j != 1 else gd, bone='body', solid=0.045, angle=70)
            around(cnt, pet, j * PI / 8)
        for i in range(4):
            a = PI / 4 + i * PI / 2
            d = Vector((math.cos(a), math.sin(a), 0)) * 1.72
            box(tuple(d + Vector((0, 0, 0.60))), (0.36, 0.36, 0.7), m, bone='body', bevel=0.03); box(tuple(d + Vector((0, 0, 1.08))), (0.26, 0.26, 0.28), pa, bone='body', bevel=0.02)
            lathe([(0.27, 1.22), (0.05, 1.42), (0.0, 1.50)], rf, n=4, bone='body', c=tuple(d), angle=20); shield(0, 0, 0.0) if False else None
        ball((0, 0, 2.2), 0.62, sig, n=32, m=20, bone='top', team=1)
        band((0, 0, 1.6), (1.18, 1.18), 0.06, 0.05, g, bone='ring', n=48); band((0, 0, 2.6), (0.85, 0.85), 0.05, 0.04, g, bone='ring2', n=40)
        for i in range(6): ball((math.cos(i * TAU / 6) * 1.18, math.sin(i * TAU / 6) * 1.18, 1.6), 0.075, sig, n=10, m=8, bone='ring', team=1)
        tr, lo = 12000, 4600

else:
    m = stone('stone', '#7b8070', '#3a4034', moss=('#5d8030', 0.50), rgh=0.85, scale=0.9, crack=1.0, wear=0.6, wearcol='#b9bda6'); bk = wood('bark', '#6a5238', '#2c2014', rgh=0.85, scale=1.3, wear=0.6, wearcol='#a88a60')
    ms = plain('moss', '#5f8a2c', rgh=0.95, wear=0.5, wearcol='#9cc04a', ao=0.8); g = gold('bronze', '#a9803f'); lf = plain('leaf', '#4f8a34', rgh=0.6, wear=0.5, wearcol='#a4cf5a', ao=0.8, top=0.3); ld = plain('leafd', '#23401c', rgh=0.8)
    if what == 'tower':
        bones += [('top', 'body', (0, 0, 3.3)), ('ring', 'body', (0, 0, 3.3))]
        octa(1.40, -0.1, 0.20, m, n=8); octa(1.05, 0.2, 0.9, m, r1=0.95, n=8)
        for i in range(8):
            a = TAU * i / 8 + 0.2
            box((math.cos(a) * 0.98, math.sin(a) * 0.98, 0.98), (0.40, 0.34, 0.26), m, bone='body', bevel=0.05, rot=Matrix.Rotation(a, 3, 'Z') @ Matrix.Rotation(0.1, 3, 'X'))
        # an old trunk grown through the tower, its roots down over the stones
        tube([(0, 0, 0.5), (0.05, 0.02, 1.3), (-0.05, 0, 2.0), (0, 0, 2.6)], lambda t: 0.62 - 0.22 * math.sin(t * PI * 0.9), bk, n=16, steps=10, bone='body', fn=lambda a, t: 1 + 0.10 * math.sin(a * 5 + t * 5) + 0.05 * math.sin(a * 11 - t * 9))
        def root_(i):
            s = 1 if i % 2 else -1
            tube([(0.42, 0, 1.55), (0.80, 0.12 * s, 1.18), (1.12, 0.22 * s, 0.75), (1.22, 0.30 * s, 0.2), (1.62, 0.52 * s, -0.02)], lambda t: 0.17 * (1 - 0.72 * t), bk, n=8, steps=12, bone='body', fn=lambda a, t: 1 + 0.12 * math.sin(a * 3 + t * 20))
        around(7, root_)
        def br(i):
            tube([(0.25, 0, 2.35), (0.72, 0.05, 2.62), (0.95, 0.0, 3.1), (0.72, -0.05, 3.75), (0.30, 0, 4.15)], lambda t: 0.16 * (1 - 0.8 * t), bk, n=8, steps=14, bone='body', fn=lambda a, t: 1 + 0.12 * math.sin(a * 3 + t * 15))
            leafage((0.98, 0.02, 3.05), (0.34, 0.34, 0.24), 34, 0.30, lf, i + 5, low=-0.4, sway=0, bone='body')
            tube([(0.92, 0, 3.2), (1.15, 0.2, 3.5), (1.35, 0.22, 3.55)], lambda t: 0.05 * (1 - 0.7 * t), bk, n=5, steps=5, bone='body'); leafage((1.32, 0.2, 3.55), (0.26, 0.26, 0.18), 22, 0.26, lf, i + 25, low=-0.4, sway=0, bone='body')
        around(5, br)
        for a in range(3):
            k = len(PARTS); shield(1.42, -0.74, 1.0)
            for o in PARTS[k:]: o.data.transform(RT(a * TAU / 3 + 0.3))
        for i in range(9):
            a = i * 2.4
            blob = ball((math.cos(a) * 1.0, math.sin(a) * 1.0, 1.08 if i % 2 else 0.24), (0.26, 0.22, 0.09), ms, n=10, m=6, bone='body')
        crystal((0, 0, 3.3), 0.42, 1.2, 'top', n=6); band((0, 0, 3.3), (0.62, 0.62), 0.05, 0.03, g, bone='ring', n=28)
        tr, lo = 12000, 4600
    else:
        bones += [('top', 'body', (0, 0, 2.1)), ('ring', 'body', (0, 0, 1.5)), ('ring2', 'body', (0, 0, 2.5))]
        octa(2.15, -0.1, 0.18, m, n=10); octa(1.78, 0.18, 0.42, m, n=10)
        def stone_(i):
            box((1.72, 0, 0.98), (0.40, 0.58, 1.25 - 0.25 * (i % 3)), m, bone='body', bevel=0.08, taper=0.8, rot=Matrix.Rotation(-0.10, 3, 'Y')); ball((1.70, 0, 1.55 - 0.13 * (i % 3)), (0.22, 0.30, 0.08), ms, n=10, m=6, bone='body')
            ball((1.93, 0, 0.98), (0.03, 0.12, 0.17), sig, n=10, m=8, bone='body', team=1)
        around(6, stone_, PI / 6)
        def root_(i):
            s = 1 if i % 2 else -1
            tube([(1.75, 0.5 * s, -0.02), (1.25, 0.32 * s, 0.6), (0.98, 0.1 * s, 1.3), (0.95, -0.1 * s, 2.1), (0.55, -0.2 * s, 2.95), (0.12, -0.1 * s, 3.2)], lambda t: 0.19 * (1 - 0.72 * t), bk, n=8, steps=16, bone='body', fn=lambda a, t: 1 + 0.12 * math.sin(a * 3 + t * 20))
        around(6, root_)
        leafage((0, 0, 3.25), (0.75, 0.75, 0.34), 90, 0.36, lf, 3, core=ld, low=-0.4, sway=0, bone='body')
        crystal((0, 0, 1.75), 0.58, 1.9, 'top', n=7)
        band((0, 0, 1.5), (0.98, 0.98), 0.05, 0.04, g, bone='ring', n=40); band((0, 0, 2.5), (0.6, 0.6), 0.05, 0.03, g, bone='ring2', n=30)
        tr, lo = 12500, 4800

kit.BASE_BONES.clear()
finish(f'maps/{land}_{what}', bones, size=0 if os.environ.get('NOBAKE') else int(os.environ.get('SIZE', 1024)), meta=dict(rig='still'), tris=tr, low=lo)
