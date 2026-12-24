"""A dozen rocks the whole wild map is built from: sculpted fine, thinned for the game, their skin laid on one sheet.
python stones.py [size]  ->  assets/maps/<key>_rock_c (colour, moss in alpha), _rock_n (which way each dot faces + shade in the third), and stones.npz for gather.py"""
from wk import *
import scene, place, json
from PIL import Image
from scipy import ndimage as ndi
OUT = os.environ.get('OUTDIR', '/tmp/work/bake'); KEY = os.environ.get('KEY', 'rootwild'); DEST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../assets/maps/') + KEY
SIZE = int(sys.argv[1]) if len(sys.argv) > 1 else 2048; TRIS = int(os.environ.get('TRIS', 230))
AVG = {0: (2.9, 3.5, 3.8), 1: (2.7, 3.4, 3.1), 3: (2.9, 3.5, 4.3)}   # the size each kind is mostly used at


def skin(kind):
    """Colour of the rock, by hand rules: cool grey with warm worn faces, pale broken edges, dark seams, rain marks, moss where it can sit."""
    t = NT('rock' + kind); p = t.pos(); n = t.noise(0.42, 4, 0.55); m = t.noise(1.7, 5, 0.6); f = t.noise(9, 4, 0.6); pt = t.at('cv', out='Fac'); g = t.n('ShaderNodeNewGeometry'); sep = t.n('ShaderNodeSeparateXYZ'); t.put(sep.inputs[0], p); z = sep.outputs[2]; nz = t.nz()
    # every big face has its own tone, as if laid on with one broad brush
    fv = t.n('ShaderNodeSeparateXYZ'); t.t.links.new(g.outputs['Normal'], fv.inputs[0]); face = t.add(t.mul(fv.outputs[0], 0.33), t.mul(fv.outputs[1], -0.22))
    c = t.mix(t.ramp(t.add(n, t.mul(face, 0.45)), 0.30, 0.70), srgb('#4d5b60'), srgb('#80857c')); c = t.mix(t.ramp(m, 0.45, 0.72, 0, 0.55), c, srgb('#5a6a70')); c = t.mix(t.ramp(t.noise(0.8, 3, 0.6), 0.55, 0.72, 0, 0.55), c, srgb('#8d8570')); c = t.mix(t.ramp(f, 0.55, 0.75, 0, 0.22), c, srgb('#a09f90')); c = t.mix(t.ramp(f, 0.42, 0.28, 0, 0.30), c, srgb('#38454a'))
    vec = t.n('ShaderNodeMapping'); t.put(vec.inputs[0], p); vec.inputs['Scale'].default_value = (1.9, 1.9, 0.22); st = t.noise(1.0, 4, 0.6, vec=vec.outputs[0]); up = t.ramp(nz, 0.55, 0.2); c = t.mix(t.mul(up, t.ramp(st, 0.50, 0.66, 0, 0.55)), c, srgb('#364449')); c = t.mix(t.mul(up, t.ramp(st, 0.42, 0.30, 0, 0.30)), c, srgb('#949a90'))
    c = t.mix(t.ramp(t.add(pt, t.mul(t.sub(m, 0.5), 0.35)), 0.50, 1.15, 0, 0.85), c, srgb('#b9b7a2')); c = t.mix(t.ramp(pt, -0.18, -0.80, 0, 0.90), c, srgb('#1c2628'))
    lum = t.noise(3.2, 4, 0.65); mo = t.mul(t.ramp(t.add(nz, t.mul(t.sub(lum, 0.5), 1.1)), 0.50, 0.72), t.ramp(t.add(t.noise(0.65, 3), t.mul(t.sub(lum, 0.5), 0.5)), 0.40, 0.50)); lk = t.noise(16, 3, 0.6)
    gr = t.mix(t.ramp(t.noise(1.1, 3), 0.35, 0.65), srgb('#35502a'), srgb('#62792f')); gr = t.mix(t.ramp(lk, 0.40, 0.68), t.mix(1.0, gr, np.array([.50, .56, .52]), 'MULTIPLY'), t.mix(1.0, gr, np.array([1.35, 1.28, 1.05]), 'MULTIPLY')); c = t.mix(mo, c, gr)
    v1 = t.vor(1.1, vec=t.warp(p, 0.5)); v2 = t.vor(3.0, vec=t.warp(p, 0.25)); chis = t.mul(t.sub(1.0, mo), t.add(t.mul(v1, 1.6), t.mul(v2, 0.6))); h = t.add(t.add(t.add(t.mul(m, 0.55), t.mul(f, 0.22)), t.mul(mo, t.add(1.0, t.mul(lk, 1.3)))), chis)
    p2 = t.skin(c, 0.9, t.bump(h, 0.10), spec=0.0)
    e = t.n('ShaderNodeEmission'); s = {'c': c, 'm': mo}.get(kind); 
    if s is not None: t.put(e.inputs[0], s); [t.t.links.remove(l) for l in list(t.out.inputs[0].links)]; t.t.links.new(e.outputs[0], t.out.inputs[0])
    return t.m


def bent(V, F):
    """How far each point stands out of (+) or sinks into (-) the smoothed rock, at two breadths. About -1..1."""
    from scipy.sparse import coo_matrix, diags
    n = len(V); i = np.concatenate([F[:, 0], F[:, 1], F[:, 2]]); j = np.concatenate([F[:, 1], F[:, 2], F[:, 0]]); A = coo_matrix((np.ones(len(i)), (i, j)), (n, n)).tocsr(); A = ((A + A.T) > 0).astype(np.float32); A = diags(1 / np.maximum(1, np.asarray(A.sum(1)).ravel())) @ A
    fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros_like(V); [np.add.at(N, F[:, k], fn) for k in range(3)]; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9; q = V.astype(np.float32); out = 0
    for k in range(1, 61):
        q = A @ q
        if k in (8, 60): d = ((V - q) * N).sum(1); [d := A @ d for _ in range(3)]; out = out + (d / 0.045 * 0.7 if k == 8 else (d - 0.05) / 0.14 * 0.45)
    return np.clip(out, -1.5, 1.5)


def thin(V, F, n):
    o = mesh('d', V, F, smooth=False); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = n / len(F); g = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); g.calc_loop_triangles(); a = np.empty(len(g.vertices) * 3, np.float32); g.vertices.foreach_get('co', a); t = np.empty(len(g.loop_triangles) * 3, np.int32); g.loop_triangles.foreach_get('vertices', t); bpy.data.objects.remove(o); return a.reshape(-1, 3), t.reshape(-1, 3)


def crumbs(V, F):
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    m = len(V); e = np.concatenate([F[:, [0, 1]], F[:, [1, 2]]]); _, l = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (m, m)), directed=False); c = np.bincount(l); F = F[c[l[F[:, 0]]] > m * 0.04]; w = V - V.mean(0); vol = (np.cross(w[F[:, 0]], w[F[:, 1]]) * w[F[:, 2]]).sum(); return V, (F if vol > 0 else F[:, ::-1])


if __name__ == '__main__':
    sc = reset(1, denoise=False); S = scene.shapes(); lib = [(k, s) for k in (0, 1, 3) for s in range(place.NV[k])]; hi, lo, info = [], [], []; W = 9.0
    for i, (k, s) in enumerate(lib):
        A = np.array(AVG[k], np.float32); at = np.array([(i % 4) * W, (i // 4) * W, 0], np.float32); V, F = crumbs(*S[(k, s)]); hi.append(mesh('h%d' % i, V * A + at, F, None, {'cv': bent(V * A, F)}))
        # the thin one follows the big faces only; cracks are left to the picture. What stands under the ground is cut away
        a = dict(scene.KIND[k]); size = a.pop('size'); R = march(rock_field(1000 * k + s * 7 + 3, size, freq=1.6, **{**a, 'cuts': 0, 'rough': 0, 'strata': a['strata'] * 0.5}), (-0.8, -0.8, -0.85), (0.8, 0.8, 0.95), 0.045); v, f = R; v[:, 2] += size[2] * 0.5; v, f = thin(*crumbs(v, f), TRIS); keep = ~(v[f][:, :, 2] < 0.0).all(1); f = f[keep]; lo.append((v * A + at, f)); info.append(dict(k=k, s=s, at=at.tolist(), avg=A.tolist()))
    n0 = np.cumsum([0] + [len(v) for v, f in lo]); o = mesh('low', np.concatenate([v for v, f in lo]), np.concatenate([f + a for (v, f), a in zip(lo, n0)])); me = o.data; me.uv_layers.new(name='bake'); bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.delete_loose(); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(58), island_margin=0.003, area_weight=0.4); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=0.003, rotate=True); bpy.ops.object.mode_set(mode='OBJECT'); say('thin', len(me.polygons))
    img = {}; mt = NT('target'); tx = mt.n('ShaderNodeTexImage'); mt.skin(np.array([.5, .5, .5])); me.materials.clear(); me.materials.append(mt.m); mt.t.nodes.active = tx
    c = sc.cycles; b = sc.render.bake; b.use_selected_to_active = True; b.cage_extrusion = 0.35; b.max_ray_distance = 0.9; b.margin = 10; b.margin_type = 'EXTEND'; b.normal_space = 'OBJECT'
    for key in ('c', 'm', 'n', 'a'):
        M = skin(key)
        for h in hi: h.data.materials.clear(); h.data.materials.append(M)
        im = bpy.data.images.new(key, SIZE, SIZE, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; tx.image = im; c.samples = {'c': 2, 'm': 1, 'n': 3, 'a': 12}[key]; bpy.ops.object.select_all(action='DESELECT'); [h.select_set(True) for h in hi]; o.select_set(True); bpy.context.view_layer.objects.active = o
        if key == 'a': sc.world = bpy.data.worlds.new('w'); sc.world.light_settings.distance = 1.6
        bpy.ops.object.bake(type={'c': 'EMIT', 'm': 'EMIT', 'n': 'NORMAL', 'a': 'AO'}[key]); a = np.empty(SIZE * SIZE * 4, np.float32); im.pixels.foreach_get(a); img[key] = a.reshape(SIZE, SIZE, 4)[::-1, :, :3].copy(); say('baked', key)
    ao = ndi.median_filter(img['a'][..., 0], 3); ao = ndi.gaussian_filter(ao, 0.8); np.savez(OUT + '/stones_tex.npz', **{k: v.astype(np.float16) for k, v in img.items()}); miss = img['c'].sum(2) < 1e-4; ix = ndi.distance_transform_edt(miss, return_distances=False, return_indices=True); img = {k: v[ix[0], ix[1]] for k, v in img.items()}; ao = ao[ix[0], ix[1]]; col = to_srgb(img['c']); N = img['n'] * 2 - 1; N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-6
    # normals: Blender's (x, y, z up) to the game's (x, y up, z = -y); two numbers are enough with the third's sign kept apart -> stored whole
    G = np.stack([N[..., 0], N[..., 2], -N[..., 1]], -1) * 0.5 + 0.5
    def out(a, n, size, q, alpha=None): im = Image.fromarray(np.clip(a * 255 + .5, 0, 255).astype(np.uint8)); im = im.resize((size, size), Image.LANCZOS); A = None if alpha is None else Image.fromarray(np.clip(alpha * 255 + .5, 0, 255).astype(np.uint8)).resize((size, size), Image.LANCZOS); (im.putalpha(A) if A else None); im.save(DEST + n, 'WEBP', quality=q, method=6, exact=True); return os.path.getsize(DEST + n)
    for sfx, z in (('', SIZE), ('_m', SIZE // 2)): print(sfx, out(col, '_rock_c%s.webp' % sfx, z, 86, ao), out(G, '_rock_n%s.webp' % sfx, z, 88))
    # shapes for the game: every corner with its own place on the sheet
    me.calc_loop_triangles(); nt = len(me.loop_triangles); tl = np.empty(nt * 3, np.int32); me.loop_triangles.foreach_get('loops', tl); lv = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lv); co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers['bake'].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    P = co[lv[tl]]; U = uv[tl]; at = np.round(P[:, :2].reshape(-1, 3, 2).mean(1) / W).astype(int); own = np.repeat(at[:, 0] + at[:, 1] * 4, 3); D = {}
    for i, q in enumerate(info):
        m = own == i; p = (P[m] - np.array(q['at'], np.float32)) / np.array(q['avg'], np.float32); u = U[m]; key = np.round(np.concatenate([p * 4096, u * 16384], 1)).astype(np.int64); _, ix, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); D['p%d' % i] = p[ix]; D['u%d' % i] = np.stack([u[ix][:, 0], 1 - u[ix][:, 1]], 1); D['f%d' % i] = inv.reshape(-1, 3).astype(np.uint32); print(i, q['k'], q['s'], 'verts', len(ix), 'tris', len(inv) // 3)
    np.savez(OUT + '/stones.npz', **D); json.dump(info, open(OUT + '/stones.json', 'w')); say('done')
    Image.fromarray(np.concatenate([np.clip(col * 255, 0, 255).astype(np.uint8), np.clip(G * 255, 0, 255).astype(np.uint8)], 1)).resize((1600, 800), Image.LANCZOS).save('/tmp/work/w/stones.jpg', quality=88)
