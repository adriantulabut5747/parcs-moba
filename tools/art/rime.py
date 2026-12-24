from wear import *
# Rime, the Whiteout: a small face deep in a frost-blue hood, a braid hung with ice, a parka stitched for the far north, a staff of ice that has never melted.
reset()
skn = skin('skin', '#fbdcc6', '#e2806e')
har = hair('hair', '#2a1c14', '#7a5a40', strands=280, sheen=0.4)
fr = fur('ruff', '#8a8478', '#fffaf0', scale=0.7); frg = fur('ruffg', '#6d7f8a', '#dcecf4', scale=0.8)
blu = cloth('blu', '#3f8fb4', '#1c4a66', weave=260, wear=0.35, folds=1.1)
blud = cloth('blud', '#2a6688', '#123248', weave=260, wear=0.35, folds=1.0)
wht = cloth('wht', '#e6eef0', '#9fb2ba', weave=300, wear=0.2)
lea = leather('lea', '#6a4a34', rgh=0.5, wearcol='#c9a07a'); lead = leather('lead', '#38281e', wearcol='#8a6a50')
tc = cloth('tc', '#c9c9c9', '#6e6e6e', wear=0.3, weave=240); gld = gold(); brs = metal('brass', '#b98a3c', rgh=0.3, wearcol='#ffe6a6', grime=0.8)
wd = wood('wood', '#8a7058', '#4a382a', rgh=0.6)
def _ice(g, P, W):
    n = g.noise(W, 9, 4, 0.6, 0.8); v = g.vor(W, 26, 'DISTANCE_TO_EDGE') if False else g.noise(W, 34, 3, 0.7, 0.4)
    c = g.ramp(n, [(0.30, '#2f86b8'), (0.52, '#8fdcf4'), (0.72, '#eafcff')])
    c = g.mix(g.rng(v, 0.55, 0.68, 0.0, 0.7), c, '#ffffff')
    return dict(col=c, rgh=g.rng(n, 0.3, 0.7, 0.05, 0.22), h=g.plus(g.mul(n, 0.8), g.mul(v, 0.35)), hs=0.004, emi=g.rng(n, 0.35, 0.8, 0.05, 0.30))
ice = surface('ice', _ice, ao=0.35, top=0.25)
def shard(M, L, r, bone, n=6, tip=0.30, mat=None, tw=0.3, base=0.55):
    lathe([(0.0, -0.02), (r * base, 0.0), (r, L * 0.22), (r * 0.92, L * (1 - tip)), (0.0, L)], mat or ice, n=n, bone=bone, M=M @ Matrix.Rotation(tw, 4, 'Z'), fn=lambda a, t: 1 + 0.10 * math.sin(a * 2 + 1.3))
head(skn); eyes(z=1.285, size=(0.040, 0.064)); neck(skn)
# soft fringe
def sf(x, z, d): return (x, -HEAD_R[1] * math.sqrt(max(0.03, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z)
for i, (x0, x1, z1, w) in enumerate(((0.03, 0.300, 1.375, 0.062), (0.02, 0.215, 1.425, 0.062), (0.01, 0.105, 1.430, 0.060), (-0.01, -0.030, 1.435, 0.060), (-0.02, -0.150, 1.425, 0.062), (-0.03, -0.255, 1.400, 0.062), (-0.05, -0.325, 1.345, 0.056))):
    lock([sf(x0, 1.660, 0.0), sf(lerp(x0, x1, 0.6), lerp(1.66, z1, 0.5), 0.024), sf(x1, z1, 0.014)], w, 0.028, har, up=(0, -1, 0.35), steps=10, n=8, tip=0.05)
# the hood: thick wool over the skull, a ruff of long fur round the face
cap(blu, grow=1.13, edge=lambda a: 0.80 if math.sin(a) > 0.0 else lerp(0.80, 0.235, smooth((-math.sin(a)) / 0.72)), nu=44, nv=16, th=0.03, fn=lambda d, u, v: 1 + 0.02 * math.sin(d.z * 9 + 1) * max(0, d.y) + 0.05 * max(0, d.y) ** 3)
rn = random.Random(3)
def ring(t, r=1.0, y=0.0):  # the hood's mouth, a tall oval round the face
    a = TAU * t
    x, z = math.sin(a) * 0.335 * r, 1.325 + math.cos(a) * 0.325 * r
    dx, dz = x / (HEAD_R[0] * 1.13), (z - HEAD_C.z) / (HEAD_R[2] * 1.13)
    return Vector((x, -HEAD_R[1] * 1.13 * math.sqrt(max(0.02, 1 - dx * dx - dz * dz)) + y, z))
tube([ring(i / 40, 1.02, 0.02) for i in range(41)], 0.055, fr, n=11, steps=80, bone='head', cap=(0, 0), up=(0, -1, 0), fn=lambda a, t: 1 + 0.08 * math.sin(t * TAU * 26) + 0.05 * math.sin(a * 3))
for k, (n, r, L, w, fwd) in enumerate(((46, 1.04, 0.150, 0.040, 0.35), (42, 1.00, 0.115, 0.034, 0.95))):
    for i in range(n):
        t = (i + 0.5 * k) / n; p = ring(t, r, 0.01 if k == 0 else -0.015); a = TAU * t
        o = Vector((math.sin(a), 0, math.cos(a))); l = L * rn.uniform(0.8, 1.25); sw = Vector((math.cos(a), 0, -math.sin(a))) * rn.uniform(-0.35, 0.35)
        d = (o * 1.0 + Vector((0, -fwd, 0)) + sw).normalized()
        lock([p - d * 0.02, p + d * l * 0.5, p + d * l + Vector((0, 0.03 + 0.02 * k, -0.02))], w, 0.026, fr if (i + k) % 4 else frg, up=(0, -1, 0), steps=6, n=6, tip=0.05)
def mouth(u, v):  # the hood drawn forward to its ruff
    a = TAU * u; p = ring(u, 1.03, 0.03); d = Vector((math.sin(a) * 0.985, lerp(-0.02, 0.30, max(0, math.cos(a)) ** 2) * 0.6, math.cos(a) * 0.985)).normalized()
    q = HEAD_C + Vector((d.x * HEAD_R[0], d.y * HEAD_R[1], d.z * HEAD_R[2])) * 1.150
    return p.lerp(q, smooth(v) * 0.35 + v * 0.65) + d * 0.030 * math.sin(v * PI)
sheet(mouth, 48, 6, blu, bone='head', su=2.2, sv=0.35, solid=0.016, flip=False)
# a seam band over the crown, stitched both sides
def seam(t, x=0.0, r=1.0):
    a = lerp(-0.86, 2.35, t); return HEAD_C + Vector((x, math.sin(a) * (HEAD_R[1] * 1.13 + 0.030) * r * (1 + 0.05 * max(0, math.sin(a)) ** 3), math.cos(a) * (HEAD_R[2] * 1.13 + 0.030) * r))
sheet(lambda u, v: seam(v, (u - 0.5) * 0.105, 1.012 - 0.004 * abs(u - 0.5) * 2), 4, 34, wht, bone='head', su=0.1, sv=1.2, solid=0.008, flip=True)
for x in (-0.030, 0.0, 0.030):
    for i in range(17):
        t = (i + 0.5) / 17; ball((0, 0, 0), (0.013 if x == 0 else 0.007, 0.013 if x == 0 else 0.007, 0.005), blud, n=4 if x == 0 else 6, m=3, bone='head', M=Matrix.Translation(seam(t, x, 1.030)) @ Matrix.Rotation(-lerp(-0.86, 2.35, t), 4, 'X'))
# goggles pushed up on the hood
GB = Matrix.Translation((0, 0.085, 1.590)) @ Matrix.Rotation(-0.42, 4, 'X')
band((0, 0, 0), (0.412, 0.412), 0.040, 0.014, lead, bone='head', n=48, M=GB)
lens = lensmat('lens', '#123a5a', '#ffe9a0', emi=0.30, r=0.10, c=(0.11, -0.36, 1.70))
for s in (1, -1):
    G = GB @ Matrix.Translation((0.105 * s, -0.415, 0.005)) @ Matrix.Rotation(0.26 * s, 4, 'Z') @ Matrix.Rotation(PI / 2, 4, 'X')
    lathe([(0.062, -0.02), (0.082, -0.02), (0.088, 0.0), (0.086, 0.030), (0.076, 0.040), (0.068, 0.036), (0.068, 0.022), (0.0, 0.022)], brs, n=22, bone='head', M=G)
    ball((0, 0, 0.022), (0.069, 0.069, 0.016), lens, n=18, m=8, bone='head', M=G)
# ice on the crown, like a small tiara of shards
for x, L, r, tl in ((0.0, 0.17, 0.034, 0.0), (0.065, 0.125, 0.027, 0.32), (-0.065, 0.125, 0.027, -0.32), (0.12, 0.085, 0.021, 0.60), (-0.12, 0.085, 0.021, -0.60)):
    shard(Matrix.Translation((x, 0.02, 1.815 - abs(x) * 0.22)) @ Matrix.Rotation(tl, 4, 'Y') @ Matrix.Rotation(-0.10, 4, 'X'), L, r, 'head')
# a braid out of the hood over her left shoulder, beads of ice in it
bpts = [(0.225, -0.285, 1.085), (0.260, -0.320, 0.960), (0.235, -0.300, 0.800), (0.225, -0.285, 0.640), (0.225, -0.280, 0.540)]
bb, bt = path_bones('braid', bpts, 3, 'chest'); bw = chain_w('braid', 3, 'chest', hold=0.12)
B = bez(bpts, 60)
for k in range(3):
    pts = []
    for i in range(60):
        t = i / 59; ph = t * TAU * 3.2 + k * TAU / 3
        pts.append(B[i] + Vector((math.cos(ph) * 0.024, math.sin(ph * 2) * 0.012, 0)) * (1 - 0.35 * t))
    tube(pts, lambda t: 0.028 * (1 - 0.30 * t), har, n=8, steps=58, bone=bw, up=(0, -1, 0))
for t in (0.30, 0.62):
    p = B[int(t * 59)]; ball(tuple(p + Vector((0, -0.030, 0))), 0.021, ice, n=8, m=6, bone=lambda v, i=0, t=t: bw(v, t))
band(tuple(B[56]), (0.026, 0.026), 0.034, 0.008, tc, bone='sp_braid_2', n=14, team=1)
lock([B[57], B[59] + Vector((0, 0, -0.04)), B[59] + Vector((0.01, 0, -0.11))], 0.030, 0.028, har, up=(0, -1, 0), steps=6, n=8, tip=0.05, bone='sp_braid_2')
# parka: a bell of blue wool, white fur down the front and round the hem, a snow stitch on the chest
T = torso(blu, w=0.190, d=0.155, waist=0.98)
def pk(u, v):
    a = lerp(-PI / 2 + 0.02, 1.5 * PI - 0.02, u); z = lerp(0.960, 0.560, v); w = lerp(0.160, 0.215, smooth(v * 1.9)); d = lerp(0.145, 0.186, smooth(v * 1.9))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
sheet(pk, 36, 10, blu, bone=lambda v, a, b: torso_w(v), su=1.2, sv=0.4, solid=0.020, flip=True)
ch = [('pF', math.radians(300), 2), ('pL', math.radians(20), 2), ('pB', math.radians(90), 2), ('pR', math.radians(160), 2), ('pG', math.radians(240), 2)]
A = (0.590, 0.285, (0.212, 0.186), (0.325, 0.310))
skirt(blu, A[0], A[1], A[2], A[3], arc=(-PI / 2 + 0.05, 1.5 * PI - 0.05), chains=ch, nu=46, nv=8, wav=0.020, waves=8, solid=0.016, curve=0.78)
def hx(a, t, g=0.0):
    q = t ** 0.78; w = 1 + 0.020 * math.sin(a * 8 + 1) * t / lerp(A[2][0], A[3][0], q); e = 2 / 2.2
    return Vector((math.copysign(abs(math.cos(a)) ** e, math.cos(a)) * (lerp(A[2][0], A[3][0], q) * w + g), math.copysign(abs(math.sin(a)) ** e, math.sin(a)) * (lerp(A[2][1], A[3][1], q) * w + g), lerp(A[0], A[1], t)))
def hb(t0):
    def f(v, t):
        a = lerp(-PI / 2 + 0.05, 1.5 * PI - 0.05, t); ds = sorted((abs((a - an + PI) % TAU - PI), nm) for nm, an, _ in ch); k = smooth(1 - ds[0][0] / (ds[0][0] + ds[1][0] + 1e-6))
        return [(f'sp_{ds[0][1]}_{t0}', k), (f'sp_{ds[1][1]}_{t0}', 1 - k)]
    return f
AR = [lerp(-PI / 2 + 0.05, 1.5 * PI - 0.05, i / 72) for i in range(73)]
tube([hx(a, 1.0, 0.010) for a in AR], (0.046, 0.042), fr, n=11, steps=100, up=(0, 0, 1), bone=hb(1), fn=lambda a, t: 1 + 0.07 * math.sin(t * TAU * 34) + 0.05 * math.sin(a * 3))
# a band of pattern above the hem: white strip, blue diamonds
for t, m_, h in ((0.70, wht, 0.020), (0.76, blud, 0.012), (0.64, blud, 0.012)):
    tube([hx(a, t, 0.017) for a in AR], (h, 0.005), m_, n=6, steps=90, up=tuple(Vector((0, 0, 1))), bone=hb(1), pw=4, cap=(1, 1)) if False else skirt(m_, lerp(A[0], A[1], t) + h, lerp(A[0], A[1], t) - h, tuple(lerp(A[2][i], A[3][i], (t - h / (A[0] - A[1])) ** 0.78) + 0.017 for i in (0, 1)), tuple(lerp(A[2][i], A[3][i], (t + h / (A[0] - A[1])) ** 0.78) + 0.017 for i in (0, 1)), arc=(-PI / 2 + 0.12, 1.5 * PI - 0.12), chains=ch, nu=46, nv=1, wav=0.020 * t, waves=8, solid=0.012)
for i in range(18):
    a = -PI / 2 + TAU * (i + 0.5) / 18; p = hx(a, 0.70, 0.034); n_ = Vector((math.cos(a), math.sin(a), 0.25)).normalized()
    ds = sorted((abs((a - an + PI) % TAU - PI), nm) for nm, an, _ in ch)
    ball((0, 0, 0), (0.015, 0.006, 0.015), blud, n=4, m=2, bone=f'sp_{ds[0][1]}_1', M=Matrix.Translation(p) @ Matrix.Rotation(a + PI / 2, 4, 'Z'))
tube([(0, -0.165, 0.935), (0, -0.196, 0.83), (0, -0.206, 0.70), (0, -0.206, 0.58), (0, -0.250, 0.46), (0, -0.318, 0.30)], (0.038, 0.030), fr, n=11, steps=44, up=(0, -1, 0), bone=lambda v, t: torso_w(v), fn=lambda a, t: 1 + 0.07 * math.sin(t * 118) + 0.05 * math.sin(a * 3))
SN = stick(T, (-0.115, -0.3, 0.800), 0.020)
for k in range(3):
    R = SN @ Matrix.Rotation(TAU * k / 6, 4, 'Y')
    tube([(0, -0.004, -0.050), (0, -0.004, 0.050)], 0.0052, wht, n=5, steps=3, bone='chest', M=R)
    for s in (1, -1):
        for q in (1, -1): tube([(0, -0.004, 0.026 * s), (0.015 * q, -0.004, 0.040 * s)], 0.0044, wht, n=5, steps=2, bone='chest', M=R)
CP = stick(T, (0.105, -0.3, 0.815), 0.022)  # the compass
lathe([(0.0, 0.0), (0.036, 0.0), (0.039, 0.006), (0.036, 0.014), (0.029, 0.014), (0.028, 0.010), (0.0, 0.010)], gld, n=20, bone='chest', M=CP @ Matrix.Rotation(PI / 2, 4, 'X'))
lathe([(0.0, 0.0105), (0.028, 0.0105), (0.0, 0.0110)], wht, n=16, bone='chest', M=CP @ Matrix.Rotation(PI / 2, 4, 'X'))
plate([(0, 0.022), (0.006, 0), (0, -0.022), (-0.006, 0)], 0.004, plain('needle', '#b8261c', rgh=0.3), 'chest', M=CP @ Matrix.Translation((0, -0.014, 0)) @ Matrix.Rotation(0.5, 4, 'Y'), seg=1, bevel=0.001)
links([(0.105, -0.185, 0.85), (0.085, -0.17, 0.90), (0.05, -0.175, 0.94)], 0.009, 0.0028, gld, 'chest')
# belt in the side's colour, pouches, furled map
band((0, 0, 0.590), (0.222, 0.196), 0.058, 0.018, tc, bone='hips', n=34, pw=2.2, team=1)
buckle(Matrix.Translation((0, -0.222, 0.590)), 0.080, 0.070, brs, 'hips')
for a, w in ((-0.55, 0.080), (0.5, 0.085), (-2.6, 0.085)):
    pouch(Matrix.Translation((math.cos(a) * 0.240, math.sin(a) * 0.212, 0.560)) @ Matrix.Rotation(a + PI / 2, 4, 'Z'), (w, 0.055, 0.095), lea, 'hips', brs)
# pack: bedroll and a small sled lantern
PB = Matrix.Translation((0, 0.262, 0.760))
box((0, 0, 0), (0.250, 0.130, 0.250), lea, 'chest', bevel=0.040, seg=3, M=PB, puff=0.012)
box((0, 0.005, 0.090), (0.262, 0.140, 0.075), lead, 'chest', bevel=0.026, seg=2, M=PB)
tube([(-0.165, 0.0, 0.160), (0, 0.0, 0.160), (0.165, 0.0, 0.160)], 0.058, blud, n=16, steps=8, bone='chest', M=PB, fn=lambda a, t: 1 + 0.03 * math.sin(a * 6))
for s in (1, -1):
    tube([(math.sin(TAU * i / 16) * 0.0 + 0.085 * s, math.cos(TAU * i / 16) * 0.062, 0.160 + math.sin(TAU * i / 16) * 0.062) for i in range(17)], (0.014, 0.006), lead, n=6, steps=24, bone='chest', M=PB, cap=(0, 0), up=(1, 0, 0))
    ball((0.168 * s, 0, 0.160), (0.010, 0.050, 0.050), wht, n=14, m=8, bone='chest', M=PB)
    tube([(0.10 * s, 0.19, 0.885), (0.145 * s, 0.03, 0.975), (0.150 * s, -0.150, 0.89), (0.170 * s, -0.150, 0.72), (0.185 * s, 0.05, 0.64), (0.115 * s, 0.20, 0.67)], (0.021, 0.009), lead, n=8, steps=26, bone='chest', up=(s, -0.6, 0))
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, blu, r=(0.076, 0.068, 0.060))
    sleeve(s, blu, [(0.0, 0.098), (0.06, 0.098), (0.13, 0.092), (0.20, 0.088), (0.262, 0.094)], n=20, fn=lambda a, t: 1 + 0.03 * math.sin(a * 5 + t * 9))
    band((0, 0, -0.190), (0.094, 0.094), 0.026, 0.007, wht, bone='fore' + L, M=armM(s), flip=s < 0, n=20)
    tube([(math.cos(TAU * i / 24) * 0.092, math.sin(TAU * i / 24) * 0.092, -0.272) for i in range(25)], (0.034, 0.034), fr, n=10, steps=44, up=(0, 0, 1), bone='fore' + L, M=armM(s), flip=s < 0, cap=(0, 0), fn=lambda a, t: 1 + 0.07 * math.sin(t * TAU * 16) + 0.05 * math.sin(a * 3))
    fist(s, lea, size=1.12)
    leg(s, blud, r=(0.104, 0.092, 0.080))
    boot(s, lea, plain('sole', '#2a201a', rgh=0.85), h=0.235, w=0.088, lg=0.146)
    tube([(HIP.x * s + math.cos(TAU * i / 24) * 0.096, 0.004 + math.sin(TAU * i / 24) * 0.100, 0.236) for i in range(25)], (0.038, 0.034), fr, n=10, steps=44, up=(0, 0, 1), bone='shin' + L, cap=(0, 0), fn=lambda a, t: 1 + 0.07 * math.sin(t * TAU * 16))
    for i in range(3):
        band((HIP.x * s, 0.0, 0.130 + i * 0.030), (0.086, 0.092), 0.010, 0.006, tc if i == 1 else lead, bone='shin' + L, n=18, tilt=Matrix.Rotation(0.18 * (-1) ** i, 4, 'Y'), team=1 if i == 1 else 0)
# the staff: driftwood bound in hide, a fist of old ice at the head with a splinter floating in it
W = weap(-1, k=1.0)
tube([(0, 0.0, -0.62), (0.010, 0.008, -0.30), (-0.006, 0.0, 0.0), (0.008, -0.006, 0.36), (0, 0, 0.62)], lambda t: 0.0205 * (1 + 0.10 * math.sin(t * 17) + 0.12 * t), wd, n=11, steps=36, bone='weapR', M=W)
for z in (-0.07, -0.035, 0.0, 0.035, 0.07): band((0, 0, z), (0.020, 0.020), 0.034, 0.007, lea, bone='weapR', n=12, M=W)
for k in range(5):
    a = TAU * k / 5
    tube([(math.cos(a) * 0.016, math.sin(a) * 0.016, 0.55), (math.cos(a) * 0.060, math.sin(a) * 0.060, 0.635), (math.cos(a) * 0.078, math.sin(a) * 0.078, 0.735), (math.cos(a) * 0.050, math.sin(a) * 0.050, 0.82)], lambda t: 0.0135 * (1 - 0.6 * t), wd, n=7, steps=12, bone='weapR', M=W)
shard(W @ Matrix.Translation((0, 0, 0.625)), 0.44, 0.066, 'weapR', n=7, tip=0.42)
for k, (a, L, r, tl, z) in enumerate(((0.4, 0.27, 0.036, 0.42, 0.64), (2.5, 0.23, 0.032, 0.52, 0.65), (4.5, 0.25, 0.034, 0.46, 0.63), (1.5, 0.16, 0.026, 0.75, 0.62), (3.5, 0.15, 0.024, 0.80, 0.62))):
    shard(W @ Matrix.Translation((0, 0, z)) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(tl, 4, 'Y'), L, r, 'weapR')
for k in range(3):
    a = TAU * k / 3 + 0.5
    shard(W @ Matrix.Translation((math.cos(a) * 0.024, math.sin(a) * 0.024, 0.50 - 0.03 * k)) @ Matrix.Rotation(PI - 0.15, 4, 'X'), 0.10 + 0.03 * k, 0.012, 'weapR')
band((0, 0, 0.545), (0.022, 0.022), 0.05, 0.010, tc, bone='weapR', n=14, M=W, team=1)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
done('rime', [weap_bone(-1)] + bb + cb, {**bt, **tp})
