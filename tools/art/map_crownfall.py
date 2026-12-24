"""Crownfall: a broken palace above the clouds, at sunrise."""
from mapkit import *

LEDGES = [
    (-32.5, -8.4, -23.5, -8.2, 2.5), (-5.4, -7.8, -4.6, -9.4, 1.9), (-31, 8.6, -25, 8.8, 2.4), (-16.6, 8.4, -13.0, 8.2, 2.5),
    (-50.5, -3, -50.5, 3, 2.6), (-49.5, 0, -43, 0, 9.2),
]
# only on the far side, where nothing tall can stand in the way
LEDGES1 = [(-22, -19.0, -11.5, -18.6, 1.7), (22.5, -18.9, 12, -18.4, 1.7), (-3.4, -21.4, 3.4, -21.4, 2.6), (-33.5, -14.4, -30, -16.2, 1.6), (33.5, -14.8, 30, -16.4, 1.6), (-2.6, 21.0, 2.6, 21.0, 1.4)]
CLIFF = [(0, 0, 0), (0.09, -0.05, 0), (0.09, -0.14, 0), (0.03, -0.20, 0), (0.05, -0.34, 0), (-0.02, -0.42, 0), (-0.05, -0.47, 0), (-0.05, -1.70, 0), (0.05, -1.95, 0.35), (-0.15, -2.9, 0.6), (-0.10, -4.0, 0.8), (-0.7, -5.4, 0.9), (-1.2, -7.6, 1.0)]
LIGHT = dict(sun=(-0.62, -0.46, 0.78), suncol=(1.0, 0.80, 0.56), skyk=0.62, sky=[(0.0, (0.95, 0.72, 0.62)), (0.46, (1.0, 0.80, 0.66)), (0.56, (0.86, 0.76, 0.86)), (1.0, (0.42, 0.58, 0.95))], floor=(-12, (0.95, 0.85, 0.82)))


def mats():
    G = {}
    G['m'] = stone('marble', '#e8dfcf', '#b3a893', rgh=0.38, scale=0.55, crack=0.5, wear=0.5, wearcol='#fff6e4')
    G['w'] = stone('worn', '#d5c6ab', '#978a74', rgh=0.62, scale=0.8, crack=0.9, wear=0.6, wearcol='#f4e8cf')
    G['mm'] = stone('mossy', '#d9ccb4', '#9a8f79', moss=('#7d8f3c', 0.62), rgh=0.6, scale=0.8, crack=0.8, wear=0.5)
    G['g'] = gold('gold', '#e2a93c')
    G['gd'] = gold('goldd', '#b27a22')
    G['r'] = stone('rock', '#c0ad8d', '#75674f', moss=('#6f8434', 0.72), rgh=0.85, scale=0.5, crack=1.0)
    G['lf'] = plain('leaf', '#84a53a', rgh=0.62, wear=0.5, wearcol='#d2de78', ao=0.8, top=0.3)
    G['ld'] = plain('leafd', '#46632a', rgh=0.8, ao=0.9, top=0.2)
    G['cy'] = plain('cyp', '#5f8a48', rgh=0.66, wear=0.4, wearcol='#a9c565', ao=0.8, top=0.3)
    G['bl'] = plain('bloom', '#f7a9ae', rgh=0.62, wear=0.6, wearcol='#fff2ea', ao=0.45, top=0.35)
    G['bc'] = plain('bloomc', '#d9767f', rgh=0.8, ao=0.5, top=0.3)
    G['bw'] = plain('bloomw', '#ffe9c8', rgh=0.62, ao=0.6, top=0.2)
    G['bk'] = wood('bark', '#7a5c43', '#3d2a1d', scale=1.4)
    G['cl'] = cloth('banner', '#2c4a7c', None, folds=0.6, wear=0.2, stain=0.3)
    G['fi'] = plain('fire', '#ffb04a', rgh=0.4, emi=1.0)
    G['wa'] = plain('water', '#8fd8e8', rgh=0.06, emi=0.25)
    return G


g = {}


def need():
    if 'marble' not in MATS_SEEN:
        g.update(mats()); MATS_SEEN.add('marble')


MATS_SEEN = set()


def P(fn):
    def q():
        need(); fn()
    return q


def baluster(x, z0, h, mat, n=8):
    lathe([(0.075, z0), (0.075, z0 + 0.05), (0.042, z0 + 0.09), (0.082, z0 + h * 0.36), (0.040, z0 + h * 0.70), (0.052, z0 + h * 0.80), (0.072, z0 + h - 0.04), (0.072, z0 + h)], mat, n=n, bone='hips', c=(x, 0, 0))


def bal():
    box((0, 0, 0.09), (1.52, 0.34, 0.18), g['m'], bevel=0.025)
    for i in range(4):
        baluster(-0.57 + i * 0.38, 0.18, 0.50, g['m'])
    box((0, 0, 0.735), (1.54, 0.30, 0.11), g['m'], bevel=0.03)
    box((0, 0, 0.805), (1.54, 0.13, 0.05), g['g'], bevel=0.015)


def balb():
    box((-0.05, 0, 0.09), (1.40, 0.34, 0.18), g['w'], bevel=0.03)
    baluster(-0.57, 0.18, 0.50, g['m']); baluster(-0.19, 0.18, 0.50, g['m'])
    box((-0.44, 0, 0.735), (0.70, 0.30, 0.11), g['w'], bevel=0.03, rot=Matrix.Rotation(0.05, 3, 'Y'))
    lathe([(0.075, 0.18), (0.075, 0.23), (0.042, 0.27), (0.082, 0.36), (0.05, 0.42), (0.0, 0.44)], g['w'], n=8, bone='hips', c=(0.19, 0, 0))
    shard((0.55, 0.05, 0.24), 0.15, g['w'], 3); shard((0.35, -0.28, 0.07), 0.11, g['w'], 5)


def post():
    box((0, 0, 0.10), (0.50, 0.50, 0.20), g['m'], bevel=0.03)
    box((0, 0, 0.55), (0.38, 0.38, 0.72), g['m'], bevel=0.025)
    for a in range(4):
        box((0, 0, 0.55), (0.24, 0.395, 0.50), g['gd'], bevel=0.02, rot=Matrix.Rotation(a * PI / 2, 3, 'Z')) if a < 2 else None
    box((0, 0, 0.95), (0.52, 0.52, 0.10), g['m'], bevel=0.03)
    lathe([(0.10, 1.0), (0.13, 1.03), (0.05, 1.08), (0.16, 1.20), (0.17, 1.27), (0.12, 1.38), (0.03, 1.44), (0.0, 1.50)], g['g'], n=14, bone='hips')


def shaft(z0, h, r, mat, n=20, broken=0, seed=1, taper=0.86):
    rn = random.Random(seed)
    jag = [rn.uniform(-0.28, 0.10) for _ in range(n * 2)]
    m = 7
    def fn(a, t):
        k = int(round(a / TAU * n * 2)) % (n * 2)
        s = 1.0 if k % 2 else 0.90
        return (s, jag[k // 2 * 2] * broken * max(0, t * 1.4 - 0.4))
    prof = [(r * lerp(1, taper, i / m) * (1 + 0.03 * math.sin(i / m * PI)), z0 + h * i / m) for i in range(m + 1)]
    if broken:
        prof.append((r * 0.55, z0 + h - 0.05)); prof.append((0.0, z0 + h - 0.12))
    lathe(prof, mat, n=n * 2, bone='hips', fn=fn)


def colbase(mat, r=0.42):
    box((0, 0, 0.11), (r * 2.7, r * 2.7, 0.22), mat, bevel=0.035)
    lathe([(r * 1.28, 0.22), (r * 1.34, 0.28), (r * 1.28, 0.35), (r * 1.08, 0.38), (r * 1.08, 0.42), (r * 1.18, 0.47), (r * 1.08, 0.53), (r, 0.56)], mat, n=20, bone='hips')
    lathe([(r * 1.10, 0.375), (r * 1.13, 0.40), (r * 1.10, 0.425)], g['g'], n=20, bone='hips')


def capital(z, r, mat):
    lathe([(r, z), (r * 1.08, z + 0.05), (r * 1.0, z + 0.09), (r * 1.15, z + 0.30), (r * 1.5, z + 0.50)], mat, n=20, bone='hips')
    for i in range(8):
        a = TAU * i / 8
        d = Vector((math.cos(a), math.sin(a), 0))
        b = Vector((-d.y, d.x, 0))
        V = []
        for t, o, w in ((0, 1.02, 0.17), (0.4, 1.10, 0.20), (0.8, 1.34, 0.14), (1.0, 1.52, 0.05), (0.92, 1.62, 0.02)):
            for s in (-1, 0, 1):
                V.append(d * r * (o + (0.05 if s == 0 else 0)) + b * s * w * r / 0.42 + Vector((0, 0, z + 0.06 + 0.42 * t)))
        F = [(j * 3 + k, j * 3 + k + 1, j * 3 + k + 4, j * 3 + k + 3) for j in range(4) for k in range(2)]
        part(V, F, g['g'], solid=0.02, angle=70)
    box((0, 0, z + 0.57), (r * 3.0, r * 3.0, 0.14), mat, bevel=0.03)


def col():
    colbase(g['m']); shaft(0.56, 3.5, 0.40, g['m']); capital(4.06, 0.34, g['m'])
    band((0, 0, 1.35), (0.405, 0.405), 0.10, 0.03, g['g'], bone='hips', n=24)


def colb():
    colbase(g['mm']); shaft(0.56, 1.5, 0.40, g['w'], broken=1, seed=4)
    shard((0.75, -0.35, 0.16), 0.26, g['w'], 8); shard((-0.62, -0.5, 0.10), 0.17, g['w'], 9)


def colf():
    M = Matrix.Translation((0, 0, 0.37)) @ Matrix.Rotation(PI / 2, 4, 'Y')
    n0 = len(PARTS)
    shaft(-1.5, 1.9, 0.39, g['w'], broken=1, seed=6); shaft(0.62, 0.85, 0.37, g['mm'], broken=0.6, seed=7)
    for o in PARTS[n0:]:
        o.data.transform(M)
    shard((0.52, 0.25, 0.12), 0.2, g['w'], 2); shard((1.75, -0.2, 0.13), 0.24, g['w'], 12); shard((0.45, -0.42, 0.08), 0.14, g['w'], 13)


def arch():
    for s in (-1, 1):
        n0 = len(PARTS)
        colbase(g['m'], 0.36); shaft(0.5, 2.7, 0.34, g['m'], n=16); capital(3.2, 0.29, g['m'])
        for o in PARTS[n0:]:
            o.data.transform(Matrix.Translation((s * 1.75, 0, 0)))
    n = 15
    for i in range(n):
        if i in (9, 10):
            continue
        a0, a1 = PI * (1 - i / n), PI * (1 - (i + 1) / n)
        mid = (a0 + a1) / 2
        r = 1.75
        big = i == n // 2
        c = Vector((math.cos(mid) * r, 0, 3.85 + math.sin(mid) * r))
        box(c, (0.40 if not big else 0.46, 0.62 if not big else 0.74, 0.46 if not big else 0.62), g['m'] if not big else g['g'], bevel=0.03, taper=0.9, rot=Matrix.Rotation(PI / 2 - mid, 3, 'Y'))
    shard((0.8, 0.1, 0.2), 0.3, g['w'], 21); shard((1.1, -0.5, 0.12), 0.18, g['w'], 22)


def sunstatue():
    box((0, 0, 0.14), (1.5, 1.5, 0.28), g['m'], bevel=0.04); box((0, 0, 0.62), (1.05, 1.05, 0.70), g['m'], bevel=0.03)
    box((0, 0, 0.62), (0.70, 1.07, 0.46), g['gd'], bevel=0.02); box((0, 0, 1.02), (1.25, 1.25, 0.12), g['m'], bevel=0.035)
    lathe([(0.30, 1.08), (0.16, 1.25), (0.13, 1.5), (0.20, 1.62), (0.10, 1.70)], g['g'], n=16, bone='hips')
    c = Vector((0, 0, 2.55))
    band((0, 0, 0), (0.62, 0.62), 0.14, 0.09, g['g'], bone='hips', n=36, M=Matrix.Translation(c) @ Matrix.Rotation(PI / 2, 4, 'X'))
    ball(c, (0.40, 0.16, 0.40), g['m'], n=24, m=12, bone='hips')
    for i in range(16):
        a = TAU * i / 16
        d = Vector((math.cos(a), 0, math.sin(a)))
        L = 0.52 if i % 2 == 0 else 0.30
        spike(tuple(c + d * 0.66), tuple(d), L, 0.17, 0.05, g['g'], bone='hips', steps=4)
    # wings
    for s in (-1, 1):
        for k in range(5):
            a = 0.15 + k * 0.24
            d = Vector((s * math.cos(a), 0.10, math.sin(a)))
            spike((s * 0.62, 0.05, 1.95 + k * 0.13), tuple(d), 0.95 - k * 0.09, 0.22, 0.05, g['m'], bone='hips', steps=5, curl=(0, 0, 0.12))


def urn():
    box((0, 0, 0.12), (0.66, 0.66, 0.24), g['m'], bevel=0.03)
    lathe([(0.16, 0.24), (0.20, 0.28), (0.10, 0.36), (0.12, 0.42), (0.34, 0.62), (0.40, 0.82), (0.36, 0.98), (0.30, 1.04), (0.42, 1.12), (0.44, 1.18), (0.34, 1.18), (0.30, 1.08)], g['m'], n=20, bone='hips')
    lathe([(0.402, 0.76), (0.425, 0.80), (0.402, 0.84)], g['g'], n=20, bone='hips'); lathe([(0.10, 0.36), (0.13, 0.385), (0.10, 0.41)], g['g'], n=14, bone='hips')
    leafage((0, 0, 1.30), (0.44, 0.44, 0.30), 70, 0.26, g['lf'], 3, core=g['ld'], sway=0)
    leafage((0, 0, 1.36), (0.44, 0.44, 0.30), 26, 0.15, g['bl'], 7, sway=0, wide=0.95, low=0.0)


def brazier():
    box((0, 0, 0.08), (0.60, 0.60, 0.16), g['m'], bevel=0.03)
    for i in range(3):
        a = TAU * i / 3 + 0.5
        tube([(math.cos(a) * 0.24, math.sin(a) * 0.24, 0.16), (math.cos(a) * 0.10, math.sin(a) * 0.10, 0.62), (math.cos(a) * 0.30, math.sin(a) * 0.30, 1.12)], 0.028, g['gd'], n=6, steps=8, bone='hips')
    lathe([(0.0, 0.92), (0.16, 0.95), (0.34, 1.08), (0.40, 1.22), (0.43, 1.24), (0.40, 1.27), (0.33, 1.22), (0.0, 1.16)], g['g'], n=20, bone='hips')
    for i in range(7):
        a = i * 2.4
        shard((math.cos(a) * 0.16 * (i > 0), math.sin(a) * 0.16 * (i > 0), 1.24), 0.10, g['fi'], i + 30, n=6, m=4)


def hedge():
    leafage((0, 0, 0.40), (0.82, 0.36, 0.42), 150, 0.22, g['lf'], 5, core=g['ld'], low=-0.75, sway=0)
    leafage((0, 0, 0.42), (0.82, 0.37, 0.42), 26, 0.12, g['bw'], 9, low=0.1, wide=0.95, sway=0)


def bush():
    leafage((0, 0, 0.42), (0.62, 0.58, 0.50), 130, 0.25, g['lf'], 11, core=g['ld'], low=-0.6, sway=0)
    leafage((0.45, 0.2, 0.30), (0.40, 0.38, 0.34), 60, 0.22, g['lf'], 12, core=g['ld'], low=-0.6, sway=0)
    leafage((0, 0, 0.44), (0.64, 0.60, 0.50), 34, 0.13, g['bl'], 13, low=0.0, wide=0.95, sway=0)


def cyp():
    tube([(0, 0, 0), (0.02, 0, 0.7)], 0.10, g['bk'], n=8, steps=4, bone='hips')
    leafage((0, 0, 1.15), (0.50, 0.50, 0.75), 120, 0.30, g['cy'], 21, core=g['ld'], low=-0.8, up=0.9, wide=0.4)
    leafage((0, 0, 2.15), (0.42, 0.42, 0.85), 110, 0.30, g['cy'], 22, core=g['ld'], low=-0.5, up=0.9, wide=0.4)
    leafage((0, 0, 3.10), (0.24, 0.24, 0.72), 60, 0.28, g['cy'], 23, core=g['ld'], low=-0.4, up=0.9, wide=0.4)


def tree():
    """An old cherry in full flower: crooked trunk, clouds of small petals with the light coming through."""
    tube([(0, 0, -0.05), (0.10, 0, 0.45), (-0.06, 0.02, 0.95), (0.16, 0.0, 1.55), (0.06, 0, 2.2)], lambda t: 0.21 * (1 - 0.6 * t) + 0.16 * max(0, 0.15 - t) / 0.15, g['bk'], n=11, steps=14, bone='hips')
    for a, l, z in ((2.9, 0.95, 0.95), (-0.15, 1.0, 1.35), (4.4, 0.75, 1.5), (1.5, 0.7, 1.6)):
        tube([(0.02, 0, z), (math.cos(a) * l * 0.55, math.sin(a) * l * 0.55, z + 0.42), (math.cos(a) * l, math.sin(a) * l * 0.9, z + 0.95)], lambda t: 0.095 * (1 - 0.65 * t), g['bk'], n=7, steps=7, bone='hips')
    cl = (((0.08, 0.0, 2.72), (0.72, 0.68, 0.40), 190), ((-0.92, 0.10, 2.10), (0.58, 0.54, 0.32), 130), ((1.00, -0.10, 2.40), (0.56, 0.54, 0.32), 130), ((-0.25, -0.72, 2.22), (0.52, 0.48, 0.28), 110), ((0.10, 0.72, 2.45), (0.50, 0.46, 0.28), 80), ((-0.55, 0.05, 2.62), (0.44, 0.42, 0.26), 80), ((0.62, -0.42, 2.72), (0.42, 0.40, 0.25), 80))
    for i, (c, r, n) in enumerate(cl):
        leafage(c, r, n, 0.175, g['bl'], 31 + i, core=g['bc'], low=-0.75, wide=0.78, up=0.25)
        leafage((c[0], c[1], c[2] + 0.03), tuple(q * 1.05 for q in r), max(18, n // 5), 0.13, g['bw'], 61 + i, low=0.05, wide=0.85, up=0.5)


def rub():
    for i, (x, y, r) in enumerate(((0, 0, 0.42), (0.55, 0.15, 0.30), (-0.42, 0.25, 0.26), (0.2, -0.45, 0.20), (-0.35, -0.30, 0.15), (0.78, -0.25, 0.13))):
        shard((x, y, r * 0.55), r, g['w'] if i % 2 else g['mm'], 40 + i, n=9, m=6)
    box((0.1, 0.32, 0.34), (0.7, 0.24, 0.2), g['m'], bevel=0.03, rot=Matrix.Rotation(0.5, 3, 'Y') @ Matrix.Rotation(0.5, 3, 'Z'))


def rubs():
    for i, (x, y, r) in enumerate(((0, 0, 0.17), (0.25, 0.12, 0.11), (-0.18, 0.2, 0.09), (0.1, -0.22, 0.08))):
        shard((x, y, r * 0.5), r, g['w'], 50 + i, n=7, m=5)


def ban():
    box((0, 0, 0.12), (0.5, 0.5, 0.24), g['m'], bevel=0.03)
    tube([(0, 0, 0.2), (0, 0, 4.0)], 0.045, g['gd'], n=8, steps=3, bone='hips')
    tube([(-0.62, 0, 3.55), (0.62, 0, 3.55)], 0.032, g['g'], n=8, steps=3, bone='hips')
    ball((0, 0, 4.08), 0.10, g['g'], n=12, m=8, bone='hips')
    for s in (-1, 1):
        ball((s * 0.64, 0, 3.55), 0.055, g['g'], n=8, m=6, bone='hips')
    def f(u, v):
        x = (u - 0.5) * 1.06
        y = -0.06 - 0.06 * math.sin(u * PI * 3 + v * 2) * (0.3 + v)
        z = 3.52 - v * 2.0 - (0.30 * (1 - abs(u - 0.5) * 2) if v > 0.95 else 0)
        return Vector((x, y, z))
    sheet(f, 12, 8, g['cl'], bone='hips', su=1.1, sv=2.1, solid=0.012, team=1)
    q = Vector((0, -0.17, 2.58))
    band((0, 0, 0), (0.27, 0.27), 0.04, 0.022, g['g'], bone='hips', n=24, M=Matrix.Translation(q) @ Matrix.Rotation(PI / 2, 4, 'X'), team=1)
    for i in range(12):
        a = TAU * i / 12; d = Vector((math.cos(a), 0, math.sin(a))); L = 0.15 if i % 2 else 0.09
        tube([tuple(q + d * 0.29), tuple(q + d * (0.29 + L))], lambda t: 0.030 * (1 - t) + 0.002, g['g'], n=5, steps=2, bone='hips', team=1)
    for i in range(3):
        tube([tuple(q + Vector(((i - 1) * 0.10, 0, -0.06))), tuple(q + Vector(((i - 1) * 0.15, 0, 0.13 if i == 1 else 0.09)))], lambda t: 0.045 * (1 - t) + 0.002, g['g'], n=6, steps=2, bone='hips', team=1)
    tube([tuple(q + Vector((-0.14, 0, -0.085))), tuple(q + Vector((0.14, 0, -0.085)))], 0.028, g['g'], n=6, steps=2, bone='hips', team=1)
    for s in (-1, 1):
        tube([(s * 0.50, -0.10, 3.50), (s * 0.505, -0.13, 2.8), (s * 0.50, -0.09, 2.1), (s * 0.505, -0.12, 1.55)], 0.016, g['g'], n=5, steps=8, bone='hips', team=1)
        tube([(s * 0.52, -0.02, 3.52), (s * 0.60, -0.05, 3.2), (s * 0.58, -0.05, 2.9)], 0.014, g['g'], n=5, steps=5, bone='hips', team=1); ball((s * 0.58, -0.05, 2.84), (0.035, 0.035, 0.06), g['g'], n=8, m=6, bone='hips', team=1)


def crown():
    """The crown the palace was named for, fallen and half sunk."""
    R = 2.35
    def wall(u, v):
        a = u * TAU
        r = R * (1.0 + 0.10 * v)
        return Vector((math.cos(a) * r, math.sin(a) * r, v * 0.95))
    sheet(wall, 72, 4, g['g'], bone='hips', su=R * TAU, sv=0.95, solid=0.14, angle=50)
    for z, r, w in ((0.10, 1.03, 0.10), (0.86, 1.115, 0.09)):
        tube([(math.cos(a) * R * r, math.sin(a) * R * r, z) for a in [TAU * i / 48 for i in range(49)]], w, g['gd'], n=8, steps=73, bone='hips', cap=(0, 0))
    for i in range(12):
        a = TAU * i / 12
        d = Vector((math.cos(a), math.sin(a), 0))
        big = i % 2 == 0
        ball(tuple(d * R * 1.09 + Vector((0, 0, 0.48))), (0.16, 0.16, 0.22) if big else (0.10, 0.10, 0.10), g['ru'] if big else g['m'], n=12, m=8, bone='hips')
        h = 1.55 if big else 0.85
        t = Vector((-d.y, d.x, 0))
        w = 0.52 if big else 0.36
        V = []
        for k in range(7):
            q = k / 6
            ww = w * (1 - q) ** 0.8 * (1 + 0.35 * math.sin(q * PI))
            for s in (-1, 0, 1):
                V.append(d * R * (1.10 + 0.16 * q * q) + t * ww * s + Vector((0, 0, 0.90 + h * q)) + d * (0.05 if s == 0 else 0))
        F = [(j * 3 + k, j * 3 + k + 1, j * 3 + k + 4, j * 3 + k + 3) for j in range(6) for k in range(2)]
        part(V, F, g['g'], solid=0.09, angle=60)
        ball(tuple(d * R * 1.26 + Vector((0, 0, 0.98 + h))), 0.15 if big else 0.10, g['m'] if big else g['g'], n=12, m=8, bone='hips')


def isle():
    def fn(d):
        k = 1 + 0.22 * math.sin(d.x * 5 + 1) * math.sin(d.y * 4 + d.z * 3) + 0.08 * math.sin(d.x * 13) * math.sin(d.y * 11)
        return Vector((k, k, k * (0.22 if d.z > 0 else 1.0)))
    ball((0, 0, 0), (1.5, 1.3, 1.9), g['r'], n=22, m=16, bone='hips', fn=fn, angle=38)
    leafage((0.25, 0.1, 0.5), (0.5, 0.45, 0.4), 60, 0.3, g['lf'], 71, core=g['ld'], sway=0)


def slab():
    box((0, 0, 0.0), (1.7, 1.2, 0.26), g['w'], bevel=0.05, rot=Matrix.Rotation(0.28, 3, 'X') @ Matrix.Rotation(0.12, 3, 'Y'))
    shard((0.95, -0.45, 0.10), 0.24, g['w'], 61); shard((-0.9, 0.4, 0.08), 0.18, g['w'], 62)


def dais():
    lathe([(3.05, 0.0), (3.05, 0.07), (3.0, 0.10), (2.72, 0.10), (2.70, 0.07), (2.70, 0.0)], g['m'], n=56, bone='hips')
    lathe([(2.92, 0.095), (2.90, 0.12), (2.84, 0.12), (2.82, 0.095)], g['g'], n=56, bone='hips')


def throne():
    for i, (w, d, h) in enumerate(((4.6, 2.6, 0.22), (3.8, 2.1, 0.22), (3.0, 1.6, 0.22))):
        box((0, 0.2, 0.11 + i * 0.22), (w, d, h), g['m'], bevel=0.035)
    z = 0.66
    box((0, 0.35, z + 0.35), (1.5, 1.0, 0.7), g['m'], bevel=0.05)
    box((0, 0.35, z + 0.74), (1.3, 0.9, 0.10), g['cl'], bevel=0.05, team=0)
    for s in (-1, 1):
        box((s * 0.80, 0.25, z + 0.62), (0.28, 1.1, 1.2), g['m'], bevel=0.05); lathe([(0.0, 0), (0.17, 0.04), (0.17, 0.16), (0.0, 0.30)], g['g'], n=12, bone='hips', c=(s * 0.80, -0.2, z + 1.2))
    box((0, 0.88, z + 1.5), (1.7, 0.30, 3.0), g['m'], bevel=0.05, taper=0.9)
    box((0, 0.74, z + 1.75), (1.15, 0.10, 1.9), g['gd'], bevel=0.03)
    c = Vector((0, 0.86, z + 3.35))
    for i in range(9):
        a = PI * i / 8
        d = Vector((math.cos(a), 0, math.sin(a)))
        spike(tuple(c + d * 0.42), tuple(d), 0.80 if i % 2 == 0 else 0.5, 0.24, 0.07, g['g'], bone='hips', steps=4)
    ball(tuple(c), (0.46, 0.2, 0.46), g['g'], n=22, m=12, bone='hips')


def crown_():
    g['ru'] = plain('ruby', '#b3122a', rgh=0.08, emi=0.15)
    crown()


PROPS = {k: P(f) for k, f in dict(bal=bal, balb=balb, post=post, col=col, colb=colb, colf=colf, arch=arch, sun=sunstatue, urn=urn, brazier=brazier, hedge=hedge, bush=bush, cyp=cyp, tree=tree, rub=rub, rubs=rubs, ban=ban, crown=crown_, isle=isle, slab=slab, dais=dais, throne=throne).items()}


def ground(X, Y, rm, ld, n1, n2, n3, cap, M):
    L = lanefield(X, Y)
    AX = np.abs(X)
    lane = ss(-0.35, 0.35, L + n2 * 0.25)
    w1 = 1 - lane
    grass = ss(-0.55, -0.85, rm + n2 * 0.10)
    grass = np.maximum(grass, ss(0.9, 1.5, n1 + n3 * 0.5 - rm * 0.18) * (1 - lane) * 0.95)
    for b in M['brush']:
        grass = np.maximum(grass, ss(0.75, 0.25, cap(X, Y, b) + n2 * 0.18))
    r = lambda x, y: np.sqrt((X - x) ** 2 + (Y - y) ** 2)
    mos = np.zeros_like(X)
    s = np.full_like(X, -9)
    # the lane's gold borders
    s = mx(s, border(X, Y, 4.2, 30.8, 4.86, 0.62, 0.86, KEY))
    # diamonds down the middle, every four steps
    u = (AX - 7.0) % 6.6 - 3.3
    dia = 0.42 - (np.abs(u) * 0.62 + np.abs(Y)) / 1.18
    s = mx(s, np.where((AX > 6) & (AX < 32), np.where(dia > 0.12, 0.05 - np.abs(dia - 0.20), np.minimum(dia, 0.045 - np.abs(dia - 0.045))), -9))
    # under the towers
    for tx in (13.4, 26.6):
        q = np.sqrt((AX - tx) ** 2 + Y ** 2)
        mos = np.maximum(mos, ss(3.05, 2.95, q))
        s = mx(s, 0.07 - np.abs(q - 3.05), 0.028 - np.abs(q - 3.32), ringrow(AX - tx, Y, 3.70, 20, 0.085), 0.05 - np.abs(q - 1.75))
        s = np.where(q < 3.85, mx(np.where(q < 2.98, -9, s), 0.07 - np.abs(q - 3.05), 0.028 - np.abs(q - 3.32), ringrow(AX - tx, Y, 3.70, 20, 0.085), 0.05 - np.abs(q - 1.75)), s)
    # the river's medallion: the old king's sun
    q = np.sqrt(X * X + Y * Y)
    mos = np.maximum(mos, ss(3.62, 3.52, q))
    st = mx(np.minimum(star(X, Y, 8, 1.15, 2.75), 0.07 - np.abs(star(X, Y, 8, 1.15, 2.75) - 0.07)), star(X, Y, 8, 0.55, 1.25, np.pi / 8), 0.075 - np.abs(q - 3.55), 0.03 - np.abs(q - 3.05), ringrow(X, Y, 3.30, 24, 0.075))
    s = np.where(q < 3.9, st, s)
    # the bases
    q = np.sqrt((AX - 40) ** 2 + Y ** 2)
    mos = np.maximum(mos, ss(5.55, 5.45, q) * ss(3.35, 3.45, q))
    st = mx(0.075 - np.abs(q - 5.52), 0.05 - np.abs(q - 3.4), 0.03 - np.abs(q - 5.85), ringrow(AX - 40, Y, 6.25, 32, 0.10), 0.03 - np.abs(q - 6.65))
    ray = np.minimum(star(AX - 40, Y, 16, 6.9, 7.9), q - 6.75)
    s = np.where(q < 8.2, mx(st, np.where(q > 6.7, ray, -9)), s)
    q = np.sqrt((AX - 45.6) ** 2 + Y ** 2)
    s = np.where(q < 2.9, mx(star(AX - 45.6, Y, 12, 1.1, 2.4), 0.05 - np.abs(q - 2.55)), s); mos = np.where(q < 2.7, 0, mos)
    # the two pits
    for py in (-15, 15):
        q = r(0, py)
        mos = np.maximum(mos, ss(3.4, 3.3, q) * ss(1.55, 1.65, q)); w1 = w1 * ss(4.0, 4.4, q); grass = grass * ss(3.4, 4.1, q)
        s = np.where(q < 4.2, mx(0.06 - np.abs(q - 3.38), 0.05 - np.abs(q - 1.6), 0.03 - np.abs(q - 3.72), star(X, Y - py, 8, 0.45, 1.4), ringrow(X, Y - py, 3.95, 28, 0.07)), s)
    # camps wear a circle into the court
    for cx, cy, k in M['camps']:
        q = r(cx, cy); s = np.where(q < 2.6, mx(0.045 - np.abs(q - 2.1), ringrow(X - cx, Y - cy, 2.32, 14, 0.06)), s); grass = grass * ss(1.7, 2.5, q)
    # worn away in places
    s = s - ss(0.9, 2.1, n1 * 0.7 + n3 * 0.7) * 0.030
    s = np.where(rm < -0.1, -9, s)
    mos = mos * (1 - ss(1.3, 1.9, n1))
    w3 = mos; w2 = grass * (1 - w3); w1 = w1 * (1 - w2) * (1 - w3)
    wet = np.clip(0.5 + n3 * 0.2, 0, 1)
    return w1, w2, w3, np.maximum(s, -0.5), wet


def layout(E):
    put, R, room, land, lamp = E['put'], E['R'], E['room'], E['land'], E['lamp']
    outward = E['outward']
    fire = (1.0, 0.55, 0.22)
    # ---- the balustrade round everything you could fall from, hedges where there is garden behind
    for l, L in E['edge']:
        if L < 6:  # the rocks you walk round: broken columns and statues
            c = l.mean(0)
            continue
        n = max(3, int(round(L / 1.52)))
        p, _ = E['even'](l, L / n, 1)
        n = len(p); no = outward(p)
        k = 0
        for i in range(n):
            a, b = p[i], p[(i + 1) % n]
            m = (a + b) / 2; d = b - a; w = float(np.hypot(*d)); rot = math.atan2(d[1], d[0])
            o = (no[i] + no[(i + 1) % n]) / 2
            q = m + o * 1.5
            garden = land(np.array([q[0]]), np.array([q[1]]))[0] > 0.15
            h = (math.sin(m[0] * 1.7 + m[1] * 2.3) + math.sin(m[0] * 0.61 - m[1] * 0.9)) * 0.5
            base = abs(m[0]) > 33
            if garden and not base:
                if h > -0.62:
                    put('hedge', *(m + o * 0.30), rot, (w / 1.52, 1.0, 0.92 + 0.12 * h))
                else:
                    put('bal', *m, rot, (w / 1.52, 1, 1))
            else:
                if h > 0.70 and not base:
                    if k % 2:
                        put('rubs', *(m + o * 0.1), rot, 1.1)
                    k += 1
                elif h > 0.52 and not base:
                    put('balb', *m, rot, (w / 1.52, 1, 1))
                else:
                    put('bal', *m, rot, (w / 1.52, 1, 1))
            t0 = p[i] - p[i - 1]; bend = abs(math.atan2(d[0] * t0[1] - d[1] * t0[0], d @ t0))
            if (i % 5 == 0 or bend > 0.55) and h < 0.5:
                put('post', *a, rot)
    # ---- the stones inside the paths
    put('colb', -15.6, -13.2, 0.4, 1.15); put('colb', 15.6, 13.2, 2.1, 1.1)
    put('urn', -26.5, 9.6, 0, 1.25); put('urn', 26.5, -9.6, 0, 1.25)
    # ---- gardens between the lane and the wild
    for s in (1, -1):
        far = s == 1  # this one is on the far side of the lane
        for x, y, n, k in ((-31.8, -8.6, 'tree', 1.05), (-28.2, -8.2, 'cyp', 0.95), (-25.0, -8.4, 'tree', 0.9), (-23.0, -8.0, 'bush', 1.0), (-29.9, -8.9, 'bush', 1.1), (-26.6, -7.6, 'bush', 0.9)):
            if s == -1 and n in ('tree', 'cyp'):  # near side: keep it low, the player stands behind it
                n = 'bush' if n == 'tree' else 'urn'; k = 1.15
            put(n, x * s, y * s, R.uniform(0, 6), k)
        for x, y, n, k in ((-30.2, 8.8, 'bush', 1.2), (-28.0, 8.6, 'urn', 1.15), (-25.8, 8.9, 'bush', 1.15), (-15.6, 8.5, 'bush', 1.2), (-13.4, 8.2, 'sun', 0.92), (-17.4, 8.2, 'bush', 0.9)):
            if s == -1:
                n = {'bush': 'tree', 'urn': 'cyp', 'sun': 'sun'}[n]; k *= 0.85
            put(n, x * s, y * s, 0 if n == 'sun' else R.uniform(0, 6), k)
        put('sun' if s == 1 else 'urn', -5.0 * s, -8.6 * s, 0, 0.95 if s == 1 else 1.3)
        put('bush', -5.4 * s, -7.0 * s, 1, 0.8); put('bush', -4.4 * s, -10.2 * s, 2, 0.8)
    # ---- the far rim: what is left of the palace
    for x in (-21.6, -18.6, -15.4, -12.4):
        put('col' if x not in (-15.4,) else 'colb', x, -19.0, R.uniform(0, 6), 1.0)
    put('arch', 17.0, -18.9, 0, 1.0); put('col', 21.8, -19.0, 0, 1.0); put('colb', 12.6, -18.6, 1, 1.05)
    put('cyp', -20.1, -19.4, 1, 1.0); put('cyp', -13.9, -19.2, 2, 0.95); put('cyp', 14.2, -19.2, 2, 0.95); put('cyp', 19.9, -19.4, 3, 1.05)
    put('bush', -17.0, -18.7, 0, 1.1); put('bush', 20.9, -18.2, 0, 1.0)
    put('tree', -32.4, -15.6, 1, 1.05); put('tree', 32.6, -16.0, 2, 1.05); put('rub', -30.6, -16.4, 0, 1.0); put('rub', 30.6, -16.6, 2, 1.0)
    # ---- the fallen crown, over the great pit
    put('crown', 0.1, -22.3, 0.35, 1.0, z=-0.35, tilt=-0.30, tx=0.12)
    put('rub', -3.6, -21.0, 1, 1.1); put('rub', 3.9, -20.8, 3, 1.0); put('rubs', -2.4, -19.9, 0, 1.2); put('slab', 4.7, -22.2, 0.6, 1.0, z=0.1)
    put('colf', -0.2, 20.9, 0.12, 0.95); put('bush', 2.9, 21.0, 0, 0.9); put('bush', -3.0, 21.1, 2, 0.9)
    # ---- both homes
    for s in (1, -1):
        put('dais', -45.6 * s, 0, 0, 1.0)
        put('throne', -51.3 * s, 0, -PI / 2 * s, 1.0)
        for y in (-5.2, 5.2):
            put('ban', -49.0 * s, y, -0.35 * s if s == 1 else 0.35, 1.0)
            lamp(-45.9 * s, y * 1.5, 1.7, fire, 60)
            put('brazier', -45.9 * s, y * 1.5, 0, 1.1)
        for y in (-7.9, 7.9):
            put('col' if y < 0 else 'colb', -42.4 * s, y * 1.10, 0, 1.0)
        put('col', -47.6 * s, -7.2, 0, 1.0); put('urn', -47.4 * s, 7.4, 0, 1.2)
        put('brazier', -33.4 * s, -6.35, 0, 1.0); lamp(-33.4 * s, -6.35, 1.6, fire, 50)
        put('brazier', -33.4 * s, 6.35, 0, 1.0); lamp(-33.4 * s, 6.35, 1.6, fire, 50)
    for x, y in ((-20.0, -5.9), (20.0, 5.9), (6.6, -5.95), (-6.6, 5.95)):
        put('ban' if y < 0 else 'urn', x, y, 0, 0.95)
    for x, y in ((4.6, -18.0), (-4.6, -18.0), (4.6, 18.0), (-4.6, 18.0)):
        put('brazier', x, y * 1.02, 0, 1.0); lamp(x, y * 1.02, 1.6, fire, 50)
    # rubble where people fought before
    for i in range(46):
        x, y = R.uniform(-34, 34), R.uniform(-17, 17)
        rm = room(np.array([x]), np.array([y]))[0]
        if 0.05 < rm < 0.55:
            put('rubs', x, y, R.uniform(0, 6), R.uniform(0.6, 1.0))
    # islands adrift below
    for x, y, z, k in ((-13.8, -8.4, -3.2, 0.75), (13.8, 8.0, -4.0, 0.7), (-8.0, 8.2, -3.6, 0.8), (8.2, -8.0, -3.0, 0.7), (-26, -20.5, -4.5, 1.6), (27, -21, -5, 1.8), (9, -23, -4, 1.3), (-9.5, -24, -5, 1.5), (-37, -15, -4, 1.5), (38, -15, -4.5, 1.6), (-24, 21, -5, 1.6), (22, 21.5, -4.2, 1.4), (6, 25, -5, 1.6), (-10, 24, -5.5, 1.8), (-40, 16, -5, 1.7), (41, 15, -4.6, 1.5), (-55, -9, -4, 1.4), (55, 9, -4.4, 1.4)):
        put('isle', x, y, R.uniform(0, 6), k, z=z)


BUDGET = dict(bal=330, balb=360, post=300, col=1200, colb=900, colf=1000, arch=2400, sun=1700, urn=800, brazier=560, hedge=460, bush=760, cyp=1200, rub=420, rubs=120, ban=1300, crown=5200, isle=700, dais=700, throne=1500, tree=4200)
