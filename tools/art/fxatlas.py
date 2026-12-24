# Draws every flat piece the effects are built from: 8 x 8 cells in one picture.
# Red = how solid, green = how white-hot, blue = the order it burns away in (a sprite dissolves by raising a threshold through it).
import numpy as np
from scipy.ndimage import gaussian_filter as G, map_coordinates, rotate as rot_
from PIL import Image, ImageDraw
C, S = 256, 2
N = C * S
rng = np.random.default_rng(20)
y, x = np.mgrid[0:N, 0:N]; x = (x + .5) / N * 2 - 1; y = 1 - (y + .5) / N * 2
r = np.hypot(x, y); a = np.arctan2(y, x)
sm = lambda e0, e1, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - e0) / (e1 - e0), 0, 1))
def noise(f, seed, oct=5, sx=1., sy=1., px=None, py=None):
    g = np.random.default_rng(seed); X = (x if px is None else px) * f * sx; Y = (y if py is None else py) * f * sy
    o = np.zeros_like(X); amp = 1.; tot = 0
    for k in range(oct):
        t = g.random((64, 64)); o += amp * map_coordinates(t, [(Y * 2 ** k + 31.7 * k + 32) % 64, (X * 2 ** k + 17.3 * k + 32) % 64], order=1, mode='grid-wrap'); tot += amp; amp *= .55
        X, Y = X * .8 - Y * .6, X * .6 + Y * .8
    return np.clip((o / tot - .5) * 1.9 + .5, 0, 1)
def warp(k, f, seed): return x + (noise(f, seed, 3) - .5) * k, y + (noise(f, seed + 1, 3) - .5) * k
edge = 1 - sm(.86, .99, np.maximum(abs(x), abs(y)))
cells = []
def put(al, heat=0, burn=None):
    al = np.clip(al, 0, 1) * edge; heat = np.clip(np.broadcast_to(heat, al.shape), 0, 1); burn = noise(3, 900 + len(cells)) if burn is None else np.clip(burn, 0, 1)
    im = np.stack([al, heat * (al > .003), burn], -1)
    cells.append(im.reshape(C, S, C, S, 3).mean((1, 3)))
def poly(pts, blur=1.2):
    im = Image.new('L', (N, N)); ImageDraw.Draw(im).polygon([((px + 1) / 2 * N, (1 - py) / 2 * N) for px, py in pts], fill=255); return G(np.asarray(im) / 255., blur * S)
def line(pts, w, blur=.8):
    im = Image.new('L', (N, N)); d = ImageDraw.Draw(im)
    for i in range(len(pts) - 1):
        ww = w[i] if np.ndim(w) else w; p, q = pts[i], pts[i + 1]
        P = [((k[0] + 1) / 2 * N, (1 - k[1]) / 2 * N) for k in (p, q)]; d.line(P, fill=255, width=max(1, int(ww * N))); rr = ww * N / 2; d.ellipse([P[1][0] - rr, P[1][1] - rr, P[1][0] + rr, P[1][1] + rr], fill=255)
    return G(np.asarray(im) / 255., blur * S)
# 0-7
g = np.exp(-r * r * 5.2) * (1 - sm(.8, 1, r)); put(g, sm(.55, 1, g))
g = np.exp(-r * r * 26) + .28 * np.exp(-r * r * 6) * (1 - sm(.8, 1, r)); put(g, sm(.4, .95, g))
w = .11 * (1 - np.abs(x)) ** .8 + 1e-3; g = np.exp(-(y / w) ** 2) * sm(1, .75, np.abs(x)); put(g, g ** 2 * sm(-.6, .7, x))
g = np.exp(-(np.abs(x * y)) * 90) * np.exp(-r * r * 3.4) + np.exp(-r * r * 40); put(g, g ** 1.6)
g = np.exp(-((r - .82) / .035) ** 2) + .3 * np.exp(-((r - .78) / .1) ** 2) * (r < .84); put(g, sm(.6, 1, g))
def shock():
    # a blow running outward: a thin torn lip, and streaks of many lengths dragged in behind it
    q = np.random.default_rng(5); wob = (noise(2.2, 6, 4, px=np.cos(a), py=np.sin(a)) - .5) * .05; R = .88 + wob; g = np.exp(-((r - R) / .018) ** 2) * (.55 + .6 * noise(5, 7, 3, px=np.cos(a) * 1.4, py=np.sin(a) * 1.4)); g += .30 * sm(.42, .86, r) ** 3 * (r < R)
    st = np.zeros_like(r)
    for i in range(74):
        an = q.random() * 6.283; w = .006 + q.random() ** 2 * .022; l = .10 + q.random() ** 1.6 * .46; d = np.abs(((a - an - (R - r) * .25 + np.pi) % (2 * np.pi)) - np.pi) * r; k = np.clip((R - r) / l, 0, 1); st = np.maximum(st, sm(w, w * .25, d / (1 - k * .75)) * (1 - k) ** .8 * (r < R) * (.5 + .5 * q.random()))
    g = np.maximum(g, st * .92); put(g, sm(.72, .90, r) * sm(.35, .95, g), 1 - r * .7 + noise(4, 8) * .3)
shock()
def smoke(seed, k=.55):
    X, Y = warp(.5, 2.2, seed); q = np.hypot(X, Y); n1 = noise(2.6, seed + 5); g = sm(.86, .12, q + (n1 - .5) * 1.1 * k); lit = np.clip(.5 + (noise(2.6, seed + 5, px=x + .05, py=y + .09) - n1) * 4 + y * .25, 0, 1)
    put(g * (.55 + .45 * n1), lit * .85, 1 - q * .5 + (noise(4, seed + 9) - .5) * .9)
smoke(40); smoke(60, .8)
# 8-15
X, Y = warp(.6, 1.6, 80); n1 = noise(2, 81, sx=.5, sy=2.4, px=X, py=Y); put(sm(.95, .2, r) * sm(.45, .85, n1), n1 * .6, n1)
def flame(seed):
    X = x + (noise(1.8, seed, 3, sy=.8) - .5) * .7 * sm(-.8, .8, y); wd = .52 * np.sqrt(np.clip(1 - ((y + .25) / .72) ** 2, 0, 1)) * (1 - .55 * sm(-.2, .9, y)); g = sm(1.0, .35, np.abs(X) / (wd + 1e-3)) * sm(-.97, -.7, y) * sm(.98, .3, y + (noise(3, seed + 3) - .5) * .7)
    put(g, sm(.35, .0, np.abs(X)) * sm(.5, -.6, y), .9 - (y * .5 + .5) * .7 + (noise(4, seed + 4, sy=.6) - .5) * .5)
flame(100); flame(120)
def arc(seed, w0, tail, th=2.4):
    # a sweep: bright outer lip, streaks trailing in and back along the turn (0 = leading end at angle +th/2)
    t = (a + th / 2) / th; ok = (t > 0) & (t < 1); t = np.clip(t, 0, 1); wd = w0 * np.sin(np.clip(t, 0, 1) * np.pi) ** .6 * (.35 + .65 * t) + 1e-3; d = (.90 - r) / wd
    st = noise(5, seed, 4, px=r * 5., py=a * .55); g = ok * sm(-.05, .06, d) * np.clip(1 - d, 0, 1) ** 1.3 * (.45 + .75 * st) * sm(0, .35, t) * sm(1.0, .93, t)
    put(g, np.exp(-(d / .16) ** 2) * sm(.2, .8, t), .15 + .75 * t * (.7 + .3 * st) + .15 * (1 - np.clip(d, 0, 1)))
arc(140, .30, 0); arc(150, .52, 0, 3.4)
g = 0
for i, o in enumerate((-.34, 0, .34)): u = y - o * 1. - .22 * np.sin(x * 1.5) ; wd = .075 * np.clip(1 - x * x * 1.25, 0, 1) ** .8 + 1e-4; g = np.maximum(g, sm(1, .1, np.abs(u) / wd) * (wd > .002))
put(g, g ** 3, .5 + x * .45)
L = [(np.sin(t) * .34 * 1., -np.cos(t) * .85) for t in np.linspace(0, 2 * np.pi, 60)]
g = poly([(.36 * np.sin(np.pi * t) ** .75 * (1 - .25 * t), -.86 + 1.72 * t) for t in np.linspace(0, 1, 30)] + [(-.36 * np.sin(np.pi * t) ** .75 * (1 - .25 * t), -.86 + 1.72 * t) for t in np.linspace(1, 0, 30)]); vein = np.exp(-(x / .018) ** 2) + .5 * np.exp(-((np.abs(x) * 1.2 + (y * 5) % 1 / 5 - .1) / .015) ** 2) * (np.abs(x) < .3); put(g, .25 + .35 * sm(-.3, .3, x) - vein * .2)
g = poly([(.46 * np.sin(np.pi * min(1, t * .93 + .02)) ** .9 * (.5 + t), -.8 + 1.5 * t - (.12 if t > .97 else 0)) for t in np.linspace(0, 1, 30)] + [(-.46 * np.sin(np.pi * min(1, t * .93 + .02)) ** .9 * (.5 + t), -.8 + 1.5 * t - (.12 if t > .97 else 0)) for t in np.linspace(1, 0, 30)]); put(g, .35 + .5 * sm(-.8, .7, y) - .25 * np.exp(-(x / .03) ** 2) * sm(.4, -.8, y))
# 16-23
bx = x - .08 * np.sin(y * 2); wd = .24 * np.clip(1 - ((y - .12) / .82) ** 2, 0, 1) ** .7 * (y > -.7); barb = .86 + .14 * np.sin((y * 34 - np.abs(bx) * 26)); g = sm(1, .92, np.abs(bx) / (wd + 1e-3)) * barb * (1 - .9 * (np.abs((y * 3.1 + np.abs(bx) * 2.2) % 1 - .5) < .03) * (np.abs(bx) > .06)); g = np.maximum(g, np.exp(-(bx / .014) ** 2) * (np.abs(y + .02) < .9)); put(g, .2 + .45 * np.exp(-(bx / .02) ** 2) + .25 * sm(-.2, .2, bx))
wd = .34 * np.clip((y + .8) / 1.6, 0, 1) ** .0 * np.where(y < -.1, np.sqrt(np.clip(1 - ((y + .1) / .55) ** 2, 0, 1)), np.clip(1 - (y + .1) / .95, 0, 1) ** 1.3); g = sm(1, .85, np.abs(x) / (wd + 1e-3)); put(g * .92, np.exp(-(((x + .1) / .07) ** 2 + ((y + .25) / .14) ** 2)) + .5 * sm(.7, 1, np.abs(x) / (wd + 1e-3)))
g = np.zeros_like(x)
for i in range(11): t = (i - 5) / 5; h = .95 - .45 * t * t + rng.random() * .15; cx = t * .5; k = np.clip((y + .9) / (h * 1.3), 0, 1); px = cx + t * .42 * k ** 1.4; wd = .10 * (1 - k) ** .7 + .012; g = np.maximum(g, sm(1, .3, np.abs(x - px) / wd) * (k < 1) * (k > 0)); 
g = np.clip(g + sm(.25, .0, np.hypot(x * .55, y + .86)), 0, 1); put(g * (.6 + .4 * noise(6, 171)), g * noise(8, 172) * .9, 1 - (y * .5 + .5) * .6 + (noise(6, 173) - .5) * .3)
rr = r + (noise(3, 180, 4, px=np.cos(a), py=np.sin(a)) - .5) * .16; g = np.exp(-((rr - .74) / .075) ** 2) * (.4 + .8 * noise(9, 181)) + .35 * np.exp(-((rr - .56) / .14) ** 2) * sm(.5, .7, noise(7, 182)); put(g, sm(.5, .9, g), 1 - np.abs(r - .74) * 1.6)
def splat(seed, n):
    q = np.random.default_rng(seed); rr = r * (1 + (noise(1.4, seed, 4, px=np.cos(a), py=np.sin(a)) - .5) * 1.5); g = sm(.60, .55, rr) * sm(.95, .8, r)
    for i in range(n):
        an = q.random() * 6.28; l = .5 + q.random() * .42; s = .02 + q.random() * .055; px, py = np.cos(an) * l, np.sin(an) * l; g = np.maximum(g, sm(s, s * .8, np.hypot(x - px, y - py)))
        for k in np.linspace(.4, 1, 8): g = np.maximum(g, sm(s * .5 * (1.3 - k), 0, np.hypot(x - px * k, y - py * k)) * .9)
    put(g, .12 * noise(4, seed + 2) + .55 * np.exp(-((rr - .47) / .04) ** 2) * sm(-.2, .6, x * .5 + y * .8), 1 - r * .75 + (noise(5, seed + 3) - .5) * .4)
splat(200, 16); splat(220, 26)
P = [(-.55, -.3), (-.25, .52), (.2, .62), (.6, .15), (.35, -.55), (-.2, -.6)]; g = poly(P, .8); f1 = (y > .4 * x + .02) & (x < .15 + .3 * y); f2 = x > .15 + .3 * y; put(g, np.where(f1, .75, np.where(f2, .45, .15)) + (noise(7, 231) - .5) * .25)
X, Y = warp(.4, 3, 240); q = np.hypot(X, Y * 1.15); n1 = noise(4, 241); put(sm(.85, .1, q) * (.35 + .5 * n1), .5 + .3 * y + (n1 - .5) * .5, 1 - q * .6 + (noise(6, 242) - .5) * .5)
# 24-31
def crack(seed, arms, seg=9, spread=.5):
    q = np.random.default_rng(seed); g = np.zeros_like(x)
    def go(px, py, an, l, w, dp):
        nonlocal g
        pts = [(px, py)]; ws = []
        for i in range(seg): an += (q.random() - .5) * spread * 2; l1 = l / seg * (.6 + q.random() * .8); px += np.cos(an) * l1; py += np.sin(an) * l1; pts.append((px, py)); ws.append(w * (1 - i / seg) + .003); 
        g = np.maximum(g, line(pts, ws, .6))
        if dp:
            for i in range(2, seg, 3): go(*pts[i], an + (1 if q.random() < .5 else -1) * (.5 + q.random() * .6), l * .4, w * .5, dp - 1)
    for i in range(arms): go(0, 0, i / arms * 6.283 + q.random() * .5, .8 + q.random() * .14, .035, 1)
    put(np.clip(g * 1.1 + .55 * sm(.30, .05, r + (noise(6, seed) - .5) * .2), 0, 1), sm(.5, 1, G(g, 5)) * .8, 1.0 - r * .85)
crack(260, 8); crack(270, 6, 12, .7)
def ticks(n, r0, r1, w, off=0): d = np.abs(((a / (2 * np.pi) * n + off) % 1) - .5) * 2 * np.pi * r / n; return sm(w, w * .5, d) * sm(r0 - .01, r0, r) * sm(r1 + .01, r1, r)
ri = lambda R, w: sm(w, w * .4, np.abs(r - R))
g = ri(.93, .012) + ri(.86, .006) + ri(.60, .009) + ticks(48, .87, .91, .006) + ticks(12, .62, .84, .008, .5)
for i in range(12): an = i / 12 * 2 * np.pi; px, py = np.cos(an) * .735, np.sin(an) * .735; u, v = (x - px) * np.cos(an) + (y - py) * np.sin(an), -(x - px) * np.sin(an) + (y - py) * np.cos(an); g = g + sm(.012, .006, np.abs(np.abs(u) + np.abs(v) * 1.5 - .07)) + sm(.022, .012, np.hypot(u, v))
for k in range(2):
    t = a + k * np.pi / 6; R = .60 * np.cos(np.pi / 6) / np.cos((t % (np.pi / 3)) - np.pi / 6) if False else .60 * np.cos(np.pi / 3) / np.cos((t % (2 * np.pi / 3)) - np.pi / 3); g = g + sm(.012, .005, np.abs(r - R))
put(g, .5 * g, 1 - (a / (2 * np.pi) + .5))
g = ri(.9, .010) + ri(.70, .006)
for i in range(8): an = i / 8 * 2 * np.pi; px, py = np.cos(an) * .8, np.sin(an) * .8; g = g + sm(.012, .005, np.abs(np.hypot(x - px, y - py) - .075))
g = g + ticks(8, .2, .68, .01) * .7 + ri(.2, .012); put(g, .5 * g, 1 - r)
def bolt(seed):
    q = np.random.default_rng(seed)
    def mk(p0, p1, dv, n):
        pts = [np.array(p0, float), np.array(p1, float)]
        for k in range(n):
            o = [pts[0]]
            for p, s in zip(pts, pts[1:]): m = (p + s) / 2; d = s - p; m = m + np.array([-d[1], d[0]]) * (q.random() - .5) * dv; o += [m, s]
            pts = o
        return pts
    M = mk((-.97, 0), (.97, 0), .55, 5); g = line(M, .022, .7)
    for i in (9, 17, 23): e = M[i]; g = np.maximum(g, .7 * line(mk(e, (e[0] + .25, e[1] + (.45 if q.random() < .5 else -.45)), .6, 3), .009, .6))
    gl = G(g, 10); put(np.clip(g + gl * 1.6, 0, 1), sm(.5, .95, g))
bolt(300); bolt(310)
g = sm(.92, .90, r) * (.10 + .75 * sm(.55, .9, r) ** 2) + np.exp(-(((x + .38) / .16) ** 2 + ((y - .42) / .1) ** 2)); put(g, np.exp(-(((x + .38) / .16) ** 2 + ((y - .42) / .1) ** 2)) + .4 * sm(.8, .9, r))
P = [(-.5, -.35), (-.42, .4), (.1, .5), (.55, .3), (.45, -.45)]; g = poly(P, .7); put(g, .4 + .4 * sm(-.05, .05, x * .4 + y - .1 * np.sin(x * 6)) )
# 32-39
g = sm(.5, .2, r) + .5 * np.exp(-r * r * 8); put(g, sm(.4, .0, r))
# foam strip: a wave seen from above, crest on +x
n1 = noise(3, 330, sx=.6, sy=1.6); d = .55 - .35 * y * y + (n1 - .5) * .22 - x; g = sm(-.03, .05, d) * np.clip(1 - d / 1.15, 0, 1) ** 1.2 * sm(1, .7, np.abs(y)); fo = sm(.52, .75, noise(8, 331)) ; put(g * (.62 + .38 * noise(5, 332, sx=.5)), np.exp(-(d / .09) ** 2) + fo * .55 * np.clip(1 - d, 0, 1), .3 + .7 * np.clip(1 - d * .8, 0, 1) * (.6 + .4 * n1))
# dry brush stroke along x
def stroke():
    # one pull of a loaded brush: a fat wet start, hairs that split and run dry
    st = noise(3.2, 340, 3, sx=.10, sy=6.5); st2 = noise(9, 343, 2, sx=.05, sy=5); X = x + (noise(2, 342, 3) - .5) * .08; wd = .62 * sm(-1.0, -.78, X) ** .5 * (1 - .34 * sm(-.2, 1, X)) + (noise(4, 341, 3, sx=1.4, sy=.1) - .5) * .10 + 1e-3; yy = y + .05 * np.sin(x * 2.4)
    body = sm(1.0, .93, np.abs(yy) / wd); dry = sm(-.25, 1.05, X); hair = sm(dry * .95 - .04, dry * .95 + .10, st * .65 + st2 * .35 + .06); g = body * np.where(dry > 0, hair, 1) * sm(.99, .90, X); put(g, .10 + .22 * st2 * (1 - sm(-.8, .2, X)), (X * .5 + .5) * .75 + .25 * (1 - st))
stroke()
g = 0
for i in range(5): q = -.6 + i * .3; yy = y - q - .22 * np.sin(x * 2.2 + i * 1.7); wd = .028 * np.clip(1 - ((x - .1 * i + .2) / .85) ** 2, 0, 1) + 1e-4; g = np.maximum(g, sm(1, .1, np.abs(yy) / wd) * (wd > .001))
put(g * .8, g * .5, .5 + x * .5)
g = np.exp(-(x / .26) ** 2) * sm(-1, -.7, y) * (1 - sm(-.6, 1, y)) * (.7 + .3 * noise(3, 350, sx=3, sy=.2)); put(g, np.exp(-(x / .1) ** 2) * sm(.6, -.8, y))
rr = r + (noise(3, 360) - .5) * .35; put(sm(.88, .25, rr) * (.75 + .25 * noise(8, 361)), .0 + .15 * noise(9, 362), 1 - r)
n1 = noise(3, 370, 3); n2 = noise(3, 371, 3); ca = np.exp(-(np.abs(n1 - n2) / .055) ** 2); rr = r + (noise(2.5, 372) - .5) * .12; put(sm(.93, .86, rr) * (.55 + .45 * ca), ca * .8 + np.exp(-((rr - .87) / .025) ** 2), 1 - r * .9)
n1 = noise(7, 380); rr = r + (noise(3, 381) - .5) * .5; put(sm(.8, .55, rr) * (.7 + .3 * n1), sm(.4, .8, n1) * .8, 1 - rr * .8)
# 40-47
t = np.abs(y) + x; g = sm(.02, .05, .62 - t) * sm(.02, .05, t - .12) * (np.abs(y) < .72); put(g, g * .4)
arm = np.minimum(np.maximum(np.abs(x) - .22, np.abs(y) - .7), np.maximum(np.abs(y) - .22, np.abs(x) - .7)); put(sm(.03, -.02, arm) + .35 * np.exp(-np.clip(arm, 0, 1) * 9), sm(0, -.16, arm))
g = 0
for i in range(26): an = rng.random() * 6.283; w = .012 + rng.random() * .02; r0 = .25 + rng.random() * .3; d = np.abs(((a - an + np.pi) % (2 * np.pi)) - np.pi) * r; g = np.maximum(g, sm(w * (1.2 - r), 0, d) * sm(r0, r0 + .15, r) * sm(.97, .7, r))
put(g, g * .6, 1 - r)
def struck():
    # steel landing: a few long needles, many short ones, a hot ragged heart
    q = np.random.default_rng(420); g = np.zeros_like(r)
    for i in range(30):
        big = i < 7; an = (i / 7 if big else q.random()) * 6.283 + (q.random() - .5) * .7; l = (.62 + q.random() * .34) if big else .22 + q.random() * .34; w = (.034 if big else .018) * (.7 + q.random() * .6); u = x * np.cos(an) + y * np.sin(an); v = -x * np.sin(an) + y * np.cos(an) - .05 * (q.random() - .5) * u; k = np.clip(u / l, 0, 1)
        g = np.maximum(g, sm(1, .15, np.abs(v) / (w * np.sin(np.pi * np.clip(k * .82 + .16, 0, 1)) ** 1.2 + 1e-3)) * (u > 0) * (k < 1))
    rr = r + (noise(3, 421, 4, px=np.cos(a), py=np.sin(a)) - .5) * .22; h = sm(.24, .06, rr); g = np.maximum(g, h); put(g, np.maximum(h, sm(.45, .05, r) * g), 1 - r)
struck()
g = np.exp(-r * r * 16) * 1.2 + np.exp(-(y / .028) ** 2) * sm(1, .1, np.abs(x)) + .5 * np.exp(-(x / .02) ** 2) * sm(.6, .05, np.abs(y)); put(g, sm(.5, 1, g))
g = 0
for i in range(3): t = a * 1 - r * 3.2 + i * 2 * np.pi / 3; d = np.abs(((t + np.pi) % (2 * np.pi)) - np.pi); g = g + sm(.75, .0, d) * sm(.05, .3, r) * sm(.95, .55, r)
put(g * (.55 + .45 * noise(4, 440)), sm(.6, 1, g) * .5, 1 - r)
im = sm(.9, .86, np.maximum(np.abs(x) * 1.0, np.abs(y))) ; g = np.zeros_like(x)
for i in range(7): g = np.maximum(g, line([(-.9 + .3 * i, -.9), (-.9 + .3 * i, .9)], .022, .5)); g = np.maximum(g, line([(-.9, -.9 + .3 * i), (.9, -.9 + .3 * i)], .022, .5))
put(g * sm(.95, .8, r), g * .4)
g = sm(.75, .72, r) - sm(.60, .57, r) * .0; put(np.exp(-((r - .5) / .30) ** 2) * sm(.98, .7, r), .2)
while len(cells) < 64: put(np.zeros_like(x))
A = np.zeros((C * 8, C * 8, 3)); 
for i, c in enumerate(cells): A[(i // 8) * C:(i // 8 + 1) * C, (i % 8) * C:(i % 8 + 1) * C] = c
im = Image.fromarray((np.clip(A, 0, 1) * 255 + .5).astype(np.uint8)); im = im.crop((0, 0, 2048, 1536)); im.save('/home/claude/parcs-moba/assets/fx.webp', quality=88, method=6); im.resize((1024, 768), Image.LANCZOS).save('/home/claude/parcs-moba/assets/fx_m.webp', quality=88, method=6); im.resize((1024, 768), Image.LANCZOS).save('/tmp/work/fx.png')
print('cells', sum(1 for c in cells if c[..., 0].max() > 0))
