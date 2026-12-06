// W3 tests: the positive cases carry the evidence the stricter checks need; new negatives for the schema, exact counts,
// the release witness, the store record, the chooser freshness, the T15 store link, and the budget restore on failure.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/test_v30.mjs';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("async function judge(check, before, after, q, refs = {}) {\n  const R = await import(H('relations_v29_v1.mjs'));\n  const j = judgeOf();\n  R.judgeV29(j, 'op', check, before, after, q, (s, o) => refs[s + ':' + o] || null, (s, o) => refs['q:' + s + ':' + o] || null);",
    "async function judge(check, before, after, q, refs = {}, op = null) {\n  const R = await import(H('relations_v29_v1.mjs'));\n  const j = judgeOf();\n  R.judgeV29(j, 'op', check, before, after, q, (s, o) => refs[s + ':' + o] || null, (s, o) => refs['q:' + s + ':' + o] || null, op);");
rep("  const ev = { event: 'move', bank: 0, from: 400, to: 404, step: [4, 2], zone: 7 };",
    "  const ev = { event: 'move', bank: 0, from: 400, to: 404, step: [4, 2], zone: 7, preset: false, moves: 1 };");
rep("  assert((await judge(check, st(400, 400), st(404, 400), { qm: [ev] })).length > 0, 'wrong consumer passed');",
    "  assert((await judge(check, st(400, 400), st(404, 400), { qm: [ev] })).length > 0, 'wrong consumer passed');\n"
  + "  assert((await judge(check, st(400, 400), st(404, 404), { qm: [ev, { event: 'move-linked', bank: 0, from: 526, to: 529 }] })).length > 0, 'a conflicting move-linked event passed');\n"
  + "  assert((await judge(check, st(400, 400), st(404, 404), { qm: [{ ...ev, moves: 2 }] })).length > 0, 'two queued moves passed');\n"
  + "  assert((await judge(check, st(400, 400), st(404, 404), { qm: [{ ...ev, preset: true }] })).length > 0, 'a wrong preset flag passed');");
rep("  const b = { persist: { stores: 1 } }, a = (m, link, stores = 2) => ({ persist: { stores }, cells5b82: cellsOf(m, link) });",
    "  const b = { persist: { stores: 1 } }, a = (m, link, stores = 2, lastOk = true) => { const c = cellsOf(m, link); return { persist: { stores, lastRecord: lastOk ? h.T15_UNNAMED.flatMap((x) => [c[x] & 255, c[x] >> 8]) : null }, cells5b82: c }; };");
rep("  assert((await judge(check, b, a(P.v29Mirror(7, 401, P.V29_STEPS), true), {})).length > 0, 'changed legacy field passed');",
    "  assert((await judge(check, b, a(P.v29Mirror(7, 401, P.V29_STEPS), true), {})).length > 0, 'changed legacy field passed');\n"
  + "  assert((await judge(check, b, a(seed, true, 3), {})).length > 0, 'two stores in one op passed');\n"
  + "  assert((await judge(check, b, a(seed, true, 2, false), {})).length > 0, 'a store whose hook record differs from the cells passed');");
rep("  const claims = [{ event: 'claim', kind: 'press', d0: RIGHT, site: 0x61081e41, queued: true }, { event: 'claim', kind: 'press', d0: RIGHT, site: 0x61081e59, queued: false }];\n  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [{ event: 'mode-skip' }, ...claims] })).length === 0, 'skip positive');\n  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: claims })).length > 0, 'missing mode-skip passed');\n  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [{ event: 'mode-skip' }, claims[0]] })).length > 0, 'missing second claim passed');",
    "  const claims = [{ event: 'claim', kind: 'press', d0: RIGHT, site: 0x61081e41, queued: true }, { event: 'claim', kind: 'press', d0: RIGHT, site: 0x61081e59, queued: false }];\n  const ms = { event: 'mode-skip', key: 0x02000008, d0: 0x3b };\n  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [ms, ...claims] })).length === 0, 'skip positive');\n  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: claims })).length > 0, 'missing mode-skip passed');\n  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [ms, claims[0]] })).length > 0, 'missing second claim passed');\n"
  + "  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [{ ...ms, key: 0x02000005 }, ...claims] })).length > 0, 'a mode-skip of another key passed');\n"
  + "  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [ms, ...claims, claims[0]] })).length > 0, 'a duplicate claim passed');\n"
  + "  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [ms, ms, ...claims] })).length > 0, 'two mode-skips passed');\n"
  + "  const up = { action: 'key', key: 'right', dir: 'up' };\n"
  + "  assert((await judge({ kind: 'noMove', trigger: 'releaseClaimless' }, st(400, 400), st(400, 400), { qm: [] }, {}, up)).length === 0, 'release positive');\n"
  + "  assert((await judge({ kind: 'noMove', trigger: 'releaseClaimless' }, st(400, 400), st(400, 400), { qm: [] }, {}, { action: 'check' })).length > 0, 'a release witness on a non-key op passed');\n"
  + "  assert((await judge({ kind: 'noMove', trigger: 'releaseClaimless' }, st(400, 400), st(400, 400), { qm: [] }, {}, { action: 'key', key: 'right', dir: 'down' })).length > 0, 'a release witness on a down edge passed');");
rep("  assert((await judge({ kind: 'rowIds', want: [0x086a, 0x086b, 0x3d6f] }, {}, {}, q)).length > 0, 'wrong rows passed');",
    "  assert((await judge({ kind: 'rowIds', want: [0x086a, 0x086b, 0x3d6f] }, {}, {}, q)).length > 0, 'wrong rows passed');\n"
  + "  assert((await judge({ kind: 'chooser', title: 0x12f0, fresh: true }, {}, {}, { ui: { ...q.ui, chooserSeen: false } })).length > 0, 'a stale chooser object passed as fresh');\n"
  + "  assert((await judge({ kind: 'chooser', title: 0x12f0, fresh: true }, {}, {}, { ui: { ...q.ui, chooserSeen: true } })).length === 0, 'fresh chooser positive');");
rep("let failed = 0;",
`t('W3 schema: empty, unknown, mistyped and misreferenced checks are refused', async () => {
  const R = await import(H('relations_v29_v1.mjs'));
  const bad = [
    [{ kind: 'cells', want: {} }, 'want'], [{ kind: 'pair', ref: { session: 'a', op: 'b' }, fields: [] }, 'fields'],
    [{ kind: 'move', dir: 'right', bank: 0, from: 400, step: [4, 2], zone: 7 }, 'preset'], [{ kind: 'move', dir: 'diag', bank: 0, from: 1, step: [1, 1], zone: 1, preset: true }, 'dir'],
    [{ kind: 'chooser' }, 'title'], [{ kind: 'stored', link: true }, 'legacy'], [{ kind: 'skip', dir: 'left' }, 'dir'],
    [{ kind: 'move', dir: 'up', bank: 0, from: 1, step: [1, 1], zone: 1, preset: true, extra: 1 }, 'unknown field'],
    [{ kind: 'producer', ref: { session: 'a' }, count: true }, 'ref'], [{ kind: 'pair', ref: { session: 'a', op: 'b' }, texts: 'stockSubset' }, 'extra'],
  ];
  for (const [c, want] of bad) { const p = R.v29Schema(c); assert(p.some((x) => x.includes(want)), 'not refused: ' + JSON.stringify(c) + ' -> ' + JSON.stringify(p)); }
  const P = await import(H('plan_v16.mjs'));
  const c = JSON.parse(JSON.stringify(P.PLAN));
  c.sessions['v-q-holds'].ops[0].v29Check = { kind: 'linkPub', standard: { kind: 3, pos: 330 }, own: { pos: 400 }, zoneRef: { session: 'v-q-reg', op: 'vqr-home' } };
  assert(P.validatePlans(c).some((x) => x.includes('not an earlier recorded op')), 'a later zoneRef was accepted');
  return bad.length;
});

t('W3 relations_t29_v1: a store in a session without the row must be link false; load link and version literals are judged', async () => {
  const T = await import(H('relations_t29_v1.mjs'));
  const P = await import(H('plan_v16.mjs'));
  const codec = await import(H('codec_v4.mjs'));
  const h = await import(H('afon_hooks_v15.mjs'));
  const m = h.mirrorOf(h.profileOf(P.v29Mirror(7, 400, P.V29_STEPS)));
  const cellsOf = (link) => { const rec = codec.encode({ ...h.profileOf(m), link }); const c = Array(16).fill(0x0c80); h.T15_UNNAMED.forEach((x, i) => { c[x] = rec[2 * i] | (rec[2 * i + 1] << 8); }); return { c, rec: Array.from(rec) }; };
  const run = (link, want) => { const j = judgeOf(); const { c, rec } = cellsOf(link); T.judgeStoreIfAny(j, 'op', { persist: { stores: 0 }, cells5b82: c }, { persist: { stores: 1, lastRecord: rec }, cells5b82: c, mirror71: m }, want); return j.out.filter((x) => !x.ok).map((x) => x.s); };
  assert(run(false, false).length === 0, 'link false store failed: ' + run(false, false));
  assert(run(true, false).some((x) => x.includes('literal link false')), 'a link true store in a row-less session passed');
  assert(run(true, undefined).length === 0, 'a v29 session store judged by the T15 rule');
});

t('W3 confirm budget: every override is restored when the key throws, and while it runs step_storm reads 30000', async () => {
  const R = await import(H('real_v25.mjs'));
  const begin = function (tag) { return tag; };
  const ctx = { l: { step_storm: 810 }, s: { begin } };
  let seen = null;
  let threw = false;
  try { R.withConfirmBudget(ctx, () => { ctx.l.step_storm = 5; seen = [ctx.l.step_storm, ctx.s.settle_hooks]; throw new Error('key failed'); }); } catch { threw = true; }
  assert(threw && seen[0] === 30000 && seen[1] === 2000000, 'override not active: ' + JSON.stringify(seen));
  assert(ctx.l.step_storm === 810 && Object.getOwnPropertyDescriptor(ctx.l, 'step_storm').writable === true, 'step_storm not restored');
  assert(ctx.s.begin === begin && !Object.prototype.hasOwnProperty.call(ctx.s, 'settle_hooks'), 'begin or settle_hooks not restored');
});

let failed = 0;`);
fs.writeFileSync(f, s);
console.log('ok');
