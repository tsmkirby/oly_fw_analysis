import { readFileSync } from 'node:fs';
const nohook = readFileSync('work/out/nohook/samples.jsonl', 'utf8').trim().split(/\n/).map((l) => JSON.parse(l));
const cand = readFileSync('work/out/cand/samples.jsonl', 'utf8').trim().split(/\n/).map((l) => JSON.parse(l));
const ids = ['zk1e-z0-up-down', 'zk1e-z0-s1-down', 'zk1e-z1-dial', 'zk1e-z1-s1-down', 'zk1e-z2-dial', 'zk1e-z2-s1-down', 'zk1e-z3-dial', 'zk1e-z3-s1-down', 'zk1e-z4-dial', 'zk1e-z4-s1-down', 'zk1e-z5-dial', 'zk1e-z5-s1-down', 'seek-3-dial', 'custom-s1-down', 'edit-open-down', 'edit-back-down', 'edit-ok-up'];
let bad = 0;
for (const id of ids) {
  const a = nohook.find((r) => r.op === id);
  const b = cand.find((r) => r.op === id);
  const fields = {
    screen: a.view.screen === b.view.screen,
    line: a.n === b.n,
    c163: a.view.work[163].value === b.view.work[163].value && a.view.work[163].aliasValue === b.view.work[163].aliasValue,
    c240: a.view.work[240].value === b.view.work[240].value && a.view.work[240].aliasValue === b.view.work[240].aliasValue,
    getter: a.view.getter[163] === b.view.getter[163] && a.view.getter[240] === b.view.getter[240],
    zone: a.view.live.k99a1[0] === b.view.live.k99a1[0],
    kind: a.view.live.k84d1[0] === b.view.live.k84d1[0],
    dim: JSON.stringify(a.view.live.k1dd1) === JSON.stringify(b.view.live.k1dd1),
    pos: a.view.live.k5962[0] === b.view.live.k5962[0] && a.view.live.k88b2[0] === b.view.live.k88b2[0],
    k90: a.view.live.k90d1[0] === b.view.live.k90d1[0],
    target: JSON.stringify(a.view.target) === JSON.stringify(b.view.target),
  };
  const reported = fields.screen && fields.line && fields.c163 && fields.c240 && fields.getter && fields.zone && fields.kind && fields.dim && fields.pos && fields.k90;
  if (!reported || !fields.target) bad += 1;
  console.log(id, reported ? 'reported-match' : 'REPORTED-DIFF', 'target', fields.target ? 'same' : JSON.stringify(a.view.target) + ' vs ' + JSON.stringify(b.view.target));
}
console.log('diffs', bad);
const rows = readFileSync('work/out/trial/samples.jsonl', 'utf8').trim().split(/\n/).map((l) => JSON.parse(l));
for (const n of [129, 130, 131, 132, 133, 134, 135, 136]) {
  const r = rows[n - 1];
  const v = r.view;
  console.log(JSON.stringify({
    n: r.n, op: r.op, screen: v.screen, flag: v.flag,
    w163: v.work[163].value, w240: v.work[240].value,
    g163: v.getter[163], g240: v.getter[240],
    zone: v.live.k99a1[0], kind: v.live.k84d1[0], dim: v.live.k1dd1,
    pos: v.live.k5962[0], cur: v.live.k88b2[0],
    target: v.target,
    land: v.land,
    full: v.fullEqualsFixture,
    rec: v.record,
    dec: v.decoded,
    eq: v.recordEqualsEncodeB,
  }));
}
