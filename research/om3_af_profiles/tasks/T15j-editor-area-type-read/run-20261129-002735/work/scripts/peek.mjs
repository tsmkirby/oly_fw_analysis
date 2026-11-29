// Summarise a traffic.jsonl. Starts no emulator session.
import { readFileSync } from 'node:fs';

const rows = readFileSync(process.argv[2], 'utf8').trim().split(/\n/).filter(Boolean).map((line) => JSON.parse(line));
rows.sort((a, b) => a.n - b.n);
const fw = rows.filter((r) => r.caller === 'firmware');
const harness = rows.filter((r) => r.caller !== 'firmware');
function tally(list, fn) {
  const m = new Map();
  for (const row of list) {
    const k = fn(row);
    m.set(k, (m.get(k) || 0) + 1);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}
const hex = (n) => '0x' + (n >>> 0).toString(16);
process.stdout.write('rows ' + rows.length + ' firmware ' + fw.length + ' harness ' + harness.length + '\n');
process.stdout.write('via ' + JSON.stringify(Object.fromEntries(tally(rows, (r) => r.kind + '/' + r.via))) + '\n');
process.stdout.write('ret ' + JSON.stringify(Object.fromEntries(tally(rows, (r) => r.retNote || 'none'))) + '\n');
process.stdout.write('null-value ' + rows.filter((r) => r.value === null).length + '\n');
process.stdout.write('ops ' + [...new Set(rows.map((r) => r.op))].join(',') + '\n');
process.stdout.write('top\n');
for (const [k, n] of tally(fw, (r) => r.kind + ' ' + hex(r.key) + '[' + r.index + '] ' + r.via + ' v=' + r.value).slice(0, 30)) {
  process.stdout.write(String(n).padStart(5) + ' ' + k + '\n');
}
const focus = new Set([0x99a1, 0x84d1, 0x1dd1, 0x90d1, 0x5962, 0x88b2, 0x9a41, 0x1df1]);
process.stdout.write('focus-firmware\n');
for (const r of fw) {
  if (!focus.has(r.key)) continue;
  process.stdout.write(r.n + ' ' + r.op + ' ' + r.kind + ' ' + hex(r.key) + '[' + r.index + '] v=' + r.value + ' via=' + r.via + ' back=' + hex(r.back) + ' mode=' + r.mode + '\n');
}
const zoneSet = fw.find((r) => r.kind === 'setter' && r.key === 0x99a1 && r.index === 0 && (r.value & 0xff) === 1);
process.stdout.write('first-zone1-setter ' + (zoneSet ? zoneSet.n + ' ' + rSafe(zoneSet) : 'none') + '\n');
if (zoneSet) {
  const prior = fw.filter((r) => r.n < zoneSet.n && r.kind === 'getter' && focus.has(r.key));
  process.stdout.write('focus-getters-before ' + prior.length + '\n');
  for (const r of prior) process.stdout.write(r.n + ' ' + r.kind + ' ' + hex(r.key) + '[' + r.index + '] v=' + r.value + ' via=' + r.via + ' back=' + hex(r.back) + '\n');
}
function rSafe(r) { return r.kind + ' ' + hex(r.key) + '[' + r.index + '] v=' + r.value + ' via=' + r.via + ' back=' + hex(r.back); }
