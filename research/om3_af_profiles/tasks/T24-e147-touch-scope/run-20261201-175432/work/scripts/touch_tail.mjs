import fs from 'node:fs';
import { callAt, imageBase } from '../../om-emu/emu/src/fw/facts.mjs';
import { insnLength } from '../../om-emu/emu/src/core/cpu.mjs';
import { PORTS } from '../../om-emu/emu/src/fw/ports.mjs';
const img = fs.readFileSync('inputs/00_0100_50000020.decoded.bin');
const { base } = imageBase(img);
const ORIGIN = 0x50000000;
const u32 = (o) => (img[o] | img[o + 1] << 8 | img[o + 2] << 16 | img[o + 3] << 24) >>> 0;
const h8 = (v) => '0x' + (v >>> 0).toString(16).padStart(8, '0');
const kcb = 0x600437c0;
const table = u32(kcb - base + 124), end = u32(kcb - base + 128);
const lines = [];
const log = (s) => { lines.push(s); console.log(s); };
log(`table ${h8(table)} end ${h8(end)} row 28`);
for (let p = table; p + 28 <= end; p += 28) {
  const id = u32(p - base), entry = u32(p - base + 12);
  const dis = (entry - base + ORIGIN) >>> 0;
  if (id === 84 || dis === 0x501f2021) log(`id ${id} entry ${h8(dis)} prio ${u32(p - base + 4)}`);
  if (id === 0) break;
}
function calls(start, nmax) {
  const out = [];
  let p = start - ORIGIN;
  for (let n = 0; n < nmax && p + 1 < img.length; n++) {
    if (img[p] === 0xdf || img[p] === 0xde) break;
    const c = callAt(img, p);
    if (c) { out.push(h8(ORIGIN + c.to)); p += c.len; } else p += insnLength(img[p], img[p + 1]);
  }
  return out;
}
for (const a of [0x50054f53, 0x50055645, 0x50054f9c, 0x501f43a6, 0x5005bd03, 0x50052e65]) {
  log(`${h8(a)} calls ${calls(a, 12).join(' ')}`);
}
const inv = [];
for (const [k, v] of Object.entries(PORTS.E147)) if (v === 0x50054f53 || v === 0x50055645 || v === 0x5005bd03 || v === 0x50052e65) inv.push(`${k}->${h8(v)}`);
log('inverse ' + inv.join(' '));
// bytes just before the wait, the flag setter
const p = 0x501f3560 - ORIGIN;
log('before wait ' + [...img.subarray(p, p + 0x9b)].map((b) => b.toString(16).padStart(2, '0')).join(''));
fs.writeFileSync('work/out/touch-tail.txt', lines.join('\n') + '\n');
