"""Rootwild: an old fortress the trees took back, high among the crowns after rain."""
from mapkit import *

LEDGES = [
    (-32.5, -8.8, -28.0, -9.2, 2.4), (-19.5, -8.4, -17.4, -8.6, 2.3), (-5.8, -8.0, -5.2, -9.2, 1.8), (-31.5, 8.0, -27.5, 8.2, 2.0), (-9.8, 8.8, -5.4, 9.2, 2.3),
    (-50.5, -3, -50.5, 3, 2.5), (-49.5, 0, -43, 0, 9.4),
]
LEDGES1 = [(-25, -20.4, -13.0, -19.0, 2.2), (24.5, -20.4, 12.0, -20.6, 2.3), (-4.2, -21.8, 4.2, -21.8, 2.8), (-37.5, -15.6, -33, -18.0, 2.0), (37.0, -14.2, 33.5, -16.0, 1.9)]
CLIFF = [(0, 0, 0), (0.12, -0.05, 0.02), (0.16, -0.22, 0.05), (0.06, -0.55, 0.12), (0.10, -1.2, 0.28), (-0.10, -2.2, 0.45), (-0.30, -3.6, 0.6), (-0.60, -5.6, 0.8), (-1.10, -9.0, 1.0)]
LIGHT = dict(sun=(0.42, -0.40, 0.80), suncol=(1.0, 0.94, 0.70), skyk=0.85, sky=[(0.0, (0.08, 0.13, 0.06)), (0.50, (0.42, 0.52, 0.40)), (0.62, (0.52, 0.64, 0.56)), (1.0, (0.40, 0.56, 0.52))], floor=(-9, (0.05, 0.11, 0.05)))
GLOWC = (0.25, 1.0, 0.72)
FIRE = (1.0, 0.50, 0.16)

g = {}
SEEN = set()


def mats():
    G = {}
    G['s'] = stone('fort', '#83806c', '#38382c', moss=('#5f8238', 0.62), rgh=0.72, scale=0.7, crack=1.0, wear=0.7, wearcol='#b9b49a')
    G['sd'] = stone('fortd', '#5c5c4e', '#26261e', moss=('#4a6e30', 0.45), rgh=0.78, scale=0.8, crack=1.1, wear=0.6, wearcol='#8f8c78')
    G['rk'] = stone('rock', '#6a6c62', '#2b2c27', moss=('#557a35', 0.42), rgh=0.8, scale=0.6, crack=1.0, wear=0.8, wearcol='#a3a393')
    G['bk'] = wood('bark', '#6a4e36', '#2a1c12', rgh=0.8, scale=1.5, wear=1.0, wearcol='#a88560')
    G['bm'] = stone('barkm', '#5d4732', '#24180f', moss=('#55803a', 0.55), rgh=0.85, scale=0.9, crack=0.7, wear=0.9, wearcol='#94744f')
    G['w'] = wood('timber', '#7c5a3a', '#3a2716', rgh=0.75, scale=1.2, wear=0.8, wearcol='#b48c5e')
    G['wd'] = wood('timberd', '#4a3524', '#1f150d', rgh=0.75, scale=1.2, wear=0.7, wearcol='#7f6143')
    G['cut'] = wood('cut', '#b98f5c', '#7a5732', rgh=0.8, scale=2.2, wear=0.5, wearcol='#e0bd86')
    G['ir'] = metal('iron', '#4b4a48', rgh=0.5, wear=0.9, grime=0.9, dent=0.8, wearcol='#8e8a84')
    G['br'] = gold('bronze', '#a87b3a')
    G['lf'] = plain('leaf', '#4f8a2e', rgh=0.5, wear=0.6, wearcol='#a8cf58', ao=0.8, top=0.4)
    G['ld'] = plain('leafd', '#1f4218', rgh=0.8, ao=0.9, top=0.3)
    G['fn'] = plain('fern', '#5f9a34', rgh=0.5, wear=0.6, wearcol='#b9da66', ao=0.9, top=0.35)
    G['ivy'] = plain('ivy', '#3f7a30', rgh=0.4, wear=0.6, wearcol='#93c25c', ao=0.8, top=0.35)
    G['ro'] = plain('rope', '#a88c5c', rgh=0.9, ao=0.8, wear=0.4, wearcol='#d6bc88')
    G['cap'] = plain('cap', '#2fbfa0', rgh=0.35, emi=0.30, wear=0.6, wearcol='#a8ffe6', ao=0.4, top=0.3)
    G['gl'] = plain('gill', '#7dffd8', rgh=0.5, emi=0.85)
    G['stm'] = plain('stem', '#d8d6bc', rgh=0.6, ao=0.7, wear=0.3)
    G['fl'] = plain('bloom', '#f0b24a', rgh=0.5, emi=0.06, wear=0.6, wearcol='#fff0b8', ao=0.4, top=0.2)
    G['fr'] = plain('bloomr', '#e0533c', rgh=0.5, emi=0.05, wear=0.6, wearcol='#ffb08a', ao=0.4, top=0.2)
    G['fi'] = plain('fire', '#ff9a3c', rgh=0.5, emi=1.0)
    G['cl'] = cloth('ban', '#8c3a24', None, folds=0.6, wear=0.5, stain=0.6)
    G['eye'] = plain('eye', '#8dffcf', rgh=0.3, emi=0.95)
    return G


def P(fn):
    def q():
        if not SEEN:
            g.update(mats()); SEEN.add(1)
        fn()
    return q


def leaf(o, d, n, L, w, mat, curl=0.25, team=1):
    """One broad leaf with a fold down its middle."""
    o, d, n = Vector(o), Vector(d).normalized(), Vector(n).normalized(); b = d.cross(n).normalized()
    def f(u, v):
        s = (u - 0.5) * 2; k = math.sin(PI * min(1, v ** 0.8 * 0.96 + 0.03)) ** 0.8
        return o + d * L * v - n * curl * L * v * v + b * s * w * k + n * abs(s) * w * k * 0.35
    sheet(f, 2, 5, mat, team=team, angle=180)


def ivy(pts, n, size, seed, mat='ivy', spread=0.16, normal=None):
    """Leaves that follow a line."""
    rn = random.Random(seed)
    P_ = [Vector(p) for p in pts]
    for i in range(n):
        t = rn.uniform(0, len(P_) - 1.001); k = int(t); p = P_[k].lerp(P_[k + 1], t - k)
        nn = Vector(normal) if normal else Vector((rn.uniform(-1, 1), rn.uniform(-1, 0.2), rn.uniform(0, 1)))
        nn = (nn + Vector((rn.uniform(-0.5, 0.5), rn.uniform(-0.5, 0.5), rn.uniform(-0.3, 0.5)))).normalized()
        d = Vector((rn.uniform(-1, 1), rn.uniform(-0.6, 0.6), rn.uniform(-1.2, 0.2)))
        d = (d - nn * d.dot(nn)).normalized()
        s = size * rn.uniform(0.7, 1.3)
        leaf(p + nn * rn.uniform(0.0, 0.06) + Vector((rn.uniform(-1, 1), rn.uniform(-1, 1), rn.uniform(-1, 1))) * spread * 0.6, d, nn, s, s * 0.42, g[mat], team=0)


def frond(c, a, L, el, w=0.16, mat='fn', n=9):
    """A fern frond: a stem and its rows of leaflets."""
    c = Vector(c); d = Vector((math.cos(a), math.sin(a), 0)); b = Vector((-d.y, d.x, 0))
    pt = lambda v: c + d * (math.cos(el) * L * v * (0.75 + 0.55 * v)) + Vector((0, 0, math.sin(el) * L * v * (1.5 - 0.95 * v)))
    V, F = [], []
    for i in range(n):
        v = 0.12 + 0.88 * i / n; p = pt(v); q = pt(min(1.0, v + 0.05)); t = (q - p).normalized(); k = math.sin(PI * (0.12 + 0.86 * v)) ** 0.8 * w * L / 0.8
        dv = 0.88 / n * L * 0.62
        for s in (-1, 1):
            o = len(V); tip = p + b * s * k * 2.0 + t * dv * 1.0 - Vector((0, 0, k * 0.65))
            V += [p, p + t * dv * 1.15, tip + t * dv * 0.2, p + b * s * k * 1.0 - t * dv * 0.16 - Vector((0, 0, k * 0.12))]
            F.append((o, o + 1, o + 2, o + 3) if s < 0 else (o, o + 3, o + 2, o + 1))
    part(V, F, g[mat], team=1, angle=180)
    tube([tuple(pt(0)), tuple(pt(0.4)), tuple(pt(0.75)), tuple(pt(1.0))], lambda t: 0.016 * (1 - 0.75 * t), g['ld'], n=4, steps=6, team=1)


def fern():
    rn = random.Random(5)
    for i in range(13):
        frond((rn.uniform(-0.05, 0.05), rn.uniform(-0.05, 0.05), 0.03), TAU * i / 13 + rn.uniform(-0.2, 0.2), rn.uniform(0.62, 0.98), rn.uniform(0.45, 1.15), n=8)


def hedge():
    """Undergrowth along an edge."""
    rn = random.Random(8)
    for i in range(9):
        frond((-0.66 + i * 0.165 + rn.uniform(-0.04, 0.04), rn.uniform(-0.10, 0.12), 0.0), rn.uniform(0, TAU), rn.uniform(0.55, 0.80), rn.uniform(0.6, 1.2), n=7)
    for i in range(7):
        x = -0.65 + i * 0.22; a = rn.uniform(0, TAU)
        for k in range(4):
            q = a + k * TAU / 4 + rn.uniform(-0.2, 0.2); leaf((x, rn.uniform(-0.12, 0.12), 0.04), (math.cos(q), math.sin(q), 0.75), (-math.cos(q), -math.sin(q), 1.2), rn.uniform(0.34, 0.5), 0.10, g['lf'], curl=0.5)
    ball((0, 0.02, 0.02), (0.74, 0.22, 0.17), g['ld'], n=14, m=6, bone='hips')


def wall():
    """A broken bit of old parapet."""
    rn = random.Random(3)
    for i, (x, w, h) in enumerate(((-0.54, 0.44, 0.42), (-0.08, 0.46, 0.50), (0.42, 0.52, 0.38))):
        box((x, rn.uniform(-0.03, 0.03), h / 2 - 0.03), (w, 0.46, h), g['s'] if i != 1 else g['sd'], bevel=0.06, rot=Matrix.Rotation(rn.uniform(-0.06, 0.06), 3, 'Y') @ Matrix.Rotation(rn.uniform(-0.05, 0.05), 3, 'Z'))
    box((-0.30, 0.02, 0.50), (0.42, 0.40, 0.20), g['s'], bevel=0.05, rot=Matrix.Rotation(0.09, 3, 'Y'))
    ivy([(-0.7, -0.26, 0.42), (-0.2, -0.27, 0.28), (0.3, -0.26, 0.36), (0.7, -0.26, 0.10)], 26, 0.16, 4, normal=(0, -1, 0.5))


def rootr():
    """A root that runs along the edge."""
    for k, (y, r, h) in enumerate(((0.0, 0.15, 0.16), (0.16, 0.085, 0.10), (-0.17, 0.06, 0.07))):
        tube([(-0.80, y + 0.04 * k, h * 0.6), (-0.38, y - 0.10, h * 1.4), (0.05, y + 0.08, h * 0.9), (0.42, y - 0.06, h * 1.5), (0.80, y + 0.04 * k, h * 0.6)], lambda t, r=r: r * (1 + 0.18 * math.sin(t * 17)), g['bm'], n=9, steps=16, fn=None) if False else tube([(-0.80, y + 0.04 * k, h * 0.6), (-0.38, y - 0.10, h * 1.4), (0.05, y + 0.08, h * 0.9), (0.42, y - 0.06, h * 1.5), (0.80, y + 0.04 * k, h * 0.6)], lambda t, r=r: r * (1 + 0.18 * math.sin(t * 17)), g['bm'], n=9, steps=16)
    ivy([(-0.6, 0, 0.26), (0, 0, 0.24), (0.6, 0, 0.26)], 12, 0.13, 9, spread=0.2, normal=(0, -0.4, 1))


def pal():
    """Sharpened stakes, tied with rope."""
    rn = random.Random(6)
    for i in range(6):
        x = -0.63 + i * 0.252; h = rn.uniform(0.62, 0.80); r = rn.uniform(0.095, 0.12); l = rn.uniform(-0.04, 0.04)
        tube([(x, 0, -0.25), (x + l, 0.0, h), (x + l * 1.2, 0, h + 0.20)], lambda t, r=r: r if t < 0.74 else r * max(0.10, 1 - (t - 0.74) / 0.26), g['w'] if i % 3 else g['wd'], n=8, steps=8)
    for z in (0.22, 0.50):
        for s in (-1, 1):
            tube([(-0.74, s * 0.115, z), (0, s * 0.13, z - 0.02), (0.74, s * 0.115, z)], 0.026, g['ro'], n=6, steps=7)


def post():
    """A carved stump for the corners."""
    tube([(0, 0, -0.1), (0.01, 0, 0.45), (0, 0, 0.80)], lambda t: 0.22 - 0.03 * math.sin(t * PI), g['wd'], n=12, steps=8)
    for z in (0.18, 0.62):
        band((0, 0, z), (0.205, 0.205), 0.07, 0.03, g['br'], n=16)
    lathe([(0.23, 0.78), (0.26, 0.82), (0.25, 0.88), (0.10, 0.98), (0.0, 1.0)], g['w'], n=12, bone='hips')
    for a in (-0.5, 0.5):
        ball((math.sin(a) * 0.20, -math.cos(a) * 0.20, 0.42), (0.045, 0.03, 0.055), g['eye'], n=8, m=6, bone='hips')


def torch():
    tube([(0, 0, -0.1), (0.02, 0, 1.0), (0, 0, 1.72)], 0.07, g['wd'], n=8, steps=6)
    for z in (0.35, 1.05):
        for k in range(3):
            band((0.01, 0, z + k * 0.05), (0.072, 0.072), 0.045, 0.016, g['ro'], n=10)
    lathe([(0.06, 1.62), (0.10, 1.68), (0.22, 1.86), (0.27, 2.02), (0.24, 2.02), (0.17, 1.88), (0.0, 1.80)], g['ir'], n=12, bone='hips')
    for i in range(6):
        a = TAU * i / 6; tube([(math.cos(a) * 0.10, math.sin(a) * 0.10, 1.66), (math.cos(a) * 0.26, math.sin(a) * 0.26, 1.98), (math.cos(a) * 0.30, math.sin(a) * 0.30, 2.14)], 0.020, g['ir'], n=5, steps=4)
    rn = random.Random(2)
    for i in range(6):
        a = TAU * i / 6 + 0.3; spike((math.cos(a) * 0.09, math.sin(a) * 0.09, 1.90), (math.cos(a) * 0.25, math.sin(a) * 0.25, 1), rn.uniform(0.34, 0.52), 0.12, 0.10, g['fi'], bone='hips', steps=6, curl=(-math.cos(a) * 0.12, -math.sin(a) * 0.12, 0))
    spike((0, 0, 1.90), (0, 0, 1), 0.66, 0.16, 0.14, g['fi'], bone='hips', steps=7)


def braz():
    """A low fire bowl on three legs."""
    for i in range(3):
        a = TAU * i / 3 + 0.5; tube([(math.cos(a) * 0.36, math.sin(a) * 0.36, 0), (math.cos(a) * 0.26, math.sin(a) * 0.26, 0.26), (math.cos(a) * 0.32, math.sin(a) * 0.32, 0.50)], 0.035, g['ir'], n=6, steps=5)
    lathe([(0.0, 0.26), (0.18, 0.28), (0.34, 0.40), (0.40, 0.54), (0.42, 0.58), (0.36, 0.58), (0.28, 0.46), (0.0, 0.42)], g['ir'], n=16, bone='hips')
    band((0, 0, 0.52), (0.39, 0.39), 0.05, 0.02, g['br'], n=18)
    rn = random.Random(4)
    for i in range(4):
        a = rn.uniform(0, TAU); tube([(math.cos(a) * 0.26, math.sin(a) * 0.26, 0.52), (-math.cos(a) * 0.22, -math.sin(a) * 0.22, 0.62)], 0.05, g['wd'], n=6, steps=2)
    for i in range(7):
        a = TAU * i / 7; spike((math.cos(a) * 0.14, math.sin(a) * 0.14, 0.50), (math.cos(a) * 0.22, math.sin(a) * 0.22, 1), rn.uniform(0.34, 0.56), 0.15, 0.12, g['fi'], bone='hips', steps=6, curl=(-math.cos(a) * 0.12, -math.sin(a) * 0.12, 0))
    spike((0, 0, 0.50), (0, 0, 1), 0.72, 0.20, 0.17, g['fi'], bone='hips', steps=7)


def shroom(c, r, h, lean=0.0, a=0.0, m=14):
    x, y, z = c; tx, ty = x + math.cos(a) * lean, y + math.sin(a) * lean
    tube([(x, y, z - 0.05), (x + math.cos(a) * lean * 0.3, y + math.sin(a) * lean * 0.3, z + h * 0.5), (tx, ty, z + h)], lambda t: r * (0.24 - 0.08 * math.sin(t * PI)), g['stm'], n=8, steps=6)
    M_ = Matrix.Translation((tx, ty, z + h)) @ Matrix.Rotation(lean * 0.5, 4, Vector((-math.sin(a), math.cos(a), 0)))
    lathe([(r * 0.20, 0.0), (r * 0.94, -r * 0.10), (r * 1.0, -r * 0.05), (r * 0.94, r * 0.16), (r * 0.70, r * 0.42), (r * 0.36, r * 0.58), (0.0, r * 0.62)], g['cap'], n=m, bone='hips', M=M_)
    lathe([(r * 0.90, -r * 0.105), (r * 0.5, -r * 0.03), (r * 0.18, r * 0.01)], g['gl'], n=m, bone='hips', M=M_)


def shrooms():
    for i, (x, y, r, h, l, a) in enumerate(((0, 0, 0.36, 0.72, 0.10, 0.6), (0.42, -0.16, 0.24, 0.42, 0.10, 5.6), (-0.36, -0.10, 0.27, 0.50, 0.12, 3.4), (0.16, -0.40, 0.17, 0.26, 0.05, 4.4), (-0.12, 0.34, 0.20, 0.36, 0.08, 1.8), (-0.52, 0.22, 0.13, 0.22, 0.04, 2.8), (0.55, 0.22, 0.12, 0.20, 0.04, 0.2))):
        shroom((x, y, 0), r, h, l, a, m=14 if r > 0.2 else 10)


def shroomt():
    """A mushroom as tall as a tree."""
    shroom((0, 0, 0), 1.05, 2.15, 0.30, 2.6, m=24); shroom((0.95, -0.25, 0), 0.55, 1.05, 0.22, 5.9, m=18); shroom((-0.62, -0.40, 0), 0.40, 0.70, 0.12, 4.0, m=16); shroom((0.40, -0.70, 0), 0.24, 0.36, 0.06, 5.0, m=12)


def buttress(R_, H_, k, seed, top=0.6):
    """The foot of a giant tree, its roots like walls."""
    rn = random.Random(seed); ph = [rn.uniform(0, TAU) for _ in range(4)]
    def f(u, v):
        a = u * TAU; z = v * H_
        fl = math.exp(-z / (H_ * 0.22)); r = R_ * (1 - (1 - top) * v)
        lob = abs(math.sin(a * k / 2 + ph[0] + 0.25 * math.sin(a + ph[1]))) ** 0.55
        r = r * (0.82 + 0.18 * lob) + R_ * fl * 1.15 * (1 - lob) ** 0.0 * lob ** 2.2
        r *= 1 + 0.035 * math.sin(a * 23 + math.sin(z * 2.2) * 2) + 0.02 * math.sin(a * 41 + z)
        return Vector((math.cos(a) * r + 0.25 * v * H_ * 0.1, math.sin(a) * r, z - 0.1))
    sheet(f, 84, 20, g['bm'], su=R_ * 5, sv=H_ * 0.8, angle=70)


def giant():
    buttress(1.15, 6.2, 7, 4)
    ivy([(-0.6, -1.0, 0.6), (-0.3, -1.05, 1.8), (-0.55, -0.95, 3.0), (-0.2, -0.95, 4.4)], 46, 0.24, 6, normal=(0, -1, 0.4), spread=0.4)
    for i, (z, a, r) in enumerate(((1.5, -1.1, 0.34), (1.9, -0.8, 0.26), (2.35, -1.25, 0.20))):  # shelves of fungus
        x, y = math.cos(a) * 1.0, math.sin(a) * 1.0
        lathe([(0.0, -0.03), (r, 0.0), (r * 0.98, 0.05), (r * 0.6, 0.10), (0, 0.12)], g['cap'], n=14, bone='hips', c=(x, y, z)); lathe([(r * 0.95, -0.004), (r * 0.3, -0.034)], g['gl'], n=14, bone='hips', c=(x, y, z))
    for s, z, l in ((1, 4.6, 1.7), (-1, 5.2, 1.5)):
        tube([(s * 0.3, -0.1, z), (s * (0.8 + l * 0.4), -0.3, z + 0.5), (s * (0.9 + l), -0.4, z + 0.55)], lambda t: 0.26 * (1 - 0.65 * t), g['bm'], n=9, steps=8)
        leafage((s * (0.9 + l), -0.4, z + 0.8), (1.15, 1.0, 0.62), 90, 0.42, g['lf'], 12 + s, core=g['ld'], low=-0.4, wide=0.42, up=0.4)
        for k in range(3):
            x = s * (0.9 + l * (0.3 + 0.35 * k)); tube([(x, -0.45, z + 0.45), (x + 0.05, -0.5, z - 0.6), (x, -0.45, z - 1.3 - 0.3 * k)], 0.022, g['ivy'], n=5, steps=6, team=1)
            ivy([(x, -0.47, z + 0.3), (x, -0.5, z - 1.2)], 9, 0.17, 30 + k + s, spread=0.08)


def arch():
    """Roots that rise and dive again: the way the forest crosses a wall."""
    for k, (y, r, h, x) in enumerate(((0.0, 0.42, 2.55, 0), (0.34, 0.24, 2.2, 0.25), (-0.30, 0.18, 2.35, -0.2))):
        tube([(-2.35 + x, y, -0.4), (-1.85 + x, y - 0.1, 0.9), (-0.95 + x, y + 0.1, h * 0.92), (0.05 + x, y, h), (1.0 + x, y - 0.1, h * 0.86), (1.75 + x, y + 0.08, 0.95), (2.25 + x, y, -0.4)], lambda t, r=r: r * (1.25 - 0.55 * math.sin(t * PI)) * (1 + 0.07 * math.sin(t * 31)), g['bm'], n=12, steps=30)
    for x, l in ((-0.9, 1.0), (-0.35, 1.35), (0.25, 0.8), (0.75, 1.15)):
        tube([(x, -0.2, 2.15), (x + 0.04, -0.24, 2.15 - l * 0.5), (x, -0.2, 2.15 - l)], 0.018, g['ivy'], n=5, steps=5, team=1); ivy([(x, -0.22, 2.1), (x, -0.22, 2.2 - l)], 8, 0.15, int(x * 40) + 90, spread=0.08)
    ivy([(-1.8, -0.4, 0.9), (-0.9, -0.35, 2.5), (0.1, -0.3, 2.85), (1.0, -0.35, 2.45), (1.7, -0.35, 1.0)], 40, 0.2, 7, spread=0.35, normal=(0, -0.5, 1))
    shroom((-1.45, -0.42, 1.0), 0.16, 0.18, 0.05, 4.7, m=10); shroom((1.45, -0.36, 1.15), 0.13, 0.14, 0.05, 4.7, m=10)


def tower():
    """What is left of a round tower."""
    rn = random.Random(12); n = 14
    for j in range(7):
        r = 1.42 - 0.03 * j; z = 0.24 + j * 0.44
        for i in range(n):
            a = TAU * (i + 0.5 * (j % 2)) / n; top = 5.6 + 2.6 * math.cos(a - 2.2)
            if j > top or (j == 0 and False):
                continue
            box((math.cos(a) * r, math.sin(a) * r, z), (0.60, 0.44, 0.42), g['s'] if rn.random() < 0.65 else g['sd'], bevel=0.045, rot=Matrix.Rotation(a + PI / 2 + rn.uniform(-0.03, 0.03), 3, 'Z') @ Matrix.Rotation(rn.uniform(-0.02, 0.02), 3, 'Y'))
    lathe([(1.62, 0.0), (1.66, 0.06), (1.60, 0.14), (1.4, 0.16)], g['sd'], n=28, bone='hips'); lathe([(1.2, 0.0), (1.2, 1.6), (0.0, 1.62)], g['ld'], n=16, bone='hips')
    box((0, -1.40, 0.72), (0.70, 0.30, 1.35), g['wd'], bevel=0.03); band((0, 0, 0), (0.40, 0.40), 0.30, 0.10, g['s'], n=16, M=Matrix.Translation((0, -1.42, 1.38)) @ Matrix.Rotation(PI / 2, 4, 'X'))
    for x in (-0.18, 0.06, 0.26):
        box((x, -1.565, 0.72), (0.17, 0.05, 1.32), g['w'], bevel=0.012)
    for z in (0.42, 1.0):
        box((0.03, -1.60, z), (0.64, 0.03, 0.07), g['ir'], bevel=0.008)
    tube([(1.2, 0.5, 3.5), (1.55, -0.3, 2.7), (1.15, -1.05, 1.7), (1.35, -1.15, 0.7), (1.75, -1.4, -0.1)], lambda t: 0.10 + 0.10 * t, g['bm'], n=9, steps=22); tube([(-1.2, 0.8, 2.4), (-1.62, 0.0, 1.8), (-1.45, -0.7, 0.8), (-1.8, -1.0, -0.1)], lambda t: 0.08 + 0.09 * t, g['bm'], n=9, steps=18)
    ivy([(-0.9, -1.25, 0.4), (-0.75, -1.3, 1.6), (-0.95, -1.1, 2.5)], 34, 0.2, 21, normal=(-0.4, -1, 0.3), spread=0.45); ivy([(0.7, -1.35, 2.2), (0.95, -1.2, 1.2)], 20, 0.18, 22, normal=(0.4, -1, 0.3), spread=0.3)
    leafage((0.0, 0.2, 1.9), (0.95, 0.85, 0.55), 60, 0.34, g['lf'], 23, core=g['ld'], wide=0.4, up=0.5)


def gate():
    """The old gate, still standing out of stubbornness."""
    rn = random.Random(15)
    for s in (-1, 1):
        for j in range(6):
            w = 1.25 - 0.04 * j
            if s > 0 and j == 5:
                continue
            box((s * 1.95 + rn.uniform(-0.03, 0.03), rn.uniform(-0.03, 0.03), 0.30 + j * 0.58), (w, 1.1 - 0.03 * j, 0.56), g['s'] if (j + (s > 0)) % 2 else g['sd'], bevel=0.06, rot=Matrix.Rotation(rn.uniform(-0.03, 0.03), 3, 'Z'))
        if s < 0:
            for k in (-0.38, 0.38):
                box((s * 1.95 + k, 0, 3.94), (0.36, 1.0, 0.44), g['s'], bevel=0.05)
    n = 9
    for i in range(n):
        a = PI * (i + 0.5) / n
        if i in (1,):
            continue
        box((-math.cos(a) * 1.42, 0, 2.05 + math.sin(a) * 1.30), (0.44, 0.84, 0.56), g['s'], bevel=0.05, taper=1.15, rot=Matrix.Rotation(-(PI / 2 - a), 3, 'Y') @ Matrix.Rotation(0, 3, 'Z'))
    for k in range(5):  # a portcullis that stuck half way
        tube([(-0.92 + k * 0.46, 0.05, 1.35), (-0.92 + k * 0.46, 0.05, 3.1)], 0.045, g['ir'], n=6, steps=2); spike((-0.92 + k * 0.46, 0.05, 1.38), (0, 0, -1), 0.24, 0.08, 0.08, g['ir'], bone='hips', steps=3)
    for z in (1.65, 2.15, 2.65):
        tube([(-1.12, 0.05, z), (1.12, 0.05, z)], 0.036, g['ir'], n=6, steps=2)
    for s in (-1, 1):
        def f(u, v, s=s):
            return Vector((s * 1.95 - 0.36 + u * 0.72, -0.60 - 0.05 * math.sin(u * 6 + v * 3) * (0.3 + v), 3.0 - v * (1.55 - 0.25 * abs(math.sin(u * 7 + s)))))
        sheet(f, 8, 10, g['cl'], su=0.7, sv=1.5, solid=0.012, team=1); tube([(s * 1.95 - 0.44, -0.62, 3.02), (s * 1.95 + 0.44, -0.62, 3.02)], 0.03, g['br'], n=6, steps=2)
        band((0, 0, 0), (0.17, 0.17), 0.012, 0.03, g['br'], n=16, M=Matrix.Translation((s * 1.95, -0.66, 2.35)) @ Matrix.Rotation(PI / 2, 4, 'X'), bone='hips')
    tube([(-2.7, -0.5, -0.2), (-2.35, -0.72, 1.4), (-1.7, -0.62, 3.2), (-0.8, -0.5, 3.95), (0.4, -0.45, 3.72), (1.4, -0.6, 3.6), (2.3, -0.66, 2.3), (2.8, -0.75, 0.6), (3.0, -0.8, -0.3)], lambda t: 0.20 * (1.2 - 0.6 * math.sin(t * PI)), g['bm'], n=10, steps=44)
    ivy([(-2.3, -0.75, 1.2), (-1.6, -0.7, 3.1), (-0.7, -0.62, 3.8), (0.6, -0.6, 3.6), (1.6, -0.7, 3.4)], 60, 0.22, 25, normal=(0, -1, 0.6), spread=0.45)


def face():
    """A guardian's stone head, sunk to its chin, moss for hair."""
    c = Vector((0, 0.1, 1.05))
    def shape(d):
        k = 1.0
        f = -d.y
        if f > 0:
            k += 0.17 * math.exp(-((d.x / 0.16) ** 2 + ((d.z + 0.02) / 0.30) ** 2)) * f         # nose
            k += 0.09 * math.exp(-(((abs(d.x) - 0.34) / 0.26) ** 2 + ((d.z - 0.30) / 0.09) ** 2))     # brows
            k -= 0.12 * math.exp(-(((abs(d.x) - 0.36) / 0.17) ** 2 + ((d.z - 0.12) / 0.10) ** 2))     # eyes
            k += 0.05 * math.exp(-((d.x / 0.32) ** 2 + ((d.z + 0.42) / 0.07) ** 2)); k -= 0.06 * math.exp(-((d.x / 0.34) ** 2 + ((d.z + 0.50) / 0.035) ** 2)); k += 0.05 * math.exp(-((d.x / 0.28) ** 2 + ((d.z + 0.59) / 0.06) ** 2))
            k += 0.05 * math.exp(-(((abs(d.x) - 0.55) / 0.2) ** 2 + ((d.z + 0.15) / 0.2) ** 2))
        return k
    ball(tuple(c), (1.22, 1.12, 1.42), g['s'], n=56, m=44, bone='hips', fn=shape)
    for s in (-1, 1):
        ball((s * 0.44, -0.80, 1.22), (0.13, 0.09, 0.075), g['eye'], n=12, m=8, bone='hips')
        for k in range(3):
            ball((s * 1.17, 0.05, 1.35 - k * 0.32), (0.13, 0.26, 0.17), g['sd'], n=10, m=8, bone='hips')
        ball((s * 1.20, 0.02, 0.42), (0.10, 0.10, 0.24), g['br'], n=10, m=8, bone='hips')
    band((0, 0.05, 1.98), (0.93, 0.86), 0.26, 0.12, g['sd'], n=36); 
    for i in range(7):
        a = -PI / 2 + (i - 3) * 0.33
        ball((math.cos(a) * 1.0, 0.05 + math.sin(a) * 0.93, 1.99), (0.09, 0.09, 0.09), g['br'], n=10, m=6, bone='hips')
    leafage((0, 0.15, 2.38), (0.85, 0.80, 0.34), 85, 0.32, g['lf'], 33, core=g['ld'], wide=0.42, up=0.6)
    tube([(0.9, -0.5, 2.3), (1.25, -0.75, 1.3), (1.0, -1.05, 0.5), (1.3, -1.4, -0.1)], lambda t: 0.09 + 0.08 * t, g['bm'], n=9, steps=20); tube([(-0.7, -0.6, 2.4), (-1.15, -0.62, 1.7), (-1.35, -0.6, 0.7), (-1.7, -0.9, -0.1)], lambda t: 0.07 + 0.07 * t, g['bm'], n=8, steps=18)
    for i in range(5):
        shard((-1.5 + i * 0.75, -1.15 - 0.2 * (i % 2), 0.08), 0.20 + 0.06 * (i % 3), g['rk'], 60 + i, n=8, m=6)


def totem():
    tube([(0, 0, -0.2), (0, 0, 2.2)], 0.24, g['wd'], n=14, steps=4)
    for j, (z, m) in enumerate(((0.42, 'w'), (1.08, 'wd'), (1.74, 'w'))):
        ball((0, -0.02, z), (0.34, 0.33, 0.32), g[m], n=18, m=12, bone='hips', fn=lambda d: 1 + 0.18 * math.exp(-((d.x / 0.18) ** 2 + ((d.z + 0.05) / 0.22) ** 2)) * max(0, -d.y) + 0.10 * math.exp(-((d.z - 0.45) / 0.12) ** 2) * max(0, -d.y))
        for s in (-1, 1):
            ball((s * 0.14, -0.285, z + 0.055), (0.055, 0.045, 0.06), g['eye'], n=8, m=6, bone='hips')
            if j == 1:
                spike((s * 0.28, 0, z + 0.1), (s, 0, 0.35), 0.52, 0.20, 0.06, g['w'], bone='hips', steps=5, curl=(0, 0, 0.12))
            else:
                spike((s * 0.24, 0, z + 0.20), (s * 0.6, 0, 1), 0.30, 0.13, 0.08, g['br'], bone='hips', steps=4)
        for k in range(4):
            spike((-0.12 + k * 0.08, -0.31, z - 0.12), (0, -0.1, -1), 0.085, 0.045, 0.03, g['stm'], bone='hips', steps=2)
        band((0, 0, z - 0.33), (0.25, 0.25), 0.07, 0.03, g['br'], n=16)
    for i in range(5):
        a = PI * (i + 0.5) / 5; spike((math.cos(a) * 0.16, 0, 2.0 + math.sin(a) * 0.1), (math.cos(a), 0, 1.3 * math.sin(a) + 0.3), 0.62, 0.15, 0.03, g['fr'] if i % 2 else g['fl'], bone='hips', steps=5)


def log():
    tube([(-1.1, 0.05, 0.26), (-0.3, -0.03, 0.29), (0.5, 0.04, 0.27), (1.1, 0, 0.30)], lambda t: 0.29 + 0.02 * math.sin(t * 9), g['bm'], n=14, steps=12)
    for s, x in ((-1, -1.1), (1, 1.1)):
        lathe([(0.29, 0), (0.24, 0.015), (0.0, 0.0)], g['cut'], n=14, bone='hips', M=Matrix.Translation((x, 0.03 if s < 0 else 0, 0.26 if s < 0 else 0.30)) @ Matrix.Rotation(s * PI / 2, 4, 'Y'))
    tube([(0.35, 0, 0.4), (0.5, -0.08, 0.72), (0.66, -0.06, 0.86)], lambda t: 0.09 * (1 - 0.5 * t), g['bm'], n=7, steps=5)
    shroom((-0.45, -0.12, 0.50), 0.13, 0.12, 0.03, 4.7, m=10); shroom((-0.25, -0.18, 0.46), 0.09, 0.09, 0.03, 4.7, m=9); shroom((0.05, -0.05, 0.56), 0.11, 0.10, 0.02, 4.7, m=10)
    ivy([(-0.9, -0.2, 0.42), (0.0, -0.22, 0.45), (0.9, -0.2, 0.45)], 16, 0.15, 44, spread=0.2, normal=(0, -0.6, 1))
    for a in (3.6, 4.4, 5.3):
        frond((0.75, -0.25, 0.0), a, 0.55, 0.8, n=6)


def stump():
    buttress(0.42, 0.62, 5, 9, top=0.86); lathe([(0.40, 0.50), (0.36, 0.535), (0.0, 0.52)], g['cut'], n=22, bone='hips', c=(0.01, 0, 0))
    shroom((0.36, -0.30, 0.22), 0.14, 0.12, 0.04, 5.4, m=10); shroom((-0.36, -0.34, 0.12), 0.11, 0.12, 0.03, 4.2, m=10)
    for a in (2.4, 3.0, 0.6):
        frond((math.cos(a) * 0.42, math.sin(a) * 0.42, 0.0), a, 0.5, 0.8, n=6)


def bloom():
    rn = random.Random(17)
    for i in range(11):
        a = rn.uniform(0, TAU); r = rn.uniform(0.05, 0.42); h = rn.uniform(0.28, 0.58); x, y = math.cos(a) * r, math.sin(a) * r
        tube([(x, y, 0), (x * 1.15, y * 1.15, h)], 0.012, g['fn'], n=4, steps=3, team=1)
        m = g['fr'] if i % 3 == 0 else g['fl']; c = Vector((x * 1.15, y * 1.15, h))
        for k in range(6):
            q = TAU * k / 6 + i; leaf(c, (math.cos(q), math.sin(q), 0.45), (-math.cos(q) * 0.4, -math.sin(q) * 0.4, 1), 0.13, 0.05, m, curl=0.3)
        ball(tuple(c + Vector((0, 0, 0.02))), 0.030, g['stm'], n=7, m=5, bone='hips', team=1)
    for i in range(9):
        q = TAU * i / 9; leaf((0, 0, 0.02), (math.cos(q), math.sin(q), 0.5), (-math.cos(q), -math.sin(q), 1.4), rn.uniform(0.3, 0.44), 0.09, g['lf'], curl=0.5)


def rub():
    for i, (x, y, r) in enumerate(((0, 0, 0.42), (0.55, 0.12, 0.30), (-0.45, 0.22, 0.27), (0.22, -0.44, 0.19), (-0.36, -0.30, 0.15))):
        shard((x, y, r * 0.5), r, g['rk'], 40 + i, n=10, m=7)
    box((0.1, 0.32, 0.34), (0.70, 0.30, 0.26), g['s'], bevel=0.05, rot=Matrix.Rotation(0.5, 3, 'Y') @ Matrix.Rotation(0.5, 3, 'Z'))
    for a in (3.4, 4.6, 5.6):
        frond((math.cos(a) * 0.4, math.sin(a) * 0.4, 0.0), a, 0.5, 0.7, n=6)


def rubs():
    for i, (x, y, r) in enumerate(((0, 0, 0.16), (0.25, 0.12, 0.10), (-0.18, 0.2, 0.09), (0.1, -0.22, 0.07))):
        shard((x, y, r * 0.45), r, g['rk'], 50 + i, n=7, m=5)


def ban():
    tube([(0, 0, -0.1), (0.03, 0, 1.8), (0, 0, 3.6)], 0.055, g['wd'], n=8, steps=6)
    tube([(-0.35, 0.0, 3.35), (0.45, 0, 3.45)], 0.036, g['w'], n=6, steps=3)
    spike((0, 0, 3.55), (0, 0, 1), 0.42, 0.14, 0.05, g['ir'], bone='hips', steps=4)
    def f(u, v):
        return Vector((-0.30 + u * 0.68, -0.05 - 0.06 * math.sin(u * PI * 2 + v * 4) * (0.3 + v), 3.36 + u * 0.09 - v * (2.0 - 0.35 * abs(math.sin(u * 8.5 + 0.6)))))
    sheet(f, 10, 14, g['cl'], su=0.7, sv=2.0, solid=0.012, team=1)
    # the fort's sign: a young tree with a ring over it
    c = Vector((0.04, -0.115, 2.50)); q = lambda x, z: tuple(c + Vector((x, 0, z)))
    tube([q(0, -0.34), q(0.012, -0.10), q(0, 0.20)], lambda t: 0.026 * (1 - 0.45 * t), g['br'], n=5, steps=5, team=1)
    for z, w, h in ((-0.16, 0.20, 0.17), (-0.02, 0.165, 0.15), (0.11, 0.11, 0.12)):
        for sd in (-1, 1):
            tube([q(0, z), q(sd * w * 0.62, z + h * 0.22), q(sd * w, z + h)], lambda t: 0.021 * (1 - 0.55 * t), g['br'], n=5, steps=5, team=1)
    tube([q(math.sin(TAU * k / 14) * 0.055, 0.31 + math.cos(TAU * k / 14) * 0.055) for k in range(15)], 0.013, g['br'], n=5, steps=16, team=1)


def dais():
    rn = random.Random(19)
    for i in range(18):
        a = TAU * i / 18; box((math.cos(a) * 2.86, math.sin(a) * 2.86, 0.05), (0.96, 0.44, 0.16), g['s'] if i % 3 else g['sd'], bevel=0.04, rot=Matrix.Rotation(a + PI / 2 + rn.uniform(-0.03, 0.03), 3, 'Z'))
    for i in range(6):
        a = TAU * (i + 0.5) / 6; shroom((math.cos(a) * 3.02, math.sin(a) * 3.02, 0.02), 0.14, 0.14, 0.03, a, m=10)


def heart():
    """The home shrine: a great root knot with a light kept in it."""
    for i in range(9):
        a = TAU * i / 9 + 0.2; r = 1.75; tw = 0.9
        tube([(math.cos(a) * r, math.sin(a) * r * 0.62, -0.2), (math.cos(a + tw * 0.3) * 1.35, math.sin(a + tw * 0.3) * 0.85, 0.75), (math.cos(a + tw * 0.7) * 1.18, math.sin(a + tw * 0.7) * 0.75, 1.9), (math.cos(a + tw) * 0.72, math.sin(a + tw) * 0.5, 3.0), (math.cos(a + tw * 1.4) * 0.42, math.sin(a + tw * 1.4) * 0.34, 3.7), (math.cos(a + tw * 2) * (0.75 + 0.2 * (i % 3)), math.sin(a + tw * 2) * 0.6, 4.5 + 0.25 * (i % 2))], lambda t: 0.24 * (1 - 0.68 * t) * (1 + 0.06 * math.sin(t * 40)), g['bm'], n=9, steps=30)
    ball((0, 0, 1.95), (0.55, 0.45, 0.66), g['eye'], n=20, m=14, bone='hips'); lathe([(1.15, 0.0), (1.05, 0.35), (0.55, 0.55), (0.0, 0.6)], g['s'], n=16, bone='hips')
    leafage((0, 0.0, 4.75), (1.55, 1.2, 0.75), 170, 0.42, g['lf'], 71, core=g['ld'], wide=0.42, up=0.5)
    ivy([(-1.5, -0.8, 0.4), (-0.9, -0.85, 1.4), (-0.6, -0.6, 2.8)], 26, 0.2, 72, normal=(0, -1, 0.5), spread=0.3); ivy([(1.5, -0.8, 0.4), (1.0, -0.8, 1.6)], 18, 0.2, 73, normal=(0, -1, 0.5), spread=0.3)
    shroom((-1.7, -0.95, 0), 0.30, 0.5, 0.1, 3.9, m=14); shroom((1.75, -0.9, 0), 0.24, 0.38, 0.08, 5.6, m=12); shroom((-1.35, -1.2, 0), 0.17, 0.26, 0.05, 4.4, m=10)


def tree():
    """A younger tree, broad leaves."""
    tube([(0, 0, -0.1), (0.08, 0.02, 0.8), (-0.06, 0.03, 1.7), (0.10, 0, 2.6)], lambda t: 0.26 * (1 - 0.55 * t) + 0.16 * max(0, 0.14 - t) / 0.14, g['bk'], n=11, steps=12)
    for a, l in ((0.4, 0.9), (2.5, 1.0), (4.4, 0.85)):
        tube([(0.02, 0, 1.75), (math.cos(a) * l * 0.6, math.sin(a) * l * 0.6, 2.35), (math.cos(a) * l, math.sin(a) * l, 2.65)], lambda t: 0.10 * (1 - 0.6 * t), g['bk'], n=7, steps=6)
    leafage((0.05, 0, 3.0), (1.25, 1.15, 0.72), 190, 0.40, g['lf'], 77, core=g['ld'], low=-0.6, wide=0.44, up=0.35)


PROPS = {k: P(f) for k, f in dict(fern=fern, hedge=hedge, wall=wall, rootr=rootr, pal=pal, post=post, torch=torch, braz=braz, shroom=shrooms, shroomt=shroomt, giant=giant, arch=arch, tower=tower, gate=gate, face=face, totem=totem, log=log, stump=stump, bloom=bloom, rub=rub, rubs=rubs, ban=ban, dais=dais, heart=heart, tree=tree).items()}


def ground(X, Y, rm, ld, n1, n2, n3, cap, M):
    L = lanefield(X, Y)
    AX = np.abs(X)
    lane = ss(-0.5, 0.5, L + n2 * 0.35)
    r = lambda x, y: np.sqrt((X - x) ** 2 + (Y - y) ** 2)
    # trodden earth where feet go off the stones
    w1 = np.maximum((1 - lane) * ss(0.4, -0.5, n1 * 0.7 + n2 * 0.25 - rm * 0.22 + 0.35), ss(0.75, 1.6, n1 + n3 * 0.45) * 0.95)
    # grass at the edges, over the ledges, and creeping up through the stones
    gr = ss(0.10, 1.0, n1 * 0.6 + n3 * 0.75 - rm * 0.22 + (1 - lane) * 0.62)
    gr = np.maximum(gr, ss(-0.15, -0.55, rm + n2 * 0.15))
    for b in M['brush']:
        gr = np.maximum(gr, ss(0.75, 0.25, cap(X, Y, b) + n2 * 0.18)); w1 = w1 * ss(0.2, 0.8, cap(X, Y, b))
    mos = np.zeros_like(X)
    leafl = lambda q, a, R, n, d: np.abs(q - R - d * np.abs(np.sin(a * n / 2)) ** 1.5)
    s = np.full_like(X, -9)
    # a vine cut into the lane's kerb stones
    vine = [(i * 0.1, 0.30 + 0.13 * math.sin(i * 0.1 * TAU / 1.2)) for i in range(13)]
    s = mx(s, border(X, Y, 4.2, 30.8, 4.88, 0.60, 1.2, [(vine, 0.030), (curl(0.42, 0.24, 0.13, 1.0, 14, 1.6, 1), 0.024), (curl(1.02, 0.36, 0.13, 1.0, 14, -1.6, 1), 0.024), ([(0.20, 0.44), (0.12, 0.52)], 0.050), ([(0.80, 0.16), (0.72, 0.08)], 0.050)]))
    for tx in (13.4, 26.6):
        q = np.sqrt((AX - tx) ** 2 + Y ** 2); a = np.arctan2(Y, AX - tx)
        mos = np.maximum(mos, ss(3.05, 2.95, q))
        s = np.where(q < 3.95, mx(np.full_like(q, -9), 0.07 - np.abs(q - 3.05), 0.035 - leafl(q, a, 3.32, 16, 0.24), 0.05 - np.abs(q - 1.75)), s); s = np.where((q < 2.98) & (q > 1.82), -9, s)
    # the crossing: a tree seen from above, its rings and its roots
    q = np.sqrt(X * X + Y * Y); a = np.arctan2(Y, X)
    mos = np.maximum(mos, ss(3.62, 3.52, q) * ss(1.65, 1.75, q))
    rays = np.abs(np.sin(a * 4 + q * 1.1)) * q
    s = np.where(q < 3.95, mx(0.075 - np.abs(q - 3.55), 0.05 - np.abs(q - 1.70), np.where((q > 0.5) & (q < 1.66), 0.075 * (1.7 - q) - rays * 0.22 + 0.05, -9), 0.035 - np.abs(q - 1.2 - 0.05 * np.sin(a * 5)), 0.03 - np.abs(q - 0.85), 0.035 - leafl(q, a, 3.78, 20, 0.12)), s)
    s = np.where((q < 3.5) & (q > 1.76), -9, s)
    q = np.sqrt((AX - 40) ** 2 + Y ** 2); a = np.arctan2(Y, AX - 40)
    mos = np.maximum(mos, ss(5.55, 5.45, q) * ss(3.35, 3.45, q))
    s = np.where(q < 8.2, mx(0.075 - np.abs(q - 5.52), 0.05 - np.abs(q - 3.4), 0.04 - leafl(q, a, 5.85, 28, 0.42), 0.035 - np.abs(q - 6.55), ringrow(AX - 40, Y, 7.0, 28, 0.10), 0.03 - np.abs(q - 7.5)), s)
    q = np.sqrt((AX - 45.6) ** 2 + Y ** 2); a = np.arctan2(Y, AX - 45.6)
    s = np.where(q < 2.9, mx(0.05 - np.abs(q - 2.4), 0.04 - leafl(q, a, 1.2, 10, 0.85), 0.30 - q), s); mos = np.where(q < 2.7, 0, mos)
    for py in (-15, 15):
        q = r(0, py); a = np.arctan2(Y - py, X)
        mos = np.maximum(mos, ss(3.4, 3.3, q) * ss(1.55, 1.65, q)); w1 = w1 * ss(3.7, 4.4, q); gr = gr * ss(3.3, 4.2, q)
        s = np.where(q < 4.2, mx(0.06 - np.abs(q - 3.38), 0.05 - np.abs(q - 1.6), 0.035 - leafl(q, a, 3.62, 18, 0.26), 0.04 - np.abs(q - 1.05), 0.032 - np.abs(q - 0.36 - 0.44 * np.abs(np.cos(a * 3)) ** 0.8), 0.028 - np.abs(q - 0.20 - 0.24 * np.abs(np.sin(a * 3)) ** 0.8), 0.10 - q), s)
    for cx, cy, k in M['camps']:
        q = r(cx, cy); a = np.arctan2(Y - cy, X - cx); s = np.where(q < 2.6, mx(0.045 - np.abs(q - 2.1), 0.035 - leafl(q, a, 1.7, 12, 0.28), ringrow(X - cx, Y - cy, 2.38, 12, 0.07)), s); gr = gr * ss(1.5, 2.4, q); w1 = np.maximum(w1 * ss(1.6, 2.6, q), 0)
    s = s - ss(0.9, 2.1, n1 * 0.7 + n3 * 0.8) * 0.035 - gr * 0.03
    s = np.where((rm < -0.1), -9, s)
    mos = mos * (1 - ss(1.1, 1.8, n1 + n3 * 0.3))
    w3 = mos; w2 = gr * (1 - w3); w1 = np.clip(w1, 0, 1) * (1 - w2) * (1 - w3)
    wet = np.clip(ss(0.55, 1.35, n1 * 0.55 - n3 * 0.75 + n2 * 0.18 + w1 * 0.25) * (1 - w2), 0, 1)
    return w1, w2, w3, np.maximum(s, -0.5), wet


def layout(E):
    put, R, room, land, lamp = E['put'], E['R'], E['room'], E['land'], E['lamp']
    outward = E['outward']
    def L(x, y, z, col=FIRE, e=55, r=0.12):
        lamp(x, y, z, col, e, r)
    def torch_(x, y, k=1.0, e=70):
        put('torch', x, y, R.uniform(0, 6), k); L(x, y - 0.1, 2.35 * k, e=e)
    def bowl(x, y, k=1.0, e=45):
        put('braz', x, y, R.uniform(0, 6), k); L(x, y, 1.15 * k, e=e)
    def glow(x, y, k=1.0, e=22):
        put('shroom', x, y, R.uniform(0, 6), k); L(x, y + 0.25, 0.55 * k, GLOWC, e)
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
                put('hedge', *(m + o * 0.25), rot, (w / 1.52, 1.0 + 0.1 * h, 0.95 + 0.15 * h))
                if R.random() < 0.30:
                    put('fern', *(m + o * 0.75), R.uniform(0, 6), 1.0)
            elif base:
                put('wall', *m, rot, (w / 1.52, 1, 1.0))
            elif h > 0.35:
                put('rootr', *m, rot, (w / 1.52, 1.1, 1.1)); put('hedge', *(m + o * 0.35), rot, (w / 1.52, 0.8, 0.7))
            elif h > -0.35:
                put('wall', *m, rot, (w / 1.52, 1, 0.9 + 0.25 * h))
            else:
                put('pal', *(m + o * 0.06), rot, (w / 1.52, 1, 1))
            t0 = p[i] - p[i - 1]; bend = abs(math.atan2(d[0] * t0[1] - d[1] * t0[0], d @ t0))
            if (i % 9 == 0 or bend > 0.7) and h < 0.3 and not garden:
                put('post', *a, rot)
    for s in (1, -1):
        far = s == 1
        for x, y, n, k in ((-32.6, -9.0, 'tree', 1.0), (-29.0, -9.4, 'stump', 1.3), (-30.8, -8.2, 'bloom', 1.2), (-28.0, -8.6, 'fern', 1.2), (-18.6, -8.6, 'tree', 0.95), (-19.8, -7.8, 'bloom', 1.1), (-17.4, -8.2, 'fern', 1.1), (-5.5, -8.9, 'totem', 1.0)):
            if not far:
                n = {'tree': 'log', 'totem': 'stump'}.get(n, n); k = min(k, 1.15)
            put(n, x * s, y * s, 0 if n == 'totem' else R.uniform(-0.6, 0.6) if n == 'log' else R.uniform(0, 6), k)
        for x, y, n, k in ((-31.0, 8.2, 'log', 1.0), (-28.2, 8.2, 'fern', 1.2), (-29.6, 8.4, 'bloom', 1.0), (-8.8, 8.8, 'stump', 1.2), (-6.0, 9.2, 'fern', 1.2), (-7.5, 9.0, 'bloom', 1.2), (-5.0, 8.8, 'fern', 0.9)):
            if not far and n == 'log':
                n = 'tree'; k = 0.95
            put(n, x * s, y * s, R.uniform(-0.5, 0.5), k)
        glow(-27.2 * s, -8.2 * s); glow(-20.6 * s, -8.8 * s, 0.9); glow(-9.9 * s, 9.6 * s, 0.9); glow(-26.6 * s, 8.6 * s, 0.9); glow(-4.6 * s, -9.6 * s, 0.8)
    torch_(-30.4, -7.3); torch_(-7.4, -7.2, 0.95); torch_(20.6, -7.6); torch_(7.2, -8.6); torch_(-20.4, -7.2); torch_(30.6, -7.6)
    bowl(30.2, 7.4); bowl(-7.0, 8.0); bowl(-30.2, 7.2); bowl(18.2, 9.0); bowl(7.4, 7.6)
    # the far side: the old walls and the trees that hold them
    put('tower', -21.6, -21.0, 0.2, 1.0); torch_(-19.4, -19.4); put('giant', -15.6, -20.6, 0.1, 0.95); glow(-17.6, -19.2, 1.2, 34); put('fern', -13.6, -19.0, 0, 1.3); put('fern', -23.8, -19.6, 1, 1.3); put('bloom', -18.4, -20.4, 1, 1.3)
    put('gate', 17.6, -21.4, 0, 1.0); torch_(14.6, -19.8); torch_(20.6, -19.8); put('giant', 24.0, -21.4, 2.2, 0.9); put('shroomt', 12.0, -21.0, 0.4, 0.9); L(12.0, -20.4, 1.8, GLOWC, 60); L(12.9, -20.8, 0.8, GLOWC, 30); put('fern', 22.0, -19.8, 1, 1.3)
    put('shroomt', -35.4, -17.0, 1.2, 0.95); L(-35.4, -16.4, 1.8, GLOWC, 60); put('tree', -37.6, -15.6, 1, 1.0); put('totem', 35.2, -15.4, 0, 1.15); glow(36.6, -14.6, 1.2, 30); put('tree', 34.0, -17.0, 2, 0.9)
    put('face', 0, -22.8, 0, 1.12); L(0.5, -21.2, 1.9, GLOWC, 45); L(-0.5, -21.2, 1.9, GLOWC, 45); put('giant', -4.6, -23.2, 0.6, 0.72); put('giant', 4.8, -23.4, 3.0, 0.70); glow(-3.0, -21.0, 1.1, 30); glow(3.1, -21.2, 1.0, 30); put('fern', 2.0, -20.9, 0, 1.2); put('fern', -1.9, -20.9, 1, 1.2)
    put('arch', -10.4, -19.6, 0.5, 0.9) if land(np.array([-10.4]), np.array([-19.6]))[0] > -0.2 else None
    bowl(-3.4, 20.0); bowl(3.4, 20.0)
    for s in (1, -1):
        put('dais', -45.6 * s, 0, 0, 1.0); put('heart', -51.0 * s, 0, -PI / 2 * s, 0.95); L(-49.6 * s, 0, 1.9, GLOWC, 130, 0.5)
        put('ban', -49.0 * s, -5.6, 0, 1.0); put('stump', -48.6 * s, 5.6, 0, 1.2); put('totem', -46.8 * s, -7.6, 0, 1.1)
        torch_(-44.0 * s, -8.0); torch_(-34.0 * s, -6.8); bowl(-45.2 * s, 7.9); bowl(-33.8 * s, 6.6)
        put('tree', -41.0 * s, -9.0, s, 0.95); put('bloom', -41.2 * s, 8.6, 0, 1.2); put('fern', -38.4 * s, -8.8, 0, 1.3); put('fern', -42.8 * s, -8.8, 2, 1.2); put('fern', -43.4 * s, 8.6, 1, 1.2); glow(-37.4 * s, -8.2, 1.0)
    for x, y in ((-10.0, -6.0), (22.0, -6.0), (6.8, -6.0)):
        torch_(x, y, 0.95)
    for x, y in ((10.0, 6.0), (-22.6, 6.0), (-6.8, 6.0)):
        bowl(x, y, 0.95)
    for x, y in ((4.9, -17.8), (-4.9, -17.8)):
        torch_(x, y)
    for x, y in ((4.9, 17.6), (-4.9, 17.6), (-13.6, 18.4), (13.4, 15.6), (-24.0, 15.6), (24.2, 9.8)):
        if -1.2 < room(np.array([x]), np.array([y]))[0] < 0.4:
            bowl(x, y)
    for x, y in ((-27.0, -18.4), (-9.4, -15.6), (9.6, -18.8), (25.6, -8.6), (24.2, -17.2), (-24.6, 9.0), (12.2, 11.0), (-14.0, 10.6), (15.4, -11.0)):
        if room(np.array([x]), np.array([y]))[0] < 0.4 and land(np.array([x]), np.array([y]))[0] > -0.4:
            glow(x, y, 1.1, 28)
    # trees standing up out of the forest below, only on the far side
    for x, y, z, k in ((-30.5, -22.5, -2.2, 1.1), (30.4, -22.5, -2.5, 1.15), (-9.4, -24.6, -1.6, 0.95), (9.8, -24.8, -1.8, 0.95), (44, -17.5, -2.0, 1.1), (-45.5, -18, -2.0, 1.1), (-39.5, -21.5, -3, 1.2), (39, -22, -3, 1.2)):
        put('giant', x, y, R.uniform(-0.4, 0.4), k, z=z)
    k = 0
    for i in range(700):
        x, y = R.uniform(-36, 36), R.uniform(-19, 19)
        rm = room(np.array([x]), np.array([y]))[0]; ld = land(np.array([x]), np.array([y]))[0]
        if 0.05 < rm < 0.45 and k < 30:
            put('rubs', x, y, R.uniform(0, 6), R.uniform(0.6, 1.0)); k += 1
        elif rm < -0.5 and ld > 0.35 and R.random() < 0.75:
            put(('fern', 'fern', 'bloom')[int(R.uniform(0, 2.99))], x, y, R.uniform(0, 6), R.uniform(0.7, 1.1))


BUDGET = dict(fern=560, hedge=620, wall=420, rootr=380, pal=460, post=420, torch=640, braz=640, shroom=760, shroomt=1300, giant=3600, arch=2300, tower=3000, gate=3400, face=3600, totem=1500, log=900, stump=760, bloom=640, rub=520, rubs=110, ban=620, dais=1000, heart=3800, tree=1500)
