from wear import *
# Seedea, the Tidekeeper: hair to the floor with pearls braided through it, a gown that ends in foam, a harpoon grown from coral and a conch on a gold chain.
reset()
skn = skin('skin', '#f6d6b8', '#e29a84')
har = hair('hair', '#0c2832', '#35707f', strands=230, sheen=0.55, rgh=0.30)
tun = cloth('tunic', '#2f828e', '#154750', weave=420, wear=0.2, folds=1.2, rgh=0.42); skt = cloth('skirt', '#58b3ba', '#227480', weave=460, wear=0.15, folds=1.4, rgh=0.40); pnl = cloth('panel', '#256a78', '#0f3a45', weave=420, wear=0.2, folds=1.3, rgh=0.44)
def _foam(g, P, W):
    v = g.vor(W, 60, 'DISTANCE_TO_EDGE'); w = g.vor(W, 26, 'DISTANCE_TO_EDGE'); h = g.plus(g.rng(v, 0.0, 0.25), g.mul(g.rng(w, 0.0, 0.3), 1.2)); n = g.noise(W, 12, 3)
    return dict(col=g.mix(g.rng(h, 0.2, 1.6), '#a9d6da', '#f8fffd'), rgh=0.55, h=h, hs=0.0055)
fom = surface('foam', _foam, ao=0.6)
def _silk(g, P, W):
    s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 5, 4, 0.55, 1.0); w = g.m2('SINE', g.plus(g.mul(s[1], 46), g.mul(n, 7)))
    return dict(col=g.mix(g.rng(w, -1, 1), '#7cc9cf', g.mix(g.rng(n, 0.35, 0.65), '#b8e8e4', '#e6d8ee')), rgh=0.24, h=g.mul(w, 0.25), hs=0.003)
slk = surface('silk', _silk, ao=0.5)
def _nacre(g, P, W):
    n = g.noise(W, 6, 5, 0.6, 1.4); m = g.noise(W, 14, 4, 0.5, 0.8)
    c = g.mix(g.rng(n, 0.32, 0.55), '#cfe6e8', '#fbf4ee'); c = g.mix(g.rng(m, 0.5, 0.7), c, '#f0cfdc')
    return dict(col=c, rgh=0.16, h=g.mul(m, 0.15), hs=0.001)
nac = surface('nacre', _nacre, ao=0.7, wear=0.4, wearcol='#ffffff'); prl = surface('pearl', _nacre, ao=0.3)
def _coral(g, P, W):
    v = g.vor(W, 70, 'DISTANCE_TO_EDGE'); n = g.noise(W, 10, 5); p = g.rng(v, 0.02, 0.10, 1, 0)
    c = g.mix(g.rng(n, 0.3, 0.7), '#f07a62', '#b83e3a'); c = g.mix(g.mul(p, 0.5), c, '#6a1c22')
    return dict(col=c, rgh=0.46, h=g.plus(g.mul(p, -1.0), g.mul(n, 0.8)), hs=0.004)
cor = surface('coral', _coral, ao=0.9, wear=0.7, wearcol='#ffc8b0')
def _conch(g, P, W):
    s = g.n('SeparateXYZ', _0=P).outputs; n = g.noise(W, 16, 5); b = g.m2('SINE', g.plus(g.mul(s[1], 90), g.mul(n, 5)))
    return dict(col=g.mix(g.rng(b, -0.4, 0.9), '#f6e4d2', '#c98a68'), rgh=0.3, h=g.mul(n, 0.4), hs=0.002)
con = surface('conch', _conch, ao=0.8, wear=0.5, wearcol='#fffaf2'); pnk = plain('conchin', '#f4a898', rgh=0.2)
gld = gold(); tc = cloth('tc', '#d6d6d6', '#808080', weave=420, wear=0.2, rgh=0.40); san = leather('san', '#c9a06a', rgh=0.4, wearcol='#fff0cc'); ink = plain('ink', '#0a1418', rgh=0.4); lipm = plain('lipm', '#cc6a68', rgh=0.3)
glw = plain('tide', '#8ef4ff', rgh=0.1, emi=0.8, ao=0, bump=0, top=0); stl = metal('steel', '#cfe0e2', rgh=0.18, wearcol='#ffffff', grime=0.5)
def sf(x, z, d): return Vector((x, -HEAD_R[1] * math.sqrt(max(0.03, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z))
head(skn); neck(skn); eyes(z=1.292, x=0.138, size=(0.045, 0.072))
for s in (1, -1):
    for i in range(3): a = 0.45 + 0.40 * i; p0 = sf((0.138 + 0.040 * math.cos(a)) * s, 1.292 + 0.066 * math.sin(a), 0.010); p1 = sf((0.138 + 0.076 * math.cos(a - 0.10)) * s, 1.292 + 0.098 * math.sin(a), 0.020); tube([p0, p0.lerp(p1, 0.5) + Vector((0, -0.003, -0.002)), p1], lambda t: 0.0076 * (1 - 0.85 * t), ink, n=6, steps=7, bone='head')
    for k, (x, z) in enumerate(((0.232, 1.232), (0.262, 1.250), (0.246, 1.212))): ball(sf(x * s, z, 0.001), (0.0085, 0.004, 0.0085), prl, n=9, m=6, bone='head')  # three pearl freckles
tube([sf(-0.036, 1.158, 0.003), sf(-0.010, 1.150, 0.005), sf(0.014, 1.150, 0.005), sf(0.040, 1.160, 0.003)], lambda t: 0.0085 * (0.35 + 0.75 * math.sin(clamp(t, 0.02, 0.98) * PI)), lipm, n=7, steps=12, bone='head', up=(0, -1, 0))
# hair: parted on her left, swept back in two waves, a floor-length fall with a braid of pearls
wav = lambda d, u, v: 1 + 0.014 * math.sin(u * TAU * 14 + v * 5) + 0.050 * math.exp(-((d.y - 0.6) / 0.45) ** 2 - ((d.z - 0.6) / 0.4) ** 2)
cap(har, grow=1.075, edge=lambda a: 0.80 if math.sin(a) > -0.22 else lerp(0.80, 0.27, smooth((-math.sin(a) - 0.22) / 0.40)), nu=60, nv=20, th=0.030, fn=wav)
rn = random.Random(4)
for i in range(13):  # the sweep across the brow
    t = i / 12; x1 = lerp(-0.365, 0.360, t); px = 0.120; x0 = px + (x1 - px) * 0.14; sd = -1 if x1 < px else 1
    z1 = 1.490 - 0.62 * max(0, abs(x1 - px) - 0.12) ** 1.15 + 0.008 * (i % 2)
    lock([sf(x0, 1.728, 0.012), sf(lerp(x0, x1, 0.62), 1.660 - 0.02 * abs(x1), 0.044), sf(lerp(x0, x1, 0.96), lerp(1.645, z1, 0.50), 0.044), sf(clamp(x1 + 0.034 * sd, -0.385, 0.385), z1, 0.018)], 0.100, 0.036, har, up=(0, -1, 0.3), steps=16, n=9, shape=lambda t: (0.62 + 0.42 * math.sin(clamp(t * 1.1) * PI * 0.6)) * (1 - 0.90 * smooth((t - 0.62) / 0.38)))
for s in (1, -1):
    for (dy, l, w) in ((-0.175, 0.300, 0.090), (-0.065, 0.420, 0.100)):
        lock([(0.362 * s, dy, 1.530), (0.438 * s, dy - 0.02, 1.370), (0.415 * s, dy - 0.045, 1.210), (0.440 * s, dy - 0.03, 1.360 - l), (0.400 * s, dy - 0.05, 1.290 - l)], w, 0.046, har, up=(s, -0.5, 0), steps=20, n=10, tip=0.05)
MB, MT = [], {}
for k, x in enumerate((-0.250, -0.125, 0.0, 0.125, 0.250)):  # five falls, each on springs
    nm = 'mn%d' % k; o = 0.035 * (1 - abs(k - 2) / 2); pp = [(x * 1.05, 0.300 + o, 1.500), (x * 1.55, 0.450 + o, 1.220), (x * 1.35, 0.430 + o, 0.880), (x * 1.75, 0.480 + o, 0.520), (x * 1.55, 0.500 + o, 0.215 + 0.05 * abs(k - 2))]
    b_, t_ = path_bones(nm, pp, 4, 'head'); MB += b_; MT.update(t_); cw = chain_w(nm, 4, 'head', hold=0.16)
    for q, (ox, oy, w) in enumerate(((0, 0, 0.170), (0.050, 0.026, 0.110), (-0.050, 0.030, 0.110))):
        lock([Vector(p) + Vector((ox + 0.030 * math.sin(i * 1.9 + q * 2 + k), oy, -0.03 * q * (i > 3))) for i, p in enumerate(pp)], w, 0.078, har, bone=cw, up=(0, 1, 0.1), steps=30, n=10, shape=lambda t: (0.55 + 0.52 * math.sin(clamp(t * 1.6) * PI / 2) + 0.10 * math.sin(t * 16)) * (1 - 0.95 * smooth((t - 0.62) / 0.38)))
cw = chain_w('mn2', 4, 'head', hold=0.16); BP = bez([Vector(p) for p in [(0, 0.352, 1.500), (0, 0.560, 1.220), (0, 0.545, 0.880), (0, 0.590, 0.520), (0, 0.600, 0.300)]], 61)
for j in range(3): tube([BP[i] + Vector((0.050 * math.sin(i / 60 * TAU * 5 + j * TAU / 3), 0.022 * math.sin(2 * (i / 60 * TAU * 5 + j * TAU / 3)) + 0.012, 0)) * (1 - 0.35 * i / 60) for i in range(0, 61, 2)] if False else [BP[i] + Vector((0.050 * math.sin(i / 60 * TAU * 5 + j * TAU / 3) * (1 - 0.35 * i / 60), 0.022 * math.sin(2 * (i / 60 * TAU * 5 + j * TAU / 3)) + 0.012, 0)) for i in range(0, 61, 2)], lambda t: 0.034 * (1 - 0.45 * t), har, n=8, steps=70, bone=cw, up=(0, 1, 0))
for i in range(9): p = BP[6 + i * 6]; ball(p + Vector((0.030 * math.sin(i * 2.2), 0.062, 0)), 0.0195 - 0.0008 * i, prl, n=12, m=8, bone=lambda v, j=0, i=i: cw(v, (6 + i * 6) / 60))
band((0, 0, 0), (0.044, 0.044), 0.050, 0.010, gld, bone=lambda v, j=0: cw(v, 0.97), n=18, M=Matrix.Translation(BP[57] + Vector((0, 0.012, 0)))); lathe([(0.0, -0.085), (0.010, -0.080), (0.030, -0.030), (0.036, 0.0), (0.0, 0.002)], nac, n=14, bone=lambda v, j=0: cw(v, 1.0), M=Matrix.Translation(BP[60] + Vector((0, 0.012, -0.010))))
for s in (1, -1):  # a bow in her side's colour where the braid begins
    B_ = BP[4] + Vector((0, 0.070, 0.0)); tube([B_, B_ + Vector((0.070 * s, 0.026, 0.045)), B_ + Vector((0.125 * s, 0.018, 0.010)), B_ + Vector((0.070 * s, 0.022, -0.026)), B_], (0.030, 0.0075), tc, n=8, steps=26, bone='head', up=(0, 1, 0), team=1, pw=3)
    strip([B_, B_ + Vector((0.040 * s, 0.040, -0.090)), B_ + Vector((0.075 * s, 0.050, -0.215))], 0.050, 0.009, tc, 'head', n=10, up=(0, 1, 0), team=1, end=lambda t: 0.6 + 0.6 * t)
ball(BP[4] + Vector((0, 0.082, 0.0)), 0.026, prl, n=14, m=9, bone='head')
# scallop tiara
def shell_(M, bone, w=0.15, h=0.14, mat=nac, ribs=9):
    def f(u, v): a = lerp(-1.05, 1.05, u); r = v * (1 + 0.055 * math.cos((u * ribs) * TAU) * v); return M @ Vector((math.sin(a) * r * w * 0.62, -0.030 * math.sin(v * PI * 0.62) - 0.010 * v * math.cos(u * ribs * TAU), math.cos(a) ** 0.8 * r * h if abs(a) < PI / 2 else 0))
    sheet(f, ribs * 6, 8, mat, bone=bone, su=w, sv=h, solid=0.010, flip=True)
    for i in range(1, ribs): u = i / ribs + 0.5 / ribs if False else i / ribs; tube([f(u, v) + M.to_3x3() @ Vector((0, -0.003, 0)) for v in (0.12, 0.5, 0.98)], lambda t: 0.0036, gld, n=5, steps=8, bone=bone)
    tube([f(i / 54, 1.0) for i in range(55)], 0.0062, gld, n=6, steps=90, bone=bone); ball(M @ Vector((0, -0.026, 0.004)), w * 0.10, prl, n=14, m=9, bone=bone)
def ring_(a, z, k=1.0): r = math.sqrt(1 - z * z); return HEAD_C + Vector((math.cos(a) * HEAD_R[0] * (1.205 + 0.02 * max(0, -math.sin(a))) * r * k, math.sin(a) * HEAD_R[1] * (1.19 + 0.035 * max(0, -math.sin(a))) * r * k, HEAD_R[2] * 1.15 * z))
TR = [ring_(-PI / 2 + lerp(-1.55, 1.55, i / 50), 0.60 + 0.06 * (1 - math.cos(lerp(-1.55, 1.55, i / 50)))) for i in range(51)]
tube(TR, (0.0135, 0.010), gld, n=9, steps=90, bone='head', up=(0, 0, 1))
for i, (k, w) in enumerate(((25, 0.250), (15, 0.175), (35, 0.175), (7, 0.125), (43, 0.125))):
    p = TR[k]; o = Vector((p.x, p.y, 0)).normalized(); shell_(Matrix.Translation(p + o * 0.004) @ Matrix.Rotation(math.atan2(o.x, -o.y) * 1.0, 4, 'Z') @ Matrix.Rotation(-0.16, 4, 'X'), 'head', w=w, h=w * 0.92)
for k in (20, 30, 11, 39, 3, 47): ball(TR[k] + Vector((0, -0.006, 0.014)), 0.0165, prl, n=12, m=8, bone='head')
for s in (1, -1): p = Vector((0.400 * s, -0.075, 1.225)); tube([p, p + Vector((0.010 * s, 0, -0.045))], 0.0045, gld, n=6, steps=4, bone='head'); ball(p + Vector((0.010 * s, 0, -0.068)), 0.024, prl, n=14, m=10, bone='head')
# gown
torso(tun, w=0.158, d=0.126, waist=0.76)
def fT(x, z, g=0.0, w=0.170, d=0.134): return Vector((x, -math.sqrt(max(0.02, 1 - (x / w) ** 2)) * d - g, z))
def neckl(u, v): a = lerp(0.12, PI - 0.12, u) + PI; z = lerp(0.935 - 0.030 * math.sin(u * PI), 0.905 - 0.050 * math.sin(u * PI), v); return Vector((math.cos(a) * 0.168, math.sin(a) * 0.140 - 0.010, z))
sheet(neckl, 24, 3, fom, bone='chest', su=0.5, sv=0.05, solid=0.014, flip=True)
for s in (1, -1): tube([fT(0.095 * s, 0.880, 0.008), fT(0.050 * s, 0.780, 0.006), fT(0.030 * s, 0.700, 0.006), fT(0.050 * s, 0.620, 0.010)], 0.0065, gld, n=6, steps=24, bone=torso_w, up=(0, -1, 0))
for i in range(4): ball(fT(0, 0.840 - i * 0.050, 0.008), 0.0115, prl, n=10, m=7, bone=torso_w)
# conch on a chain
links([(0.112, -0.090, 0.965), (0.060, -0.160, 0.890), (0.0, -0.186, 0.835), (-0.060, -0.160, 0.890), (-0.112, -0.090, 0.965)], 0.0125, 0.0036, gld, 'chest')
QM = Matrix.Translation((0.0, -0.205, 0.785)) @ Matrix.Rotation(0.5, 4, 'Y'); 
lathe([(0.0, 0.066), (0.010, 0.058), (0.015, 0.046), (0.026, 0.040), (0.024, 0.028), (0.042, 0.020), (0.044, 0.002), (0.030, -0.030), (0.012, -0.062), (0.0, -0.070)], con, n=20, bone='chest', M=QM, fn=lambda a, t: 1 + 0.10 * math.cos(a * 5) * math.sin(t * PI)); ball((0.016, -0.026, -0.012), (0.016, 0.012, 0.034), pnk, n=12, m=9, bone='chest', M=QM)
# belt and sash
band((0, 0, 0.610), (0.166, 0.138), 0.046, 0.013, gld, bone='hips', n=36, pw=2.2); shell_(Matrix.Translation((0, -0.164, 0.578)) @ Matrix.Rotation(-0.05, 4, 'X'), 'hips', w=0.120, h=0.095)
band((0, 0, 0.572), (0.190, 0.164), 0.046, 0.016, tc, bone='hips', n=36, pw=2.2, team=1)
sb, stp = path_bones('sash', [(0.168, -0.118, 0.575), (0.255, -0.195, 0.440), (0.290, -0.235, 0.250)], 2, 'hips')
for dx in (0.0, 0.040): strip([(0.168 + dx * 0.4, -0.118 + dx * 0.4, 0.575), (0.255 + dx, -0.195 + dx, 0.440), (0.290 + dx * 1.3, -0.235 + dx, 0.265 - dx)], 0.078, 0.010, tc, chain_w('sash', 2, 'hips'), n=14, up=(0.8, -0.6, 0), team=1, end=lambda t: 0.6 + 0.6 * t)
ball((0.172, -0.122, 0.576), (0.044, 0.034, 0.038), tc, n=14, m=9, bone='hips', team=1)
# high-low skirts: short in front, to the heels behind, foam at every hem
ch = [('skF', math.radians(-90), 2), ('skL', math.radians(20), 3), ('skB', math.radians(90), 3), ('skR', math.radians(160), 3)]
hl = lambda a: lerp(0.330, 0.085, smooth((math.sin(a) + 0.75) / 1.35))
A = (0.600, 0.120, (0.170, 0.142), (0.330, 0.330))
def gown(mat, dz, k, seed, th, waves=11, hem=True):
    def f(u, v):
        a = TAU * u - PI / 2; z1 = hl(a) + dz; z = lerp(0.600, z1, v); r = lerp(0.168, 0.355 * k, v ** 0.85); w = 1 + 0.055 * v * math.sin(a * waves + seed); return Vector((math.cos(a) * r * w, math.sin(a) * (r - 0.020 * (1 - v)) * w, z))
    def bw(vv, u, v):
        a = TAU * u - PI / 2; best = []
        for nm, ca, sg in ch: d = abs((a - ca + PI) % TAU - PI); best.append((max(0, 1 - d / 1.6) ** 1.5, nm, sg))
        tot = sum(b[0] for b in best) or 1; out = {}
        for wt, nm, sg in best:
            for b, x in chain_w(nm, sg, 'hips', hold=0.12)(vv, v): out[b] = out.get(b, 0) + x * wt / tot
        return sorted(out.items(), key=lambda q: -q[1])[:4]
    ob = sheet(f, 88, 12, mat, bone=bw, su=1.8, sv=0.5, solid=th, flip=True, weld=1e-5)
    if hem:
        def hw(vv, t): return bw(vv, t % 1.0, 1.0)
        tube([f(i / 88, 1.0) for i in range(89)], (0.022, 0.017), fom, n=8, steps=176, bone=hw, cap=(0, 0), up=(0, 0, 1), fn=lambda a, t: 1 + 0.28 * math.sin(t * TAU * 44) * math.cos(a) + 0.12 * math.sin(t * TAU * 71 + a * 2))
    return f, bw
gown(pnl, 0.0, 1.0, 0.0, 0.010); fS, bS = gown(skt, 0.090, 0.93, 1.3, 0.008) if False else gown(skt, 0.085, 1.04, 1.3, 0.009)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
# sea-silk cape from the pearl pauldrons
cc = [('cpL', math.radians(50), 3), ('cpR', math.radians(130), 3)]; C = (0.945, 0.330, (0.222, 0.176), (0.350, 0.335))
skirt(slk, C[0], C[1], C[2], C[3], arc=(math.radians(8), math.radians(172)), chains=cc, nu=34, nv=11, wav=0.045, waves=8, seed=5, hip='chest', solid=0.007, curve=0.8)
cb += chain_bones(cc, *C, hip='chest'); tp.update(tips(cc, C[1], C[3]))
tube([(math.cos(math.radians(lerp(5, 175, i / 20))) * 0.226, math.sin(math.radians(lerp(5, 175, i / 20))) * 0.182, 0.948) for i in range(21)], (0.018, 0.015), fom, n=8, steps=40, bone='chest', up=(0, 0, 1))
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.057, 0.049, 0.043))
    shell_(armM(s) @ Matrix.Translation((0.060 * 1, 0, -0.085)) @ Matrix.Rotation(PI / 2, 4, 'Z') @ Matrix.Rotation(0.42, 4, 'X'), 'arm' + L, w=0.215, h=0.180) if False else None
    pauldron(s, nac, n=3, r=0.094, trim=gld, studs=prl) if 'studs' in pauldron.__code__.co_varnames else pauldron(s, nac, n=3, r=0.094, trim=gld)
    loft([dict(p=(0, 0, -0.200), r=0.046), dict(p=(0, 0, -0.203), r=0.066), dict(p=(0, 0, -0.300), r=0.056), dict(p=(0, 0, -0.303), r=0.044)], tun, n=20, bone='fore' + L, M=armM(s), flip=s < 0)
    for z, r_ in ((-0.206, 0.067), (-0.300, 0.058)): band((0, 0, z), (r_, r_), 0.013, 0.007, gld, bone='fore' + L, M=armM(s), flip=s < 0, n=22)
    for i in range(4): ball(armM(s) @ Vector((0.0, 0.066 - 0.0025 * i, -0.222 - i * 0.021)), 0.0095, prl, n=9, m=6, bone='fore' + L)
    fist(s, skn, size=0.92)
    leg(s, pnl, r=(0.088, 0.070, 0.058)); x = HIP.x * s
    boot(s, san, san, h=0.095, w=0.064, lg=0.136, toe=1.0)
    for k in range(3): z = 0.150 + k * 0.050; tube([(x + math.cos(TAU * i / 20) * (0.072 + k * 0.004), math.sin(TAU * i / 20) * (0.072 + k * 0.004), z + 0.018 * math.sin(TAU * i / 20)) for i in range(21)], 0.0080, gld, n=6, steps=30, bone=leg_w(L), cap=(0, 0), up=(0, 0, 1))
    ball((x, -0.074, 0.135), 0.017, prl, n=12, m=8, bone='shin' + L)
# the Tidecaller: driftwood grown over with coral, a barbed nacre head, a drop of the sea held in the crook
W = weap(-1, k=1.0); dw = wood('drift', '#e2d4b6', '#8c7a5c', rgh=0.6, wearcol='#fff8e4') if False else wood('drift', '#d8c8a6', '#8c7a5c', rgh=0.6)
tube([(0, 0, -0.640), (0.006, 0.004, -0.30), (-0.004, 0, 0.05), (0.004, 0.003, 0.42), (0, 0, 0.700)], lambda t: 0.0180 + 0.0035 * math.sin(t * 30), dw, n=10, steps=46, bone='weapR', M=W)
for i in range(5): tube([(math.cos(q) * 0.024, math.sin(q) * 0.024, -0.075 + 0.150 * (q / (TAU * 5))) for q in [TAU * k / 14 for k in range(71)]], 0.0055, tc, n=5, steps=120, bone='weapR', M=W, team=1) if i == 0 else None
for (z0, a, l) in ((0.48, 0.3, 0.17), (0.55, 2.6, 0.19), (0.62, 4.5, 0.15), (0.40, 3.9, 0.11), (-0.50, 1.0, 0.10), (-0.56, 3.6, 0.12)):  # coral that has climbed the shaft
    c, s_ = math.cos(a), math.sin(a); p = [Vector((c * 0.010, s_ * 0.010, z0)), Vector((c * 0.055, s_ * 0.055, z0 + l * 0.35)), Vector((c * 0.060, s_ * 0.060, z0 + l))]
    tube(p, lambda t: 0.0165 * (1 - 0.55 * t), cor, n=8, steps=12, bone='weapR', M=W, fn=lambda a, t: 1 + 0.10 * math.sin(a * 3 + t * 17)); m = p[1].lerp(p[2], 0.35)
    for q in (0.7, -0.9): tube([m, m + Vector((math.cos(a + q) * 0.040, math.sin(a + q) * 0.040, 0.030)), m + Vector((math.cos(a + q) * 0.050, math.sin(a + q) * 0.050, 0.075))], lambda t: 0.0115 * (1 - 0.5 * t), cor, n=7, steps=8, bone='weapR', M=W)
H = W @ Matrix.Translation((0, 0, 0.700))
plate([(0, 0.330), (0.034, 0.220), (0.060, 0.120), (0.105, 0.030), (0.058, 0.055), (0.036, 0.0), (-0.036, 0.0), (-0.058, 0.055), (-0.105, 0.030), (-0.060, 0.120), (-0.034, 0.220)], 0.030, nac, 'weapR', M=H @ Matrix.Rotation(PI / 2, 4, 'Z'), bevel=0.010, seg=2)
tube([(0, 0, 0.02), (0, 0, 0.18), (0, 0, 0.31)], lambda t: 0.021 * (1 - 0.7 * t), gld, n=6, steps=8, bone='weapR', M=H)
lathe([(0.0, -0.050), (0.026, -0.046), (0.034, -0.020), (0.030, 0.004), (0.040, 0.018), (0.0, 0.026)], gld, n=20, bone='weapR', M=H); ball((0, 0, -0.095), 0.030, glw, n=16, m=11, bone='weapR', M=H @ Matrix.Translation((0.045, 0.0, 0.0)))
lathe([(0.0, -0.700), (0.012, -0.690), (0.026, -0.655), (0.022, -0.630), (0.0, -0.625)], gld, n=14, bone='weapR', M=W)
done('seedea', [weap_bone(-1)] + MB + sb + cb, {**MT, **stp, **tp})
