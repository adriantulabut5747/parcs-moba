# The lane's soldiers: three of the palace guard and a champion. python creep.py melee|ranged|super|siege|coil
import sys, os, math, random
import kit
from kit import *
from wear import *
reset()
who = sys.argv[1] if len(sys.argv) > 1 else 'melee'
rn = random.Random(3)
stl = metal('steel', '#aab2bb', rgh=0.34)
drk = metal('dark', '#3a3f48', rgh=0.42, wear=0.8)
gd = gold()
le = leather('lea', '#5b3a22')
wd = wood('wood', '#7a5230', '#3f2817')
tc = cloth('tc', '#d6d6d6', '#808080', wear=0.3)
tm = metal('tm', '#d0d0d0', rgh=0.32, wear=0.3)
skn = skin(col='#d9a883')
void = plain('void', '#08090c', rgh=0.9)
glo = plain('glo', '#ffffff', rgh=0.2, emi=0.9)
mw, tw = 'weapR', 'weapL'


def body(armor, boots, glove, r=1.0):
    torso(armor, w=0.19 * r, d=0.15 * r, n=14)
    for s in (1, -1):
        arm(s, armor, n=8)
        fist(s, glove, size=1.05)
        leg(s, le, n=8)
        boot(s, boots, le, h=0.17, w=0.082)


def tabard(trim=None):
    for sy in (-1, 1):
        def f(u, v):
            x = lerp(-0.115, 0.115, u) * (1 + 0.15 * v)
            z = lerp(0.86, 0.24, v)
            y = sy * (0.158 + 0.03 * smooth((v - 0.35) / 0.65) + 0.012 * math.cos(x * 9))
            return Vector((x, y, z + (0.05 * abs(x) / 0.115 if v > 0.98 else 0)))
        sheet(f, 6, 10, tc, bone=lambda v, a=0, b=0: [('chest', smooth((v.z - 0.6) / 0.15)), ('hips', 1 - smooth((v.z - 0.6) / 0.15))], su=0.23, sv=0.6, solid=0.012, team=1, flip=sy > 0)
    band((0, 0, 0.56), (0.196, 0.165), 0.055, 0.014, le, bone='hips', n=20)
    buckle(Matrix.Translation((0, -0.185, 0.56)), 0.07, 0.06, gd, 'hips')


if who in ('melee', 'super'):
    sup = who == 'super'
    pl = drk if sup else stl
    body(pl, pl, le, 1.06 if sup else 1.0)
    neck(void)
    ball(HEAD_C, (0.36, 0.345, 0.345), void, n=18, m=12)
    eyes(size=(0.050, 0.060), x=0.130, z=1.33, glow='#ffffff')
    # a round kettle of a helmet with a slot to see through
    def helm(d):
        return 1.0
    def hs(u, v):
        a = u * TAU
        front = smooth((-math.sin(a) - 0.18) / 0.42)
        lo = lerp(0.70, 0.425, front)
        th = v * lo * PI
        r = 1.05 + 0.02 * smooth((v - 0.85) / 0.15)
        return HEAD_C + Vector((math.cos(a) * math.sin(th) * HEAD_R[0] * r, math.sin(a) * math.sin(th) * HEAD_R[1] * r, math.cos(th) * HEAD_R[2] * r))
    sheet(hs, 36, 10, pl, bone='head', su=2.4, sv=0.9, solid=0.022, flip=True, weld=1e-5, offset=1)
    tube([hs(i / 40, 1.0) for i in range(41)], (0.018, 0.022), gd, n=7, steps=44, bone='head', cap=(0, 0), up=(0, 0, 1))
    def jaw(u, v):
        a = lerp(PI * 1.02, TAU * 0.98 + 0.0, u); z = lerp(1.225, 1.03, v)
        k = math.sqrt(max(0.05, 1 - ((z - HEAD_C.z) / 0.40) ** 2)) * 1.06
        return Vector((math.cos(a) * HEAD_R[0] * k, math.sin(a) * HEAD_R[1] * k - 0.018 * math.exp(-((a - 1.5 * PI) / 0.25) ** 2), z))
    sheet(jaw, 20, 5, pl, bone='head', su=1.2, sv=0.25, solid=0.020, flip=True, offset=1)
    for i in range(5):
        p = jaw(0.5 + (i - 2) * 0.065, 0.45); ball(p + Vector((0, -0.016, 0)), (0.009, 0.008, 0.035), void, n=6, m=5, bone='head')
    # nose bar, crest
    tube([hs(0.75, 0.55) + Vector((0, -0.012, 0)), hs(0.75, 1.0) + Vector((0, -0.024, 0)), Vector((0, -0.422, 1.20))], (0.026, 0.016), gd, n=6, steps=8, bone='head', up=(1, 0, 0))
    def crest(u, v):
        th = lerp(-0.30, 0.62, u) * PI
        r = 0.40 + (0.13 if sup else 0.095) * v * (0.55 + 0.45 * math.sin(clamp((u + 0.1) / 1.1) * PI))
        return HEAD_C + Vector((0, math.sin(th) * r, math.cos(th) * r + 0.02))
    sheet(crest, 16, 2, tc, bone='head', su=0.9, sv=0.12, solid=0.095, team=1, bevel=0.016, offset=0)
    tabard()
    for s in (1, -1):
        pauldron(s, pl, n=2, trim=gd)
        ball((0.105 * s, -0.085, 0.30), (0.062, 0.035, 0.062), gd if sup else pl, n=10, m=6, bone='shin' + ('L' if s > 0 else 'R'))
    if not sup:
        W = weap(-1); M = W @ Matrix.Rotation(math.radians(78), 4, 'X')
        plate([(-0.032, 0.09), (0.032, 0.09), (0.036, 0.46), (0, 0.56), (-0.036, 0.46)], 0.018, stl, mw, bevel=0.006, M=M @ Matrix.Rotation(PI / 2, 4, 'Z'))
        box((0, 0, 0.075), (0.045, 0.17, 0.035), gd, mw, bevel=0.01, M=M)
        tube([(0, 0, -0.07), (0, 0, 0.07)], 0.018, le, n=8, steps=2, bone=mw, M=M); ball((0, 0, -0.085), 0.026, gd, n=8, m=6, bone=mw, M=M)
        # a round shield, the side's colour in the ring
        S = weap(1) @ Matrix.Translation((0.075, -0.02, 0.10)) @ Matrix.Rotation(PI / 2, 4, 'Y')
        lathe([(0.0, 0.050), (0.05, 0.048), (0.07, 0.030), (0.185, 0.012), (0.20, 0.0), (0.0, -0.01)], wd, n=26, bone=tw, M=S)
        lathe([(0.105, 0.034), (0.165, 0.027), (0.165, 0.020), (0.105, 0.026)], tm, n=26, bone=tw, M=S, team=1)
        lathe([(0.178, 0.022), (0.205, 0.016), (0.212, -0.006), (0.19, -0.012)], pl, n=26, bone=tw, M=S)
        ball((0, 0, 0.045), (0.05, 0.05, 0.026), gd, n=12, m=6, bone=tw, M=S)
    else:
        W = weap(-1); M = W @ Matrix.Rotation(math.radians(66), 4, 'X')
        tube([(0, 0, -0.42), (0, 0, 0.62)], 0.021, wd, n=8, steps=3, bone=mw, M=M)
        axe_head(M @ Matrix.Translation((0, 0, 0.52)) @ Matrix.Rotation(PI / 2, 4, 'Z'), 0.24, 0.34, 0.04, stl, mw, beard=0.2, back=0.6, edge=gd)
        ball((0, 0, 0.66), (0.03, 0.03, 0.05), gd, n=8, m=6, bone=mw, M=M)
        for s in (1, -1):
            tube([HEAD_C + Vector((0.30 * s, -0.02, 0.22)), HEAD_C + Vector((0.47 * s, -0.04, 0.30)), HEAD_C + Vector((0.50 * s, -0.10, 0.52))], lambda t: 0.055 * (1 - 0.93 * t), gd, n=9, steps=9, bone='head')
    done('../creeps/' + who, [weap_bone(1), weap_bone(-1)], {}, rig='man', tris=5200, low=2400)

elif who == 'ranged':
    cl = cloth('robe', '#4c4a55', '#26252e', wear=0.4)
    torso(cl, w=0.18, d=0.15, n=14)
    for s in (1, -1):
        arm(s, cl, n=8, r=(0.066, 0.066, 0.072)); fist(s, le, size=1.0)
        leg(s, le, n=8); boot(s, le, drk, h=0.13, w=0.076)
    neck(void)
    ball(HEAD_C, (0.355, 0.335, 0.345), void, n=18, m=12)
    eyes(size=(0.044, 0.044), x=0.125, z=1.33, glow='#ffffff')
    skirt(cl, 0.66, 0.17, (0.185, 0.155), (0.275, 0.235), nu=22, nv=5, ragged=0.10)
    # the hood, its hem in the side's colour
    def hood(d):
        return 1.10 + 0.10 * smooth((d.y - 0.2) / 0.8) * smooth((0.75 - abs(d.z)) / 0.5) + 0.10 * smooth((d.z - 0.80) / 0.2)
    def hs(u, v):
        a = u * TAU; f = max(0.0, -math.sin(a)) ** 1.2
        th = v * lerp(0.80, 0.40, f) * PI
        d = Vector((math.cos(a) * math.sin(th), math.sin(a) * math.sin(th), math.cos(th))); k = hood(d)
        return HEAD_C + Vector((d.x * HEAD_R[0] * k, d.y * HEAD_R[1] * k, d.z * HEAD_R[2] * k))
    sheet(hs, 34, 10, cl, bone='head', su=2.4, sv=0.9, solid=0.024, flip=True, weld=1e-5, offset=1)
    tube([hs(i / 40, 1.0) for i in range(41)], (0.030, 0.026), tc, n=8, steps=44, bone='head', cap=(0, 0), up=(0, 0, 1), team=1)
    # the side's colour over the crown, seen from any height, with a gold cord on each edge
    def st(u, v):
        th = lerp(-0.34, 0.74, u) * PI; w = 0.30 * (0.55 + 0.45 * math.sin(PI * min(1, u * 1.15))); x = (v * 2 - 1) * w
        d = Vector((x, math.sin(th), math.cos(th))).normalized(); k = hood(d) + 0.035
        return HEAD_C + Vector((d.x * HEAD_R[0] * k, d.y * HEAD_R[1] * k, d.z * HEAD_R[2] * k))
    sheet(st, 24, 6, tc, bone='head', su=1.6, sv=0.5, solid=0.014, team=1, flip=False)
    for v in (0.0, 1.0):
        tube([st(i / 24, v) for i in range(25)], 0.013, gd, n=6, steps=26, bone='head', cap=(1, 1))
    ball(HEAD_C + Vector((0, 0.03, HEAD_R[2] * 1.24)), (0.05, 0.05, 0.05), gd, n=12, m=8, bone='head')
    yoke(tc, 0.95, 0.74, r0=(0.17, 0.155), r1=(0.27, 0.205), nu=22, nv=4, team=1)
    ball((0, -0.185, 0.90), (0.034, 0.02, 0.034), gd, n=10, m=6, bone='chest')
    band((0, 0, 0.60), (0.188, 0.160), 0.05, 0.013, le, bone='hips', n=18)
    pouch(Matrix.Translation((0.15, -0.13, 0.54)) @ Matrix.Rotation(0.8, 4, 'Z'), (0.075, 0.045, 0.085), le, 'hips', gd)
    W = weap(-1); M = W @ Matrix.Rotation(math.radians(60), 4, 'X')
    tube([(0, 0, -0.42), (0.01, 0, 0.0), (0, 0, 0.48)], lambda t: 0.019 + 0.004 * math.sin(t * 9), wd, n=8, steps=9, bone=mw, M=M)
    for s in (1, -1):
        tube([(0, 0, 0.46), (0.10 * s, 0, 0.54), (0.085 * s, 0, 0.70), (0.02 * s, 0, 0.75)], lambda t: 0.022 * (1 - 0.7 * t), gd, n=7, steps=9, bone=mw, M=M)
    ball((0, 0, 0.615), 0.068, plain('orb', '#ffffff', rgh=0.05, emi=1.0), n=14, m=10, bone=mw, M=M, team=1)
    done('../creeps/' + who, [weap_bone(1), weap_bone(-1)], {}, rig='man', tris=5200, low=2400)

elif who == 'siege':
    # a ram on wheels: bronze head, iron straps, a roof in the side's colour
    bones = [('root', None, (0, 0, 0)), ('body', 'root', (0, 0, 0.5)), ('ram', 'body', (0, 0, 0.62))]
    for n, x, y in (('wFL', 0.40, -0.36), ('wFR', -0.40, -0.36), ('wBL', 0.40, 0.36), ('wBR', -0.40, 0.36)):
        bones.append((n, 'body', (x, y, 0.24)))
        s = 1 if x > 0 else -1
        M = Matrix.Translation((x, y, 0.24)) @ Matrix.Rotation(PI / 2, 4, 'Y')
        lathe([(0.17, -0.045), (0.235, -0.045), (0.24, 0.0), (0.235, 0.045), (0.17, 0.045)], drk, n=24, bone=n, M=M)
        lathe([(0.0, -0.03), (0.18, -0.03), (0.18, 0.03), (0.0, 0.03)], wd, n=24, bone=n, M=M)
        lathe([(0.0, -0.065), (0.055, -0.065), (0.06, 0.0), (0.055, 0.065), (0.0, 0.065)], gd, n=14, bone=n, M=M)
        for i in range(6):
            a = i * TAU / 6
            box((math.cos(a) * 0.115, math.sin(a) * 0.115, 0), (0.12, 0.028, 0.075), drk, n, bevel=0.006, M=M, rot=Matrix.Rotation(a, 3, 'Z'))
    for x in (0.27, -0.27):
        box((x, 0, 0.30), (0.09, 1.10, 0.10), wd, 'body', bevel=0.014)
        for y in (-0.40, 0.40):
            box((x, y, 0.62), (0.075, 0.085, 0.62), wd, 'body', bevel=0.012)
            band((x, y, 0.50), (0.045, 0.05), 0.045, 0.012, drk, bone='body', n=10, pw=6)
    for y in (-0.36, 0.36):
        tube([(-0.42, y, 0.24), (0.42, y, 0.24)], 0.028, drk, n=8, steps=2, bone='body')
        box((0, y + 0.04, 0.93), (0.66, 0.08, 0.075), wd, 'body', bevel=0.012)
    for s in (1, -1):
        def roof(u, v, s=s):
            y = lerp(-0.60, 0.58, u)
            return Vector((s * lerp(0.0, 0.46, v), y, 1.19 - 0.30 * v - 0.05 * v * v + 0.018 * math.sin(v * 25)))
        sheet(roof, 6, 10, tm, bone='body', su=1.2, sv=0.55, solid=0.030, team=1, flip=s < 0)
        for i in range(4):
            y = lerp(-0.56, 0.54, i / 3)
            tube([(s * lerp(0.0, 0.47, j / 5), y, 1.215 - 0.30 * j / 5 - 0.05 * (j / 5) ** 2) for j in range(6)], (0.024, 0.016), gd if i in (0, 3) else drk, n=7, steps=9, bone='body', up=(0, 1, 0))
    tube([(0, -0.63, 1.22), (0, 0.61, 1.22)], 0.036, gd, n=9, steps=3, bone='body')
    ball((0, -0.64, 1.22), 0.055, gd, n=10, m=8, bone='body'); ball((0, 0.62, 1.22), 0.055, gd, n=10, m=8, bone='body')
    tube([(0, -0.55, 0.64), (0, 0.62, 0.64)], 0.115, wd, n=14, steps=5, bone='ram')
    for y in (-0.45, -0.1, 0.25, 0.55):
        band((0, 0, 0), (0.118, 0.118), 0.05, 0.014, drk, bone='ram', n=16, M=Matrix.Translation((0, y, 0.64)) @ Matrix.Rotation(PI / 2, 4, 'X'))
    for y in (-0.36, 0.36):
        for s in (1, -1): links([(0.10 * s, y, 0.70), (0.16 * s, y, 0.90)], 0.022, 0.007, drk, 'body')
    # the bronze head of an old ram
    bz = metal('bronze', '#b9793a', rgh=0.3)
    ball((0, -0.68, 0.65), (0.165, 0.20, 0.165), bz, n=20, m=12, bone='ram', fn=lambda d: Vector((1 - 0.3 * max(0, -d.y), 1, 1 - 0.2 * max(0, -d.y))))
    ball((0, -0.86, 0.60), (0.09, 0.07, 0.075), bz, n=14, m=8, bone='ram')
    for s in (1, -1):
        tube([(math.cos(a) * r + 0.17 * 0, 0, 0) and Vector((s * (0.13 + 0.05 * i / 12), -0.64 + math.cos(a) * r, 0.70 + math.sin(a) * r)) for i in range(13) for a, r in [(0.6 + i * 0.42, 0.17 - 0.0085 * i)]], lambda t: 0.052 * (1 - 0.8 * t), gd, n=9, steps=22, bone='ram', up=(1, 0, 0), fn=lambda a, t: 1 + 0.07 * math.sin(t * 70))
        ball((0.10 * s, -0.79, 0.69), (0.026, 0.02, 0.022), plain('eye', '#ffffff', emi=1.0), n=8, m=6, bone='ram', team=1)
    kit.BASE_BONES.clear()
    finish('creeps/siege', bones, size=0 if os.environ.get('NOBAKE') else int(os.environ.get('SIZE', 1024)), meta=dict(rig='cart'), tris=5600, low=2600)

elif who == 'coil':
    # William's storm coil: brass, copper windings, a ball that holds lightning
    br = metal('brass', '#c9a04a', rgh=0.28); cu = metal('copper', '#c4683a', rgh=0.3); ce = plain('ceram', '#efe6d4', rgh=0.2)
    sp = plain('spark', '#9fe8ff', rgh=0.1, emi=1.0)
    bones = [('root', None, (0, 0, 0)), ('body', 'root', (0, 0, 0.2)), ('top', 'body', (0, 0, 0.9))]
    for i in range(4):
        a = PI / 4 + i * PI / 2
        d = Vector((math.cos(a), math.sin(a), 0))
        tube([d * 0.12 + Vector((0, 0, 0.30)), d * 0.30 + Vector((0, 0, 0.22)), d * 0.40 + Vector((0, 0, 0.03))], (0.035, 0.03), drk, n=8, steps=7, bone='body')
        ball(d * 0.40 + Vector((0, 0, 0.025)), (0.065, 0.065, 0.03), br, n=10, m=6, bone='body')
    lathe([(0.0, 0.18), (0.20, 0.18), (0.225, 0.22), (0.225, 0.32), (0.19, 0.36), (0.13, 0.40), (0.0, 0.40)], br, n=24, bone='body')
    band((0, 0, 0.27), (0.228, 0.228), 0.05, 0.012, tm, bone='body', n=24, team=1)
    for i in range(8): ball((math.cos(i * TAU / 8) * 0.19, math.sin(i * TAU / 8) * 0.19, 0.365), 0.016, drk, n=6, m=5, bone='body')
    lathe([(0.0, 0.39), (0.095, 0.39), (0.095, 0.80), (0.0, 0.80)], ce, n=20, bone='body')
    tube([(math.cos(t * TAU * 11) * 0.108, math.sin(t * TAU * 11) * 0.108, 0.42 + 0.35 * t) for t in [i / 176 for i in range(177)]], 0.0145, cu, n=6, steps=176, bone='body', up=(0, 0, 1))
    lathe([(0.0, 0.79), (0.14, 0.79), (0.155, 0.81), (0.14, 0.84), (0.05, 0.86), (0.045, 0.92), (0.0, 0.92)], br, n=22, bone='body')
    lathe([(0.115 + 0.055 * math.cos(a), 0.965 + 0.055 * math.sin(a)) for a in [TAU * i / 12 for i in range(13)]], br, n=26, bone='top')
    ball((0, 0, 0.985), 0.098, sp, n=16, m=12, bone='top')
    kit.BASE_BONES.clear()
    finish('beasts/coil', bones, size=0 if os.environ.get('NOBAKE') else int(os.environ.get('SIZE', 1024)), meta=dict(rig='still'), low=2600)
