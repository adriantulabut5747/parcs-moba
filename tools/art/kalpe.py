from wear import *
# Kalpe, the Wandering Blade: wide straw hat with a gold tip, black mask, a torn navy coat, red and gold sash.
sc = reset()
skn = skin('skin', '#e2a878', '#c9694a')
navy = cloth('navy', '#223a63', '#101c36', wear=0.5, folds=1.3)
dark = cloth('dark', '#17181d', '#0a0b0f', wear=0.3)
red = cloth('red', '#b3231c', '#5e0f0d', wear=0.45, folds=0.8)
lea = leather('lea', '#2c1d15', wearcol='#8a6240')
gld = gold()
stl = metal('steel', '#dfe5ee', rgh=0.16, grime=0.25, dent=0.15)
iron = metal('iron', '#3b3d43', rgh=0.42)
hat = straw('straw', '#3d3228', '#0f0b08', wearcol='#a8875a')
wrap = cloth('wrap', '#d8d2c2', '#8d8674', weave=300, wear=0.2)
hr = hair('hair', '#0c0a0b', '#2c2526')

head(skn)
eyes(z=1.325)
neck(dark)
face_mask(dark, wrap=0.5)
# hair at the back under the hat, and two locks by the face
cap(hr, grow=1.045, edge=lambda a: 0.60 if math.sin(a) > -0.35 else 0.36, nv=10, fn=lambda d, u, v: 1 - 0.09 * smooth((d.z - 0.45) / 0.3))
for s in (1, -1):
    lock([(0.33 * s, -0.17, 1.50), (0.40 * s, -0.20, 1.36), (0.395 * s, -0.21, 1.20)], 0.055, 0.03, hr, up=(s, -0.3, 0))
for i in range(9):
    a = math.radians(lerp(20, 160, i / 8))
    x, y = math.cos(a), math.sin(a)
    lock([(x * 0.37, y * 0.36, 1.38), (x * 0.42, y * 0.42, 1.22), (x * 0.36, y * 0.37, 1.07 - 0.03 * (i % 2))], 0.075, 0.035, hr, up=(x, y, 0))
# the ponytail
ht = [(0, 0.38, 1.30), (0, 0.50, 1.24), (0.01, 0.54, 1.05), (0.0, 0.50, 0.82)]
b1, t1 = path_bones('hair', ht, 2, 'head')
lock(ht, 0.075, 0.06, hr, steps=12, up=(0, -1, 0), bone=chain_w('hair', 2, 'head'))
band((0, 0.445, 1.272), (0.045, 0.045), 0.03, 0.012, red, bone='head', tilt=Matrix.Rotation(-1.1, 4, 'X'))

# the hat
H = Matrix.Translation((0, 0.03, 1.525)) @ Matrix.Rotation(math.radians(-9), 4, 'X') @ Matrix.Diagonal((0.9, 0.9, 0.95, 1))
prof = [(0.60, -0.035), (0.605, -0.022), (0.59, -0.004), (0.50, 0.045), (0.38, 0.120), (0.26, 0.202), (0.15, 0.285), (0.06, 0.345), (0.0, 0.365)]
lathe(prof, hat, n=40, bone='head', M=H, fn=lambda a, t: (1 + 0.006 * math.sin(a * 11), 0.006 * math.sin(a * 5 + 1) * (1 - t)))
lathe([(0.0, 0.33), (0.06, 0.31), (0.15, 0.25), (0.26, 0.17), (0.38, 0.088), (0.50, 0.018), (0.60, -0.035)], hat, n=40, bone='head', M=H)
tube([(math.cos(TAU * i / 32) * 0.60, math.sin(TAU * i / 32) * 0.60, -0.027) for i in range(33)], 0.0135, lea, n=7, steps=48, bone='head', cap=(0, 0), M=H, up=(0, 0, 1))
lathe([(0.115, 0.300), (0.118, 0.311), (0.10, 0.325), (0.055, 0.362), (0.028, 0.392), (0.013, 0.43), (0.0, 0.436)], gld, n=20, bone='head', M=H)
for r, z in ((0.44, 0.087), (0.30, 0.18)):
    tube([(math.cos(TAU * i / 32) * r, math.sin(TAU * i / 32) * r, z) for i in range(33)], 0.0075, red, n=6, steps=44, bone='head', cap=(0, 0), M=H, up=(0, 0, 1))
# chin cords with a red tassel
for s in (1, -1):
    tube([(0.36 * s, -0.03, 1.47), (0.425 * s, -0.10, 1.30), (0.31 * s, -0.24, 1.08), (0.09 * s, -0.30, 0.995)], 0.009, red, n=6, steps=12, bone='head')
ball((0, -0.305, 0.985), 0.02, gld, n=10, m=6, bone='head')
lathe([(0.0, -0.10), (0.022, -0.10), (0.017, -0.05), (0.012, -0.01), (0.0, 0.0)], red, n=10, bone='head', c=(0, -0.305, 0.972))

# body
T = torso(dark, w=0.18, d=0.14)
# coat body: crossed over the chest
def coat_b(u, v):
    a = lerp(-PI / 2 + 0.30, 1.5 * PI - 0.05, u)
    z = lerp(0.955, 0.56, v)
    w = lerp(0.150, 0.205, smooth(v * 2.2)) * lerp(1, 0.93, smooth((v - 0.5) * 2))
    d = lerp(0.128, 0.165, smooth(v * 2)) * lerp(1, 0.95, smooth((v - 0.5) * 2))
    return Vector((math.cos(a) * w, math.sin(a) * d + 0.002, z))
C = sheet(coat_b, 34, 10, navy, bone=lambda v, a, b: torso_w(v), su=1.2, sv=0.4, solid=0.016, flip=True, team=0)
def lapel(s):
    def f(u, v):
        p = bez([(0.115 * s, -0.095, 0.955), (0.075 * s, -0.165, 0.84), (-0.035 * s, -0.178, 0.68), (-0.075 * s, -0.17, 0.60)], 13)
        q = p[min(12, int(round(v * 12)))]
        return q + Vector(((u - 0.5) * 0.062 * s, -0.012 - 0.012 * math.sin(u * PI), 0.01 * u))
    return f
for s in (-1, 1):
    sheet(lapel(s), 3, 12, red if s > 0 else navy, bone=lambda v, a, b: torso_w(v), su=0.06, sv=0.4, solid=0.012, flip=s > 0)
scarf(dark, z=0.975, r=(0.15, 0.145), fat=0.06, turns=2)
# torn coat tails on springs
ch = [('tL', math.radians(35), 2), ('tB', math.radians(90), 2), ('tR', math.radians(145), 2)]
A = (0.60, 0.17, (0.195, 0.155), (0.33, 0.30))
skirt(navy, A[0], A[1], A[2], A[3], arc=(math.radians(-22), math.radians(202)), chains=ch, nu=30, nv=8, ragged=0.30, wav=0.028, waves=6, seed=5)
skirt(red, A[0] - 0.005, A[1] + 0.05, (0.186, 0.146), (0.312, 0.282), arc=(math.radians(-18), math.radians(198)), chains=ch, nu=24, nv=6, ragged=0.30, wav=0.026, waves=6, seed=5, solid=0.006)
cb = chain_bones(ch, *A)
tp = tips(ch, A[1], A[3])
# sash
for i, z in enumerate((0.575, 0.612, 0.648)):
    band((0, 0, z), (0.192 + 0.004 * (i % 2), 0.158 + 0.004 * (i % 2)), 0.044, 0.018, red if i != 1 else red, bone='hips' if i < 2 else 'spine', n=28, pw=2.3, team=1)
band((0, 0, 0.612), (0.212, 0.178), 0.012, 0.006, gld, bone='hips', n=28, pw=2.3)
sh = [(0.10, -0.195, 0.61), (0.115, -0.225, 0.52), (0.12, -0.225, 0.42), (0.13, -0.215, 0.30)]
b2, t2 = path_bones('sash', sh, 2, 'hips')
strip(sh, 0.075, 0.014, red, chain_w('sash', 2, 'hips'), n=9, up=(0, -1, 0), team=1, end=lambda t: 1 + 0.25 * t)
strip([(0.065, -0.2, 0.61), (0.06, -0.225, 0.53), (0.055, -0.222, 0.43)], 0.06, 0.014, red, chain_w('sash', 2, 'hips'), n=7, up=(0, -1, 0), team=1)
ball((0.09, -0.2, 0.612), (0.042, 0.03, 0.036), red, n=12, m=8, bone='hips', team=1)
links([(-0.19, -0.09, 0.60), (-0.14, -0.19, 0.50), (-0.03, -0.215, 0.505), (0.05, -0.2, 0.585)], 0.017, 0.0048, iron, 'hips')
# scabbard at the left hip, worn low and pointing back
SM = Matrix.Translation((0.225, -0.06, 0.60)) @ Matrix.Rotation(math.radians(24), 4, 'X') @ Matrix.Rotation(math.radians(-10), 4, 'Z')
tube([(0, -0.02, 0), (0, 0.3, 0.004), (0, 0.72, 0.045)], (0.0185, 0.027), plain('lac', '#0d0d10', rgh=0.2, wear=0.7, wearcol='#8a2018'), n=12, steps=12, up=(0, 0, 1), pw=2.6, bone='hips', M=SM)
for y in (-0.02, 0.10, 0.17, 0.70):
    lathe([(0.0, -0.014), (0.026, -0.014), (0.03, -0.008), (0.03, 0.008), (0.026, 0.014), (0.0, 0.014)], gld, n=14, bone='hips', M=SM @ Matrix.Translation((0, y, 0.043 * (max(0, y) / 0.72) ** 1.8)) @ Matrix.Rotation(PI / 2, 4, 'X'))
# arms: loose sleeves, wrapped forearms
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    arm(s, dark, r=(0.058, 0.05, 0.046))
    loft([dict(p=(0, 0, 0.055), r=0.03), dict(p=(0, 0, 0.035), r=0.072), dict(p=(0, 0, -0.03), r=0.083), dict(p=(0, 0, -0.10), r=0.082), dict(p=(0, 0, -0.17), r=0.092), dict(p=(0, 0, -0.225), r=0.108), dict(p=(0, 0, -0.227), r=0.098), dict(p=(0, 0, -0.17), r=0.07)], navy, n=16, bone=arm_w(L), M=armM(s), flip=s < 0, cap=(1, 0), fn=lambda a, t: 1 + 0.035 * math.sin(a * 5 + t * 6))
    band((0, 0, -0.217), (0.103, 0.103), 0.022, 0.008, red, bone='fore' + L, M=armM(s), flip=s < 0, n=16)
    for i in range(5):
        band((0, 0, -0.238 - i * 0.022), (0.047 - i * 0.0012,) * 2, 0.026, 0.008, wrap, bone='fore' + L, M=armM(s) @ Matrix.Rotation(0.18 * (-1) ** i, 4, 'X'), flip=s < 0, n=12)
    fist(s, dark)
    pauldron(s, iron, n=3, r=0.105, trim=gld if s > 0 else None, studs=gld)
# legs: wide trousers gathered into wrapped shins, split-toe boots
for s in (1, -1):
    L = 'L' if s > 0 else 'R'
    leg(s, dark, r=(0.108, 0.108, 0.062), puff=lambda t: 1 + 0.16 * math.sin(clamp((t - 0.1) / 0.62) * PI))
    for i in range(5):
        band((HIP.x * s, 0, 0.118 + i * 0.026), (0.066 + 0.003 * i,) * 2, 0.03, 0.008, wrap, bone='shin' + L, tilt=Matrix.Rotation(0.16 * (-1) ** i, 4, 'X'), n=14)
    boot(s, lea, plain('sole', '#15110e', rgh=0.8), h=0.135, w=0.074, lg=0.128)
    # shin plate
    def sp(u, v, s=s):
        a = lerp(-0.95, 0.95, u)
        r = 0.092 - 0.012 * v
        return Vector((HIP.x * s + math.sin(a) * r, -math.cos(a) * r - 0.006, lerp(0.285 + 0.02 * math.cos(a * 1.6), 0.13, v)))
    sheet(sp, 8, 4, iron, bone='shin' + L, su=0.17, sv=0.15, solid=0.01, bevel=0.003, seg=1, flip=True)
    tube([sp(0.5, i / 5) + Vector((0, -0.012, 0)) for i in range(6)], (0.008, 0.007), gld, n=6, steps=8, bone='shin' + L)
# the blade
katana(weap(-1, dy=0.01, k=1.22), 'weapR', stl, wrap, gld, flip=True)
# bangs in the hat's shadow
for i in range(7):
    x = (i - 3) * 0.088
    lock([(x * 0.9, -0.30, 1.585), (x * 1.08, -0.375 + abs(x) * 0.28, 1.50), (x * 1.15 + 0.02, -0.375 + abs(x) * 0.3, 1.415 + 0.025 * ((i * 7) % 3))], 0.058, 0.02, hr, up=(0, -1, 0), steps=7)
done('kalpe', [weap_bone(-1)] + b1 + b2 + cb, {**t1, **t2, **tp})
