from wear import *
# Bourbon, the Titan: an old man of the mountain. Bald, liver-spotted, a white beard with moss in it, a jade stone in his brow, fists of rock.
reset()
skn = skin('skin', '#d8a98a', '#c0604a', spots=0.75, spotcol='#8a5a3e')
wht = hair('white', '#8f8c7f', '#efece0', strands=240, sheen=0.2, rgh=0.6)
robe = cloth('robe', '#5e4229', '#2f1f12', wear=0.5, folds=1.8, weave=180)
under = cloth('under', '#b8a27a', '#7a6642', wear=0.4, folds=1.4, weave=170)
moss = fur('moss', '#1f3312', '#86a53c', scale=0.7)
mossd = fur('mossd', '#16240d', '#5e7a2a', scale=0.7)
rock = stone('rock', '#8d877b', '#403b33', moss=('#5f7d2c', 0.45), scale=3.2, crack=0.9, wearcol='#c9c2b2')
rockg = stone('rockg', '#7f796d', '#38332c', scale=3.6, crack=1.2, glow='#6dff9a', wearcol='#c9c2b2')
lf = plain('leaf', '#4f7a26', rgh=0.7, wear=0.2)
lf2 = plain('leaf2', '#7ea03a', rgh=0.7)
rp = rope_mat('rope', '#a98a58', '#4a3518')
tc = cloth('tc', '#c4c4c4', '#6a6a6a', wear=0.4)
gld = gold()
jade = lensmat('jade', '#0b6b3a', '#7dffb0', emi=0.55, r=0.06, c=(0, -0.375, 1.555))
stm = plain('stem', '#e8dcc0', rgh=0.7); rcap = plain('rcap', '#c2271c', rgh=0.3); wcap = plain('wcap', '#efe6d2', rgh=0.4); spt = plain('spt', '#fff6e4', rgh=0.6)
lea = leather('lea', '#4a3020')

H = head(skn)
eyes(z=1.30, size=(0.036, 0.056))
neck(skn)
# nose, bags, ears hinted by the hair
ball((0, -0.405, 1.235), (0.046, 0.05, 0.042), skn, n=14, m=9)
for s in (1, -1):
    ball((0.034 * s, -0.388, 1.222), (0.026, 0.03, 0.024), skn, n=10, m=7)
# jade set in his brow
J = Matrix.Translation((0, -0.337, 1.552)) @ Matrix.Rotation(-0.50, 4, 'X')
ball((0, 0, 0), (0.046, 0.024, 0.058), jade, n=20, m=12, M=J)
lathe([(0.044, -0.008), (0.056, -0.008), (0.060, 0.004), (0.054, 0.013), (0.046, 0.012)], gld, n=26, bone='head', M=J @ Matrix.Diagonal((1, 1, 1.25, 1)) @ Matrix.Rotation(PI / 2, 4, 'X'))
tube([(math.cos(a * 0.62) * 0.0052 * a * 0.62, -0.0245 + 0.00018 * a * a, math.sin(a * 0.62) * 0.0066 * a * 0.62) for a in range(1, 13)], 0.0028, gld, n=5, steps=28, bone='head', M=J)
# great brows, combed outward
def onface(x, z, d=0.0):
    return Vector((x, -HEAD_R[1] * math.sqrt(max(0.02, 1 - (x / HEAD_R[0]) ** 2 - ((z - HEAD_C.z) / HEAD_R[2]) ** 2)) - d, z))
for s in (1, -1):
    for i, (x0, z0, x1, z1, x2, z2, w) in enumerate(((0.04, 1.392, 0.10, 1.425, 0.185, 1.402, 0.05), (0.085, 1.405, 0.155, 1.432, 0.235, 1.385, 0.054), (0.135, 1.408, 0.205, 1.415, 0.272, 1.335, 0.046), (0.05, 1.383, 0.125, 1.402, 0.205, 1.372, 0.044))):
        lock([onface(x0 * s, z0, -0.004), onface(x1 * s, z1, 0.030 + 0.004 * i), onface(x2 * s, z2, 0.036)], w, 0.034, wht, up=(0, -1, 0.2), steps=12, n=10, tip=0.12)
# fringe of hair round the sides and back
rn = random.Random(5)
for row, (z, rr, l, n) in enumerate(((1.42, 0.375, 0.24, 13), (1.34, 0.388, 0.30, 12))):
    for i in range(n):
        a = math.radians(lerp(-30, 210, (i + rn.uniform(-0.2, 0.2) * (0 < i < n - 1)) / (n - 1)))
        sw = 0.10 * math.cos(a) + rn.uniform(-0.08, 0.08)  # swept back, no two alike
        x, y = math.cos(a), math.sin(a); x2, y2 = math.cos(a + sw), math.sin(a + sw)
        k = rn.uniform(0.85, 1.25)
        lock([(x * rr * 0.97, y * rr * 0.95, z), (x * (rr + 0.045), y * (rr + 0.03), z - l * 0.4 * k), (x2 * (rr + 0.05), y2 * (rr + 0.04), z - l * 0.75 * k), (x2 * (rr + 0.085), y2 * (rr + 0.07), z - l * k)], 0.105, 0.04, wht, up=(x, y, 0.2), steps=9, n=8, tip=0.05)
# moustache
for s in (1, -1):
    for j in range(2):
        lock([(0.012 * s, -0.40, 1.185 - 0.012 * j), (0.085 * s, -0.425 + 0.01 * j, 1.165 - 0.02 * j), (0.175 * s, -0.37, 1.09 - 0.03 * j), (0.205 * s, -0.33, 1.00 - 0.04 * j)], 0.062, 0.042, wht, up=(0, -1, 0.2), steps=11, n=8)
# beard: three layers of locks down to his belt, on springs
bp = [(0, -0.36, 1.10), (0, -0.375, 0.92), (0, -0.36, 0.74), (0, -0.33, 0.58)]
b1, t1 = path_bones('beard', bp, 3, 'head')
bw = chain_w('beard', 3, 'head', hold=0.2)
for lay, (n, w, y0, ln, sp) in enumerate(((7, 0.21, -0.335, 0.52, 0.10), (6, 0.17, -0.36, 0.46, 0.08), (5, 0.125, -0.385, 0.38, 0.06))):
    for i in range(n):
        t = (i / (n - 1) - 0.5) * 2
        x = t * w
        yy = y0 + abs(t) ** 2 * 0.10
        l = ln * (1 - 0.42 * abs(t) ** 1.6) + rn.random() * 0.02
        lock([(x, yy + 0.02, 1.155 - 0.02 * abs(t)), (x * 0.98, yy - 0.025, 1.155 - l * 0.35), (x * 0.66, yy - 0.015, 1.155 - l * 0.7), (x * 0.18, yy + 0.02, 1.15 - l)], 0.085, 0.05, wht, up=(0, -1, 0), steps=12, n=8, bone=lambda v, t2: bw(v, clamp((1.10 - v.z) / 0.52)))
band((0, -0.345, 0.665), (0.032, 0.028), 0.036, 0.012, rockg, bone='sp_beard_2', n=14)
for i, (x, z) in enumerate(((0.09, 1.02), (-0.075, 0.93), (0.03, 0.86), (-0.12, 1.06))):
    ball((x, -0.40, z), (0.035, 0.02, 0.045), moss, n=9, m=6, bone=lambda v, i: bw(v, clamp((1.10 - v.z) / 0.52)), fn=lambda d: 1 + 0.15 * math.sin(d.x * 9 + d.z * 7))
# a tuft of moss and a mushroom on the crown
for x, y, r in ((0.07, 0.05, 0.10), (0.15, 0.10, 0.075), (-0.02, 0.13, 0.085)):
    z = HEAD_C.z + HEAD_R[2] * math.sqrt(1 - (x / HEAD_R[0]) ** 2 - (y / HEAD_R[1]) ** 2)
    ball((x, y, z - 0.012), (r, r, 0.034), moss, n=14, m=8, fn=lambda d: 1 + 0.10 * math.sin(d.x * 9) * math.sin(d.y * 8))
mushroom(Matrix.Translation((0.075, 0.06, 1.745)) @ Matrix.Rotation(0.2, 4, 'Y'), 0.11, 0.062, stm, rcap, spt, 'head')
mushroom(Matrix.Translation((0.155, 0.10, 1.69)) @ Matrix.Rotation(0.5, 4, 'Y'), 0.065, 0.036, stm, wcap, None, 'head')
fern(Matrix.Translation((-0.01, 0.14, 1.72)) @ Matrix.Rotation(PI, 4, 'Z'), 0.18, 0.055, lf, 'head', n=7)
# body
T = torso(robe, w=0.205, d=0.168, waist=1.0)
def rb(u, v):  # crossed robe front
    a = lerp(-PI / 2 + 0.24, 1.5 * PI - 0.05, u)
    z = lerp(0.955, 0.56, v)
    w = lerp(0.165, 0.232, smooth(v * 2))
    d = lerp(0.142, 0.196, smooth(v * 2))
    return Vector((math.cos(a) * w, math.sin(a) * d, z))
sheet(rb, 30, 8, robe, bone=lambda v, a, b: torso_w(v), su=1.2, sv=0.4, solid=0.02, flip=True)
ch = [('rF', math.radians(270), 2), ('rL', math.radians(0), 2), ('rBL', math.radians(60), 2), ('rBR', math.radians(120), 2), ('rR', math.radians(180), 2)]
A = (0.60, 0.13, (0.226, 0.192), (0.325, 0.30))
skirt(robe, A[0], A[1], A[2], A[3], chains=ch, nu=44, nv=9, ragged=0.10, wav=0.045, waves=9, seed=4, solid=0.018)
skirt(under, A[0] - 0.02, 0.095, (0.205, 0.172), (0.29, 0.265), chains=ch, nu=34, nv=6, ragged=0.10, wav=0.04, waves=9, seed=8, solid=0.01)
cb = chain_bones(ch, *A); tp = tips(ch, A[1], A[3])
# belt: rope over a sash of the side's colour
band((0, 0, 0.60), (0.226, 0.192), 0.10, 0.014, tc, bone='hips', n=32, team=1)
for q in (0.565, 0.635):
    band((0, 0, q), (0.232, 0.198), 0.012, 0.016, gld, bone='hips', n=32)
for z in (0.588, 0.612):
    tube([(math.cos(TAU * i / 32) * 0.252, math.sin(TAU * i / 32) * 0.217, z) for i in range(33)], 0.0135, rp, n=8, steps=60, up=(0, 0, 1), bone='hips', cap=(0, 0))
bs, ts = path_bones('rope', [(0.09, -0.225, 0.59), (0.10, -0.27, 0.45), (0.105, -0.285, 0.30)], 2, 'hips')
for dx, l in ((0.0, 0.30), (0.035, 0.24)):
    tube([(0.09 + dx, -0.215, 0.60), (0.10 + dx, -0.27, 0.60 - l * 0.45), (0.105 + dx, -0.285, 0.60 - l)], 0.012, rp, n=7, steps=10, bone=chain_w('rope', 2, 'hips'))
    ball((0.105 + dx, -0.285, 0.60 - l - 0.012), 0.022, rock, n=9, m=6, bone='sp_rope_1')
# mantle of living moss: lumps, ferns, hanging lichen
def mw(v, *a):
    k = smooth((abs(v.x) - 0.15) / 0.14) * 0.5
    return [('chest', 1 - k), ('arm' + ('L' if v.x > 0 else 'R'), k)]
yoke(mossd, z0=0.985, z1=0.77, r0=(0.16, 0.152), r1=(0.315, 0.262), wav=0.05, waves=7, solid=0.03, rag=0.12)
for i in range(26):
    a = TAU * i / 26 + rn.uniform(-0.08, 0.08)
    if abs(a - 1.5 * PI) < 0.42: continue
    r = rn.uniform(0.62, 1.0)
    x, y = math.cos(a) * 0.29 * r, math.sin(a) * 0.235 * r
    ball((x, y, 0.965 - 0.12 * r ** 2 + 0.01), (rn.uniform(0.05, 0.075), rn.uniform(0.045, 0.065), rn.uniform(0.03, 0.045)), moss, n=11, m=7, bone=mw, fn=lambda d, p=i: 1 + 0.10 * math.sin(d.x * 8 + p) * math.sin(d.y * 9))
for i in range(22):
    a = TAU * i / 22
    x, y = math.cos(a) * 0.318, math.sin(a) * 0.265
    if abs(a - 1.5 * PI) < 0.35: continue
    l = rn.uniform(0.09, 0.17)
    tube([(x, y, 0.80), (x * 1.03, y * 1.03, 0.80 - l * 0.5), (x * 1.0, y * 1.0, 0.80 - l)], lambda t: (0.015 * (1 - 0.8 * t), 0.006), mossd, n=5, steps=6, bone=mw, up=(x, y, 0))
for i, a in enumerate((0.35, 0.8, 1.3, 1.85, 2.35, 2.8, 5.6, 3.8)):
    x, y = math.cos(a) * 0.21, math.sin(a) * 0.17
    fern(Matrix.Translation((x, y, 0.93)) @ Matrix.Rotation(a + PI / 2, 4, 'Z') @ Matrix.Rotation(0.75, 4, 'X'), 0.23, 0.07, lf if i % 2 else lf2, mw, n=8)
mushroom(Matrix.Translation((0.255, -0.03, 0.90)) @ Matrix.Rotation(0.35, 4, 'Y'), 0.10, 0.058, stm, rcap, spt, 'armL')
mushroom(Matrix.Translation((0.225, -0.10, 0.905)) @ Matrix.Rotation(0.3, 4, 'Y'), 0.06, 0.034, stm, wcap, None, 'chest')
mushroom(Matrix.Translation((-0.23, 0.05, 0.92)) @ Matrix.Rotation(-0.3, 4, 'Y'), 0.075, 0.042, stm, wcap, None, 'armR')
# boulder shoulder on the right
def bld(seed, k=0.16):
    r2 = random.Random(seed)
    ph = [r2.uniform(0, 9) for _ in range(6)]
    def f(d):
        n = noise.noise(d * 1.6 + Vector(ph[:3])) * k * 1.7 + noise.noise(d * 4 + Vector(ph[3:])) * k * 0.55
        q = max(abs(d.x), abs(d.y), abs(d.z))
        return 1 + n + (q - 0.75) * 0.0 - 0.22 * (q - 0.6)
    return f
ball(armM(-1) @ Vector((0.03, 0, 0.02)), (0.135, 0.135, 0.115), rock, n=22, m=14, bone=lambda v, i: [('chest', 0.35), ('armR', 0.65)], fn=bld(3), angle=35)
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, skn, r=(0.07, 0.062, 0.056))
    sleeve(s, robe, [(0.0, 0.09), (0.06, 0.096), (0.14, 0.108), (0.2, 0.125), (0.235, 0.136)], fn=lambda a, t: 1 + 0.045 * math.sin(a * 5 + t * 7), n=20)
    # fists of stone: a big block, knuckle rocks, plates climbing the wrist
    M = hand_m(s)
    ball((0, 0, -0.022), (0.118, 0.128, 0.115), rockg, n=22, m=14, bone='hand' + L, M=M, flip=s < 0, fn=bld(11 if s > 0 else 12, 0.12), angle=35)
    for i, y in enumerate((-0.084, -0.028, 0.028, 0.084)):
        ball((-0.012, y, -0.112 + 0.012 * abs(i - 1.5)), (0.046, 0.034, 0.04), rock, n=11, m=8, bone='hand' + L, M=M, flip=s < 0, fn=bld(20 + i, 0.14), angle=35)
    ball((-0.075, -0.075, -0.03), (0.04, 0.05, 0.045), rock, n=11, m=8, bone='hand' + L, M=M, flip=s < 0, fn=bld(31, 0.14), angle=35)
    for i in range(6):
        a = TAU * i / 6 + 0.3
        ball((math.cos(a) * 0.086, math.sin(a) * 0.086, 0.082), (0.045, 0.045, 0.052), rock, n=10, m=7, bone='fore' + L, M=M, flip=s < 0, fn=bld(40 + i, 0.16), angle=35)
    # bare old feet in stone sandals
    leg(s, skn, r=(0.09, 0.075, 0.055), top=0.45)
    x = HIP.x * s
    ball((x, -0.055, 0.062), (0.066, 0.115, 0.05), skn, n=14, m=9, bone='foot' + L)
    for i in range(5):
        ball((x + (i - 2) * 0.026, -0.155 + abs(i - 1.4) * 0.012, 0.05), (0.0165, 0.026, 0.019), skn, n=8, m=6, bone='foot' + L)
    ball((x, -0.05, 0.018), (0.098, 0.155, 0.035), rock, n=18, m=8, bone='foot' + L, fn=bld(50 + s, 0.1), angle=35)
    for y, z in ((-0.115, 0.075), (-0.03, 0.105)):
        tube([(x - 0.085, y, 0.03), (x - 0.05, y - 0.005, z + 0.012), (x, y - 0.01, z + 0.028), (x + 0.05, y - 0.005, z + 0.012), (x + 0.085, y, 0.03)], (0.016, 0.009), lea, n=7, steps=12, up=(0, 0, 1), bone='foot' + L)
    ball((x + 0.07 * s, 0.03, 0.05), (0.035, 0.05, 0.02), moss, n=9, m=6, bone='foot' + L)
done('bourbon', b1 + bs + cb, {**t1, **ts, **tp})
