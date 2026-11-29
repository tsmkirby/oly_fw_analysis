// Linear MN103 window around a known site. Starts no emulator session.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const D = ['d0', 'd1', 'd2', 'd3'];
const A = ['a0', 'a1', 'a2', 'a3'];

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
function u16(off) { return image[off] | (image[off + 1] << 8); }
function s16(off) { return (u16(off) << 16) >> 16; }
function u32(off) { return (image[off] | (image[off + 1] << 8) | (image[off + 2] << 16) | (image[off + 3] << 24)) >>> 0; }

function text(off) {
  const op = image[off];
  const o2 = image[off + 1];
  const addr = BASE + off;
  if (op >= 0x2c && op <= 0x2f) return 'mov ' + s16(off + 1) + ',' + D[op & 3];
  if (op >= 0x24 && op <= 0x27) return 'mov ' + u16(off + 1) + ',' + A[op & 3];
  if (op === 0xfc && (o2 & 0xfc) === 0xcc) return 'mov 0x' + u32(off + 2).toString(16) + ',' + D[o2 & 3];
  if (op === 0xfc && (o2 & 0xfc) === 0xdc) return 'mov 0x' + u32(off + 2).toString(16) + ',' + A[o2 & 3];
  if (op === 0xdd) {
    const target = (addr + u32(off + 1)) >>> 0;
    return 'call 0x' + target.toString(16) + ' mask 0x' + image[off + 5].toString(16) + ' size 0x' + image[off + 6].toString(16);
  }
  if (op === 0xcd) {
    const target = (addr + s16(off + 1)) >>> 0;
    return 'call 0x' + target.toString(16);
  }
  if (op === 0xf0 && (o2 === 0xfc || o2 === 0xfd)) return o2 === 0xfc ? 'rets' : 'retf';
  if (op === 0xde || op === 0xdf) return 'ret';
  if (op <= 0x0c && (op & 3) === 0) return 'clr ' + D[op >> 2];
  if (op >= 0x80 && op <= 0x8f && ((op >> 2) & 3) === (op & 3)) return 'mov ' + ((image[off + 1] << 24) >> 24) + ',' + D[op & 3];
  if (op >= 0x90 && op <= 0x9f && ((op >> 2) & 3) === (op & 3)) return 'mov ' + ((image[off + 1] << 24) >> 24) + ',' + A[op & 3];
  if (op >= 0x80 && op <= 0x8f) return 'mov ' + D[(op >> 2) & 3] + ',' + D[op & 3];
  if (op >= 0x90 && op <= 0x9f) return 'mov ' + A[(op >> 2) & 3] + ',' + A[op & 3];
  return 'op ' + op.toString(16);
}

function windowAt(startAddr, n) {
  const lines = [];
  let off = startAddr - BASE;
  for (let i = 0; i < n; i++) {
    const len = length(off);
    const bytes = [...image.subarray(off, off + len)].map((b) => b.toString(16).padStart(2, '0')).join('');
    lines.push('0x' + (BASE + off).toString(16) + '\t' + bytes + '\t' + text(off));
    off += len;
  }
  return lines;
}

function callsTo(target) {
  const hits = [];
  const tOff = target - BASE;
  for (let p = 0; p + 7 < image.length; p++) {
    if (image[p] === 0xdd) {
      const rel = u32(p + 1);
      if (((p + rel) >>> 0) === tOff) hits.push(BASE + p);
    } else if (image[p] === 0xcd && p + 5 < image.length) {
      const rel = s16(p + 1);
      if (((p + rel) >>> 0) === tOff) hits.push(BASE + p);
    }
  }
  return hits;
}

const fnCalls = callsTo(0x6041a1f9);
const getterCalls = callsTo(0x60063380);
const near = getterCalls.filter((a) => a >= 0x6041a000 && a < 0x6041b000);
const lines = [];
lines.push('calls to 0x6041a1f9: ' + fnCalls.length);
lines.push(fnCalls.map((a) => '0x' + a.toString(16)).join(' '));
const setterCalls = callsTo(0x60063431);
lines.push('calls to setter 0x60063431: ' + setterCalls.length);
const pose = setterCalls.filter((a) => a >= 0x60419000 && a < 0x6041a000);
lines.push('setter calls in 0x60419000..0x6041a000: ' + pose.map((a) => '0x' + a.toString(16)).join(' '));
lines.push('getter calls in 0x6041a000..0x6041b000: ' + near.map((a) => '0x' + a.toString(16)).join(' '));
lines.push('bytes 0x6041a1f0 ' + [...image.subarray(0x6041a1f0 - BASE, 0x6041a220 - BASE)].map((b) => b.toString(16).padStart(2, '0')).join(' '));
lines.push('from 0x6041a1f9');
lines.push(...windowAt(0x6041a1f9, 16));
lines.push('');
lines.push('window 0x6041a160');
lines.push(...windowAt(0x6041a160, 28));
lines.push('');
lines.push('window 0x6041f960');
lines.push(...windowAt(0x6041f960, 24));
lines.push('');
lines.push('window 0x60421210');
lines.push(...windowAt(0x60421210, 20));

mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/decode-windows.txt'), lines.join('\n') + '\n');
process.stdout.write(lines.join('\n') + '\n');
process.stdout.write('getter call count ' + getterCalls.length + '\n');
