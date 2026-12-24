from wear import *
# Aquilles, the Unbroken: a walking bronze. No face in the helm, a black crest, a crimson cloak, ash spear and a shield that has turned better men.
reset()
skn = skin('skin', '#d99a6c', '#a85a3c')
brz = metal('brz', '#c08038', rgh=0.24, wearcol='#ffdca0', grime=0.7, dent=0.7, engrave=0.0); brd = metal('brd', '#8a5622', rgh=0.34, wearcol='#e8b070', grime=0.9)
gld = gold(); stl = metal('steel', '#c9ced6', rgh=0.2, grime=0.5)
vod = plain('void', '#050406', rgh=0.9, ao=0, bump=0, top=0)
crs = fur('crest', '#050506', '#3a3a48', scale=1.0); har = hair('hair', '#8a5a1c', '#f0c868', strands=280, sheen=0.5)
crm = cloth('crm', '#97202a', '#3e070c', weave=260, wear=0.4, folds=1.4); crd = cloth('crd', '#6e141c', '#2c0508', weave=260, folds=1.0)
lea = leather('lea', '#5a3420', wearcol='#c08a58'); blk = leather('blk', '#1f1a18', rgh=0.45, wearcol='#6a5c52')
tc = metal('tc', '#c9c9c9', rgh=0.3, grime=0.6, wearcol='#ffffff', dent=0.5); ash = wood('ash', '#b08a58', '#6a4a28', rgh=0.42); wrp = cloth('wrp', '#2a2424', '#100c0c', weave=200, wear=0.5)
# the helm: a closed bronze shell, almond eyes, a long nose guard, a slit to the chin; nothing inside
ball(HEAD_C, (0.380, 0.360, 0.375), vod, n=26, m=18, bone='head')
def shell(d, v=0.5, extra=0.0):  # the bronze skin along a direction: cheeks drawn forward, a flared nape, a keel over the crown
    back, front = max(0, d.y), max(0, -d.y)
    k = 1.085 + 0.17 * smooth((v - 0.80) / 0.20) * back + 0.055 * smooth((v - 0.70) / 0.30) * front + 0.02 * smooth((v - 0.62) / 0.3) + 0.030 * math.exp(-(d.x / 0.075) ** 2) * smooth(d.z * 2 + 0.4) + extra
    return HEAD_C + Vector((d.x * HEAD_R[0] * k, d.y * HEAD_R[1] * k * (1.04 if d.y < 0 else 1.0), d.z * HEAD_R[2] * k))
def hl(u, v):  # u round from the front over the back, v crown to rim; the cheeks run lower than the sides
    a = lerp(-PI / 2, 1.5 * PI, u); f = max(0, -math.sin(a)); lo = 0.795 + 0.060 * math.exp(-((abs(math.cos(a)) - 0.42) / 0.26) ** 2) * (math.sin(a) < 0) - 0.035 * math.exp(-((math.sin(a) + 0.05) / 0.35) ** 2)
    th = v * lo * PI; d = Vector((math.sin(th) * math.cos(a), math.sin(th) * math.sin(a), math.cos(th)))
    return shell(d, v)
nu, nv = 84, 50
def cutf(x, z):  # below 0: open. two almond eyes and the slit between the cheeks
    x = abs(x)
    ex, ez = (x - 0.142) / 0.112, (z - 1.318 - (x - 0.142) * 0.16) / 0.066
    return min(math.sqrt(ex * ex + ez * ez) - 1, max((x - 0.036 - 0.046 * smooth((1.18 - z) / 0.16)) / 0.08, (z - 1.29) / 0.08))
V = [hl(i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)]; F, UV = [], []
qs = [(j * (nu + 1) + i, (j + 1) * (nu + 1) + i, (j + 1) * (nu + 1) + i + 1, j * (nu + 1) + i + 1) for j in range(nv) for i in range(nu)]
def gone(q): c = sum((V[a] for a in q), Vector()) / 4; return c.y < -0.05 and cutf(c.x, c.z) < 0
out = [gone(q) for q in qs]; kept, cut = set(), set()
for q, o in zip(qs, out): (cut if o else kept).update(q)
UV0 = {a: (a % (nu + 1) / nu * 2.5, a // (nu + 1) / nv * 1.0) for a in range(len(V))}
for a in kept & cut:  # draw the ragged edge onto the true curve
    p = V[a]; x, z = p.x, p.z
    for _ in range(8):
        f = cutf(x, z); gx, gz = (cutf(x + 1e-4, z) - f) / 1e-4, (cutf(x, z + 1e-4) - f) / 1e-4; g2 = gx * gx + gz * gz
        if g2 < 1e-6 or abs(f) < 1e-4: break
        st = f / g2; m = math.hypot(st * gx, st * gz); lim = min(1, 0.02 / max(m, 1e-9)); x -= st * gx * lim; z -= st * gz * lim
    d = Vector((x, p.y, z)) - HEAD_C; V[a] = Vector((x, p.y + (abs(p.x) - abs(x)) * -0.5 * p.x * 0 , z))
    dx, dz = x / (HEAD_R[0] * 1.095), (z - HEAD_C.z) / (HEAD_R[2] * 1.095); ox, oz = p.x / (HEAD_R[0] * 1.095), (p.z - HEAD_C.z) / (HEAD_R[2] * 1.095)
    V[a].y = p.y * math.sqrt(max(0.02, 1 - dx * dx - dz * dz)) / math.sqrt(max(0.02, 1 - ox * ox - oz * oz))
for q, o in zip(qs, out):
    if not o: F.append(q); UV += [UV0[a] for a in q]
part(V, F, brz, 'head', par=UV, solid=0.024, offset=1, weld=1e-5, name='helm')
eyes(glow='#ffb040', size=(0.036, 0.046), x=0.134, z=1.312, y=-0.342)  # two embers where a face should be
def onh(x, z, g=0.0):
    dx, dz = x / (HEAD_R[0] * 1.095), (z - HEAD_C.z) / (HEAD_R[2] * 1.095)
    return Vector((x, -HEAD_R[1] * 1.095 * 1.04 * math.sqrt(max(0.02, 1 - dx * dx - dz * dz)) - 0.020 - g, z))
for s in (1, -1):  # raised rims round the eyes, brow ridge, cheek edges
    tube([onh((0.142 + 0.119 * math.cos(TAU * i / 26)) * s, 1.318 + 0.073 * math.sin(TAU * i / 26) + 0.0185 * math.cos(TAU * i / 26)) for i in range(27)], 0.0110, gld, n=8, steps=44, bone='head', cap=(0, 0), up=(0, -1, 0))
    tube([onh(0.012 * s, 1.395, 0.006), onh(0.120 * s, 1.440, 0.010), onh(0.235 * s, 1.440, 0.004), onh(0.330 * s, 1.385, 0.0)], lambda t: 0.024 * (1 - 0.60 * t), brz, n=8, steps=20, bone='head', up=(0, -1, 0))
    tube([onh(0.050 * s, 1.245), onh(0.054 * s, 1.17), onh(0.080 * s, 1.09), onh(0.098 * s, 1.055)], 0.0115, gld, n=8, steps=16, bone='head', up=(0, -1, 0))
plate([(-0.020, 0.115), (0.020, 0.115), (0.030, 0.02), (0.037, -0.110), (0.0, -0.165), (-0.037, -0.110), (-0.030, 0.02)], 0.024, brz, 'head', M=Matrix.Translation(onh(0, 1.315, 0.002)) @ Matrix.Rotation(0.02, 4, 'X'), bevel=0.007)
def onside(s, a, z):  # a: angle round from the front, on his s side
    dz = (z - HEAD_C.z) / (HEAD_R[2] * 1.095); r = math.sqrt(max(0.02, 1 - dz * dz))
    return HEAD_C + Vector((math.sin(a) * r * HEAD_R[0] * 1.095 * s, -math.cos(a) * r * HEAD_R[1] * 1.095 * (1.04 if math.cos(a) > 0 else 1), 0)) * 1.045 + Vector((0, 0, z - HEAD_C.z))
for s in (1, -1):  # a scroll on each temple and a wave along the cheek
    tube([onside(s, 1.42 + math.cos(q) * r / 0.42, 1.44 + math.sin(q) * r) for q, r in [(i / 34 * TAU * 2.1 + 2.6, 0.018 + 0.085 * i / 34) for i in range(35)]], lambda t: 0.0095 * (0.55 + 0.6 * t), gld, n=7, steps=80, bone='head', up=(s, 0, 0))
    tube([onside(s, 1.42 + math.cos(2.6 + TAU * 2.1) * 0.103 / 0.42, 1.44 + math.sin(2.6 + TAU * 2.1) * 0.103), onside(s, 1.55, 1.30), onside(s, 1.30, 1.185), onside(s, 0.92, 1.150), onside(s, 0.66, 1.195)], lambda t: 0.0150 * (1 - 0.7 * t), gld, n=7, steps=26, bone='head', up=(s, 0, 0))
    ball(tuple(onside(s, 1.42, 1.44)), 0.021, gld, n=12, m=8, bone='head')
rim = [hl(i / 60, 1.0) for i in range(61)]
tube(rim, 0.017, gld, n=8, steps=100, bone='head', cap=(1, 1), up=(0, 0, 1))
tube([hl(i / 60, 0.62) * 1.0 + (hl(i / 60, 0.62) - HEAD_C).normalized() * 0.022 for i in range(11, 50)], 0.0085, gld, n=7, steps=70, bone='head', up=(0, 0, 1))
# crest: a bronze holder over the crown and a brush of black horsehair with a long tail
def cr(t, r): a = lerp(-0.62, 2.35, t); return HEAD_C + Vector((0, math.sin(a) * (HEAD_R[1] * 1.10 + r), math.cos(a) * (HEAD_R[2] * 1.10 + r)))
tube([cr(i / 16, 0.012) for i in range(17)], (0.030, 0.026), brd, n=10, steps=34, bone='head', up=(1, 0, 0), pw=3)
cbn, ctp = path_bones('crest', [tuple(cr(0.86, 0.06)), tuple(cr(1.0, 0.09) + Vector((0, 0.05, -0.05))), (0, 0.56, 0.86), (0, 0.54, 0.62)], 2, 'head'); cw = chain_w('crest', 2, 'head', hold=0.2)
rn = random.Random(7)
for i in range(46):
    t = i / 45; L = 0.185 + 0.012 * math.sin(t * 40); b0, b1_ = cr(t * 0.94, 0.02), cr(t * 0.94, 0.02 + L)
    tg = (cr(min(1, t * 0.94 + 0.02), 0) - cr(t * 0.94, 0)).normalized()
    for s in (1, -1):
        lock([b0 + Vector((0.010 * s, 0, 0)), b0.lerp(b1_, 0.55) + Vector((0.042 * s, 0, 0)) + tg * 0.02, b1_ + Vector((0.020 * s + rn.uniform(-0.012, 0.012), 0, 0)) + tg * 0.065], 0.040, 0.044, crs, up=(s, 0, 0), steps=6, n=6, tip=0.25)
for i in range(9):
    x = (i - 4) * 0.012; tl = [cr(0.94, 0.04) + Vector((x, 0, 0)), cr(1.0, 0.08) + Vector((x * 1.6, 0.05, -0.05)), Vector((x * 2.2, 0.565 + rn.uniform(-0.02, 0.02), 0.86)), Vector((x * 1.6 + rn.uniform(-0.02, 0.02), 0.54, 0.60 + rn.uniform(-0.05, 0.05)))]
    lock(tl, 0.034, 0.034, crs, bone=cw, up=(1, 0, 0), steps=16, n=7, tip=0.05)
# gold hair from under the helm's nape
for i in range(11):
    a = math.radians(lerp(28, 152, i / 10)); x, y = math.cos(a), math.sin(a); l = rn.uniform(0.24, 0.32)
    lock([(x * 0.33, y * 0.32, 1.12), (x * 0.36, y * 0.35, 1.03), (x * 0.36 + rn.uniform(-0.02, 0.02), y * 0.36, 1.12 - l * 0.7), (x * 0.37, y * 0.385, 1.10 - l)], 0.050, 0.030, har, up=(x, y, 0), steps=10, n=8, tip=0.05)
neck(skn)
# muscle cuirass
T = torso(brz, w=0.205, d=0.160, waist=0.86, z1=0.955)
for s in (1, -1):
    ball((0.082 * s, -0.128, 0.825), (0.086, 0.052, 0.064), brz, n=18, m=12, bone='chest')
    for i in range(3): ball((0.044 * s, -0.146 + 0.006 * i, 0.735 - i * 0.052), (0.038, 0.022, 0.024), brz, n=12, m=8, bone=lambda v, i=0: torso_w(v))
    tube([(0.012 * s, -0.176, 0.782), (0.075 * s, -0.176, 0.760), (0.150 * s, -0.135, 0.785), (0.182 * s, -0.06, 0.84)], 0.0075, gld, n=6, steps=18, bone='chest', up=(0, -1, 0))
tube([(math.cos(TAU * i / 30) * 0.135, math.sin(TAU * i / 30) * 0.125, 0.945 - 0.030 * max(0, -math.sin(TAU * i / 30))) for i in range(31)], 0.013, gld, n=8, steps=50, bone='chest', cap=(0, 0), up=(0, 0, 1))
GM = Matrix.Translation((0, -0.178, 0.868))
lathe([(0.0, 0.034), (0.012, 0.030), (0.017, 0.018), (0.024, 0.021), (0.030, 0.015), (0.032, 0.0), (0.0, 0.0)], gld, n=18, bone='chest', M=GM @ Matrix.Rotation(PI / 2, 4, 'X'))
# leather straps, two rows, studded
for r_, (z0, z1, r, n, w) in enumerate(((0.575, 0.385, 0.205, 15, 0.072), (0.590, 0.455, 0.222, 14, 0.070))):
    for i in range(n):
        a = TAU * (i + 0.5 * r_) / n - PI / 2; c, sn = math.cos(a), math.sin(a)
        bn = 'legL' if c > 0.35 else 'legR' if c < -0.35 else 'hips'
        M = Matrix.Translation((c * r, sn * r * 0.86, z0)) @ Matrix.Rotation(a + PI / 2, 4, 'Z') @ Matrix.Rotation(-0.22 - 0.05 * r_, 4, 'X')
        h = z0 - z1
        bb = lambda v, i=0, bn=bn: [('hips', 1.0)] if bn == 'hips' else [('hips', 0.6), (bn, 0.4)]
        plate([(-w / 2, 0.0), (w / 2, 0.0), (w / 2, -h * 0.86), (0, -h), (-w / 2, -h * 0.86)], 0.013, lea if r_ else blk, bb, M=M, bevel=0.004)
        for q in (0.35, 0.72): ball((0, -0.010, -h * q), (0.011, 0.007, 0.011), gld, n=8, m=5, bone=bb, M=M)
band((0, 0, 0.590), (0.212, 0.182), 0.052, 0.017, blk, bone='hips', n=32, pw=2.2)
lathe([(0.0, 0.040), (0.014, 0.036), (0.022, 0.020), (0.031, 0.024), (0.041, 0.018), (0.046, 0.0), (0.0, 0.0)], gld, n=24, bone='hips', M=Matrix.Translation((0, -0.196, 0.590)) @ Matrix.Rotation(PI / 2, 4, 'X'))
# the cloak from both shoulders
ch = [('ckL', math.radians(38), 3), ('ckM', math.radians(90), 3), ('ckR', math.radians(142), 3)]
C = (0.955, 0.145, (0.225, 0.180), (0.400, 0.390))
skirt(crm, C[0], C[1], C[2], C[3], arc=(math.radians(-8), math.radians(188)), chains=ch, nu=38, nv=12, wav=0.045, waves=9, seed=4, hip='chest', solid=0.013, curve=0.78, ragged=0.05)
skirt(gld, C[1] + 0.075, C[1] + 0.058, (0.388, 0.378), (0.391, 0.381), arc=(math.radians(-8), math.radians(188)), chains=ch, nu=38, nv=1, wav=0.045, waves=9, seed=4, hip='chest', solid=0.017)
tube([(0.235, -0.050, 0.945), (0.12, -0.135, 0.985), (0.0, 0.03, 1.0), (-0.12, -0.135, 0.985), (-0.235, -0.050, 0.945)] if False else [(0.250, 0.02, 0.950), (0.175, -0.120, 0.965), (0.085, -0.168, 0.930)], (0.052, 0.026), crm, n=10, steps=16, bone='chest', up=(0, -0.4, 1))
tube([(-0.250, 0.02, 0.950), (-0.175, -0.120, 0.965), (-0.085, -0.168, 0.930), (0.04, -0.180, 0.915)], (0.052, 0.026), crm, n=10, steps=20, bone='chest', up=(0, -0.4, 1))
tube([(math.cos(math.radians(lerp(-10, 190, i / 20))) * 0.225, math.sin(math.radians(lerp(-10, 190, i / 20))) * 0.185, 0.958) for i in range(21)], (0.040, 0.034), crm, n=10, steps=40, bone='chest', up=(0, 0, 1), fn=lambda a, t: 1 + 0.10 * math.sin(a * 3 + t * 30))
lathe([(0.0, 0.046), (0.014, 0.042), (0.024, 0.026), (0.036, 0.030), (0.048, 0.022), (0.054, 0.0), (0.0, 0.0)], gld, n=24, bone='chest', M=Matrix.Translation((0.078, -0.196, 0.925)) @ Matrix.Rotation(PI / 2, 4, 'X') @ Matrix.Rotation(0.3, 4, 'Y'))
cb = chain_bones(ch, *C, hip='chest'); tp = tips(ch, C[1], C[3])
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.082, 0.074, 0.062), puff=lambda t: 1 + 0.10 * math.sin(clamp(t / 0.5) * PI) + 0.05 * math.sin(clamp((t - 0.5) / 0.45) * PI))
    for i in range(5):  # shoulder straps of leather
        a = math.radians(-70 + i * 35)
        plate([(-0.026, 0.0), (0.026, 0.0), (0.026, -0.085), (0, -0.105), (-0.026, -0.085)], 0.011, lea, lambda v, i=0, L=L: [('chest', 0.45), ('arm' + L, 0.55)], M=armM(s) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Translation((0.075, 0, 0.020)) @ Matrix.Rotation(PI / 2, 4, 'Z') @ Matrix.Rotation(-0.10, 4, 'X'), flip=False)
    band((0, 0, -0.118), (0.081, 0.081), 0.022, 0.009, gld, bone='arm' + L, M=armM(s), flip=s < 0, n=20)
    loft([dict(p=(0, 0, -0.196), r=0.06), dict(p=(0, 0, -0.198), r=0.080), dict(p=(0, 0, -0.245), r=0.076), dict(p=(0, 0, -0.312), r=0.066), dict(p=(0, 0, -0.316), r=0.05)], brz, n=20, bone='fore' + L, M=armM(s), flip=s < 0)
    for z, r in ((-0.202, 0.079), (-0.308, 0.066)): band((0, 0, z), (r, r), 0.012, 0.007, gld, bone='fore' + L, M=armM(s), flip=s < 0, n=20)
    fist(s, skn, size=1.10)
    for i in range(3): band((0, 0, -0.300 - i * 0.024), (0.056 + 0.004 * i, 0.064 + 0.003 * i), 0.028, 0.007, wrp, bone='hand' + L, M=armM(s) @ Matrix.Rotation(0.12 * (-1) ** i, 4, 'X'), flip=s < 0, n=14)
    leg(s, skn, r=(0.108, 0.090, 0.070), puff=lambda t: 1 + 0.06 * math.sin(clamp(t / 0.6) * PI))
    boot(s, blk, plain('sole', '#1a1310', rgh=0.8), h=0.145, w=0.080, lg=0.144)
    for i in range(3):
        band((HIP.x * s, -0.050 + 0.028 * i, 0.075 + 0.026 * i), (0.080, 0.105 - 0.018 * i), 0.016, 0.007, lea, bone='foot' + L, n=18, tilt=Matrix.Rotation(-0.5, 4, 'X'))
    def gv(u, v, s=s):
        a = lerp(-1.45, 1.45, u); r = lerp(0.104, 0.086, v) + 0.010 * math.sin(v * PI)
        return Vector((HIP.x * s + math.sin(a) * r, -math.cos(a) * (r + 0.006) + 0.004, lerp(0.345, 0.125, v) + 0.020 * math.cos(a) * (1 - v) - 0.010 * math.cos(a) * v))
    sheet(gv, 16, 7, brz, bone=lambda v, a, b, L=L: [('shin' + L, 1.0)], su=0.25, sv=0.22, solid=0.013, flip=True)
    tube([gv(i / 16, 0) + Vector((0, -0.004, 0)) for i in range(17)], 0.0085, gld, n=7, steps=24, bone='shin' + L, up=(0, 0, 1)); tube([gv(i / 16, 1) + Vector((0, -0.004, 0)) for i in range(17)], 0.0085, gld, n=7, steps=24, bone='shin' + L, up=(0, 0, 1))
    ball((HIP.x * s, -0.108, 0.318), (0.044, 0.026, 0.040), brz, n=16, m=10, bone='shin' + L)
    tube([gv(0.5, i / 8) + Vector((0, -0.012, 0)) for i in range(2, 9)], lambda t: 0.0085 * (1 - 0.4 * t), gld, n=6, steps=12, bone='shin' + L)
# the shield on his left: a bronze bowl painted in the side's colour, a riveted rim, a raised lambda
SH = hand_m(1) @ Matrix.Translation((0.085, 0.0, 0.045)) @ Matrix.Rotation(PI / 2, 4, 'Y')
lathe([(0.0, 0.105), (0.10, 0.098), (0.20, 0.070), (0.275, 0.022), (0.285, 0.0), (0.262, 0.004), (0.19, 0.050), (0.10, 0.078), (0.0, 0.085)], tc, n=44, bone='weapL', M=SH, team=1)
lathe([(0.268, 0.030), (0.300, 0.018), (0.338, 0.010), (0.348, 0.0), (0.338, -0.010), (0.300, -0.006), (0.270, 0.004)], brz, n=48, bone='weapL', M=SH)
tube([(math.cos(TAU * i / 40) * 0.288, math.sin(TAU * i / 40) * 0.288, 0.026) for i in range(41)], 0.0095, gld, n=7, steps=70, bone='weapL', M=SH, cap=(0, 0), up=(0, 0, 1))
for i in range(16):
    a = TAU * i / 16; ball((math.cos(a) * 0.320, math.sin(a) * 0.320, 0.014), (0.013, 0.013, 0.009), gld, n=8, m=5, bone='weapL', M=SH)
LM_ = SH @ Matrix.Rotation(PI / 2, 4, 'Z')
for s in (1, -1):
    pp = [(0.0 + 0.018 * s, 0.165), (0.0, 0.175), (0.0, 0.10), (0.095 * s, -0.150), (0.160 * s, -0.150)]
    tube([Vector((0.004 * s, 0.165, 0.092)), Vector((0.050 * s, 0.045, 0.114)), Vector((0.095 * s, -0.070, 0.106)), Vector((0.128 * s, -0.155, 0.082))], (0.025, 0.011), brz, n=8, steps=18, bone='weapL', M=LM_, up=(0, 0, 1), pw=4)
# the spear: ash, a leaf blade, a butt spike
W = weap(-1, k=1.0)
SP = W @ Matrix.Rotation(PI / 2, 4, 'X')
tube([(0, 0, -0.62), (0, 0, 0.0), (0, 0, 0.72)], 0.0175, ash, n=11, steps=20, bone='weapR', M=SP)
for z in (-0.10, -0.066, -0.033, 0.0, 0.033, 0.066, 0.10): band((0, 0, z), (0.017, 0.017), 0.031, 0.006, wrp, bone='weapR', n=12, M=SP)
lathe([(0.0, 0.0), (0.021, 0.0), (0.024, 0.012), (0.019, 0.03), (0.015, 0.09), (0.0, 0.10)], brz, n=14, bone='weapR', M=SP @ Matrix.Translation((0, 0, 0.700)))
plate([(0.0, 0.0), (0.030, 0.045), (0.050, 0.115), (0.044, 0.185), (0.022, 0.265), (0.0, 0.335), (-0.022, 0.265), (-0.044, 0.185), (-0.050, 0.115), (-0.030, 0.045)], 0.020, stl, 'weapR', M=SP @ Matrix.Translation((0, 0, 0.765)) @ Matrix.Rotation(PI / 2, 4, 'Z'), bevel=0.008, seg=2)
tube([(0, 0, 0.77), (0, 0, 1.03)], lambda t: 0.0135 * (1 - 0.75 * t), brz, n=8, steps=6, bone='weapR', M=SP)
lathe([(0.0, -0.16), (0.016, -0.05), (0.024, -0.02), (0.022, 0.02), (0.0, 0.02)], brz, n=12, bone='weapR', M=SP @ Matrix.Translation((0, 0, -0.62)))
band((0, 0, 0.665), (0.018, 0.018), 0.030, 0.010, crm, bone='weapR', n=12, M=SP)
wb = ('weapL', 'handL', tuple(SH @ Vector((0, 0, 0))))
done('aquilles', [weap_bone(1), weap_bone(-1)] + cbn + cb, {**ctp, **tp})
