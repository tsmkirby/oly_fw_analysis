// Static dump of the producer sites. Not an emulator start.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { insnLength } from '../../om-emu/emu/src/core/cpu.mjs';

const BASE = 0x60021020;
const img = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const out = [];
const say = (s) => out.push(s);
const hex = (n) => '0x' + (n >>> 0).toString(16).padStart(8, '0');
function u32(off) {
  return (img[off] | (img[off + 1] << 8) | (img[off + 2] << 16) | (img[off + 3] << 24)) >>> 0;
}
function bytesAt(rt, n) {
  const off = (rt - BASE) >>> 0;
  return Array.from(img.subarray(off, off + n)).map((x) => x.toString(16).padStart(2, '0')).join('');
}
function walk(start, count) {
  let pc = start >>> 0;
  for (let i = 0; i < count; i++) {
    const off = (pc - BASE) >>> 0;
    const len = insnLength(img[off]);
    say(hex(pc) + '  ' + bytesAt(pc, len));
    pc = (pc + len) >>> 0;
  }
}

const funcs = readdirSync(resolve('ref/analysis/decompiled-main/functions'))
  .filter((f) => /^[0-9a-f]+\.c$/.test(f))
  .map((f) => parseInt(f.slice(0, -2), 16))
  .sort((a, b) => a - b);
function owner(addr) {
  let lo = 0, hi = funcs.length - 1, ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (funcs[mid] <= addr) { ans = funcs[mid]; lo = mid + 1; }
    else hi = mid - 1;
  }
  const next = funcs[funcs.indexOf(ans) + 1];
  return { start: ans, next };
}

const pcs = [0x610b45d1, 0x610b4657, 0x610ba00b, 0x610b9ee7, 0x610b9f03, 0x610ba1b2, 0x610ba1f4, 0x610b4dd5, 0x61091ef4, 0x6109fedb, 0x610850ca, 0x610ba1ad];
say('## owners');
for (const pc of pcs) {
  const o = owner(pc);
  say(hex(pc) + ' in FUN_' + o.start.toString(16) + ' next FUN_' + (o.next ? o.next.toString(16) : '?'));
}

say('');
say('## walks');
for (const pc of [0x610b45c0, 0x610b4648, 0x610b9ff8, 0x610b9ed8, 0x610ba1a8, 0x610b4dc8, 0x61091ee8, 0x6109fec4, 0x610850c0]) {
  say('-- from ' + hex(pc));
  walk(pc, 8);
}

say('');
say('## key/index pairs (dword key, dword index) for right 0x1000016 / release 0x1000017');
const keys = [0x1000016, 0x1000017, 0x100000a, 0x100000b, 0x100000e, 0x100000f, 0x1000012, 0x1000013];
for (let off = 0; off + 8 <= img.length; off += 4) {
  const k = u32(off);
  if (!keys.includes(k)) continue;
  const idx = u32(off + 4);
  if (idx > 0x200) continue;
  say(hex(BASE + off) + ' key ' + hex(k) + ' index ' + hex(idx) + ' next ' + hex(u32(off + 8)) + ' ' + hex(u32(off + 12)));
}

say('');
say('## calls walked inside poster 0x6108166e .. 0x61081f60');
{
  let pc = 0x6108166e;
  while (pc < 0x61081f60) {
    const off = (pc - BASE) >>> 0;
    const op = img[off];
    const len = insnLength(op);
    if (op === 0xdd || op === 0xdc) {
      const dest = (pc + u32(off + 1)) >>> 0;
      say(hex(pc) + ' ' + (op === 0xdd ? 'call' : 'jmp') + ' ' + hex(dest) + ' ' + bytesAt(pc, len));
    }
    pc = (pc + len) >>> 0;
  }
}

writeFileSync(resolve('work/out/sites.txt'), out.join('\n') + '\n');
say('wrote ' + out.length);
console.log('lines ' + out.length);
