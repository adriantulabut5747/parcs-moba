// Model files travel sorted by byte and as differences, which zip much smaller. This puts them back.
export async function unpack(z) {
  const s = new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'));
  return undo(await new Response(s).arrayBuffer());
}
// layout: [4 count][per array: offset, bytes, item bytes, width][raw rest]
export function undo(buf) {
  const v = new DataView(buf), n = v.getUint32(0, true), total = v.getUint32(4, true), out = new Uint8Array(total), src = new Uint8Array(buf); let at = 8 + n * 16, end = at;
  for (let i = 0; i < n; i++) {
    const o = v.getUint32(8 + i * 16, true), len = v.getUint32(12 + i * 16, true), b = v.getUint32(16 + i * 16, true), w = v.getUint32(20 + i * 16, true), k = len / b;
    if (b === 1) { for (let c = 0; c < w; c++) { let p = 0, q = end + c * (k / w); for (let j = c; j < k; j += w) out[o + j] = p = (p + src[q++]) & 255; } }
    else if (b === 2) { const d = new Uint16Array(out.buffer, o, k), h = end + k; for (let c = 0; c < w; c++) { let p = 0, q = c * (k / w); for (let j = c; j < k; j += w, q++) d[j] = p = (p + (src[end + q] | (src[h + q] << 8))) & 65535; } }
    else { const d = new Uint32Array(out.buffer, o, k); for (let c = 0; c < w; c++) { let p = 0, q = c * (k / w); for (let j = c; j < k; j += w, q++) d[j] = p = (p + (src[end + q] | (src[end + k + q] << 8) | (src[end + 2 * k + q] << 16) | (src[end + 3 * k + q] << 24))) >>> 0; } }
    end += len;
  }
  // what no array covers (the header) comes last, in order
  let q = end; const cov = []; for (let i = 0; i < n; i++) cov.push([v.getUint32(8 + i * 16, true), v.getUint32(12 + i * 16, true)]); cov.sort((a, b) => a[0] - b[0]); let p = 0; for (const [o, l] of cov) { out.set(src.subarray(q, q + o - p), p); q += o - p; p = o + l; } out.set(src.subarray(q, q + total - p), p);
  return out.buffer;
}
export function pack(ab) {
  const src = new Uint8Array(ab), dv = new DataView(ab), hn = dv.getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(src.subarray(4, 4 + hn))), at = 4 + hn;
  const L = Object.values(meta.arrays).map(([t, w, o, c]) => { const b = +t.replace(/\D/g, '') / 8; return [at + o, c * w * b, b, w]; }).filter((a) => a[1] > 0 && a[0] % a[2] === 0);
  const out = new Uint8Array(8 + L.length * 16 + ab.byteLength), v = new DataView(out.buffer); v.setUint32(0, L.length, true); v.setUint32(4, ab.byteLength, true); let end = 8 + L.length * 16;
  L.forEach(([o, len, b, w], i) => {
    [o, len, b, w].forEach((x, j) => v.setUint32(8 + i * 16 + j * 4, x, true)); const k = len / b, g = (j) => b === 1 ? src[o + j] : b === 2 ? dv.getUint16(o + j * 2, true) : dv.getUint32(o + j * 4, true);
    for (let c = 0; c < w; c++) { let p = 0, q = c * (k / w); for (let j = c; j < k; j += w, q++) { const x = g(j), d = x - p; p = x; for (let y = 0; y < b; y++) out[end + y * k + q] = (d >> (8 * y)) & 255; } }
    end += len;
  });
  const cov = L.map((a) => [a[0], a[1]]).sort((a, b) => a[0] - b[0]); let p = 0; for (const [o, l] of cov) { out.set(src.subarray(p, o), end); end += o - p; p = o + l; } out.set(src.subarray(p), end);
  return out.buffer;
}
