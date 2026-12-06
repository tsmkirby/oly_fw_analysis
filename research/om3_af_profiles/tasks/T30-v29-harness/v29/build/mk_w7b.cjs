// W7b (T44 decision), plan:
// - R12: the decisive producer pair [0, 1] at c-right-down (dev d14/d29: candidate 0, control 1).
// - R6: standardZone readbacks (Small 2, Mid 5) on the linked publications.
// - R7: the candidate's linked move against the control's first free Right (liveMatch on 0x88b2 and 0x5962).
// - R5: v-k-holds, the K2 arm of the holds keys; the candidate's first free Right (b-right-down, the same state on both
//   arms) matches it. v-k-orphan / v-q-orphan: a Right release with no press from the bring-up state, then an immediate
//   free Right, matched.
// - R10: the initial load of the planted v3 record decodes as version 3 with link false (literals) and the mirror equals
//   the seed mirror (literal).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("...(candidate ? [{ kind: 'producer', ref: { session: 'v-k-caf', op: 'vkc-' + tag }, count: tag !== 'c-right-down' }] : [])] }));",
    "...(candidate ? [{ kind: 'producer', ref: { session: 'v-k-caf', op: 'vkc-' + tag }, count: tag !== 'c-right-down', ...(tag === 'c-right-down' ? { calls: [0, 1] } : {}) }] : [])] }));");
rep("  ops.push(k2(p + '-small-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: own }, zoneRef } }));",
    "  ops.push(k2(p + '-small-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: own }, zoneRef, standardZone: 2 } }));");
rep("  ops.push(k2(p + '-mid-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: own } } }));",
    "  ops.push(k2(p + '-mid-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: own }, standardZone: 5 } }));");
rep("  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: [{ kind: 'moveLinked', dir: 'right', bank: 0, from: 526, step: [3, 3], zone: 2, preset: true }, { kind: 'cells', want: { work1338: 526 } }] }));",
    "  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: [{ kind: 'moveLinked', dir: 'right', bank: 0, from: 526, step: [3, 3], zone: 2, preset: true }, { kind: 'cells', want: { work1338: 526 } }, { kind: 'liveMatch', ref: ref('free1-down'), keys: ['k88b2', 'k5962'] }] }));");
// R10 initial load
rep("    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: true } }];\n  ops.push(...setStd(p + '-small', 2, 3, 330));",
    "    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: true, link: false, version: 3 }, v29Check: { kind: 'mirror', want: seed } }];\n  ops.push(...setStd(p + '-small', 2, 3, 330));");
// R5 controls
rep("const SESSIONS = {\n",
`// W7b: the K2 arm of the holds keys, and the orphan release pair
function holdsControl() {
  const src = holdsSession().ops.filter((o) => o.action === 'key');
  const ops = [...setupOps('vkh'), ...bootOps('vkh', 'vkh-pose-landscape'), ...src.map((o) => ({ id: o.id.replace(/^vqh-/, 'vkh-'), action: 'key', key: o.key, dir: o.dir, idleMs: o.idleMs }))];
  return { id: 'v-k-holds', kind: 'v29', role: 'k2', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true, writerCalls: null, v29: true,
    explanation: 'v29 R5 control (K2: overlay, no hooks): the same keys as v-q-holds. EMULATOR-ONLY. Role: behaviour.', change: 'none', ops };
}
function withHoldsMatch(sess) {
  return { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqh-b-right-down' ? o : { ...o, v29Check: [...(Array.isArray(o.v29Check) ? o.v29Check : [o.v29Check]), { kind: 'liveMatch', ref: { session: 'v-k-holds', op: 'vkh-b-right-down' }, keys: ['k88b2', 'k5962'] }, { kind: 'pair', ref: { session: 'v-k-holds', op: 'vkh-b-right-down' }, fields: ['screen'] }] })) };
}
function orphanOps(p, candidate) {
  const m = (op) => (candidate ? [{ kind: 'liveMatch', ref: { session: 'v-k-orphan', op: 'vko-' + op }, keys: ['k88b2', 'k5962'] }, { kind: 'pair', ref: { session: 'v-k-orphan', op: 'vko-' + op }, fields: ['screen'] }] : []);
  return [
    k2(p + '-orphan-up', 'right', 'up', 300, candidate ? { v29Check: [{ kind: 'noMove', trigger: 'releaseClaimless' }, ...m('orphan-up')] } : {}),
    k2(p + '-free-down', 'right', 'down', 120, candidate ? { v29Check: [{ kind: 'free', from: 526, to: 529, screen: 'direct' }, ...m('free-down')] } : {}),
    k2(p + '-free-up', 'right', 'up', 450), k2(p + '-close-down', 'ok', 'down', 80), k2(p + '-close-up', 'ok', 'up', 450),
  ];
}
function orphanControl() {
  return { id: 'v-k-orphan', kind: 'v29', role: 'k2', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true, writerCalls: null, v29: true,
    explanation: 'v29 R5 control (K2): a Right release with no press, then a free Right. EMULATOR-ONLY. Role: behaviour.', change: 'none',
    ops: [...setupOps('vko'), ...bootOps('vko', 'vko-pose-landscape'), ...orphanOps('vko', false)] };
}
function orphanSession() {
  const p = 'vqo';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(SINGLE, 400), idleMs: 0 }, ...orphanOps(p, true));
  return v29Candidate('v-q-orphan', 'v29 R5: a Right release with no press, then an immediate free Right, matched with the K2 control.', ops);
}

const SESSIONS = {
`);
rep("  'v-q-holds': holdsSession(),\n", "  'v-k-holds': holdsControl(),\n  'v-q-holds': withHoldsMatch(holdsSession()),\n  'v-k-orphan': orphanControl(),\n  'v-q-orphan': orphanSession(),\n");
rep("export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass', 'v-k-r7', 'v-k-edges', 'v-k-evf',", "export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass', 'v-k-r7', 'v-k-edges', 'v-k-evf', 'v-k-holds', 'v-k-orphan',");
rep("'v-p-row-map', 'v-p-caf', 'v-q-reg'];", "'v-p-row-map', 'v-p-caf', 'v-q-reg', 'v-q-orphan'];");
rep("  'v29-holds': ['v-q-holds'],\n", "  'v29-holds': ['v-k-holds', 'v-q-holds', 'v-k-orphan', 'v-q-orphan'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
