# The four-legged ones: one skeleton, many animals. python beast.py <name>
import sys, os, math, random
import kit
from kit import *
from wear import *
reset()
who = sys.argv[1] if len(sys.argv) > 1 else 'tide'
rn = random.Random(5)
blk = plain('eyeb', '#050506', rgh=0.06)
wht = plain('eyew', '#ffffff', rgh=0.2, emi=0.6)


class Q:
    """A rig plus the measures things hang from."""
    def __init__(s, ln, hz, cz, rb, rc, hp, hr, lx, ly, lz, lr, tail=0.3, th=None):
        s.ln, s.hz, s.cz, s.rb, s.rc, s.hp, s.hr, s.lx, s.ly, s.lz, s.lr = ln, hz, cz, rb, rc, Vector(hp), hr, lx, ly, lz, lr
        s.ne = Vector((0, -ln * 0.8, cz + rc * 0.2))
        th = hz + rb * 0.4 if th is None else th
        s.tl = [Vector((0, ln + rb * 0.5 + tail * i / 3, th - 0.10 * tail * i)) for i in range(3)]
        b = [('root', None, (0, 0, 0)), ('body', 'root', (0, ln * 0.45, hz)), ('chest', 'body', (0, -ln * 0.15, cz)), ('neck', 'chest', tuple(s.ne)), ('head', 'neck', tuple(s.hp + Vector((0, hr * 0.5, -hr * 0.2)))),
             ('jaw', 'head', tuple(s.hp + Vector((0, -hr * 0.05, -hr * 0.42)))), ('tail0', 'body', tuple(s.tl[0])), ('tail1', 'tail0', tuple(s.tl[1])), ('tail2', 'tail1', tuple(s.tl[2]))]
        for f, y, p in (('F', -ly, 'chest'), ('B', ly, 'body')):
            for sd, x in (('L', lx), ('R', -lx)):
                b += [(f'l{f}{sd}', p, (x, y, lz)), (f's{f}{sd}', f'l{f}{sd}', (x, y, lz * 0.5))]
        s.bones = b

    def bw(s, v, i=0):
        k = smooth((v.y + s.ln * 0.45) / (s.ln * 0.9))
        o = [('body', k), ('chest', 1 - k)]
        n = smooth((-v.y - s.ln * 0.72) / (s.ln * 0.4))
        return [(a, w * (1 - n)) for a, w in o] + [('neck', n)]

    def legs(s, mat, foot, fr=1.25, toes=3, claw=None, rf=1.0, rb=1.12, bend=0.03, **k):
        for f, y in (('F', -s.ly), ('B', s.ly)):
            for sd, x in (('L', s.lx), ('R', -s.lx)):
                l, sh = f'l{f}{sd}', f's{f}{sd}'
                r = s.lr * (rf if f == 'F' else rb)
                bn = (bend if f == 'F' else -bend)
                w = lambda v, t, l=l, sh=sh: (lambda q: [(l, 1 - q), (sh, q)])(smooth((s.lz * 0.5 + 0.07 - v.z) / 0.14))
                tube([(x * 0.90, y, s.lz + r * 0.3), (x, y + bn, s.lz * 0.55), (x, y - bn * 0.4, 0.05)], lambda t: r * (1.25 - 0.40 * math.sin(min(1, t * 1.15) * PI / 2)), mat, n=12, steps=8, up=(1, 0, 0), bone=w, **k)
                ball((x * 0.86, y, s.lz + r * 0.35), (r * 1.45, r * 1.7, r * 1.75), mat, n=14, m=10, bone=l)
                ball((x, y - r * 0.25, r * 0.50), (r * fr, r * fr * 1.18, r * 0.62), foot, n=14, m=8, bone=sh, fn=lambda d: Vector((1, 1, 1 if d.z > -0.5 else 0.8)))
                for i in range(toes):
                    a = (i - (toes - 1) / 2) * 0.55
                    if claw:
                        spike((x + math.sin(a) * r * fr * 0.95, y - r * 0.25 - math.cos(a) * r * fr * 1.05, r * 0.30), (math.sin(a), -math.cos(a), -0.25), r * 0.62, r * 0.36, r * 0.30, claw, bone=sh, curl=(0, 0, -0.03), steps=4)

    def eyes(s, x=0.42, z=0.12, r=0.13, col=None, y=None, tall=1.25, tilt=0.0):
        for sd in (1, -1):
            p = Vector((x * sd, 0, z))
            yy = -math.sqrt(max(0.05, 1 - p.x ** 2 - p.z ** 2)) if y is None else y
            c = s.hp + Vector((p.x * s.hr, yy * s.hr * 1.0, p.z * s.hr))
            M = Matrix.Translation(c) @ Matrix.Rotation(sd * x * 0.9, 4, 'Z') @ Matrix.Rotation(tilt * sd, 4, 'Y')
            ball((0, 0, 0), (r * s.hr, r * s.hr * 0.6, r * tall * s.hr), col or blk, n=14, m=10, bone='head', M=M)
            if not col:
                ball((r * s.hr * 0.3, -r * s.hr * 0.46, r * s.hr * 0.5), r * s.hr * 0.26, wht, n=8, m=6, bone='head', M=M)


def torso_q(q, mat, belly=0.94, n=22, fn=None, **k):
    pts = [(0, q.ln + q.rb * 0.75, q.hz * 1.0), (0, q.ln * 0.75, q.hz), (0, 0, (q.hz + q.cz) / 2 - 0.01), (0, -q.ln * 0.7, q.cz), (0, -q.ln - q.rc * 0.55, q.cz + q.rc * 0.12)]
    def r(t):
        base = lerp(q.rb, q.rc, smooth((t - 0.2) / 0.6))
        e = math.sin(min(1, t / 0.24) * PI / 2) ** 0.7 * math.sin(min(1, (1 - t) / 0.24) * PI / 2) ** 0.7
        return (base * max(0.12, e), base * belly * max(0.12, e))
    return tube(pts, r, mat, n=n, steps=20, up=(1, 0, 0), bone=q.bw, fn=fn, **k)


def tide():
    st = stone('shell', '#6f8c86', '#24383a', moss=('#3f6b4a', 0.62), rgh=0.55, scale=1.2, crack=1.0)
    sk = leather('skin', '#3f7f86', rgh=0.42, wear=0.6, crease=1.6, wearcol='#a7dcd6')
    bk = stone('beak', '#d9c9a0', '#8a7a55', rgh=0.4, scale=2, crack=0.3)
    wa = plain('pool', '#1c9fe8', rgh=0.04, emi=0.45)
    co = plain('coral', '#ff8f6b', rgh=0.5, bump=1.2, scale=60)
    gd = gold()
    q = Q(0.34, 0.40, 0.42, 0.34, 0.34, (0, -0.72, 0.62), 0.27, 0.36, 0.30, 0.34, 0.125, tail=0.22)
    torso_q(q, sk)
    q.legs(sk, sk, toes=3, claw=bk, fr=1.2)
    tube([tuple(q.ne + Vector((0, 0.10, -0.03))), (0, -0.50, 0.50), tuple(q.hp + Vector((0, 0.10, -0.05)))], lambda t: 0.165 - 0.02 * t, sk, n=14, steps=8, up=(1, 0, 0), bone=lambda v, t: [('chest', max(0, 1 - 2 * t)), ('neck', 1 - abs(2 * t - 1)), ('head', max(0, 2 * t - 1))])
    ball(q.hp, (0.27, 0.29, 0.235), sk, n=26, m=16, bone='head', fn=lambda d: Vector((1, 1 + 0.12 * max(0, -d.y) * (1 - abs(d.z)), 1)))
    # beak: an upper hook and a jaw that opens
    ball(q.hp + Vector((0, -0.18, -0.015)), (0.165, 0.185, 0.115), bk, n=20, m=12, bone='head', fn=lambda d: Vector((1 - 0.35 * max(0, -d.y) ** 2, 1.08, 1 - 0.3 * max(0, d.y))))
    ball(q.hp + Vector((0, -0.150, -0.125)), (0.145, 0.150, 0.060), bk, n=18, m=8, bone='jaw')
    q.eyes(x=0.62, z=0.26, r=0.15)
    for s in (1, -1):
        lock([q.hp + Vector((0.09 * s, -0.235, 0.125)), q.hp + Vector((0.17 * s, -0.20, 0.145)), q.hp + Vector((0.235 * s, -0.11, 0.115))], 0.05, 0.04, st, up=(0, -0.4, 1), steps=6, n=7, tip=0.3)
    # the shell: plates round three pools
    ce = Vector((0, 0.05, 0.50)); R = (0.53, 0.60, 0.40)
    nz = [Vector((math.cos(a) * 0.55 * k, math.sin(a) * 0.55 * k, 0)) for a, k in ((0.5, 1), (2.6, 1), (4.7, 1), (0, 0))]
    def shell(d):
        r = 1.0
        m = min((Vector((d.x, d.y, 0)) - c).length for c in nz)
        r += 0.045 * smooth((m - 0.10) / 0.10) - 0.03
        return Vector((r, r, r * (1 if d.z > 0 else 0.35)))
    ball(ce, R, st, n=44, m=26, bone='body', fn=shell)
    band(ce + Vector((0, 0, -0.03)), (0.535, 0.605), 0.075, 0.035, bk, bone='body', n=40)
    for i in range(18):
        a = TAU * i / 18
        ball(ce + Vector((math.cos(a) * 0.565, math.sin(a) * 0.635, -0.03)), (0.035, 0.035, 0.028), gd if i % 3 == 0 else bk, n=8, m=6, bone='body')
    for i, (c, r) in enumerate(((nz[3], 0.115), (nz[0], 0.10), (nz[1], 0.10), (nz[2], 0.10))):
        d = Vector((c.x, c.y, math.sqrt(max(0.05, 1 - c.x ** 2 - c.y ** 2)))).normalized()
        p = ce + Vector((d.x * R[0], d.y * R[1], d.z * R[2])) * 0.985
        nrm = Vector((d.x / R[0], d.y / R[1], d.z / R[2])).normalized()
        M = Matrix.Translation(p) @ nrm.to_track_quat('Z', 'Y').to_matrix().to_4x4()
        ball((0, 0, 0), (r, r, 0.020), wa, n=20, m=6, bone='body', M=M)
        lathe([(r * 0.96, -0.02), (r * 1.02, 0.022), (r * 1.18, 0.030), (r * 1.26, -0.02)], st, n=22, bone='body', M=M)
        for j in range(3):
            a = rn.uniform(0, TAU)
            b = M @ Vector((math.cos(a) * r * 1.2, math.sin(a) * r * 1.2, 0.0))
            for k in range(3):
                h = rn.uniform(0.07, 0.15)
                dr = (nrm + Vector((rn.uniform(-0.6, 0.6), rn.uniform(-0.6, 0.6), 0.3))).normalized()
                tube([b, b + dr * h * 0.5, b + dr * h + Vector((0, 0, 0.02))], lambda t: 0.016 * (1 - 0.35 * t), co, n=6, steps=5, bone='body')
    for i in range(16):
        a = rn.uniform(0, TAU); e = rn.uniform(0.5, 1.2)
        d = Vector((math.cos(a) * math.sin(e), math.sin(a) * math.sin(e), math.cos(e)))
        p = ce + Vector((d.x * R[0], d.y * R[1], d.z * R[2])) * 1.01
        M = Matrix.Translation(p) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
        if i % 2: ball((0, 0, 0), (0.035, 0.030, 0.022), bk, n=8, m=6, bone='body', M=M)
        else: mushroom(M, 0.06, 0.035, bk, co, wa, 'body')
    tube([q.tl[0] + Vector((0, -0.12, 0)), q.tl[1], q.tl[2] + Vector((0, 0.08, -0.03))], lambda t: 0.09 * (1 - 0.8 * t), sk, n=10, steps=8, up=(1, 0, 0), bone=lambda v, t: [('tail0', 1 - t), ('tail1', t)])
    return q


def ember():
    rk = stone('rock', '#4b4441', '#171312', rgh=0.8, scale=1.6, crack=1.6, glow='#ff6a1c')
    hd = leather('hide', '#5a2c22', rgh=0.55, wear=0.7, crease=1.5, wearcol='#c56a42')
    hn = stone('horn', '#e8d6b0', '#6b4a2a', rgh=0.35, scale=2, crack=0.25)
    em = plain('ember', '#ff6a14', rgh=0.3, emi=0.6)
    q = Q(0.40, 0.56, 0.70, 0.30, 0.40, (0, -0.82, 0.66), 0.29, 0.27, 0.42, 0.50, 0.115, tail=0.35)
    torso_q(q, hd, belly=1.02)
    q.legs(hd, rk, toes=2, fr=1.25, rf=1.15)
    tube([tuple(q.ne + Vector((0, 0.12, 0.0))), (0, -0.62, 0.70), tuple(q.hp + Vector((0, 0.10, 0)))], lambda t: 0.27 - 0.05 * t, hd, n=16, steps=8, up=(1, 0, 0), bone=lambda v, t: [('chest', max(0, 1 - 2 * t)), ('neck', 1 - abs(2 * t - 1)), ('head', max(0, 2 * t - 1))])
    ball(q.hp, (0.27, 0.32, 0.27), hd, n=26, m=16, bone='head', fn=lambda d: Vector((1 - 0.25 * max(0, -d.y), 1, 1 - 0.18 * max(0, -d.y))))
    ball(q.hp + Vector((0, -0.29, -0.075)), (0.155, 0.10, 0.125), rk, n=18, m=10, bone='head')
    ball(q.hp + Vector((0, -0.22, -0.19)), (0.13, 0.14, 0.055), rk, n=16, m=8, bone='jaw')
    for s in (1, -1):
        ball(q.hp + Vector((0.055 * s, -0.375, -0.055)), (0.026, 0.02, 0.034), em, n=10, m=6, bone='head')
        # tusks and the great horns
        tube([q.hp + Vector((0.115 * s, -0.24, -0.16)), q.hp + Vector((0.195 * s, -0.33, -0.10)), q.hp + Vector((0.185 * s, -0.37, 0.03))], lambda t: 0.034 * (1 - 0.92 * t), hn, n=9, steps=8, bone='head')
        tube([q.hp + Vector((0.13 * s, 0.02, 0.17)), q.hp + Vector((0.38 * s, 0.03, 0.26)), q.hp + Vector((0.50 * s, -0.20, 0.34)), q.hp + Vector((0.38 * s, -0.42, 0.44))], lambda t: 0.088 * (1 - 0.95 * t ** 1.3), hn, n=12, steps=16, bone='head', fn=lambda a, t: 1 + 0.06 * math.sin(t * 60) * (1 - t))
        band(q.hp + Vector((0.21 * s, 0.03, 0.205)), (0.09, 0.09), 0.05, 0.012, gold('gold'), bone='head', n=16, tilt=None, M=None) if False else None
    q.eyes(x=0.55, z=0.20, r=0.12, col=em, tilt=0.5, tall=0.8)
    ball(q.hp + Vector((0, -0.12, 0.215)), (0.21, 0.20, 0.09), rk, n=14, m=8, bone='head', fn=lambda d: Vector((1, 1, 1 + 0.2 * math.sin(d.x * 9))))
    # slabs of cooling rock down the back, fire between
    for i in range(9):
        t = i / 8
        y = lerp(-0.62, 0.52, t); z0 = lerp(q.cz + 0.40, q.hz + 0.30, smooth(t * 1.2)) - 0.10 * (1 if t < 0.05 else 0)
        for s in ((0,) if i % 2 == 0 else (1, -1)):
            h = (0.30 if s == 0 else 0.22) * (1 - 0.45 * t)
            M = Matrix.Translation((0.17 * s, y, z0 - 0.09 - 0.05 * abs(s))) @ Matrix.Rotation(0.55 * s, 4, 'Y') @ Matrix.Rotation(-0.35, 4, 'X')
            part([(-0.10, -0.10, 0), (0.10, -0.10, 0), (0.11, 0.11, 0), (-0.11, 0.11, 0), (-0.05, -0.02, h), (0.05, -0.03, h * 0.94), (0.04, 0.07, h * 0.86), (-0.05, 0.06, h * 0.9)], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)], rk, bone=lambda v, i: q.bw(v), bevel=0.018, M=M)
    for i in range(30):
        a = rn.uniform(-1.3, 1.3); y = rn.uniform(-0.70, -0.42)
        r = 0.40
        p = Vector((math.sin(a) * r, y, q.cz + 0.02 + math.cos(a) * r * 0.98))
        spike(tuple(p), (math.sin(a) * 0.8, 0.75, math.cos(a) * 0.7), rn.uniform(0.16, 0.26), 0.075, 0.045, em if i % 3 == 0 else hd, bone='chest', curl=(0, 0.03, 0.02), steps=5)
    tube([q.tl[0] + Vector((0, -0.10, 0)), q.tl[1] + Vector((0, 0.05, -0.05)), q.tl[2] + Vector((0, 0.05, -0.25))], lambda t: 0.05 * (1 - 0.4 * t), hd, n=8, steps=8, up=(1, 0, 0), bone=lambda v, t: [('tail0', 1 - t), ('tail1', t)])
    for i in range(7):
        a = i * TAU / 7
        spike(tuple(q.tl[2] + Vector((0, 0.05, -0.23))), (math.cos(a) * 0.4, math.sin(a) * 0.4, -0.9), 0.17, 0.06, 0.04, em, bone='tail2', steps=5)
    return q


def pack():
    fu = fur('fur', '#7d4a26', '#d99a52', scale=1.4)
    fd = fur('furd', '#2f2018', '#5b3d28', scale=1.4)
    wd = wood('mask', '#cdb78d', '#7a6137', rgh=0.5, scale=2)
    pt = plain('paint', '#b3201c', rgh=0.5, wear=0.3)
    lf = leaf_m = plain('leafg', '#5f8f2e', rgh=0.6, bump=0.6)
    lf2 = plain('leafy', '#c98a2a', rgh=0.6, bump=0.6)
    em = plain('glint', '#ffd35a', rgh=0.2, emi=0.9)
    q = Q(0.16, 0.26, 0.28, 0.165, 0.165, (0, -0.30, 0.50), 0.27, 0.115, 0.15, 0.22, 0.058, tail=0.32, th=0.34)
    torso_q(q, fu)
    q.legs(fd, fd, toes=0, fr=1.2)
    ball(q.hp, (0.285, 0.25, 0.25), fu, n=26, m=16, bone='head')
    for s in (1, -1):
        M = Matrix.Translation(q.hp + Vector((0.17 * s, 0.02, 0.17))) @ Matrix.Rotation(0.42 * s, 4, 'Y')
        lathe([(0.0, 0.0), (0.105, -0.01), (0.085, 0.10), (0.03, 0.22), (0.0, 0.25)], fd, n=14, bone='head', M=M @ Matrix.Diagonal((1, 0.45, 1, 1)))
    # the wooden mask
    def mk(u, v):
        a = lerp(-1.0, 1.0, u); b = lerp(-0.85, 0.72, v)
        w = 1 - 0.32 * smooth((-b - 0.1) / 0.7)
        x = math.sin(a) * w * 0.285; z = math.sin(b) * 0.262
        y = -0.262 * math.sqrt(max(0.03, 1 - (x / 0.31) ** 2 - (z / 0.30) ** 2)) - 0.012
        y -= 0.075 * math.exp(-((x / 0.075) ** 2 + ((z + 0.075) / 0.085) ** 2))
        return q.hp + Vector((x, y, z))
    sheet(mk, 20, 16, wd, bone='head', su=0.5, sv=0.5, solid=0.016, flip=True, offset=1)
    for s in (1, -1):
        c = q.hp + Vector((0.115 * s, -0.236, 0.035))
        M = Matrix.Translation(c) @ Matrix.Rotation(0.45 * s, 4, 'Z') @ Matrix.Rotation(0.35 * s, 4, 'Y')
        ball((0, 0, 0), (0.058, 0.020, 0.040), blk, n=14, m=8, bone='head', M=M)
        ball((0, -0.014, 0), (0.026, 0.012, 0.022), em, n=10, m=6, bone='head', M=M)
        for i in range(2):
            z = -0.055 - 0.045 * i
            p = mk(0.5 + 0.5 * (0.19 + 0.02 * i) * s * 3.0, 0.42 - 0.13 * i)
            ball(p + Vector((0, -0.004, 0)), (0.042, 0.012, 0.011), pt, n=8, m=6, bone='head')
    p = mk(0.5, 0.86); ball(p + Vector((0, -0.006, 0)), (0.024, 0.012, 0.05), pt, n=10, m=6, bone='head')
    ball(mk(0.5, 0.40) + Vector((0, -0.01, 0.0)), (0.026, 0.018, 0.020), blk, n=10, m=6, bone='head')
    # a ruff of leaves
    for r in range(2):
        for i in range(13):
            a = TAU * (i + 0.5 * r) / 13
            c = q.hp + Vector((math.cos(a) * 0.20, 0.10 + 0.05 * r, math.sin(a) * 0.19 - 0.02))
            d = Vector((math.cos(a), 0.55 + 0.35 * r, math.sin(a))).normalized()
            z = d; x = z.cross(Vector((0, 1, 0))).normalized(); y = z.cross(x)
            M = Matrix((x, y, z)).transposed().to_4x4(); M.translation = c
            leaf(M, rn.uniform(0.14, 0.20), 0.075, lf if (i + r) % 3 else lf2, 'head', bend=0.3)
    tube([q.tl[0] + Vector((0, -0.10, -0.02)), q.tl[1] + Vector((0, 0.05, 0.12)), q.tl[2] + Vector((0, 0.02, 0.30))], lambda t: 0.035 + 0.075 * math.sin(min(1, t * 1.05) * PI) ** 0.8, fu, n=12, steps=12, up=(1, 0, 0), bone=lambda v, t: [('tail0', max(0, 1 - 2 * t)), ('tail1', 1 - abs(2 * t - 1)), ('tail2', max(0, 2 * t - 1))])
    ball(q.tl[2] + Vector((0, 0.02, 0.28)), (0.06, 0.06, 0.075), fd, n=12, m=8, bone='tail2')
    return q


def lurk():
    sk = skin('toad', '#6fa060', blush='#d8c46a', rgh=0.3, spots=46, spotcol='#24452f')
    be = leather('belly', '#e6d79a', rgh=0.4, wear=0.2, crease=0.8)
    gd = gold()
    gl = plain('lamp', '#ffcf6a', rgh=0.1, emi=1.0)
    q = Q(0.24, 0.26, 0.30, 0.33, 0.33, (0, -0.30, 0.42), 0.36, 0.33, 0.20, 0.20, 0.085, tail=0.1)
    torso_q(q, sk, belly=0.85)
    q.legs(sk, sk, toes=0, fr=1.35, rb=1.5)
    for y in (-q.ly, q.ly):
        for s in (1, -1):
            for i in range(3):
                a = (i - 1) * 0.7
                ball((q.lx * s + math.sin(a) * 0.12, y - 0.03 - math.cos(a) * 0.13, 0.026), (0.032, 0.032, 0.022), gl if False else sk, n=8, m=6, bone=f"s{'F' if y < 0 else 'B'}{'L' if s > 0 else 'R'}")
    ball(q.hp, (0.40, 0.34, 0.25), sk, n=32, m=18, bone='head', fn=lambda d: Vector((1, 1, 1 if d.z > 0 else 0.75)))
    ball(q.hp + Vector((0, -0.02, -0.12)), (0.385, 0.325, 0.13), be, n=28, m=12, bone='jaw')
    tube([q.hp + Vector((math.cos(a) * 0.392, math.sin(a) * 0.335, -0.075 + 0.05 * abs(math.cos(a)) ** 2)) for a in [lerp(PI * 0.98, TAU * 1.01, i / 14) for i in range(15)]], 0.017, be, n=7, steps=28, bone='head')
    for s in (1, -1):
        c = q.hp + Vector((0.215 * s, -0.10, 0.215))
        ball(c, (0.125, 0.125, 0.125), sk, n=18, m=12, bone='head')
        M = Matrix.Translation(c + Vector((0.02 * s, -0.055, 0.02))) @ Matrix.Rotation(0.25 * s, 4, 'Z')
        ball((0, 0, 0), (0.088, 0.078, 0.088), gl, n=16, m=10, bone='head', M=M)
        ball((0, -0.062, 0.0), (0.060, 0.026, 0.030), blk, n=12, m=8, bone='head', M=M)
        ball((0.02, -0.084, 0.014), (0.012, 0.008, 0.010), wht, n=6, m=5, bone='head', M=M)
        ball(q.hp + Vector((0.06 * s, -0.325, 0.05)), (0.014, 0.01, 0.010), blk, n=6, m=5, bone='head')
    # the lure it fishes with: a little lantern on a stalk
    tube([q.hp + Vector((0, 0.02, 0.22)), q.hp + Vector((0, 0.05, 0.50)), q.hp + Vector((0, -0.22, 0.66)), q.hp + Vector((0, -0.40, 0.50))], lambda t: 0.026 * (1 - 0.45 * t), sk, n=8, steps=14, up=(1, 0, 0), bone='head')
    lantern(Matrix.Translation(q.hp + Vector((0, -0.405, 0.42))), 'head', gd, gl, gd, k=0.85)
    for i in range(12):
        a = rn.uniform(0, TAU); r = rn.uniform(0.05, 0.24)
        ball((math.cos(a) * r, 0.10 + math.sin(a) * r, 0.30 + 0.27 * math.sqrt(max(0, 1 - (r / 0.33) ** 2))), rn.uniform(0.02, 0.045), sk, n=8, m=6, bone='body')
    for i in range(3):
        mushroom(Matrix.Translation((rn.uniform(-0.12, 0.12), 0.20 + 0.06 * i, 0.55 - 0.04 * i)) @ Matrix.Rotation(-0.35, 4, 'X'), 0.09, 0.05, be, plain('capm', '#c9412b', rgh=0.35), be, 'body')
    return q


def boss():
    mb = stone('marble', '#e9e3d6', '#a99f8c', rgh=0.34, scale=1.0, crack=0.7, glow=None)
    gd = gold('gold', '#e0a83c')
    gg = gold('goldd', '#a8741f')
    sun = plain('sun', '#ff9d1e', rgh=0.2, emi=0.55)
    dk = plain('mouth', '#1b0d0a', rgh=0.4)
    q = Q(0.62, 0.92, 1.05, 0.40, 0.52, (0, -1.05, 1.42), 0.46, 0.34, 0.60, 0.86, 0.165, tail=0.75, th=1.05)
    torso_q(q, mb, belly=1.04, n=28)
    q.legs(mb, mb, toes=4, claw=gd, fr=1.28, rf=1.12)
    for f, y in (('F', -q.ly), ('B', q.ly)):
        for sd, x in (('L', q.lx), ('R', -q.lx)):
            band((x, y, 0.27), (0.175, 0.175), 0.10, 0.020, gd, bone=f's{f}{sd}', n=22)
            band((x, y, 0.27), (0.192, 0.192), 0.035, 0.014, sun, bone=f's{f}{sd}', n=22)
    tube([tuple(q.ne + Vector((0, 0.10, 0.05))), (0, -0.82, 1.28), tuple(q.hp + Vector((0, 0.16, -0.05)))], lambda t: 0.40 - 0.07 * t, mb, n=18, steps=9, up=(1, 0, 0), bone=lambda v, t: [('chest', max(0, 1 - 2 * t)), ('neck', 1 - abs(2 * t - 1)), ('head', max(0, 2 * t - 1))])
    ball(q.hp, (0.43, 0.42, 0.41), mb, n=34, m=22, bone='head', fn=lambda d: Vector((1 - 0.12 * max(0, -d.z), 1, 1)))
    # muzzle, brow, jaw
    ball(q.hp + Vector((0, -0.36, -0.10)), (0.235, 0.21, 0.165), mb, n=22, m=12, bone='head', fn=lambda d: Vector((1, 1, 1 - 0.25 * max(0, -d.z))))
    for s in (1, -1):
        ball(q.hp + Vector((0.095 * s, -0.46, -0.125)), (0.125, 0.12, 0.095), mb, n=16, m=10, bone='head')
        lock([q.hp + Vector((0.055 * s, -0.42, 0.10)), q.hp + Vector((0.17 * s, -0.40, 0.17)), q.hp + Vector((0.32 * s, -0.27, 0.22))], 0.10, 0.075, gd, up=(0, -0.5, 1), steps=8, n=8, tip=0.15)
        spike(tuple(q.hp + Vector((0.10 * s, -0.50, -0.20))), (0.05 * s, -0.2, -1), 0.13, 0.05, 0.045, gd, bone='head', steps=5)
        M = Matrix.Translation(q.hp + Vector((0.30 * s, 0.02, 0.33))) @ Matrix.Rotation(0.6 * s, 4, 'Y')
        ball((0, 0, 0), (0.11, 0.06, 0.13), mb, n=14, m=10, bone='head', M=M)
        ball((0, -0.03, 0.0), (0.07, 0.04, 0.09), gg, n=12, m=8, bone='head', M=M)
    plate([(-0.075, 0.03), (0.075, 0.03), (0.045, -0.045), (0, -0.075), (-0.045, -0.045)], 0.05, gd, 'head', bevel=0.012, M=Matrix.Translation(q.hp + Vector((0, -0.555, -0.045))) @ Matrix.Rotation(-0.25, 4, 'X'))
    ball(q.hp + Vector((0, -0.34, -0.255)), (0.185, 0.19, 0.075), mb, n=18, m=8, bone='jaw')
    ball(q.hp + Vector((0, -0.36, -0.205)), (0.15, 0.17, 0.04), dk, n=14, m=6, bone='jaw')
    q.eyes(x=0.44, z=0.13, r=0.135, col=sun, tilt=0.45, tall=0.72)
    # the mane: rays of a rising sun in three rows
    for r, (n, L, w, y, back, m) in enumerate(((19, 0.42, 0.135, 0.02, 0.18, gd), (17, 0.55, 0.15, 0.16, 0.55, gg), (15, 0.60, 0.17, 0.32, 1.1, gd))):
        for i in range(n):
            a = lerp(-0.62, PI + 0.62, i / (n - 1)) if r < 2 else lerp(-0.9, PI + 0.9, i / (n - 1))
            c = q.hp + Vector((math.cos(a) * 0.39, y, math.sin(a) * 0.37))
            d = Vector((math.cos(a), back, math.sin(a) - 0.10)).normalized()
            k = L * (1.16 if i % 2 == 0 else 0.86)
            z = d; x = z.cross(Vector((0, 1, 0))).normalized(); yy = z.cross(x)
            M = Matrix((x, yy, z)).transposed().to_4x4(); M.translation = c
            plate([(-w * 0.34, 0), (w * 0.34, 0), (w * 0.52, k * 0.34), (w * 0.20, k * 0.74), (0, k), (-w * 0.20, k * 0.74), (-w * 0.52, k * 0.34)], 0.036, m, 'head' if r < 2 else 'neck', bevel=0.010, M=M, crown=0.02)
            if r == 0 and i % 2 == 0:
                ball(tuple(c + d * k * 0.46 + Vector((0, -0.028, 0))), (0.026, 0.018, 0.026), sun, n=8, m=6, bone='head')
    # the sun on its brow, gold seams where the marble broke
    ball(q.hp + Vector((0, -0.375, 0.245)), (0.062, 0.035, 0.062), sun, n=16, m=10, bone='head')
    band((0, 0, 0), (0.066, 0.066), 0.03, 0.016, gd, bone='head', n=22, M=Matrix.Translation(q.hp + Vector((0, -0.375, 0.245))) @ Matrix.Rotation(PI / 2 - 0.5, 4, 'X'))
    for k in range(16):
        a = rn.uniform(-1.4, 1.4); y = rn.uniform(-0.45, 0.75)
        pts = []
        for i in range(6):
            yy = y + (i - 2.5) * rn.uniform(0.05, 0.09); aa = a + rn.uniform(-0.12, 0.12) + 0.10 * i * (1 if k % 2 else -1)
            t = smooth((0.62 * 0.6 - yy) / 1.1)
            rr = lerp(q.rb, q.rc, t) * (1.0 if -0.55 < yy < 0.62 else 0.93)
            pts.append((math.sin(aa) * rr * 0.995, yy, lerp(q.hz, q.cz, t) + math.cos(aa) * rr * 1.035))
        tube(pts, lambda t: 0.013 * math.sin(max(0.03, t) * PI) + 0.003, gd if k % 3 else sun, n=6, steps=18, bone=lambda v, t: q.bw(v))
    # shoulder plates, saddle of a palace guardian
    for s in (1, -1):
        for i in range(3):
            c = Vector((0.40 * s, -0.52 + 0.20 * i, 1.22 - 0.07 * i))
            M = Matrix.Translation(c) @ Matrix.Rotation(1.05 * s, 4, 'Y') @ Matrix.Rotation(0.25, 4, 'X')
            plate([(-0.17, -0.14), (0.0, -0.18), (0.17, -0.14), (0.20, 0.04), (0.0, 0.22), (-0.20, 0.04)], 0.035, gd if i % 2 == 0 else gg, 'chest', bevel=0.011, M=M @ Matrix.Rotation(0, 4, 'Z'), crown=0.05)
            ball(M @ Vector((0, -0.01, 0.045)), 0.030, sun, n=10, m=6, bone='chest')
    tube([q.tl[0] + Vector((0, -0.16, -0.05)), q.tl[1] + Vector((0, 0.10, -0.10)), q.tl[2] + Vector((0, 0.05, 0.08)), q.tl[2] + Vector((0, 0.18, 0.30))], lambda t: 0.075 * (1 - 0.45 * t), mb, n=10, steps=12, up=(1, 0, 0), bone=lambda v, t: [('tail0', max(0, 1 - 2 * t)), ('tail1', 1 - abs(2 * t - 1)), ('tail2', max(0, 2 * t - 1))])
    for i in range(9):
        a = i * TAU / 9
        M = Matrix.Translation(q.tl[2] + Vector((0, 0.18, 0.30))) @ Vector((math.cos(a) * 0.45, math.sin(a) * 0.45 + 0.2, 0.8)).to_track_quat('Z', 'Y').to_matrix().to_4x4()
        plate([(-0.03, 0), (0.03, 0), (0.055, 0.13), (0, 0.32), (-0.055, 0.13)], 0.03, gd if i % 2 else gg, 'tail2', bevel=0.008, M=M, crown=0.015)
    return q


def bear():
    fu = fur('fur', '#3a2416', '#8a5a34', scale=1.0)
    mz = fur('muz', '#8c6a48', '#cda77a', scale=1.4)
    cl = plain('claw', '#e8dcc0', rgh=0.35)
    ir = metal('iron', '#777c82', rgh=0.4)
    tc = cloth('tc', '#c9c9c9', '#7a7a7a', wear=0.3)
    q = Q(0.36, 0.52, 0.58, 0.36, 0.38, (0, -0.74, 0.78), 0.33, 0.25, 0.36, 0.46, 0.125, tail=0.1)
    torso_q(q, fu, belly=1.0)
    q.legs(fu, fu, toes=4, claw=cl, fr=1.2, rf=1.1)
    tube([tuple(q.ne + Vector((0, 0.12, 0))), (0, -0.55, 0.70), tuple(q.hp + Vector((0, 0.1, 0)))], lambda t: 0.28 - 0.03 * t, fu, n=16, steps=8, up=(1, 0, 0), bone=lambda v, t: [('chest', max(0, 1 - 2 * t)), ('neck', 1 - abs(2 * t - 1)), ('head', max(0, 2 * t - 1))])
    ball(q.hp, (0.33, 0.30, 0.29), fu, n=28, m=16, bone='head')
    ball(q.hp + Vector((0, -0.25, -0.07)), (0.15, 0.17, 0.12), mz, n=18, m=10, bone='head')
    ball(q.hp + Vector((0, -0.23, -0.165)), (0.12, 0.13, 0.05), mz, n=16, m=8, bone='jaw')
    ball(q.hp + Vector((0, -0.405, -0.02)), (0.055, 0.035, 0.04), blk, n=12, m=8, bone='head')
    q.eyes(x=0.40, z=0.14, r=0.105)
    for s in (1, -1):
        ball(q.hp + Vector((0.22 * s, 0.03, 0.22)), (0.10, 0.06, 0.10), fu, n=14, m=10, bone='head')
        ball(q.hp + Vector((0.22 * s, -0.012, 0.22)), (0.062, 0.035, 0.062), mz, n=12, m=8, bone='head')
        spike(tuple(q.hp + Vector((0.055 * s, -0.36, -0.12))), (0, -0.1, -1), 0.065, 0.03, 0.026, cl, bone='head', steps=4)
    for i in range(70):
        a = rn.uniform(-1.7, 1.7); y = rn.uniform(-0.60, -0.22)
        rr = lerp(q.rc, q.rb, smooth((y + 0.4) / 0.8)) * 0.93
        spike((math.sin(a) * rr, y, lerp(q.cz, q.hz, smooth((y + 0.4) / 0.8)) + math.cos(a) * rr), (math.sin(a) * 0.35, 0.85, math.cos(a) * 0.35 - 0.2), rn.uniform(0.12, 0.19), 0.12, 0.05, fu, bone=lambda v, i: q.bw(v), steps=5, curl=(0, 0, -0.03))
    M = Matrix.Translation((0, -0.55, 0.69)) @ Matrix.Rotation(1.05, 4, 'X')
    band((0, 0, 0), (0.30, 0.30), 0.075, 0.018, tc, bone='neck', n=28, M=M, team=1)
    for i in range(10):
        a = i * TAU / 10
        p = M @ Vector((math.cos(a) * 0.325, math.sin(a) * 0.325, 0)); d = (M.to_3x3() @ Vector((math.cos(a), math.sin(a), 0)))
        spike(tuple(p), tuple(d), 0.065, 0.045, 0.045, ir, bone='neck', steps=3)
    return q


def little():
    rk = stone('rock', '#8a8172', '#3c352c', moss=('#5c7a34', 0.55), rgh=0.8, scale=2.2, crack=1.0)
    ms = fur('moss', '#33501f', '#7ea246', scale=2)
    st = plain('stem', '#efe3cc', rgh=0.6)
    cp = plain('cap', '#c93a26', rgh=0.35)
    q = Q(0.12, 0.27, 0.28, 0.20, 0.20, (0, -0.16, 0.36), 0.20, 0.135, 0.12, 0.17, 0.070, tail=0.06)
    def lump(d):
        return Vector((1, 1, 1)) * (1 + 0.06 * math.sin(d.x * 5 + 1) * math.cos(d.y * 6) + 0.05 * math.sin(d.z * 7 + d.x * 3))
    ball((0, 0.02, 0.33), (0.29, 0.30, 0.24), rk, n=24, m=16, bone='chest', fn=lump)
    q.legs(rk, rk, toes=0, fr=1.2, bend=0)
    ball((0, 0.06, 0.45), (0.27, 0.27, 0.155), ms, n=22, m=12, bone='chest', fn=lambda d: Vector((1, 1, 1)) * (1 + 0.07 * math.sin(d.x * 11) * math.sin(d.y * 9)))
    q.hp = Vector((0, -0.10, 0.34)); q.hr = 0.21
    q.eyes(x=0.45, z=0.05, r=0.20, tall=1.35)
    for s in (1, -1):
        lock([(0.045 * s, -0.292, 0.435), (0.10 * s, -0.285, 0.45), (0.155 * s, -0.25, 0.435)], 0.035, 0.03, rk, bone='chest', up=(0, -0.4, 1), steps=5, n=6, tip=0.3)
    for (x, y, h, r) in ((0.06, 0.10, 0.17, 0.085), (-0.10, 0.02, 0.11, 0.06), (0.0, 0.22, 0.10, 0.05)):
        mushroom(Matrix.Translation((x, y, 0.57 - abs(y - 0.06) * 0.25)) @ Matrix.Rotation(x * 1.5, 4, 'Y'), h, r, st, cp, st, 'chest')
    return q


def greg():
    fu = fur('fur', '#a8743c', '#eac48a', scale=1.5)
    fw = fur('furw', '#d8cbb4', '#fffaf0', scale=1.5)
    br = metal('brass', '#c9a04a', rgh=0.3)
    le = leather('lea', '#5a3218')
    tc = cloth('tc', '#c9c9c9', '#7a7a7a', wear=0.3)
    q = Q(0.17, 0.30, 0.32, 0.135, 0.15, (0, -0.31, 0.55), 0.225, 0.085, 0.16, 0.26, 0.047, tail=0.24, th=0.38)
    torso_q(q, fu)
    q.legs(fu, fw, toes=0, fr=1.3)
    ball((0, -0.20, 0.33), (0.115, 0.10, 0.13), fw, n=14, m=10, bone='chest')
    ball(q.hp, (0.235, 0.21, 0.205), fu, n=26, m=16, bone='head')
    ball(q.hp + Vector((0, -0.17, -0.06)), (0.105, 0.115, 0.08), fw, n=16, m=10, bone='head')
    ball(q.hp + Vector((0, -0.155, -0.125)), (0.08, 0.09, 0.032), fw, n=14, m=8, bone='jaw')
    ball(q.hp + Vector((0, -0.21, -0.128)), (0.035, 0.06, 0.012), plain('tongue', '#e4707a', rgh=0.3), n=10, m=6, bone='jaw')
    ball(q.hp + Vector((0, -0.283, -0.03)), (0.038, 0.026, 0.028), blk, n=12, m=8, bone='head')
    q.eyes(x=0.42, z=0.16, r=0.13)
    for s in (1, -1):
        lock([q.hp + Vector((0.15 * s, 0.02, 0.15)), q.hp + Vector((0.245 * s, 0.01, 0.12)), q.hp + Vector((0.265 * s, 0.0, -0.05))], 0.13, 0.035, fu, up=(s, 0, 0.3), steps=7, n=8, tip=0.45)
        # goggles pushed up
        M = Matrix.Translation(q.hp + Vector((0.075 * s, -0.135, 0.155))) @ Matrix.Rotation(-0.85, 4, 'X')
        lathe([(0.0, 0.0), (0.05, 0.0), (0.058, 0.012), (0.056, 0.035), (0.045, 0.040), (0.042, 0.026), (0.0, 0.026)], br, n=18, bone='head', M=M)
        ball((0, 0, 0.026), (0.042, 0.042, 0.012), plain('glass', '#5fd0ff', rgh=0.04, emi=0.35), n=14, m=6, bone='head', M=M)
    tube([q.hp + Vector((math.cos(a) * 0.232, math.sin(a) * 0.205 + 0.01, 0.10 + 0.045 * -math.sin(a))) for a in [lerp(-PI * 0.36, PI * 1.36, i / 16) for i in range(17)]], (0.010, 0.020), le, n=6, steps=26, bone='head', up=(0, 0, 1))
    band((0, 0, 0), (0.128, 0.128), 0.05, 0.014, tc, bone='neck', n=22, team=1, M=Matrix.Translation((0, -0.215, 0.405)) @ Matrix.Rotation(0.55, 4, 'X'))
    ball((0, -0.345, 0.365), (0.028, 0.014, 0.028), br, n=12, m=8, bone='neck')
    tube([q.tl[0] + Vector((0, -0.08, -0.03)), q.tl[1] + Vector((0, 0.02, 0.10)), q.tl[2] + Vector((0, -0.06, 0.26))], lambda t: (0.032 + 0.022 * math.sin(t * PI)) * math.sqrt(max(0.02, 1 - max(0, (t - 0.8) / 0.2) ** 2)), fu, n=10, steps=14, up=(1, 0, 0), bone=lambda v, t: [('tail0', 1 - t), ('tail1', t)])
    return q


q = globals()[who]()
kit.BASE_BONES.clear()
size = 0 if os.environ.get('NOBAKE') else int(os.environ.get('SIZE', 1024))
finish('beasts/' + who, q.bones, size=size, meta=dict(rig='quad'), low=dict(boss=9000, tide=6000, little=2500, greg=3500).get(who, 5000))
