import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync('work/out/obs/source.json', 'utf8'));
const lines = [];
lines.push('writes ' + j.writes.length + ' dropped ' + j.writeDropped + ' getters ' + j.getters.length);
const interesting = j.writes.filter((w) => /sel\+8|sel\+9|sel\+10|sel\+11|\+4|\+5|\+6|\+7/.test(w.slot));
lines.push('interesting ' + interesting.length);
for (const w of interesting) {
  lines.push([w.phase, w.slot, w.addr, 'pc', w.pc, 'val', w.value, 'sz', w.size, 'mdr', w.regs && w.regs.mdr, 'a0', w.regs && w.regs.a0, 'prev', w.prev1dd1 ? (w.prev1dd1.back + ' i' + w.prev1dd1.index + '=' + w.prev1dd1.d0After) : ''].join(' '));
}
lines.push('--- getters ---');
const seen = new Map();
for (const g of j.getters) {
  const k = g.phase + ' ' + g.back + ' i' + g.index + ' d0=' + g.d0After + ' js=' + g.retJs + ' own=' + g.owner + ' mir=' + g.mirror + ' live=' + g.live;
  seen.set(k, (seen.get(k) || 0) + 1);
}
for (const [k, n] of seen) lines.push(n + ' ' + k);
lines.push('--- edges sel and size ---');
for (const e of j.edges) {
  if (!/e[0-9]|seed$|prepare|install/.test(e.id)) continue;
  lines.push(e.when + ' ' + e.id + ' own=' + e.owner + ' sel=' + e.sel.join(',') + ' e0=' + e.recs.e0.slice(0, 8).join(',') + ' f0=' + e.recs.f0.slice(0, 8).join(',') + ' cons=' + e.consumer.join(','));
}
fs.writeFileSync('work/out/obs/source-summary.txt', lines.join('\n') + '\n');
process.stdout.write('interesting ' + interesting.length + ' lines ' + lines.length + '\n');
