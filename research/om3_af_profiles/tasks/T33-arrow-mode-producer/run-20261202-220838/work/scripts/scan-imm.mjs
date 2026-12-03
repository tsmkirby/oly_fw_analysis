// Static scan of the E147 main image. Not an emulator start.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const img = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
mkdirSync(resolve('work/out'), { recursive: true });
const out = [];
const say = (s) => out.push(s);
const hex = (n) => '0x' + (n >>> 0).toString(16).padStart(8, '0');

function u32(off) {
  return (img[off] | (img[off + 1] << 8) | (img[off + 2] << 16) | (img[off + 3] << 24)) >>> 0;
}
function findImm(addr) {
  const b0 = addr & 0xff, b1 = (addr >>> 8) & 0xff, b2 = (addr >>> 16) & 0xff, b3 = (addr >>> 24) & 0xff;
  const hits = [];
  for (let i = 0; i + 3 < img.length; i++) {
    if (img[i] === b0 && img[i + 1] === b1 && img[i + 2] === b2 && img[i + 3] === b3) hits.push(i);
  }
  return hits;
}
function insnGuess(off) {
  // 6-byte fc/fd form keeps a 32-bit immediate at byte 2.
  if (off < 2) return null;
  const op = img[off - 2], p = img[off - 1];
  if (op !== 0xfc && op !== 0xfd && op !== 0xfa) return { op, p, kind: 'data-or-other' };
  let kind = 'imm';
  if (op === 0xfc) {
    if (p >= 0x80 && p < 0x90) kind = (p & 3) < 2 ? 'st32' : (p & 3) === 2 ? 'st8' : 'st16';
    else if (p >= 0xa0 && p < 0xb0) kind = p < 0xa8 ? 'ld32' : p < 0xac ? 'ld8' : 'ld16';
    else if ((p & 0xfc) === 0xcc) kind = 'mov-d';
    else if ((p & 0xfc) === 0xdc) kind = 'mov-a';
    else kind = 'fc-other';
  }
  const rt = (BASE + (off - 2)) >>> 0;
  const bytes = Array.from(img.subarray(off - 2, off + 4)).map((x) => x.toString(16).padStart(2, '0')).join('');
  return { rt, op, p, kind, bytes };
}

const targets = [
  ['obj', 0x62465930],
  ['w0', 0x6246593c],
  ['w1', 0x62465954],
  ['ctx', 0x624516b0],
  ['slot', 0x62451720],
  ['vtable', 0x61311300],
  ['vtable2', 0x613117a0],
];
say('image ' + img.length + ' base ' + hex(BASE));
say('');
for (const [name, addr] of targets) {
  const hits = findImm(addr);
  say('## ' + name + ' ' + hex(addr) + ' hits ' + hits.length);
  for (const off of hits.slice(0, 40)) {
    const g = insnGuess(off);
    say('  file ' + hex(off) + ' ' + JSON.stringify(g));
  }
  if (hits.length > 40) say('  ... ' + (hits.length - 40) + ' more');
  say('');
}

say('## vtable 0x61311300 dwords');
const vt = 0x61311300 - BASE;
for (let i = 0; i < 48; i++) {
  const v = u32(vt + i * 4);
  say('  +' + hex(i * 4) + ' ' + hex(v));
}

function callsTo(target) {
  const hits = [];
  for (let i = 0; i + 6 < img.length; i++) {
    if (img[i] !== 0xdd && img[i] !== 0xdc && img[i] !== 0xcd) continue;
    const rel = u32(i + 1);
    const pc = (BASE + i) >>> 0;
    const dest = (pc + rel) >>> 0;
    if (dest === target) hits.push({ pc, op: img[i] });
  }
  return hits;
}
say('');
say('## direct calls / jumps');
for (const addr of [0x610b9e01, 0x610b9ea1, 0x610b9ea6, 0x610b9eab, 0x610b9eb0, 0x610b9eb7, 0x610c7fa9, 0x610c7919]) {
  const hits = callsTo(addr);
  say(hex(addr) + ' n=' + hits.length);
  for (const h of hits.slice(0, 30)) say('  from ' + hex(h.pc) + ' op ' + h.op.toString(16));
  if (hits.length > 30) say('  ... ' + (hits.length - 30) + ' more');
}

// Confirm the call site bytes T28 listed.
const site = 0x61081e41 - BASE;
say('');
say('## site 0x61081e41 bytes ' + Array.from(img.subarray(site, site + 7)).map((x) => x.toString(16).padStart(2, '0')).join(''));
const ctor = 0x610b9e01 - BASE;
say('## ctor 0x610b9e01 first 32 ' + Array.from(img.subarray(ctor, ctor + 32)).map((x) => x.toString(16).padStart(2, '0')).join(''));

writeFileSync(resolve('work/out/scan-imm.txt'), out.join('\n') + '\n');
console.log('wrote work/out/scan-imm.txt lines ' + out.length);
