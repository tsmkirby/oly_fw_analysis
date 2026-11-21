import fs from 'node:fs';
const b = JSON.parse(fs.readFileSync('work/out/v2/trace.json', 'utf8'));
const lines = [];
const say = (s) => lines.push(s);
say('writes ' + b.writes.length + ' dropped ' + b.writeDropped + ' reads ' + b.reads.length + ' readDrop ' + b.readDropped + ' readOther ' + b.readOther);
say('getterRows ' + b.getterRows.length + ' dropped ' + b.getterRowDropped + ' outside ' + b.getterOutside + ' hist ' + b.getterHist.length);
say('sizeHook ' + b.sizeHook.length + ' conv ' + b.conv.length + ' errors ' + JSON.stringify(b.errors));
for (const e of b.edges) {
  say('EDGE ' + e.id + ' ' + e.when + ' insns=' + e.insns + ' t=' + e.t
    + ' cons=' + e.named.consumer.bytes.join(',')
    + ' live@' + e.named.live1dd1.addr + '=' + e.named.live1dd1.bytes.join(',')
    + ' half@' + e.named.half.addr + '=' + e.named.half.bytes.join(',')
    + ' mirror@' + e.named.mirror1dd1.addr + '=' + e.named.mirror1dd1.bytes.join(',')
    + ' owner@' + e.named.owner.addr + '=' + e.named.owner.bytes.join(',')
    + ' f0@' + e.named['profile-f0'].addr + '=' + e.named['profile-f0'].bytes.slice(0, 10).join(',')
    + ' stg@' + e.named.staging.addr + '=' + e.named.staging.bytes.slice(0, 10).join(',')
    + ' sel@' + e.named.selector.addr + '=' + e.named.selector.bytes.join(','));
}
say('--- conv ---');
for (const c of b.conv) {
  say(c.kind + ' ' + c.phase.op + ' ' + c.phase.when + ' insns=' + c.insns + ' t=' + c.t
    + ' d0=' + c.d0 + ' d2=' + c.d2 + ' d3=' + c.d3 + ' b4=' + c.b4 + ' b5=' + c.b5 + ' b6=' + c.b6
    + ' sp=' + c.sp + ' stack=' + (c.stackBytes ? c.stackBytes.join(',') : ''));
}
const w1 = b.writes.find((w) => w.pc === '0x60903e70' && w.phase && w.phase.op === 'seed-a-e9');
say('insn check store ' + (w1 && w1.insns) + ' insns32 ' + (w1 && w1.insns32));
say('--- e9 consumer writes ---');
for (const w of b.writes) {
  if (!w.phase || w.phase.op !== 'seed-a-e9') continue;
  if (w.id !== 'a' && w.id !== 'p') continue;
  say(w.phase.when + ' pc=' + w.pc + ' addr=' + w.addr + ' off=' + w.off + ' sz=' + w.size + ' val=' + w.value
    + ' insns=' + w.insns + ' a0=' + (w.regs && w.regs.a0) + ' a2=' + (w.regs && w.regs.a2)
    + ' mdr=' + (w.regs && w.regs.mdr) + ' stack=' + (w.stack ? w.stack.join(',') : ''));
}
say('--- size-byte writes by id during e8-e10 ---');
for (const w of b.writes) {
  if (!w.phase || !['seed-a-e8', 'seed-a-e9', 'seed-a-e10'].includes(w.phase.op)) continue;
  say(w.phase.op + ' ' + w.phase.when + ' id=' + w.id + ' pc=' + w.pc + ' addr=' + w.addr + ' sz=' + w.size + ' val=' + w.value
    + ' insns=' + w.insns + ' a0=' + (w.regs && w.regs.a0) + ' a1=' + (w.regs && w.regs.a1));
}
say('--- reads ---');
for (const r of b.reads) {
  say(r.phase.op + ' ' + r.phase.when + ' id=' + r.id + ' pc=' + r.pc + ' addr=' + r.addr + ' off=' + r.off
    + ' sz=' + r.size + ' val=' + r.value + ' insns=' + r.insns
    + ' a0=' + (r.regs && r.regs.a0) + ' a1=' + (r.regs && r.regs.a1) + ' a2=' + (r.regs && r.regs.a2)
    + ' mdr=' + (r.regs && r.regs.mdr)
    + ' stack=' + (r.stack ? r.stack.slice(0, 8).join(',') : ''));
}
say('--- size hook ---');
for (const s of b.sizeHook) say(s.phase.op + ' ' + s.phase.when + ' key=' + s.key.toString(16) + ' i=' + s.index + ' back=' + s.back + ' insns=' + s.insns);
say('--- getter returns e8-e10 non-harness interesting ---');
const rets = b.getterRows.filter((r) => r.ev === 'return' && !r.harness);
const tally = new Map();
for (const r of rets) {
  const k = [r.phase.op, r.phase.when, 'k' + (r.key == null ? '?' : r.key.toString(16)), 'i' + r.index, 'b' + (r.back >>> 0).toString(16), 'r' + r.ret, r.via].join(' ');
  tally.set(k, (tally.get(k) || 0) + 1);
}
for (const [k, n] of tally) say(n + ' ' + k);
say('--- sample row insns vs entry ---');
const sample = rets.filter((r) => r.phase.op === 'seed-a-e9').slice(0, 12);
for (const r of sample) {
  say('e9 ' + r.via + ' k=' + r.key + ' i=' + r.index + ' back=' + (r.back >>> 0).toString(16) + ' ret=' + r.ret
    + ' insns=' + r.insns + ' entryInsns=' + r.entryInsns + ' when=' + r.phase.when
    + ' entryWhen=' + (r.entryPhase && r.entryPhase.when) + ' entryOp=' + (r.entryPhase && r.entryPhase.op));
}
say('--- hist e9 1dd1 and 99a1 returns ---');
for (const h of b.getterHist) {
  if (h.op !== 'seed-a-e9' || h.ev !== 'return') continue;
  if (h.harness) continue;
  if (h.key !== 0x1dd1 && h.key !== 0x99a1 && h.key !== 0x84d1 && h.key !== 0x1e01) continue;
  say(h.when + ' k=' + h.key.toString(16) + ' i=' + h.index + ' back=' + h.back + ' ret=' + h.ret + ' via=' + h.via + ' n=' + h.count);
}
fs.writeFileSync('work/out/v2/digest.txt', lines.join('\n') + '\n');
process.stdout.write('digest lines ' + lines.length + '\n');
