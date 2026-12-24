// node tools/build.mjs [--dev]: packs the models, bundles the game, writes index.html. Everything the page needs ends up in js/ and assets/.
import esbuild from 'esbuild'; import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import crypto from 'crypto';
import { pack } from '../src/client/pack.js';
const root = new URL('..', import.meta.url).pathname, A = root + 'assets/', dev = process.argv.includes('--dev');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(d + e.name + '/') : [d + e.name]));
let n = 0; for (const f of walk(A)) if (f.endsWith('.bin')) { const z = f + '.z'; if (fs.existsSync(z) && fs.statSync(z).mtimeMs >= fs.statSync(f).mtimeMs) continue; const b = fs.readFileSync(f); fs.writeFileSync(z, zlib.gzipSync(Buffer.from(pack(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))), { level: 9 })); n++; }
const files = {}; for (const f of walk(A)) { if (/\.(bin|txt|md)$/.test(f)) continue; const b = fs.readFileSync(f), k = path.relative(A, f); files[k] = [crypto.createHash('md5').update(b).digest('hex').slice(0, 6), b.length]; }
const sim = walk(root + 'src/sim/').sort().reduce((h, f) => h.update(fs.readFileSync(f)), crypto.createHash('md5')).digest('hex').slice(0, 8); // two players must run the same rules
fs.rmSync(root + 'js', { recursive: true, force: true });
const r = await esbuild.build({ entryPoints: { game: root + 'src/client/main.js' }, bundle: true, splitting: true, format: 'esm', outdir: root + 'js', entryNames: '[name]-[hash]', chunkNames: '[name]-[hash]', minify: !dev, target: ['chrome90', 'safari15.4', 'firefox101'], define: { __FILES__: JSON.stringify(files), __SIM__: JSON.stringify(sim) }, metafile: true, legalComments: 'none', loader: { '.js': 'js' }, external: ['fs', 'path'] });
const main = Object.entries(r.metafile.outputs).find(([, o]) => o.entryPoint?.endsWith('main.js'))[0], js = path.relative(root, path.resolve(main));
fs.writeFileSync(root + 'index.html', fs.readFileSync(root + 'src/index.html', 'utf8').replace(/%JS%/g, js));
console.log('packed', n, 'models;', js, (fs.statSync(root + js).size / 1024 | 0) + ' KB;', Object.keys(files).length, 'files', (Object.values(files).reduce((a, b) => a + b[1], 0) / 1e6).toFixed(1) + ' MB on the shelf');
