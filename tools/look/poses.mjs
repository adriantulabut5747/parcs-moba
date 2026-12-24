// node tools/look/poses.mjs out.jpg 11,12 : every clip of a hero frame by frame, larger than in a match. Rows: stance and run, attacks, skills.
import { THREE, renderer, shot, save, texture, bin, createCanvas } from './gl.mjs';
import { parse, figure, figureMaterial } from '../../src/client/figure.js';
import { Body, HERO_MOVES } from '../../src/client/rig.js';
import '../../src/sim/heroes/index.js';
import { HERO } from '../../src/sim/registry.js';
const [, , out, hs] = process.argv, team = '#3f8cff';
const A = new URL('../../assets/', import.meta.url).pathname;
const W = 200, H = 210;
const R = renderer(W, H); const { r } = R;
r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
const s = new THREE.Scene(); s.background = new THREE.Color('#4a5560');
const env = new THREE.Scene();
env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p; void main(){vec3 d=normalize(p); vec3 c=mix(vec3(.18,.15,.12),vec3(.55,.68,.9),smoothstep(-.1,.7,d.y)); c+=vec3(9.,7.4,5.)*pow(max(0.,dot(d,normalize(vec3(.5,.7,.5)))),60.); gl_FragColor=vec4(c,1.);}' })));
const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(env, 0.02).texture; s.environmentIntensity = 0.75;
const sun = new THREE.DirectionalLight('#ffe2b8', 2.6); sun.position.set(3, 6, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.015;
Object.assign(sun.shadow.camera, { left: -2.5, right: 2.5, top: 2.5, bottom: -2.5, near: 1, far: 14 }); s.add(sun, sun.target);
const floor = new THREE.Mesh(new THREE.CircleGeometry(12, 40), new THREE.MeshStandardMaterial({ color: '#58615a', roughness: .95 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
const ids = hs.split(',').map(Number), COLS = 9, TS = [0.1, 0.2, 0.3, 0.38, 0.45, 0.52, 0.62, 0.76, 0.9];
let rows = 0; for (const h of ids) rows += 1 + HERO_MOVES[h].atk.length + 3;
const cv = createCanvas(W * COLS, H * rows), g = cv.getContext('2d'); let row = 0;
const cam = new THREE.PerspectiveCamera(30, W / H, 0.05, 60);
const look = (a, e, l = 4.6) => { cam.position.set(Math.sin(a) * Math.cos(e) * l, 0.95 + Math.sin(e) * l, Math.cos(a) * Math.cos(e) * l); cam.lookAt(0, 0.95, 0); };
for (const h of ids) {
  const n = 'heroes/' + HERO[h].key, d = parse(bin(`${A}${n}_l.bin`)), tex = {};
  for (const k of ['c', 'n', 'r']) tex[k] = await texture(`${A}${n}_${k}_m.webp`, k === 'c');
  const F = figure(d, figureMaterial(tex, { team, env: s.environment })); F.mesh.castShadow = F.mesh.receiveShadow = true; s.add(F.mesh);
  const M = HERO_MOVES[h], b = new Body(F, M), put = (i, t) => { r.render(s, cam); g.drawImage(shot(R), i * W, row * H); g.fillStyle = '#fff'; g.font = '12px sans-serif'; g.fillText(t, i * W + 6, row * H + 15); };
  const rest = () => { b.stop(0.01); for (let i = 0; i < 30; i++) b.step(1 / 60, { mv: 0, spd: 0, scale: 1.15 }); };
  rest();
  for (const [i, [a, e]] of [[0.5, 0.35], [1.57, 0.1], [0.5, 0.84]].entries()) { look(a, e); put(i, HERO[h].name + ' hold'); }
  look(1.1, 0.3); for (let i = 0; i < 6; i++) { for (let j = 0; j < (i ? 5 : 40); j++) b.step(1 / 60, { mv: 1, spd: 5, scale: 1.15 }); put(3 + i, 'run'); }
  row++; look(0.85, 0.3);
  for (const [name, L] of [['atk', M.atk], ['sk', M.sk]]) for (const [j, c] of L.entries()) {
    rest(); b.play(c, { r: 1, solid: 1 }); let t = 0;
    for (const [i, T] of TS.entries()) { while (t < T * c.d) { b.step(1 / 60, { mv: 0, spd: 0, scale: 1.15 }); t += 1 / 60; } put(i, `${name}${j} ${T}${Math.abs(T - c.hit) < 0.05 ? ' HIT' : ''}`); }
    row++;
  }
  s.remove(F.mesh);
}
await save(cv, out); process.exit(0);
