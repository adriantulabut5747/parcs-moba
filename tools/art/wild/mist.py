# lays mist into the walker's-eye pictures by distance
import sys, numpy as np
from PIL import Image, ImageFilter
def mist(i, pre='w/bd', k=1.0, sunx=.55):
    a = np.asarray(Image.open(f'{pre}_{i}.png').convert('RGBA')).astype(np.float32) / 255; z = np.asarray(Image.open(f'{pre}_{i}_z.png'))
    z = z.astype(np.float32) / 65535 if z.dtype == np.uint16 else z.astype(np.float32) / 255
    if z.ndim == 3: z = z[..., 0]
    H, W = z.shape; al = a[..., 3:]; d = np.where(al[..., 0] > .5, z * 80, 80)
    y, x = np.mgrid[0:H, 0:W]; y = y / H; x = x / W
    f = 1 - np.exp(-np.maximum(d - 6, 0) * .040 * k); f = np.clip(f, 0, .97)[..., None]
    g = np.exp(-((x - sunx) ** 2 / .10 + (y - .12) ** 2 / .22))[..., None]
    fog = np.array([.36, .50, .44]) * (1 - y[..., None] * .35) + g * np.array([.52, .44, .26])
    c = a[..., :3] * al; c = c * (1 - f) + fog * f
    # soft shafts from above
    s = np.zeros((H, W)); r = np.random.default_rng(3)
    for q in range(9):
        cx = sunx + r.uniform(-.55, .45); w = r.uniform(.012, .045); u = x - (cx - (y) * .28); s += np.exp(-(u / w) ** 2) * r.uniform(.05, .16) * (1 - y * .75)
    s = s * np.clip((d - 5) / 18, 0, 1); c = c + s[..., None] * np.array([1., .88, .58])
    b = np.asarray(Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(W / 60))).astype(np.float32) / 255
    c = c + np.maximum(b - .55, 0) * .5; c = np.clip(c, 0, 1); c = c * c * (3 - 2 * c) * .35 + c * .65
    return Image.fromarray((c * 255).astype(np.uint8))
if __name__ == '__main__':
    n = int(sys.argv[1]); o = Image.new('RGB', (1280, 330 * ((n + 1) // 2)))
    for i in range(n): o.paste(mist(i).resize((640, 330)), (640 * (i % 2), 330 * (i // 2)))
    o.save('w/bdm.jpg', quality=88)
