import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const BASE = 0x60021020;
const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const block = readFileSync(resolve('om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin'));
const LINK = 0xA5125600;
const FONT = 74;
const entries = [];
for (let i = 0; i < (0x800 - 0x20) / 16; i++) {
  const address = block.readUInt32LE(16 * i);
  const size = block.readUInt32LE(16 * i + 4);
  const z1 = block.readUInt32LE(16 * i + 8);
  const z2 = block.readUInt32LE(16 * i + 12);
  if (!address || z1 || z2) break;
  entries.push([address, size]);
}
const origin = entries[0][0] - (0x800 - 0x20);
const rows = [];
let o = 0x61600e54 - BASE;
while (rows.length < 80) {
  const key = image.readUInt32LE(o);
  if (key === 0xffff0000) break;
  rows.push([key, image.readUInt16LE(o + 4)]);
  o += 8;
}
let enu = null;
for (const [, rec] of rows) {
  const address = entries[rec][0];
  const size = entries[rec][1];
  const data = block.subarray(address - origin, address - origin + size);
  const first = data.readUInt32LE(0);
  const end = data.readUInt32LE(4);
  const count = (end - first) / 4;
  const poff = first - LINK;
  if (poff < 0 || !Number.isInteger(count)) continue;
  const ptrs = [];
  for (let i = 0; i < count; i++) ptrs.push(data.readUInt32LE(poff + 4 * i));
  const name = data.subarray(end - LINK + FONT, end - LINK + FONT + 40);
  let j = 0;
  while (j + 1 < name.length && !(name[j] === 0 && name[j + 1] === 0)) j += 2;
  const tag = name.subarray(0, j).toString('utf16le');
  if (tag.includes('enu')) enu = { data, ptrs, count, tag };
}
const text = (sid) => {
  const o = enu.ptrs[sid] - LINK;
  let end = o;
  while (end + 1 < enu.data.length && !(enu.data[end] === 0 && enu.data[end + 1] === 0)) end += 2;
  return enu.data.subarray(o, end).toString('utf16le').replace(/\r/g, '\\r').replace(/\n/g, '\\n');
};
const ids = [0xc75, 0xc76, 0xc8a, 0xc8b, 0xf52, 0xf53, 0xead, 0xeae, 0xeaf, 0xb9b, 0xa02c, 0x1126, 0x1128, 0x126d, 0x117a, 0x6a1, 0x6a2, 0x6a3, 0x6a4, 0x659, 0x142, 0x143, 0x22d, 0x22e];
const lines = ['tag ' + enu.tag + ' count ' + enu.count];
for (const id of ids) lines.push('0x' + id.toString(16) + ' ' + JSON.stringify(text(id)));
const pat = Buffer.alloc(4);
pat.writeUInt32LE(0x61597970);
let from = 0;
const hits = [];
while (hits.length < 8) {
  const i = image.indexOf(pat, from);
  if (i < 0) break;
  from = i + 1;
  if (i % 4 === 0) hits.push('0x' + (BASE + i).toString(16));
}
lines.push('ptr 0x61597970 at ' + hits.join(' '));
writeFileSync(resolve('work/out/static-names.txt'), lines.join('\n') + '\n');
console.log(lines.join('\n'));
