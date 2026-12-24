"""The forest's own soldiers. python folk.py melee|ranged|siege|super
Nobody forged them: river stones, bark, roots and leaves that got up and walked. Each side shows in the leaves, the buds, the shell and the light."""
import os, sys, math, random
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [H, os.path.dirname(H)]
from mapkit import *
from wear import *
import kit, wk

who = sys.argv[1]; reset(); rn = random.Random(7)
RT = lambda a, ax='Z': Matrix.Rotation(a, 4, ax)
TR = lambda *v: Matrix.Translation(v)
SC = lambda *v: Matrix.Diagonal((*v, 1))
st = stone('stone', '#8b9088', '#3f4642', moss=('#5f8a2c', 0.60), rgh=0.78, scale=2.2, crack=0.7, wear=0.9, wearcol='#c9ccb8')
sk = stone('stoned', '#5c645f', '#252b2a', moss=('#4d7426', 0.66), rgh=0.82, scale=2.4, crack=0.6, wear=0.8, wearcol='#a2a894')
bk = wood('bark', '#7a5a3a', '#2f2013', rgh=0.86, scale=1.3, wear=0.7, wearcol='#b9935f')
pw = wood('pale', '#cfae78', '#93693a', rgh=0.62, scale=1.0, wear=0.6, wearcol='#f0dcae')
def leafmat(name, col, dark, vein, rgh=0.5, wear=0.5, wc=None):
    """A leaf laid out on u, v: a pale rib, slanting veins, a darker rim."""
    def b(g, P, W):
        q = g.n('SeparateXYZ', _0=P).outputs; d = g.m2('ABSOLUTE', g.minus(q[0], 0.5)); n = g.noise(W, 22, 4)
        c = g.mix(g.rng(g.plus(g.mul(d, 1.2), g.mul(n, 0.7)), 0.25, 0.95), col, dark)
        s = g.m2('SINE', g.mul(g.minus(q[1], g.mul(d, 0.55)), 52.0)); v = g.mul(g.rng(s, 0.80, 1.0), g.rng(d, 0.50, 0.30)); r = g.rng(d, 0.045, 0.012)
        k = g.m2('MAXIMUM', g.mul(v, 0.45), g.mul(r, 0.85)); return dict(col=g.mix(k, c, vein), rgh=rgh, h=g.minus(g.mul(n, 0.3), g.mul(k, -0.8)), hs=0.006)
    return surface(name, b, wear=wear, wearcol=wc, ao=0.75, aod=0.09, top=0.22)



def mossmat():
    def b(g, P, W):
        a = g.noise(W, 9, 5, 0.65); f = g.noise(W, 70, 5, 0.7); v = g.vor(W, 95, 'F1'); t = g.plus(g.mul(a, 0.55), g.mul(f, 0.45))
        c = g.ramp(t, [(0.32, '#1d3310'), (0.46, '#3f6420'), (0.58, '#64862c'), (0.72, '#93a944')]); c = g.mix(g.mul(g.rng(v, 0.25, 0.7), 0.5), c, '#1a2c0e')
        return dict(col=c, rgh=0.96, h=g.minus(g.mul(f, 1.4), g.mul(v, 1.2)), hs=0.014)
    return surface('moss', b, wear=0.35, wearcol='#a9bd55', ao=0.85, aod=0.10, top=0.3)


ms = mossmat()
cl = leafmat('clover', '#5f9434', '#2c5a22', '#a4cc62', wc='#b4d670')
dk = plain('hollow', '#0b0d0b', rgh=0.95, ao=0.2)
glo = plain('glow', '#ffffff', rgh=0.2, emi=1.0)
cr = plain('crystal', '#c9d2d8', rgh=0.08, emi=0.16)
eg = plain('eyerim', '#d8d8d8', rgh=0.2, emi=0.42)
mw, tw = 'weapR', 'weapL'


lf = leafmat('leaf', '#4f9a34', '#1f5224', '#b7d873', wc='#c6e27e')
ld = leafmat('leafd', '#2f6e36', '#123a22', '#7fb85c', wc='#8cc266')
tl = leafmat('leaft', '#cfcfcf', '#6f6f6f', '#ffffff', wc='#ffffff', rgh=0.42)


def blade_(M, L, w, mat, bone, bend=0.6, cup=0.25, n=7, team=0, tip=1.5, base=0.25, th=0.006, wav=0.0, seed=0):
    """One broad leaf: starts at the origin, grows along +Z and leans to -Y. M puts it in place."""
    def f(u, v):
        x = u * 2 - 1; pr = (math.sin(PI * min(1.0, base * (1 - v) + v) ** 0.85) ** 0.75) * (1 - 0.15 * v) if v < 0.995 else 0.0
        if v < 0.02: pr = max(pr, 0.18)
        a = bend * v; y = -L * v * math.sin(a * 0.9); z = L * v * math.cos(a * 0.9); k = cup * w * x * x * pr
        k += wav * w * math.sin(v * 13 + seed + x * 2) * abs(x)
        return Vector((x * w * 0.5 * pr, y + k * math.cos(a) * -1, z + k * math.sin(a) * -1))
    return sheet(f, 6, n, mat, bone=bone, su=1.0, sv=1.0, solid=th, M=M, team=team, offset=0)


def stone_(seed, c, size, mat, bone, rot=None, tris=260, moss=0, **k):
    """A river stone: broken once, then rolled round."""
    s = np.array(size); kw = dict(cuts=0, chip=0.0, round_=0.16, strata=0.02, rough=0.02, sides=7, tilt=0.2, top=0.35); kw.update(k); f0 = wk.rock_field(seed, size, **kw)
    def f(P):
        e = (np.sqrt(((P / (s * 0.5)) ** 2).sum(-1)) - 1.0) * float(s.min()) * 0.5; a = f0(P); r = 0.10 * float(s.min()); h = np.maximum(r - np.abs(a - e), 0) / r; return np.maximum(a * 0.55 + e * 0.45, a - 0.2 * float(s.min())) + h * 0
    V, F = wk.march(f, -s * 0.62, s * 0.62, max(size) / 26); M = TR(*c) @ (rot or Matrix())
    o = part([tuple(v) for v in V], [tuple(int(i) for i in q[::-1]) for q in F], mat, bone=bone, M=M, angle=70, flip=M.determinant() < 0)
    d = o.modifiers.new('d', 'DECIMATE'); d.ratio = min(1.0, tris / len(F)); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='d'); return o


def pad(c, r, bone, seed=0, n=26, leaf_=0.075, M=None):
    """A cushion of moss with clover standing in it; c the middle, r its three radii."""
    M = M or Matrix(); h = lambda d: 1 + 0.13 * math.sin(d.x * 7 + seed) * math.cos(d.y * 6 - seed) + 0.09 * math.sin(d.x * 17 + d.y * 13 + seed * 3) + 0.05 * math.sin(d.y * 29 - d.x * 19)
    ball(c, r, ms, n=22, m=9, bone=bone, fn=h, M=M); q = random.Random(seed + 5)
    for i in range(n):
        a = i * 2.39996 + q.uniform(-.3, .3); k = math.sqrt((i + .5) / n) * 0.93; z = math.sqrt(max(0, 1 - k * k)); p = Vector((c[0] + math.cos(a) * r[0] * k, c[1] + math.sin(a) * r[1] * k, c[2] + r[2] * z * 0.95)); L = leaf_ * q.uniform(.7, 1.25)
        blade_(M @ TR(*p) @ RT(a + PI / 2 + q.uniform(-.7, .7)) @ RT(0.45 + 0.75 * k, 'X'), L, L * 0.72, cl if i % 3 else lf, bone, bend=0.8, cup=0.35, n=3, th=0.004)


def lights(x=0.135, z=1.32, r=(0.058, 0.070), y=None, tilt=0.0, R=HEAD_R):
    """Two eyes that burn in the side's colour with a white heart."""
    for s, L in ((1, 'L'), (-1, 'R')):
        dx, dz = x / R[0], (z - HEAD_C.z) / R[2]; yy = -R[1] * math.sqrt(max(0.05, 1 - dx * dx - dz * dz)) if y is None else y
        M = TR(x * s, yy, z) @ RT(math.asin(clamp(dx, -1, 1)) * s * 0.85) @ RT(tilt * s, 'Y')
        ball((0, 0, 0), (r[0], 0.024, r[1]), eg, n=16, m=10, bone='eye' + L, M=M, team=1); ball((0, -0.017, r[1] * 0.10), (r[0] * 0.42, 0.014, r[1] * 0.44), glo, n=10, m=7, bone='eye' + L, M=M)


def root_arm(s, r=1.0, mat=None):
    arm(s, mat or bk, n=8, r=(0.066 * r, 0.052 * r, 0.058 * r), puff=lambda t: 1 + 0.13 * math.sin(t * 17 + s))
    for q in (0.6, 2.7): tube([armM(s) @ Vector((math.cos(q + t * 4.0) * 0.060 * r, math.sin(q + t * 4.0) * 0.060 * r, -0.02 - 0.30 * t)) for t in [i / 6 for i in range(7)]], 0.015 * r, bk, n=5, steps=12, bone=('fore' if q > 1 else 'arm') + ('L' if s > 0 else 'R'))


def root_leg(s, foot, r=1.0, k=1.0):
    L = 'L' if s > 0 else 'R'; leg(s, bk, n=9, r=(0.092 * r, 0.072 * r, 0.076 * r), z1=0.05, puff=lambda t: 1 + 0.10 * math.sin(t * 15 + s))
    stone_(21 + s, (HIP.x * s * k, -0.045, 0.062), (0.175 * r, 0.25 * r, 0.14 * r), foot, 'foot' + L, tris=150)


def mantle(mats, z, r, L, w, n, bone, drop, turn=0.0, team=0, bend=0.9, j=0.08, front=1.0):
    """Leaves laid in a ring, tips down, like a cape of them."""
    for i in range(n):
        a = turn + TAU * i / n; k = 1 + j * math.sin(i * 2.7); d = Vector((math.cos(a), math.sin(a), 0)); f = front if d.y < -0.6 else 1.0
        M = TR(d.x * r[0], d.y * r[1], z + 0.012 * (i % 2)) @ RT(a + PI / 2) @ RT(drop, 'X'); m = mats[i % len(mats)]
        blade_(M, L * k * f, w, m, bone, bend=bend, cup=-0.22, team=team if m is tl else 0, n=5, wav=0.03, seed=i)


if who == 'melee':
    # a river stone with a sprout on it, a slice of trunk for a shield, a stone bound in a root for a club
    torso(bk, w=0.178, d=0.146, n=14, puff=1.02); neck(bk, 0.085)
    for s in (1, -1): root_arm(s); stone_(31 + s, tuple(hand_m(s) @ Vector((0, 0, -0.02))), (0.16, 0.17, 0.15), st, 'hand' + ('L' if s > 0 else 'R'), tris=130); root_leg(s, st)
    stone_(12, tuple(HEAD_C), (0.86, 0.80, 0.78), st, 'head', tris=1000, sides=8, round_=0.22)
    # the face: a worn hollow with two lights in it
    ball((0, -0.300, 1.315), (0.265, 0.115, 0.150), dk, n=20, m=12, bone='head'); lights(x=0.118, z=1.318, r=(0.056, 0.074), y=-0.408)
    def lid(u, v): a = lerp(-1.0, 1.0, u); e = math.cos(a * 1.45) ** 0.6; return Vector((math.sin(a) * 0.350, -math.cos(a) * 0.375 - 0.040 * math.sin(v * PI) * e + 0.03 * (1 - e), 1.462 + (v - 0.5) * 0.105 * e - 0.070 * math.sin(a) ** 2 - 0.030 * math.exp(-(a / 0.22) ** 2)))
    sheet(lid, 18, 6, st, bone='head', su=0.7, sv=0.1, solid=0.04, offset=0, weld=1e-4)
    # moss over the crown, a few hanging bits, three big leaves in the side's colour
    pad((0.0, 0.03, 1.665), (0.285, 0.265, 0.085), 'head', 1, 34, 0.085); pad((0.20, 0.16, 1.575), (0.17, 0.17, 0.075), 'head', 2, 12, 0.07); pad((-0.24, 0.02, 1.560), (0.13, 0.17, 0.070), 'head', 3, 9, 0.065)
    for i, (a, dr, L, w) in enumerate(((-PI / 2 - 0.1, 0.62, 0.40, 0.30), (0.45, 0.66, 0.43, 0.31), (PI - 0.35, 0.60, 0.42, 0.30), (PI / 2 + 0.2, 0.40, 0.36, 0.26))):
        blade_(TR(0.03 * math.cos(a), 0.03 * math.sin(a) + 0.02, 1.735) @ RT(a + PI / 2) @ RT(dr, 'X'), L, w, tl, 'head', bend=1.05, cup=0.30, team=1, n=7)
    tube([(0, 0.02, 1.70), (0.01, 0.02, 1.80)], 0.028, bk, n=7, steps=3, bone='head'); ball((0.005, 0.015, 1.825), (0.045, 0.045, 0.055), glo, n=10, m=8, bone='head', team=1)
    mantle([tl, lf], 0.945, (0.115, 0.105), 0.27, 0.19, 10, 'chest', 1.95, team=1, bend=0.75); mantle([lf, ld], 0.60, (0.150, 0.125), 0.27, 0.15, 11, 'hips', 2.55, bend=0.35, turn=0.2)
    tube([(math.cos(a) * 0.182, math.sin(a) * 0.150, 0.585 + 0.012 * math.sin(a * 3)) for a in [TAU * i / 18 for i in range(19)]], 0.022, bk, n=6, steps=30, bone='hips', cap=(0, 0), up=(0, 0, 1))
    W = weap(-1) @ SC(-1, 1, 1); M = W @ RT(math.radians(74), 'X')
    tube([(0, 0, -0.11), (0.006, 0.004, 0.10), (-0.006, 0, 0.34)], lambda t: 0.026 + 0.012 * t + 0.004 * math.sin(t * 13), bk, n=9, steps=10, bone=mw, M=M)
    stone_(44, (0, 0, 0), (0.24, 0.27, 0.29), st, mw, rot=M @ TR(0, 0, 0.42), tris=260)
    for q in (0.0, 2.1, 4.2): tube([(math.cos(q + t * 1.6) * (0.045 + 0.085 * math.sin(t * PI)), math.sin(q + t * 1.6) * (0.045 + 0.095 * math.sin(t * PI)), 0.22 + 0.36 * t) for t in [i / 6 for i in range(7)]], 0.017, bk, n=5, steps=12, bone=mw, M=M)
    S = weap(1) @ TR(0.075, -0.02, 0.10) @ RT(PI / 2, 'Y')
    wob = lambda a: 1 + 0.045 * math.sin(a * 3 + 0.5) + 0.03 * math.sin(a * 7)
    lathe([(0.0, 0.034), (0.215, 0.030), (0.215, -0.012), (0.0, -0.016)], pw, n=30, bone=tw, M=S, fn=lambda a, t: wob(a)); lathe([(0.200, 0.042), (0.238, 0.036), (0.246, 0.0), (0.232, -0.026), (0.204, -0.02)], bk, n=30, bone=tw, M=S, fn=lambda a, t: wob(a) * (1 + 0.02 * math.sin(a * 23)))
    for q in (0.10, 0.155): lathe([(q, 0.036), (q + 0.022, 0.0355), (q + 0.022, 0.030), (q, 0.030)], glo if q > 0.12 else pw, n=30, bone=tw, M=S, team=1 if q > 0.12 else 0, fn=lambda a, t: wob(a))
    for i in range(3): blade_(S @ TR(0, 0, 0.034) @ RT(TAU * i / 3 + 0.5) @ RT(1.28, 'X'), 0.165, 0.105, tl, tw, bend=0.25, cup=0.3, team=1, n=5)
    for a, r in ((2.0, .05), (2.35, .042), (4.6, .046)): ball((math.cos(a) * 0.235, math.sin(a) * 0.235, 0.012), (r, r, r * 0.6), ms, n=9, m=6, bone=tw, M=S)
    done('../creeps/' + who, [weap_bone(1), weap_bone(-1)], {}, rig='man', tris=5600, low=2500)

elif who == 'ranged':
    # a flower that has not opened: petals close round a pale seed face, a fern crook holds the light
    torso(bk, w=0.150, d=0.128, n=14); neck(bk, 0.075)
    for s in (1, -1): root_arm(s, 0.90); fist(s, bk, size=1.0); root_leg(s, sk, 0.86)
    ball(HEAD_C + Vector((0, 0.01, -0.02)), (0.350, 0.335, 0.345), pw, n=24, m=16, bone='head')
    ball((0, -0.262, 1.305), (0.215, 0.100, 0.135), dk, n=18, m=10, bone='head'); lights(x=0.105, z=1.305, r=(0.050, 0.062), y=-0.352)
    def petal(a, w, lo, hi, out, tw_, mat, team, k=1.0, open_=0.0):
        """From the chin's level up over the crown, closing to a point."""
        def f(u, v):
            x = (u * 2 - 1); th = lerp(lo, hi, v); ww = w * math.sin(PI * (0.20 + 0.78 * v ** 0.85)) ** 0.8; b = a + x * ww + tw_ * v * v; r = out + 0.030 * (1 - x * x) + open_ * (1 - v) ** 3
            c, s = math.cos(th), math.sin(th); top = smooth((v - 0.70) / 0.30)
            return Vector((math.cos(b) * c * 0.392 * r, math.sin(b) * c * 0.375 * r + 0.05 * top, 1.35 + s * 0.40 * r * k + 0.17 * top * top))
        return sheet(f, 7, 11, mat, bone='head', su=1.0, sv=1.0, solid=0.016, offset=1, flip=False, team=team)
    for i, a in enumerate((PI / 2, 0.42, PI - 0.42)): petal(a, 0.98, -0.95, 1.53, 1.02, 0.35, tl, 1, open_=0.05)
    for i, a in enumerate((-0.62, PI + 0.62, PI / 2 + 0.95, PI / 2 - 0.95)): petal(a, 0.62, -0.75, 1.50, 1.10, 0.45, tl, 1, open_=0.10)
    petal(-PI / 2, 0.60, 0.42, 1.50, 1.09, 0.2, tl, 1, open_=0.12)
    for i in range(6): a = TAU * i / 6 + 0.26; petal(a, 0.34, -1.25, 0.10 if math.sin(a) > -0.6 else -0.75, 1.15, 0.0, lf, 0, open_=0.05)
    tube([(0, 0.06, 1.86), (0.02, 0.09, 1.95), (0.07, 0.12, 1.98)], lambda t: 0.034 * (1 - 0.75 * t), lf, n=7, steps=8, bone='head')
    mantle([lf, tl], 0.93, (0.105, 0.095), 0.25, 0.17, 8, 'chest', 2.05, team=1, bend=0.7, turn=0.3); mantle([ld, lf], 0.66, (0.120, 0.105), 0.40, 0.17, 10, 'hips', 2.62, bend=0.30); mantle([lf, tl], 0.68, (0.128, 0.112), 0.27, 0.14, 8, 'hips', 2.50, bend=0.35, team=1, turn=0.4)
    W = weap(-1) @ SC(-1, 1, 1); M = W @ RT(math.radians(60), 'X')
    tube([(0, 0, -0.42), (0.012, 0, 0.0), (0, 0, 0.42), (0, 0.01, 0.58), (0, -0.05, 0.74), (0, -0.17, 0.77), (0, -0.23, 0.67), (0, -0.17, 0.585)], lambda t: 0.027 * (1 - 0.55 * t) + 0.004 * math.sin(t * 19), bk, n=8, steps=34, bone=mw, M=M)
    ball((0, -0.125, 0.635), 0.074, glo, n=14, m=10, bone=mw, M=M, team=1)
    for i, (z, a, L) in enumerate(((0.44, 0.4, .19), (0.50, 2.6, .20), (0.36, 4.6, .16), (0.72, 1.3, .15), (0.70, 3.6, .15))): blade_(M @ TR(0, 0.0, z) @ RT(a) @ RT(0.95, 'X'), L, 0.085, lf if i % 2 else tl, mw, bend=0.8, cup=0.25, n=5, team=0 if i % 2 else 1)
    done('../creeps/' + who, [weap_bone(1), weap_bone(-1)], {}, rig='man', tris=5800, low=2600)

elif who == 'super':
    # an old boulder that woke: shoulders like cliffs, branches for a crown, light in its cracks
    lv = stone('lava', '#7b827c', '#343b39', moss=('#5f8a2c', 0.52), rgh=0.80, scale=1.9, crack=0.9, wear=0.9, wearcol='#c2c6b2')
    stone_(3, (0, 0.01, 0.80), (0.60, 0.51, 0.52), lv, 'chest', tris=520); stone_(4, (0, 0.0, 0.52), (0.42, 0.36, 0.24), sk, 'hips', tris=220); neck(sk, 0.10)
    for s in (1, -1):
        L = 'L' if s > 0 else 'R'; root_arm(s, 1.25, sk); stone_(50 + s, (0.360 * s, 0.01, 1.00), (0.43, 0.43, 0.38), lv, 'arm' + L, rot=RT(0.35 * s, 'Y'), tris=340)
        stone_(60 + s, (0, 0, 0), (0.23, 0.24, 0.25), lv, 'fore' + L, rot=armM(s) @ TR(0, 0, -0.27), tris=220); stone_(70 + s, (0, 0, 0), (0.22, 0.24, 0.21), st, 'hand' + L, rot=hand_m(s), tris=200)
        leg(s, sk, n=9, r=(0.115, 0.10, 0.10), z1=0.06); stone_(80 + s, (HIP.x * 1.12 * s, -0.03, 0.24), (0.22, 0.24, 0.22), lv, 'shin' + L, tris=160); stone_(90 + s, (HIP.x * 1.15 * s, -0.06, 0.075), (0.25, 0.34, 0.17), lv, 'foot' + L, tris=180)
        pad((0.37 * s, 0.02, 1.165), (0.175, 0.170, 0.060), 'arm' + L, 6 + s, 14, 0.075)
        # crystals in the side's colour out of the shoulders
        for i, (x, y, z, dx, dy, h, r) in enumerate(((0.40, 0.10, 1.16, 0.45, 0.35, 0.36, 0.062), (0.30, 0.14, 1.17, 0.05, 0.55, 0.30, 0.052), (0.47, -0.01, 1.10, 0.95, -0.05, 0.25, 0.048), (0.38, -0.06, 1.17, 0.35, -0.45, 0.20, 0.040))):
            d = Vector((dx * s, dy, 1)).normalized(); q = Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4(); lathe([(0.0, -0.05), (r * 0.8, -0.05), (r, h * 0.45), (r * 0.62, h * 0.74), (0.0, h)], cr, n=6, bone='arm' + L, M=TR(x * s, y, z) @ q, team=1)
        # a crown of branches
        for i, P in enumerate((((0.20, 0.02, 1.60), (0.36, 0.02, 1.78), (0.40, -0.02, 1.98), (0.34, -0.06, 2.12)), ((0.37, 0.02, 1.84), (0.50, 0.02, 1.92), (0.55, -0.02, 2.05)), ((0.30, 0.03, 1.72), (0.45, 0.06, 1.74), (0.54, 0.05, 1.84)))):
            tube([(x * s, y, z) for x, y, z in P], lambda t, i=i: (0.052 if i == 0 else 0.030) * (1 - 0.72 * t) + 0.003 * math.sin(t * 21), bk, n=8, steps=14, bone='head')
        for i, (x, y, z, sc) in enumerate(((0.34, -0.06, 2.12, .19), (0.55, -0.02, 2.05, .17), (0.54, 0.05, 1.85, .16), (0.41, 0.0, 1.98, .15))): blade_(TR(x * s, y, z) @ RT((0.6 + i * 1.7) * s) @ RT(0.6, 'X'), sc, sc * 0.62, tl, 'head', bend=0.7, cup=0.3, team=1, n=5); blade_(TR(x * s, y, z) @ RT((3.6 + i * 1.7) * s) @ RT(0.8, 'X'), sc * 0.9, sc * 0.55, lf, 'head', bend=0.7, cup=0.3, n=5)
    stone_(8, (0, 0.01, 1.355), (0.80, 0.74, 0.72), lv, 'head', tris=900, sides=8, round_=0.18)
    ball((0, -0.285, 1.310), (0.245, 0.105, 0.125), dk, n=18, m=10, bone='head'); lights(x=0.115, z=1.312, r=(0.062, 0.052), y=-0.385, tilt=0.28)
    def brow(u, v): a = lerp(-1.0, 1.0, u); e = math.cos(a * 1.45) ** 0.6; return Vector((math.sin(a) * 0.335, -math.cos(a) * 0.350 - 0.055 * math.sin(v * PI) * e + 0.03 * (1 - e), 1.440 + (v - 0.5) * 0.13 * e + 0.035 * abs(math.sin(a)) - 0.050 * math.exp(-(a / 0.25) ** 2)))
    sheet(brow, 18, 6, lv, bone='head', su=0.7, sv=0.1, solid=0.05, offset=0, weld=1e-4)
    for i in range(13):
        a = lerp(-0.98, 0.98, i / 12); L_ = 0.10 + 0.17 * math.cos(a * 1.35) + 0.035 * math.sin(i * 2.3); x, y = math.sin(a) * 0.325, -math.cos(a) * 0.350; lock([(x, y, 1.225), (x * 0.94, y - 0.035, 1.215 - L_ * 0.5), (x * 0.78, y + 0.01, 1.215 - L_)], 0.052, 0.034, ms, n=6, steps=6, up=(0, 1, 0))
    pad((0.0, 0.03, 1.660), (0.27, 0.25, 0.075), 'head', 4, 26, 0.085); pad((0.10, 0.22, 1.56), (0.17, 0.13, 0.08), 'head', 5, 9, 0.07)
    tube([(0.10, -0.232, 0.98), (0.03, -0.245, 0.90), (0.07, -0.250, 0.82), (-0.02, -0.245, 0.74), (0.02, -0.225, 0.66)], lambda t: 0.018 * math.sin(PI * (0.12 + 0.80 * t)), glo, n=6, steps=16, bone='chest', team=1); tube([(0.035, -0.247, 0.89), (-0.07, -0.243, 0.86), (-0.12, -0.225, 0.90)], lambda t: 0.014 * (1 - 0.8 * t), glo, n=6, steps=9, bone='chest', team=1)
    mantle([ld, lf], 0.62, (0.185, 0.155), 0.27, 0.17, 10, 'hips', 2.55, bend=0.3); mantle([tl], 0.63, (0.19, 0.16), 0.20, 0.15, 7, 'hips', 2.45, bend=0.35, team=1, turn=0.3)
    W = weap(-1) @ SC(-1, 1, 1); M = W @ RT(math.radians(66), 'X')
    tube([(0, 0, -0.44), (0.01, 0, 0.05), (0, 0, 0.60)], lambda t: 0.030 + 0.012 * t + 0.004 * math.sin(t * 17), bk, n=9, steps=12, bone=mw, M=M); stone_(33, (0, 0, 0), (0.36, 0.44, 0.34), lv, mw, rot=M @ TR(0, 0, 0.62), tris=420)
    for q in (0.2, 2.3, 4.4): tube([(math.cos(q + t * 1.5) * (0.05 + 0.135 * math.sin(t * PI)), math.sin(q + t * 1.5) * (0.05 + 0.175 * math.sin(t * PI)), 0.36 + 0.46 * t) for t in [i / 6 for i in range(7)]], 0.024, bk, n=6, steps=14, bone=mw, M=M)
    for i in range(3): a = 1.1 + i * 2.1; d = Vector((math.cos(a), math.sin(a), 0.6)).normalized(); q = Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4(); lathe([(0.0, -0.05), (0.036, -0.05), (0.044, 0.09), (0.026, 0.15), (0.0, 0.21)], cr, n=6, bone=mw, M=M @ TR(d.x * 0.13, d.y * 0.16, 0.66) @ q, team=1)
    done('../creeps/' + who, [weap_bone(1), weap_bone(-1)], {}, rig='man', tris=7000, low=3000)

elif who == 'siege':
    # a horned beetle as big as a boulder: six legs, a split shell in the side's colour, a horn to break towers with
    def shellmat(name, col, dark, spot):
        def b(g, P, W):
            n = g.noise(W, 5, 6, 0.6, 0.6); f = g.noise(W, 34, 5); q = g.n('SeparateXYZ', _0=P).outputs; s = g.m2('SINE', g.mul(g.plus(q[0], g.mul(n, 0.03)), 62.0)); gr = g.rng(s, -0.55, -0.98); pit = g.rng(g.vor(g.map(P, (1, 0.62, 1)), 34, 'F1'), 0.26, 0.10)
            c = g.mix(g.rng(n, 0.36, 0.66), dark, col); c = g.mix(g.mul(g.rng(g.noise(W, 2.6, 3), 0.55, 0.70), 0.35), c, spot); c = g.mix(g.mul(g.m2('MAXIMUM', gr, g.mul(pit, 0.6)), 0.75), c, dark); c = g.mix(g.mul(g.rng(f, 0.60, 0.74), 0.35), c, dark)
            if name == 'shellt':                                              # broad stripes down the wing case, broken by one dark belt
                st_ = g.m2('SINE', g.plus(g.mul(q[0], 23.0), g.mul(n, 1.6))); belt = g.rng(g.m2('ABSOLUTE', g.plus(g.minus(q[1], 0.66), g.mul(n, 0.10))), 0.055, 0.10, 1, 0); dk = g.m2('MAXIMUM', g.rng(st_, -0.25, -0.60), belt); c = g.mix(g.mul(dk, 0.90), c, '#1c1c1c')
            return dict(col=c, rgh=g.rng(f, 0.3, 0.7, 0.24, 0.42), h=g.minus(g.mul(f, 0.35), g.plus(g.mul(gr, 0.9), g.mul(pit, 0.5))), hs=0.009)
        return surface(name, b, wear=0.8, wearcol='#ffffff' if name == 'shellt' else '#a88658', ao=0.8, aod=0.12, top=0.24, bev=0.02)
    sh = shellmat('shellt', '#c4c4c4', '#4e4e4e', '#ffffff'); hd = shellmat('head', '#4a3626', '#1a120c', '#7c5a38'); hn = shellmat('horn', '#d8bd8a', '#7a5530', '#f2e0b4'); un = shellmat('under', '#2c2018', '#110b08', '#4f3a26')
    ln, hz, cz = 0.34, 0.44, 0.42; bones = [('root', None, (0, 0, 0)), ('body', 'root', (0, 0.16, hz)), ('chest', 'body', (0, -0.20, cz)), ('neck', 'chest', (0, -0.42, 0.42)), ('head', 'neck', (0, -0.52, 0.40)), ('jaw', 'head', (0, -0.70, 0.30))]
    lg = [('FL', -0.34, 1, 'chest'), ('FR', -0.34, -1, 'chest'), ('ML', 0.02, 1, 'body'), ('MR', 0.02, -1, 'body'), ('BL', 0.36, 1, 'body'), ('BR', 0.36, -1, 'body')]
    for n, y, s, p in lg: bones += [('l' + n, p, (0.30 * s, y, 0.36)), ('s' + n, 'l' + n, (0.56 * s, y + (y * 0.35), 0.40))]
    ball((0, 0.10, 0.38), (0.40, 0.56, 0.22), un, n=20, m=10, bone='body')
    # two wing cases, parted at the back, ridged
    for s in (1, -1):
        def f(u, v, s=s):
            a = lerp(0.03, 1.22, u) * PI / 2; t = lerp(-0.98, 0.99, v); y = 0.14 + t * 0.62; r = math.sqrt(max(0.0, 1 - abs(t) ** 2.5)); gap = 0.020 + 0.10 * smooth((v - 0.62) / 0.38); rib = 1 + 0.020 * math.cos(u * PI * 7)
            return Vector((s * (gap + math.sin(a) * 0.50 * r * rib), y, 0.36 + max(-0.12, math.cos(a)) * 0.56 * r * rib * (1 - 0.10 * t)))
        sheet(f, 14, 14, sh, bone='body', su=0.9, sv=1.2, solid=0.035, team=1, flip=s < 0, offset=1)
        tube([f(0.995, i / 14) + Vector((0.012 * s, 0, 0)) for i in range(15)], 0.026, hn, n=6, steps=26, bone='body'); tube([f(0.0, i / 14) + Vector((0, 0, 0.012)) for i in range(15)], 0.018, hd, n=6, steps=22, bone='body')
        for t, z in ((0.30, 0.20), (0.48, 0.55), (0.66, 0.30)): p = f(z, t); ball(p, (0.050, 0.050, 0.030), glo, n=10, m=6, bone='body', team=1)
    # a garden on its back
    for i, (x, y, z, r, n) in enumerate(((0.10, 0.02, 0.905, .19, 14), (-0.13, 0.22, 0.895, .21, 16), (0.06, 0.42, 0.81, .17, 10), (-0.08, -0.16, 0.865, .15, 8))): pad((x, y, z), (r, r * 1.15, r * 0.40), 'body', i + 11, n, 0.09)
    stone_(14, (0.12, 0.14, 0.97), (0.24, 0.27, 0.20), st, 'body', tris=220); stone_(15, (-0.10, 0.36, 0.91), (0.19, 0.21, 0.16), st, 'body', rot=RT(1), tris=160)
    for i, (x, y, z, L_) in enumerate(((-0.22, 0.02, 0.88, .26), (0.27, 0.30, 0.84, .24), (0.02, 0.50, 0.82, .22), (-0.24, 0.40, 0.84, .20))):
        for k in range(4): a = TAU * k / 4 + i; blade_(TR(x + 0.02 * math.cos(a), y + 0.02 * math.sin(a), z) @ RT(a + PI / 2) @ RT(0.75, 'X'), L_ * (1 - 0.12 * k), 0.050, lf if (k + i) % 2 else ld, 'body', bend=1.2, cup=0.3, n=5)
    # the neck shield and the horned head
    ball((0, -0.42, 0.48), (0.38, 0.23, 0.27), hd, n=24, m=14, bone='chest', fn=lambda d: 1 + 0.05 * max(0, d.z) * math.cos(d.x * 9)); band((0, -0.30, 0.47), (0.385, 0.285), 0.05, 0.02, hn, bone='chest', n=26, tilt=RT(PI / 2, 'X'))
    ball((0, -0.66, 0.38), (0.225, 0.21, 0.17), hd, n=20, m=12, bone='head'); tube([(0, -0.74, 0.44), (0, -0.98, 0.52), (0, -1.16, 0.74), (0, -1.18, 0.98)], lambda t: (0.085 * (1 - 0.62 * t), 0.100 * (1 - 0.58 * t)), hn, n=10, steps=18, bone='head', up=(1, 0, 0))
    for s in (1, -1):
        tube([(0, -1.175, 0.93), (0.085 * s, -1.17, 1.05), (0.17 * s, -1.11, 1.10)], lambda t: 0.042 * (1 - 0.75 * t), hn, n=8, steps=9, bone='head'); tube([(0.07 * s, -0.52, 0.70), (0.13 * s, -0.72, 0.86), (0.12 * s, -0.90, 0.90)], lambda t: 0.050 * (1 - 0.80 * t), hn, n=8, steps=11, bone='chest')
        ball((0.165 * s, -0.735, 0.425), (0.052, 0.048, 0.056), glo, n=12, m=8, bone='head', team=1); tube([(0.12 * s, -0.84, 0.36), (0.27 * s, -0.98, 0.40), (0.30 * s, -1.10, 0.52)], lambda t: 0.013 * (1 - 0.5 * t), hd, n=5, steps=9, bone='head'); ball((0.30 * s, -1.10, 0.525), 0.028, hn, n=8, m=6, bone='head')
        tube([(0.09 * s, -0.80, 0.27), (0.12 * s, -0.92, 0.23), (0.04 * s, -0.985, 0.22)], lambda t: 0.036 * (1 - 0.75 * t), hn, n=7, steps=8, bone='jaw')
    for n, y, s, p in lg:
        k = Vector((0.56 * s, y * 1.35, 0.44)); a = Vector((0.27 * s, y, 0.33)); e = Vector((0.70 * s, y * 1.62, 0.03)); m_ = (k + e) / 2 + Vector((0.05 * s, 0, 0.03))
        tube([a, (a + k) / 2 + Vector((0, 0, 0.05)), k], lambda t: 0.066 - 0.014 * t, hd, n=9, steps=8, bone='l' + n); ball(k, 0.060, hd, n=10, m=7, bone='l' + n); tube([k, m_, e], lambda t: 0.052 * (1 - 0.55 * t), hd, n=8, steps=9, bone='s' + n)
        for q in (-1, 1): tube([e, e + Vector((0.055 * s, 0.045 * q, -0.018))], lambda t: 0.020 * (1 - 0.7 * t), hn, n=6, steps=3, bone='s' + n)
        for t in (0.35, 0.62): c = k.lerp(e, t) + Vector((0.035 * s, 0, 0.01)); tube([c, c + Vector((0.055 * s, 0, 0.012))], lambda t: 0.014 * (1 - 0.85 * t), hn, n=5, steps=3, bone='s' + n)
    kit.BASE_BONES.clear()
    finish('creeps/siege', bones, size=0 if os.environ.get('NOBAKE') else int(os.environ.get('SIZE', 1024)), meta=dict(rig='quad'), tris=7000, low=3000)
