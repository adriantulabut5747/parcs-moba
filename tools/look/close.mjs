// node tools/look/any.mjs out.png team name [name...] : four views of each, scaled to fit. Last view is from the match camera.
import { THREE, renderer, shot, save, texture, bin, createCanvas } from '/home/claude/parcs-moba/tools/look/gl.mjs';
import { parse, figure, figureMaterial } from '/home/claude/parcs-moba/src/client/figure.js';
const [, , out, team, ...names] = process.argv;
const A = '/home/claude/parcs-moba/assets/';
const W = 840, H = 840;
const R = renderer(W, H); const { r } = R;
r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
const s = new THREE.Scene(); s.background = new THREE.Color('#4a5560');
const env = new THREE.Scene();
env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p; void main(){vec3 d=normalize(p); vec3 c=mix(vec3(.18,.15,.12),vec3(.55,.68,.9),smoothstep(-.1,.7,d.y)); c+=vec3(9.,7.4,5.)*pow(max(0.,dot(d,normalize(vec3(.5,.7,.5)))),60.); gl_FragColor=vec4(c,1.);}' })));
const pm = new THREE.PMREMGenerator(r); s.environment = pm.fromScene(env, 0.02).texture; s.environmentIntensity = 0.75;
const sun = new THREE.DirectionalLight('#ffe2b8', 2.6); sun.position.set(3, 6, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.015;
Object.assign(sun.shadow.camera, { left: -2.5, right: 2.5, top: 2.5, bottom: -2.5, near: 1, far: 14 }); s.add(sun, sun.target);
const floor = new THREE.Mesh(new THREE.CircleGeometry(12, 40), new THREE.MeshStandardMaterial({ color: '#58615a', roughness: .95 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
const cv = createCanvas(W * 2, H * names.length); const g = cv.getContext('2d');
for (const [row, n] of names.entries()) {
  const d = parse(bin(`${A}${n}.bin`));
  const tex = {}; for (const k of ['c', 'n', 'r']) tex[k] = await texture(`${A}${n}_${k}.webp`, k === 'c');
  const mat = figureMaterial(tex, { team, env: s.environment });
  let F, box = new THREE.Box3();
  if (d.meta.bones) { F = figure(d, mat); F.mesh.castShadow = F.mesh.receiveShadow = true; s.add(F.mesh); F.mesh.updateMatrixWorld(true); F.mesh.geometry.computeBoundingBox(); box.copy(F.mesh.geometry.boundingBox); }
  const c = box.getCenter(new THREE.Vector3()), rad = box.getSize(new THREE.Vector3()).length() / 2;
  const cam = new THREE.PerspectiveCamera(28, W / H, .05, 80);
  for (const [i, [a, e]] of [[.05, .05], [.7, .5]].entries()) {
    const l = rad / Math.sin(0.2443) * .92;
    cam.position.set(c.x + Math.sin(a) * Math.cos(e) * l, c.y + Math.sin(e) * l, c.z + Math.cos(a) * Math.cos(e) * l); c.y = box.max.y - 0.75; const q = +(process.env.Z || .55); c.y = box.max.y - +(process.env.Y || .75); cam.position.set(c.x + Math.sin(a) * Math.cos(e) * l * q, c.y + Math.sin(e) * l * q, c.z + Math.cos(a) * Math.cos(e) * l * q); cam.lookAt(c);
    r.render(s, cam); g.drawImage(shot(R), i * W, row * H);
  }
  console.log(n, d.meta.tris, 'tris', 'size', box.getSize(new THREE.Vector3()).toArray().map((v) => v.toFixed(2)).join(' '));
  s.remove(F.mesh);
}
await save(cv, out);
