"""Lantern Deep: a drowned temple town at night, lit by its lanterns."""
from mapkit import *

WATER = -1.05
LEDGES = [
    (-32.5, -8.6, -28.5, -9.0, 2.3), (-19.5, -8.2, -17.6, -8.6, 2.2), (-5.8, -7.8, -5.2, -9.2, 1.7), (-31.5, 7.9, -27.5, 7.9, 1.9), (-9.6, 8.6, -5.4, 9.2, 2.2),
    (-50.5, -3, -50.5, 3, 2.4), (-49.5, 0, -43, 0, 9.2),
]
LEDGES1 = [(-24, -20.0, -13.5, -18.4, 1.9), (23.5, -20.2, 12.5, -20.2, 2.0), (-3.6, -21.6, 3.6, -21.6, 2.4), (-36.5, -15.4, -33, -17.8, 1.7), (36.5, -13.8, 33.5, -15.6, 1.6)]
CLIFF = [(0, 0, 0), (0.10, -0.05, 0), (0.10, -0.15, 0), (0.03, -0.21, 0), (0.05, -0.42, 0), (0.0, -0.80, 0.05), (0.10, -1.10, 0.15), (0.16, -1.6, 0.3), (0.10, -2.6, 0.5)]
LIGHT = dict(sun=(-0.50, -0.42, 0.76), suncol=(0.50, 0.66, 1.0), skyk=0.55, sky=[(0.0, (0.02, 0.05, 0.08)), (0.50, (0.10, 0.17, 0.25)), (0.62, (0.10, 0.16, 0.30)), (1.0, (0.06, 0.09, 0.22))], floor=(-3, (0.02, 0.05, 0.06)))
WARM = (1.0, 0.52, 0.18)
TEAL = (0.20, 0.85, 0.80)
PINK = (1.0, 0.42, 0.55)

g = {}
MATS_SEEN = set()


def mats():
    G = {}
    G['s'] = stone('dstone', '#6f7f8e', '#2c3640', moss=('#3f6b4a', 0.80), rgh=0.42, scale=0.7, crack=0.8, wear=0.6, wearcol='#a9bccb')
    G['sd'] = stone('dstoned', '#465766', '#1b242c', moss=('#2f5a43', 0.62), rgh=0.34, scale=0.8, crack=1.0, wear=0.5, wearcol='#7f97a8')
    G['br'] = gold('brass', '#b98a3e')
    G['bv'] = gold('verd', '#6f9a80')
    G['w'] = wood('pier', '#6d4a35', '#2c1b13', scale=1.1, wear=0.8, wearcol='#a67c56')
    G['wr'] = wood('lac', '#8f2a22', '#3d0f0d', rgh=0.34, scale=1.2, wear=0.7, wearcol='#d06a4a')
    G['wd'] = wood('dark', '#3b2a24', '#170f0c', scale=1.2, wear=0.6, wearcol='#77594a')
    G['rf'] = stone('roof', '#2f5a66', '#142a33', rgh=0.36, scale=1.4, crack=0.3, wear=0.9, wearcol='#79a7ab')
    G['pa'] = plain('paper', '#ff9a45', rgh=0.6, emi=1.0, wear=0.0)
    G['pw'] = plain('window', '#ffc06a', rgh=0.6, emi=0.9)
    G['pt'] = plain('teal', '#5fe8dc', rgh=0.4, emi=0.9)
    G['lp'] = plain('pad', '#2f6a4a', rgh=0.32, wear=0.7, wearcol='#7fae6a', ao=0.7, top=0.2)
    G['lo'] = plain('petal', '#f2a3b6', rgh=0.45, emi=0.18, wear=0.6, wearcol='#ffe6ec', ao=0.5, top=0.2)
    G['lh'] = plain('heart', '#ffd070', rgh=0.5, emi=0.9)
    G['rd'] = plain('reed', '#5f7f4c', rgh=0.6, wear=0.5, wearcol='#a9b872', ao=0.7, top=0.3)
    G['wl'] = plain('willow', '#4f8a63', rgh=0.55, wear=0.5, wearcol='#a3c98a', ao=0.8, top=0.3)
    G['wk'] = plain('willowd', '#1f4032', rgh=0.8, ao=0.9, top=0.2)
    G['bk'] = wood('bark', '#4d3f38', '#211915', scale=1.4)
    G['ro'] = plain('rope', '#b89a6a', rgh=0.9, ao=0.8, wear=0.4, wearcol='#e0c894')
    G['cl'] = cloth('ban', '#27516b', None, folds=0.6, wear=0.2, stain=0.3)
    G['mn'] = plain('moon', '#cfe6ff', rgh=0.35, emi=0.75)
    return G


def P(fn):
    def q():
        if not MATS_SEEN:
            g.update(mats()); MATS_SEEN.add(1)
        fn()
    return q


def paper(c, r, h, mat='pa', n=16):
    """A paper lantern: ribbed, brass caps above and below."""
    x, y, z = c
    m = 10
    prof = []
    for i in range(m + 1):
        t = i / m
        k = math.sin(t * PI) ** 0.45 if 0 < t < 1 else 0
        prof.append((r * (0.42 + 0.58 * k) * (1.0 - (0.045 if i % 2 else 0)), z - h / 2 + h * t))
    lathe(prof, g[mat], n=n, bone='hips', c=(x, y, 0))
    for s in (-1, 1):
        z0 = z + s * h / 2
        lathe([(0.0, z0 - 0.05 * s), (r * 0.50, z0 - 0.045 * s), (r * 0.52, z0), (r * 0.40, z0 + 0.05 * s), (0.0, z0 + 0.06 * s)][::1 if s > 0 else -1], g['br'], n=12, bone='hips', c=(x, y, 0))


def tassel(c, h=0.26):
    x, y, z = c
    tube([(x, y, z), (x, y, z - h * 0.4)], 0.012, g['ro'], n=5, steps=2)
    tube([(x, y, z - h * 0.35), (x, y, z - h)], lambda t: 0.028 + 0.02 * t, g['wr'], n=7, steps=3)


def kerb():
    box((-0.38, 0, 0.13), (0.74, 0.40, 0.30), g['s'], bevel=0.05, rot=Matrix.Rotation(0.02, 3, 'Y')); box((0.38, 0.01, 0.12), (0.74, 0.38, 0.28), g['s'], bevel=0.05, rot=Matrix.Rotation(-0.025, 3, 'Y'))
    box((0, 0, 0.285), (1.50, 0.12, 0.03), g['bv'], bevel=0.012)


def rail():
    for x in (-0.76, 0.0):
        tube([(x, 0, -0.6), (x + 0.015, 0, 0.62)], 0.075, g['w'], n=9, steps=4)
        band((x + 0.012, 0, 0.50), (0.078, 0.078), 0.06, 0.02, g['br'], n=12); lathe([(0.085, 0.60), (0.09, 0.64), (0.05, 0.69), (0.0, 0.70)], g['br'], n=10, bone='hips', c=(x + 0.012, 0, 0))
    for x in (-0.76, 0.0):
        tube([(x, -0.08, 0.50), (x + 0.38, -0.05, 0.30), (x + 0.76, -0.08, 0.50)], 0.030, g['ro'], n=7, steps=9)
        tube([(x, -0.08, 0.26), (x + 0.38, -0.05, 0.12), (x + 0.76, -0.08, 0.26)], 0.024, g['ro'], n=6, steps=8)


def post():
    box((0, 0, 0.12), (0.46, 0.46, 0.28), g['sd'], bevel=0.05)
    lathe([(0.17, 0.24), (0.15, 0.32), (0.13, 0.56), (0.16, 0.62), (0.21, 0.66), (0.21, 0.72), (0.12, 0.76)], g['s'], n=14, bone='hips')
    lathe([(0.10, 0.74), (0.16, 0.80), (0.17, 0.88), (0.11, 0.97), (0.03, 1.02), (0.0, 1.05)], g['br'], n=14, bone='hips')
    band((0, 0, 0), (0.10, 0.10), 0.025, 0.03, g['br'], n=16, M=Matrix.Translation((0, -0.20, 0.44)) @ Matrix.Rotation(PI / 2, 4, 'X'))


def slan(k=1.0):
    """A stone lantern, low enough for the near side."""
    box((0, 0, 0.09), (0.62, 0.62, 0.18), g['sd'], bevel=0.04)
    lathe([(0.24, 0.18), (0.20, 0.24), (0.11, 0.30), (0.10, 0.44), (0.20, 0.50), (0.25, 0.54), (0.25, 0.58)], g['s'], n=12, bone='hips')
    box((0, 0, 0.72), (0.34, 0.34, 0.27), g['pw'], bevel=0.02)
    for x in (-1, 1):
        for y in (-1, 1):
            box((x * 0.175, y * 0.175, 0.72), (0.06, 0.06, 0.29), g['s'], bevel=0.012)
    for a in range(2):
        box((0, 0, 0.72), (0.365, 0.03, 0.27), g['s'], bevel=0.006, rot=Matrix.Rotation(a * PI / 2, 3, 'Z')); box((0, 0, 0.72), (0.365, 0.365, 0.035), g['s'], bevel=0.008) if a else None
    lathe([(0.36, 0.86), (0.40, 0.89), (0.30, 0.97), (0.16, 1.05), (0.06, 1.10)], g['sd'], n=6, bone='hips'); lathe([(0.05, 1.08), (0.09, 1.13), (0.07, 1.19), (0.0, 1.25)], g['br'], n=10, bone='hips')


def lan():
    """A tall lantern on a bent post."""
    box((0, 0, 0.14), (0.52, 0.52, 0.30), g['sd'], bevel=0.05)
    tube([(0, 0, 0.2), (0.0, 0, 1.5), (0.02, 0, 2.35), (0.34, 0, 2.72), (0.70, 0, 2.62)], lambda t: 0.075 * (1 - 0.45 * t), g['wr'], n=9, steps=16)
    for z in (0.55, 1.3, 2.05):
        band((0, 0, z), (0.075, 0.075), 0.07, 0.018, g['br'], n=12)
    tube([(0.0, 0, 2.05), (0.20, 0, 2.30), (0.42, 0, 2.68)], 0.026, g['br'], n=6, steps=6)
    lathe([(0.05, 0), (0.06, 0.03), (0.0, 0.08)], g['br'], n=8, bone='hips', c=(0.72, 0, 2.60))
    tube([(0.68, 0, 2.62), (0.68, 0, 2.40)], 0.012, g['ro'], n=5, steps=2)
    paper((0.68, 0, 2.08), 0.27, 0.56); tassel((0.68, 0, 1.78))
    paper((0.06, -0.16, 1.62), 0.13, 0.26, n=12)


def flanterns():
    """Little lights set adrift."""
    for x, y, r in ((0, 0, 0.22), (0.62, 0.32, 0.17), (-0.50, 0.44, 0.15)):
        lathe([(0.0, 0.0), (r * 1.2, 0.01), (r * 1.35, 0.06), (r * 0.9, 0.08)], g['wd'], n=10, bone='hips', c=(x, y, 0))
        paper((x, y, r * 1.25), r * 0.95, r * 2.0, n=12)


def lotus():
    def petal(a, tilt, L, w, z0, mat):
        d = Vector((math.cos(a), math.sin(a), 0)); b = Vector((-d.y, d.x, 0))
        def f(u, v):
            k = math.sin(PI * min(1, v * 0.9 + 0.12)) ** 0.7 * (1 - v ** 4 * 0.8)
            c = tilt + v * 0.55
            p = d * (0.05 + math.cos(c) * L * v) + Vector((0, 0, z0 + math.sin(c) * L * v))
            s = (u - 0.5) * 2
            return p + b * s * w * k + Vector((0, 0, 0.06 * s * s)) * L * 2
        sheet(f, 4, 6, mat, solid=0.008, angle=80)
    for i in range(8):
        petal(TAU * i / 8, 0.12, 0.44, 0.13, 0.05, g['lo'])
    for i in range(8):
        petal(TAU * (i + 0.5) / 8, 0.55, 0.38, 0.12, 0.07, g['lo'])
    for i in range(5):
        petal(TAU * i / 5, 1.0, 0.30, 0.10, 0.08, g['lo'])
    ball((0, 0, 0.17), (0.085, 0.085, 0.10), g['lh'], n=12, m=8, bone='hips')


def pad(c, r, a0, tilt=0.0, seed=0):
    x, y, z = c
    def f(u, v):
        a = a0 + 0.12 + u * (TAU - 0.24)
        rr = r * v * (1 + 0.04 * math.sin(a * 5 + seed))
        return Vector((x + math.cos(a) * rr, y + math.sin(a) * rr, z + 0.05 * v ** 3 + 0.012 * math.sin(a * 9 + seed) * v + tilt * math.cos(a) * rr))
    sheet(f, 24, 4, g['lp'], solid=0.012, su=r * 6, sv=r)
    for i in range(9):
        a = a0 + 0.12 + (i + 0.5) / 9 * (TAU - 0.24)
        tube([(x, y, z + 0.012), (x + math.cos(a) * r * 0.92, y + math.sin(a) * r * 0.92, z + 0.055)], lambda t: 0.012 * (1 - 0.7 * t), g['rd'], n=4, steps=4)


def pads():
    for i, (x, y, r, a) in enumerate(((0, 0, 0.62, 0.4), (0.92, 0.30, 0.46, 2.0), (-0.80, 0.42, 0.42, 3.6), (0.30, -0.80, 0.38, 5.0), (-0.52, -0.62, 0.30, 1.2), (0.42, 0.90, 0.26, 4.0))):
        pad((x, y, 0.01 + 0.008 * i), r, a, seed=i)


def reed():
    rn = random.Random(3)
    for i in range(26):
        a = rn.uniform(0, TAU); r = rn.uniform(0, 0.42) ** 0.8; h = rn.uniform(0.9, 1.75)
        x, y = math.cos(a) * r, math.sin(a) * r * 0.7; lx, ly = rn.uniform(-0.3, 0.3), rn.uniform(-0.2, 0.2)
        if i % 4:
            def f(u, v, x=x, y=y, h=h, lx=lx, ly=ly, a=a):
                w = 0.040 * (1 - v) ** 0.7
                return Vector((x + lx * v * v + math.cos(a + 1.5) * w * (u - 0.5) * 2, y + ly * v * v + math.sin(a + 1.5) * w * (u - 0.5) * 2, h * v * (1 - 0.12 * v * abs(lx) * 4)))
            sheet(f, 1, 5, g['rd'], team=1, solid=0.006)
        else:
            tube([(x, y, 0), (x + lx * 0.3, y + ly * 0.3, h * 0.6), (x + lx * 0.7, y + ly * 0.7, h)], 0.011, g['rd'], n=5, steps=5, team=1)
            q = Vector((x + lx * 0.7, y + ly * 0.7, h)); d = Vector((lx, ly, 1.4)).normalized()
            tube([tuple(q - d * 0.02), tuple(q + d * 0.10), tuple(q + d * 0.21)], lambda t: 0.034 * math.sin(PI * (0.15 + 0.7 * t)) ** 0.4, g['wd'], n=7, steps=6, team=1)


def roof(w, d, z, h, ov=0.45, mat='rf', ridge=True, n=14):
    """A swept roof with tiles, its corners lifted."""
    W_, D_ = w / 2 + ov, d / 2 + ov
    for s in (-1, 1):
        def f(u, v, s=s):
            x = (u - 0.5) * 2 * (W_ * (1 - 0.35 * (1 - v) if ridge else W_))
            t = 1 - v
            y = s * D_ * v
            zz = z + h * (t ** 1.55) + 0.22 * (abs(u - 0.5) * 2) ** 4 * v ** 2 + 0.045 * (0.5 + 0.5 * math.cos(u * TAU * n)) * (0.4 + 0.6 * v)
            return Vector((x, y, zz))
        sheet(f, n * 4, 8, g[mat], su=w * 1.6, sv=d, solid=0.06, angle=40)
        # rafters' end tiles
        for i in range(n + 1):
            u = i / n; x = (u - 0.5) * 2 * W_
            ball((x, s * (D_ + 0.02), z + 0.045 + 0.22 * (abs(u - 0.5) * 2) ** 4), (0.055, 0.03, 0.055), g['br'], n=8, m=6, bone='hips')
    L = W_ * 0.65
    tube([(-L - 0.12, 0, z + h + 0.16), (-L * 0.8, 0, z + h + 0.05), (0, 0, z + h + 0.03), (L * 0.8, 0, z + h + 0.05), (L + 0.12, 0, z + h + 0.16)], 0.09, g['sd'], n=8, steps=14)
    for s in (-1, 1):
        spike((s * (L + 0.08), 0, z + h + 0.14), (s * 0.45, 0, 1), 0.40, 0.13, 0.08, g['br'], bone='hips', steps=5)
    for s in (-1, 1):  # gable
        part([(s * L * 0.93, -D_ * 0.72, z + 0.08), (s * L * 0.93, D_ * 0.72, z + 0.08), (s * L * 0.80, 0, z + h * 0.9)], [(0, 1, 2) if s > 0 else (0, 2, 1)], g['wd'], solid=0.05)


def shrine():
    for i, (w, h) in enumerate(((3.0, 0.24), (2.5, 0.22))):
        box((0, 0, 0.12 + i * 0.22), (w, w * 0.8, h), g['s'], bevel=0.05)
    for x in (-0.95, 0.95):
        for y in (-0.72, 0.72):
            tube([(x, y, 0.4), (x, y, 2.35)], 0.10, g['wr'], n=12, steps=3); lathe([(0.17, 0.42), (0.17, 0.50), (0.11, 0.56)], g['br'], n=12, bone='hips', c=(x, y, 0)); band((x, y, 2.0), (0.102, 0.102), 0.10, 0.02, g['br'], n=12)
    for y in (-0.72, 0.72):
        box((0, y, 2.36), (2.3, 0.16, 0.18), g['wr'], bevel=0.02); box((0, y, 2.10), (1.9, 0.08, 0.10), g['wd'], bevel=0.015)
    for x in (-0.95, 0.95):
        box((x, 0, 2.36), (0.16, 1.7, 0.18), g['wr'], bevel=0.02)
    roof(2.2, 1.8, 2.42, 0.95)
    lathe([(0.45, 0.44), (0.40, 0.52), (0.22, 0.60), (0.20, 0.86), (0.36, 0.96), (0.38, 1.04), (0.0, 1.05)], g['s'], n=14, bone='hips')
    ball((0, 0, 1.36), (0.28, 0.28, 0.30), g['pt'], n=18, m=12, bone='hips')
    for i in range(3):
        a = TAU * i / 3 + 0.5
        tube([(math.cos(a) * 0.3, math.sin(a) * 0.3, 1.03), (math.cos(a) * 0.38, math.sin(a) * 0.38, 1.35), (math.cos(a) * 0.12, math.sin(a) * 0.12, 1.70)], 0.030, g['br'], n=6, steps=7)
    for x in (-0.95, 0.95):
        tube([(x, -0.95, 2.30), (x, -0.95, 2.12)], 0.012, g['ro'], n=5, steps=2); paper((x, -0.95, 1.88), 0.18, 0.40, n=12)


def house():
    """A house on stilts, someone still home."""
    for x in (-1.5, -0.5, 0.5, 1.5):
        for y in (-0.8, 0.8):
            tube([(x, y, -1.8), (x, y, 0.6)], 0.09, g['w'], n=8, steps=3)
    box((0, -0.1, 0.62), (3.7, 2.4, 0.14), g['w'], bevel=0.02)
    for x in (-1.45, -0.48, 0.48, 1.45):
        box((x, -0.78, 1.45), (0.13, 0.13, 1.6), g['wd'], bevel=0.015)
    for i, x in enumerate((-0.97, 0.0, 0.97)):
        lit = i != 1
        box((x, -0.74, 1.50), (0.84, 0.05, 1.12), g['pw' if lit else 'wd'], bevel=0.008)
        for k in range(1, 4):
            box((x - 0.42 + k * 0.21, -0.78, 1.50), (0.028, 0.03, 1.12), g['wd'], bevel=0.004)
        for k in range(1, 4):
            box((x, -0.78, 0.94 + k * 0.28), (0.84, 0.03, 0.028), g['wd'], bevel=0.004)
    box((0, 0.05, 1.42), (2.95, 1.5, 1.5), g['wd'], bevel=0.02); box((0, -0.80, 2.22), (3.1, 0.14, 0.14), g['wr'], bevel=0.02); box((0, -0.80, 0.80), (3.1, 0.14, 0.14), g['wr'], bevel=0.02)
    roof(3.1, 1.9, 2.30, 1.05, n=16)
    for x in (-1.75, -0.9, 0.0, 0.9, 1.75):
        tube([(x, -1.22, 0.62), (x, -1.22, 1.10)], 0.035, g['w'], n=6, steps=2)
    tube([(-1.8, -1.22, 1.10), (1.8, -1.22, 1.10)], 0.035, g['w'], n=6, steps=3)
    for x in (-1.30, 1.30):
        paper((x, -1.20, 2.02), 0.17, 0.38, n=12)


def bell():
    box((0, 0, 0.12), (2.7, 1.3, 0.26), g['s'], bevel=0.05)
    for s in (-1, 1):
        tube([(s * 1.12, 0, 0.2), (s * 1.0, 0, 2.6)], 0.13, g['wr'], n=12, steps=4); band((s * 1.09, 0, 0.55), (0.132, 0.132), 0.12, 0.025, g['br'], n=14)
        box((s * 1.14, 0, 0.34), (0.42, 0.42, 0.22), g['sd'], bevel=0.04)
    box((0, 0, 2.62), (2.9, 0.22, 0.24), g['wr'], bevel=0.03); box((0, 0, 2.28), (2.2, 0.12, 0.14), g['wd'], bevel=0.02)
    roof(2.5, 0.7, 2.74, 0.6, ov=0.35, n=12)
    lathe([(0.0, 2.16), (0.10, 2.14), (0.26, 2.08), (0.38, 1.94), (0.42, 1.70), (0.45, 1.25), (0.50, 1.02), (0.56, 0.90), (0.55, 0.84), (0.48, 0.86), (0.0, 1.2)], g['bv'], n=28, bone='hips')
    for z, r in ((1.86, 0.415), (1.40, 0.45), (1.06, 0.50)):
        band((0, 0, z), (r, r), 0.05, 0.025, g['br'], n=28)
    for i in range(12):
        a = TAU * i / 12
        ball((math.cos(a) * 0.44, math.sin(a) * 0.44, 1.64), 0.035, g['br'], n=8, m=6, bone='hips')


def moongate():
    """A round gate, the town's way in."""
    box((0, 0, 0.16), (5.0, 1.1, 0.34), g['s'], bevel=0.06); box((0, 0, 0.40), (4.4, 0.9, 0.2), g['sd'], bevel=0.05)
    R_ = 1.62; c = Vector((0, 0, 2.18)); n = 22
    for i in range(n):
        a = TAU * (i + 0.5) / n
        if abs(a - 1.5 * PI) < 0.38:
            continue
        p = c + Vector((math.cos(a) * R_, 0, math.sin(a) * R_))
        box(p, (0.42, 0.62, 0.47), g['s'], bevel=0.04, taper=1.12, rot=Matrix.Rotation(PI / 2 - a, 3, 'Y'))
    for y in (-0.33, 0.33):
        pts = [c + Vector((math.cos(a) * 1.36, y, math.sin(a) * 1.36)) for a in [TAU * i / 40 - PI / 2 + 0.36 + (TAU - 0.72) * 0 for i in range(1)]]
        band((0, 0, 0), (R_ - 0.03, R_ - 0.03), 0.05, 0.09, g['br'], n=48, M=Matrix.Translation(c + Vector((0, y, 0))) @ Matrix.Rotation(PI / 2, 4, 'X'))
    for s in (-1, 1):
        box((s * 2.05, 0, 1.55), (0.62, 0.74, 2.3), g['sd'], bevel=0.05); box((s * 2.05, 0, 2.76), (0.80, 0.92, 0.16), g['s'], bevel=0.04)
        slz = 2.84
        box((s * 2.05, 0, slz + 0.2), (0.34, 0.34, 0.30), g['pw'], bevel=0.02); lathe([(0.40, slz + 0.35), (0.42, slz + 0.40), (0.22, slz + 0.54), (0.0, slz + 0.70)], g['sd'], n=6, bone='hips', c=(s * 2.05, 0, 0))
    roof(2.6, 0.8, 3.98, 0.7, ov=0.4, n=12)
    lathe([(0.34, 0), (0.30, 0.04), (0.0, 0.05)], g['pt'], n=20, bone='hips', M=Matrix.Translation((0, -0.40, 4.02)) @ Matrix.Rotation(PI / 2, 4, 'X'))


def carp():
    """A carp of verdigris, leaping, the tide's old guardian."""
    ax = [Vector((0, 0.15, -0.4)), Vector((0.0, 0.0, 0.5)), Vector((0.05, -0.1, 1.35)), Vector((0.45, -0.18, 2.10)), Vector((1.05, -0.24, 2.45)), Vector((1.55, -0.28, 2.32))]
    def r(t):
        k = [0.10, 0.24, 0.40, 0.50, 0.46, 0.30, 0.16]
        x = t * (len(k) - 1); i = min(len(k) - 2, int(x)); f = x - i; q = k[i] * (1 - f) + k[i + 1] * f
        return (q * 0.72, q)
    def fn(a, t, *z):
        return 1 + 0.028 * math.sin(t * 95) * math.cos(a * 9 + (int(t * 30) % 2) * PI)
    tube([tuple(p) for p in ax], r, g['bv'], n=22, steps=44, up=(0, 1, 0))
    # fins
    def fin(o, d, up, L, w, k=9):
        o, d, up = Vector(o), Vector(d).normalized(), Vector(up).normalized()
        def f(u, v):
            a = (u - 0.5) * w
            q = (d * math.cos(a) + up * math.sin(a)) * L * v * (0.85 + 0.15 * math.cos(u * PI * k))
            return o + q + d.cross(up) * 0.05 * math.sin(u * PI * k) * v
        sheet(f, k * 3, 5, g['br'], solid=0.03, angle=70)
    fin((0.02, 0.12, -0.05), (-0.75, 0, 0.55), (0.5, 0, 0.8), 1.15, 1.9)
    fin((-0.12, 0, 1.55), (-1, 0, 0.55), (0.5, 0, 1), 0.85, 1.2, 8)
    for s in (-1, 1):
        fin((0.75, s * 0.36, 1.90), (0.15, s * 1.0, -0.65), (1, 0, 0), 0.62, 1.1, 6)
    for s in (-1, 1):
        ball((1.30, -0.26 + s * 0.21, 2.50), 0.075, g['pt'], n=10, m=8, bone='hips'); band((0, 0, 0), (0.075, 0.075), 0.03, 0.025, g['br'], n=14, M=Matrix.Translation((1.30, -0.26 + s * 0.22, 2.50)) @ Matrix.Rotation(PI / 2, 4, 'X'))
        tube([(1.52, -0.28 + s * 0.12, 2.28), (1.75, -0.28 + s * 0.24, 2.10), (1.86, -0.28 + s * 0.26, 1.86)], lambda t: 0.028 * (1 - 0.7 * t), g['br'], n=6, steps=7)
    lathe([(0.12, 0), (0.17, 0.03), (0.17, 0.07), (0.10, 0.08)], g['br'], n=16, bone='hips', M=Matrix.Translation((1.60, -0.285, 2.29)) @ Matrix.Rotation(1.85, 4, 'Y'))
    # the wave it leaps from
    for i in range(10):
        a = TAU * i / 10
        d = Vector((math.cos(a), math.sin(a), 0))
        spike(tuple(d * 0.42 + Vector((0, 0.1, -0.2))), tuple(d * 0.55 + Vector((0, 0, 1))), 0.95 if i % 2 else 0.65, 0.34, 0.16, g['s'], bone='hips', steps=6, curl=tuple(d * 0.30))
    lathe([(1.0, -0.4), (0.92, -0.1), (0.70, 0.05), (0.0, 0.1)], g['sd'], n=18, bone='hips')


def boat():
    def hull(u, v):
        t = u * 2 - 1; w = 0.46 * (1 - abs(t) ** 2.6); a = (v - 0.5) * PI
        lift = 0.30 * abs(t) ** 3
        return Vector((t * 1.45, math.sin(a) * w, -math.cos(a) * 0.36 * (1 - abs(t) ** 4) + 0.30 + lift))
    sheet(hull, 26, 10, g['w'], solid=-0.06, su=3, sv=1.2, angle=60)
    for s in (-1, 1):
        tube([(-1.45, 0, 0.60), (-0.8, s * 0.42, 0.36), (0, s * 0.48, 0.31), (0.8, s * 0.42, 0.36), (1.45, 0, 0.60)], 0.035, g['wr'], n=7, steps=18)
    for x in (-0.6, 0.35):
        box((x, 0, 0.24), (0.20, 0.80, 0.05), g['wd'], bevel=0.012)
    box((0, 0, 0.06), (1.9, 0.52, 0.03), g['wd'], bevel=0.01)
    tube([(-1.25, 0, 0.5), (-1.30, 0, 1.15), (-1.12, 0, 1.38)], 0.022, g['br'], n=6, steps=6); paper((-1.12, 0, 1.16), 0.13, 0.27, n=12)
    tube([(-0.4, 0.34, 0.34), (1.9, -0.30, 0.62)], 0.022, g['w'], n=6, steps=3); box((1.95, -0.31, 0.63), (0.34, 0.03, 0.13), g['w'], bevel=0.01, rot=Matrix.Rotation(-0.27, 3, 'Z'))
    box((0.85, 0.05, 0.24), (0.34, 0.34, 0.26), g['w'], bevel=0.02); ball((0.0, 0.10, 0.22), (0.22, 0.18, 0.12), g['ro'], n=12, m=6, bone='hips')


def pot():
    lathe([(0.0, 0.0), (0.24, 0.0), (0.28, 0.05), (0.40, 0.26), (0.43, 0.42), (0.40, 0.52), (0.44, 0.57), (0.44, 0.62), (0.36, 0.62), (0.34, 0.52), (0.0, 0.50)], g['rf'], n=22, bone='hips')
    for z, r in ((0.12, 0.33), (0.46, 0.425)):
        band((0, 0, z), (r, r), 0.03, 0.015, g['br'], n=22)
    pad((0.02, 0.05, 0.56), 0.26, 0.8); pad((-0.20, -0.22, 0.60), 0.18, 2.8)
    M = Matrix.Translation((0.10, -0.08, 0.58)) @ Matrix.Scale(0.62, 4); n0 = len(PARTS); lotus()
    for o in PARTS[n0:]:
        o.data.transform(M)


def crate():
    for x, y, z, s, r in ((0, 0, 0.24, 0.46, 0.1), (0.56, 0.08, 0.19, 0.38, -0.25), (0.14, 0.02, 0.63, 0.32, 0.5)):
        m = Matrix.Rotation(r, 3, 'Z')
        box((x, y, z), (s, s, s), g['w'], bevel=0.015, rot=m)
        for a in (-1, 1):
            for b in (-1, 1):
                q = m @ Vector((a * s * 0.5, b * s * 0.5, 0)); box((x + q.x, y + q.y, z), (0.05, 0.05, s + 0.03), g['wd'], bevel=0.01, rot=m)
        band((x, y, z + s * 0.36), (s * 0.70, s * 0.70), 0.04, 0.012, g['br'], n=4, M=Matrix.Translation((0, 0, 0))) if False else None
    paper((-0.44, -0.20, 0.20), 0.15, 0.32, n=12)
    ball((0.15, -0.48, 0.10), (0.26, 0.20, 0.13), g['ro'], n=12, m=7, bone='hips')


def willow():
    tube([(0, 0, -0.1), (0.10, 0.02, 0.7), (-0.08, 0.05, 1.5), (0.14, 0.0, 2.3), (0.05, 0.0, 2.9)], lambda t: 0.24 * (1 - 0.6 * t) + 0.14 * max(0, 0.15 - t) / 0.15, g['bk'], n=10, steps=11)
    for a, l in ((0.3, 1.1), (2.4, 1.2), (4.3, 1.0), (5.4, 0.9)):
        tube([(0.05, 0, 2.0), (math.cos(a) * l * 0.6, math.sin(a) * l * 0.6, 2.75), (math.cos(a) * l, math.sin(a) * l, 2.85)], lambda t: 0.09 * (1 - 0.6 * t), g['bk'], n=7, steps=6)
    leafage((0.0, 0, 3.0), (1.25, 1.15, 0.55), 170, 0.34, g['wl'], 31, core=g['wk'], low=-0.5, wide=0.36, up=0.5)
    rn = random.Random(9)
    for i in range(30):
        a = TAU * i / 30 + rn.uniform(-0.1, 0.1); r = rn.uniform(0.85, 1.35); L = rn.uniform(0.9, 1.7)
        x, y = math.cos(a) * r, math.sin(a) * r * 0.92; z = 2.95 - 0.25 * r
        n = 7
        V, F = [], []
        for k in range(n):
            t = k / (n - 1); p = Vector((x * (1 + 0.10 * t), y * (1 + 0.10 * t), z - L * t)); s = Vector((-math.sin(a), math.cos(a), 0)); w = 0.10 * (1 - 0.55 * t)
            for sgn in (-1, 1):
                b = len(V); q = p + s * sgn * 0.01; e = q + s * sgn * w + Vector((0, 0, -0.19))
                V += [q, q + s * sgn * w * 0.55 + Vector((0, 0, -0.03)) + Vector((math.cos(a), math.sin(a), 0)) * 0.02, e, q + s * sgn * w * 0.25 + Vector((0, 0, -0.14))]
                F.append((b, b + 1, b + 2, b + 3) if sgn > 0 else (b, b + 3, b + 2, b + 1))
        part(V, F, g['wl'], team=1, angle=180)
    for a, z in ((0.6, 1.75), (3.6, 1.95)):
        tube([(math.cos(a) * 0.95, math.sin(a) * 0.95, 2.6), (math.cos(a) * 0.95, math.sin(a) * 0.95, z + 0.16)], 0.010, g['ro'], n=5, steps=2); paper((math.cos(a) * 0.95, math.sin(a) * 0.95, z), 0.14, 0.30, n=12)


def ban():
    box((0, 0, 0.12), (0.46, 0.46, 0.26), g['sd'], bevel=0.04)
    tube([(0, 0, 0.2), (0, 0, 3.7)], 0.05, g['wr'], n=8, steps=3)
    tube([(-0.12, 0, 3.45), (0.78, 0, 3.45)], 0.032, g['br'], n=8, steps=3); ball((0, 0, 3.78), 0.09, g['br'], n=12, m=8, bone='hips'); ball((0.80, 0, 3.45), 0.05, g['br'], n=8, m=6, bone='hips')
    def f(u, v):
        return Vector((0.08 + u * 0.66, -0.05 - 0.05 * math.sin(u * PI * 2 + v * 4) * (0.3 + v), 3.42 - v * 2.35))
    sheet(f, 8, 14, g['cl'], su=0.7, sv=2.4, solid=0.012, team=1)
    for k in range(3):
        c = Vector((0.41, -0.09, 2.95 - k * 0.55))
        for r in (0.23, 0.15, 0.07):
            tube([tuple(c + Vector((math.cos(a) * r, 0, math.sin(a) * r))) for a in [PI * i / 8 for i in range(9)]], 0.012, g['br'], n=5, steps=12, team=1)


def rub():
    for i, (x, y, r) in enumerate(((0, 0, 0.40), (0.52, 0.15, 0.28), (-0.42, 0.22, 0.25), (0.2, -0.42, 0.18), (-0.34, -0.28, 0.14))):
        shard((x, y, r * 0.5), r, g['s'] if i % 2 else g['sd'], 40 + i, n=9, m=6)
    box((0.1, 0.30, 0.30), (0.66, 0.24, 0.2), g['s'], bevel=0.03, rot=Matrix.Rotation(0.5, 3, 'Y') @ Matrix.Rotation(0.5, 3, 'Z'))


def rubs():
    for i, (x, y, r) in enumerate(((0, 0, 0.16), (0.25, 0.12, 0.10), (-0.18, 0.2, 0.09), (0.1, -0.22, 0.07))):
        shard((x, y, r * 0.45), r, g['s'], 50 + i, n=7, m=5)


def fern():
    rn = random.Random(5)
    for i in range(15):
        a = TAU * i / 15 + rn.uniform(-0.2, 0.2); L = rn.uniform(0.45, 0.78); el = rn.uniform(0.35, 1.05)
        d = Vector((math.cos(a), math.sin(a), 0)); b = Vector((-d.y, d.x, 0))
        def f(u, v, d=d, b=b, L=L, el=el):
            w = 0.13 * math.sin(PI * min(1, v * 0.92 + 0.06)) ** 0.8 * (0.72 + 0.28 * abs(math.cos(v * 30)))
            z = math.sin(el) * L * v * (1.4 - 0.75 * v) ; r = math.cos(el) * L * v * (0.8 + 0.5 * v)
            s = (u - 0.5) * 2
            return d * r + b * s * w + Vector((0, 0, z - abs(s) * w * 0.35))
        sheet(f, 2, 9, g['wl'], team=1, angle=180)
    leafage((0, 0, 0.12), (0.34, 0.34, 0.18), 24, 0.18, g['wk'], 3, sway=0)


def dais():
    lathe([(3.05, 0.0), (3.05, 0.08), (3.0, 0.11), (2.72, 0.11), (2.70, 0.08), (2.70, 0.0)], g['s'], n=56, bone='hips'); lathe([(2.92, 0.10), (2.90, 0.13), (2.84, 0.13), (2.82, 0.10)], g['br'], n=56, bone='hips')
    for i in range(12):
        a = TAU * i / 12
        ball((math.cos(a) * 2.87, math.sin(a) * 2.87, 0.12), (0.09, 0.09, 0.06), g['pt'], n=10, m=6, bone='hips')


def moon():
    """The home shrine: a brass ring that holds the moon."""
    for i, (w, d) in enumerate(((4.4, 2.2), (3.6, 1.8), (2.8, 1.4))):
        box((0, 0.1, 0.11 + i * 0.22), (w, d, 0.24), g['s'] if i % 2 == 0 else g['sd'], bevel=0.05)
    c = Vector((0, 0.25, 2.55))
    ball(tuple(c), (1.18, 0.16, 1.18), g['mn'], n=36, m=20, bone='hips', fn=lambda d: 1 - 0.03 * max(0, math.sin(d.x * 7 + 1) * math.sin(d.z * 6 + 2)))
    band((0, 0, 0), (1.30, 1.30), 0.22, 0.13, g['br'], n=56, M=Matrix.Translation(c) @ Matrix.Rotation(PI / 2, 4, 'X')); band((0, 0, 0), (1.52, 1.52), 0.10, 0.07, g['bv'], n=56, M=Matrix.Translation(c) @ Matrix.Rotation(PI / 2, 4, 'X'))
    for i in range(16):
        a = TAU * i / 16
        d = Vector((math.cos(a), 0, math.sin(a)))
        ball(tuple(c + d * 1.42), 0.055, g['br'], n=8, m=6, bone='hips')
    for s in (-1, 1):
        box((s * 1.35, 0.25, 1.05), (0.42, 0.62, 1.0), g['sd'], bevel=0.05); tube([(s * 1.35, 0.25, 1.5), (s * 1.72, 0.25, 2.2), (s * 1.66, 0.25, 3.1), (s * 1.95, 0.25, 3.7)], lambda t: 0.13 * (1 - 0.75 * t), g['br'], n=8, steps=12)
        for k in range(3):
            tube([(s * (1.45 + k * 0.04), -0.10, 1.2 + k * 0.5), (s * (1.75 + k * 0.03), -0.25, 1.35 + k * 0.5), (s * 1.9, -0.20, 1.7 + k * 0.5)], lambda t: 0.05 * (1 - 0.8 * t), g['bv'], n=6, steps=7)
    box((0, 0.2, 0.95), (1.7, 0.7, 0.62), g['s'], bevel=0.05); box((0, -0.17, 0.95), (1.1, 0.04, 0.34), g['br'], bevel=0.012)


def stair():
    for i in range(4):
        box((0, -0.16 - i * 0.30, -0.12 - i * 0.24), (1.9, 0.36, 0.26), g['s'] if i % 2 else g['sd'], bevel=0.04)
    for s in (-1, 1):
        box((s * 1.05, -0.55, -0.32), (0.22, 1.5, 0.30), g['sd'], bevel=0.05, rot=Matrix.Rotation(0.62, 3, 'X'))


def spire():
    """The top of something that went under."""
    for i, (w, z) in enumerate(((1.5, 0.0), (1.1, 0.85), (0.75, 1.6))):
        box((0, 0, z + 0.2), (w * 0.72, w * 0.72, 0.62), g['sd'], bevel=0.04)
        for a in range(4):
            box((0, 0, z + 0.25), (0.20 * w, w * 0.74, 0.30), g['pw'] if i < 2 else g['wd'], bevel=0.01, rot=Matrix.Rotation(a * PI / 2, 3, 'Z')) if a < 2 else None
        lathe([(w * 0.86, z + 0.46), (w * 0.90, z + 0.52), (w * 0.60, z + 0.70), (w * 0.40, z + 0.84)], g['rf'], n=4, bone='hips', M=Matrix.Rotation(PI / 4, 4, 'Z'))
        for a in range(4):
            q = PI / 4 + a * PI / 2 + PI / 4 * 0
            ball((math.cos(q) * w * 0.86, math.sin(q) * w * 0.86, z + 0.56), 0.05, g['br'], n=8, m=6, bone='hips')
    lathe([(0.10, 2.40), (0.16, 2.50), (0.07, 2.62), (0.12, 2.74), (0.04, 2.90), (0.0, 3.3)], g['br'], n=12, bone='hips')


PROPS = {k: P(f) for k, f in dict(kerb=kerb, rail=rail, post=post, slan=slan, lan=lan, flan=flanterns, lotus=lotus, pads=pads, reed=reed, shrine=shrine, house=house, bell=bell, gate=moongate, carp=carp, boat=boat, pot=pot, crate=crate, willow=willow, ban=ban, rub=rub, rubs=rubs, fern=fern, dais=dais, moon=moon, stair=stair, spire=spire).items()}


def ground(X, Y, rm, ld, n1, n2, n3, cap, M):
    L = lanefield(X, Y)
    AX = np.abs(X)
    lane = ss(-0.3, 0.3, L + n2 * 0.12)
    r = lambda x, y: np.sqrt((X - x) ** 2 + (Y - y) ** 2)
    # piers in the river and over the crossings, stone everywhere else
    pier = ss(2.75, 2.55, AX) * (1 - lane) * ss(9.6, 9.3, np.abs(Y))
    pier = np.maximum(pier, ss(-0.35, -0.15, rm) * (1 - lane) * ss(0.15, 0.35, np.sin(X * 0.33 + 1.1) * np.sin(Y * 0.40 + 0.6)))
    w1 = pier
    moss = ss(0.15, 1.1, n1 * 0.7 + n3 * 0.6 - rm * 0.10 + (1 - lane) * 0.35) * (1 - pier * 0.75) * (1 - lane * 0.75)
    moss = np.maximum(moss, ss(-0.40, -0.70, rm + n2 * 0.12) * (1 - pier * 0.5))
    for b in M['brush']:
        moss = np.maximum(moss, ss(0.75, 0.25, cap(X, Y, b) + n2 * 0.18))
    mos = np.zeros_like(X); s = np.full_like(X, -9)
    on = (AX > 3.9) & (AX < 31.0)
    s = np.where(on, mx(line(np.abs(Y) - 4.72, 0.05), line(np.abs(Y) - 4.50, 0.02)), -9)
    # a wave runs along each side of the lane
    wv = np.abs(np.abs(Y) - 4.05 - 0.16 * np.sin(X * 2.4))
    s = mx(s, np.where((AX > 5.2) & (AX < 30.6), 0.028 - wv, -9))
    # ripples down the middle
    u = (AX - 7.0) % 6.6 - 3.3
    q = np.sqrt(u * u + Y * Y)
    s = mx(s, np.where((AX > 6) & (AX < 32), mx(0.035 - np.abs(q - 0.62), 0.028 - np.abs(q - 0.42), 0.16 - q), -9))
    for tx in (13.4, 26.6):
        q = np.sqrt((AX - tx) ** 2 + Y ** 2)
        mos = np.maximum(mos, ss(3.05, 2.95, q))
        a = np.arctan2(Y, AX - tx)
        s = np.where(q < 3.95, mx(np.where(q < 2.98, -9, 0), 0.07 - np.abs(q - 3.05), 0.03 - np.abs(q - 3.38 - 0.10 * np.sin(a * 18)), 0.03 - np.abs(q - 3.72), 0.05 - np.abs(q - 1.75)), s)
        s = np.where((q < 2.98) & (q > 1.82), -9, s)
    # the river: three moons in a row, one inside the other
    q = np.sqrt(X * X + Y * Y); a = np.arctan2(Y, X)
    mos = np.maximum(mos, ss(3.62, 3.52, q) * ss(1.55, 1.65, q))
    cres = np.minimum(1.42 - q, np.sqrt((X - 0.52) ** 2 + (Y + 0.20) ** 2) - 1.12)
    s = np.where(q < 3.95, mx(0.075 - np.abs(q - 3.55), 0.05 - np.abs(q - 1.58), cres, 0.03 - np.abs(q - 3.80), 0.03 - np.abs(q - 2.6 - 0.20 * np.sin(a * 10))), s)
    q = np.sqrt((AX - 40) ** 2 + Y ** 2); a = np.arctan2(Y, AX - 40)
    mos = np.maximum(mos, ss(5.55, 5.45, q) * ss(3.35, 3.45, q))
    s = np.where(q < 8.2, mx(0.075 - np.abs(q - 5.52), 0.05 - np.abs(q - 3.4), 0.035 - np.abs(q - 6.0 - 0.13 * np.sin(a * 26)), 0.035 - np.abs(q - 6.45 - 0.13 * np.sin(a * 26 + 1.6)), ringrow(AX - 40, Y, 7.05, 30, 0.09), 0.03 - np.abs(q - 7.5)), s)
    q = np.sqrt((AX - 45.6) ** 2 + Y ** 2)
    cres = np.minimum(1.9 - q, np.sqrt((AX - 45.6 - 0.75) ** 2 + (Y + 0.25) ** 2) - 1.5)
    s = np.where(q < 2.9, mx(cres, 0.05 - np.abs(q - 2.5)), s); mos = np.where(q < 2.7, 0, mos)
    for py in (-15, 15):
        q = r(0, py); a = np.arctan2(Y - py, X)
        mos = np.maximum(mos, ss(3.4, 3.3, q) * ss(1.55, 1.65, q)); w1 = w1 * ss(4.0, 4.4, q); moss = moss * ss(3.4, 4.1, q)
        s = np.where(q < 4.2, mx(0.06 - np.abs(q - 3.38), 0.05 - np.abs(q - 1.6), 0.03 - np.abs(q - 3.78 - 0.09 * np.sin(a * 20)), 0.05 - np.abs(q - 0.9), 0.30 - q), s)
    for cx, cy, k in M['camps']:
        q = r(cx, cy); s = np.where(q < 2.6, mx(0.045 - np.abs(q - 2.1), 0.025 - np.abs(q - 1.85), ringrow(X - cx, Y - cy, 2.36, 12, 0.07)), s); moss = moss * ss(1.7, 2.5, q); w1 = w1 * ss(2.3, 2.7, q)
    s = s - ss(0.9, 2.0, n1 * 0.7 + n3 * 0.7) * 0.09
    s = np.where((rm < -0.1) | (w1 > 0.5), -9, s)
    mos = mos * (1 - ss(1.4, 2.0, n1))
    w3 = mos; w2 = moss * (1 - w3); w1 = w1 * (1 - w2) * (1 - w3)
    # rain has been: puddles lie where the stone sank
    wet = np.clip(ss(0.35, 1.25, n1 * 0.55 - n3 * 0.75 + n2 * 0.18) * (1 - w2) * (1 - w1 * 0.7), 0, 1)
    return w1, w2, w3, np.maximum(s, -0.5), wet


def layout(E):
    put, R, room, land, lamp = E['put'], E['R'], E['room'], E['land'], E['lamp']
    E['extra'] = dict(water=WATER, ledge=[[round(float(v), 2) for v in s] for s in E['LEDGE']])
    outward = E['outward']
    glow = []
    def L(x, y, z, col=WARM, e=55, r=0.12):
        lamp(x, y, z, col, e, r)
    def lantern(x, y, rot, k=1.0, e=70):
        put('lan', x, y, rot, k); c, s = math.cos(-rot), math.sin(-rot)
        L(x + 0.68 * k * c, y - 0.68 * k * s - 0.25, 2.0 * k, e=e)
    def low(x, y, k=1.0, e=34):
        put('slan', x, y, R.uniform(-0.3, 0.3), k); L(x, y + 0.42, 0.9 * k, e=e)
    for l, Ln in E['edge']:
        if Ln < 6:
            continue
        n = max(3, int(round(Ln / 1.52)))
        p, _ = E['even'](l, Ln / n, 1)
        n = len(p); no = outward(p)
        for i in range(n):
            a, b = p[i], p[(i + 1) % n]
            m = (a + b) / 2; d = b - a; w = float(np.hypot(*d)); rot = math.atan2(d[1], d[0])
            o = (no[i] + no[(i + 1) % n]) / 2
            q = m + o * 1.5
            garden = land(np.array([q[0]]), np.array([q[1]]))[0] > 0.15
            h = (math.sin(m[0] * 1.3 + m[1] * 1.9) + math.sin(m[0] * 0.51 - m[1] * 0.8)) * 0.5
            base = abs(m[0]) > 33
            if garden and not base:
                if h > 0.15:
                    put('fern', *(m + o * 0.35), R.uniform(0, 6), 0.95 + 0.2 * h)
                    put('fern', *(m + o * 0.55 + d * 0.4), R.uniform(0, 6), 0.8)
                else:
                    put('kerb', *m, rot, (w / 1.52, 1, 1))
            elif h > 0.72 and not base:
                put('rubs', *(m + o * 0.1), rot, 1.1)
            elif base or h > -0.10:
                put('kerb', *m, rot, (w / 1.52, 1, 1))
            else:
                put('rail', *(m + o * 0.06), rot, (w / 1.52, 1, 1))
            t0 = p[i] - p[i - 1]; bend = abs(math.atan2(d[0] * t0[1] - d[1] * t0[0], d @ t0))
            if (i % 6 == 0 or bend > 0.55) and h < 0.6:
                put('post', *a, rot)
    # stones inside the paths
    put('spire', -17.2, -12.6, 0.3, 0.82); put('spire', 17.2, 12.6, 0.3, 0.42) ; put('pot', -28, 12.4, 0, 1.25); put('pot', 28, -12.4, 0, 1.25)
    # gardens between lane and wild
    for s in (1, -1):
        far = s == 1
        for x, y, n, k in ((-32.6, -9.0, 'willow', 1.0), (-29.0, -9.4, 'pot', 1.2), (-30.8, -8.0, 'fern', 1.2), (-28.0, -8.4, 'fern', 1.1), (-18.6, -8.6, 'willow', 0.92), (-19.8, -7.6, 'fern', 1.1), (-17.4, -8.0, 'fern', 1.0), (-5.5, -8.9, 'shrine', 0.62)):
            if not far:
                n = {'willow': 'pot', 'shrine': 'pot'}.get(n, n); k = min(k, 1.15)
            put(n, x * s, y * s, 0 if n in ('shrine',) else R.uniform(0, 6), k)
            if n == 'shrine':
                L(x * s, y * s + 0.2, 1.0, TEAL, 26); 
        for x, y, n, k in ((-31.0, 8.0, 'crate', 1.1), (-28.2, 7.9, 'fern', 1.1), (-29.6, 8.2, 'fern', 1.0), (-8.8, 8.8, 'pot', 1.15), (-6.2, 9.2, 'crate', 1.0), (-7.5, 9.0, 'fern', 1.2), (-5.0, 8.8, 'fern', 0.9)):
            if not far and n == 'crate' and x > -20:
                n = 'willow'; k = 0.95
            put(n, x * s, y * s, R.uniform(-0.5, 0.5), k)
    low(-30.2, 7.4); lantern(30.2, -7.6, 0.2); lantern(-7.4, -7.0, 0.1, 0.95) if False else None; low(-7.0, 8.2); lantern(7.2, -8.4, 3.0)
    lantern(-20.6, -7.4, 0.1); low(20.4, 7.2); low(18.2, 9.2, 0.9)
    lantern(-33.8, -8.8, 0.0); low(33.4, 8.2)
    # the far rim: the town
    put('house', -20.8, -20.6, 0.10, 1.0); L(-21.6, -18.9, 1.7, e=95); L(-19.8, -18.9, 1.7, e=60)
    put('bell', -16.0, -19.2, -0.12, 0.92); lantern(-13.4, -18.0, 0.2, 1.0)
    put('gate', 17.8, -21.2, 0, 1.0); L(15.8, -20.0, 3.0, e=70); L(19.9, -20.0, 3.0, e=70); L(17.8, -20.6, 3.8, TEAL, 40)
    put('willow', 22.6, -20.8, 1, 1.05); put('willow', 13.2, -21.2, 2, 0.95); lantern(21.4, -19.6, 2.9); put('fern', 14.6, -19.6, 0, 1.2); put('fern', 21.6, -21.0, 1, 1.2)
    put('willow', -35.2, -17.2, 1, 1.0); put('shrine', 35.0, -15.2, -0.1, 0.8); L(35.0, -14.7, 1.3, TEAL, 40); L(34.2, -14.2, 1.6, e=30)
    put('carp', -0.55, -22.2, 0.0, 1.28, z=-0.1); L(1.2, -20.8, 2.8, TEAL, 70); lantern(-3.7, -20.8, 0.1); lantern(3.9, -20.6, 3.0); put('fern', -2.6, -20.6, 0, 1.1); put('fern', 2.8, -21.8, 1, 1.2)
    # the near rim of the lower pit
    low(-3.4, 20.0) ; low(3.4, 20.0)
    # homes
    for s in (1, -1):
        put('dais', -45.6 * s, 0, 0, 1.0); put('moon', -51.0 * s, 0, -PI / 2 * s, 1.0); L(-49.7 * s, 0, 2.6, (0.55, 0.75, 1.0), 120, 0.6)
        for y in (-5.4, 5.4):
            put('ban', -49.0 * s, y, 0, 1.0) if y < 0 else put('pot', -48.6 * s, y, 0, 1.2)
        lantern(-45.0 * s, -7.8, 0 if s == 1 else PI, 1.0); lantern(-34.0 * s, -6.5, 0 if s == 1 else PI, 1.0)
        low(-45.2 * s, 7.9, 1.0, 40); low(-33.8 * s, 6.4, 1.0, 40)
        put('willow', -41.0 * s, -8.9, s, 0.95); put('pot', -41.2 * s, 8.7, 0, 1.2)
    for x, y in ((-10.0, -5.9), (22.0, -5.9), (6.8, -5.9)):
        lantern(x, y, 0.0 if x < 0 else PI, 0.95, 62)
    for x, y in ((10.0, 5.9), (-22.6, 5.9), (-6.8, 5.9)):
        low(x, y, 1.0)
    for x, y in ((4.9, -17.8), (-4.9, -17.8)):
        lantern(x, y, PI if x > 0 else 0, 1.0)
    for x, y in ((4.9, 17.6), (-4.9, 17.6), (-13.6, 18.4), (13.4, 15.6), (-24.0, 15.6), (24.2, 9.8)):
        if -1.2 < room(np.array([x]), np.array([y]))[0] < 0.4:
            low(x, y, 1.0)
    for x, y in ((-27.0, -18.4), (-9.4, -15.6), (9.6, -18.8), (25.6, -8.6), (24.2, -17.2)):
        if room(np.array([x]), np.array([y]))[0] < 0.4 and land(np.array([x]), np.array([y]))[0] > -0.5:
            lantern(x, y, 0.2)
    # what drifts on the water
    def wet_(x, y, m=0.9):
        return land(np.array([x]), np.array([y]))[0] < -m
    n_ = dict(pads=0, reed=0, flan=0); cap_ = dict(pads=78, reed=46, flan=34); got = []
    for i in range(9000):
        x, y = R.uniform(-54, 54), R.uniform(-25, 25)
        if not wet_(x, y, 0.7):
            continue
        near = not wet_(x, y, 2.6)
        # lilies gather in patches
        patch = math.sin(x * 0.45 + 1.0) * math.sin(y * 0.52 + x * 0.12) + 0.4 * math.sin(x * 0.17 - y * 0.3)
        t = R.random()
        n = 'reed' if near and patch < -0.15 else 'pads' if patch > (0.05 if near else 0.55) else 'flan' if t < 0.06 else None
        if not n or n_[n] >= cap_[n] or any((x - a) ** 2 + (y - b) ** 2 < (2.0 if n == 'pads' else 0.8) for a, b in got):
            continue
        n_[n] += 1; got.append((x, y))
        if n == 'pads':
            put('pads', x, y, R.uniform(0, 6), R.uniform(0.7, 1.15), z=WATER + 0.02)
            for _ in range(R.choice((0, 1, 1, 2))):
                put('lotus', x + R.uniform(-0.8, 0.8), y + R.uniform(-0.8, 0.8), R.uniform(0, 6), R.uniform(0.7, 1.15), z=WATER + 0.06)
        elif n == 'reed':
            put('reed', x, y, R.uniform(0, 6), R.uniform(0.75, 1.05), z=WATER - 0.12)
        else:
            put('flan', x, y, R.uniform(0, 6), R.uniform(0.8, 1.1), z=WATER + 0.02)
            if R.random() < 0.4:
                L(x, y + 0.2, WATER + 0.5, e=10)
    for x, y, rot in ((-9.4, -7.4, 0.5), (12.6, 9.0, 2.6), (-37.0, 12.0, 1.0), (37.6, -10.2, 2.0), (-14.8, 8.6, 0.2), (22.8, -10.0, 1.2), (28, 18.4, 0.3), (-29.5, -20.5, 0.4)):
        if wet_(x, y, 0.6):
            put('boat', x, y, rot, 0.95, z=WATER - 0.12); L(x, y + 0.3, 0.25, e=16)
    for x, y, s_ in ((-30.5, -22.5, 0.9), (30.0, -21.5, 1.0), (8.5, -23.0, 0.8), (-9.5, -23.5, 0.85), (44, -17, 1.0), (-45, -17.5, 0.95)):
        put('spire', x, y, 0.4, s_, z=WATER - 0.2); L(x, y + 0.9, 0.8, e=40)
    for x, y in ((-27.4, -21.6), (26.6, -23.0), (38.0, -20.0)):
        put('house', x, y, R.uniform(-0.3, 0.3), 0.9, z=-0.75); L(x - 0.6, y + 1.5, 0.8, e=70)
    for i in range(34):
        x, y = R.uniform(-34, 34), R.uniform(-17, 17)
        rm = room(np.array([x]), np.array([y]))[0]
        if 0.05 < rm < 0.5:
            put('rubs', x, y, R.uniform(0, 6), R.uniform(0.6, 1.0))


BUDGET = dict(kerb=130, rail=330, post=300, slan=420, lan=900, flan=420, lotus=560, pads=640, reed=520, shrine=2600, house=3000, bell=2200, gate=2600, carp=3000, boat=1000, pot=900, crate=620, willow=1700, ban=620, rub=360, rubs=110, fern=420, dais=900, moon=2600, stair=300, spire=1100)
