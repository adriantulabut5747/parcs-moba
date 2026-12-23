// A browser-shaped room in Node: WebGL2 in software, canvases, pictures. Lets every screen be drawn and looked at without a browser.
import createGL from 'gl';
import { createCanvas, loadImage, GlobalFonts, Path2D } from '@napi-rs/canvas';
import fs from 'fs';
export { createCanvas, loadImage, GlobalFonts };
globalThis.self = globalThis;
globalThis.Path2D = Path2D;
globalThis.document = {
  createElementNS: (n, t) => t === 'canvas' ? createCanvas(2, 2) : {}, createElement: () => createCanvas(2, 2),
  addEventListener() {}, removeEventListener() {}, body: { appendChild() {} },
};
export const THREE = await import('three');
export function renderer(W, H, aa = true) {
  const cv = createGL.createCanvas(W, H);
  const gl = cv.getContext('webgl2', { antialias: aa, preserveDrawingBuffer: true, alpha: false });
  cv.style = {}; cv.addEventListener ||= () => {}; cv.removeEventListener ||= () => {};
  const r = new THREE.WebGLRenderer({ canvas: cv, context: gl, antialias: aa });
  r.setSize(W, H, false);
  return { r, gl, cv, W, H };
}
export function shot({ gl, W, H }) {
  gl.finish();
  const px = new Uint8Array(W * H * 4);
  gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  const c = createCanvas(W, H), g = c.getContext('2d'), id = g.createImageData(W, H);
  for (let y = 0; y < H; y++) id.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
  for (let i = 3; i < id.data.length; i += 4) id.data[i] = 255;
  g.putImageData(id, 0, 0);
  return c;
}
export const save = (c, f) => fs.writeFileSync(f, f.endsWith('jpg') ? c.toBuffer('image/jpeg', 88) : c.toBuffer('image/png'));
export async function texture(file, srgb, max = 4096) {
  const im = await loadImage(fs.readFileSync(file));
  const w = Math.min(max, im.width), h = Math.min(max, im.height);
  const c = createCanvas(w, h), g = c.getContext('2d');
  g.drawImage(im, 0, 0, w, h);
  const t = new THREE.DataTexture(new Uint8Array(g.getImageData(0, 0, w, h).data.buffer), w, h);
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}
export const bin = (f) => { const b = fs.readFileSync(f); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
