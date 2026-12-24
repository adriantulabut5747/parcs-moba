from wear import *
# VI, the Gem Queen: white hair in three long locks, a gold circlet, a violet riding suit with pale piping, and six amethysts that never touch the ground.
reset()
skn = skin('skin', '#fbe6da', '#eaa198')
har = hair('hair', '#b9acd8', '#fffaff', strands=240, sheen=0.45, rgh=0.30)
sut = cloth('suit', '#7440c4', '#3c1a80', weave=480, wear=0.22, folds=1.1, rgh=0.40); sud = cloth('suitd', '#4a2490', '#241050', weave=480, wear=0.2, folds=0.9, rgh=0.40)
jck = cloth('jacket', '#f4f0fb', '#b7accf', weave=360, wear=0.2, folds=1.0, rgh=0.55); lin = cloth('lin', '#6a38b6', '#2f1468', weave=420, wear=0.1, folds=1.0, rgh=0.40)
bot = leather('boot', '#47228c', rgh=0.26, wearcol='#a982ea'); sol = plain('sole', '#1c0f34', rgh=0.6); glv = leather('glv', '#ece6f6', rgh=0.38, wearcol='#ffffff')
gld = gold(); sem = plain('seam', '#e6d4ff', rgh=0.3, ao=0.2); tc = cloth('tc', '#d6d6d6', '#808080', weave=420, wear=0.2, rgh=0.42); lipm = plain('lipm', '#c0607c', rgh=0.3)
def _gem(g, P, W):
    v = g.vor(W, 9, 'DISTANCE_TO_EDGE'); n = g.noise(W, 7, 4, 0.6, 1.2); fl = g.mul(g.rng(v, 0.0, 0.03, 1, 0), 0.6)
    c = g.mix(g.rng(n, 0.3, 0.7), '#6a22d8', '#c48cff'); c = g.mix(fl, c, '#f4e6ff')
    return dict(col=c, rgh=0.07, h=g.mul(fl, 0.3), hs=0.001, emi=g.plus(0.16, g.mul(g.rng(n, 0.45, 0.72), 0.30)))
gem = surface('gem', _gem, ao=0.2, wear=0.7, wearcol='#f6e9ff')
def sf(x, z, d): return Vector((x, -HEAD_R[1] * math.sqrt(max(0.03, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z))
def crystal(M, bone, r=0.05, h=0.2, n=6, top=0.32, bot_=0.42, mat=gem):  # a cut stone: point, girdle, long point, flat faces
    rg = [(0.0, h * top), (r * 0.62, h * top * 0.60), (r, h * 0.05), (r * 0.96, -h * 0.08), (r * 0.52, -h * bot_ * 0.72), (0.0, -h * bot_ - h * 0.16)]
    for i in range(len(rg) - 1):
        for j in range(n):
            a0, a1 = TAU * j / n, TAU * (j + 1) / n; p = [Vector((math.cos(a) * r_, math.sin(a) * r_ * 0.86, z)) for r_, z, a in ((rg[i][0], rg[i][1], a0), (rg[i + 1][0], rg[i + 1][1], a0), (rg[i + 1][0], rg[i + 1][1], a1), (rg[i][0], rg[i][1], a1))]
            q = [p[0], p[1], p[2]] if rg[i][0] == 0 else [p[0], p[1], p[3]] if rg[i + 1][0] == 0 else p
            yield q, i, j
def stone_(M, bone, r=0.05, h=0.2, n=6, **k):
    V, F, UV = [], [], []
    for q, i, j in crystal(M, bone, r, h, n, **k):
        b = len(V); V += q; F.append(tuple(range(b, b + len(q)))); UV += [((j + c * 0.9) * 0.06, i * 0.06 + d * 0.05) for c, d in ((0, 0), (0, 1), (1, 1), (1, 0))[:len(q)]]
    part(V, F, gem, bone, par=UV, M=M, smooth=False) if 'smooth' in part.__code__.co_varnames else part(V, F, gem, bone, par=UV, M=M)
HD = head(skn); neck(skn)
eyes(z=1.292, x=0.140, size=(0.046, 0.074))
for s in (1, -1):  # lashes, a touch of violet at the lid
    for i in range(3): a = 0.55 + 0.42 * i; c = Vector((0.140 * s, 0, 1.292)); p0 = sf((0.140 + 0.040 * math.cos(a)) * s, 1.292 + 0.066 * math.sin(a), 0.010); p1 = sf((0.140 + (0.080 - 0.006 * i) * math.cos(a - 0.12)) * s, 1.292 + (0.098 + 0.004 * i) * math.sin(a), 0.020); tube([p0, p0.lerp(p1, 0.5) + Vector((0, -0.003, -0.002)), p1], lambda t: 0.0078 * (1 - 0.85 * t), plain('lash', '#140a20', rgh=0.4) if i == 9 else sol, n=6, steps=7, bone='head')
    tube([sf((0.140 + 0.050 * math.cos(a)) * s, 1.292 + 0.079 * math.sin(a), 0.006) for a in [0.35 + 2.0 * i / 10 for i in range(11)]], lambda t: 0.0085 * (0.25 + math.sin(clamp(t, 0.03, 0.97) * PI)), sut, n=6, steps=16, bone='head', up=(0, -1, 0))
tube([sf(-0.034, 1.160, 0.003), sf(-0.012, 1.152, 0.005), sf(0.014, 1.153, 0.005), sf(0.044, 1.168, 0.003)], lambda t: 0.0082 * (0.35 + 0.75 * math.sin(clamp(t, 0.02, 0.98) * PI)), lipm, n=7, steps=12, bone='head', up=(0, -1, 0))
# hair: a smooth crown, soft bangs swept to one side, face-framing strands
cap(har, grow=1.070, edge=lambda a: 0.72 if math.sin(a) > -0.25 else lerp(0.72, 0.30, smooth((-math.sin(a) - 0.25) / 0.38)), nu=60, nv=20, th=0.028, fn=lambda d, u, v: 1 + 0.010 * math.sin(u * TAU * 16 + v * 3) + 0.045 * math.exp(-((d.y - 0.55) / 0.4) ** 2 - ((d.z - 0.75) / 0.3) ** 2))
rn = random.Random(5)
for i in range(17):  # one soft sweep from a parting over her left eye
    t = i / 16; x1 = lerp(-0.352, 0.345, t) + 0.006 * math.sin(i * 2.3); px = 0.085; x0 = px + (x1 - px) * 0.16
    z1 = 1.405 + 0.030 * math.cos((x1 - 0.02) * 6.5) - 0.42 * max(0, abs(x1 - 0.02) - 0.20) + (0.014 if i % 2 else -0.010); d_ = 0.004 * (i % 2)
    sd = -1 if x1 < px else 1
    lock([sf(x0, 1.722, 0.010 + d_), sf(lerp(x0, x1, 0.60), 1.640, 0.036 + d_), sf(lerp(x0, x1, 0.95), lerp(1.640, z1, 0.55), 0.034 + d_), sf(clamp(x1 + 0.022 * sd, -0.372, 0.372), z1, 0.016 + d_)], 0.086, 0.030, har, up=(0, -1, 0.3), steps=16, n=9, shape=lambda t: (0.62 + 0.42 * math.sin(clamp(t * 1.1) * PI * 0.6)) * (1 - 0.94 * smooth((t - 0.58) / 0.42)))
for s in (1, -1):
    lock([(0.345 * s, -0.195, 1.560), (0.425 * s, -0.215, 1.380), (0.400 * s, -0.250, 1.180), (0.330 * s, -0.300, 1.020), (0.345 * s, -0.300, 0.930)], 0.092, 0.044, har, up=(s, -0.6, 0), steps=18, n=10, tip=0.04)
    lock([(0.380 * s, -0.100, 1.480), (0.440 * s, -0.095, 1.300), (0.415 * s, -0.130, 1.120), (0.372 * s, -0.160, 1.030)], 0.085, 0.042, har, up=(s, -0.2, 0), steps=14, n=10, tip=0.05)
# three long locks, held by gold cuffs
HBn, HTp = [], {}
for nm, x, dx, len_ in (('lkL', 0.150, 0.150, 0.30), ('lkM', 0.0, 0.0, 0.20), ('lkR', -0.150, -0.150, 0.30)):
    pp = [(x, 0.330, 1.560), (x * 1.5, 0.500, 1.330), (x * 1.6 + dx * 0.5, 0.500, 0.960), (x * 1.5 + dx * 0.8, 0.520, 0.620), (x * 1.7 + dx * 1.1, 0.600, len_)]
    b_, t_ = path_bones(nm, pp, 4, 'head'); HBn += b_; HTp.update(t_); cw = chain_w(nm, 4, 'head', hold=0.18)
    for q, (ox, oy, k) in enumerate(((0, 0, 1.0), (0.050, 0.020, 0.72), (-0.050, 0.020, 0.72), (0.0, 0.045, 0.8))):
        lock([Vector(p) + Vector((ox * (1 - 0.55 * i / 4) * (1 + 0.4 * math.sin(i * 2.1 + q)), oy, -0.02 * q * (i > 2))) for i, p in enumerate(pp)], 0.150 * k, 0.095 * k, har, bone=cw, up=(0, 1, 0.1), steps=30, n=11, shape=lambda t: (0.55 + 0.55 * math.sin(clamp(t * 1.5) * PI / 2)) * (1 - 0.95 * smooth((t - 0.45) / 0.55)))
    P = bez([Vector(p) for p in pp], 61); i0 = 17; tg = (P[i0 + 2] - P[i0 - 2]).normalized(); q_ = tg.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    band((0, 0, 0), (0.092, 0.072), 0.040, 0.012, gld, bone=lambda v, i=0, cw=cw: cw(v, i0 / 60), n=26, M=Matrix.Translation(P[i0] + Vector((0, 0.012, 0))) @ q_)
    stone_(Matrix.Translation(P[i0] + Vector((0, 0.108, 0.0))) @ Matrix.Rotation(0.15, 4, 'X'), nm and ('sp_%s_1' % nm), r=0.026, h=0.095)
# circlet with a drop over the brow
CC = [HEAD_C + Vector((math.cos(a) * HEAD_R[0] * (1.165 + 0.045 * max(0, -math.sin(a))) * math.sqrt(1 - z * z), math.sin(a) * HEAD_R[1] * (1.17 + 0.050 * max(0, -math.sin(a))) * math.sqrt(1 - z * z), HEAD_R[2] * 1.15 * z)) for a, z in [(TAU * i / 72 - PI / 2, 0.50 + 0.22 * max(0, math.cos(TAU * i / 72)) ** 1.5 * 0 + 0.10 * (1 - math.cos(TAU * i / 72)) / 2) for i in range(73)]]
tube(CC, (0.0125, 0.0095), gld, n=9, steps=120, bone='head', cap=(0, 0), up=(0, 0, 1))
fr = CC[0]
for s in (1, -1):
    for k, (a, h) in enumerate(((0.20, 0.120), (0.40, 0.090), (0.62, 0.062))):  # tines like a low crown
        i = int(round(a / TAU * 72 * 1.0)); p = CC[i if s > 0 else 72 - i]; o = Vector((p.x, p.y, 0)).normalized()
        tube([p, p + o * 0.012 + Vector((0, 0, h * 0.6)), p + o * 0.004 + Vector((0, 0, h))], lambda t: 0.0125 * (1 - 0.70 * t), gld, n=7, steps=8, bone='head'); ball(p + o * 0.004 + Vector((0, 0, h + 0.004)), 0.0125, sem, n=9, m=6, bone='head')
    tube([fr + Vector((0.0, -0.010, 0.030)), fr + Vector((0.045 * s, -0.004, 0.050)), fr + Vector((0.075 * s, 0.008, 0.006))], 0.0075, gld, n=7, steps=12, bone='head')
stone_(Matrix.Translation(fr + Vector((0, -0.024, 0.030))) @ Matrix.Rotation(-0.22, 4, 'X'), 'head', r=0.040, h=0.150); tube([fr + Vector((math.cos(TAU * i / 6) * 0.046, -0.014, 0.036 + math.sin(TAU * i / 6) * 0.046)) for i in range(7)], 0.0065, gld, n=6, steps=24, bone='head', cap=(0, 0), up=(0, -1, 0))
for s in (1, -1):  # earrings
    p = Vector((0.402 * s, -0.050, 1.240)); tube([p, p + Vector((0.012 * s, 0, -0.045))], 0.005, gld, n=6, steps=4, bone='head'); stone_(Matrix.Translation(p + Vector((0.014 * s, 0, -0.082))), 'head', r=0.016, h=0.070)
# suit with pale piping
torso(sut, w=0.158, d=0.126, waist=0.74)
def fT(x, z, g=0.0, w=0.170, d=0.134): return Vector((x, -math.sqrt(max(0.02, 1 - (x / w) ** 2)) * d - g, z))
for s in (1, -1):
    tube([fT(0.020 * s, 0.925, 0.006), fT(0.060 * s, 0.830, 0.012), fT(0.072 * s, 0.745, -0.002), fT(0.060 * s, 0.650, 0.006), fT(0.082 * s, 0.580, 0.010)], 0.0058, sem, n=6, steps=26, bone=torso_w, up=(0, -1, 0))
tube([fT(0, 0.900, 0.010), fT(0, 0.78, 0.008), fT(0, 0.65, 0.008), fT(0, 0.585, 0.010)], 0.0058, gld, n=6, steps=18, bone=torso_w, up=(0, -1, 0))
band((0, 0, 0.955), (0.112, 0.106), 0.060, 0.014, sud, bone='chest', n=30); band((0, 0, 0.986), (0.111, 0.105), 0.010, 0.018, gld, bone='chest', n=30); stone_(Matrix.Translation((0, -0.130, 0.945)), 'chest', r=0.024, h=0.082)
# cropped jacket: open front, standing collar, violet lining
def jk(u, v, g=0.0):
    a = lerp(-PI / 2 + 0.62 - 0.10 * v, 1.5 * PI - 0.62 + 0.10 * v, u); z = lerp(0.965, 0.735, v); w = lerp(0.142, 0.196, smooth(v * 1.8)); d = lerp(0.124, 0.164, smooth(v * 1.8)); return Vector((math.cos(a) * (w + g), math.sin(a) * (d + g), z + 0.018 * math.sin(a) * v))
sheet(jk, 36, 9, jck, bone=lambda v, a, b: torso_w(v), su=1.0, sv=0.26, solid=0.015, flip=True); sheet(lambda u, v: jk(u, v, -0.006), 36, 9, lin, bone=lambda v, a, b: torso_w(v), su=1.0, sv=0.26, solid=0.004, flip=True)
tube([jk(0, 1 - i / 8) for i in range(9)] + [jk(i / 40, 0) for i in range(1, 40)] + [jk(1, i / 8) for i in range(9)] + [jk(1 - i / 40, 1) for i in range(1, 41)], 0.0072, gld, n=7, steps=170, bone=torso_w, cap=(0, 0), up=(0, 0, 1))
def cl(u, v): a = lerp(-PI / 2 + 0.60, 1.5 * PI - 0.60, u); b = max(0, math.sin(a)); r = lerp(0.140, 0.208 + 0.030 * b, v); return Vector((math.cos(a) * r, math.sin(a) * r * 0.92 + 0.006, 0.950 + v * (0.105 + 0.045 * b)))
sheet(cl, 34, 6, jck, bone='chest', su=0.9, sv=0.14, solid=0.012, flip=True); sheet(lambda u, v: cl(u, v) - Vector((math.cos(lerp(-PI / 2 + 0.6, 1.5 * PI - 0.6, u)), math.sin(lerp(-PI / 2 + 0.6, 1.5 * PI - 0.6, u)), 0)) * 0.010, 34, 6, lin, bone='chest', su=0.9, sv=0.14, solid=0.004, flip=True)
tube([cl(i / 30, 1) for i in range(31)], 0.0072, gld, n=7, steps=50, bone='chest')
band((0, 0, 0.605), (0.166, 0.138), 0.034, 0.013, tc, bone='hips', n=34, pw=2.2, team=1); band((0, 0, 0.605), (0.167, 0.139), 0.008, 0.016, gld, bone='hips', n=34, pw=2.2)
stone_(Matrix.Translation((0, -0.166, 0.600)), 'hips', r=0.026, h=0.080); tube([Vector((math.cos(TAU * i / 6) * 0.033, -0.158, 0.602 + math.sin(TAU * i / 6) * 0.033)) for i in range(7)], 0.0060, gld, n=6, steps=22, bone='hips', cap=(0, 0), up=(0, -1, 0))
# a short split overskirt of layered violet petals behind
ch = [('skL', math.radians(48), 2), ('skR', math.radians(132), 2)]; A = (0.605, 0.270, (0.172, 0.142), (0.300, 0.300))
skirt(jck, A[0], A[1], A[2], A[3], arc=(math.radians(-18), math.radians(198)), chains=ch, nu=40, nv=9, wav=0.028, waves=8, seed=3, solid=0.010)
skirt(lin, A[0], A[1] + 0.012, (0.166, 0.136), (0.292, 0.292), arc=(math.radians(-16), math.radians(196)), chains=ch, nu=40, nv=9, wav=0.028, waves=8, seed=3, solid=0.006)
skirt(gld, A[1] + 0.022, A[1] + 0.004, (0.293, 0.293), (0.302, 0.302), arc=(math.radians(-18), math.radians(198)), chains=ch, nu=40, nv=1, wav=0.028, waves=8, seed=3, solid=0.012)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
# the six stones in a crescent behind her, each on its own spring
OB, OT = [], {}
for i in range(6):
    a = math.radians(lerp(-14, 194, i / 5)); R_ = 0.690; c = Vector((math.cos(a) * R_, 0.400, 1.120 + math.sin(a) * R_ * 0.98)); h = 0.430 if i in (2, 3) else 0.380 if i in (1, 4) else 0.320
    b_, t_ = path_bones('gem%d' % i, [(math.cos(a) * 0.12, 0.16, 0.86 + 0.1 * math.sin(a)), tuple(c)], 1, 'chest'); OB += b_; OT.update(t_)
    M = Matrix.Translation(c) @ Matrix.Rotation(PI / 2 - a, 4, 'Y'); bn = 'sp_gem%d_0' % i
    stone_(M, bn, r=0.066 * h / 0.27, h=h, top=0.42, bot_=0.52)
    k = h / 0.27; lathe([(0.072 * k, -0.020 * k), (0.080 * k, -0.012 * k), (0.080 * k, 0.006 * k), (0.070 * k, 0.014 * k)], gld, n=6, bone=bn, M=M)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, sut, r=(0.058, 0.050, 0.044))
    sleeve(s, jck, [(0.0, 0.080), (0.05, 0.084), (0.11, 0.076), (0.165, 0.070), (0.190, 0.078)], n=22)
    band((0, 0, -0.186), (0.078, 0.078), 0.012, 0.008, gld, bone='arm' + L, M=armM(s), flip=s < 0, n=24)
    loft([dict(p=(0, 0, -0.205), r=0.050), dict(p=(0, 0, -0.207), r=0.066), dict(p=(0, 0, -0.262), r=0.056), dict(p=(0, 0, -0.325), r=0.055), dict(p=(0, 0, -0.328), r=0.044)], glv, n=20, bone='fore' + L, M=armM(s), flip=s < 0)
    band((0, 0, -0.210), (0.066, 0.066), 0.010, 0.006, gld, bone='fore' + L, M=armM(s), flip=s < 0, n=22)
    fist(s, glv, size=0.94)
    stone_(armM(s) @ Matrix.Translation((0, 0.060, -0.262)), 'fore' + L, r=0.020, h=0.070)
    leg(s, sut, r=(0.092, 0.074, 0.062))
    x = HIP.x * s
    loft([dict(p=(x, 0.0, 0.392), r=0.080), dict(p=(x, 0.0, 0.396), r=0.100), dict(p=(x, 0.0, 0.330), r=0.094), dict(p=(x, 0.0, 0.250), r=0.080), dict(p=(x, 0.004, 0.190), r=0.078), dict(p=(x, 0.0, 0.120), r=0.070), dict(p=(x, 0.0, 0.115), r=0.060)], bot, n=24, bone=leg_w(L))
    tube([(x + math.cos(TAU * i / 30) * 0.101, math.sin(TAU * i / 30) * 0.101, 0.393 + 0.026 * max(0, -math.sin(TAU * i / 30)) ** 3) for i in range(31)], 0.0085, gld, n=7, steps=48, bone=leg_w(L), cap=(0, 0), up=(0, 0, 1))
    tube([(x, -0.100, 0.405), (x, -0.096, 0.300), (x, -0.082, 0.200), (x, -0.078, 0.130)], 0.0050, sem, n=6, steps=16, bone=leg_w(L), up=(1, 0, 0))
    boot(s, bot, sol, h=0.128, w=0.066, lg=0.138, toe=1.05)
    stone_(Matrix.Translation((x, -0.108, 0.352)), leg_w(L), r=0.022, h=0.075)
done('vi', HBn + cb + OB, {**HTp, **tp, **OT})
