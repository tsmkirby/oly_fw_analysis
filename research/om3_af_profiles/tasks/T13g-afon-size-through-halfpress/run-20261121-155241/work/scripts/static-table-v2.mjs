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
const u32 = (pc) => {
  const o = pc - BASE;
  return (image[o] | (image[o + 1] << 8) | (image[o + 2] << 16) | (image[o + 3] << 24)) >>> 0;
};
const lines = ['patched ' + patched];
for (let i = 0; i < 4; i++) {
  const pc = 0x60a7da08 + i * 4;
  lines.push('index ' + i + ' at 0x' + pc.toString(16) + ' = 0x' + u32(pc).toString(16));
}
const arm = 0x609b3eef;
lines.push('arm bytes ' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => image[arm - BASE + n].toString(16).padStart(2, '0')).join(' '));
fs.writeFileSync('work/out/v2/jumptable.txt', lines.join('\n') + '\n');
process.stdout.write(lines.join('\n') + '\n');
