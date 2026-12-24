from wear import *
# Shifter, the Jelly: a chubby pink sea star on two legs, a snail shell for a pack, a knitted sailor's cap on his top point, and fists that wobble.
reset()
def _jelly(g, P, W):
    n = g.noise(W, 7, 4, 0.5, 0.4); f = g.noise(W, 42, 3); v = g.vor(W, 46, out=0)
    c = g.mix(g.rng(n, 0.30, 0.70), '#f27a9c', '#ffa9c0'); c = g.mix(g.mul(g.rng(v, 0.05, 0.28, 1, 0), 0.35), c, '#ffd0dc')
    z = g.n('SeparateXYZ', _0=W).outputs[2]
    c = g.mix(g.mul(g.rng(z, 0.25, 0.75, 1, 0), 0.45), c, '#d64f7c')
    return dict(col=c, rgh=g.rng(f, 0.3, 0.7, 0.16, 0.30), h=g.plus(g.mul(n, 0.6), g.mul(g.rng(v, 0.0, 0.3, 1, 0), 0.5)), hs=0.0035)
jel = surface('jelly', _jelly, ao=0.55, top=0.20)
nub = plain('nub', '#ffd9e2', rgh=0.2, ao=0.4, bump=0.2); dip = plain('dip', '#c23f6c', rgh=0.25, ao=0.4)
def _knit(ca, cb, sx=46, sy=34):
    def b(g, P, W):
        s = g.n('SeparateXYZ', _0=P).outputs
        x = g.m2('FRACT', g.mul(s[0], sx)); ax = g.m2('ABSOLUTE', g.minus(x, 0.5))
        y = g.m2('FRACT', g.plus(g.mul(s[1], sy), g.mul(ax, 1.1))); ay = g.m2('ABSOLUTE', g.minus(y, 0.5))
        st = g.mul(g.rng(ay, 0.10, 0.5, 1, 0), g.mul(g.rng(ax, 0.02, 0.16), g.rng(ax, 0.36, 0.5, 1, 0)))
        n = g.noise(W, 9, 4); c = g.mix(g.rng(n, 0.3, 0.7), ca, cb); c = g.mix(g.rng(st, 0, 0.8, 0.62, 0), c, '#0e2236')
        return dict(col=c, rgh=0.88, h=st, hs=0.007)
    return b
knt = surface('knit', _knit('#3d7cb4', '#2f6596'), ao=0.7); rib = surface('rib', _knit('#2f6494', '#274f78', sx=40, sy=0.01), ao=0.7)
def _shell(g, P, W):
    s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 10, 5, 0.6, 0.6)
    b = g.m2('FRACT', g.plus(g.mul(s[1], 7.0), g.mul(n, 0.55)))
    c = g.ramp(b, [(0.0, '#fff0d2'), (0.30, '#f3c58a'), (0.52, '#c9743c'), (0.66, '#93441f'), (0.80, '#e2a263'), (1.0, '#fff0d2')])
    l = g.m2('FRACT', g.mul(s[0], 26)); al = g.m2('ABSOLUTE', g.minus(l, 0.5))
    c = g.mix(g.mul(g.rng(al, 0.38, 0.5), 0.5), c, '#6e2f14')
    gr = g.wave(g.map(P, (0.0001, 1, 1)), 30, 1.5)
    return dict(col=c, rgh=g.rng(n, 0.3, 0.7, 0.16, 0.34), h=g.plus(g.rng(al, 0.30, 0.5, 1, 0), g.mul(g.noise(g.map(W, (1, 1, 1)), 40, 3), 0.4)), hs=0.004)
shl = surface('shell', _shell, ao=0.7, wear=0.6, wearcol='#fff6e4'); lip = plain('lip', '#ffd9c2', rgh=0.14, ao=0.6)
lea = leather('lea', '#6b4428', wearcol='#d09a68'); lead = leather('lead', '#3a2417', wearcol='#a87850'); gld = gold()
cnv = cloth('canvas', '#2c4964', '#142638', weave=230, wear=0.7, folds=1.2); crm = cloth('cream', '#e6d8bc', '#a8966f', weave=230, wear=0.4, folds=0.9)
tc = cloth('tc', '#c9c9c9', '#777777', weave=240, wear=0.4, folds=0.7); rp = rope_mat('rp', '#d8b880', '#6a4a24'); brn = stone('barn', '#e8dcc8', '#8a7a68', rgh=0.8, scale=3.0, crack=0.4)
tea = cloth('tealc', '#2a9c94', '#0f4c4a', weave=240, folds=1.0); sol = plain('sole', '#2a1a12', rgh=0.8); gls = plain('flaskjel', '#ff8fb4', rgh=0.05, emi=0.35, ao=0, bump=0.1)
PTS = [(90, 0.50, 0.075), (14, 0.36, 0.070), (166, 0.36, 0.070), (-52, 0.20, 0.060), (-128, 0.20, 0.060)]
def star(d):
    k = 1 - 0.04 * smooth((d.y - 0.4) / 0.6)
    for a, h, w in PTS:
        q = Vector((math.cos(math.radians(a)), 0.0, math.sin(math.radians(a)))); k += h * math.exp(-(1 - d.dot(q)) / w)
    return k - 0.045
def onhead(d, g=0.0): d = d.normalized(); k = star(d) + g; return HEAD_C + Vector((d.x * HEAD_R[0] * k, d.y * HEAD_R[1] * k, d.z * HEAD_R[2] * k))
ball(HEAD_C, HEAD_R, jel, n=56, m=38, bone='head', fn=star, name='head')
eyes(z=1.335, x=0.122, y=-0.352)
# the small mouth: a dent with a lip, a smile to one side
tube([onhead(Vector((x, -1.0, -0.375 - 0.075 * (1 - (x / 0.13) ** 2)))) for x in [lerp(-0.12, 0.14, i / 8) for i in range(9)]], lambda t: 0.0115 * (0.35 + 0.65 * math.sin(clamp(t, 0.02, 0.98) * PI)), dip, n=8, steps=18, bone='head', up=(0, -1, 0))
for s in (1, -1): ball(onhead(Vector((0.56 * s, -1, -0.24)), -0.018), (0.042, 0.014, 0.026), plain('blush', '#ff6f98', rgh=0.3, ao=0), n=12, m=8, bone='head')
# nubs: rows out along each point, front and back, smaller to the tip, and a few loose ones
rn = random.Random(5)
for i, (a, h, w) in enumerate(PTS):
    q = Vector((math.cos(math.radians(a)), 0, math.sin(math.radians(a))))
    for sd in (-1, 1):
        for j in range(4 if sd < 0 else 5):
            t = (0.52 + 0.14 * j) if sd < 0 else 0.26 + 0.17 * j
            if i == 0: continue
            d = (q * t + Vector((0, sd * math.sqrt(max(0.0, 1 - min(1, t) ** 2)) , 0)))
            if sd < 0 and i > 2: continue
            r = (0.024 if sd < 0 else 0.030) * (1 - 0.11 * j); ball(onhead(d, -0.012), r, nub, n=10, m=7, bone='head')
for i in range(5):
    a = TAU * i / 5 + 0.3; z = 0.0; d = Vector((math.cos(a) * 0.16, 1, math.sin(a) * 0.16)).normalized(); ball(onhead(d, -0.012), 0.016, nub, n=8, m=6, bone='head')
for i in range(0):
    a = 0; z = 0; d = Vector((math.cos(a) * math.sqrt(1 - z * z), math.sin(a) * math.sqrt(1 - z * z), z)); ball(onhead(d, -0.012), rn.uniform(0.012, 0.020), nub, n=8, m=6, bone='head')
# the knitted cap on his top point: a rolled cuff, a slouch, a bobble, a gold star pin
def capf(d, u, v): d = d.normalized(); return star(d) + 0.045 + 0.10 * smooth(d.z * 2 - 1.0) * (1 - v) * (0.4 + 0.6 * max(0, d.y * 2 + 0.3)) + 0.012 * math.sin(u * TAU * 24) * smooth(v * 3)
cap(knt, grow=1.0, edge=lambda a: 0.215 - 0.030 * math.sin(a), nu=60, nv=14, th=0.022, fn=capf)
def cuff(i, n=48, g=0.070): a = TAU * i / n; th = PI * (0.215 - 0.030 * math.sin(a)); return onhead(Vector((math.sin(th) * math.cos(a), math.sin(th) * math.sin(a), math.cos(th))), g)
tube([cuff(i) for i in range(49)], (0.030, 0.052), rib, n=12, steps=96, bone='head', cap=(0, 0), up=(0, 0, 1), fn=lambda a, t: 1 + 0.07 * math.cos(t * TAU * 44))
tip = onhead(Vector((0, 0.10, 1)), 0.13)
for i in range(46):
    z = 1 - 2 * (i + 0.5) / 46; a = i * 2.39996; r = math.sqrt(1 - z * z); d = Vector((r * math.cos(a), r * math.sin(a), z))
    tube([tip + d * 0.02, tip + d * 0.062 + Vector((0, 0, 0.006))], lambda t: 0.017 * (1 - 0.35 * t), crm, n=6, steps=2, bone='head')
PM = Matrix.Translation(cuff(-13, g=0.135)) @ Matrix.Rotation(-0.30, 4, 'Z') @ Matrix.Rotation(-0.25, 4, 'X')
plate([(math.sin(TAU * i / 10) * (0.058 if i % 2 == 0 else 0.026), math.cos(TAU * i / 10) * (0.058 if i % 2 == 0 else 0.026)) for i in range(10)], 0.020, gld, 'head', M=PM, bevel=0.006)
ball((0, -0.012, 0), 0.014, plain('teal', '#2fb5ab', rgh=0.1, ao=0.2), n=10, m=7, bone='head', M=PM)
# body
neck(jel)
torso(jel, w=0.205, d=0.180, waist=1.02, z1=0.955)
for x, z in ((-0.05, 0.72), (0.055, 0.70), (0.0, 0.655), (-0.10, 0.655), (0.105, 0.64)): ball((x, -0.178 + abs(x) * 0.20, z), 0.015, nub, n=8, m=6, bone=torso_w)
# canvas breeches on a rope belt, the side's sash, a flask of jelly at the hip
loft([dict(p=(0, 0, 0.640), r=(0.196, 0.172)), dict(p=(0, 0, 0.644), r=(0.214, 0.190)), dict(p=(0, 0, 0.560), r=(0.222, 0.198)), dict(p=(0, 0, 0.460), r=(0.216, 0.192)), dict(p=(0, 0, 0.400), r=(0.150, 0.140))], cnv, n=32, bone=torso_w)
skirt(tc, 0.655, 0.585, (0.212, 0.190), (0.228, 0.206), arc=(0, TAU), nu=48, nv=4, wav=0.012, waves=11, seed=3, solid=0.014, team=1)
band((0, 0, 0.582), (0.224, 0.200), 0.026, 0.012, rp, bone='hips', n=36)
sb, st = path_bones('sash', [(-0.15, -0.165, 0.585), (-0.165, -0.215, 0.48), (-0.165, -0.225, 0.35)], 2, 'hips')
for dx, l in ((0.0, 0.34), (0.055, 0.40)):
    def ts(u, v, dx=dx, l=l): return Vector((-0.175 + dx + (u - 0.5) * lerp(0.05, 0.095, v), -0.195 - 0.030 * math.sin(v * 2.4) - 0.012 * math.cos(u * TAU + v * 3), lerp(0.60, l, v)))
    sheet(ts, 6, 10, tc, bone=lambda v, a, b: chain_w('sash', 2, 'hips')(v, 0), su=0.1, sv=0.25, solid=0.012, flip=True, team=1)
bow_knot(Matrix.Translation((-0.145, -0.190, 0.605)), 0.075, 0.05, tc, 'hips', team=1)
FM = Matrix.Translation((0.225, -0.085, 0.470)) @ Matrix.Rotation(0.16, 4, 'Y')
lathe([(0.0, 0.0), (0.040, 0.004), (0.054, 0.034), (0.046, 0.072), (0.020, 0.090), (0.020, 0.116), (0.0, 0.118)], gls, n=18, bone='hips', M=FM); lathe([(0.0, 0.140), (0.017, 0.138), (0.019, 0.112), (0.0, 0.112)], wood('cork', '#c79a62', '#8a5f34'), n=12, bone='hips', M=FM); band((0, 0, 0.094), (0.021, 0.021), 0.016, 0.008, gld, bone='hips', n=14, M=FM); band((0, 0, 0.040), (0.054, 0.054), 0.014, 0.006, lea, bone='hips', n=18, M=FM)
# the shell: a great spiral on his back, a glossy lip, two straps, a rolled mat and a coil of rope below
SC = Vector((0, 0.355, 0.790)); TT = TAU * 2.55
def sp(t): a = PI * 0.93 - TT * (1 - t); R = 0.205 * math.exp(-1.28 * (1 - t) * 1.75) ; return SC + Vector((0, math.sin(a) * R, math.cos(a) * R * 1.02))
def sr(t): return 0.130 * math.exp(-1.28 * (1 - t) * 1.62)
tube([sp(i / 70) for i in range(71)], lambda t: (sr(t) * 1.32, sr(t)), shl, n=22, steps=110, bone='chest', up=(1, 0, 0), cap=(1, 1), fn=lambda a, t: 1 + 0.018 * math.sin(t * TAU * 34))
e0, e1 = sp(0.985), sp(1.0); dr = (e1 - e0).normalized()
tube([e1 + (Matrix.Rotation(TAU * i / 24, 4, dr) @ Vector((sr(1) * 1.02, 0, 0))) * (1 + 0.30 * abs(math.cos(TAU * i / 24))) for i in range(25)], 0.022, lip, n=9, steps=48, bone='chest', cap=(0, 0), up=tuple(dr))
for i in range(9):  # knobs along the back of the last turn
    t = 0.60 + i * 0.045; p = sp(t); o = (p - SC).normalized(); tube([p + o * sr(t) * 0.86, p + o * (sr(t) + 0.036 * (0.5 + t * 0.6))], lambda q: 0.022 * (1 - 0.72 * q), shl, n=8, steps=4, bone='chest')
for s in (1, -1):
    tube([(0.110 * s, 0.20, 0.930), (0.135 * s, 0.05, 0.985), (0.135 * s, -0.135, 0.905), (0.155 * s, -0.150, 0.76), (0.180 * s, 0.02, 0.665), (0.12 * s, 0.19, 0.68)], (0.027, 0.010), lea, n=8, steps=28, bone='chest', up=(s, -0.6, 0))
    buckle(Matrix.Translation((0.146 * s, -0.172, 0.825)) @ Matrix.Rotation(0.12 * s, 4, 'Z'), 0.062, 0.050, gld, 'chest')
tube([(0.140, -0.176, 0.875), (0.0, -0.196, 0.855), (-0.140, -0.176, 0.875)], (0.018, 0.008), lead, n=8, steps=12, bone='chest', up=(0, -1, 0)); ball((0, -0.206, 0.856), (0.024, 0.012, 0.024), gld, n=14, m=9, bone='chest')
tube([(-0.17, 0.235, 0.590), (0.17, 0.235, 0.590)], 0.052, crm, n=14, steps=6, bone='spine', cap=(1, 1))
for x in (-0.10, 0.10): band((0, 0, 0), (0.053, 0.053), 0.020, 0.008, lead, bone='spine', n=16, M=Matrix.Translation((x, 0.235, 0.590)) @ Matrix.Rotation(PI / 2, 4, 'Y'))
# neckerchief in teal stripes
tube([(math.cos(TAU * i / 28 - PI / 2) * 0.150, math.sin(TAU * i / 28 - PI / 2) * 0.135 + 0.01, 0.972 - 0.032 * max(0, -math.sin(TAU * i / 28 - PI / 2))) for i in range(29)], (0.036, 0.026), tea, n=9, steps=56, bone='chest', cap=(0, 0), up=(0, 0, 1), fn=lambda a, t: 1 + 0.08 * math.sin(a * 2 + t * TAU * 5))
for s in (1, -1): plate([(0, 0.02), (0.045 * s, -0.01), (0.060 * s, -0.095), (0.012 * s, -0.060)], 0.013, tea, 'chest', M=Matrix.Translation((0.004 * s, -0.196, 0.935)) @ Matrix.Rotation(-0.30, 4, 'X'), bevel=0.004)
ball((0, -0.186, 0.940), (0.028, 0.022, 0.024), tea, n=12, m=8, bone='chest')
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, jel, r=(0.078, 0.070, 0.066), puff=lambda t: 1 + 0.05 * math.sin(t * 16))
    for i in range(4): ball((0.066 - 0.003 * i, -0.020 * (-1) ** i, -0.075 - 0.062 * i), 0.0165, nub, n=8, m=6, bone=arm_w(L), M=armM(s), flip=s < 0)
    fist(s, jel, size=1.62)
    for j, y in enumerate((-0.070, -0.022, 0.026, 0.072)):  # barnacles where another would have knuckles
        lathe([(0.0, 0.010), (0.010, 0.012), (0.015, 0.030), (0.020, 0.028), (0.028, 0.0), (0.0, -0.004)], brn, n=10, bone='hand' + L, M=hand_m(s) @ Matrix.Translation((0.028, y, -0.098)) @ Matrix.Rotation(PI - 0.35 * 1, 4, 'Y'), flip=s < 0)
    for i in range(4): band((0, 0, -0.265 - i * 0.021), (0.070 + 0.002 * i, 0.070 + 0.002 * i), 0.023, 0.009, rp, bone='fore' + L, M=armM(s) @ Matrix.Rotation(0.10 * (-1) ** i, 4, 'X'), flip=s < 0, n=18)
    leg(s, jel, r=(0.110, 0.092, 0.078))
    loft([dict(p=(HIP.x * s, 0, 0.475), r=(0.100, 0.104)), dict(p=(HIP.x * s * 1.02, 0, 0.42), r=(0.126, 0.132)), dict(p=(HIP.x * s * 1.03, 0, 0.32), r=(0.124, 0.128)), dict(p=(HIP.x * s * 1.03, 0, 0.262), r=(0.128, 0.132)), dict(p=(HIP.x * s * 1.03, 0, 0.258), r=(0.104, 0.108))], cnv, n=20, bone=leg_w(L))
    tube([(HIP.x * s * 1.03 + math.cos(TAU * i / 24) * 0.128, math.sin(TAU * i / 24) * 0.132, 0.272 + 0.006 * math.sin(i * 2.1)) for i in range(25)], (0.022, 0.012), crm, n=8, steps=36, bone=leg_w(L), cap=(0, 0), up=(0, 0, 1))
    boot(s, lead, sol, h=0.125, w=0.088, lg=0.150, lace=crm)
    band((HIP.x * s, 0.004, 0.128), (0.086, 0.090), 0.020, 0.010, lea, bone='shin' + L, n=18)
done('shifter', sb, {**st})
