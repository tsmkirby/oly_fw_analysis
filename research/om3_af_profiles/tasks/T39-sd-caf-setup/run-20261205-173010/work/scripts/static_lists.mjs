import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const img = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const j = JSON.parse(readFileSync(resolve('work/out/static-cells.json'), 'utf8'));
const text = new Map(j.stringHits.map((h) => [h.sid, h.text]));
const u16 = (a) => img.readUInt16LE(a - BASE);
const u32 = (a) => img.readUInt32LE(a - BASE);
const lines = [];
const P = (s) => { lines.push(s); console.log(s); };

function dumpOpts(start, n) {
  P('list 0x' + start.toString(16));
  for (let i = 0; i < n; i++) {
    const a = start + i * 12;
    const value = u32(a);
    const kind = u16(a + 4);
    const sid = u16(a + 6);
    const extra = u32(a + 8);
    const label = text.get(sid) || null;
    P('  ' + i + ' val ' + value + ' kind ' + kind + ' sid 0x' + sid.toString(16) + ' ' + JSON.stringify(label) + ' extra 0x' + extra.toString(16));
  }
}
dumpOpts(0x615978e0, 12);
dumpOpts(0x61597970, 8);
dumpOpts(0x6154a3f0, 12);
dumpOpts(0x61595870, 10);

function findPtr(target) {
  const pat = Buffer.alloc(4);
  pat.writeUInt32LE(target);
  let from = 0;
  const hits = [];
  while (hits.length < 12) {
    const i = img.indexOf(pat, from);
    if (i < 0) break;
    from = i + 1;
    if (i % 4) continue;
    hits.push(BASE + i);
  }
  return hits;
}
for (const p of [0x6154a41c, 0x6154a3f0, 0x615978e0, 0x61597904, 0x61595898]) {
  P('ptr 0x' + p.toString(16) + ' at ' + findPtr(p).map((a) => '0x' + a.toString(16)).join(' '));
}

// Menu item records (12 bytes) whose id is 25, 289, 1712.
const ids = new Set([25, 289, 290, 1712, 536]);
P('--- item records ---');
for (let o = 0; o + 12 < img.length; o += 4) {
  const id = u32(BASE + o);
  if (!ids.has(id)) continue;
  const kind = u16(BASE + o + 4);
  const label = u16(BASE + o + 6);
  const viewer = u32(BASE + o + 8);
  if (kind > 32) continue;
  if (viewer !== 0 && (viewer < 0x60000000 || viewer > 0x62000000)) continue;
  const region = BASE + o >= 0x61500000 && BASE + o < 0x61620000;
  if (!region && kind === 0) continue;
  P('item 0x' + (BASE + o).toString(16) + ' id ' + id + ' kind ' + kind + ' label 0x' + label.toString(16) + ' ' + JSON.stringify(text.get(label) || null) + ' viewer 0x' + viewer.toString(16));
}

writeFileSync(resolve('work/out/static-lists.txt'), lines.join('\n') + '\n');
