// node tools/look/fig.mjs heroes/kalpe out.png [team] : one figure from all sides, a close face, and small as in the match.
import { THREE, renderer, shot, save, texture, bin, createCanvas } from './gl.mjs';
import { parse, figure, figureMaterial } from '../../src/client/figure.js';
const [, , name, out = '/tmp/work/fig.png', team = '#3f8cff'] = process.argv;
const A = new URL('../../assets/', import.meta.url).pathname;
const W = 560, H = 700;
const R = renderer(W, H);
const { r } = R;
r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
const s = new THREE.Scene(); s.background = new THREE.Color('#4a5560');
// the light a studio would use, as an environment
const env = new THREE.Scene();
const sky = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p; void main(){vec3 d=normalize(p); vec3 c=mix(vec3(.18,.15,.12),vec3(.55,.68,.9),smoothstep(-.1,.7,d.y)); c+=vec3(9.,7.4,5.)*pow(max(0.,dot(d,normalize(vec3(.5,.7,.5)))),60.); gl_FragColor=vec4(c,1.);}' }));
env.add(sky);
const pm = new THREE.PMREMGenerator(r);
s.environment = pm.fromScene(env, 0.02).texture; s.environmentIntensity = 0.75;
const sun = new THREE.DirectionalLight('#ffe2b8', 2.6); sun.position.set(3, 6, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.015;
Object.assign(sun.shadow.camera, { left: -2, right: 2, top: 2.5, bottom: -1.5, near: 1, far: 14 });
s.add(sun, sun.target); sun.target.position.set(0, .8, 0);
const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 40), new THREE.MeshStandardMaterial({ color: '#58615a', roughness: .95 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.add(floor);
const d = parse(bin(A + name + '.bin'));
const tex = { c: await texture(`${A}${name}_c.webp`, true), n: await texture(`${A}${name}_n.webp`), r: await texture(`${A}${name}_r.webp`) };
const f = figure(d, figureMaterial(tex, { team }));
s.add(f.mesh);
const pose = (f) => {
  const a = Math.PI / 4;
  if (f.B.armL && !process.env.TPOSE) {
    f.B.armL.rotation.set(0, 0, -a * .72); f.B.armR.rotation.set(0, 0, a * .72);
    const bend = (b, sg) => { const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), sg * a); const e = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -.5); b.quaternion.copy(q.clone().multiply(e).multiply(q.clone().invert())); };
    bend(f.B.foreL, 1); bend(f.B.foreR, -1);
  }
};
pose(f);
const cam = new THREE.PerspectiveCamera(24, W / H, .1, 60);
const big = Math.max(1, (d.meta.hi[1]) / 1.85);
const views = [[0, .12, 5.4, .9], [.7, .2, 5.4, .9], [Math.PI * .5, .15, 5.4, .9], [Math.PI, .15, 5.4, .9], [-.75, .25, 5.4, .9], [.3, .1, 2.6, 1.32], [2.5, .5, 5, .9], [0.4, .95, 5.6, .8]];
const c = createCanvas(W * 4, H * 2), g = c.getContext('2d');
let i = 0;
for (const [a, e, dist, y] of views) {
  const D = dist * big;
  cam.position.set(Math.sin(a) * Math.cos(e) * D, y * big + Math.sin(e) * D, Math.cos(a) * Math.cos(e) * D); cam.lookAt(0, y * big, 0);
  r.render(s, cam);
  g.drawImage(shot(R), (i % 4) * W, (i >> 2) * H); i++;
}
save(c, out);
console.log(name, d.meta.tris, 'tris', r.info.render.calls, 'calls', out);
process.exit(0);
