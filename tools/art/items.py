"""Every shop item, modelled small and photographed under studio light.  python items.py [names...|shard i/n]  -> /tmp/work/ic/<id>.png (cut out)"""
import sys, os, math, random
import kit
from kit import *
from wear import *
from mapkit import shard as _shard, leafage, curl
from mae import umbrella
for _o in list(bpy.data.objects): bpy.data.objects.remove(_o, do_unlink=True)
PARTS.clear(); kit.BASE_BONES.clear()
OUTD = '/tmp/work/ic'; os.makedirs(OUTD, exist_ok=True)
rn = random.Random(3); B = dict(bone='hips')
I4 = Matrix.Identity(4); RX = lambda d: Matrix.Rotation(math.radians(d), 4, 'X'); RY = lambda d: Matrix.Rotation(math.radians(d), 4, 'Y'); RZ = lambda d: Matrix.Rotation(math.radians(d), 4, 'Z'); Tr = lambda *a: Matrix.Translation(Vector(a)); SC = lambda k: Matrix.Scale(k, 4)
stl = metal('i_steel', '#cfd6de', rgh=0.20); irn = metal('i_iron', '#4a4e57', rgh=0.38, wear=0.95); drk = metal('i_dark', '#23252c', rgh=0.30, wear=0.8, wearcol='#9aa4b4'); brz = metal('i_bronze', '#a5682f', rgh=0.32, wearcol='#f0c27a'); slv = metal('i_silver', '#e6eaf0', rgh=0.14)
gd = gold('i_gold'); wd = wood('i_wood', '#8a5b34', '#4a2f1a'); wdk = wood('i_woodk', '#4c301d', '#22140c', wearcol='#8a6238'); bark = wood('i_bark', '#6b4a2e', '#2c1c10', scale=1.6, wearcol='#a07a4e')
le = leather('i_lea', '#7a4a28'); lek = leather('i_leak', '#33231c'); leb = leather('i_leab', '#2f4a63'); ler = leather('i_lear', '#8c2a1c'); leg_ = leather('i_leag', '#3f5a34')
rp = rope_mat('i_rope', '#d2b682', '#66502f'); red = cloth('i_red', '#b3241c', '#6a0f0c', wear=0.3); blu = cloth('i_blue', '#28508a', '#14294c', wear=0.3); tel = cloth('i_teal', '#1f6e72', '#0e3639', wear=0.3); crm = cloth('i_cream', '#eadcc0', '#b9a582', wear=0.3); dusk = cloth('i_dusk', '#c5603f', '#6a2f36', wear=0.2); wool = cloth('i_wool', '#efe6d4', '#b8a88c', weave=90, wear=0.5)
bone = plain('i_bone', '#ece0c6', rgh=0.42, wear=0.5, wearcol='#fffaf0', bump=0.6); boned = plain('i_boned', '#8c7a5c', rgh=0.6); blk = plain('i_black', '#121015', rgh=0.35, bump=0.5); parch = plain('i_parch', '#e8d3a2', rgh=0.78, wear=0.7, wearcol='#fff1cf', bump=0.8); inkm = plain('i_ink', '#23180f', rgh=0.6)
rock = stone('i_rock', '#8f867a', '#3c362e'); rockd = stone('i_rockd', '#5d5a58', '#262320'); leafm = plain('i_leaf', '#5f9a32', rgh=0.5, wear=0.4); thorn = plain('i_thorn', '#4c6a2c', rgh=0.5, wear=0.5, wearcol='#b4c878')


def gem(name, col, emi=0.35, rough=0.03, trans=0.75):
    if name in kit.MATS: return kit.MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; c = (*srgb(col)[:3], 1)
    b.inputs['Base Color'].default_value = c; b.inputs['Roughness'].default_value = rough; b.inputs['Transmission Weight'].default_value = trans; b.inputs['IOR'].default_value = 1.5
    b.inputs['Emission Color'].default_value = c; b.inputs['Emission Strength'].default_value = emi; b.inputs['Coat Weight'].default_value = 1.0
    kit.MATS[name] = m; return m


ruby = gem('g_ruby', '#e01828', 0.55); saph = gem('g_saph', '#1c6cf0', 0.6); emer = gem('g_emer', '#22c46a', 0.6); ambr = gem('g_ambr', '#ff9a1c', 0.8); aqua = gem('g_aqua', '#4fd8e8', 0.5); ice = gem('g_ice', '#a8e6ff', 0.35, 0.10); clear = gem('g_clear', '#dff4ff', 0.10); nightg = gem('g_night', '#31428f', 0.5)
hot = plain('i_hot', '#ff6a14', rgh=0.4, emi=1.6); hotw = plain('i_hotw', '#ffc05a', rgh=0.4, emi=2.2); glo = plain('i_glo', '#5ff0ff', rgh=0.3, emi=1.6); grn = plain('i_grn', '#7dffa0', rgh=0.3, emi=1.5); gblu = plain('i_gblu', '#6fb0ff', rgh=0.3, emi=1.8)
wax = plain('i_wax', '#a3141c', rgh=0.28, bump=0.6)
ALL = {}


def item(*names):
    def deco(fn):
        for n in names: ALL[n] = fn
        return fn
    return deco


P2 = lambda pts, th, mat, M=I4, **k: plate(pts, th, mat, 'hips', M=M, **{**dict(bevel=th * 0.32, crown=th * 0.25), **k})
def ringt(c, r, w, mat, M=I4, n=28, sx=1.0, a0=0, a1=TAU, **k):
    full = abs(a1 - a0 - TAU) < 1e-3
    return tube([M @ (Vector(c) + Vector((math.cos(a0 + (a1 - a0) * i / n) * r * sx, 0, math.sin(a0 + (a1 - a0) * i / n) * r))) for i in range(n + 1)], w, mat, n=10, steps=n * 2, cap=(0, 0) if full else (1, 1), **B, **k)
def blade(L, w, th, mat, M=I4, curve=0.0, tip=0.22, waist=0.0, belly=0.0):
    a, b = [], []
    for i in range(25):
        t = i / 24; ww = w * (1 - waist * math.sin(t * PI)) * (1 + belly * math.sin(max(0, t - .45) / .55 * PI)) * (1 if t < 1 - tip else max(0.0, 1 - ((t - 1 + tip) / tip) ** 1.7)); x = curve * t * t
        a.append((x + ww, t * L)); b.append((x - ww * (0.96 if curve == 0 else 0.7), t * L))
    P2(a + b[:-1][::-1], th, mat, M, bevel=min(th * .45, w * .4), crown=0, seg=1)
def grip(L, r, mat, M=I4, wrap=None, pom=None):
    tube([M @ Vector((0, 0, 0)), M @ Vector((0, 0, -L))], (r, r * 1.15), mat, n=12, steps=5, **B)
    if wrap: tube([M @ Vector((math.cos(i * 0.9) * r * 1.02, math.sin(i * 0.9) * r * 1.12, -L * (.06 + .88 * i / 44))) for i in range(45)], r * 0.22, wrap, n=5, steps=130, **B)
    if pom: ball(tuple(M @ Vector((0, 0, -L - r * .9))), (r * 1.6,) * 3, pom, n=16, m=10, **B)
def stone_(c, r, mat, M=I4, setm=None, facet=True, sq=(1, .7, 1)):
    q = M @ Vector(c); o = ball(tuple(q), (r * sq[0], r * sq[1], r * sq[2]), mat, n=10 if facet else 28, m=6 if facet else 18, **B, flat=facet)
    if setm: ringt((0, 0, 0), r * 1.10 * sq[0], r * 0.16, setm, M=Tr(*q) @ M.to_3x3().to_4x4())
def cord(pts, w=0.012, m=None): tube(pts, w, m or lek, n=7, steps=40, **B)
def drip(c, r, mat): lathe([(0, r * 1.9), (r * .12, r * 1.5), (r * .45, r * .7), (r * .82, 0.05 * r), (r * .84, -r * .32), (r * .6, -r * .74), (r * .25, -r * .93), (0, -r * .96)], mat, n=30, c=c, bone='hips')
def tooth(M, L, r, mat, bend=0.3, tip=None): tube([M @ Vector((bend * L * t * t, 0, -L * t)) for t in [i / 10 for i in range(11)]], lambda t: r * (1 - t ** 1.5) + 0.003, mat, n=16, steps=22, **B)
def bookish(M, cover, page, w=.62, h=.82, d=.2):
    box(tuple(M @ Vector((0.02, 0, 0))), (w - .05, d * .74, h - .06), page, bevel=0.01, rot=M.to_3x3(), **B)
    for s in (-1, 1): box(tuple(M @ Vector((0, s * d * .42, 0))), (w, d * .14, h), cover, bevel=0.02, rot=M.to_3x3(), **B)
    tube([M @ Vector((-w / 2 + .01, 0, -h / 2)), M @ Vector((-w / 2 + .01, 0, h / 2))], (d * .30, d * .49), cover, n=14, steps=3, **B)
def chest(mat, M=I4, puff=0.16, k=1.0, neck_=0.17, n=30, waist=.86, fn=None, th=0.03):
    """An empty breastplate seen from the front."""
    def f(u, v):
        a = lerp(-1.45, 1.45, u); z = lerp(-0.46, 0.44, v); sh = 0.44 * (waist + (1.05 - waist) * smooth((v) * 1.25)) * k
        x = math.sin(a) * sh; y = -math.cos(a) * (0.24 + puff * math.sin(v * PI * .92 + .2)) ; top = 0
        if v > .74: q = (v - .74) / .26; hole = neck_ + .06; z = lerp(z, .44 - .30 * max(0, 1 - (abs(x) / hole) ** 2.4), q); x *= 1 - .10 * q
        return M @ Vector((x, y + .2, z))
    return sheet(f if fn is None else (lambda u, v: fn(f, u, v)), n, 26, mat, su=1.0, sv=.9, solid=th, **B)
def boots(mat, sole, extra=None, cuff=None, lace=None):
    for s, M in ((-1, Tr(-0.17, 0.10, 0.02) @ RZ(-34)), (1, Tr(0.18, -0.12, -0.02) @ RZ(-24))):
        k = 2.0
        def ft(t, a):  # a boot in one loft: from toe over the foot into the shaft
            return 0
        prof = [((0, -0.36, .075), .02, .05), ((0, -0.335, .085), .072, .062), ((0, -0.26, .10), .105, .085), ((0, -0.16, .115), .110, .100), ((0, -0.05, .145), .102, .128), ((0, 0.03, .20), .098, .135), ((0, 0.05, .29), .094, .118), ((0, 0.05, .40), .100, .112), ((0, 0.045, .52), .114, .124), ((0, 0.04, .60), .122, .132)]
        rings = []
        for i, (c, w, h) in enumerate(prof):
            tl = smooth((i - 3) / 3.5); ax = Vector((0, 1 - tl * .95, tl)).normalized(); up = Vector((0, -ax.z, ax.y)); rings.append([M @ (Vector(c) + Vector((1, 0, 0)) * math.cos(q * TAU / 20) * w + up * math.sin(q * TAU / 20) * h) for q in range(20)])
        V = [v for r_ in rings for v in r_]; F = [(i * 20 + j, i * 20 + (j + 1) % 20, (i + 1) * 20 + (j + 1) % 20, (i + 1) * 20 + j) for i in range(len(rings) - 1) for j in range(20)] + [tuple(range(20))[::-1]]
        part(V, F, mat, sub=2, solid=0.012, **B)
        out = [(.075 * math.cos(q) * (1.45 if math.sin(q) < .2 else 1.15), (-.16 + (.235 if math.sin(q) > 0 else .225) * math.sin(q))) for q in [TAU * i / 28 for i in range(28)]]
        plate(out, 0.05, sole, 'hips', bevel=0.012, M=M @ Tr(0, 0, 0.025) @ RX(-90)); box(tuple(M @ Vector((0, 0.03, -0.03))), (.17, .15, .07), sole, bevel=0.015, rot=M.to_3x3(), **B)
        if cuff: tube([M @ Vector((math.cos(q * TAU / 20) * .130, .04 + math.sin(q * TAU / 20) * .140, .585)) for q in range(21)], (.026, .045), cuff, n=10, steps=30, cap=(0, 0), **B)
        if lace:
            for i in range(5):
                z = .20 + i * .066; y = -.105 + (i > 1) * .025 + (i == 0) * -.03; tube([M @ Vector((-.06, y + .02, z)), M @ Vector((0, y - .012, z + .02)), M @ Vector((.06, y + .02, z + .04))], .010, lace, n=6, steps=8, **B)
        if extra: extra(M, s)
def wing(M, L, mat, n=5, q=None):
    for i in range(n): feather(M @ RY(-18 - i * 17) @ Tr(0, 0, 0.0) , L * (1 - .13 * i), L * .16, mat, 'hips', bend=0.12, quill=q)


# ---- first pieces
@item('blade1')
def _():
    M = RY(38) @ Tr(0, 0, -.18); blade(.72, .085, .05, wd, M, curve=.05); grip(.26, .036, wdk, M, wrap=rp); box(tuple(M @ Vector((0, 0, 0))), (.24, .08, .06), wdk, bevel=.015, rot=M.to_3x3(), **B)
    for i in range(3): tube([M @ Vector((-.03, -.028, .15 + i * .15)), M @ Vector((.03, -.030, .20 + i * .15))], .006, wdk, n=4, steps=3, **B)
@item('loop1')
def _():
    M = RX(24) @ RY(-12); ringt((0, 0, 0), .36, .055, brz, M); ringt((0, -.03, 0), .36, .022, gd, M)
    for i in range(10): a = TAU * i / 10; ball(tuple(M @ Vector((math.cos(a) * .36, -.055, math.sin(a) * .36))), (.024,) * 3, gd, n=10, m=6, **B)
    wing(M @ Tr(.30, -.06, .22) @ RY(60), .42, crm, 4, gd)
@item('tooth1')
def _():
    cord([(-.36, 0, .5), (-.2, 0, .28), (0, -.02, .22), (.2, 0, .28), (.36, 0, .5)], .016); tooth(Tr(-.02, 0, .10) @ SC(1), .56, .15, bone, .22)
    lathe([(.05, .02), (.155, .0), (.165, .07), (.13, .15), (.05, .18), (0, .18)], gd, n=24, c=(-.02, 0, .06), bone='hips'); ringt((0, 0, .27), .045, .014, gd)
    for s in (-1, 1): ball((s * .19, 0, .30), (.045,) * 3, ruby if s > 0 else gd, n=16, m=10, **B)
@item('fang1')
def _():
    tooth(Tr(-.10, 0, .28) @ RY(-14), .80, .13, bone, .42); tooth(Tr(-.10, -.012, .28) @ RY(-14) @ Tr(.42 * .8 * .30, 0, -.44) @ RY(-24), .42, .098, ruby, .22)
    lathe([(.04, -.02), (.14, -.04), (.155, .05), (.12, .16), (.05, .2), (0, .2)], slv, n=24, c=(-.12, 0, .30), bone='hips'); ringt((-.12, 0, .54), .06, .016, slv); stone_((-.12, -.14, .36), .045, ruby, setm=slv)
@item('page1')
def _():
    M = RY(-12)
    sheet(lambda u, v: M @ Vector(((u - .5) * .66 + .02 * math.sin(v * 9), .03 * math.sin(u * 5 + v * 3), (v - .5) * .84)), 16, 18, parch, su=.66, sv=.84, solid=.010, **B)
    for s in (-1, 1): tube([M @ Vector((-.38, -.02, s * .44)), M @ Vector((.38, -.02, s * .44))], .07, parch, n=18, steps=6, **B); [ball(tuple(M @ Vector((x * .41, -.02, s * .44))), (.045, .05, .05), wdk, n=14, m=8, **B) for x in (-1, 1)]
    for i in range(6): tube([M @ Vector((-.24, -.045, .28 - i * .085)), M @ Vector((-.24 + (.48 if i % 3 else .34), -.045 - .015 * (i % 2), .28 - i * .085))], .009, inkm, n=4, steps=5, **B)
    stone_((.17, -.05, -.24), .06, wax, M, facet=False, sq=(1, .3, 1))
@item('bead1', 'heart1')
def _(n='bead1'):
    m = saph if n == 'bead1' else ruby; cord([(-.42, 0, .46), (-.28, 0, .28), (0, 0, .34), (.28, 0, .28), (.42, 0, .46)], .014, rp); ball((0, 0, -.06), (.33,) * 3, m, n=40, m=26, **B)
    lathe([(0, .15), (.05, .15), (.13, .10), (.17, .02), (.15, -.02), (0, .02)], gd, n=26, c=(0, 0, .24), bone='hips'); lathe([(0, -.10), (.04, -.09), (.12, -.04), (.15, .02), (.1, .04), (0, .02)], gd, n=26, c=(0, 0, -.39), bone='hips')
    for i in range(4): a = TAU * i / 4 + .3; tube([(math.cos(a) * r, math.sin(a) * r, z - .06) for r, z in ((.13, .31), (.27, .20), (.335, 0), (.27, -.2), (.11, -.32))], .014, gd, n=7, steps=20, **B)
    for s in (-1, 1): ball((s * .27, 0, .29), (.055,) * 3, gd, n=14, m=10, **B)
@item('vest1')
def _():
    chest(crm, puff=.18)
    for s in (-1, 1):
        for i in range(-4, 5): tube([(x, -.055 - (.24 + .17 * math.sin((z + .46) / .9 * PI)) * math.cos(min(1.4, abs(x) / .42)) + .2, z) for t in [k / 10 for k in range(11)] for x, z in [((i * .11 + s * (t - .5) * .55), lerp(-.42, .24, t))] if abs(x) < .40], .007, boned, n=4, steps=20, **B) if sum(abs(i * .11 + s * (k / 10 - .5) * .55) < .40 for k in range(11)) > 2 else 0
    for z in (-.30, -.12, .06): ball((0, -.245 - .05 * math.sin((z + .46) * 3), z), (.035, .025, .035), gd, n=14, m=8, **B)
    tube([(-.40, -.02, -.44), (-.2, -.22, -.46), (0, -.27, -.46), (.2, -.22, -.46), (.40, -.02, -.44)], .032, le, n=8, steps=22, **B)
@item('wool1')
def _():
    ball((0, 0, .04), (.30,) * 3, wool, n=36, m=24, fn=lambda d: 1 + .03 * math.sin(d[0] * 30) * math.sin(d[2] * 31), **B) if False else ball((0, 0, .04), (.30,) * 3, wool, n=36, m=24, **B)
    for i in range(16):
        q = Matrix.Rotation(i * 1.13, 3, Vector((math.sin(i * 2.1), math.cos(i * 1.7), .5)).normalized()); tube([tuple(q @ Vector((math.cos(a) * .315, math.sin(a) * .315, (i % 5 - 2) * .025)) + Vector((0, 0, .04))) for a in [TAU * k / 20 for k in range(21)]], .026, (wool, tel, wool, crm)[i % 4], n=7, steps=40, cap=(0, 0), **B)
    ringt((0, 0, .42), .06, .018, gd); tassel((0, -.02, -.28), .30, .07, tel, 'hips', knot=gd)
@item('knife1')
def _():
    M = RY(40) @ Tr(0, 0, -.12); blade(.56, .10, .035, stl, M, curve=.16, tip=.4, belly=.35); grip(.36, .045, wd, M, wrap=le, pom=brz); box(tuple(M @ Vector((0, 0, 0))), (.17, .10, .06), brz, bevel=.015, rot=M.to_3x3(), **B)
    for a in (-30, 20): leaf(M @ Tr(-.04, -.06, -.06) @ RY(-110 + a), .26, .12, leafm, 'hips')
# ---- middle pieces
def sword(M, L=.78, w=.075, th=.05, bm=None, gm=None, guard=.36, g=.27, wrap=None, gemm=None, **k):
    blade(L, w, th, bm or stl, M, **k); tube([M @ Vector((0, -th * .52, .04)), M @ Vector((0, -th * .40, L * .72))], lambda t: .012 * (1 - t * .7), drk, n=5, steps=5, **B)
    tube([M @ Vector((-guard / 2, 0, .055)), M @ Vector((-guard * .3, 0, -.01)), M @ Vector((0, 0, 0)), M @ Vector((guard * .3, 0, -.01)), M @ Vector((guard / 2, 0, .055))], lambda t: .034 - .012 * abs(t - .5), gm or gd, n=12, steps=20, **B); grip(g, .034, lek, M, wrap=wrap or gd, pom=gm or gd)
    if gemm: stone_((0, -.05, 0), .042, gemm, M, setm=gm or gd)
@item('blade2')
def _(): sword(RY(38) @ Tr(0, 0, -.2), gm=brz, wrap=ler)
@item('barb2')
def _():
    M = RY(40) @ Tr(0, 0, -.1); P2([(0, .62), (.10, .30), (.23, .02), (.14, .06), (.12, -.06), (.07, .02), (.05, -.12), (-.05, -.12), (-.07, .02), (-.12, -.06), (-.14, .06), (-.23, .02), (-.10, .30)], .06, stl, M, bevel=.022); tube([M @ Vector((0, 0, -.06)), M @ Vector((0, 0, -.62))], .034, wdk, n=10, steps=4, **B); [tube([M @ Vector((0, 0, z)), M @ Vector((0, 0, z - .05))], .046, brz, n=12, steps=2, **B) for z in (-.08, -.2)]
    for i in range(3): tube([M @ Vector((0, -.03, -.22)), M @ Vector((-.08 - i * .03, -.05, -.32 - i * .04)), M @ Vector((-.06 - i * .05, -.03, -.46 - i * .05))], .012, red, n=5, steps=8, **B)
@item('loop2')
def _():
    ringt((-.15, 0, .10), .29, .058, gd, RX(18)); ringt((.15, .02, -.12), .29, .058, slv, RX(-20) @ RZ(20))
    for i in range(6): a = TAU * i / 6 + .3; stone_((-.15 + math.cos(a) * .29, -.055, .10 + math.sin(a) * .29), .030, ruby, RX(18), facet=False)
@item('tooth2')
def _():
    tooth(Tr(-.16, 0, .30) @ RY(-16), .92, .15, bone, .40); lathe([(.05, -.10), (.158, -.08), (.172, .02), (.14, .10), (.15, .14), (.10, .2), (0, .22)], gd, n=28, c=(-.17, 0, .32), bone='hips'); stone_((-.16, -.16, .32), .062, ruby, setm=gd)
    for k in range(2): tube([(-.17 + .16 * math.cos(-PI * i / 10) * (1 - .10 * k), -.01 + .155 * math.sin(-PI * i / 10), .16 - k * .13 - .05 * math.sin(PI * i / 10)) for i in range(11)], .013, gd, n=7, steps=18, **B)
    ringt((-.17, 0, .58), .055, .016, gd)
@item('fang2')
def _():
    tooth(Tr(.20, .03, .42) @ RY(22), .92, .12, bone, -.30); tooth(Tr(-.20, -.05, .42) @ RY(-22), .98, .125, ruby, .30)
    for s in (-1, 1): lathe([(.04, -.05), (.14, -.05), (.145, .04), (.09, .12), (0, .13)], drk, n=22, c=(s * .20, -.05 * (s < 0) + .03 * (s > 0), .42), bone='hips'); tube([(s * .16, -.03, .5), (0, -.05, .56)], .02, drk, n=8, steps=6, **B)
    stone_((0, -.08, .55), .05, ruby, setm=gd)
@item('page2')
def _():
    M = RX(-8) @ RZ(28) @ RY(-10); bookish(M, leb, parch); w = -.10
    for x in (-.29, .29):
        for z in (-.39, .39): box(tuple(M @ Vector((x, w, z))), (.11, .05, .11), gd, bevel=.012, rot=M.to_3x3(), **B)
    ringt((0, w - .012, 0), .15, .016, gd, M); stone_((0, w - .01, 0), .075, aqua, M, setm=gd)
    for a in range(4): q = a * PI / 2 + PI / 4; tube([M @ Vector((math.cos(q) * .16, w - .01, math.sin(q) * .16)), M @ Vector((math.cos(q) * .28, w - .01, math.sin(q) * .28))], .010, gd, n=5, steps=2, **B)
    for z in (-.2, .2): tube([M @ Vector((.30, w - .005, z)), M @ Vector((.345, 0, z)), M @ Vector((.30, -w, z))], .024, gd, n=8, steps=8, **B)
@item('lens2')
def _():
    M = RY(32); lathe([(0, -.03), (.2, -.025), (.29, 0), (.2, .025), (0, .03)], gem('g_lens', '#bfe8ff', .22, .02, .8), n=40, c=(0, 0, 0), M=M @ Tr(0, 0, .16) @ RX(90), bone='hips'); ringt((0, 0, .16), .31, .040, gd, M); ringt((0, -.03, .16), .275, .013, brz, M)
    tube([M @ Vector((0, 0, -.14)), M @ Vector((0, 0, -.24))], .04, gd, n=12, steps=3, **B); grip(.38, .044, wdk, M @ Tr(0, 0, -.22), pom=gd); tube([M @ Vector((math.cos(a) * .2, -.034, .16 + math.sin(a) * .2)) for a in (1.9, 2.2, 2.5, 2.8)], .012, plain('i_white', '#ffffff', rgh=.3, emi=.9), n=6, steps=8, **B)
@item('calm2')
def _():
    ball((0, 0, -.12), (.40, .30, .27), rockd, n=30, m=20, **B); ball((.02, 0, .20), (.27, .21, .15), rock, n=26, m=16, **B); ball((-.02, 0, .40), (.16, .13, .09), rockd, n=22, m=14, **B)
    tube([(-.16, -.26, -.10), (-.05, -.31, -.02), (.08, -.31, -.05), (.10, -.29, -.17), (0, -.29, -.21), (-.06, -.30, -.14), (.0, -.31, -.10)], .017, glo, n=7, steps=30, **B); ringt((0, 0, -.13), .405, .013, glo, RX(90))
@item('mail2')
def _():
    chest(drk, puff=.13, th=.02)
    for r_ in range(11):
        z = -.44 + r_ * .066
        for c in range(13):
            a = lerp(-1.2, 1.2, (c + (r_ % 2) * .5) / 13); v = (z + .46) / .9; x = math.sin(a) * .44 * (.86 + .19 * smooth(v * 1.25)); y = .2 - math.cos(a) * (.24 + .13 * math.sin(v * PI * .92 + .2)) - .022
            if z > .17 and abs(x) < .24: continue
            n = Vector((math.sin(a), -math.cos(a), 0)); M = Tr(x, y, z) @ Matrix.Rotation(math.atan2(n.x, -n.y), 4, 'Z') @ RX(20 if r_ % 2 else -16); ringt((0, 0, 0), .040, .0095, stl, M, n=9)
    tube([(-.44, .0, -.47), (-.22, -.19, -.49), (0, -.24, -.49), (.22, -.19, -.49), (.44, .0, -.47)], .030, brz, n=9, steps=22, **B); tube([(-.25, -.10, .42), (-.18, -.16, .24), (0, -.21, .14), (.18, -.16, .24), (.25, -.10, .42)], .030, brz, n=9, steps=26, **B)
@item('cloak2')
def _():
    def f(u, v): a = lerp(-1.5, 1.5, u); w = lerp(.50, .18, v ** .8); fold = .035 * math.sin(u * 34) * (1 - v); return Vector((math.sin(a) * (w + fold), .12 - math.cos(a) * (w * .6 + fold), lerp(-.52, .30, v)))
    sheet(f, 60, 20, tel, su=1.4, sv=.9, solid=.02, **B); ball((0, .05, .36), (.24, .22, .25), tel, n=28, m=18, cut=None, **B); ball((0, -.10, .34), (.165, .12, .18), blk, n=24, m=16, **B); ringt((0, -.115, .35), .185, .026, gd, RX(-8), sx=.95)
    stone_((0, -.20, .12), .062, saph, setm=gd); [tube([(s * .06, -.2, .12), (s * .2, -.10, .19)], .016, gd, n=7, steps=4, **B) for s in (-1, 1)]; tube([(math.sin(a) * .53, .12 - math.cos(a) * .33, -.50) for a in [lerp(-1.4, 1.4, i / 24) for i in range(25)]], .017, gd, n=7, steps=50, **B)
@item('belt2')
def _():
    M = RX(28); tube([M @ Vector((math.cos(TAU * i / 40) * .47, math.sin(TAU * i / 40) * .34, 0)) for i in range(41)], (.022, .10), le, n=10, steps=80, cap=(0, 0), up=(0, 0, 1), **B)
    q = M @ Tr(0, -.365, 0); P2([(-.17, -.14), (.17, -.14), (.2, 0), (.17, .14), (-.17, .14), (-.2, 0)], .05, gd, q, bevel=.02); P2([(-.10, -.075), (.10, -.075), (.12, 0), (.10, .075), (-.10, .075), (-.12, 0)], .035, drk, q @ Tr(0, -.028, 0)); stone_((0, -.05, 0), .055, ruby, q, setm=gd)
    for i in range(18): a = TAU * i / 18; (abs(math.sin(a) + 1) > .12) and ball(tuple(M @ Vector((math.cos(a) * .49, math.sin(a) * .36, 0))), (.020,) * 3, gd, n=10, m=6, **B)
# ---- boots
@item('boots1')
def _(): boots(le, lek, cuff=rp, lace=rp)
@item('boots_ar')
def _():
    def x(M, s):
        for i in range(4): t = i / 3; tube([M @ Vector((math.cos(a) * (.115 + .008 * (i > 0)), lerp(-.27, -.06, t) + .01, .10 + .02 * t + math.sin(a) * (.095 + .04 * t))) for a in [lerp(.1, PI - .1, k / 10) for k in range(11)]], (.018, .042), stl, n=8, steps=16, **B)
        P2([(-.075, .28), (0, .22), (.075, .28), (.10, .50), (.0, .60), (-.10, .50)], .03, stl, M @ Tr(0, -.095, 0), bevel=.01); stone_((0, -.12, .44), .022, saph, M, setm=gd)
    boots(lek, irn, x, cuff=irn)
@item('boots_mr')
def _():
    def x(M, s): ringt((0, .05, .36), .118, .014, glo, M @ RX(90) if False else M @ Tr(0, .05, .36) @ RX(90) @ Tr(0, 0, -.36) @ Tr(0, -.05, 0) if False else Tr(0, 0, 0) @ M @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1))) @ Tr(0, .31, -.31), n=20); tube([M @ Vector((.02, -.105, .55)), M @ Vector((-.02, -.10, .46)), M @ Vector((.03, -.095, .40))], .010, glo, n=6, steps=8, **B)
    boots(leb, drk, x, cuff=gd)
@item('boots_as')
def _():
    def x(M, s): wing(M @ Tr(.11, .06, .34) @ RZ(65) @ RY(75), .30, crm, 4, gd)
    boots(leather('i_leas', '#c0843c'), lek, x, cuff=gd, lace=red)
@item('boots_mp')
def _(): boots(gem('g_slip', '#8fdcff', .16, .04, .7), gem('g_slip2', '#4aa8ff', .3, .05, .6), lambda M, s: stone_((0, -.27, .20), .036, saph, M, setm=slv), cuff=slv)
@item('boots_cd')
def _():
    def x(M, s): ringt((.13, 0, 0), .001, .001, gd); q = M @ Tr(.115, .04, .40) @ RZ(90); ringt((0, 0, 0), .065, .014, gd, q); lathe([(0, -.012), (.06, -.012), (.06, .012), (0, .012)], glo, n=20, M=q @ RX(90), bone='hips'); [tube([q @ Vector((0, -.02, 0)), q @ Vector((math.cos(a) * l, -.02, math.sin(a) * l))], .006, drk, n=4, steps=2, **B) for a, l in ((.6, .05), (2.2, .035))]
    boots(leather('i_leac', '#2c5a55'), drk, x, cuff=brz, lace=gd)
@item('boots_fast')
def _():
    def x(M, s): wing(M @ Tr(.10, .08, .30) @ RZ(65) @ RY(70), .46, red, 5, gd)
    boots(ler, gd, x, cuff=crm, lace=gd)
# ---- finished attack
@item('kingbreaker')
def _():
    M = RY(34) @ Tr(0, 0, -.22); P2([(-.13, 0), (.13, 0), (.16, .5), (.13, .72), (.02, .92), (-.16, .70), (-.13, .5)], .08, stl, M, bevel=.034); P2([(-.045, .06), (.045, .06), (.05, .6), (0, .7), (-.05, .6)], .09, drk, M); [stone_((0, -.05, .16 + i * .17), .034, ruby, M, setm=gd) for i in range(3)]
    tube([M @ Vector((-.26, 0, .06)), M @ Vector((-.12, 0, -.02)), M @ Vector((.12, 0, -.02)), M @ Vector((.26, 0, .06))], .045, gd, n=12, steps=16, **B); grip(.27, .040, ler, M @ Tr(0, 0, -.02), wrap=gd, pom=gd)
    C = M @ Tr(0, 0, .40) @ RY(10) @ RX(12)
    ringt((0, 0, 0), .25, .030, gd, C @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1))))
    for i in range(7): a = TAU * i / 7 + .5; tube([C @ Vector((math.cos(a) * .25, math.sin(a) * .25, 0)), C @ Vector((math.cos(a) * .29, math.sin(a) * .29, .19))], lambda t: .045 * (1 - t) + .008, gd, n=8, steps=4, **B)
@item('sundown')
def _():
    M = RY(36) @ Tr(-.05, 0, -.24); m = metal('i_sun', '#ff9a3c', rgh=.18, wearcol='#fff0c0'); blade(1.02, .14, .05, m, M, curve=.24, tip=.45, belly=.45); tube([M @ Vector((.24 * t * t - .02, -.028, 1.0 * t)) for t in [i / 10 * .85 for i in range(11)]], lambda t: .016 * (1 - t) + .002, hotw, n=5, steps=18, **B)
    ringt((0, 0, 0), .11, .030, gd, M); ball(tuple(M @ Vector((0, 0, 0))), (.085, .06, .085), ambr, n=24, m=16, **B)
    for i in range(12): a = TAU * i / 12; tube([M @ Vector((math.cos(a) * .12, 0, math.sin(a) * .12)), M @ Vector((math.cos(a) * (.23 if i % 2 else .18), 0, math.sin(a) * (.23 if i % 2 else .18)))], lambda t: .024 * (1 - t) + .002, gd, n=6, steps=2, **B)
    grip(.30, .036, lek, M @ Tr(0, 0, -.10), wrap=gd, pom=ambr)
@item('cuts')
def _():
    for i in range(7): a = -60 + i * 20; M = Tr(0, .02 * abs(i - 3), -.32) @ RY(a); blade(.62 + .22 * (1 - abs(i - 3) / 3), .042, .022, stl if i % 2 == 0 else slv, M @ Tr(0, 0, .18), curve=.03); tube([M @ Vector((0, 0, .08)), M @ Vector((0, 0, .2))], .03, gd if i % 2 == 0 else drk, n=9, steps=3, **B)
    ball((0, -.04, -.32), (.14, .09, .14), gd, n=26, m=16, **B); stone_((0, -.12, -.32), .07, ruby, setm=drk)
@item('storm')
def _():
    M = RX(14) @ RZ(-16)
    for i in range(4): x = (i - 1.5) * .22; ringt((x, 0, -.02 + .03 * (i in (1, 2))), .098, .040, irn, M, n=18); lathe([(0, .26), (.03, .20), (.075, .06), (.09, 0), (0, -.01)], stl, n=6, c=(0, 0, 0), M=M @ Tr(x, 0, .11 + .03 * (i in (1, 2))), bone='hips', flat=True); ball(tuple(M @ Vector((x, -.085, .10))), (.024,) * 3, gblu, n=10, m=6, **B)
    tube([M @ Vector((-.42, 0, -.12)), M @ Vector((-.36, 0, -.24)), M @ Vector((0, 0, -.30)), M @ Vector((.36, 0, -.24)), M @ Vector((.42, 0, -.12))], (.055, .06), lek, n=12, steps=22, **B)
    for k, (x, z) in enumerate(((-.36, .34), (.02, .46), (.34, .32))): tube([(x, -.05, z), (x + .07, -.05, z + .07), (x + .02, -.05, z + .10), (x + .11, -.05, z + .20)], .014, gblu, n=5, steps=12, **B)
@item('grin')
def _():
    ball((0, .02, .10), (.36, .38, .34), bone, n=40, m=26, **B); blobs_ = [ball((s * .14, -.30, .06), (.095, .07, .10), blk, n=20, m=14, **B) for s in (-1, 1)]; [ball((s * .14, -.345, .055), (.035, .03, .035), ruby, n=14, m=10, **B) for s in (-1, 1)]
    ball((0, -.36, -.08), (.036, .04, .055), blk, n=12, m=8, **B); [tube([(s * .30, -.18, .0), (s * .28, -.26, -.06), (s * .18, -.32, -.08)], .034, bone, n=10, steps=8, **B) for s in (-1, 1)]; box((0, -.12, -.20), (.42, .40, .16), bone, bevel=.05, **B); box((0, -.10, -.37), (.38, .38, .12), bone, bevel=.05, **B)
    for i in range(8): a = (i - 3.5) * .30; x = math.sin(a) * .22; y = -.14 - math.cos(a) * .19; m = gd if i in (2, 5) else bone; [box((x, y, z + .02 * (abs(a) ** 1.6)), (.050, .05, .085), m, bevel=.014, rot=Matrix.Rotation(a, 3, 'Z'), **B) for z in (-.245, -.33)]
    C = Tr(0, .03, .37) @ RX(-8); ringt((0, 0, 0), .27, .030, gd, C @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))); [tube([C @ Vector((math.cos(a) * .27, math.sin(a) * .27, 0)), C @ Vector((math.cos(a) * .31, math.sin(a) * .31, .17))], lambda t: .045 * (1 - t) + .008, gd, n=8, steps=4, **B) for a in [TAU * i / 7 - PI / 2 for i in range(7)]]
@item('drink')
def _():
    M = RY(-14); lathe([(0, -.50), (.22, -.50), (.23, -.46), (.10, -.42), (.045, -.34), (.04, -.24), (.07, -.20), (.04, -.15), (.05, -.10), (.20, -.02), (.29, .14), (.30, .34), (.275, .34), (.26, .16), (.17, .02), (0, -.03)], drk, n=40, M=M, bone='hips'); lathe([(0, .27), (.27, .27), (.272, .29), (0, .295)], ruby, n=36, M=M, bone='hips')
    for z, r in ((.33, .30), (.10, .275), (-.20, .072), (-.47, .23)): ringt((0, 0, 0), r, .016, gd, M @ Tr(0, 0, z) @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1))))
    for i in range(5): a = -PI / 2 + (i - 2) * .6; stone_((math.cos(a) * .285, math.sin(a) * .285, .21), .040, ruby, M, setm=gd)
    tube([M @ Vector((.27, -.10, .33)), M @ Vector((.33, -.13, .28)), M @ Vector((.325, -.13, .10)), M @ Vector((.33, -.13, -.02))], lambda t: .030 - .012 * t, ruby, n=9, steps=14, **B); drip((.385, -.13, -.16), .05, ruby)
@item('splitter')
def _():
    M = RY(26); axe_head(M @ Tr(0, 0, .22) @ RZ(90), .40, .46, .10, stl, 'hips', beard=.25); axe_head(M @ Tr(0, 0, .22) @ RZ(-90), .26, .34, .10, stl, 'hips', beard=0); tube([M @ Vector((0, 0, .50)), M @ Vector((.02, 0, 0)), M @ Vector((0, 0, -.62))], (.042, .05), wdk, n=12, steps=9, **B)
    for z in (.44, .02, -.56): tube([M @ Vector((0, 0, z)), M @ Vector((0, 0, z - .06))], .060, gd, n=14, steps=2, **B)
    stone_((0, -.075, .22), .055, ambr, M, setm=gd)
@item('oath')
def _():
    pts = [Vector((math.cos(a) * r - .08, 0, math.sin(a) * r + .16)) for a, r in [(lerp(-.55, -3.45, t), lerp(.30, .44, t)) for t in [i / 14 for i in range(15)]]]; tube(pts, lambda t: .165 * (1 - t) ** .72 + .022, bone, n=24, steps=44, **B); T = lambda t: pts[min(14, int(t * 14))]
    for t, w in ((.0, .172), (.22, .142), (.5, .106), (.8, .062)): i = int(t * 14); d = (pts[min(14, i + 1)] - pts[i]).normalized(); tube([pts[i] - d * .022, pts[i] + d * .035], w, gd, n=26, steps=2, **B)
    ball(tuple(pts[0] - (pts[1] - pts[0]).normalized() * .024), (.125, .125, .125), blk, n=20, m=12, **B); cord([tuple(pts[3] + Vector((0, 0, .1))), (0, 0, .62), tuple(pts[11] + Vector((0, 0, .06)))], .014, ler); [feather(Tr(pts[3].x + .02, -.13, pts[3].z - .02) @ RY(150 + i * 26), .36, .085, m, 'hips', bend=.1, quill=gd) for i, m in enumerate((red, crm))]
@item('drum')
def _():
    M = RX(28) @ RY(-10); lathe([(.36, -.27), (.42, -.2), (.44, 0), (.42, .2), (.36, .27)], ler, n=44, M=M, bone='hips'); lathe([(0, .285), (.30, .285), (.375, .272), (.385, .25)], crm, n=44, M=M, bone='hips')
    for z in (-.25, .25): tube([M @ Vector((math.cos(TAU * i / 32) * .39, math.sin(TAU * i / 32) * .39, z)) for i in range(33)], .032, gd, n=9, steps=60, cap=(0, 0), **B)
    for i in range(12): a = TAU * i / 12; b = a + TAU / 24; [tube([M @ Vector((math.cos(p) * .43, math.sin(p) * .43, -.22)), M @ Vector((math.cos((p + b) / 2) * .462, math.sin((p + b) / 2) * .462, 0)), M @ Vector((math.cos(b) * .43, math.sin(b) * .43, .22))], .012, rp, n=5, steps=8, **B) for p in (a, a + TAU / 12)]
    for s in (-1, 1): q = M @ Tr(s * .06, -.02, .33 + .05 * (s > 0)) @ RZ(s * 38); tube([q @ Vector((0, -.50, .06)), q @ Vector((0, .20, .0))], .023, wd, n=9, steps=4, **B); ball(tuple(q @ Vector((0, .22, 0))), (.06,) * 3, ler, n=16, m=10, **B)
@item('shears')
def _():
    for s, m in ((1, drk), (-1, metal('i_night', '#3d4f86', rgh=.22, wearcol='#a8c0ff'))):
        M = Tr(0, .02 * s, -.02) @ RY(24 * s); blade(.68, .095, .035, m, M, curve=-.15 * s, tip=.5); tube([M @ Vector((0, 0, .04)), M @ Vector((-.04 * s, 0, -.16))], .042, m, n=10, steps=5, **B); ringt((-.05 * s, 0, -.30), .135, .032, gd if s > 0 else slv, M, n=24, sx=.85)
    ball((0, -.05, -.02), (.06, .04, .06), gd, n=18, m=10, **B); stone_((0, -.08, -.02), .036, saph)
@item('leash')
def _():
    M = RX(30); tube([M @ Vector((math.cos(TAU * i / 36) * .36, math.sin(TAU * i / 36) * .30, .08)) for i in range(37)], (.024, .085), lek, n=10, steps=70, cap=(0, 0), up=(0, 0, 1), **B)
    for i in range(12): a = TAU * i / 12; tube([M @ Vector((math.cos(a) * .37, math.sin(a) * .31, .08)), M @ Vector((math.cos(a) * .54, math.sin(a) * .47, .10))], lambda t: .046 * (1 - t) + .003, stl, n=10, steps=3, **B)
    ringt((0, -.335, -.06), .075, .020, gd, M); links([tuple(M @ Vector(p)) for p in ((0, -.36, -.14), (.08, -.42, -.30), (.30, -.42, -.42), (.52, -.40, -.36))], .062, .018, irn, 'hips'); stone_((0, -.34, .08), .05, ruby, M, setm=gd)
# ---- finished magic
def lamp(gm, lm, fr=drk, tr=gd):
    lathe([(0, -.26), (.15, -.25), (.24, -.12), (.25, .02), (.19, .16), (.12, .20), (0, .2)], gm, n=30, c=(0, 0, 0), bone='hips'); lathe([(0, -.12), (.06, -.08), (.075, 0), (.03, .10), (0, .16)], lm, n=14, bone='hips'); lathe([(0, -.40), (.22, -.40), (.24, -.34), (.20, -.27), (.12, -.24), (0, -.24)], fr, n=30, bone='hips'); lathe([(.21, .15), (.23, .19), (.13, .28), (.10, .36), (.13, .38), (.05, .44), (0, .45)], fr, n=30, bone='hips')
    for i in range(4): a = TAU * i / 4 + .5; tube([(math.cos(a) * .20, math.sin(a) * .20, -.30), (math.cos(a) * .285, math.sin(a) * .285, -.08), (math.cos(a) * .27, math.sin(a) * .27, .06), (math.cos(a) * .19, math.sin(a) * .19, .20)], .017, tr, n=7, steps=16, **B)
    for z, r in ((-.33, .235), (.18, .215)): ringt((0, 0, 0), r, .018, tr, Tr(0, 0, z) @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1))))
    tube([(-.19, 0, .2), (-.24, 0, .42), (-.12, 0, .62), (0, 0, .68), (.12, 0, .62), (.24, 0, .42), (.19, 0, .2)], .014, tr, n=7, steps=30, **B)
@item('lantern')
def _(): lamp(gem('g_deep', '#36d0dc', .55, .05, .55), glo)
@item('p_storm')
def _(): lamp(gem('g_oil', '#ffb84a', .7, .05, .5), hotw, irn, brz)
@item('cinder')
def _():
    C = RX(22); lathe([(.33, -.20), (.36, -.20), (.38, -.10), (.36, 0), (.33, 0), (.34, -.10), (.33, -.20)], stone('i_cind', '#2b2422', '#0e0b0a', glow=('#ff5a14', 1.2)) if False else drk, n=40, M=C, bone='hips')
    for i in range(9): a = TAU * i / 9 - PI / 2; h = .34 if i % 2 == 0 else .22; tube([C @ Vector((math.cos(a) * .35, math.sin(a) * .35, -.04)), C @ Vector((math.cos(a) * .40, math.sin(a) * .40, h * .6)), C @ Vector((math.cos(a) * .39, math.sin(a) * .39, h))], lambda t: .062 * (1 - t) ** .8 + .004, drk, n=9, steps=8, **B); tube([C @ Vector((math.cos(a) * .41, math.sin(a) * .41, .02)), C @ Vector((math.cos(a) * .445, math.sin(a) * .445, h * .62)), C @ Vector((math.cos(a) * .41, math.sin(a) * .41, h * 1.03))], lambda t: .020 * (1 - t) + .004, hot, n=6, steps=8, **B); stone_((math.cos(a) * .385, math.sin(a) * .385, -.10), .038, ambr, C)
    for z in (-.19, -.01): tube([C @ Vector((math.cos(TAU * i / 30) * .38, math.sin(TAU * i / 30) * .38, z)) for i in range(31)], .018, gd, n=7, steps=60, cap=(0, 0), **B)
@item('thunder')
def _():
    ball((0, 0, .16), (.29,) * 3, gem('g_stm', '#2a5ab8', .32, .03, .6), n=40, m=26, **B)
    for k in range(5): a = k * 1.3; tube([(math.cos(a) * .05, -.02 + math.sin(a) * .05, .16), (math.cos(a) * .12 + .03, math.sin(a) * .12 - .15, .20 + .05 * math.sin(k * 2)), (math.cos(a) * .17, math.sin(a) * .17 - .16, .16 + .10 * math.cos(k * 3)), (math.cos(a) * .23, math.sin(a) * .23 - .10, .18 + .14 * math.sin(k * 1.7))], .012, hotw if k % 2 else gblu, n=5, steps=10, **B)
    for i in range(4): a = TAU * i / 4 + .4; tube([(math.cos(a) * .04, math.sin(a) * .04, -.26), (math.cos(a) * .24, math.sin(a) * .24, -.12), (math.cos(a) * .325, math.sin(a) * .325, .10), (math.cos(a) * .25, math.sin(a) * .25, .34)], lambda t: .040 * (1 - t * .75), gd, n=9, steps=18, **B)
    tube([(0, 0, -.20), (0, 0, -.62)], .042, wdk, n=12, steps=4, **B); [tube([(0, 0, z), (0, 0, z - .05)], .062, gd, n=14, steps=2, **B) for z in (-.22, -.36, -.57)]
@item('needle')
def _():
    M = RY(42); m = gem('g_needle', '#bfeaff', .30, .02, .7); lathe([(0, .74), (.02, .55), (.05, .1), (.062, -.3), (.05, -.40), (0, -.44)], m, n=6, M=M, bone='hips', flat=True); ringt((0, 0, -.46), .062, .020, m, M, n=18, sx=.6)
    tube([M @ Vector(p) for p in ((.0, -.02, -.46), (.12, -.06, -.36), (.20, -.09, -.10), (.02, -.10, .02), (-.18, -.02, .10), (-.12, .08, .26), (.08, .06, .30), (.17, -.03, .40), (.05, -.10, .46))], .014, gd, n=7, steps=60, **B); ball(tuple(M @ Vector((0, -.05, -.1))), (.035,) * 3, gblu, n=12, m=8, **B)
@item('chime')
def _():
    P2([(-.36, .02), (-.30, .10), (0, .16), (.30, .10), (.36, .02), (.28, -.02), (-.28, -.02)], .09, wdk, Tr(0, 0, .34)); ringt((0, 0, .54), .06, .018, slv); [tube([(s * .30, 0, .42), (0, 0, .50)], .012, rp, n=5, steps=4, **B) for s in (-1, 1)]
    for i, L in enumerate((.42, .60, .74, .56, .38)): x = (i - 2) * .135; tube([(x, 0, .33), (x, -.02, .25)], .008, rp, n=4, steps=2, **B); lathe([(0, .0), (.045, -.02), (.052, -L * .5), (.03, -L * .9), (0, -L)], ice, n=7, c=(x, -.02, .25), bone='hips', flat=True); ringt((0, 0, 0), .050, .013, slv, Tr(x, -.02, .20) @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1))))
@item('clock')
def _():
    M = RZ(-14) @ RY(8); lathe([(0, -.05), (.33, -.05), (.38, -.02), (.38, .03), (.33, .05), (0, .05)], gd, n=48, M=M @ Tr(0, 0, -.06) @ RX(90), bone='hips'); lathe([(0, 0), (.31, 0), (.31, .012), (0, .012)], plain('i_dial', '#f4ead2', rgh=.35, wear=.3), n=40, M=M @ Tr(0, -.052, -.06) @ RX(90), bone='hips'); ringt((0, -.058, -.06), .325, .022, gd, M, n=40)
    for i in range(12): a = TAU * i / 12; tube([M @ Vector((math.cos(a) * r, -.072, -.06 + math.sin(a) * r)) for r in (.23 if i % 3 else .20, .28)], .011 if i % 3 else .017, inkm, n=5, steps=2, **B)
    ball(tuple(M @ Vector((0, -.07, -.06))), (.03, .02, .03), gd, n=14, m=8, **B); tube([M @ Vector((math.cos(a) * (.05 + .024 * a), -.072, -.06 + math.sin(a) * (.05 + .024 * a))) for a in [i * .3 for i in range(15)]], .008, saph, n=5, steps=30, **B)
    tube([M @ Vector((0, 0, .32)), M @ Vector((0, 0, .42))], .042, gd, n=12, steps=3, **B); ringt((0, 0, .49), .075, .018, gd, M); links([tuple(M @ Vector(p)) for p in ((.06, 0, .54), (.24, 0, .56), (.42, -.02, .42), (.50, -.02, .18))], .055, .014, gd, 'hips')
@item('ladle')
def _():
    M = RY(-32); tube([M @ Vector((0, .02, -.16)), M @ Vector((.02, .02, .2)), M @ Vector((0, .02, .58)), M @ Vector((.08, .02, .68)), M @ Vector((.14, .02, .60))], lambda t: .030 - .012 * t, brz, n=10, steps=26, **B); lathe([(.265, .02), (.28, 0), (.26, -.14), (.17, -.25), (0, -.29), (0, -.26), (.15, -.22), (.235, -.13), (.25, 0), (.265, .02)], brz, n=36, c=(.02, -.06, -.28), bone='hips')
    ball((.02, -.06, -.24), (.215, .215, .10), gem('g_soul', '#48f0a0', .9, .1, .4), n=30, m=14, **B)
    for k in range(3): x = -.10 + k * .11; tube([(x, -.10, -.2), (x + .05, -.12, -.02), (x - .04, -.12, .12 + .05 * k), (x + .03, -.12, .28 + .05 * (k == 1))], lambda t: .042 * (1 - t) + .003, grn, n=8, steps=20, **B)
@item('stillwater')
def _():
    drip((0, 0, -.18), .32, aqua); ringt((0, .0, -.18), .345, .022, slv, n=40, a0=-3.9, a1=.76); [tube([(s * .245, 0, .06), (s * .13, 0, .28), (0, 0, .46)], .022, slv, n=9, steps=14, **B) for s in (-1, 1)]; ringt((0, 0, .52), .065, .018, slv); stone_((0, -.03, .42), .04, saph, setm=slv)
    for i in range(5): a = -PI / 2 + (i - 2) * .5; ball((math.cos(a) * .35, -.02, -.18 + math.sin(a) * .35), (.028,) * 3, slv, n=12, m=8, **B)
    cord([(-.38, 0, .66), (-.16, 0, .6), (0, 0, .575), (.16, 0, .6), (.38, 0, .66)], .012, blk)
# ---- finished defence
def cuirass(m, tr, puff=.18, th=.05, w=.05):
    chest(m, puff=puff, th=th); f = lambda a, z: ((lambda v: (math.sin(a) * .455 * (.86 + .19 * smooth(v * 1.25)), .2 - math.cos(a) * (.255 + puff * math.sin(v * PI * .92 + .2)) - .03, z))((z + .46) / .9))
    for z in (-.44, -.2): tube([f(lerp(-1.35, 1.35, i / 20), z) for i in range(21)], w * .55, tr, n=8, steps=40, **B)
    tube([(-.25, -.14, .43), (-.185, -.22, .25), (0, -.29, .14), (.185, -.22, .25), (.25, -.14, .43)], w * .6, tr, n=9, steps=26, **B)
    for s in (-1, 1): ball((s * .44, .0, .30), (.19, .22, .16), m, n=26, m=16, **B); tube([(s * .44 + math.cos(a) * .185, math.sin(a) * .215, .22) for a in [TAU * i / 24 for i in range(25)]], w * .45, tr, n=7, steps=44, cap=(0, 0), **B)
    return f
@item('bramble')
def _():
    f = cuirass(irn, brz)
    for k in range(4):
        P_ = [Vector(f(lerp(-1.1, 1.1, t) * (1 if k % 2 else -1), lerp(-.40 + k * .10, .02 + k * .12, t) + .06 * math.sin(t * 8 + k))) + Vector((0, -.035, 0)) for t in [i / 14 for i in range(15)]]; tube(P_, .024, thorn, n=8, steps=50, **B)
        for i in range(1, 14): d = Vector((math.sin(i * 2.3) * .6, -1, math.cos(i * 1.9) * .8)).normalized(); tube([P_[i], P_[i] + d * .085], lambda t: .019 * (1 - t) + .001, thorn if i % 3 else ruby, n=6, steps=2, **B)
@item('bulwark')
def _():
    M = RZ(-20) @ RY(6); O = [(-.33, .42), (0, .52), (.33, .42), (.36, .05), (.27, -.30), (0, -.56), (-.27, -.30), (-.36, .05)]; P2(O, .08, stl, M, bevel=.03); P2([(x * .84, y * .86) for x, y in O], .10, metal('i_cold', '#5a8fc4', rgh=.22, wearcol='#e6f6ff'), M, bevel=.02); tube([M @ Vector((x * .92, -.05, y * .93)) for x, y in O + O[:1]], .022, slv, n=8, steps=60, cap=(0, 0), **B)
    for i in range(6): a = TAU * i / 6 + PI / 6; [tube([M @ Vector((0, -.075, 0)), M @ Vector((math.cos(a) * .24, -.075, math.sin(a) * .27))], .020, ice, n=6, steps=3, **B)] + [tube([M @ Vector((math.cos(a) * .15, -.075, math.sin(a) * .165)), M @ Vector((math.cos(a + d) * .22, -.075, math.sin(a + d) * .24))], .013, ice, n=5, steps=2, **B) for d in (-.4, .4)]
    stone_((0, -.09, 0), .075, ice, M, setm=slv)
@item('mantle')
def _():
    def f(u, v): a = lerp(-1.62, 1.62, u); w = lerp(.54, .24, v ** .7); fo = .035 * math.sin(u * 40) * (1 - v); return Vector((math.sin(a) * (w + fo), .10 - math.cos(a) * (w * .62 + fo), lerp(-.44, .26, v)))
    sheet(f, 64, 20, dusk, su=1.5, sv=.8, solid=.022, **B); tube([f(i / 40, 0) + Vector((0, -.01, .0)) for i in range(41)], .024, gd, n=8, steps=90, **B); tube([f(i / 40, .16) + Vector((0, -.012, .0)) for i in range(41)], .010, gd, n=6, steps=90, **B)
    for i in range(12): a = lerp(-1.7, 1.7, i / 11); ball((math.sin(a) * .25, .10 - math.cos(a) * .2, .29), (.075, .07, .065), wool, n=14, m=10, **B)
    for s in (-1, 1): ball((s * .36, -.03, .17), (.18, .2, .12), gd, n=26, m=16, **B); stone_((s * .37, -.21, .18), .04, ruby, setm=drk)
    ringt((0, -.16, .16), .075, .02, gd); stone_((0, -.16, .16), .062, ambr)
@item('heartwood')
def _():
    f = cuirass(bark, wd, puff=.2); stone_((0, -.29, -.02), .115, emer, setm=wd, facet=True)
    for i in range(7): a = TAU * i / 7; tube([(math.cos(a) * .12, -.29, -.02 + math.sin(a) * .12), (math.cos(a + .3) * .23, -.25, -.02 + math.sin(a + .3) * .22), tuple(Vector(f(max(-1.2, min(1.2, math.cos(a) * 1.0)), max(-.42, min(.16, math.sin(a) * .38)))))], lambda t: .022 * (1 - t * .7), grn if i % 2 else wd, n=6, steps=12, **B)
    for s in (-1, 1): [leaf(Tr(s * .42, -.08, .40) @ RY(s * (20 + 50 * i)) @ RX(20), .2, .1, leafm, 'hips') for i in range(3)]
@item('dawn')
def _():
    lathe([(0, -.05), (.26, -.045), (.30, 0), (.26, .045), (0, .06)], gd, n=48, M=Tr(0, 0, .02) @ RX(90), bone='hips'); ringt((0, -.05, .02), .22, .018, crm); stone_((0, -.055, .02), .13, ambr, setm=gd)
    for i in range(16): a = TAU * i / 16; L = .24 if i % 2 == 0 else .14; tube([(math.cos(a) * .28, 0, .02 + math.sin(a) * .28), (math.cos(a) * (.28 + L), 0, .02 + math.sin(a) * (.28 + L))], lambda t: .045 * (1 - t) + .003, gd if i % 2 == 0 else hotw, n=8, steps=3, **B)
    for s in (-1, 1): [feather(Tr(s * .20, -.05, -.10) @ RY(s * (62 + i * 17)), .58 - .07 * i, .11, crm, 'hips', bend=.08, quill=gd) for i in range(4)]
@item('seal')
def _():
    M = RX(-26) @ RY(16); lathe([(0, .06), (.27, .06), (.30, .02), (.30, -.05), (.26, -.09), (0, -.09)], gd, n=44, M=M @ Tr(0, 0, -.26), bone='hips'); lathe([(0, .52), (.07, .50), (.115, .42), (.10, .33), (.045, .27), (.05, .10), (.12, 0), (0, 0)], wdk, n=30, M=M @ Tr(0, 0, -.2), bone='hips'); [ringt((0, 0, 0), r, .016, gd, M @ Tr(0, 0, z) @ Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))) for z, r in ((.08, .058), (-.17, .12), (.30, .058))]
    ball(tuple(M @ Vector((0, 0, .38))), (.06,) * 3, ruby, n=20, m=14, **B); q = Tr(.10, -.12, -.36); lathe([(0, .02), (.3, .02), (.33, 0), (.33, -.03), (0, -.03)], wax, n=30, M=Tr(.12, -.05, -.42), bone='hips', fn=lambda a, t: 1 + .08 * math.sin(a * 5 + 1) + .04 * math.sin(a * 11))
@item('ember')
def _():
    f = cuirass(plain('i_char', '#1d1917', rgh=.5, wear=.6, wearcol='#6a4a36', bump=1.0), brz)
    for k in range(9): a0, z0 = rn.uniform(-1, 1), rn.uniform(-.4, .1); P_ = [Vector(f(a0, z0)) + Vector((0, .008, 0))]; [P_.append(Vector(f(max(-1.25, min(1.25, a0 + rn.uniform(-.45, .45) * (j + 1) * .6)), max(-.42, min(.2, z0 + .10 * (j + 1) * (1 if k % 2 else -1))))) + Vector((0, .008, 0))) for j in range(3)]; tube(P_, lambda t: .020 * (1 - t * .6), hot, n=6, steps=16, **B)
    stone_((0, -.31, -.02), .09, ambr, setm=brz); [tube([(s * .44, -.02, .42), (s * (.47 + .03 * k), -.04, .54 + .05 * k), (s * (.42 + .04 * k), -.02, .64 + .05 * k)], lambda t: .05 * (1 - t) + .003, hot if k else hotw, n=8, steps=10, **B) for s in (-1, 1) for k in range(2)]
@item('gravel')
def _():
    pts = []
    for i in range(34):
        for _k in range(60):
            x, z = rn.uniform(-.46, .46), rn.uniform(-.5, .44); q = (x / .42) ** 2 + ((z + .04) / .42 - abs(x / .42) ** .66 * .72) ** 2
            if q < 1 and all((x - a) ** 2 + (z - b) ** 2 > .013 for a, b in pts): pts.append((x, z)); break
    for i, (x, z) in enumerate(pts): _shard((x, -.10 * (1 - (x * x + z * z) * 2.2) + rn.uniform(-.02, .02), z), 1.0, rock if i % 3 else rockd, seed=300 + i, n=9, m=6, sq=(rn.uniform(.085, .13), .15, rn.uniform(.085, .13)))
    ball((0, .0, .02), (.30, .10, .27), hot, n=26, m=16, **B); [leaf(Tr(x, -.16, z) @ RY(a), .13, .07, leafm, 'hips') for x, z, a in ((-.2, .30, -20), (-.13, .34, 30))]
# ---- things only the spells and skills use
@item('p_chain')
def _():
    links([(-.62, 0, .40), (-.40, 0, .26), (-.20, -.02, .12)], .12, .036, irn, 'hips'); links([(.20, -.02, -.12), (.40, 0, -.26), (.62, 0, -.40)], .12, .036, irn, 'hips'); ringt((-.06, 0, .05), .11, .036, stl, RY(35) @ RX(20), a0=.6, a1=4.4); ringt((.09, -.02, -.05), .11, .036, stl, RY(215) @ RX(20), a0=.6, a1=4.2)
@item('p_mend')
def _():
    P2([(.13 * a, .13 * b) for a, b in ((-1, 3), (1, 3), (1, 1), (3, 1), (3, -1), (1, -1), (1, -3), (-1, -3), (-1, -1), (-3, -1), (-3, 1), (-1, 1))], .16, emer, I4, bevel=.05); [leaf(Tr(.16, -.12, -.16) @ RY(a), .30, .15, leafm, 'hips') for a in (60, 105, 150)]
@item('p_ward')
def _():
    O = [(-.40, .40), (0, .48), (.40, .40), (.40, .02), (.28, -.30), (0, -.54), (-.28, -.30), (-.40, .02)]; P2(O, .10, gd, I4, bevel=.035); P2([(x * .82, y * .84) for x, y in O], .13, blu, I4, bevel=.02); P2([(x * .82, y * .84) for x, y in O], .10, metal('i_wd', '#3e74c8', rgh=.24, wearcol='#dcecff'), Tr(0, -.03, 0), bevel=.02); [tube([(math.cos(a) * .10, -.10, math.sin(a) * .10), (math.cos(a) * .25, -.10, math.sin(a) * .27)], lambda t: .036 * (1 - t) + .003, gd, n=7, steps=3, **B) for a in [TAU * i / 8 for i in range(8)]]; stone_((0, -.11, 0), .10, saph, setm=gd)
@item('p_spite')
def _():
    ringt((0, 0, 0), .36, .06, drk, n=40); lathe([(0, -.03), (.33, -.02), (.33, .02), (0, .03)], slv, n=40, M=RX(90), bone='hips')
    for i in range(12): a = TAU * i / 12; tube([(math.cos(a) * .37, 0, math.sin(a) * .37), (math.cos(a + .1) * .60, -.03, math.sin(a + .1) * .60)], lambda t: .055 * (1 - t) + .002, drk if i % 2 else ruby, n=8, steps=4, **B)
    stone_((0, -.05, 0), .10, ruby, setm=drk)
@item('p_reap')
def _():
    M = RY(-30); tube([M @ Vector((0, 0, -.72)), M @ Vector((.03, 0, -.1)), M @ Vector((0, 0, .46))], .032, wdk, n=10, steps=12, **B); T = [(.30 + .52 * math.cos(a), -.06 + .52 * math.sin(a)) for a in [lerp(2.1, .25, i / 18) for i in range(19)]]; I = [(.28 + .44 * math.cos(a), -.15 + .46 * math.sin(a)) for a in [lerp(.42, 1.95, i / 14) for i in range(15)]]
    P2(T + I, .045, stl, M, bevel=.018); [tube([M @ Vector((0, 0, z)), M @ Vector((0, 0, z - .06))], .05, gd, n=12, steps=2, **B) for z in (.46, .28, -.62)]; stone_((0, -.05, .38), .042, ruby, M, setm=gd)
@item('p_cull')
def _():
    M = RY(34); P2([(-.24, .52), (.18, .58), (.22, .02), (.10, -.04), (-.20, -.02)], .07, stl, M @ Tr(0, 0, .02), bevel=.028); tube([M @ Vector((.09, -.04, .47)), M @ Vector((.09, .06, .47))], .05, blk, n=14, steps=2, **B); grip(.42, .046, wdk, M @ Tr(-.02, 0, 0), wrap=ler, pom=gd); box(tuple(M @ Vector((-.02, 0, 0))), (.18, .12, .07), gd, bevel=.02, rot=M.to_3x3(), **B)


# ---- the studio
def studio(size):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 40; sc.cycles.use_denoising = True; sc.cycles.use_adaptive_sampling = True; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = size; sc.cycles.max_bounces = 8; sc.view_settings.view_transform = 'AgX' if False else 'Standard'; sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('TH', 2)); sc.render.image_settings.color_mode = 'RGBA'; sc.cycles.film_transparent_glass = False
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree; tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); rp_ = nt.nodes.new('ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'], sp.inputs[0]); mp = nt.nodes.new('ShaderNodeMapRange'); mp.inputs[1].default_value = -1; mp.inputs[2].default_value = 1; nt.links.new(sp.outputs[2], mp.inputs[0]); nt.links.new(mp.outputs[0], rp_.inputs[0]); e = rp_.color_ramp.elements; e[0].color = (.05, .035, .03, 1); e[1].color = (1.0, .92, .8, 1)
    for p, c in ((.42, (.09, .07, .07, 1)), (.56, (.22, .24, .32, 1)), (.72, (.75, .72, .7, 1))): e.new(p).color = c
    nt.links.new(rp_.outputs[0], nt.nodes['Background'].inputs[0]); nt.nodes['Background'].inputs[1].default_value = .75
    def area(loc, sz, pw, col):
        l = bpy.data.lights.new('a', 'AREA'); l.shape = 'DISK'; l.size = sz; l.energy = pw; l.color = col; o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    area((-2.2, -2.6, 2.8), 1.4, 210, (1, .93, .82)); area((2.6, 1.8, 1.4), 1.0, 230, (.62, .78, 1)); area((-2.4, 1.9, -.4), 1.0, 90, (1, .72, .42)); area((.6, -3.2, -1.6), 1.6, 26, (.9, .9, 1))
    cd = bpy.data.cameras.new('c'); cd.lens = 85; cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; return sc, cam


def shoot(name, sc, cam, el=12, az=0, pad=1.05):
    PARTS.clear(); fn = ALL[name]; (fn(name) if fn.__code__.co_argcount else fn()); obs = list(PARTS); bpy.context.view_layer.update()
    P_ = np.array([o.matrix_world @ v.co for o in obs for v in o.data.vertices]); a, e = math.radians(az), math.radians(el); d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))); q = (-d).to_track_quat('-Z', 'Y'); R = np.array(q.to_matrix()); u, v = P_ @ R[:, 0], P_ @ R[:, 1]; c = R[:, 0] * (u.max() + u.min()) / 2 + R[:, 1] * (v.max() + v.min()) / 2 + R[:, 2] * float((P_ @ R[:, 2]).mean()); s = max(u.max() - u.min(), v.max() - v.min()) * pad
    cam.rotation_euler = q.to_euler(); D = s / (2 * math.tan(cam.data.angle / 2)); cam.location = Vector(c) + d * (D + s * .3); sc.render.filepath = f'{OUTD}/{name}.png'; bpy.ops.render.render(write_still=True)
    for o in obs: bpy.data.objects.remove(o, do_unlink=True)


if __name__ == '__main__':
    import time
    A = sys.argv[1:]; names = list(ALL)
    if A and '/' in A[0]: i, n = map(int, A[0].split('/')); names = names[i::n]
    elif A: names = A
    sc, cam = studio(int(os.environ.get('SIZE', 288))); t0 = time.time()
    for k in names:
        try: shoot(k, sc, cam); print('OK', k, f'{time.time() - t0:.0f}s', flush=True)
        except Exception as ex:
            import traceback; print('BAD', k, repr(ex), traceback.format_exc().splitlines()[-2][:160], flush=True); [bpy.data.objects.remove(o, do_unlink=True) for o in list(PARTS)]
