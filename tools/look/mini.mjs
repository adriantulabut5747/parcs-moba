// The small map of a wild place, drawn by the game itself from the angle the game looks, then stretched so the ground keeps its true shape.
// node tools/look/mini.mjs <map index>
import fs from 'fs';
import { stage, DESK, THREE, createCanvas, LOOK } from './stage.mjs';
const n = +(process.argv[2] || 2), W = 1036, H = 770, H2 = 37;
const st = await stage({ map: n, heroes: [8, 7], W, H, q: { ...DESK, shadow: 0, aa: false } }); const v = st.v, w = v.w; v.start(st.S, 0); v.fowT.fill(1); v.fowD.fill(255); v.fow.needsUpdate = true; v.U.uFowK.value = 0; v.frame(1 / 60, 1);
w.reach = 90; w.cx = undefined; w.cull(0, 0); for (const o of w.stones) { o.g.instanceCount = o.L.length; for (let i = 0; i < o.L.length; i++) o.b.array.set(o.L[i], i * 10); o.b.needsUpdate = true; o.e.visible = true; }
for (const e of w.G.children) if (['mist', 'rays'].includes(e.name)) e.visible = false; w.mote && (w.scene.children.find((e) => e.name === 'motes').visible = false); for (const e of v.ents.values()) e.o.visible = false;
const s48 = Math.sin((48 * Math.PI) / 180), c = new THREE.OrthographicCamera(-H2, H2, H2 * s48, -H2 * s48, 1, 260), D = 110, o = D * Math.cos((48 * Math.PI) / 180); c.position.set(v.dn[0] * o, D * s48, v.dn[1] * o); c.lookAt(0, 0, 0); c.updateMatrixWorld(); w.U.uAir.value.setScalar(0); v.U.uLook.value.y *= 1.25; v.U.uVig.value = 0;
st.R.setClearColor(0x0a1410); st.R.render(w.scene, c); const { shot } = await import('./gl.mjs'); const im = shot(st.g), S = 512, C = createCanvas(S, S), g = C.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im.canvas || im, 0, 0, S, S);
const out = new URL(`../../assets/maps/${LOOK[n].key}_mini.webp`, import.meta.url).pathname; fs.writeFileSync(out, C.toBuffer('image/webp', 88)); fs.writeFileSync('/tmp/work/w/mini.png', C.toBuffer('image/png')); console.log(out, fs.statSync(out).size); process.exit(0);
