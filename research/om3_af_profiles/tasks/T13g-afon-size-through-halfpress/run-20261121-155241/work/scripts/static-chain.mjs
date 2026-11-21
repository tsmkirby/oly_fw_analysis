// Static disassembly of the patched candidate image at the traced PCs. Not an emulator run.
import fs from 'node:fs';

const BASE = 0x60021020;
const image = fs.readFileSync('inputs/00_0100_50000020.decoded.bin');
const csv = fs.readFileSync('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv', 'utf8');
let patched = 0;
for (const line of csv.split(/\r?\n/).slice(1)) {
  if (!line) continue;
  const [off, , oldB, neu] = line.split(',');
  const o = parseInt(off, 16);
  if (image[o] !== parseInt(oldB, 16)) throw new Error('stock mismatch ' + off);
  image[o] = parseInt(neu, 16);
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
const u32 = (o) => (image[o] | (image[o + 1] << 8) | (image[o + 2] << 16) | (image[o + 3] << 24)) >>> 0;
const s8 = (x) => (x << 24) >> 24;
const s16 = (x) => (x << 16) >> 16;
const hx = (v) => '0x' + (v >>> 0).toString(16);
const REGD = ['D0', 'D1', 'D2', 'D3'];
const REGA = ['A0', 'A1', 'A2', 'A3'];
function mnemonic(pc) {
  const off = pc - BASE;
  const op = image[off];
  const p = image[off + 1];
  const n = len(op, p);
  const b = image.subarray(off, off + n);
  const hex = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
  const src = (op >> 2) & 3;
  const dst = op & 3;
  let m = '';
  if (op === 0xdc) m = 'jmp ' + hx(pc + u32(off + 1));
  else if (op === 0xdd || op === 0xcd) {
    const rel = op === 0xdd ? (u32(off + 1) | 0) : s16(image[off + 1] | (image[off + 2] << 8));
    m = 'call ' + hx((pc + rel) >>> 0);
  } else if (op === 0xde || op === 0xdf) m = 'ret';
  else if (op >= 0xc0 && op <= 0xc7) m = 'bcc ' + hx((pc + s8(p)) >>> 0);
  else if (op === 0xc8) m = 'beq ' + hx((pc + s8(p)) >>> 0);
  else if (op === 0xc9) m = 'bne ' + hx((pc + s8(p)) >>> 0);
  else if (op === 0xca) m = 'bra ' + hx((pc + s8(p)) >>> 0);
  else if (op >= 0x20 && op <= 0x23) m = 'add ' + s8(p) + ',' + REGA[dst];
  else if (op === 0xfc || op === 0xfd) {
    const imm = u32(off + 2);
    const pp = p;
    if (pp >= 0xa8 && pp <= 0xab) m = 'movbu (' + hx(imm) + '),' + REGD[pp & 3];
    else if (pp >= 0xa4 && pp <= 0xa7) m = 'mov (' + hx(imm) + '),' + REGD[pp & 3];
    else if (pp >= 0xa0 && pp <= 0xa3) m = 'mov (' + hx(imm) + '),' + REGA[pp & 3];
    else if ((pp & 0xfc) === 0xdc) m = 'mov ' + hx(imm) + ',' + REGA[pp & 3];
    else if ((pp & 0xfc) === 0xcc) m = 'mov ' + hx(imm) + ',' + REGD[pp & 3];
    else if ((pp & 0xfc) === 0xc8) m = 'cmp ' + hx(imm) + ',' + REGD[pp & 3];
    else m = 'fc.' + pp.toString(16) + ' ' + hx(imm);
  } else if (op === 0xf0 && (p & 0xf0) === 0x60) m = 'movhu (' + REGA[p & 3] + '),' + REGD[(p >> 2) & 3];
  else if (op === 0xf0 && (p & 0xf0) === 0x70) m = 'movhu ' + REGD[(p >> 2) & 3] + ',(' + REGA[p & 3] + ')';
  else if (op === 0xf0 && (p & 0xf0) === 0x40) m = 'movbu (' + REGA[p & 3] + '),' + REGD[(p >> 2) & 3];
  else if (op === 0xf0 && (p & 0xf0) === 0x50) m = 'movbu ' + REGD[(p >> 2) & 3] + ',(' + REGA[p & 3] + ')';
  else if (op === 0xf1 && (p & 0xf0) === 0xe0) m = 'mov ' + REGD[(p >> 2) & 3] + ',' + REGA[p & 3];
  else if (op === 0xf1 && (p & 0xf0) === 0xd0) m = 'mov ' + REGA[(p >> 2) & 3] + ',' + REGD[p & 3];
  else if (op >= 0x90 && op <= 0x9f) {
    const s = (op >> 2) & 3, d = op & 3;
    m = s === d ? 'mov ' + p + ',' + REGA[d] : 'mov ' + REGA[s] + ',' + REGA[d];
  } else if (op >= 0x80 && op <= 0x8f) {
    const s = (op >> 2) & 3, d = op & 3;
    m = s === d ? 'mov ' + s8(p) + ',' + REGD[d] : 'mov ' + REGD[s] + ',' + REGD[d];
  } else if (op >= 0xa0 && op < 0xb0) {
    const s = (op >> 2) & 3, d = op & 3;
    m = s === d ? 'cmp ' + s8(p) + ',' + REGD[d] : 'cmp ' + REGD[s] + ',' + REGD[d];
  } else if (op === 0x92) m = 'mov A0,A2';
  else m = '';
  return hx(pc) + '  ' + hex.padEnd(16, ' ') + m;
}
function dump(start, count) {
  lines.push('--- ' + hx(start) + ' ---');
  let pc = start;
  for (let i = 0; i < count; i++) {
    lines.push(mnemonic(pc));
    pc += len(image[pc - BASE], image[pc - BASE + 1] || 0);
  }
}
function callBefore(ret) {
  for (const back of [5, 7, 3]) {
    const pc = (ret - back) >>> 0;
    const op = image[pc - BASE];
    if ((back === 5 && (op === 0xcd || op === 0xdc)) || (back === 7 && op === 0xdd) || (back === 3 && (op === 0xde || op === 0xdf))) {
      lines.push('before ' + hx(ret) + ' : ' + mnemonic(pc));
    }
  }
}
dump(0x60a8f6bb, 80);
dump(0x60a8f480, 70);
const needle = Buffer.from([0x80, 0xee, 0x31, 0xa0]);
let p = 0;
while ((p = image.indexOf(needle, p)) !== -1) {
  lines.push('imm ee80 at ' + hx(p + BASE) + ' insn ' + mnemonic((p + BASE - 2) >>> 0));
  p += 1;
}
dump(0x60a8f64a, 36);
dump(0x60a8f4c1, 12);
dump(0x60a8f540, 40);
dump(0x609029f1, 20);
dump(0x609dc2e0, 50);
dump(0x60063380, 24);
for (const a of [0x60902a36, 0x60a8f226, 0x603cee25, 0x612f5dd9, 0x609dc1c7, 0x6006339f, 0x60a8f4c8, 0x60a8f789]) callBefore(a);
fs.writeFileSync('work/out/obs/static-chain.txt', lines.join('\n') + '\n');
process.stdout.write('lines ' + lines.length + '\n');
