import fs from 'node:fs';

const rom = fs.readFileSync('inputs/00_0100_50000020.decoded.bin');
const IMAGE_BASE = 0x60021020;
const GETTER = 0x60063380;
const hex = (n) => '0x' + (n >>> 0).toString(16);

function read(addr, n) {
  const maps = [];
  const o1 = addr - IMAGE_BASE;
  if (o1 >= 0 && o1 < rom.length) maps.push(['rt', o1]);
  const o2 = addr - 0x50000000;
  if (o2 >= 0 && o2 < rom.length) maps.push(['flash', o2]);
  if (!maps.length) return null;
  const [src, o] = maps[0];
  return { src, o, bytes: Buffer.from(rom.subarray(o, Math.min(rom.length, o + n))) };
}

function u8(addr) { const r = read(addr, 1); return r ? r.bytes[0] : null; }
function i16(addr) { const r = read(addr, 2); return r && r.bytes.length >= 2 ? r.bytes.readInt16LE(0) : null; }
function i32(addr) { const r = read(addr, 4); return r && r.bytes.length >= 4 ? r.bytes.readInt32LE(0) : null; }

function describe(addr, depth = 0, seen = new Set()) {
  const pad = '  '.repeat(depth);
  if (seen.has(addr >>> 0) || depth > 6) { console.log(pad + hex(addr) + ' cycle/limit'); return; }
  seen.add(addr >>> 0);
  const r = read(addr, 16);
  if (!r) { console.log(pad + hex(addr) + ' unmapped'); return; }
  const b = r.bytes;
  const op = b[0];
  console.log(pad + hex(addr) + ' ' + r.src + ' ' + b.toString('hex'));
  if (op === 0xdd && b.length >= 7) {
    const disp = b.readInt32LE(1);
    const target = (addr + disp) >>> 0;
    console.log(pad + '  CALL d32 -> ' + hex(target) + (target === GETTER ? ' GETTER' : ''));
    describe(target, depth + 1, seen);
  } else if (op === 0xcd && b.length >= 5) {
    const disp = b.readInt16LE(1);
    const target = (addr + disp) >>> 0;
    console.log(pad + '  CALL d16 -> ' + hex(target) + (target === GETTER ? ' GETTER' : ''));
    describe(target, depth + 1, seen);
  } else if (op === 0xcc && b.length >= 3) {
    const disp = b.readInt16LE(1);
    const target = (addr + disp) >>> 0;
    console.log(pad + '  JMP d16 -> ' + hex(target));
    describe(target, depth + 1, seen);
  } else if (op === 0xdc && b.length >= 5) {
    const disp = b.readInt32LE(1);
    const target = (addr + disp) >>> 0;
    console.log(pad + '  JMP d32 -> ' + hex(target));
    describe(target, depth + 1, seen);
  } else if (op === 0xca) {
    const disp = (b[1] << 24) >> 24;
    const target = (addr + disp) >>> 0;
    console.log(pad + '  JMP d8 -> ' + hex(target));
    describe(target, depth + 1, seen);
  } else if (op === 0xfc && b[1] === 0xff) {
    const disp = b.readInt32LE(2);
    const target = (addr + disp) >>> 0;
    console.log(pad + '  calls d32 -> ' + hex(target) + (target === GETTER ? ' GETTER' : ''));
    describe(target, depth + 1, seen);
  } else if (op === 0xf0 && b[1] >= 0xf0 && b[1] <= 0xf3) {
    console.log(pad + '  calls (A' + (b[1] & 3) + ')');
  } else if (op === 0xde || op === 0xdf) {
    console.log(pad + '  RET ' + hex(op));
  } else if ((addr >>> 0) === GETTER) {
    console.log(pad + '  IS GETTER');
  }
}

const addrs = [
  0x60063380, 0x60a8f715, 0x60a8f71c - 7,
  0x50002909, 0x50002a15, 0x50002900,
  0x60024018, 0x60023fe6, 0x6007f883, 0x6004cd97, 0x6003193e,
  0x60419315, 0x6129278a, 0x60068a54, 0x60419696, 0x6041a1f9,
];
for (const a of addrs) {
  console.log('==== ' + hex(a));
  describe(a);
}

console.log('==== bytes before RET_ZONE');
const ra = 0x60a8f71c;
const r = read(ra - 8, 16);
console.log('ra-8', r && r.bytes.toString('hex'), r && r.src);
