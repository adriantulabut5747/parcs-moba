# lays mist into the walker's-eye pictures by distance
import os, sys, numpy as np
from PIL import Image, ImageFilter
# fog, light in the fog, colour of the shafts, how thick
AIR = dict(rootwild=((.22, .36, .30), (.52, .46, .22), (.78, .72, .42), .72), crownfall=((.60, .50, .34), (.42, .30, .10), (1., .84, .50), .8), lanterndeep=((.05, .19, .26), (.12, .34, .42), (.36, .72, .92), .75))
KEY = os.environ.get('THEME', 'rootwild')
def lift(c): m = c.max(-1, keepdims=True) + 1e-4; return c / m * (1 - np.exp(-m * 1.6)) / (1 - np.exp(-1.6))   # a camera left open longer: the dark comes up, the lamps stay whole
def mist(i, pre='w/bd', k=1.0, sunx=.55):
    a = np.asarray(Image.open(f'{pre}_{i}.png').convert('RGBA')).astype(np.float32) / 255; z = np.asarray(Image.open(f'{pre}_{i}_z.png'))
    z = z.astype(np.float32) / 65535 if z.dtype == np.uint16 else z.astype(np.float32) / 255
    if z.ndim == 3: z = z[..., 0]
    H, W = z.shape; al = a[..., 3:]; d = np.where(al[..., 0] > .5, z * 80, 80)
    y, x = np.mgrid[0:H, 0:W]; y = y / H; x = x / W
    f = 1 - np.exp(-np.maximum(d - 6, 0) * .040 * k * AIR[KEY][3]); f = np.clip(f, 0, .97)[..., None]
    g = np.exp(-((x - sunx) ** 2 / .10 + (y - .12) ** 2 / .22))[..., None]
    fog = np.array(AIR[KEY][0]) * (1 - y[..., None] * .35) + g * np.array(AIR[KEY][1])
    c = a[..., :3] * al; c = lift(c) * np.array([.82, 1.0, 1.05]) if KEY == 'lanterndeep' else c; c = c * (1 - f) + fog * f
    # soft shafts from above
    s = np.zeros((H, W)); r = np.random.default_rng(3)
    for q in range(9):
        cx = sunx + r.uniform(-.55, .45); w = r.uniform(.012, .045); u = x - (cx - (y) * .28); s += np.exp(-(u / w) ** 2) * r.uniform(.05, .16) * (1 - y * .75)
    s = s * np.clip((d - 5) / 18, 0, 1); c = c + s[..., None] * np.array(AIR[KEY][2])
    b = np.asarray(Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W / 60))).astype(np.float32) / 255
    if KEY == 'lanterndeep':   # lamps bleed into the damp air
        r_ = a[..., :3] * al; h = np.clip((r_.max(-1, keepdims=True) - .42) / .3, 0, 1) * r_; pic = lambda v, q: np.asarray(Image.fromarray((np.clip(v, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W / q))).astype(np.float32) / 255; c = c + pic(h, 420) * .5 + pic(h, 130) * 1.2 + pic(h, 40) * 1.6
    c = c + np.maximum(b - (.55 if KEY != 'lanterndeep' else .30), 0) * .5; c = np.clip(c, 0, 1); c = c * c * (3 - 2 * c) * .35 + c * .65
    return Image.fromarray((c * 255).astype(np.uint8))
if __name__ == '__main__':
    n = int(sys.argv[1]); o = Image.new('RGB', (1280, 330 * ((n + 1) // 2)))
    for i in range(n): o.paste(mist(i).resize((640, 330)), (640 * (i % 2), 330 * (i // 2)))
    o.save('w/bdm.jpg', quality=88)
