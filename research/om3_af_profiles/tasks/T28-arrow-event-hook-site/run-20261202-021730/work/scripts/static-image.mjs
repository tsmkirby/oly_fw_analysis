// Read the decoded E147 image. No emulator. Prints the event-map messages and the first bytes of the key-path functions.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const IMAGE_BASE = 0x60021020;
const img = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const u16 = (off) => img[off] | (img[off + 1] << 8);
const u32 = (off) => (img[off] | (img[off + 1] << 8) | (img[off + 2] << 16) | (img[off + 3] << 24)) >>> 0;
const fileOf = (rt) => rt - IMAGE_BASE;

const lines = [];
const map = fileOf(0x6150088c);
lines.push('event map runtime 0x6150088c file 0x' + map.toString(16));
const names = {
  8: 'up press', 9: 'up repeat', 10: 'up release',
  11: 'down press', 12: 'down repeat', 13: 'down release',
  14: 'left press', 15: 'left repeat', 16: 'left release',
  17: 'right press', 18: 'right repeat', 19: 'right release',
};
for (let index = 8; index <= 19; index++) {
  const msg = u16(map + 8 * index + 4);
  lines.push('index ' + index + ' ' + (names[index] || '') + ' message 0x' + msg.toString(16).padStart(4, '0'));
}

const sites = [
  ['forward', 0x601785a4],
  ['ring', 0x601789b8],
  ['translate', 0x60178ac3],
  ['post', 0x60178b0c],
  ['sendEvent', 0x611998ec],
  ['GESetEvent', 0x610f48ef],
  ['dispatch', 0x610fd05c],
  ['button', 0x610831e6],
  ['right_direct_af', 0x6119bf12],
];
for (const [name, rt] of sites) {
  const off = fileOf(rt);
  const b = [...img.subarray(off, off + 16)].map((x) => x.toString(16).padStart(2, '0')).join('');
  lines.push(name + ' 0x' + rt.toString(16) + ' file 0x' + off.toString(16) + ' ' + b);
}

const table = fileOf(0x60240510);
lines.push('table runtime 0x60240510 file 0x' + table.toString(16) + ' 0x32 words');
for (let i = 0; i < 0x32; i++) {
  const v = u32(table + i * 4);
  if (v) lines.push('slot ' + i.toString(16) + ' 0x' + v.toString(16) + ' passedIndex ' + (i + 1).toString(16));
}

const tail = 0x61aa4800;
for (const [, rt] of sites) {
  const disp = (tail - rt) | 0;
  lines.push('rel32 0x61aa4800 - 0x' + rt.toString(16) + ' = ' + disp + ' (0x' + (disp >>> 0).toString(16) + ')');
}

mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/static-image.txt'), lines.join('\n') + '\n');
process.stdout.write(lines.join('\n') + '\n');
