import { createHash } from 'node:crypto';
import { inflateSync } from 'node:zlib';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

function readPng(path) {
  const buf = readFileSync(path);
  let o = 8;
  let w = 0, h = 0, ctype = 0;
  const idats = [];
  while (o < buf.length) {
    const len = buf.readUInt32BE(o);
    const type = buf.toString('ascii', o + 4, o + 8);
    const data = buf.subarray(o + 8, o + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ctype = data[9]; }
    if (type === 'IDAT') idats.push(data);
    if (type === 'IEND') break;
    o += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idats));
  const bpp = ctype === 2 ? 3 : ctype === 6 ? 4 : 0;
  if (!bpp) throw new Error('ctype ' + ctype);
  const stride = w * bpp;
  const px = Buffer.alloc(w * h * 3);
  let prev = Buffer.alloc(stride);
  let s = 0;
  for (let y = 0; y < h; y++) {
    const filter = raw[s++];
    const row = Buffer.from(raw.subarray(s, s + stride));
    s += stride;
    const recon = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const x = row[i];
      const a = i >= bpp ? recon[i - bpp] : 0;
      const b = prev[i];
      const c = i >= bpp ? prev[i - bpp] : 0;
      let v = x;
      if (filter === 1) v = (x + a) & 255;
      else if (filter === 2) v = (x + b) & 255;
      else if (filter === 3) v = (x + Math.floor((a + b) / 2)) & 255;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        const pr = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
        v = (x + pr) & 255;
      } else if (filter !== 0) throw new Error('filter ' + filter);
      recon[i] = v;
    }
    for (let x = 0; x < w; x++) {
      const di = (y * w + x) * 3;
      const si = x * bpp;
      px[di] = recon[si]; px[di + 1] = recon[si + 1]; px[di + 2] = recon[si + 2];
    }
    prev = recon;
  }
  return { w, h, px };
}

function crc32of(buf) {
  let c = ~0;
  for (const b of buf) {
    c ^= b;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c;
}

const names = ['direct-c021-0-back-0', 'direct-c021-0-is-2', 'direct-c021-0-is-1', 'direct-1e71-is-6', 'direct-1e71-is-1', 'direct-c021-1-is-1'];
const imgs = {};
for (const n of names) imgs[n] = readPng(resolve('work/out', n + '.png'));
const base = imgs['direct-c021-0-back-0'];
for (const n of names) {
  if (n === 'direct-c021-0-back-0') continue;
  const b = imgs[n];
  let diff = 0;
  for (let i = 0; i < base.px.length; i++) if (base.px[i] !== b.px[i]) diff++;
  console.log(n, 'diffbytes', diff, 'of', base.px.length);
}
const zlib = await import('node:zlib');
function saveCrop(img, file, box) {
  const [x0, y0, x1, y1] = box;
  const scale = 4;
  const w = x1 - x0, h = y1 - y0, outW = w * scale, outH = h * scale;
  const raw = Buffer.alloc((outW * 3 + 1) * outH);
  for (let y = 0; y < outH; y++) {
    raw[y * (outW * 3 + 1)] = 0;
    const sy = y0 + Math.floor(y / scale);
    for (let x = 0; x < outW; x++) {
      const sx = x0 + Math.floor(x / scale);
      const si = (sy * img.w + sx) * 3;
      const di = y * (outW * 3 + 1) + 1 + x * 3;
      raw[di] = img.px[si]; raw[di + 1] = img.px[si + 1]; raw[di + 2] = img.px[si + 2];
    }
  }
  function chunk(type, data) {
    const t = Buffer.from(type);
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32of(Buffer.concat([t, data])) >>> 0);
    return Buffer.concat([len, t, data, crc]);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(outW, 0); ihdr.writeUInt32BE(outH, 4); ihdr[8] = 8; ihdr[9] = 2;
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
  ]);
  writeFileSync(resolve('work/out', file), png);
}
const pairs = [
  ['follow-fresh', 'follow-set-idx2'],
  ['follow-set-idx2', 'follow-set-idx0-and-2'],
  ['follow-set-idx2', 'both-after-caf'],
  ['follow-set-idx0-and-2', 'both-after-caf'],
  ['direct-1e71-is-6', 'both-after-human'],
  ['menu-after-caf', 'both-after-caf'],
  ['both-after-caf', 'both-after-human'],
  ['follow-fresh', 'menu-fresh'],
];
for (const [a, b] of pairs) {
  const A = readPng(resolve('work/out', a + '.png'));
  const B = readPng(resolve('work/out', b + '.png'));
  let diff = 0;
  const n = Math.min(A.px.length, B.px.length);
  for (let i = 0; i < n; i++) if (A.px[i] !== B.px[i]) diff++;
  console.log(a, 'vs', b, diff);
}
const box = [760, 20, 890, 130];
saveCrop(imgs['direct-c021-0-back-0'], 'crop-saf.png', box);
saveCrop(imgs['direct-c021-0-is-2'], 'crop-caf.png', box);
saveCrop(imgs['direct-1e71-is-6'], 'crop-human.png', [700, 20, 890, 220]);
saveCrop(imgs['direct-1e71-is-1'], 'crop-moto.png', [700, 20, 890, 220]);
console.log('crops written', base.w, base.h);
