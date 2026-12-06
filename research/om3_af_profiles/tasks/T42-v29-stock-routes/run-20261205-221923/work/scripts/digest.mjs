import { readFileSync, writeFileSync } from 'node:fs';
const boot = process.argv[2];
const s = JSON.parse(readFileSync('work/out/stock/' + boot + '/summary.json', 'utf8'));
const rows = [];
for (const st of s.steps) {
  if (!st.produced || !st.inEditor) continue;
  const a = st.produced.after;
  rows.push({
    step: st.step,
    zone: st.inEditor.zone,
    kind: st.inEditor.kind,
    pos: st.inEditor.pos,
    dim: st.inEditor.dim,
    pri: st.inEditor.pri,
    sizeKey: st.inEditor.sizeKey,
    plus9: st.inEditor.plus9,
    s1same: JSON.stringify(st.s1.before.consumer) === JSON.stringify(st.s1.up.consumer),
    s1hits: st.s1.hits.by,
    out: a && a.consumer,
    saved0: st.afterOk.saved && st.afterOk.saved[0],
    work: st.afterOk.work1338,
    okPos: st.afterOk.pos,
  });
}
const r7 = s.steps.find((x) => x.step === 'r7');
const phases = (r7.phases || []).map((p) => ({
  name: p.name,
  before: { pos: p.before.pos, saved: p.before.saved, work: p.before.work1338, screen: p.before.screen },
  after: { pos: p.after.pos, saved: p.after.saved, work: p.after.work1338, screen: p.after.screen, zone: p.after.zone, kind: p.after.kind, stepPair: p.after.stepPair },
  setters: (p.hits.setters || []).filter((x) => ['0x88b2', '0x5962', '0x8b54'].includes(x.key)),
  by: p.hits.by,
}));
const edges = s.steps.filter((x) => String(x.step || '').startsWith('edge-') && x.dirs).map((x) => {
  const dirs = {};
  for (const [k, v] of Object.entries(x.dirs)) dirs[k] = { start: v.start, stop: v.stop, stopped: v.stopped, n: v.steps && v.steps.length };
  return { zone: x.zone, reached: x.selected && x.selected.reached, step: x.step, dirs };
});
const sp = s.steps.find((x) => x.step === 'step-pairs');
const cyc = s.steps.find((x) => x.step === 'cycle-after-avail');
const out = { rows, phases, edges, trials: sp && sp.trials, cycle: cyc && cyc.trace, avail: s.steps.find((x) => x.step === 'avail-set') };
writeFileSync('work/out/digest-' + boot + '.json', JSON.stringify(out, null, 2) + '\n');
console.log('rows', rows.length);
for (const r of rows) console.log(r.step, 'z', r.zone, 'k', r.kind, 'p', r.pos && r.pos.index, 'dim', r.dim, 'priIn', r.pri, '->', JSON.stringify(r.out), 's1same', r.s1same, 'saved', r.saved0, 'work', r.work);
console.log('R7 zone', JSON.stringify(r7.zone && r7.zone.got));
for (const p of phases) console.log(p.name, 'before', JSON.stringify(p.before.pos), 'after', JSON.stringify(p.after.pos), 'saved', p.after.saved && p.after.saved[0], 'work', p.after.work, 'scr', p.after.screen, 'set', JSON.stringify(p.setters));
console.log('TRIALS', JSON.stringify(sp && sp.trials));
console.log('EDGES');
for (const e of edges) console.log(e.zone, e.step, JSON.stringify(e.dirs));
