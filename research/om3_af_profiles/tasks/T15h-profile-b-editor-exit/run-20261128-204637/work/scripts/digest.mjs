import { readFileSync, writeFileSync } from 'node:fs';

const lines = readFileSync('work/out/hooked/steps.jsonl', 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const trial = JSON.parse(readFileSync('work/out/hooked/trial.json', 'utf8'));
const persist = JSON.parse(readFileSync('work/out/hooked/persist.json', 'utf8'));
const EXT = 0xa031eeb0;
const CACHED = 0x6031eeb0;
const out = [];
function off(addr) {
  const a = addr >>> 0;
  if (a >= EXT && a < EXT + 71) return 'M+' + (a - EXT).toString(16);
  if (a >= CACHED && a < CACHED + 71) return 'C+' + (a - CACHED).toString(16);
  return '0x' + a.toString(16);
}
function stack(w) {
  return (w.stack || []).filter((s) => s.includes('afon_hooks_v13.mjs')).slice(0, 4).join(' || ');
}
for (const r of lines) {
  const v = r.view;
  out.push('--- ' + r.op + ' screen ' + v.screen + ' flag ' + v.flag + ' left ' + v.landLeft + ' eq ' + v.fullEqualsFixture);
  out.push('  land ' + JSON.stringify(v.land));
  out.push('  target ' + JSON.stringify(v.target));
  out.push('  half ' + JSON.stringify(v.halfTarget));
  out.push('  zone ' + JSON.stringify(v.zoneCells && { k99a1: v.zoneCells.k99a1, k84d1: v.zoneCells.k84d1, k1dd1: v.zoneCells.k1dd1 && v.zoneCells.k1dd1.slice(0, 2), k88b2: v.zoneCells.k88b2, k5962_0: v.zoneCells.k5962 && v.zoneCells.k5962[0] }));
  out.push('  cells ' + JSON.stringify(v.cells));
  out.push('  recordEq ' + v.recordEqualsEncodeB + ' decoded ' + JSON.stringify(v.decoded));
  out.push('  persist ' + JSON.stringify(v.persist));
  out.push('  events ' + JSON.stringify(r.persist));
  out.push('  js ' + (r.jsWrites || []).length + ' cpu ' + (r.cpuWrites || []).length);
  for (const w of r.jsWrites || []) out.push('   js ' + off(w.addr) + ' len ' + w.len + ' ' + JSON.stringify(w.bytes) + ' ' + stack(w));
  for (const w of r.cpuWrites || []) out.push('   cpu ' + w.id + ' ' + off(w.addr) + ' sz ' + w.size + ' val ' + w.value + ' @0x' + (w.disasm >>> 0).toString(16));
}
out.push('TRIAL ' + JSON.stringify(trial, null, 2));
out.push('PERSIST ' + JSON.stringify(persist.map((e) => ({ op: e.op, step: e.step, why: e.why, decoded: e.decoded })), null, 2));
writeFileSync('work/out/hooked/digest.txt', out.join('\n') + '\n');
process.stdout.write('digest lines ' + out.length + '\n');
