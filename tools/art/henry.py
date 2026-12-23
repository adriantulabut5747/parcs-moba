from wear import *
# King Henry, Lord of the Keep: black plate edged in gold, a crown with water in its stones, a castle tower on a haft.
reset()
skn = skin('skin', '#e6b18a', '#c4694e')
har = hair('hair', '#5a3710', '#e0a64a', strands=280, sheen=0.4, rgh=0.36)
blk = metal('plate', '#1b1d24', rgh=0.26, wearcol='#b9a47a', grime=0.7, dent=0.6)
gun = metal('gun', '#343843', rgh=0.34, wearcol='#c9cdd6', grime=0.8)
gld = gold()
gldd = metal('goldd', '#a8782a', rgh=0.34, wearcol='#ffe4a0', grime=1.1)
mail = metal('mail', '#6a6e78', rgh=0.36, grime=1.3, dent=0.2)
vel = cloth('velvet', '#16254f', '#080e22', wear=0.3, folds=2.0, weave=320)
velr = cloth('lining', '#5a0f18', '#2a060b', wear=0.2, folds=1.5, weave=320)
erm = fur('ermine', '#cfc6b2', '#fffaf0', scale=1.1)
spt = plain('spt', '#0f0c0c', rgh=0.8)
tc = cloth('tc', '#c4c4c4', '#6a6a6a', wear=0.35)
gem = lensmat('gem', '#0b4a9c', '#9fe6ff', emi=0.45, r=0.05, c=(0, -0.40, 1.70))
gemp = plain('gemp', '#3fb4ff', rgh=0.05, emi=0.35, ao=0.2)
ston = stone('ston', '#a39a88', '#5a5245', scale=2.4, crack=0.7, wear=0.8, wearcol='#e0d8c4', moss=('#55702c', 0.12))
slat = stone('slate', '#3f5270', '#1c2738', scale=4.0, crack=0.8, wearcol='#a9bcd6')
wd = wood('haft', '#4a2616', '#1c0c06', rgh=0.4, wearcol='#a8683a')
win = plain('win', '#ffcf6a', rgh=0.3, emi=1.6, ao=0, bump=0)
lea = leather('lea', '#26150e', wearcol='#8a5a38')

HD = head(skn)
eyes(z=1.305)
neck(mail, r=0.085)
brows(har, w=0.11, h=0.032, z=1.412, x=0.130, tilt=0.16, d=0.028)
cap(har, grow=1.045, edge=lambda a: 0.62 if math.sin(a) > -0.2 else lerp(0.62, 0.30, smooth((-math.sin(a) - 0.2) / 0.5)), nv=12, th=0.022, fn=lambda d, u, v: 1 + 0.012 * math.sin(u * TAU * 14))
rn = random.Random(9)
# swept back mane to the collar
for row, (z, r, l, n) in enumerate(((1.52, 0.385, 0.30, 13), (1.40, 0.40, 0.34, 12))):
    for i in range(n):
        a = math.radians(lerp(-14, 194, i / (n - 1))) + rn.uniform(-0.05, 0.05)
        x, y = math.cos(a), math.sin(a); k = rn.uniform(0.80, 1.22); z += rn.uniform(-0.03, 0.03)
        a2 = a + 0.16 * math.cos(a) + rn.uniform(-0.10, 0.10)
        lock([(x * r * 0.97, y * r * 0.95, z), (x * (r + 0.05), y * (r + 0.035), z - l * 0.42), (math.cos(a2) * (r + 0.05), math.sin(a2) * (r + 0.045), z - l * 0.78 * k), (math.cos(a2) * (r + 0.09), math.sin(a2) * (r + 0.085), z - l * 1.05 * k)], rn.uniform(0.085, 0.13), rn.uniform(0.036, 0.055), har, up=(x, y, 0.2), steps=10, n=8, tip=0.04)
# short full beard, moustache
def fc(x, z, d=0.0):
    return Vector((x, -HEAD_R[1] * math.sqrt(max(0.02, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z))
for row, (z0, w, l, n, d) in enumerate(((1.165, 0.29, 0.15, 9, 0.004), (1.135, 0.20, 0.17, 7, 0.022), (1.12, 0.10, 0.17, 4, 0.040))):
    for i in range(n):
        t = lerp(-1, 1, i / (n - 1))
        x = t * w
        zz = z0 + 0.085 * t * t * (1 if row == 0 else 0.4)
        p = fc(x, zz, d - 0.012)
        lock([p, p + Vector((x * 0.04, -0.035, -l * 0.45)), p + Vector((-x * 0.16, 0.012 + 0.05 * abs(t), -l * (1 - 0.25 * abs(t))))], 0.085, 0.046, har, up=(t, -1, 0), steps=8, n=8, tip=0.06)
for s in (1, -1):
    lock([fc(0.008 * s, 1.195, 0.010), fc(0.075 * s, 1.192, 0.030), fc(0.145 * s, 1.165, 0.018), fc(0.185 * s, 1.185, 0.010)], 0.040, 0.03, har, up=(0, -1, 0.2), steps=11, n=9, tip=0.05)
    lock([(0.375 * s, -0.13, 1.42), (0.41 * s, -0.14, 1.30), (0.372 * s, -0.17, 1.17)], 0.08, 0.036, har, up=(s, -0.3, 0), steps=8)
# crown: a ring of battlements, gems of water
CW = Matrix.Translation((0, 0.018, 1.588)) @ Matrix.Rotation(math.radians(-7), 4, 'X') @ Matrix.Diagonal((0.955, 0.955, 1.0, 1.0))
def ring(u, v):
    a = u * TAU
    r = 0.345 + 0.030 * v
    return Vector((math.cos(a) * r, math.sin(a) * r * 0.97, v * 0.105))
sheet(ring, 64, 2, blk, bone='head', su=3.0, sv=0.3, solid=0.020, flip=True, weld=1e-5, M=CW)
for z, w in ((0.004, 0.013), (0.100, 0.011)):
    r = 0.352 + 0.030 * z / 0.105
    tube([(math.cos(TAU * i / 40) * r, math.sin(TAU * i / 40) * r * 0.97, z) for i in range(41)], w, gld, n=8, steps=72, up=(0, 0, 1), bone='head', cap=(0, 0), M=CW)
for i in range(10):
    a = -PI / 2 + TAU * i / 10
    big = i % 2 == 0
    q = CW @ Matrix.Translation((math.cos(a) * 0.376, math.sin(a) * 0.365, 0.100)) @ Matrix.Rotation(a + PI / 2, 4, 'Z') @ Matrix.Rotation(-0.10, 4, 'X')
    if big:  # a tower
        h = 0.115 if i else 0.150
        plate([(-0.036, 0), (0.036, 0), (0.030, h * 0.66), (0.044, h * 0.70), (0.044, h), (0.020, h), (0.020, h * 0.86), (-0.020, h * 0.86), (-0.020, h), (-0.044, h), (-0.044, h * 0.70), (-0.030, h * 0.66)], 0.026, gld, 'head', bevel=0.004, M=q)
        ball((0, -0.018, h * 0.36), (0.017, 0.012, 0.024), gemp, n=12, m=8, bone='head', M=q)
    else:
        plate([(-0.026, 0), (0.026, 0), (0.030, 0.028), (0.0, 0.082), (-0.030, 0.028)], 0.018, gldd, 'head', bevel=0.004, M=q)
        ball((0, 0, 0.088), 0.013, gld, n=8, m=6, bone='head', M=q)
G = CW @ Matrix.Translation((0, -0.375, 0.052))
ball((0, 0, 0), (0.040, 0.020, 0.040), gem, n=18, m=10, bone='head', M=G)
band((0, 0, 0), (0.041, 0.041), 0.016, 0.009, gld, bone='head', n=22, M=G @ Matrix.Rotation(PI / 2, 4, 'X'))
for i in range(10):
    a = -PI / 2 + TAU * (i + 0.5) / 10
    ball((math.cos(a) * 0.374, math.sin(a) * 0.363, 0.052), (0.013, 0.013, 0.013), gemp if i % 2 else gld, n=9, m=6, bone='head', M=CW)
# breastplate
T = torso(mail, w=0.192, d=0.152)
def bp(d):
    z = d.z
    return 1 + 0.055 * smooth((-d.y - 0.2) / 0.8) * (1 - abs(z - 0.1)) + 0.03 * smooth((0.12 - abs(d.x)) / 0.12) * smooth(-d.y)
ball((0, 0.0, 0.795), (0.222, 0.182, 0.165), blk, n=34, m=18, bone=lambda v, i: torso_w(v), fn=bp)
for s in (1, -1):  # engraved gold edges
    tube([(0.02 * s, -0.206, 0.655), (0.10 * s, -0.196, 0.70), (0.165 * s, -0.150, 0.78), (0.17 * s, -0.115, 0.87)], (0.010, 0.006), gld, n=7, steps=16, up=(0, -1, 0), bone=lambda v, t: torso_w(v))
    tube([(0.0, -0.212, 0.90), (0.055 * s, -0.200, 0.905), (0.115 * s, -0.150, 0.925)], (0.012, 0.006), gld, n=7, steps=10, up=(0, -1, 0), bone='chest')
# the crest: a gate over three waves
CB = Matrix.Translation((0, -0.216, 0.785))
plate([(-0.045, -0.02), (0.045, -0.02), (0.045, 0.035), (0.052, 0.040), (0.052, 0.062), (0.030, 0.062), (0.030, 0.048), (0.012, 0.048), (0.012, 0.062), (-0.012, 0.062), (-0.012, 0.048), (-0.030, 0.048), (-0.030, 0.062), (-0.052, 0.062), (-0.052, 0.040), (-0.045, 0.035)], 0.014, gld, 'chest', bevel=0.003, M=CB)
plate([(-0.016, -0.02), (0.016, -0.02), (0.016, 0.010), (0.0, 0.026), (-0.016, 0.010)], 0.017, spt, 'chest', bevel=0.001, seg=1, M=CB)
for k in range(3):
    tube([(-0.055 + 0.0092 * i, -0.004, -0.036 - 0.018 * k + 0.006 * math.sin(i * 1.05 + k)) for i in range(13)], 0.0052, gemp if k == 1 else gld, n=6, steps=22, bone='chest', M=CB)
# gorget
loft([dict(p=(0, 0, 0.905), r=(0.175, 0.155)), dict(p=(0, 0, 0.945), r=(0.150, 0.140)), dict(p=(0, 0, 0.990), r=(0.142, 0.135)), dict(p=(0, 0, 0.992), r=(0.128, 0.122)), dict(p=(0, 0, 0.94), r=(0.128, 0.122))], blk, n=26, bone='chest', cap=(0, 0))
band((0, 0, 0.990), (0.137, 0.130), 0.014, 0.010, gld, bone='chest', n=28)
# ermine mantle and the cape
def mw(v, *a):
    k = smooth((abs(v.x) - 0.15) / 0.14) * 0.45
    return [('chest', 1 - k), ('arm' + ('L' if v.x > 0 else 'R'), k)]
for row, (r, z, n, l) in enumerate(((0.265, 0.885, 24, 0.105), (0.225, 0.930, 21, 0.085), (0.185, 0.965, 18, 0.06))):
    for i in range(n):
        a = math.radians(lerp(-52, 232, i / (n - 1)))
        x, y = math.cos(a), math.sin(a)
        lock([(x * r * 0.80, y * r * 0.70, z + 0.030), (x * r, y * r * 0.86, z), (x * r * 1.08, y * r * 0.94, z - l)], 0.074, 0.040, erm, bone=mw, up=(x, y, 0.5), steps=7, n=8, tip=0.2)
        if (i + row) % 3 == 1:
            tube([(x * r * 1.045, y * r * 0.905 - 0.0, z - l * 0.25), (x * r * 1.10, y * r * 0.955, z - l * 0.62)], lambda t: 0.0085 * (1 - 0.85 * t), spt, n=6, steps=4, bone=mw)
ch = [('cpL', math.radians(50), 3), ('cpM', math.radians(90), 3), ('cpR', math.radians(130), 3)]
A = (0.915, 0.075, (0.205, 0.175), (0.415, 0.395))
skirt(vel, A[0], A[1], A[2], A[3], arc=(math.radians(-6), math.radians(186)), chains=ch, nu=42, nv=14, ragged=0.0, wav=0.045, waves=9, seed=6, hip='chest', solid=0.016, curve=0.85)
skirt(velr, A[0] - 0.01, A[1] + 0.012, (0.195, 0.165), (0.402, 0.382), arc=(math.radians(-5), math.radians(185)), chains=ch, nu=36, nv=10, ragged=0.0, wav=0.045, waves=9, seed=6, hip='chest', solid=0.0, curve=0.85)
skirt(gld, 0.150, 0.128, (0.397, 0.377), (0.402, 0.382), arc=(math.radians(-6), math.radians(186)), chains=ch, nu=42, nv=1, wav=0.045, waves=9, hip='chest', solid=0.020, curve=0.85)
cb = chain_bones(ch, *A, hip='chest'); tp = tips(ch, A[1], A[3])
for i in range(26):  # ermine hem
    a = math.radians(lerp(-6, 186, i / 25))
    w = 1 + 0.045 * math.sin(a * 9)
    ang = math.degrees(a); c = 'cpL' if ang < 70 else 'cpR' if ang > 110 else 'cpM'
    ball((math.cos(a) * 0.417 * w, math.sin(a) * 0.397 * w, 0.082), (0.036, 0.036, 0.036), erm, n=9, m=6, bone=f'sp_{c}_2')
# clasps and chain
for s in (1, -1):
    lathe([(0, -0.01), (0.034, -0.01), (0.038, 0), (0.030, 0.012), (0.0, 0.016)], gld, n=16, bone='chest', M=Matrix.Translation((0.145 * s, -0.170, 0.905)) @ Matrix.Rotation(0.5 * s, 4, 'Z') @ Matrix.Rotation(PI / 2, 4, 'X'))
    ball((0.148 * s, -0.186, 0.905), (0.015, 0.010, 0.015), gemp, n=9, m=6, bone='chest')
links([(0.13, -0.190, 0.90), (0.0, -0.238, 0.872), (-0.13, -0.190, 0.90)], 0.0145, 0.0046, gld, 'chest')
# faulds, belt and tabard in the side's colour
for i in range(3):
    skirt(blk, 0.60 - i * 0.052, 0.535 - i * 0.052, (0.205 + i * 0.012, 0.176 + i * 0.012), (0.226 + i * 0.014, 0.198 + i * 0.014), nu=34, nv=2, wav=0.0, solid=0.014, legw=0.25 + 0.2 * i)
    skirt(gld, 0.543 - i * 0.052, 0.533 - i * 0.052, (0.224 + i * 0.014, 0.196 + i * 0.014), (0.227 + i * 0.014, 0.199 + i * 0.014), nu=34, nv=1, wav=0.0, solid=0.018, legw=0.25 + 0.2 * i)
band((0, 0, 0.612), (0.205, 0.174), 0.048, 0.016, lea, bone='hips', n=30, pw=2.1)
lathe([(0, -0.01), (0.050, -0.01), (0.056, 0), (0.048, 0.014), (0.036, 0.010), (0.0, 0.010)], gld, n=24, bone='hips', M=Matrix.Translation((0, -0.198, 0.612)) @ Matrix.Rotation(PI / 2, 4, 'X'))
ball((0, -0.212, 0.612), (0.024, 0.012, 0.024), gemp, n=12, m=8, bone='hips')
tb, tt = path_bones('tab', [(0, -0.222, 0.58), (0, -0.262, 0.42), (0, -0.275, 0.24)], 2, 'hips')
strip([(0, -0.220, 0.585), (0, -0.268, 0.42), (0, -0.282, 0.235)], 0.150, 0.014, tc, chain_w('tab', 2, 'hips'), n=12, up=(0, -1, 0), team=1, end=lambda t: 1.0 - 0.0 * t)
for x in (-0.070, 0.070):
    strip([(x, -0.224, 0.585), (x, -0.272, 0.42), (x, -0.286, 0.235)], 0.012, 0.016, gld, chain_w('tab', 2, 'hips'), n=12, up=(0, -1, 0))
strip([(-0.076, -0.286, 0.238), (0, -0.287, 0.236), (0.076, -0.286, 0.238)], 0.014, 0.016, gld, lambda v, t: [('sp_tab_1', 1)], n=6, up=(0, -1, 0))
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, mail, r=(0.070, 0.062, 0.056))
    pauldron(s, blk, n=4, r=0.120, trim=gld, studs=gld, wide=66)
    loft([dict(p=(0, 0, -0.105), r=0.074), dict(p=(0, 0, -0.112), r=0.083), dict(p=(0, 0, -0.158), r=0.078), dict(p=(0, 0, -0.164), r=0.07)], blk, n=18, bone='arm' + L, M=armM(s), flip=s < 0, cap=(0, 0))
    ball((0.012, 0.045, -0.172), (0.050, 0.044, 0.046), gld, n=14, m=9, bone='fore' + L, M=armM(s), flip=s < 0)
    loft([dict(p=(0, 0, -0.208), r=0.062), dict(p=(0, 0, -0.214), r=0.074), dict(p=(0, 0, -0.27), r=0.072), dict(p=(0, 0, -0.318), r=0.090), dict(p=(0, 0, -0.322), r=0.076)], blk, n=20, bone='fore' + L, M=armM(s), flip=s < 0, cap=(0, 0))
    for z, r in ((-0.218, 0.075), (-0.316, 0.089)):
        band((0, 0, z), (r, r), 0.013, 0.007, gld, bone='fore' + L, M=armM(s), flip=s < 0, n=20)
    fist(s, gun, size=1.06)
    leg(s, mail, r=(0.105, 0.09, 0.075))
    loft([dict(p=(HIP.x * s, 0, 0.44), r=(0.112, 0.112)), dict(p=(HIP.x * s, -0.004, 0.34), r=(0.102, 0.106)), dict(p=(HIP.x * s, -0.004, 0.325), r=(0.088, 0.092))], blk, n=20, bone='leg' + L, cap=(0, 0))
    ball((HIP.x * s, -0.078, 0.285), (0.062, 0.046, 0.058), gld, n=16, m=10, bone='shin' + L)
    loft([dict(p=(HIP.x * s, 0, 0.268), r=(0.084, 0.088)), dict(p=(HIP.x * s, 0, 0.255), r=(0.096, 0.100)), dict(p=(HIP.x * s, 0.004, 0.13), r=(0.086, 0.092)), dict(p=(HIP.x * s, 0.0, 0.085), r=(0.096, 0.106))], blk, n=22, bone='shin' + L, cap=(0, 0))
    tube([(HIP.x * s, -0.103, 0.25), (HIP.x * s, -0.098, 0.13), (HIP.x * s, -0.112, 0.095)], (0.011, 0.007), gld, n=7, steps=8, up=(0, -1, 0), bone='shin' + L)
    # sabatons
    for i in range(4):
        y = 0.03 - i * 0.05
        loft([dict(p=(HIP.x * s, y + 0.035, 0.05), r=(0.085 - i * 0.004, 0.068 - i * 0.008)), dict(p=(HIP.x * s, y - 0.028, 0.046), r=(0.088 - i * 0.007, 0.066 - i * 0.009))], blk if i % 2 == 0 else gun, n=16, bone='foot' + L, cap=(1, 1))
    ball((HIP.x * s, -0.155, 0.036), (0.060, 0.060, 0.036), blk, n=14, m=8, bone='foot' + L)
    box((HIP.x * s, -0.045, 0.010), (0.128, 0.235, 0.020), blk, 'foot' + L, bevel=0.009)
# the Keep: a tower for a hammer head
W = weap(-1, k=1.0)
M = W @ Matrix.Rotation(math.radians(48), 4, 'X')
tube([(0, 0, -0.46), (0, 0, 0.0), (0, 0, 0.62)], lambda t: 0.0235, wd, n=12, steps=10, bone='weapR', M=M)
for i in range(9):
    band((0, 0, -0.10 + i * 0.026), (0.0245, 0.0245), 0.023, 0.007, lea, bone='weapR', n=12, M=M)
for z in (-0.40, -0.13, 0.16, 0.36):
    band((0, 0, z), (0.025, 0.025), 0.022, 0.009, gld, bone='weapR', n=16, M=M)
lathe([(0, -0.52), (0.020, -0.515), (0.036, -0.485), (0.030, -0.455), (0.0, -0.45)], gld, n=16, bone='weapR', M=M)
ball((0, 0, -0.522), 0.018, gemp, n=9, m=6, bone='weapR', M=M)
def keep(M, bone, k=1.0):
    """The tower lies across the haft: battlements strike, the spire is the back spike."""
    K = M @ Matrix.Translation((0, 0, 0.60)) @ Matrix.Rotation(PI / 2, 4, 'X') @ Matrix.Scale(k, 4)
    lathe([(0, -0.17), (0.092, -0.17), (0.096, -0.15), (0.088, -0.13), (0.084, 0.10), (0.090, 0.125), (0.112, 0.150), (0.114, 0.205), (0.092, 0.205), (0.090, 0.180), (0.0, 0.180)], ston, n=12, bone=bone, M=K)
    for i in range(8):
        a = TAU * i / 8
        box((math.cos(a) * 0.102, math.sin(a) * 0.102, 0.232), (0.038, 0.038, 0.060), ston, bone, bevel=0.006, rot=Matrix.Rotation(a, 3, 'Z'), M=K)
    for z, r in ((-0.155, 0.098), (-0.03, 0.087), (0.128, 0.094)):
        band((0, 0, z), (r, r), 0.022, 0.010, gld, bone=bone, n=24, M=K)
    for i in range(4):
        a = TAU * (i + 0.5) / 4
        q = K @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Translation((0.084, 0, 0.045)) @ Matrix.Rotation(PI / 2, 4, 'Z')
        plate([(-0.018, -0.032), (0.018, -0.032), (0.018, 0.018), (0, 0.040), (-0.018, 0.018)], 0.016, gldd, bone, bevel=0.002, seg=1, M=q)
        plate([(-0.011, -0.025), (0.011, -0.025), (0.011, 0.014), (0, 0.029), (-0.011, 0.014)], 0.021, win, bone, bevel=0.001, seg=1, M=q)
    lathe([(0.0, -0.40), (0.010, -0.385), (0.040, -0.30), (0.078, -0.215), (0.112, -0.17), (0.0, -0.168)], slat, n=12, bone=bone, M=K)
    ball((0, 0, -0.405), 0.018, gld, n=9, m=6, bone=bone, M=K)
    for s in (1, -1):
        box((0.0, 0.0, 0.0), (0.075, 0.070, 0.19), gldd, bone, bevel=0.010, M=M @ Matrix.Translation((0, 0, 0.60)))
        q = K @ Matrix.Translation((0.090 * s, 0.0, -0.09))
        tube([(0, 0, -0.03), (0.022 * s, 0, 0.02), (0.018 * s, 0, 0.08), (0.028 * s, 0, 0.13)], (0.010, 0.022), gemp, n=6, steps=8, bone=bone, M=q)
if __name__ == '__main__':
    keep(M, 'weapR', 1.12)
    done('henry', [weap_bone(-1)] + tb + cb, {**tt, **tp})
