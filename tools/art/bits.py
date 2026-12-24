# Everything that flies, waits or falls: arrows, hatchets, boulders, nets, traps, lanterns... one sheet for all of them.
# SIZE=2048 python bits.py  ->  assets/bits.bin + bits_{c,n,r}.webp. Things that fly point along -Y (the game's +Z).
import sys, os, math, random
import kit
from kit import *
from wear import *
from mapkit import shard as _shard, leafage
from mae import umbrella
PARTS.clear()
rn = random.Random(5)
stl = metal('b_steel', '#c3cad2', rgh=0.24)
irn = metal('b_iron', '#4b4f57', rgh=0.42, wear=0.95)
rst = metal('b_rust', '#5a4438', rgh=0.6, wear=0.8, wearcol='#a8a49c')
gd = gold('b_gold')
wd = wood('b_wood', '#7a5230', '#3f2817')
wdk = wood('b_wood2', '#4a2f1c', '#22140c', wearcol='#8a6238')
le = leather('b_lea', '#5b3a22')
rp = rope_mat('b_rope', '#c9ad7c', '#5e4a2c')
rpg = rope_mat('b_ropeg', '#6fa79a', '#2a4a48')
blk = plain('b_black', '#15131a', rgh=0.42, bump=0.5)
fth = plain('b_feather', '#17151f', rgh=0.34, bump=0.6)
fth2 = plain('b_feather2', '#f1ead9', rgh=0.6)
red = cloth('b_red', '#b3241c', '#6a0f0c', wear=0.3)
rock = stone('b_rock', '#8a7f70', '#40382e', scale=1.0, moss=None)
rockm = stone('b_rockm', '#7d7466', '#383129', scale=1.0, moss=('#5c7a2a', 0.45))
rockd = stone('b_rockd', '#6a645d', '#2c2824', scale=1.2)
root = wood('b_root', '#5d4128', '#2a1b10', scale=1.4, wearcol='#8c6a42')
leafm = plain('b_leaf', '#5f8f2c', rgh=0.6)
pap = plain('b_paper', '#f0573a', rgh=0.6, emi=0.55, bump=0.4)
papw = plain('b_paper2', '#ffcf7a', rgh=0.6, emi=0.9)
ink = plain('b_ink', '#0b0a10', rgh=0.08)
pot = plain('b_pot', '#26313f', rgh=0.2, bump=0.5)
bark = wood('b_bark', '#6b4a2e', '#2c1c10', scale=1.6, wearcol='#a07a4e')
cut = wood('b_cut', '#c99a5e', '#8a5a2e', scale=2.2)
glow = plain('b_glow', '#ffffff', rgh=0.3, emi=1.0)
amb = plain('b_amber', '#ffb347', rgh=0.2, emi=0.9)
sea = plain('b_sea', '#3f8f9a', rgh=0.25, bump=0.8)
WHO = []
def shard(c, r3, mat, **k):
    return _shard(c, 1.0, mat, sq=r3, **k)


def bit(n):
    def deco(fn):
        a = len(PARTS); fn()
        for o in PARTS[a:]:
            o['grp'] = n
        WHO.append((n, a, len(PARTS)))
        return fn
    return deco


I4 = Matrix.Identity(4)
RX = lambda d: Matrix.Rotation(math.radians(d), 4, 'X')
RY = lambda d: Matrix.Rotation(math.radians(d), 4, 'Y')
RZ = lambda d: Matrix.Rotation(math.radians(d), 4, 'Z')
Tr = lambda *a: Matrix.Translation(Vector(a))
RMA = Matrix.Rotation(math.radians(90), 4, 'X')  # +Z -> -Y


def fletch(L0, L1, w, mat, n=3, r=0.012):
    for i in range(n):
        a = TAU * i / n
        def f(u, v, a=a):
            y = lerp(L0, L1, v)
            h = (r + u * w * (0.35 + 0.65 * smooth(v * 2.2)) * (1 - 0.25 * smooth((v - 0.8) / 0.2)))
            return Vector((math.cos(a) * h, y + u * w * 0.55, math.sin(a) * h))
        sheet(f, 2, 7, mat, bone='hips', su=w, sv=L1 - L0, solid=0.004)


@bit('arrow')
def _():
    tube([(0, 0.52, 0), (0, -0.50, 0)], 0.0135, wd, n=8, steps=4)
    plate([(0, -0.72), (0.045, -0.56), (0.030, -0.545), (0.012, -0.50), (-0.012, -0.50), (-0.030, -0.545), (-0.045, -0.56)], 0.016, stl, crown=0.006, M=RX(90) @ Matrix.Scale(-1, 4, (0, 1, 0)) if False else I4 @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1))))
    band((0, -0.49, 0), (0.017, 0.017), 0.05, 0.004, gd, M=I4) if False else tube([(0, -0.47, 0), (0, -0.52, 0)], 0.019, gd, n=10, steps=2)
    fletch(0.26, 0.50, 0.075, fth2, 3)
    tube([(0, 0.50, 0), (0, 0.54, 0)], 0.018, gd, n=8, steps=2)


@bit('longarrow')
def _():
    tube([(0, 0.85, 0), (0, -0.80, 0)], lambda t: 0.020 + 0.006 * math.sin(t * 40) ** 8, blk, n=10, steps=22)
    for q in range(4):
        a = TAU * q / 4 + 0.4
        M = RY(math.degrees(a))
        sheet(lambda u, v: M @ Vector((0.004 + (u) * 0.085 * math.sin(min(1, (1 - v) * 1.6 + .02) * PI / 2) * (1 if v < .9 else (1 - (v - .9) * 7)), lerp(-1.16, -0.74, 1 - v if False else v), 0)), 3, 9, stl, su=0.08, sv=0.4, solid=0.010)
    tube([(0, -1.14, 0), (0, -0.70, 0)], lambda t: 0.004 + 0.022 * t, stl, n=8, steps=6)
    for y in (-0.70, -0.62, 0.40, 0.86):
        tube([(0, y, 0), (0, y - 0.03, 0)], 0.030, gd, n=12, steps=2)
    fletch(0.44, 0.84, 0.13, fth, 4, r=0.018)


@bit('hatchet')
def _():
    tube([(0, 0.0, -0.36), (0, 0.02, -0.1), (0, 0.0, 0.17)], lambda t: (0.022, 0.028 + 0.006 * (1 - t)), wd, n=10, steps=9)
    axe_head(Tr(0, 0, 0.12), 0.21, 0.24, 0.045, stl, 'hips', beard=0.25)
    for z in (-0.33, -0.29, -0.25, -0.21):
        tube([(0.026 * math.cos(TAU * i / 8), 0.012 + 0.032 * math.sin(TAU * i / 8), z + 0.004 * i / 8) for i in range(9)], 0.007, le, n=5, steps=10)
    tube([(0, 0.0, -0.36), (0, 0.05, -0.44), (0.03, 0.08, -0.5)], 0.006, red, n=5, steps=6)


@bit('boulder')
def _():
    shard((0, 0, 0), (0.98, 0.98, 0.98), rockm, seed=11, n=22, m=14, flat=False)
    for i in range(7):
        a, b = rn.uniform(0, TAU), rn.uniform(-0.9, 0.9)
        d = Vector((math.cos(a) * math.cos(b), math.sin(a) * math.cos(b), math.sin(b)))
        shard(tuple(d * 0.86), (0.24, 0.24, 0.2), rock, seed=30 + i, n=9, m=6)


@bit('chip')
def _():
    shard((0, 0, 0), (0.5, 0.42, 0.36), rock, seed=5, n=9, m=6)


@bit('chipd')
def _():
    shard((0, 0, 0), (0.5, 0.36, 0.42), rockd, seed=9, n=9, m=6)


def netting(mat, r, n, sag, w):
    P = lambda i, j: Vector((r * j / n * math.cos(TAU * i / 12), r * j / n * math.sin(TAU * i / 12), 0.10 + sag * (1 - (j / n) ** 2) + 0.02 * math.sin(i * 2.1 + j * 1.7)))
    for i in range(12):
        tube([P(i, j) for j in range(1, n + 1)], w, mat, n=5, steps=n * 2)
    for j in range(1, n + 1):
        pts = []
        for i in range(13):
            pts.append(P(i % 12, j) if i % 12 or True else 0)
        tube(pts, w * (1.5 if j == n else 1), mat, n=5, steps=26, cap=(0, 0))
    for i in range(12):
        for j in range(1, n):
            ball(tuple(P(i, j)), w * 1.9, mat, n=6, m=4, bone='hips')


@bit('net')
def _():
    netting(rp, 0.72, 4, 0.16, 0.014)
    for i in range(12):
        a = TAU * i / 12
        ball((0.76 * math.cos(a), 0.76 * math.sin(a), 0.09), 0.055, rock, n=9, m=6, bone='hips')


@bit('gillnet')
def _():
    netting(rpg, 1.0, 5, 0.22, 0.012)
    for i in range(12):
        a = TAU * i / 12
        c = (1.03 * math.cos(a), 1.03 * math.sin(a), 0.07)
        if i % 2:
            ball(c, (0.05, 0.05, 0.045), red, n=10, m=6, bone='hips')
        else:
            lathe([(0, -0.05), (0.03, -0.045), (0.036, 0), (0.03, 0.045), (0, 0.05)], irn, n=8, c=c, bone='hips')


def jaw(open_):
    r = 0.46
    for s in (1, -1):
        ang = 0.12 if open_ else 1.35
        M = Matrix.Rotation(-s * ang, 4, 'X')
        pts = [M @ Vector((r * math.cos(PI * i / 12), s * r * math.sin(PI * i / 12), 0)) + Vector((0, 0, 0.06)) for i in range(13)]
        tube(pts, (0.022, 0.030), rst, n=8, steps=24)
        for i in range(1, 12):
            p = pts[i]
            up = (M @ Vector((0, 0, 1)) if open_ else M @ Vector((0, 0, 1)))
            inn = (Vector((0, 0, 0.06)) - p).normalized()
            d = (up * 0.8 + inn * 0.35).normalized()
            tube([p, p + d * (0.13 if i % 2 else 0.09)], lambda t: 0.020 * (1 - t) + 0.001, stl, n=6, steps=3)


@bit('trap')
def _():
    jaw(True)
    lathe([(0, 0.02), (0.17, 0.02), (0.19, 0.035), (0.17, 0.055), (0.05, 0.065), (0, 0.065)], rst, n=20, bone='hips')
    box((0, 0, 0.022), (1.12, 0.085, 0.022), irn, 'hips', bevel=0.006)
    for s in (1, -1):
        tube([(s * 0.47, -0.05, 0.03), (s * 0.57, -0.06, 0.06), (s * 0.62, 0, 0.03), (s * 0.57, 0.06, 0.06), (s * 0.47, 0.05, 0.03)], (0.012, 0.03), stl, n=6, steps=12)
    links([(0.55, 0.0, 0.03), (0.72, 0.10, 0.03), (0.80, 0.28, 0.03), (0.70, 0.42, 0.03)], 0.028, 0.009, irn, 'hips')


@bit('trapshut')
def _():
    jaw(False)
    box((0, 0, 0.022), (1.12, 0.085, 0.022), irn, 'hips', bevel=0.006)
    for s in (1, -1):
        tube([(s * 0.47, -0.05, 0.03), (s * 0.52, -0.05, 0.16), (s * 0.50, 0, 0.26), (s * 0.52, 0.05, 0.16), (s * 0.47, 0.05, 0.03)], (0.012, 0.03), stl, n=6, steps=12)


@bit('hook')
def _():
    fishhook(RX(-90) @ Tr(0, 0, 0.1) @ RZ(180), 0.15, 0.028, stl, 'hips')
    tube([(0.055 * math.cos(TAU * i / 10), 0.0, 0.055 * math.sin(TAU * i / 10)) for i in range(11)], 0.016, irn, n=6, steps=14, cap=(0, 0))
    ball((0, -0.10, 0), (0.06, 0.08, 0.06), irn, n=12, m=8, bone='hips')
    for i, c in enumerate((red, fth2, red)):
        feather(RX(90) @ RZ(120 * i), 0.26, 0.06, c, 'hips', bend=0.3)


@bit('feather')
def _():
    for i, (a, L) in enumerate(((0, 0.62), (24, 0.48), (-24, 0.48))):
        feather(Tr(0, 0.24, 0) @ RZ(a) @ RX(90) , L, 0.15, fth, 'hips', bend=0.06, quill=stl, notch=0.25, n=10)
    tube([(0, 0.22, 0), (0, 0.42, 0)], lambda t: 0.018 * (1 - 0.6 * t), stl, n=7, steps=4)
    tube([(0, -0.36, -0.035), (0, 0.22, 0)], lambda t: 0.004 + 0.012 * t, stl, n=6, steps=5)


@bit('umbrella')
def _():
    umbrella(Tr(0, 0, -0.45), 'hips', None, k=1.35)


@bit('star')
def _():
    pts = []
    for i in range(4):
        a = TAU * i / 4
        for da, r in ((-0.62, 0.115), (-0.30, 0.20), (0.02, 0.56), (0.20, 0.26), (0.42, 0.12)):
            pts.append((math.cos(a + da) * r, math.sin(a + da) * r))
    plate(pts, 0.035, stl, 'hips', bevel=0.012, crown=0.012)
    lathe([(0.055, -0.026), (0.12, -0.026), (0.125, 0), (0.12, 0.026), (0.055, 0.026), (0.05, 0), (0.055, -0.026)], blk, n=22, bone='hips')
    for i in range(4):
        a = TAU * i / 4 - 0.25
        ball((math.cos(a) * 0.2, math.sin(a) * 0.2, 0.02), 0.018, gd, n=8, m=5, bone='hips')


@bit('log')
def _():
    tube([(0, 0, 0.02), (0.01, 0, 0.5), (-0.01, 0, 0.98)], lambda t: 0.21 + 0.012 * math.sin(t * 17), bark, n=18, steps=9, cap=(0, 0))
    for z in (0.02, 0.98):
        lathe([(0, 0), (0.17, 0.0), (0.205, -0.012)] if z < .5 else [(0.205, -0.012), (0.17, 0.0), (0, 0.0)], cut, n=18, c=(0, 0, z), bone='hips')
    tube([(0.18, 0, 0.6), (0.34, 0.02, 0.72), (0.38, 0.02, 0.86)], lambda t: 0.06 * (1 - 0.4 * t), bark, n=9, steps=6)
    for z in (0.26, 0.74):
        tube([(0.225 * math.cos(TAU * i / 14), 0.225 * math.sin(TAU * i / 14), z + 0.01 * math.sin(i)) for i in range(15)], 0.020, rp, n=6, steps=22, cap=(0, 0))
    box((0, -0.222, 0.5), (0.15, 0.008, 0.26), fth2, 'hips', bevel=0.002)
    box((0, -0.228, 0.52), (0.03, 0.006, 0.16), red, 'hips', bevel=0.002)


@bit('lantern')
def _():
    def f(a, t):
        return 1 - 0.035 * (0.5 + 0.5 * math.cos(a * 16))
    lathe([(0.10, -0.29), (0.20, -0.24), (0.28, -0.12), (0.30, 0.0), (0.28, 0.12), (0.20, 0.24), (0.10, 0.29)], pap, n=48, bone='hips', fn=f)
    lathe([(0, -0.33), (0.11, -0.33), (0.12, -0.30), (0.11, -0.27), (0, -0.27)], gd, n=20, bone='hips')
    lathe([(0, 0.27), (0.11, 0.27), (0.12, 0.30), (0.11, 0.33), (0, 0.33)], gd, n=20, bone='hips')
    for z in (-0.12, 0.0, 0.12):
        r = 0.302 if z == 0 else 0.283
        tube([(r * math.cos(TAU * i / 20), r * math.sin(TAU * i / 20), z) for i in range(21)], 0.007, gd, n=5, steps=30, cap=(0, 0))
    tube([(0, 0, 0.33), (0, 0, 0.5)], 0.008, blk, n=5, steps=2)
    tassel((0, 0, -0.33), 0.26, 0.028, red, 'hips', knot=gd)


@bit('pot')
def _():
    lathe([(0, -0.2), (0.11, -0.2), (0.17, -0.14), (0.21, -0.02), (0.19, 0.09), (0.10, 0.15), (0.085, 0.18), (0.12, 0.215), (0.10, 0.225), (0.07, 0.20), (0, 0.19)], pot, n=26, bone='hips')
    lathe([(0, 0.196), (0.075, 0.196), (0.07, 0.202), (0, 0.206)], ink, n=18, bone='hips')
    tube([(0.205 * math.cos(TAU * i / 16), 0.205 * math.sin(TAU * i / 16), 0.03) for i in range(17)], 0.012, gd, n=6, steps=24, cap=(0, 0))
    for i in range(6):
        a = TAU * i / 6
        tube([(0.17 * math.cos(a), 0.17 * math.sin(a), 0.13), (0.2 * math.cos(a), 0.2 * math.sin(a), 0.06), (0.21 * math.cos(a + .1), 0.21 * math.sin(a + .1), -0.02 - 0.05 * (i % 3))], lambda t: 0.020 * (1 - 0.3 * t), ink, n=6, steps=8)


# Bourbon's wall: slabs of the floor, stood up
@bit('wall')
def _():
    for i in range(7):
        x = (i - 3) * 0.72 + rn.uniform(-0.06, 0.06)
        h = 1.55 + 0.35 * math.sin(i * 2.4) - 0.1 * abs(i - 3)
        shard((x, rn.uniform(-0.1, 0.1), h * 0.36), (0.46, 0.40, h * 0.66), rockm, seed=50 + i, n=11, m=8, rot=Matrix.Rotation(rn.uniform(-0.14, 0.14), 3, 'Y') @ Matrix.Rotation(rn.uniform(-0.2, 0.2), 3, 'X'))
    for i in range(12):
        x = rn.uniform(-2.5, 2.5)
        shard((x, rn.choice((-1, 1)) * rn.uniform(0.35, 0.6), 0.1), (rn.uniform(0.14, 0.28),) * 3, rock, seed=80 + i, n=8, m=5)
    for i in range(4):
        x = -2 + i * 1.3
        tube([(x, -0.42, 0.0), (x + 0.15, -0.46, 0.45), (x + 0.4, -0.36, 0.8), (x + 0.42, -0.1, 1.2)], lambda t: 0.05 * (1 - 0.7 * t), root, n=7, steps=10)


# roots that burst out of the floor
@bit('root')
def _():
    for i in range(5):
        a = TAU * i / 5 + 0.3
        c, s = math.cos(a), math.sin(a)
        r, h = rn.uniform(0.26, 0.4), rn.uniform(0.75, 1.2)
        tube([(c * r * 0.4, s * r * 0.4, -0.15), (c * r, s * r, h * 0.35), (c * r * 0.75 + s * 0.12, s * r * 0.75 - c * 0.12, h * 0.75), (c * r * 0.1 + s * 0.2, s * r * 0.1 - c * 0.2, h)], lambda t: 0.085 * (1 - t) ** 0.8 + 0.006, root, n=9, steps=12, fn=None)
        for k in range(2):
            t = 0.45 + 0.25 * k
            leaf(Tr(c * r * (1 - 0.2 * k), s * r * (1 - 0.2 * k), h * t) @ RZ(math.degrees(a) + 40 * (k * 2 - 1)) @ RX(50), 0.16, 0.09, leafm, 'hips')


@bit('rock')
def _():  # a piece of floor flung up
    shard((0, 0, 0.14), (0.42, 0.36, 0.34), rockm, seed=71, n=11, m=7)
    shard((0.3, 0.12, 0.08), (0.22, 0.2, 0.2), rock, seed=72, n=8, m=5)
    shard((-0.25, -0.2, 0.06), (0.2, 0.2, 0.16), rock, seed=73, n=8, m=5)


@bit('cage')
def _():  # Emman's catch box, burst open
    box((0, 0, 0.05), (0.8, 0.6, 0.08), wdk, 'hips', bevel=0.01)
    for x in (-0.36, 0.36):
        for y in (-0.26, 0.26):
            box((x, y, 0.34), (0.07, 0.07, 0.6), wdk, 'hips', bevel=0.008)
    for i in range(5):
        tube([(-0.3 + i * 0.15, 0.26, 0.06), (-0.3 + i * 0.15, 0.26, 0.62)], 0.014, irn, n=6, steps=2)
    box((0, 0, 0.65), (0.82, 0.62, 0.05), wdk, 'hips', bevel=0.008)


@bit('coin')
def _():
    lathe([(0, -0.028), (0.17, -0.028), (0.19, -0.02), (0.19, 0.02), (0.17, 0.028), (0.150, 0.028), (0.140, 0.016), (0, 0.016)], gd, n=26, bone='hips', M=RX(90))
    plate([(0.0, 0.10), (0.07, 0.0), (0.0, -0.10), (-0.07, 0.0)], 0.03, gd, 'hips', bevel=0.006, M=Tr(0, -0.02, 0) @ RX(90) if False else Tr(0, -0.02, 0) @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1))))


@bit('fish')
def _():  # what the tide brings
    ball((0, 0, 0), (0.09, 0.28, 0.13), sea, n=14, m=12, bone='hips')
    sheet(lambda u, v: Vector((0, 0.24 + v * 0.2, (u - 0.5) * (0.06 + v * 0.3))), 3, 4, sea, su=0.2, sv=0.2, solid=0.012)
    for s in (1, -1):
        ball((0.075 * s, -0.17, 0.03), 0.022, ink, n=8, m=6, bone='hips')


def out(sheet='bits', cols=6, gap=7.0, spp=(10, 6, 4)):
    """Lay every piece out on a grid, bake one sheet for all, and write them as one file with a named group each."""
    names = [w[0] for w in WHO]
    off = {}
    for i, (n, a, b) in enumerate(WHO):
        off[i] = (i % cols * gap, i // cols * gap)
        for o in PARTS[a:b]:
            o.location.x += off[i][0]; o.location.y += off[i][1]
            at = o.data.attributes.new('grp', 'INT', 'FACE'); at.data.foreach_set('value', [i] * len(o.data.polygons))
    bpy.context.view_layer.update()
    ob = join(list(PARTS)); PARTS.clear()
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    unwrap(ob)
    size = int(os.environ.get('SIZE', 2048))
    if not os.environ.get('NOBAKE'):
        bake(ob, size, sheet, spp)
    q = gather(ob, None, names)
    vg = np.zeros(len(q['P']), np.int32); vg[q['I'].reshape(-1)] = np.repeat(q['G'], 3)
    O = np.array([[off[i][0], 0, -off[i][1]] for i in range(len(WHO))], np.float32)
    q['P'] = q['P'] - O[vg]
    c, m = pack_mesh(q, False)
    m['groups'] = names
    write(f'{OUT}/{sheet}.bin', c, m)
    for v, s, k in m['parts']:
        print(names[v], k // 3)


if __name__ == '__main__':
    out()
