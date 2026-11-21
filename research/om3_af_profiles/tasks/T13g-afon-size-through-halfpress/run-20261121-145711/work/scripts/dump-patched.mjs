// Static dump of the patched candidate image at the traced PCs. Not an emulator run.
import fs from 'node:fs';

const BASE = 0x60021020;
const image = fs.readFileSync('inputs/00_0100_50000020.decoded.bin');
const csv = fs.readFileSync('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv', 'utf8');
let patched = 0;
for (const line of csv.split(/\r?\n/).slice(1)) {
  if (!line) continue;
  const [off, , oldB, neu] = line.split(',');
  const o = parseInt(off, 16);
  const old = parseInt(oldB, 16);
  const n = parseInt(neu, 16);
  if (image[o] !== old) throw new Error('stock mismatch at ' + off + ' have ' + image[o].toString(16));
  image[o] = n;
  patched += 1;
}
const lines = ['patched ' + patched];
function len(op, p) {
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
const u32 = (o) => image[o] | (image[o + 1] << 8) | (image[o + 2] << 16) | (image[o + 3] << 24);
const s16 = (x) => (x << 16) >> 16;
function note(pc, n, bytes) {
  const op = bytes[0];
  const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
  let extra = '';
  if (op === 0xdc) {
    const rel = u32(pc - BASE + 1) | 0;
    extra = ' jmp 0x' + ((pc + rel) >>> 0).toString(16);
  } else if (op === 0xdd || op === 0xcd) {
    const rel = op === 0xdd ? (u32(pc - BASE + 1) | 0) : s16(image[pc - BASE + 1] | (image[pc - BASE + 2] << 8));
    extra = ' call 0x' + ((pc + rel) >>> 0).toString(16);
  } else if (op === 0xfc || op === 0xfd) {
    const imm = u32(pc - BASE + 2) >>> 0;
    extra = ' imm 0x' + imm.toString(16);
  } else if (op === 0xcc) {
    const rel = s16(image[pc - BASE + 1] | (image[pc - BASE + 2] << 8));
    extra = ' jmp 0x' + ((pc + rel) >>> 0).toString(16);
  } else if (op >= 0xc8 && op <= 0xca) {
    const rel = (bytes[1] << 24) >> 24;
    extra = ' bra 0x' + ((pc + rel) >>> 0).toString(16);
  }
  return '0x' + pc.toString(16) + ' ' + hex.padEnd(16, ' ') + extra;
}
function dump(start, count) {
  lines.push('--- 0x' + start.toString(16) + ' ---');
  let pc = start;
  for (let i = 0; i < count; i++) {
    const off = pc - BASE;
    const op = image[off];
    const n = len(op, image[off + 1] || 0);
    lines.push(note(pc, n, image.subarray(off, off + n)));
    pc += n;
  }
}
dump(0x609b3bb2, 8);
dump(0x60903e55, 16);
dump(0x60902a22, 12);
dump(0x60a8f64a, 40);
dump(0x60a8f540, 24);
dump(0x609dc300, 30);
dump(0x60a8f200, 16);
fs.writeFileSync('work/out/obs/patched-dump.txt', lines.join('\n') + '\n');
process.stdout.write('ok ' + lines.length + '\n');
