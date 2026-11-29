// Callers of candidate entries of the function that calls the setter at 0x604193c0.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
function u32(p) { return (image[p] | (image[p + 1] << 8) | (image[p + 2] << 16) | (image[p + 3] << 24)) >>> 0; }
function s16(p) { const v = image[p] | (image[p + 1] << 8); return (v << 16) >> 16; }

function length(off) {
  const op = image[off];
  const p = image[off + 1] || 0;
  if (op <= 0x0f) return (op & 3) ? 3 : 1;
  if (op <= 0x1f) return 1;
  if (op <= 0x23 || (op >= 0x28 && op <= 0x2b)) return 2;
  if (op <= 0x3b) return 3;
  if (op <= 0x3f) return 1;
  if (op <= 0x4f) return (op & 3) >= 2 ? 2 : 1;
  if (op <= 0x57) return 1;
  if (op <= 0x5f) return 2;
  if (op <= 0x7f) return 1;
  if (op <= 0xbf) return ((op >> 2) & 3) === (op & 3) ? 2 : 1;
  if (op <= 0xca) return 2;
  switch (op) {
    case 0xcb: return 1; case 0xcc: return 3; case 0xcd: return 5; case 0xce: case 0xcf: return 2;
    case 0xdc: return 5; case 0xdd: return 7; case 0xde: case 0xdf: return 3; case 0xf7: return 1;
    case 0xf8: case 0xf9: return 3; case 0xfa: case 0xfb: return 4; case 0xfc: case 0xfd: return 6;
    case 0xfe: return (p & 0x80) ? 5 : 7; case 0xff: return 1;
  }
  if (op <= 0xef) return 1;
  return 2;
}
const aligned = new Set();
{
  let off = 0x60419240 - BASE;
  while (BASE + off <= 0x604193c0) {
    aligned.add(BASE + off);
    off += length(off);
  }
}
const set = aligned;
function reachesSetter(target) {
  let off = target - BASE;
  while (BASE + off < 0x604193c0) {
    const op = image[off];
    if (op === 0xde || op === 0xdf) return false;
    off += length(off);
  }
  return BASE + off === 0x604193c0;
}
const hits = [];
const byTarget = new Map();
for (let p = 0; p + 7 < image.length; p++) {
  let t = null;
  let op = null;
  if (image[p] === 0xdd) { t = (BASE + p + u32(p + 1)) >>> 0; op = 'dd'; }
  else if (image[p] === 0xcd && p + 5 < image.length) { t = (BASE + p + s16(p + 1)) >>> 0; op = 'cd'; }
  if (t === null || !set.has(t) || !reachesSetter(t)) continue;
  hits.push(op + ' 0x' + (BASE + p).toString(16) + ' -> 0x' + t.toString(16));
  byTarget.set(t, (byTarget.get(t) || 0) + 1);
}
const lines = ['callers that reach the setter call at 0x604193c0 without a ret: ' + hits.length];
for (const [t, n] of [...byTarget.entries()].sort((a, b) => a[0] - b[0])) lines.push('target 0x' + t.toString(16) + ' count ' + n);
lines.push(...hits);
writeFileSync(resolve('work/out/pose-callers.txt'), lines.join('\n') + '\n');
console.log(lines.slice(0, 20).join('\n'));
console.log('total', hits.length);
