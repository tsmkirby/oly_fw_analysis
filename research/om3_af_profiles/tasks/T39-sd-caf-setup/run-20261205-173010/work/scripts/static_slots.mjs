import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const img = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const j = JSON.parse(readFileSync(resolve('work/out/static-cells.json'), 'utf8'));
const u16 = (a) => img.readUInt16LE(a - BASE);
const u32 = (a) => img.readUInt32LE(a - BASE);
const lines = [];
const P = (s) => { lines.push(s); console.log(s); };

P('stringHits ' + j.stringHits.length);
const human = j.stringHits.filter((h) => /human|motor|air|train|bird|dog|cat|animal|face|eye|^Off$|Subject/i.test(h.text) && h.text.length < 48);
for (const h of human) P('str 0x' + h.sid.toString(16) + ' ' + JSON.stringify(h.text));

function slots(id) {
  const d = j.descriptors.find((x) => x.id === id);
  const ptr = parseInt(d.valuesPtr, 16);
  const n = d.bytes / d.stride;
  P('id ' + id + ' n ' + n + ' stride ' + d.stride + ' ptr ' + d.valuesPtr);
  for (let i = 0; i < n; i++) {
    const a = ptr + i * d.stride;
    const words = [];
    for (let k = 0; k < 8; k++) words.push('0x' + u32(a + 4 * k).toString(16));
    P('  slot ' + i + ' ' + words.join(' '));
  }
  const second = parseInt(d.second, 16);
  const secs = [];
  for (let k = 0; k < 32; k++) secs.push(u32(second + 4 * k));
  P('  second ' + secs.join(','));
}
slots(25);
slots(289);

// Consecutive 12-byte option runs whose labels are the AF mode strings.
const AF = new Set([0x142, 0x143, 0x22d, 0x22e, 0x6a1, 0x6a2, 0x6a3, 0x6a4, 0x3, 0x12c, 0x659, 0x1126]);
const text = new Map(j.stringHits.map((h) => [h.sid, h.text]));
P('--- af option runs ---');
for (let o = 0; o + 48 < img.length; o += 4) {
  const sid = u16(BASE + o + 6);
  if (!AF.has(sid)) continue;
  const recs = [];
  let ok = true;
  for (let i = 0; i < 6; i++) {
    const a = BASE + o + i * 12;
    const value = u32(a);
    const kind = u16(a + 4);
    const s = u16(a + 6);
    const extra = u32(a + 8);
    if (value > 32 || kind > 16) { ok = false; break; }
    if (!AF.has(s) && s !== 0) { ok = false; break; }
    recs.push({ value, kind, s, extra });
    if (i >= 2 && recs.filter((r) => AF.has(r.s)).length >= 3) break;
  }
  if (!ok || recs.length < 3) continue;
  P('run 0x' + (BASE + o).toString(16) + ' ' + recs.map((r) => r.value + ':' + (text.get(r.s) || ('0x' + r.s.toString(16))) + '/k' + r.kind).join(' | '));
  o += (recs.length - 1) * 12;
}

// Subject-detection string ids as option labels, looser.
const SUB = new Set(j.stringHits.filter((h) => /Subject Detection|Human|Motors|Airplane|Train|Bird|Dog|Cat/.test(h.text) && h.text.length < 40).map((h) => h.sid));
P('sub sids ' + [...SUB].map((s) => '0x' + s.toString(16) + '=' + JSON.stringify(text.get(s))).join(' '));
P('--- subject option neighbourhoods ---');
for (const sid of SUB) {
  const pat = Buffer.from([sid & 0xff, (sid >> 8) & 0xff]);
  let from = 0;
  let n = 0;
  while (n < 8) {
    const i = img.indexOf(pat, from);
    if (i < 0) break;
    from = i + 1;
    if (i < 6 || (i % 2)) continue;
    const a = BASE + i - 6;
    if (a & 3) continue;
    const value = u32(a);
    const kind = u16(a + 4);
    if (value > 32 || kind > 16) continue;
    const around = [];
    for (let k = -2; k <= 4; k++) {
      const b = a + k * 12;
      if (b < BASE || b + 12 > BASE + img.length) continue;
      const v = u32(b);
      const kd = u16(b + 4);
      const s = u16(b + 6);
      if (v > 64 || kd > 20) continue;
      around.push(v + ':' + (text.get(s) || ('0x' + s.toString(16))) + '/k' + kd);
    }
    if (around.length >= 2) {
      P('near 0x' + a.toString(16) + ' ' + around.join(' | '));
      n += 1;
    }
  }
}
writeFileSync(resolve('work/out/static-slots.txt'), lines.join('\n') + '\n');
