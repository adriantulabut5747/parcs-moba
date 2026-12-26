"""Paints the wild map from the game's own eye and lays the pictures flat, ready for the game.
python bake.py ground|light|plants [spp] [px a unit]   pieces land in $OUTDIR (default /tmp/work/bake)
What is painted is the floor and the land with all that lies or creeps on it; rocks, trunks and plants stand in the game as things
of their own, and here only throw their shade. A picture dot sits where its line of sight meets the ground, so the game finds it
with one sum and no unwrapped surfaces."""
from wk import *
import scene, ground, place, flora, json
OUT = os.environ.get('OUTDIR', '/tmp/work/bake'); os.makedirs(OUT, exist_ok=True)
REG = dict(ground=(-62.0, 62.0, -31.0, 31.0)); TILE = 13.0; PADT = 0.6
C45 = math.sqrt(0.5); SP = math.sin(math.radians(48))


def tiles(reg):
    """Square pieces along (r, f) that together cover a rectangle of (x, z)."""
    x0, x1, z0, z1 = reg; out = []; n = int(80 / TILE) + 1
    for a in range(-n, n + 1):
        for b in range(-n, n + 1):
            r, f = a * TILE, b * TILE; h = TILE / 2; P = [((r + i * h) * C45 + (f + j * h) * C45, (r + i * h) * C45 - (f + j * h) * C45) for i in (-1, 1) for j in (-1, 1)]; xs, zs = zip(*P)
            # does this turned square touch the rectangle? sample it
            t = np.linspace(-h, h, 9); R, F = np.meshgrid(r + t, f + t); X, Z = (R + F) * C45, (R - F) * C45
            if ((X > x0) & (X < x1) & (Z > z0) & (Z < z1)).any(): out.append((a, b, r, f))
    return out


def full(layer):
    box = (-62, 62, -31, 31); M, F, L = scene.whole(box, 12); g = list(bpy.data.objects); small = [q for q in L if q['k'] == 4]; big = [q for q in L if q['k'] != 4]
    scene.stand(box, M, small, pad=8); scene.sprout(box, M, big, rocks=False); g = list(bpy.data.objects)
    scene.stand(box, M, big, pad=8); st = [o for o in bpy.data.objects if o not in g]; extra = [o for o in st if o.name.startswith('land')]; [bpy.data.objects.remove(o) for o in extra]; st = [o for o in bpy.data.objects if o not in g]
    P, T = place.plants(big, scene.shapes()); n2 = list(bpy.data.objects); scene.grove(box, [q for q in P if q['kind'] != 'lily'], T); gr = [o for o in bpy.data.objects if o not in n2]; trunks = [o for o in gr if o.name.startswith('trunk')]; gr = [o for o in gr if o not in trunks]
    for i, (C, R) in enumerate(place.creep(big, scene.shapes())): v, f = flora.tube(np.stack([C[:, 0], -C[:, 2], C[:, 1]], 1), R, 6, i); trunks.append(mesh('trunk', v, f, bpy.data.materials['root']))
    return dict(floor=g, stand=st + trunks, grove=gr)


def see(objs, on):
    for o in objs: o.visible_camera = on


if __name__ == '__main__':
    part = sys.argv[1]; spp = int(sys.argv[2]) if len(sys.argv) > 2 else 16; ppu = float(sys.argv[3]) if len(sys.argv) > 3 else 44; sc = reset(spp)
    if part == 'ground':
        W = full(part); sky(**TH.sky); sun(*TH.sun); say('stood'); see(W['grove'], False); see(W['stand'], False); sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'
        sc.render.use_persistent_data = True; only = os.environ.get('ONLY'); T = tiles(REG[part])[::-1 if os.environ.get('REV') else 1]; print(len(T), 'pieces')
        for a, b, r, f in T:
            p = '%s/%s_%d_%d.png' % (OUT, part, a, b)
            if (only and '%d_%d' % (a, b) not in only.split(',')) or (os.path.exists(p) and not only): continue
            X, Z = (r + f) * C45, (r - f) * C45; eye(X, -Z, TILE + 2 * PADT, TILE + 2 * PADT, ppu); s = sc.render.image_settings; s.file_format = 'PNG'; s.color_mode = 'RGBA'; s.color_depth = '8'; sc.render.filepath = p; bpy.ops.render.render(write_still=True); say(p)
    if part == 'plants':
        fm = flora.leafmats(); O = flora.make(fm)
        for v in range(4): O['reed', v] = flora.reed(800 + v, fm['reed'])
        for o in O.values():
            attr(o.data, 'tintc', np.ones((len(o.data.vertices), 3))); o.hide_render = True
        for n in fm.values():  # alone here, so the tint comes from the mesh and not from a copy
            for q in n.node_tree.nodes:
                if q.type == 'ATTRIBUTE' and q.attribute_name == 'tintc': q.attribute_type = 'GEOMETRY'
        pl = mesh('dark', np.array([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], np.float32), np.array([[0, 1, 2, 3]]), None); m = NT('dk'); pl.data.materials.append(m.skin(srgb('#26331a'), 0.95)); pl.visible_camera = False; sky(**TH.sky); sun(*TH.sun); sc.render.film_transparent = True; sc.render.image_settings.color_mode = 'RGBA'
        only = os.environ.get('ONLY', '').split(',')
        for (k, v), o in O.items():
            if only != [''] and k not in only: continue
            o.hide_render = False; pl.hide_render = k in ('crown', 'palm', 'vine', 'lily'); W = 5.2 if k in ('crown', 'palm', 'bana', 'tfern') else 3.2; eye(0, 0, W, W / SP, ppu); s = sc.render.image_settings; s.file_format = 'PNG'; s.color_mode = 'RGBA'; s.color_depth = '8'; sc.render.filepath = '%s/plant_%s_%d.png' % (OUT, k, v); bpy.ops.render.render(write_still=True); o.hide_render = True
    if part == 'light':
        W = full('scene'); see(W['grove'], False); see(W['floor'], False); see(W['stand'], False); [setattr(o, 'hide_render', True) for o in W['floor']]
        m = NT('white'); wm = m.skin(np.array([.8, .8, .8]), 1.0, spec=0.0); pl = mesh('plane', np.array([(-60, -27, 0.04), (60, -27, 0.04), (60, 27, 0.04), (-60, 27, 0.04)], np.float32), np.array([[0, 1, 2, 3]]), wm); sc.render.film_transparent = False
        c = bpy.data.objects.new('top', bpy.data.cameras.new('top')); sc.collection.objects.link(c); sc.camera = c; c.location = (0, 0, 60); c.data.type = 'ORTHO'; c.data.ortho_scale = 104; c.data.clip_end = 200; sc.render.resolution_x, sc.render.resolution_y = 1664, 736; b = sky(k=0.9); l = sun(3.2); s = sc.render.image_settings; s.file_format = 'PNG'; s.color_mode = 'RGB'
        def dim():   # what shines by itself is counted apart
            for q in TH.glow:
                for n in bpy.data.materials[q].node_tree.nodes:
                    if n.type == 'BSDF_PRINCIPLED': [bpy.data.materials[q].node_tree.links.remove(x) for x in list(n.inputs['Emission Strength'].links)]; n.inputs['Emission Strength'].default_value = 0
        for n in (('glow',) if TH.glow else ()) + ('sun', 'sky'):
            if n == 'sun': dim()
            l.hide_render = n != 'sun'; b.inputs[1].default_value = 0.9 if n == 'sky' else 0.0; sc.cycles.max_bounces = 0 if n == 'sun' else 4;
            sc.render.filepath = '%s/light_%s.png' % (OUT, n); bpy.ops.render.render(write_still=True); say(n)
    json.dump(dict(tile=TILE, pad=PADT, ppu=ppu, reg=REG), open('%s/%s.json' % (OUT, part), 'w'))
