from wear import *
# Shade, the Watcher: a black cowl round an iron mask, a cloak of crow feathers, two sickles made of the same.
reset()
irn = metal('mask', '#23252b', rgh=0.34, dent=1.4, grime=0.9, wearcol='#9aa0ac')
cwl = cloth('cwl', '#17181d', '#08090b', wear=0.5, folds=1.8)
gam = cloth('gam', '#2b2d35', '#15161b', wear=0.5, folds=0.8, weave=220)
lea = leather('lea', '#1f1a18', wearcol='#7a5c42')
blkm = metal('lam', '#2c2f37', rgh=0.36, wearcol='#a9afbb', dent=0.8)
sil = metal('sil', '#cfd6de', rgh=0.2, wearcol='#ffffff', grime=0.4)
scf = cloth('scf', '#c9c2b2', '#7f786a', wear=0.5, folds=1.6)
fea = leather('fea', '#12131a', rgh=0.3, wear=0.5, wearcol='#3d4a66', crease=0.4)
fea2 = leather('fea2', '#1c1f2a', rgh=0.34, wear=0.5, wearcol='#55648a', crease=0.4)
tc = cloth('tc', '#c4c4c4', '#6a6a6a', wear=0.4)
glow = plain('glow', '#dff1ff', rgh=0.2, emi=1.6, ao=0, bump=0)
gvi = plain('vial', '#9fe0ff', rgh=0.08, emi=0.35)
crk = plain('cork', '#a5794a', rgh=0.8)
bk = plain('beak', '#3a3630', rgh=0.3)
edge = metal('edge', '#aeb6c2', rgh=0.2, wearcol='#ffffff')

# the mask is the face: one round plate, riveted, a seam down the middle, slanted slits of light
head(irn)
for s in (1, -1):
    pts = []
    for i in range(7):
        t = i / 6
        x = lerp(0.065, 0.205, t); z = lerp(1.285, 1.345, t)
        y = -HEAD_R[1] * math.sqrt(max(0.02, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2))
        pts.append((x * s, y - 0.002, z))
    tube(pts, lambda t: (0.032 * math.sin(PI * (0.12 + 0.80 * t)) ** 0.75, 0.007), glow, n=12, steps=14, up=(0, -1, 0), bone='eyeL' if s > 0 else 'eyeR')
    rim = []
    for i in range(24):
        a = TAU * i / 24
        t = 0.5 + 0.56 * math.cos(a)
        x = lerp(0.065, 0.205, t); z = lerp(1.285, 1.345, t) + math.sin(a) * 0.040
        rim.append((x * s, -HEAD_R[1] * math.sqrt(max(0.02, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - 0.003, z))
    tube(rim + rim[:1], 0.0085, blkm, n=7, steps=48, bone='head', cap=(0, 0), up=(0, -1, 0))
def fc(x, z, d=0.0):
    return Vector((x, -HEAD_R[1] * math.sqrt(max(0.02, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z))
tube([fc(0, lerp(1.52, 1.06, i / 14), 0.001) for i in range(15)], (0.012, 0.007), blkm, n=7, steps=26, up=(0, -1, 0), bone='head')
for s in (1, -1):
    for x, z in ((0.075, 1.43), (0.18, 1.42), (0.075, 1.16), (0.17, 1.17), (0.03, 1.36), (0.03, 1.22)):
        ball(tuple(fc(x * s, z, 0.001)), (0.0095, 0.006, 0.0095), sil, n=8, m=5, bone='head')
    for i in range(4):  # breathing slits
        x = (0.045 + 0.028 * i) * s
        tube([fc(x, 1.145 + 0.004 * i, 0.0), fc(x * 1.02, 1.085 + 0.008 * i, 0.0)], (0.0055, 0.004), cwl, n=6, steps=5, bone='head', up=(0, -1, 0))
# cowl: deep, peaked, folded over the brow
def cw(d, u, v):
    pk = smooth((d.z - 0.1) / 0.8) * smooth((d.y + 0.25) / 0.9)
    return 1 + 0.12 * pk + 0.018 * math.sin(u * TAU * 7 + v * 5) * smooth(v * 2) + 0.05 * smooth((-d.y - 0.45) / 0.5) * smooth((d.z) / 0.5)
cap(cwl, grow=1.10, edge=lambda a: 0.72 if math.sin(a) > -0.35 else lerp(0.72, 0.372, smooth((-math.sin(a) - 0.35) / 0.42)), nu=48, nv=16, th=0.034, fn=cw)
# rolled hem of the cowl around the face
hem = []
for i in range(41):
    t = i / 40
    a = lerp(-PI + 0.42, -0.42, t)
    e = lerp(0.72, 0.372, smooth((-math.sin(a) - 0.35) / 0.42)) * PI
    q = Vector((math.cos(a) * math.sin(e), math.sin(a) * math.sin(e), math.cos(e)))
    k = 1.125 * cw(q, (a / TAU) % 1, 1)
    hem.append((q.x * HEAD_R[0] * k, q.y * HEAD_R[1] * k, HEAD_C.z + q.z * HEAD_R[2] * k))
tube(hem, lambda t: (0.024 * (1 + 0.06 * math.sin(t * 60)), 0.020), cwl, n=10, steps=60, bone='head', up=(0, -1, 0))
tube([Vector(p) + (Vector(p) - HEAD_C).normalized() * 0.022 + Vector((0, 0.012, 0.004)) for p in hem], 0.0075, sil, n=6, steps=60, bone='head', up=(0, -1, 0))
# body
neck(cwl)
T = torso(gam, w=0.18, d=0.14)
for i in range(5):  # quilting rows
    z = 0.87 - i * 0.065
    band((0, 0, z), (0.186 + 0.004 * (i % 2), 0.147), 0.05, 0.014, gam if i % 2 else lea, bone=lambda v, i=0: torso_w(v), n=26, pw=2.2)
# lames on the chest
def lm(v):
    return Vector((v.x, v.y + (v.x / 0.17) ** 2 * 0.085, v.z))
for i in range(4):
    w = 0.108 - i * 0.012; z = 0.885 - i * 0.055
    plate([(-w, -0.036), (0, -0.056), (w, -0.036), (w * 0.94, 0.03), (0, 0.022), (-w * 0.94, 0.03)], 0.012, blkm, 'chest' if i < 3 else 'spine', M=Matrix.Translation((0, -0.170 - 0.003 * (3 - i), z)), bend=lm)
    for s in (1, -1):
        q = lm(Vector((w * 0.80 * s, -0.176 - 0.003 * (3 - i), z + 0.012)))
        ball(tuple(q), 0.0085, sil, n=8, m=5, bone='chest' if i < 3 else 'spine')
# pale scarf
scarf(scf, z=0.985, r=(0.165, 0.158), fat=0.055, turns=3, seed=7)
b1, t1 = [], {}
# crescent clasp
CR = Matrix.Translation((0, -0.215, 0.925)) @ Matrix.Rotation(PI / 2, 4, 'X')
cr = [(math.cos(a) * 0.048, math.sin(a) * 0.048) for a in [math.radians(-60 + i * 300 / 16) for i in range(17)]]
tube([(x, y, 0) for x, y in cr], lambda t: 0.0135 * math.sin(PI * (0.08 + 0.84 * t)), sil, n=9, steps=26, bone='chest', M=CR @ Matrix.Rotation(PI / 2 + PI, 4, 'Z'))
links([(-0.055, -0.205, 0.925), (-0.12, -0.20, 0.90), (-0.17, -0.12, 0.93)], 0.011, 0.0035, sil, 'chest')
links([(0.055, -0.205, 0.925), (0.12, -0.20, 0.90), (0.17, -0.12, 0.93)], 0.011, 0.0035, sil, 'chest')
# cloak of feathers: a cloth under it, rows of quills over it
ch = [('ckL', math.radians(35), 3), ('ckM', math.radians(90), 3), ('ckR', math.radians(145), 3)]
A = (0.94, 0.17, (0.215, 0.18), (0.40, 0.365))
skirt(cwl, A[0], A[1] + 0.05, A[2], A[3], arc=(math.radians(-14), math.radians(194)), chains=ch, nu=34, nv=10, ragged=0.04, wav=0.02, waves=7, seed=6, hip='chest', solid=0.012, curve=0.85)
cb = chain_bones(ch, *A, hip='chest'); tp = tips(ch, A[1], A[3])
def ckw(a, z):
    """Which chain and link a feather at angle a, height z hangs from."""
    ang = math.degrees(a)
    c = 'ckL' if ang < 62 else 'ckR' if ang > 118 else 'ckM'
    t = (A[0] - z) / (A[0] - A[1])
    return 'chest' if t < 0.14 else f'sp_{c}_{min(2, int(t * 3))}'
rn = random.Random(12)
rows = ((0.36, 0.24, 13), (0.50, 0.24, 14), (0.63, 0.23, 13), (0.76, 0.22, 13), (0.88, 0.20, 12))
for k, (z, l, n) in enumerate(rows):
    for i in range(n):
        a = math.radians(lerp(-16, 196, (i + 0.5 * (k % 2)) / (n - 1 + 0.5 * (k % 2))))
        t = (A[0] - z) / (A[0] - A[1])
        rx, ry = lerp(A[2][0], A[3][0], t ** 0.85) + 0.026, lerp(A[2][1], A[3][1], t ** 0.85) + 0.026
        nrm = math.atan2(math.sin(a) / ry, math.cos(a) / rx)
        lz = l * rn.uniform(0.92, 1.12)
        M = Matrix.Translation((math.cos(a) * rx, math.sin(a) * ry, z)) @ Matrix.Rotation(nrm + PI / 2, 4, 'Z') @ Matrix.Rotation(PI - 0.16 - rn.uniform(0, 0.08), 4, 'X') @ Matrix.Rotation(rn.uniform(-0.10, 0.10), 4, 'Y')
        feather(M, lz, 0.092, fea if (i + k) % 3 else fea2, ckw(a, z - l * 0.4), th=0.007, bend=0.05, n=6)
# ruff of shorter feathers standing round the neck and shoulders
for k, (n, r, zz, l, tilt) in enumerate(((20, 0.215, 0.925, 0.17, 2.02), (18, 0.185, 0.955, 0.15, 1.65))):
    for i in range(n):
        a = math.radians(lerp(-46, 226, i / (n - 1)))
        x, y = math.cos(a), math.sin(a)
        M = Matrix.Translation((x * r, y * r * 0.84, zz)) @ Matrix.Rotation(a + PI / 2, 4, 'Z') @ Matrix.Rotation(tilt + rn.uniform(-0.1, 0.1), 4, 'X') @ Matrix.Rotation(rn.uniform(-0.12, 0.12), 4, 'Y')
        sd = 'armL' if x > 0.55 else 'armR' if x < -0.55 else 'chest'
        feather(M, l, 0.075, fea2 if i % 3 == 0 else fea, sd if k == 0 else 'chest', th=0.007, bend=0.10, n=6)
# the crow on his shoulder
C = Matrix.Translation((0.235, -0.03, 1.02)) @ Matrix.Rotation(0.55, 4, 'Z') @ Matrix.Scale(0.95, 4)
ball((0, 0.02, 0.055), (0.046, 0.075, 0.050), fea, n=14, m=10, bone='chest', M=C @ Matrix.Rotation(-0.45, 4, 'X'))
ball((0, -0.050, 0.125), (0.034, 0.038, 0.034), fea2, n=14, m=9, bone='chest', M=C)
tube([(0, -0.08, 0.125), (0, -0.115, 0.118), (0, -0.140, 0.104)], lambda t: (0.013 * (1 - 0.8 * t), 0.015 * (1 - 0.75 * t)), bk, n=8, steps=6, bone='chest', M=C, up=(1, 0, 0))
for s in (1, -1):
    ball((0.026 * s, -0.062, 0.134), 0.0075, glow, n=8, m=5, bone='chest', M=C)
    feather(C @ Matrix.Translation((0.040 * s, -0.01, 0.085)) @ Matrix.Rotation(-2.0, 4, 'X') @ Matrix.Rotation(PI, 4, 'Y'), 0.13, 0.05, fea2, 'chest', n=5, bend=0.05)
    tube([(0.016 * s, 0.0, 0.02), (0.018 * s, -0.01, -0.02)], 0.0055, bk, n=5, steps=4, bone='chest', M=C)
for i in range(3):
    feather(C @ Matrix.Translation(((i - 1) * 0.016, 0.075, 0.045)) @ Matrix.Rotation(-2.0, 4, 'X') @ Matrix.Rotation((i - 1) * 0.14, 4, 'Z') @ Matrix.Rotation(PI, 4, 'Y'), 0.115, 0.034, fea, 'chest', n=5)
# belt with vials and a sash
band((0, 0, 0.582), (0.205, 0.172), 0.052, 0.015, tc, bone='hips', n=30, pw=2.2, team=1)
buckle(Matrix.Translation((0, -0.190, 0.582)), 0.066, 0.058, sil, 'hips')
for i, a in enumerate((-2.35, -2.10, -0.98, -0.73)):
    flask(Matrix.Translation((math.cos(a) * 0.226, math.sin(a) * 0.196, 0.552)), 0.0165, 0.062, gvi, crk, 'hips', ring=sil)
ch2 = [('sk', math.radians(270), 2)]
for s in (1, -1):
    skirt(gam, 0.565, 0.32, (0.20, 0.168), (0.245, 0.225), arc=(-PI / 2 + (0.16 if s > 0 else -0.98), -PI / 2 + (0.98 if s > 0 else -0.16)), nu=9, nv=5, ragged=0.03, wav=0.0, seed=3, solid=0.014, legw=0.8)
skirt(gam, 0.565, 0.30, (0.20, 0.168), (0.25, 0.23), arc=(0.0, PI), nu=20, nv=5, ragged=0.04, wav=0.03, seed=9, solid=0.012, legw=0.5)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, gam, r=(0.066, 0.058, 0.052))
    pauldron(s, blkm, n=3, r=0.098, trim=sil)
    for i in range(3):
        band((0, 0, -0.205 - i * 0.034), (0.066 - i * 0.003,) * 2, 0.036, 0.012, blkm, bone='fore' + L, M=armM(s), flip=s < 0, n=16)
    for i in range(3):  # small quills off the forearm
        q = armM(s) @ Matrix.Translation((0.055, 0.02, -0.20 - i * 0.03)) @ Matrix.Rotation(PI / 2, 4, 'Z') @ Matrix.Rotation(-0.55, 4, 'X')
        feather(q, 0.10, 0.04, fea, 'fore' + L, n=5)
    fist(s, lea)
    leg(s, gam, r=(0.098, 0.082, 0.066))
    for i in range(3):
        band((HIP.x * s, 0.002, 0.33 - i * 0.055), (0.088 - i * 0.004, 0.09 - i * 0.004), 0.014, 0.007, lea, bone='shin' + L if i > 1 else 'leg' + L, n=16)
    boot(s, lea, plain('sole', '#0c0b0b', rgh=0.8), h=0.22, w=0.075, lg=0.138, cuff=None)
    pk = Matrix.Translation((HIP.x * s, -0.088, 0.265)) @ Matrix.Rotation(0.12, 4, 'X')
    plate([(-0.045, -0.055), (0, -0.075), (0.045, -0.055), (0.048, 0.03), (0, 0.055), (-0.048, 0.03)], 0.014, blkm, 'shin' + L, M=pk, bend=lambda v: Vector((v.x, v.y + (v.x / 0.09) ** 2 * 0.045, v.z)))
    # sickle: a hooked blade edged in steel with black feathers for a back
    W = weap(s, k=1.12) @ Matrix.Rotation(math.radians(38), 4, 'X')
    wb = 'weap' + L
    tube([(0, 0.0, -0.10), (0, 0.004, 0.0), (0, -0.002, 0.12)], (0.0155, 0.019), lea, n=9, steps=10, bone=wb, M=W, up=(0, 1, 0))
    for z in (-0.10, 0.125):
        band((0, 0, z), (0.017, 0.021), 0.02, 0.007, sil, bone=wb, n=12, M=W)
    # blade: a full hook, steel on the inside, quills off the back
    def arc_(t, r=0.165):
        a = lerp(-0.12, 3.75, t)
        k = r * (1 + 0.14 * t)
        return Vector((0, -0.165 + math.cos(a) * k, 0.13 + math.sin(a) * k * 1.12))
    pp = [arc_(i / 16) for i in range(17)]
    tube(pp, lambda t: (0.0095 * (1 - 0.6 * t), 0.056 * math.sin(PI * (0.30 + 0.70 * t)) ** 0.8 + 0.002), edge, n=8, steps=34, bone=wb, M=W, up=(1, 0, 0))
    tube([arc_(i / 14 * 0.86, 0.185) for i in range(15)], lambda t: (0.013 * (1 - 0.6 * t), 0.016 * (1 - 0.7 * t)), blkm, n=8, steps=26, bone=wb, M=W, up=(1, 0, 0))
    for i in range(9):
        t = 0.02 + i * 0.092
        a = lerp(-0.12, 3.75, t)
        p = arc_(t, 0.185)
        feather(W @ Matrix.Translation(p + Vector((0.004 * (1 if i % 2 else -1), 0, 0))) @ Matrix.Rotation(a - PI / 2 - 0.72, 4, 'X') @ Matrix.Rotation(PI / 2, 4, 'Z'), 0.175 - 0.009 * i, 0.066, fea if i % 2 else fea2, wb, n=5, bend=0.06)
done('shade', [weap_bone(1), weap_bone(-1)] + b1 + cb, {**t1, **tp})
