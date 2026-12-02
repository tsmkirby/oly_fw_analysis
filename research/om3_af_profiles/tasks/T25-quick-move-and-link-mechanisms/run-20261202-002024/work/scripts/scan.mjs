// Static byte scan of the stock image. No emulator. Does not modify the image.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const out = [];
function line(s) { out.push(s); }

function findAll(pat) {
  const hits = [];
  let from = 0;
  while (from < image.length) {
    const i = image.indexOf(pat, from);
    if (i < 0) break;
    hits.push(i);
    from = i + 1;
  }
  return hits;
}

function hex(n) { return '0x' + n.toString(16); }

const keys = [
  ['0x88b2', Buffer.from([0xb2, 0x88, 0x00, 0x00])],
  ['0x5962', Buffer.from([0x62, 0x59, 0x00, 0x00])],
  ['0x99a1', Buffer.from([0xa1, 0x99, 0x00, 0x00])],
  ['0x5871', Buffer.from([0x71, 0x58, 0x00, 0x00])],
  ['0x84d1', Buffer.from([0xd1, 0x84, 0x00, 0x00])],
  ['0x1dd1', Buffer.from([0xd1, 0x1d, 0x00, 0x00])],
  ['0x1db1', Buffer.from([0xb1, 0x1d, 0x00, 0x00])],
  ['0x1dc1', Buffer.from([0xc1, 0x1d, 0x00, 0x00])],
  ['owner 0xa031ed04', Buffer.from([0x04, 0xed, 0x31, 0xa0])],
  ['consumer 0xa33ca384', Buffer.from([0x84, 0xa3, 0x3c, 0xa3])],
  ['shadow 0x62953c10', Buffer.from([0x10, 0x3c, 0x95, 0x62])],
  ['global 0x60379d64', Buffer.from([0x64, 0x9d, 0x37, 0x60])],
  ['sizebank 0x62954108', Buffer.from([0x08, 0x41, 0x95, 0x62])],
  ['live88b2 0x629526c0', Buffer.from([0xc0, 0x26, 0x95, 0x62])],
  ['live5962 0x62920bf0', Buffer.from([0xf0, 0x0b, 0x92, 0x62])],
  ['posmax 1052', Buffer.from([0x1c, 0x04, 0x00, 0x00])],
  ['centre 526', Buffer.from([0x0e, 0x02, 0x00, 0x00])],
];

line('# Immediate scan');
line('');
line('Image `inputs/00_0100_50000020.decoded.bin`, base ' + hex(BASE) + ', ' + image.length + ' bytes.');
line('');
line('A hit is the file offset of the little-endian immediate. `at` is the runtime address of that immediate. `pre` is the two bytes before it.');
line('');

for (const [name, pat] of keys) {
  const hits = findAll(pat);
  const shown = hits.slice(0, 40);
  line('## ' + name + '  hits ' + hits.length);
  for (const off of shown) {
    const pre = off >= 2 ? image.subarray(off - 2, off).toString('hex') : '';
    line('- at ' + hex(BASE + off) + ' pre ' + pre);
  }
  if (hits.length > shown.length) line('- … ' + (hits.length - shown.length) + ' more');
  line('');
}

// Known editor window: list every fc cc imm32 in 0x60418000..0x6041c000
const winLo = 0x60418000 - BASE;
const winHi = 0x6041c000 - BASE;
line('## mov-imm32 (fc cc) inside 0x60418000..0x6041c000');
let n = 0;
for (let i = winLo; i < winHi - 6; i++) {
  if (image[i] === 0xfc && image[i + 1] === 0xcc) {
    const imm = image.readUInt32LE(i + 2);
    line('- ' + hex(BASE + i) + ' imm ' + hex(imm));
    n += 1;
  }
}
line('');
line('count ' + n);
line('');

mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/scan.md'), out.join('\n'));
process.stdout.write('scan hits written ' + out.length + ' lines\n');
