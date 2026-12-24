// node tools/look/bits.mjs out.jpg [bits|bits2] [names,…] : every thrown or placed thing, two views each.
import { THREE, renderer, shot, save, texture, bin, createCanvas } from './gl.mjs';
import { parse, slices, figureMaterial } from '../../src/client/figure.js';
const [, , out, sheet = 'bits2', only] = process.argv;
const A = new URL('../../assets/', import.meta.url).pathname, W = +(process.env.W || 300), COLS = +(process.env.COLS || 8);
const R = renderer(W, W), { r } = R; r.shadowMap.enabled = true; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
const s = new THREE.Scene(); s.background = new THREE.Color('#4a5560'); const env = new THREE.Scene();
env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p; void main(){vec3 d=normalize(p); vec3 c=mix(vec3(.18,.15,.12),vec3(.55,.68,.9),smoothstep(-.1,.7,d.y)); c+=vec3(9.,7.4,5.)*pow(max(0.,dot(d,normalize(vec3(.5,.7,.5)))),60.); gl_FragColor=vec4(c,1.);}' })));
s.environment = new THREE.PMREMGenerator(r).fromScene(env, 0.02).texture; s.environmentIntensity = 0.75;
const sun = new THREE.DirectionalLight('#ffe2b8', 2.6); sun.position.set(3, 6, 4); s.add(sun);
const d = parse(bin(`${A}${sheet}.bin`)), tex = {}; for (const k of ['c', 'n', 'r']) tex[k] = await texture(`${A}${sheet}_${k}.webp`, k === 'c');
const mat = figureMaterial(tex, { team: '#3f8cff', env: s.environment }), P = slices(d), names = only ? only.split(',') : Object.keys(P);
const cv = createCanvas(W * COLS, W * Math.ceil(names.length * 2 / COLS)), g = cv.getContext('2d'); g.font = '16px sans-serif'; let i = 0;
for (const n of names) {
  const m = new THREE.Mesh(P[n], mat); s.add(m); const b = P[n].boundingBox, c = b.getCenter(new THREE.Vector3()), rad = b.getSize(new THREE.Vector3()).length() / 2, cam = new THREE.PerspectiveCamera(28, 1, .02, 80);
  for (const [a, e] of [[.7, .25], [.35, .84]]) { const l = rad / Math.sin(0.2443) * .9; cam.position.set(c.x + Math.sin(a) * Math.cos(e) * l, c.y + Math.sin(e) * l, c.z + Math.cos(a) * Math.cos(e) * l); cam.lookAt(c); r.render(s, cam); g.drawImage(shot(R), i % COLS * W, (i / COLS | 0) * W); g.fillStyle = '#fff'; g.fillText(n, i % COLS * W + 6, (i / COLS | 0) * W + 18); i++; }
  s.remove(m);
}
await save(cv, out);
