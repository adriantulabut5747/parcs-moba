// Cut-out pictures of the heroes built as real people: portraits, full poses and the blade, for faces, cards and skill icons.
// node tools/look/cut.mjs out_dir figure key [names…]   Drawn on black and on white; the difference gives a clean edge.
import fs from 'fs';
import { THREE, renderer, shot, createCanvas, save } from './gl.mjs';
import { DiskAssets } from './stage.mjs';
import { Showroom } from '../../src/client/showroom.js';
import { parse, geometry, figureMaterial, figure } from '../../src/client/figure.js';
import { Person, clipBy } from '../../src/client/person.js';
const [out, fig, key, ...only] = process.argv.slice(2), S = 1024, PI = Math.PI, DEG = PI / 180; fs.mkdirSync(out, { recursive: true });
const g = renderer(S * 2, S * 2, true), R = g.r; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.16; R.shadowMap.enabled = true;
const A = new DiskAssets(), room = new Showroom(R, A, { high: true, tex: '' }); await room.place('rootwild');
room.bg.visible = room.stand.visible = room.dust.visible = false; const sc = room.S, cam = room.cam; cam.aspect = 1;
const [bin, c, n, r] = await Promise.all([A.bin(fig + '.bin'), A.tex(fig + '_c.webp', true), A.tex(fig + '_n.webp'), A.tex(fig + '_r.webp')]), d = parse(bin), geo = geometry(d);
function matte() { const px = [0, 1].map((w) => { sc.background = new THREE.Color(w ? '#ffffff' : '#000000'); R.render(sc, cam); return shot(g).getContext('2d').getImageData(0, 0, S * 2, S * 2).data; }); const [k, w] = px, full = createCanvas(S * 2, S * 2), x = full.getContext('2d'), id = x.createImageData(S * 2, S * 2), o = id.data, W0 = w[0] - k[0];
  for (let i = 0; i < o.length; i += 4) { const d = Math.max(w[i] - k[i], w[i + 1] - k[i + 1], w[i + 2] - k[i + 2]), a = Math.max(0, Math.min(1, 1 - d / W0)); o[i + 3] = a * 255; for (let j = 0; j < 3; j++) o[i + j] = a > 0.004 ? Math.min(255, k[i + j] / a) : 0; }
  x.putImageData(id, 0, 0); const c = createCanvas(S, S), h = c.getContext('2d'); h.imageSmoothingQuality = 'high'; h.drawImage(full, 0, 0, S, S); return c; }
// cam: [turn of the body, eye height, distance, field of view, look height, look across, roll]
const JOBS = {
  f: { cam: [0.40, 1.42, 3.4, 5.9, 1.598, 0.012], key: [1.8, 1.2, 4.4], look: -10, k: 3.2 },
  c: { cam: [0.1, 0.4, 6.2, 19, 0.9, 0], clip: 'atk1', at: 0.2, look: -4 },
  hawk: { cam: [0.22, 0.75, 6.2, 15, 1.72, -0.05], clip: 'sk3', at: 0.42, look: 0 },
  throw: { cam: [0.5, 0.6, 6.2, 21, 0.85, 0.0], clip: 'sk1', at: 0.34, look: 0 },
  win: { cam: [0.2, 0.6, 6.2, 21, 0.95, 0.0], clip: 'WIN', at: 0.6, look: -6 },
  w: { cam: [0.0, 0.9, 6.2, 17, 0.9, -0.42], weapon: 1 },
  ...JSON.parse(fs.readFileSync(new URL('./cuts.json', import.meta.url)))[key], ...JSON.parse(process.env.J || '{}') };
for (const [name, J] of Object.entries(JOBS)) {
  if (only.length && !only.includes(name)) continue;
  const m = figureMaterial({ c, n, r }, { team: '#2f7dff', rim: J.rim ?? 0.34, fine: 1, human: 1 }), f = figure(d, m, geo), b = new Person(f, key); room.body = b; room.light(); if (J.key) room.key.position.set(...J.key); room.key.intensity = J.k ?? 3.8;
  const [ry, y, dist, fov, ly, lx, roll = 0] = J.cam; f.mesh.rotation.set(0, ry, 0); sc.add(f.mesh); b.eyes = J.look ?? -ry * 0.92 / DEG;
  for (let i = 0; i < 60; i++) b.step(1 / 60, {}); if (J.clip) { const q = clipBy(b, J.clip); b.play(q, { solid: true }); for (let i = 0; i < J.at * q.d * 60; i++) b.step(1 / 60, {}); }
  if (J.still) for (const [k2, v] of Object.entries(J.still)) b[k2] = v;
  cam.fov = fov; cam.position.set(lx, y, dist); cam.lookAt(lx, ly, 0); cam.rotateZ(roll * DEG); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  if (J.umb) { // look at an open umbrella from a chosen side: [angle from its axis, turn, distance, field of view, roll]
    f.mesh.updateMatrixWorld(true); const names = d.meta.bones.map((q) => q[0]), at = (i) => new THREE.Vector3().setFromMatrixPosition(f.mesh.skeleton.bones[i].matrixWorld);
    const hub = new THREE.Vector3(); let k = 0; names.forEach((n, i) => { if (/^umb/.test(n)) { hub.add(at(i)); k++; } }); hub.divideScalar(k); const ax = hub.clone().sub(at(names.indexOf('weapR'))).normalize(), [e, t, D, fv, rl = 0] = J.umb;
    const s1 = new THREE.Vector3(0, 1, 0).cross(ax).normalize(), s2 = ax.clone().cross(s1), eye = ax.clone().multiplyScalar(Math.cos(e * DEG)).addScaledVector(s1, Math.sin(e * DEG) * Math.cos(t * DEG)).addScaledVector(s2, Math.sin(e * DEG) * Math.sin(t * DEG)), c0 = hub.clone().addScaledVector(ax, J.off || 0);
    cam.fov = fv; cam.position.copy(c0).addScaledVector(eye, D); cam.up.copy(e < 30 ? s2 : ax); cam.lookAt(c0); cam.rotateZ(rl * DEG); cam.up.set(0, 1, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
  let g0 = f.mesh.geometry; if (J.weapon) { const a = geo.attributes, ok = d.meta.bones.map((q) => /^(weapR|umb)/.test(q[0])), w = a.skinWeight, j = a.skinIndex, keep = (i) => { let v = 0, z = 0; for (let k = 0; k < 4; k++) { const t = w.getComponent(i, k); if (t > v) { v = t; z = j.getComponent(i, k); } } return ok[z]; }, ix = geo.index.array, q = []; for (let i = 0; i < ix.length; i += 3) if (keep(ix[i]) && keep(ix[i + 1]) && keep(ix[i + 2])) q.push(ix[i], ix[i + 1], ix[i + 2]); const g2 = new THREE.BufferGeometry(); for (const k in a) g2.setAttribute(k, a[k]); g2.setIndex(q); f.mesh.geometry = g2; }
  save(matte(), `${out}/${name}.png`); f.mesh.geometry = g0; sc.remove(f.mesh); console.log(name);
}
process.exit(0);
