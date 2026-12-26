# Puts every small picture of the game together: item, skill, spell and attack icons, faces, loading cards.
# python icons.py [icons|faces|cards|all]   needs the cut-outs from items.py (IC) and tools/look/shots.mjs (SH)
import numpy as np, json, sys, os
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter as G, map_coordinates, zoom
IC, SH = os.environ.get('IC', '/tmp/work/ic/'), os.environ.get('SH', '/tmp/work/sh/')
ROOT = os.path.abspath(os.path.dirname(__file__) + '/../../assets') + '/'; OUT = os.environ.get('OUT', ROOT + 'ui/')
REAL = set(os.environ.get('REAL', '').split(','))  # heroes drawn as real people, cut out by tools/look/cut.mjs
S = 256
lin = lambda h: (np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255.) ** 2.2
y, x = np.mgrid[0:S, 0:S].astype(float); x = (x + .5) / S * 2 - 1; y = (y + .5) / S * 2 - 1; r = np.hypot(x, y)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
def noise(f, seed, oct=4, X=None, Y=None):
    t = np.random.default_rng(seed); X = (x if X is None else X) * f; Y = (y if Y is None else Y) * f; o = 0; amp = 1.; tot = 0
    for k in range(oct): o = o + amp * map_coordinates(t.random((64, 64)), [(Y * 2 ** k + 32 + 9.1 * k) % 64, (X * 2 ** k + 32 + 5.3 * k) % 64], order=1, mode='grid-wrap'); tot += amp; amp *= .55
    return np.clip((o / tot - .5) * 1.9 + .5, 0, 1)
FX = np.asarray(Image.open(ROOT + 'fx.webp').convert('RGB')) / 255.
CN = 'soft dot streak spark ring shock smoke smoke2 water flame flame2 arc arc2 cuts leaf petal feather drop splash zapring ink ink2 rock cloud crack crack2 seal wheel bolt bolt2 bubble chunk orb wave brush wind beam puff ward burst chev plus speed hit glint swirl net halo'.split()
def cell(n): i = CN.index(n); return FX[i // 8 * 256:i // 8 * 256 + 256, i % 8 * 256:i % 8 * 256 + 256]
def place(im, s, cx, cy, rot=0, fx=1, sy=1.):
    # im: h,w,c float; s: size as part of the icon; cx, cy: -1..1
    a = np.radians(rot); X, Y = x - cx, y - cy; U = (X * np.cos(a) + Y * np.sin(a)) / s * fx; V = (-X * np.sin(a) + Y * np.cos(a)) / (s * sy); h, w = im.shape[:2]
    k = max(h, w) / (S * s)
    if k > 1.3: im = G(im, (k * .42, k * .42, 0))
    return np.stack([map_coordinates(im[..., c], [(V + 1) / 2 * h - .5, (U + 1) / 2 * w - .5], order=1, mode='constant') for c in range(im.shape[2])], -1)
def cut(n):
    p = (IC if os.path.exists(IC + n + '.png') else SH) + n + '.png'; a = np.asarray(Image.open(p).convert('RGBA')) / 255.; al = a[..., 3]; ys, xs = np.where(al > .05); m = max(np.ptp(ys), np.ptp(xs)) // 2 + 6; cy, cx = (ys.min() + ys.max()) // 2, (xs.min() + xs.max()) // 2
    b = np.pad(a, ((m, m), (m, m), (0, 0)))[cy:cy + 2 * m, cx:cx + 2 * m].copy(); b[..., :3] = b[..., :3] ** 2.2 * b[..., 3:]; return b
class Pic:
    def __init__(s, c, seed=1, cx=0., cy=.05, power=1., style='swirl'):
        c = lin(c) if isinstance(c, str) else c; s.c = c; d = np.hypot(x - cx, y - cy); f = np.exp(-(d / .85) ** 2 * 1.4)
        wx = x + (noise(1.6, seed) - .5) * .9; wy = y + (noise(1.6, seed + 1) - .5) * .9
        if style == 'swirl': a = np.arctan2(wy - cy, wx - cx) + np.log(np.hypot(wx - cx, wy - cy) + .15) * 1.6; e = noise(1, seed + 2, 4, np.cos(a) * 2.2 + 3, np.sin(a) * 2.2)
        elif style == 'rays': a = np.arctan2(y - cy, x - cx); e = .35 + .65 * noise(1, seed + 2, 3, np.cos(a) * 5, np.sin(a) * 5)
        elif style == 'streak': e = noise(1, seed + 2, 4, (wx + wy) * .7, (wx - wy) * 4.5)
        else: e = noise(2.2, seed + 2, 5, wx, wy)
        g = (.05 + .62 * f * (.22 + 1.15 * e ** 1.7)) * power; hot = np.clip(f * e ** 3 * 1.1 * power, 0, 1)
        s.o = c * g[..., None] * .9 + hot[..., None] * (c * .5 + .25 * c.max()) * .8 + np.array([.004, .0035, .005]); s.o *= (1 - .75 * sm(.75, 1.45, r))[..., None]
    def fx(s, n, col, sz, cx=0, cy=0, rot=0, k=1., hot=1., flip=1, sy=1., solid=0):
        q = place(cell(n), sz, cx, cy, rot, flip, sy); c = lin(col) if isinstance(col, str) else col; a = np.clip(q[..., 0], 0, 1)[..., None]; h = np.clip(q[..., 1], 0, 1)[..., None]
        light = c * a * k + (np.array([1, .97, .9]) * h * a * hot * .9)
        if solid: s.o = s.o * (1 - a * solid) + light * a
        else: s.o = s.o + light
        return s
    def put(s, n, sz=.86, cx=0, cy=0, rot=0, flip=1, rim=1., glow=.9, dark=.6, ghost=0, tint=None, a=1., gain=1.12, gc=None, trail=None):
        im = cut(n) if isinstance(n, str) else n; q = place(im, sz, cx, cy, rot, flip); al = np.clip(q[..., 3], 0, 1); rgb = q[..., :3] * gain; gc = s.c if gc is None else lin(gc)
        if trail:
            for i in range(trail[2], 0, -1): t = place(im, sz, cx + trail[0] * i, cy + trail[1] * i, rot, flip); ta = np.clip(t[..., 3], 0, 1)[..., None] * (.42 / i); s.o = s.o * (1 - ta * .5) + (t[..., :3] * .25 + gc * 1.1 * np.clip(t[..., 3:4], 0, 1)) * ta
        if glow: b = G(al, 11) * 1.1 + G(al, 4) * .55; s.o = s.o + gc * (b * glow * a)[..., None]
        if dark: b = np.clip(np.roll(G(al, 5), (5, 3), (0, 1)) * 1.2, 0, 1); s.o = s.o * (1 - (b * dark * a))[..., None]
        if tint is not None: L = rgb.mean(-1, keepdims=True); rgb = rgb * .25 + lin(tint) * L * 2.4
        if rim: e = np.clip(al - np.roll(G(al, 1.6), (3, -3), (0, 1)), 0, 1) * al; rgb = rgb + (gc * 1.5 + .25)[None, None] * (e * rim)[..., None]
        if ghost: a = a * (1 - ghost); 
        s.o = s.o * (1 - al * a)[..., None] + rgb * a; return s
    def done(s, v=.78):
        o = s.o * (1 - v * sm(.8, 1.4, r))[..., None]; o = o + np.maximum(0, G(o, (6, 6, 0)) - .25) * .35; o = 1 - np.exp(-o * 1.6); g = np.clip(o, 0, 1) ** (1 / 2.2); m = g.mean(-1, keepdims=True); return np.clip(m + (g - m) * 1.12, 0, 1)
def cap(im, px): return Image.fromarray((im * 255 + .5).astype(np.uint8)).resize((px, px), Image.LANCZOS).filter(ImageFilter.UnsharpMask(.8, 60, 0))
BG = dict(mae='#1f9a86')  # another color behind the portrait and the card, where the hero's own color hides the hair
TRUE = {'mae'}  # drawn heroes keep the exact colors of their cut-out: this undoes the film curve that comes later
def keep(im, k):
    a = np.maximum(im[..., 3:], 1e-4); c = np.clip(im[..., :3] / a, 0, 1); im = im.copy(); im[..., :3] = -np.log(1 - c * .965) / k * im[..., 3:]; return im
HC = dict(onyx='#e0a63a', ken='#d9742e', emman='#c43a1e', bourbon='#5f9a3a', harry='#2f9fb4', shade='#7a93b8', william='#2f9be0', mae='#e0402e', kalpe='#3f78e0', calli='#7f93b8', henry='#3a6fd0',
          allam='#e8a81e', shifter='#e07898', santa='#d03a28', aquilles='#c8883a', euan='#b8944a', rime='#58b4e8', tether='#4a66d0', seedea='#2cb0a6', cassio='#d0582a', dextar='#c42a38', vi='#9a58e0')
D = {}
def icons():
    import re; src = open(ROOT + '../src/sim/items.js').read(); cats = dict(atk='#8a3a22', mag='#2a5a9a', **{'def': '#3f7a5c'}, boot='#7a5a34', jng='#5d7a2e')
    its = re.findall(r"item\('(\w+)', '[^']*', '(\w+)', (\d+), \{[^}]*\}(?:, (\[[^\]]*\]))?", src)
    for i, (k, c, cost, fr) in enumerate(its):
        t = 1 if not fr or fr == '[]' else 3 if int(cost) > 1300 else 2; q = Pic(lin(cats[c]) * (.55 + .2 * t), 40 + i, power=.55 + .15 * t, style='rays' if t == 3 else 'cloud')
        if t == 3: q.fx('halo', '#ffcf70', .95, k=.16, hot=.05)
        q.put(k, .84, 0, .0, glow=.5 + .2 * t, dark=.75, rim=.7); D['it_' + k] = q.done()
    for k, h in HC.items(): D['at_' + k] = Pic(h, 7, style='streak', power=.8)
    w = lambda k: D['at_' + k]
    w('onyx').fx('arc', '#ffd27a', .9, 0, 0, 20, .5).put('w_onyx', .96, 0, 0, 12); w('ken').put('w_ken', .84); w('emman').fx('arc2', '#ff8a4a', 1., .02, -.05, -30, .8).put('w_emman', .92, -.03, .03, -8); w('bourbon').fx('crack', '#b8ff8a', 1., 0, .1, 0, .7).put('w_bourbon', .92, 0, 0)
    w('harry').fx('arc', '#8ff0ff', .95, 0, 0, -20, .6).put('w_harry', .98, 0, 0, 22); w('shade').fx('cuts', '#d5e6ff', .95, 0, 0, -20, .8).put('w_shade', .88); w('william').fx('zapring', '#7fd8ff', .9, 0, 0, 0, .6).put('w_william', .94, 0, 0, 38); w('mae').fx('swirl', '#ff8a6a', 1.05, 0, 0, 0, .8).put(keep(cut('w_mae'), 1.6), .86, gain=1.)
    w('kalpe').fx('arc2', '#a8d0ff', 1.05, 0, 0, 10, 1.).put('w_kalpe', *((1.1, 0, 0, -40) if 'kalpe' in REAL else (.95, 0, 0, 6))); w('calli').fx('brush', '#e8eef8', .95, 0, .1, -35, .5, .2).put('w_calli', .95, 0, 0, 22); w('henry').fx('crack2', '#8fd0ff', 1., 0, 0, 0, .7).put('w_henry', .94, 0, 0, 18)
    w('allam').fx('bolt', '#ffe680', .9, 0, -.05, 90, 1.2).put('w_allam', .95, 0, 0).fx('zapring', '#fff0a8', .5, .55, -.1, 0, .9).fx('zapring', '#fff0a8', .5, -.55, .2, 90, .9); w('shifter').fx('hit', '#ffd0dc', .95, 0, 0, 0, .8).put('w_shifter', .95); w('santa').fx('glint', '#fff0c0', .5, .5, -.5).put('d_gift', .84, 0, .02, -10, trail=(-.14, .1, 2)); w('aquilles').fx('arc', '#ffd890', .95, 0, 0, -20, .6).put('w_aquilles', .96)
    w('euan').fx('arc', '#ffe8a8', 1., 0, 0, -30, .9).put('d_card0', .8, .04, -.02, 24, trail=(-.15, .08, 3)); w('rime').fx('zapring', '#d8f6ff', .7, .3, -.3, 0, .5).put('w_rime', .98, 0, 0, 22); w('tether').fx('cuts', '#c8d4ff', .95, 0, 0, -20, .8).put('w_tether', .9); w('seedea').fx('bubble', '#a8fff4', .5, .44, .42, 0, .9).fx('bubble', '#a8fff4', .26, -.6, -.2, 0, .9).put('w_seedea', 1., 0, 0, 30, gain=1.4)
    w('cassio').fx('hit', '#ffc890', .9, .1, .1, 0, .8).put('s_cassio_fist', .92); w('dextar').fx('streak', '#ff8a90', 1., 0, 0, 8, 1.2).put('w_dextar', .94, 0, 0, -6); w('vi').fx('seal', '#d8b0ff', .95, 0, 0, 0, .5).put('d_facet', .8, 0, 0, -20, trail=(-.12, .06, 2))
    def P(k, sk, seed=11, **o): q = D[f'{k}_{sk}'] = Pic(o.pop('col', HC[k]), seed + len(D), **o); return q
    # Onyx, the archer
    P('onyx', 'p', style='rays').fx('ring', '#ffd98a', .8, .12, -.12, k=1.1).fx('ring', '#ffd98a', .42, .12, -.12, k=1.1).put('b_arrow', .95, -.08, .08, -64, trail=(-.09, .09, 2)).fx('glint', '#fff0c0', .5, .16, -.2)
    P('onyx', 'rico', style='streak').fx('streak', '#ffd27a', .75, -.38, .42, -52, 1.6).fx('streak', '#ffd27a', .72, .36, .1, 40, 1.4).put('b_arrow', .62, .3, -.42, -72).put('b_arrow', .52, -.42, .3, -78, a=.9).fx('hit', '#ffe0a0', .42, .0, -.12, 0, 1.2).fx('hit', '#ffe0a0', .3, .72, .52, 0, 1.)
    P('onyx', 'fade', style='cloud', col='#5a6a78').fx('smoke', '#aab8c8', .95, -.1, .1, 0, .35, .1).put('s_onyx_fade', .9, .03, .02, trail=(-.16, .02, 3)).fx('smoke2', '#8494a6', .8, -.35, .45, 0, .4, .1).fx('wind', '#dfe8f0', .9, -.2, 0, 0, .6)
    P('onyx', 'long', style='rays', power=1.2).fx('beam', '#ffce6a', .95, .0, .0, 50, 1.8, 1.2).fx('speed', '#ffd98a', 1., .3, -.25, 0, .8).put('b_longarrow', 1., .02, -.02, -74, gain=1.5).fx('spark', '#fff0c0', .6, .52, -.42)
    # Ken, the tracker
    P('ken', 'p').put('b_hatchet', .82, -.12, 0, 22, -1).put('b_hatchet', .82, .12, 0, -22).fx('glint', '#ffe0b0', .5, .0, -.35)
    P('ken', 'net', style='streak').put('b_net', .86, .02, .0, 10, trail=(-.12, .1, 2)).fx('wind', '#ffd8a8', .9, -.2, .3, -30, .6)
    P('ken', 'toss', style='rays').put('b_boulder', .72, .05, -.1, 0, trail=(-.14, .14, 3)).fx('speed', '#ffcf9a', 1., .05, -.05, 0, .8).fx('chunk', '#b09070', .16, -.6, .55, 20).fx('chunk', '#b09070', .12, -.3, .74, 70)
    P('ken', 'slide', style='streak', power=1.1).put('b_boulder', .44, -.46, -.42, 30, trail=(-.08, -.09, 2)).put('b_boulder', .58, .42, -.22, 110, trail=(-.06, -.12, 2)).put('b_boulder', .7, -.14, .34, 0, trail=(-.05, -.13, 2)).fx('puff', '#d8a878', .8, .1, .8, 0, .5, .1).fx('smoke', '#c89868', .7, -.5, .85, 0, .4, .1)
    # Emman, the bear hunter
    P('emman', 'p', style='rays').fx('cuts', '#ff9a5a', 1., 0, 0, 0, 1.3).put('w_emman', .9, .02, 0, 10)
    P('emman', 'trap').put('b_trap', .92, 0, .05).fx('glint', '#ffd0b0', .45, -.4, .15)
    P('emman', 'drive', style='streak', power=1.1).fx('arc2', '#ff8a4a', 1.05, .1, 0, 0, .9).put('s_emman_drive', .92, 0, 0, trail=(-.15, .02, 3)).fx('speed', '#ffb080', 1., 0, 0, 0, .5)
    P('emman', 'bear', style='rays', power=1.25).fx('burst', '#ff5a2a', .98, 0, 0, 0, .7, .4).put('a_bear', 1.02, .02, .06).fx('cuts', '#ffd0a0', .9, 0, .05, 90, .9)
    # Bourbon, the mossy mountain
    P('bourbon', 'p').fx('halo', '#b8ff9a', .95, k=.5, hot=.1).put('a_little', .8, 0, .04).fx('glint', '#e8ffd0', .4, -.35, -.35)
    P('bourbon', 'lash', style='streak').put('b_root', .92, 0, .02).fx('leaf', '#a8e06a', .2, -.6, -.45, 40, .9, .3).fx('leaf', '#a8e06a', .17, .62, -.3, -50, .9, .3).fx('crack', '#c8ff9a', .8, 0, .62, 0, .6, sy=.4)
    P('bourbon', 'wall').put('b_wall', 1.1, 0, .06, 8).fx('puff', '#c8b890', .7, -.4, .65, 0, .35, .1).fx('puff', '#c8b890', .7, .4, .65, 0, .35, .1)
    P('bourbon', 'last', style='rays', power=1.2).fx('crack2', '#caff8a', 1.1, 0, .3, 0, 1.2).put('s_bourbon_last', .9, 0, -.02).fx('shock', '#a8ff7a', .95, 0, .72, 0, .9, .6, sy=.35)
    # Harry, the harbour keeper
    P('harry', 'p', style='rays', col='#c08a2e').fx('halo', '#ffd070', 1., 0, .05, k=.7, hot=.2).put('p_storm', .84, 0, .0)
    P('harry', 'reel', style='streak').fx('wind', '#9fe8ff', .9, -.3, .2, -20, .7).put('b_hook', .8, .0, .0, 10, trail=(-.13, -.02, 3)).fx('drop', '#a8ecff', .14, .55, -.5, 20, .9)
    P('harry', 'gill').put('b_gillnet', .9, 0, 0, 0).put('b_fish', .36, .05, .08, -20)
    P('harry', 'flood', style='cloud', power=1.2).fx('wave', '#5fd8f0', .98, -.02, 0, 0, 1.4, .8).fx('splash', '#c8f6ff', .75, .3, -.3, 30, .9).fx('wave', '#2fa8d0', .7, -.45, .3, 0, 1., .6).fx('bubble', '#c8f6ff', .16, .55, .45, 0, .8).fx('bubble', '#c8f6ff', .1, .3, .7, 0, .8)
    # Shade, the starling
    P('shade', 'p', style='streak').fx('arc', '#d8e8ff', .95, .05, 0, 200, .9).put('w_shade', .88, 0, .02, 0)
    P('shade', 'snuff').put('b_feather', .98, 0, 0, -78, trail=(-.1, .1, 3), gain=1.6).fx('spark', '#e8f2ff', .5, .5, -.5)
    P('shade', 'behind', style='cloud').fx('smoke', '#6a7a94', .95, 0, 0, 0, .5, .1).put('s_shade_behind', .92, 0, .02).fx('cuts', '#dcecff', .85, 0, .2, 30, .8).fx('feather', '#c8d8f0', .22, -.6, -.4, 40, .8, .3).fx('feather', '#c8d8f0', .2, .62, .4, -60, .8, .3)
    P('shade', 'vanish', style='cloud', power=.8).fx('smoke2', '#8a9ab4', 1., 0, .1, 0, .7, .1).put('f_shade', .8, 0, .02).fx('smoke', '#5c6a82', .8, -.35, .62, 0, .7, .1, solid=.6).fx('smoke2', '#5c6a82', .8, .4, .66, 90, .7, .1, solid=.6)
    # William and Greg
    P('william', 'p').put('a_greg', .88, 0, .03).fx('glint', '#cdf0ff', .35, .5, -.55)
    P('william', 'coil', style='rays').put('a_coil', .8, 0, .08).fx('bolt', '#8fe0ff', .6, -.42, -.35, 30, 1.5).fx('bolt2', '#8fe0ff', .6, .42, -.35, -35, 1.5).fx('zapring', '#a8ecff', .42, 0, -.62, 0, 1.2)
    P('william', 'fetch', style='streak', power=1.1).put('a_greg', .84, .06, .02, -8, trail=(-.15, .03, 3)).fx('speed', '#a8e4ff', 1., .3, 0, 0, .7).fx('puff', '#cfe4f0', .4, -.55, .68, 0, .5, .1)
    P('william', 'mech', style='rays', power=1.3).fx('wheel', '#8fdcff', .95, 0, 0, 0, .8).put('f_william', .74, 0, -.04).put('w_william', .84, -.4, .1, 18).fx('bolt', '#a8ecff', .7, 0, .72, 0, 1.3).fx('zapring', '#7fd4ff', 1., 0, 0, 0, .7)
    # Mae and her umbrella
    P('mae', 'p', style='rays').put(keep(cut('b_umbrella'), 1.6), .92, 0, 0, gain=1.).fx('petal', '#ffb0b8', .16, .62, .5, 30, .9, .3).fx('petal', '#ffb0b8', .13, -.65, .55, -50, .9, .3)
    P('mae', 'wind', style='swirl', power=1.1).fx('swirl', '#ffb09a', 1.15, 0, 0, 0, 1.).put(keep(cut('w_mae'), 1.6), .7, 0, 0, gain=1.).fx('wind', '#fff0e8', 1., 0, .1, 20, .8).fx('petal', '#ffc0c8', .17, .6, -.5, 60, 1., .3).fx('petal', '#ffc0c8', .14, -.62, .45, 200, 1., .3)
    P('mae', 'step', style='streak').fx('wind', '#ffd8d0', 1.1, -.1, .2, -20, .8).put(keep(cut('s_mae_step'), 1.6), 1.34, -.12, .16, 0, trail=(-.12, .05, 2), rim=.5, gain=1.).fx('petal', '#ffc0c8', .17, .7, -.6, 60, 1., .3).fx('petal', '#ffc0c8', .14, -.7, .62, 200, 1., .3)
    P('mae', 'fall', style='rays', power=1.2).put('b_lantern', .5, -.46, -.34, 8, trail=(0, -.13, 2)).put('b_lantern', .56, .46, -.2, -8, trail=(0, -.13, 2)).put('b_lantern', .72, -.02, .2, 0, trail=(0, -.14, 2)).fx('burst', '#ff7a3a', .6, 0, .9, 0, .8, .6, sy=.5).fx('spark', '#ffe8b0', .5, 0, .3)
    # Kalpe, the swordsman
    P('kalpe', 'p', style='streak').fx('arc2', '#bfe0ff', 1.1, .0, .0, 20, 1.2).fx('arc', '#7fb0ff', .85, -.05, .05, 200, .9).put('w_kalpe', *((1.12, 0, 0, -32) if 'kalpe' in REAL else (.92, 0, 0, 10)))
    P('kalpe', 'star', style='streak').put('b_star', .5, -.46, .4, 10, trail=(-.1, .09, 2)).put('b_star', .6, .4, .26, 40, trail=(-.1, .09, 2)).put('b_star', .76, .05, -.24, 0, trail=(-.12, .1, 3)).fx('glint', '#e8f4ff', .4, .15, -.5)
    P('kalpe', 'log', style='cloud').fx('smoke', '#b8c4d8', 1., 0, .05, 0, .6, .1).put('b_log', .8, 0, 0, 14).fx('smoke2', '#a8b4c8', .75, -.45, .5, 0, .6, .1, solid=.4).fx('smoke', '#a8b4c8', .65, .5, .55, 90, .6, .1, solid=.4).fx('leaf', '#a8d06a', .16, .6, -.5, 40, .9, .3)
    P('kalpe', 'hawk', style='rays', power=1.25).fx('beam', '#6aa8ff', 1., 0, -.2, 180, 1.2, .6).put('s_kalpe_hawk', *((1.34, -.06, .20, 8) if 'kalpe' in REAL else (.96, 0, .02, 18)), trail=(-.03, -.15, 3)).fx('arc2', '#d8ecff', 1.05, .05, .1, 60, 1.2)
    # Calli, who paints
    P('calli', 'p').fx('ink', '#0a0b10', .62, -.3, .2, 0, .1, .02, solid=1).fx('ink2', '#0a0b10', .6, .36, -.22, 60, .1, .02, solid=1).put('w_calli', .92, 0, 0, 26)
    P('calli', 'stroke', style='streak').fx('brush', '#07080c', 1.05, .0, .1, -28, .1, .02, solid=1).fx('brush', '#e84a3a', .7, .1, -.2, -28, .5, .1).put('w_calli', .8, .3, -.22, 30)
    P('calli', 'blot').fx('ink2', '#0a0b10', .95, 0, .18, 0, .1, .02, solid=1).put('b_pot', .66, .02, -.1, 24).fx('ink', '#0a0b10', .3, .55, .5, 0, .1, .02, solid=1)
    P('calli', 'tide', style='cloud', power=1.2, col='#8a9cc4').fx('wave', '#04050a', 1.12, .1, .05, 0, .1, .05, solid=1).fx('brush', '#04050a', 1., -.35, .35, -8, .1, .02, solid=1).put('s_calli_tide', .74, -.06, -.12).fx('ink', '#04050a', .42, .55, .6, 0, .1, .02, solid=1).fx('splash', '#d8e4ff', .5, .55, -.35, 40, .5)
    # King Henry
    P('henry', 'p', style='rays').put('w_henry', .92, 0, 0, 14).fx('splash', '#a8e0ff', .5, .35, -.45, 20, .9).fx('drop', '#c8f0ff', .14, -.5, -.3, 0, .9)
    P('henry', 'gate', style='streak').fx('wave', '#6ac8ff', 1., .06, 0, 0, 1.4, .8).put('w_henry', .82, -.12, .05, 50, trail=(-.12, 0, 2)).fx('splash', '#d8f4ff', .5, .5, .0, 90, .9)
    P('henry', 'moat').fx('water', '#3aa0e8', .8, 0, .1, 0, .9, .5).fx('shock', '#a8e4ff', .98, 0, .1, 0, 1.2, .7).put('f_henry', .62, 0, .0).fx('splash', '#c8f0ff', .5, -.55, .5, -20, .9).fx('splash', '#c8f0ff', .5, .55, .5, 20, .9)
    P('henry', 'fall', style='rays', power=1.25).fx('beam', '#6ac8ff', 1.1, 0, -.1, 180, 1.4, .8).put('s_henry_fall', .95, 0, 0).fx('splash', '#d8f4ff', .7, 0, .74, 0, 1.1).fx('shock', '#8fd8ff', .98, 0, .8, 0, 1., .6, sy=.3)
    # Allam, who runs on lightning
    P('allam', 'p', style='rays').fx('zapring', '#ffe680', .95, 0, 0, 0, 1.).put('w_allam', .82, 0, 0).fx('bolt', '#fff2b0', .5, 0, -.1, 80, 1.6)
    P('allam', 'bolt', style='streak', power=1.15).fx('bolt', '#ffe680', 1.1, -.2, .3, 60, 1.3).put('s_allam_bolt', .94, .06, 0, 0, trail=(-.17, .04, 4)).fx('speed', '#fff0a0', 1., .1, 0, 0, .7)
    P('allam', 'arc', style='rays').put('s_allam_arc', .74, -.34, .12, 0).fx('bolt', '#fff0a0', .62, .34, -.32, 38, 2.).fx('bolt2', '#ffe070', .6, .42, .3, 84, 1.8).fx('hit', '#fff6c8', .3, .7, -.66, 0, 1.4).fx('hit', '#fff6c8', .26, .8, .5, 0, 1.3).fx('zapring', '#fff6c8', .3, .1, .02, 0, 1.2)
    P('allam', 'over', style='rays', power=1.35).fx('wheel', '#ffd84a', 1., 0, 0, 0, .9).put('f_allam', .82, 0, .06).fx('bolt', '#fff2b0', .75, -.58, .1, 12, 1.5).fx('bolt2', '#fff2b0', .75, .6, 0, -10, 1.5)
    # Shifter, the jelly
    P('shifter', 'p').put('d_jelly', .8, 0, .06).fx('bubble', '#ffd8e4', .2, -.56, -.5, 0, .9).fx('bubble', '#ffd8e4', .14, .6, -.4, 0, .9).fx('halo', '#ffb0c8', .95, k=.45, hot=.1)
    P('shifter', 'roll', style='streak', power=1.1).put('d_shell', .84, .06, 0, 40, trail=(-.15, .03, 3)).fx('swirl', '#ffd8c0', 1.02, .06, 0, 0, .7).fx('puff', '#e8d0b0', .45, -.55, .7, 0, .5, .1)
    P('shifter', 'shrink', style='swirl').fx('ring', '#ffc0d4', .95, 0, .1, k=.9).fx('ring', '#ffc0d4', .68, 0, .2, k=1.).put('s_shifter_p', .62, 0, .28).fx('chev', '#ffe0ea', .3, 0, -.62, 90, 1.3)
    P('shifter', 'splash', style='rays', power=1.2).fx('splash', '#ff9ab8', 1.1, 0, .3, 0, 1.3, .5).put('s_shifter_splash', .86, 0, -.06).fx('shock', '#ffc0d4', .98, 0, .74, 0, 1.1, .6, sy=.32).fx('drop', '#ffb0c8', .15, -.66, -.3, -30, 1.2).fx('drop', '#ffb0c8', .13, .68, -.36, 30, 1.2)
    # Santa
    P('santa', 'p').put('d_coal', .8, 0, .04, trail=(-.1, .1, 2)).fx('spark', '#ffb060', .5, .1, .1).fx('smoke', '#6a5a54', .6, .3, -.6, 0, .5, .1)
    P('santa', 'gift', style='rays').fx('burst', '#ffd070', .95, 0, 0, 0, .8, .5).put('d_gift', .84, 0, .02, 12).fx('glint', '#fff4d0', .5, .45, -.45)
    P('santa', 'cane', style='streak').fx('arc2', '#ff9a90', 1.05, 0, .02, 20, 1.1).put('d_cane', .98, 0, 0, -36, gain=1.25)
    P('santa', 'sleigh', style='rays', power=1.2).fx('wind', '#fff0d8', .95, -.3, .3, -14, .7).put('d_deer0', .56, .5, -.12, -8).put('d_deer0', .56, .18, -.2, -8).put('d_sleigh', .74, -.3, .1, -8).put('d_gift', .24, -.24, .76, 20).put('d_gift', .2, .3, .66, -24)
    # Aquilles
    P('aquilles', 'p', style='rays').fx('halo', '#ffd080', .95, k=.5, hot=.1).put('s_aquilles_heel', .84, 0, 0).fx('glint', '#fff0c8', .55, .3, .3)
    P('aquilles', 'spear', style='streak', power=1.1).fx('speed', '#ffe0a0', 1., .2, 0, -30, .8).put('d_spear', 1.08, .02, 0, -58, trail=(-.1, .08, 3), gain=1.3).fx('spark', '#fff0c8', .42, .66, -.56)
    P('aquilles', 'guard', style='rays').fx('ward', '#ffcf80', 1., 0, 0, 0, .7, .4).put('s_aquilles_shield', .9, 0, .0, 0).fx('hit', '#fff0c0', .5, .34, -.26, 0, 1.3)
    P('aquilles', 'chariot', style='streak', power=1.2).fx('puff', '#d8b080', .8, -.4, .7, 0, .6, .1).put('d_horse0', .66, .4, -.08, 0, trail=(-.1, 0, 2)).put('d_chariot', .72, -.32, .12, 0).fx('speed', '#ffe0a0', 1., .2, 0, 0, .5)
    # Euan and his cards
    P('euan', 'p').put('d_card3', .5, .42, .42, 18).put('d_card2', .5, -.4, .42, -14).put('d_card1', .5, .4, -.38, 10).put('d_card0', .56, -.36, -.36, -12)
    P('euan', 'deck', style='rays').put('d_card3', .56, .58, .02, 52).put('d_card2', .6, .32, -.2, 26).put('d_card1', .62, 0, -.28, 0).put('d_card0', .6, -.32, -.2, -26).put('d_card3', .56, -.58, .02, -52).put('w_euan', .3, 0, .62, 0, a=0).fx('speed', '#ffe8a8', 1., 0, -.3, -90, .7)
    P('euan', 'double', style='cloud').put('f_euan', .72, -.32, .06, 0, -1, tint='#8a9ac8', a=.75).put('f_euan', .84, .22, .06).fx('smoke', '#8a8478', .8, -.45, .65, 0, .5, .1).fx('glint', '#fff0c0', .4, -.1, -.6)
    P('euan', 'trick', style='rays', power=1.3).fx('beam', '#ffd880', 1., 0, -.3, 180, 1.1, .6).put('d_bigcard', .96, 0, -.04, 8, trail=(0, -.12, 2)).fx('shock', '#ffe0a0', .95, 0, .82, 0, 1., .6, sy=.3)
    # Rime
    P('rime', 'p').fx('crack2', '#c8f0ff', 1., 0, 0, 20, .8).put('d_iceshot', .5, -.44, -.4, 45).put('d_iceshot', .5, .44, -.4, 135).put('d_iceshot', .5, -.44, .42, -45).put('d_iceshot', .5, .44, .42, 225).fx('glint', '#ffffff', .62, 0, 0, 0, 1.3)
    P('rime', 'spikes', style='streak').put('d_icespike', .56, -.52, .3).put('d_icespike', .72, -.06, .1).put('d_icespike', .9, .42, -.12).fx('puff', '#d8f0ff', .7, 0, .78, 0, .5, .1)
    P('rime', 'ring', style='cloud').fx('water', '#4aa8e0', .7, 0, .12, 0, .7, .4, sy=.7).put('d_icespike', .4, 0, -.46).put('d_icespike', .4, -.56, -.22).put('d_icespike', .4, .56, -.22).put('d_icespike', .46, -.6, .3).put('d_icespike', .46, .6, .3).put('d_icespike', .54, 0, .54)
    P('rime', 'white', style='swirl', power=1.35).fx('swirl', '#e0f6ff', 1.15, 0, 0, 0, 1.).put('s_rime_white', .84, 0, .02).fx('wind', '#f0fbff', 1., 0, .2, -14, .9).fx('glint', '#ffffff', .24, -.6, -.4).fx('glint', '#ffffff', .18, .62, .5).fx('glint', '#ffffff', .16, -.5, .62)
    # Tether
    P('tether', 'p', style='rays').put('f_tether', .92, 0, .04).fx('glint', '#ffd070', .34, -.16, .06).fx('glint', '#ffd070', .34, .24, .04)
    P('tether', 'line', style='streak').fx('streak', '#e8ecff', 1.05, -.2, .24, -40, 1.4).put('d_hook', .74, .24, -.2, -44, trail=(-.12, .1, 2))
    P('tether', 'zip', style='streak', power=1.1).fx('streak', '#e8ecff', 1.1, 0, -.42, -14, 1.5).put('s_tether_zip', .84, .04, .08, 12, trail=(-.14, .05, 3)).fx('speed', '#c8d4ff', 1., .1, 0, 0, .5)
    P('tether', 'cocoon', style='rays', power=1.2).fx('net', '#e8ecff', 1.1, 0, .1, 20, .55).put('d_cocoon', .96, 0, -.02, 0, gain=.95).fx('cuts', '#dfe6ff', .5, .3, .2, 30, .0)
    # Seedea
    P('seedea', 'p').fx('water', '#30d0c4', .95, 0, .2, 0, 1.2, .5, sy=.62).fx('ring', '#c0fff6', .8, 0, .2, k=.9, sy=.6).fx('bubble', '#d0fffa', .26, -.3, -.3, 0, 1.).fx('bubble', '#d0fffa', .18, .22, -.5, 0, 1.).fx('bubble', '#d0fffa', .14, .42, -.1, 0, 1.).fx('glint', '#e8fffc', .4, .1, .1)
    P('seedea', 'blow', style='rays', power=1.1).fx('water', '#28b8b0', .92, 0, .6, 0, 1.4, .7, sy=.42).fx('beam', '#6ff6ea', 1., 0, .02, 0, 1.8, 1.1).fx('beam', '#a8fff6', .7, 0, .1, 0, 1.2, .9).fx('puff', '#c8fff8', .6, 0, -.56, 0, 1.1, .5).fx('puff', '#a8f8f0', .42, -.36, -.42, 40, .9, .4).fx('puff', '#a8f8f0', .42, .36, -.42, 80, .9, .4).fx('shock', '#d8fffa', .8, 0, .6, 0, 1.1, .7, sy=.4).fx('drop', '#c8fff8', .16, -.62, .0, -20, 1.3).fx('drop', '#c8fff8', .13, .64, .06, 20, 1.3).fx('drop', '#c8fff8', .1, -.5, .3, -10, 1.3)
    P('seedea', 'lift').put('s_seedea_lift', .7, 0, .0).fx('bubble', '#a8fff4', .98, 0, 0, 0, 1.3, .6).fx('bubble', '#c8fff8', .16, -.72, .66, 0, 1.).fx('bubble', '#c8fff8', .11, .74, .7, 0, 1.)
    P('seedea', 'tidecall', style='cloud', power=1.2).fx('wave', '#3ce0d4', .7, .1, -.42, 0, 1., .6).fx('wave', '#50f0e4', .84, .34, .06, 0, 1.4, .9).put('s_seedea_call', .86, -.3, .06).fx('wave', '#8afff4', .7, .5, .5, 0, 1.4, .9).fx('drop', '#d8fffa', .12, .1, -.7, 20, 1.2)
    # Cassio
    P('cassio', 'p', style='streak').fx('flame', '#ff8a30', .8, -.4, .2, -80, .9).put('s_cassio_boot', .84, .08, .04, 0, trail=(-.13, .02, 3)).fx('speed', '#ffc890', 1., .1, 0, 0, .6)
    P('cassio', 'chain', style='swirl', power=1.1).fx('arc2', '#ff9040', 1.1, 0, 0, 0, 1.2).fx('arc', '#ffd0a0', 1., 0, 0, 180, .9).put('w_cassio', .84, 0, 0, 14)
    P('cassio', 'rev', style='streak', power=1.1).fx('flame2', '#ff8030', .9, -.42, .2, -84, 1.).put('s_cassio_rev', .92, .04, 0, 0, trail=(-.14, .02, 3)).fx('smoke', '#7a6a60', .7, -.5, .66, 0, .5, .1)
    P('cassio', 'king', style='rays', power=1.3).fx('burst', '#ff7a2a', 1., 0, 0, 0, .8, .4).put('d_bike', .98, 0, .04).fx('glint', '#fff2d0', .6, .5, -.12).fx('flame', '#ff8a30', .5, -.66, .5, -70, .9)
    # Dextar
    P('dextar', 'p').fx('arc', '#ff9aa0', .95, 0, 0, 20, .8).put('s_dextar_rapier', .9, .02, 0, 24, gain=1.3).put('s_dextar_rapier', .9, -.02, 0, -56, gain=1.3).fx('hit', '#fff0f0', .4, 0, -.05, 0, 1.2)
    P('dextar', 'blade', style='streak').fx('streak', '#ff6a78', 1.05, -.1, .1, -40, 1.3).put('d_knife', 1., .04, -.02, -62, gain=1.5, trail=(-.09, .08, 2)).fx('ring', '#ff8a94', .4, .56, -.5, k=1.2)
    P('dextar', 'red', style='streak', power=1.15).fx('streak', '#ff4a5a', 1.1, 0, .12, 0, 1.8).put('s_dextar_red', .94, .02, 0, 0, trail=(-.16, .02, 4)).fx('speed', '#ff9aa0', 1., .2, 0, 0, .5)
    P('dextar', 'last', style='rays', power=1.3).fx('wheel', '#ff5a68', .98, 0, 0, 0, .5).put('s_dextar_rapier', .8, -.1, -.5, 100, gain=1.5).put('s_dextar_rapier', .9, -.04, -.22, 90, gain=1.5).put('s_dextar_rapier', 1., .04, .06, 82, gain=1.5).put('s_dextar_rapier', .9, -.04, .34, 74, gain=1.5).put('s_dextar_rapier', .8, -.1, .6, 66, gain=1.5).fx('hit', '#ffe0e4', .55, .66, 0, 0, 1.5)
    # VI
    P('vi', 'p').fx('seal', '#c89aff', .95, 0, 0, 0, .8).put('w_vi', .96, 0, 0).fx('glint', '#f4e8ff', .5, 0, 0)
    P('vi', 'lance', style='streak', power=1.1).fx('beam', '#b070ff', .9, -.1, .1, 50, 1.1, .6).put('d_lance', 1.04, .02, 0, 150, trail=(-.11, .09, 3), gain=1.3).fx('spark', '#f0e0ff', .5, .62, -.4)
    P('vi', 'vortex', style='swirl', power=1.2).fx('swirl', '#b478ff', 1.1, 0, 0, 0, 1.6).fx('swirl', '#5a20b0', .8, 0, 0, 120, 1.4).put('d_facet', .26, -.56, -.36, 30).put('d_facet', .22, .58, .3, 200).put('d_facet', .2, .3, -.64, 120).fx('orb', '#e8d0ff', .3, 0, 0, 0, 1.2)
    P('vi', 'levitate', style='rays', power=1.3).fx('seal', '#c090ff', .98, 0, .62, 0, 1.2, sy=.34).put('s_vi_levitate', .92, 0, -.06).fx('shock', '#d8b8ff', .9, 0, .66, 0, .8, .5, sy=.3).fx('chunk', '#a088c8', .14, -.7, .1, 20).fx('chunk', '#a088c8', .11, .72, -.1, 70)
    # spells
    A = lambda k, c, **o: D.__setitem__('sp_' + k, Pic(c, 90 + len(D), **o)) or D['sp_' + k]
    A('skip', '#e0b040', style='streak', power=1.1).fx('chev', '#ffd870', .52, -.3, 0, 0, 1.1, .8).fx('chev', '#ffe9a8', .62, .22, 0, 0, 1.4, 1.).fx('speed', '#fff0c0', 1., .3, 0, 0, .8)
    A('gust', '#6fb8a8', style='swirl').fx('wind', '#e8fff8', 1., 0, 0, 0, 1.4).put('it_boots', .0) if False else A('gust', '#6fb8a8', style='swirl').fx('wind', '#e8fff8', 1.05, 0, -.1, 0, 1.6).fx('swirl', '#c8fff0', .9, .05, .05, 0, 1.1).fx('leaf', '#d8ffb0', .17, .5, .5, 40, 1., .3)
    A('mend', '#3fae5c', style='rays').fx('halo', '#b8ffc8', .95, k=.5, hot=.1).put('p_mend', .74)
    A('shake', '#c88a3a', style='rays').fx('hit', '#ffd890', .95, 0, 0, 0, 1.2).put('p_chain', .95)
    A('ward', '#3a78d0', style='rays').fx('ward', '#8fc4ff', .98, 0, 0, 0, .6, .5).put('p_ward', .74)
    A('spite', '#b83224', style='rays').fx('shock', '#ff7a5a', .95, 0, 0, 0, 1., .6).put('p_spite', .76)
    A('reap', '#a02a3a', style='streak').fx('arc2', '#ff8a8a', 1.05, 0, 0, 0, 1.2).put('p_reap', .92)
    A('cull', '#7a9a3a', style='streak').fx('cuts', '#e8ffb0', 1., 0, 0, 0, 1.).put('p_cull', .9)
    out = {k: (v if isinstance(v, np.ndarray) else v.done()) for k, v in D.items()}; sheet(out, 128, 'icons', 86)
def sheet(o, px, name, q, w=None):
    n = 16 if px == 128 else 4; ks = list(o); im = Image.new('RGB', (n * px, -(-len(ks) // n) * px)); m = {}
    for i, k in enumerate(ks): im.paste(cap(o[k], px), (i % n * px, i // n * px)); m[k] = [i % n * px, i // n * px, px, px]
    im.save(OUT + f'{name}.webp', quality=q, method=6); json.dump(m, open(OUT + f'{name}.json', 'w'), separators=(',', ':')); print(name, len(ks), im.size, os.path.getsize(OUT + f'{name}.webp') // 1024, 'KB')
def faces():
    o = {}
    for i, (k, c) in enumerate(HC.items()):
        im = np.asarray(Image.open(SH + f'f_{k}.png').convert('RGBA')) / 255.; im = im.copy(); im[..., :3] = im[..., :3] ** 2.2 * im[..., 3:]; im = keep(im, 1.6) if k in TRUE else im; o[k] = Pic(lin(BG.get(k, c)) * (.45 if k in REAL else .8), 300 + i, 0, -.1, .75, 'cloud').put(im, **(dict(sz=1.03, rim=.35, glow=.22, dark=.2, gain=1. if k in TRUE else .92) if k in REAL else dict(sz=.985, cy=.03, rim=.8, glow=.45, dark=.35, gain=1.18))).done(.35)
    sheet(o, 256, 'faces', 88)
def cards():
    ks = list(HC); card(ks[:11], 'cards', 0); card(ks[11:], 'cards2', 11)
def card(ks, name, i0):
    # 480 x 640 each: the hero whole, over their own colour
    W, H = 480, 640; n = 4; im = Image.new('RGB', (n * W, -(-len(ks) // n) * H)); m = {}
    for i, k in enumerate(ks):
        c = lin(BG.get(k, HC[k])); yy, xx = np.mgrid[0:H, 0:W].astype(float); xx = (xx + .5) / W * 2 - 1; yy = ((yy + .5) / H * 2 - 1) * H / W; d = np.hypot(xx, yy + .05); e = noise(1.5, 500 + i0 + i, 5, np.cos(np.arctan2(yy, xx) + np.log(d + .2) * 1.3) * 1.6, np.sin(np.arctan2(yy, xx) + np.log(d + .2) * 1.3) * 1.6 + xx * .4); f = np.exp(-(d / .95) ** 2)
        o = c * (.03 + .42 * f * (.25 + e ** 1.6 * 1.3))[..., None] + .003; rays = noise(1, 700 + i0 + i, 3, (xx + yy * .35) * 2.6, xx * 0 + 3) ** 3 * np.exp(-((yy + 1.2) / 1.5) ** 2); o = o + (c * .5 + .12) * rays[..., None] * .5
        a = cut('c_' + k if os.path.exists(SH + f'c_{k}.png') else k); a = keep(a, 1.7) if k in TRUE else a; h, w = a.shape[:2]; al = a[..., 3]; ys, xs = np.where(al > .05); a = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; h, w = a.shape[:2]; s = min(560 / h, 456 / w); A = np.stack([zoom(G(a[..., j], max(0, .4 / s - .3)) if s < 1 else a[..., j], s, order=1) for j in range(4)], -1); h, w = A.shape[:2]; Q = np.zeros((H, W, 4)); y0 = H - 34 - h; x0 = (W - w) // 2; Q[y0:y0 + h, x0:x0 + w] = A; al = np.clip(Q[..., 3], 0, 1)
        fl = np.exp(-(((yy - H / W * .93) / .10) ** 2 + (xx / .62) ** 2)); o = o * (1 - .85 * fl)[..., None]; o = o + c * (G(al, 26) * .55 + G(al, 8) * .3)[..., None]; e = np.clip(al - np.roll(G(al, 2), (4, -4), (0, 1)), 0, 1) * al; o = o * (1 - al)[..., None] + Q[..., :3] * (1. if k in TRUE else 1.15) + (c + .2) * (e * (.35 if k in TRUE else .8))[..., None]
        o *= (1 - .7 * sm(.9, 1.7, np.hypot(xx, yy * .85)))[..., None]; o = np.clip(1 - np.exp(-o * 1.7), 0, 1) ** (1 / 2.2); im.paste(Image.fromarray((o * 255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(1, 50, 0)), (i % n * W, i // n * H)); m[k] = [i % n * W, i // n * H, W, H]
    im.save(OUT + f'{name}.webp', quality=84, method=6); json.dump(m, open(OUT + f'{name}.json', 'w'), separators=(',', ':')); print(name, im.size, os.path.getsize(OUT + f'{name}.webp') // 1024, 'KB')
def maps():
    o = Image.new('RGB', (1536, 288)); m = {}
    for i, k in enumerate(['crownfall', 'lanterndeep', 'rootwild']):
        im = Image.open(ROOT + f'ui/bg_{k}.webp').convert('RGB'); w, h = im.size; q = [(.26, .02, .98, .95), (.24, .04, .98, .90), (.31, .0, .97, .66)][i]; im = im.crop((int(q[0] * w), int(q[1] * h), int(q[2] * w), int(q[1] * h) + int((q[2] - q[0]) * w * 288 / 512))).resize((512, 288), Image.LANCZOS); o.paste(im, (i * 512, 0)); m[k] = [i * 512, 0, 512, 288]
    o.save(ROOT + 'ui/maps.webp', quality=84, method=6); json.dump(m, open(ROOT + 'ui/maps.json', 'w'), separators=(',', ':'))
def brand():
    a = np.asarray(Image.open('/tmp/work/logo.png').convert('RGBA')) / 255.; al = a[..., 3]; ys, xs = np.where(al > .02); a = a[max(0, ys.min() - 4):ys.max() + 5, max(0, xs.min() - 4):xs.max() + 5].copy(); a[..., :3] = np.clip(a[..., :3], 0, 1) ** .80 * 1.10; im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); im = im.resize((1100, round(1100 * im.height / im.width)), Image.LANCZOS); im.save(ROOT + 'ui/logo.webp', quality=90, method=6)
    b = np.asarray(Image.open('/tmp/work/badge.png').convert('RGBA').resize((440, 440), Image.LANCZOS)) / 255.; yy, xx = np.mgrid[0:512, 0:512] / 256. - 1 + 1 / 512; d = np.hypot(xx, yy + .1); o = (np.array([.20, .13, .06]) * np.exp(-(d / .7) ** 2)[..., None] + np.array([.03, .024, .03])); q = np.pad(b, ((36, 36), (36, 36), (0, 0))); o = o * (1 - q[..., 3:]) + (np.clip(q[..., :3], 0, 1) ** .8 * 1.1) * q[..., 3:]; Image.fromarray((np.clip(o, 0, 1) * 255).astype(np.uint8)).save(ROOT + 'ui/icon.png', optimize=True)
if __name__ == '__main__':
    w = sys.argv[1] if len(sys.argv) > 1 else 'all'
    for n, f in (('icons', icons), ('faces', faces), ('cards', cards), ('maps', maps), ('brand', brand)):
        if w in (n, 'all'): f()
