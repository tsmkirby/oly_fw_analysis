import fs from 'node:fs';

const t = JSON.parse(fs.readFileSync('work/out/obs/trace.json', 'utf8'));
const lines = [];
const log = (s) => lines.push(s);
log('entryCapHit ' + t.entryCapHit + ' entries ' + t.entries.length + ' writes ' + t.writes.length + ' reads ' + t.reads.length + ' readOther ' + t.readOther);
log('errors ' + JSON.stringify(t.errors));
log('sites ' + JSON.stringify(t.sites));
log('conv ' + t.conv.length);
const interesting = new Set(['seed-a-e7', 'seed-a-e8', 'seed-a-e9', 'seed-a-e10']);
for (const e of t.edges) {
  if (!interesting.has(e.id)) continue;
  log(['EDGE', e.when, e.id, 'owner', e.owner, 'mode', e.mode, 'consumer', e.consumer.join(','), 'half', e.half.join(','), 'live', e.live.join(','), 'mirror', e.mirror.join(','), 't', e.t].join(' '));
}
log('--- writes ---');
for (const w of t.writes) {
  log(JSON.stringify({
    phase: w.phase, off: w.off, size: w.size, addr: w.addr, pc: w.pc, value: w.value, t: w.t,
    mdr: w.regs && w.regs.mdr, d0: w.regs && w.regs.d0, a0: w.regs && w.regs.a0, a1: w.regs && w.regs.a1, a2: w.regs && w.regs.a2,
    pcReg: w.regs && w.regs.pc, stack: w.stack, consumer: w.consumer, half: w.half,
  }));
}
log('--- reads ---');
for (const r of t.reads) {
  log(JSON.stringify({
    phase: r.firstPhase, last: r.lastPhase, off: r.off, size: r.size, pc: r.pc, count: r.count, value: r.value,
    mdr: r.regs && r.regs.mdr, a0: r.regs && r.regs.a0, a2: r.regs && r.regs.a2, stack: r.stack,
  }));
}
const byPhase = {};
for (const e of t.entries) {
  const k = e.phase + ':' + e.kind + ':' + e.key;
  byPhase[k] = (byPhase[k] || 0) + 1;
}
log('--- entry counts ---');
log(JSON.stringify(byPhase));
const e9 = t.entries.filter((e) => e.phase === 'seed-a-e9');
log('e9 entries ' + e9.length);
const kinds = {};
for (const e of e9) kinds[e.kind + ':' + e.key] = (kinds[e.kind + ':' + e.key] || 0) + 1;
log(JSON.stringify(kinds));
log('--- e9 1dd1 entries (first 40 and last 20) ---');
const g = e9.filter((e) => e.kind === 'getter' && e.key === 0x1dd1);
log('e9 getter 1dd1 ' + g.length);
const show = (e) => JSON.stringify({
  t: e.t, index: e.index, back: e.back, retHook: e.retHook, d0After: e.d0After, pcAfter: e.pcAfter,
  owner: e.owner, mode: e.mode, inConv: e.inConv, mirror: e.mirror, live: e.live,
});
for (const e of g.slice(0, 40)) log(show(e));
log('...');
for (const e of g.slice(-20)) log(show(e));
log('--- size entries e8-e10 ---');
for (const e of t.entries) {
  if (e.kind !== 'size') continue;
  if (e.phase !== 'seed-a-e8' && e.phase !== 'seed-a-e9' && e.phase !== 'seed-a-e10') continue;
  log(show(e) + ' phase=' + e.phase + ' key=' + e.key);
}
const ref = t.refresh || {};
log('--- refresh calls ' + ref.calls + ' kept ' + ref.kept);
log('hist ' + JSON.stringify(ref.hist));
const rows = ref.rows || [];
const r9 = rows.filter((r) => r.span === 'e9' && r.key === 0x1dd1);
log('refresh e9 1dd1 ' + r9.length);
const uniq = new Map();
for (const r of r9) {
  const k = r.back + ':' + r.index + ':' + r.ret + ':' + r.substituted;
  const u = uniq.get(k) || { n: 0, row: r };
  u.n += 1;
  uniq.set(k, u);
}
for (const u of uniq.values()) log(u.n + ' ' + JSON.stringify(u.row));
log('--- refresh e9 substituted ---');
const sub = rows.filter((r) => r.span === 'e9' && r.substituted);
const su = new Map();
for (const r of sub) {
  const k = r.back + ':' + r.key + ':' + r.index + ':' + r.ret;
  su.set(k, (su.get(k) || 0) + 1);
}
for (const [k, n] of su) log(n + ' ' + k);
log('--- refresh e8 1dd1 unique ---');
const r8 = rows.filter((r) => r.span === 'e8' && r.key === 0x1dd1);
const u8 = new Map();
for (const r of r8) {
  const k = r.back + ':' + r.index + ':' + r.ret + ':' + r.substituted + ':' + r.bucket;
  u8.set(k, (u8.get(k) || 0) + 1);
}
for (const [k, n] of u8) log(n + ' ' + k);
fs.writeFileSync('work/out/obs/extract.txt', lines.join('\n') + '\n');
process.stdout.write('lines ' + lines.length + '\n');
