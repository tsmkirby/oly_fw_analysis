// Static call scan. Does not start the emulator.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const image = Buffer.from(readFileSync(resolve('inputs/00_0100_50000020.decoded.bin')));
const csv = readFileSync(resolve('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv'), 'utf8');
const patched = Buffer.from(image);
let nPatch = 0;
for (const line of csv.trim().split(/\r?\n/).slice(1)) {
  const [off, , oldB, neu] = line.split(',');
  const o = parseInt(off, 16);
  const old = parseInt(oldB, 16);
  const next = parseInt(neu, 16);
  if (image[o] !== old) throw new Error('overlay mismatch at ' + off);
  patched[o] = next;
  nPatch += 1;
}

function s16(x) { return (x << 16) >> 16; }
function callsTo(buf, target) {
  const hits = [];
  for (let i = 0; i + 7 < buf.length; i++) {
    const op = buf[i];
    if (op !== 0xcd && op !== 0xdd) continue;
    const pc = (BASE + i) >>> 0;
    let disp, mask, value, len;
    if (op === 0xcd) {
      disp = s16(buf[i + 1] | (buf[i + 2] << 8));
      mask = buf[i + 3];
      value = buf[i + 4];
      len = 5;
    } else {
      disp = buf[i + 1] | (buf[i + 2] << 8) | (buf[i + 3] << 16) | (buf[i + 4] << 24);
      mask = buf[i + 5];
      value = buf[i + 6];
      len = 7;
    }
    const dest = (pc + (disp | 0)) >>> 0;
    if (dest === target) hits.push({ at: '0x' + pc.toString(16), ret: '0x' + ((pc + len) >>> 0).toString(16), mask: '0x' + mask.toString(16), alloc: value, op: op === 0xcd ? 'cd' : 'dd' });
  }
  return hits;
}

const goals = [0x609b3c79, 0x609b3b98, 0x609b3bb2, 0x60a8f088, 0x6041a1f9];
const lines = ['# Call scan', '', 'Patched bytes ' + nPatch, ''];
for (const g of goals) {
  const stock = callsTo(image, g);
  const over = callsTo(patched, g);
  lines.push('## ' + '0x' + g.toString(16));
  lines.push('stock ' + stock.length);
  for (const h of stock) lines.push('- stock ' + h.at + ' ret ' + h.ret + ' mask ' + h.mask + ' alloc ' + h.alloc + ' ' + h.op);
  const extra = over.filter((h) => !stock.some((s) => s.at === h.at));
  lines.push('overlay-only ' + extra.length);
  for (const h of extra) lines.push('- overlay ' + h.at + ' ret ' + h.ret + ' mask ' + h.mask + ' alloc ' + h.alloc + ' ' + h.op);
  lines.push('');
}
writeFileSync(resolve('work/out/call-scan.md'), lines.join('\n'));
process.stdout.write('scan wrote ' + lines.length + ' lines\n');
