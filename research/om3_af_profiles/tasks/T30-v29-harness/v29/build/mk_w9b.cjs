// W9b (T45 decision), plan, launcher and tests:
// - launch_v29: the pre-child refusal asks plan_v16.realOnlyPlan (the module the run will verify as frozen); the literal
//   list is removed. A refusal only prevents a run.
// - Edge controls read the selected zone back (live 0x99a1[0]).
// - v-q-holds c-free-down: freeDelta against v-k-holds (control c-afon-up -> c-free-down).
// - R7 write orders: the candidate's linked move writes 0x88b2[0] then 0x5962[0]; the control's free Right writes
//   0x8b54[1338], 0x5962[0], 0x88b2[0] (T42). Both are judged literally; the difference is the recorded R7 allowance.
// - R13 and R8: rowLabel on the AF Button page (0x3D70 names label 0x12F0, shown as 'AF-ON Position Link').
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
{
  let s = fs.readFileSync(B + 'launch_v29.mjs', 'utf8');
  const lit = /const V29_REAL_ONLY = \[[^\]]*\];\n/;
  if (!lit.test(s)) throw new Error('literal');
  s = s.replace(lit, () => '');
  const a = "  if ((opt.capture || opt.fake) && V29_REAL_ONLY.includes(opt.plan)) {";
  if (s.split(a).length !== 2) throw new Error('refusal');
  s = s.replace(a, () => "  // v29 (T45 W9): the real-only policy comes from plan_v16 itself\n  const { realOnlyPlan: realOnly } = await import(pathToFileURL(path.join(HERE, 'plan_v16.mjs')).href);\n  if ((opt.capture || opt.fake) && realOnly(opt.plan)) {");
  const b = "  // v29 (T44 W6): the pre-run refusal list must be exactly the plan's real-only plans\n  const fromPlan = Object.keys(PLAN_V16.plans).filter((p) => realOnlyPlan(p)).sort();\n  if (JSON.stringify(fromPlan) !== JSON.stringify([...V29_REAL_ONLY].sort())) record.problems.push('launcher real-only list differs from plan_v16.realOnlyPlan');";
  if (s.split(b).length !== 2) throw new Error('cross-check');
  s = s.replace(b, () => '');
  s = s.replace("  const { expectedOpsFor, sessionsFor, V29_BOUNDARIES, realOnlyPlan, PLAN: PLAN_V16 } = await import(pathToFileURL(planFile).href);", () => "  const { expectedOpsFor, sessionsFor, V29_BOUNDARIES } = await import(pathToFileURL(planFile).href);");
  fs.writeFileSync(B + 'launch_v29.mjs', s);
}
edit('plan_v16.mjs', [
  ["  ops.push({ id: p + '-start', action: 'check', idleMs: 0, v29Check: { kind: 'cells', want: { live5871: custom ? [1, 1] : [3, 3] } } });",
   "  ops.push({ id: p + '-start', action: 'check', idleMs: 0, v29Check: [{ kind: 'cells', want: { live5871: custom ? [1, 1] : [3, 3] } }, { kind: 'live', key: 'k99a1', index: 0, value: zone }] });"],
  ["  const ops = [...bootFor(p, false)];\n  for (const [dir, id] of edgeWalk(p)) ops.push(",
   "  const ops = [...bootFor(p, false), { id: p + '-start', action: 'check', idleMs: 0, v29Check: [{ kind: 'live', key: 'k99a1', index: 0, value: 2 }, { kind: 'live', key: 'k88b2', index: 0, value: 526 }] }];\n  for (const [dir, id] of edgeWalk(p)) ops.push("],
  ["  ops.push(k2(p + '-free1-down', 'right', 'down', 120, { v29Check: { kind: 'cells', want: { work1338: 529 } } }), k2(p + '-free1-up', 'right', 'up', 450));",
   "  ops.push(k2(p + '-free1-down', 'right', 'down', 120, { v29Check: [{ kind: 'cells', want: { work1338: 529 } }, { kind: 'writeOrder', want: [[0x8b54, 1338], [0x5962, 0], [0x88b2, 0]] }] }), k2(p + '-free1-up', 'right', 'up', 450));"],
  ["{ kind: 'liveMatch', ref: ref('free1-down'), keys: ['k88b2', 'k5962'] }] }));",
   "{ kind: 'liveMatch', ref: ref('free1-down'), keys: ['k88b2', 'k5962'] }, { kind: 'writeOrder', want: [[0x88b2, 0], [0x5962, 0]] }] }));"],
  ["function withHoldsMatch(sess) {\n  return { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqh-b-right-down' ? o :",
   "function withHoldsMatch(sess) {\n  const fd = { kind: 'freeDelta', refBefore: { session: 'v-k-holds', op: 'vkh-c-afon-up' }, refAfter: { session: 'v-k-holds', op: 'vkh-c-free-down' }, screen: 'direct' };\n  sess = { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqh-c-free-down' ? o : { ...o, v29Check: [...(Array.isArray(o.v29Check) ? o.v29Check : [o.v29Check]), fd] })) };\n  return { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqh-b-right-down' ? o :"],
  ["{ kind: 'titleBand', want: V29_SEALED_PAGE_TITLE }] })) };", "{ kind: 'titleBand', want: V29_SEALED_PAGE_TITLE }, { kind: 'rowLabel', label: 0x12f0, text: 'AF-ON Position Link' }] })) };"],
  ["  ops.push({ id: p + '-afbutton', action: 'walk', pattern: 'AF Button$', idleMs: 300, v29Check: { kind: 'rowIds', want: [...V29_ROWS] } });",
   "  ops.push({ id: p + '-afbutton', action: 'walk', pattern: 'AF Button$', idleMs: 300, screenText: true, v29Check: [{ kind: 'rowIds', want: [...V29_ROWS] }, { kind: 'rowLabel', label: 0x12f0, text: 'AF-ON Position Link' }] });"],
]);
edit('plan_v16.mjs', [
  ["// the sealed T15 run-11 title band of the AF Button page (p-k2-save pk2-sv-ok2-up ident.title)\n", "// the sealed T15 run-11 title band of the AF Button page (V29_SEALED_PAGE_TITLE: p-k2-save pk2-sv-nav2-up ident.title)\n"],
]);
// test_v30: the launcher refusal on the dependency-only real-only plan
{
  let s = fs.readFileSync(B + 'test_v30.mjs', 'utf8');
  const a = "let failed = 0;";
  if (s.split(a).length !== 2) throw new Error('test anchor');
  s = s.replace(a, () => `t('W9: the launcher refuses fake and capture for every real-only plan, including v29-persist (real-only through its control), from plan_v16', async () => {
  const { spawnSync } = await import('node:child_process');
  const P = await import(H('plan_v16.mjs'));
  assert(P.realOnlyPlan('v29-persist') && P.PLAN.plans['v29-persist'].includes('p-k2-save'), 'v29-persist is not real-only with its control');
  const launch = path.join(WS, 'work', 'harness', 'launch_v29.mjs');
  for (const [plan, flag] of [['v29-persist', '--fake'], ['v29-persist', '--capture'], ['v29-row', '--fake']]) {
    const r = spawnSync(process.execPath, [launch, plan, 'w9refuse', flag, ...(flag === '--fake' ? ['--freeze-sha', '0'.repeat(64)] : [])], { cwd: WS, encoding: 'utf8' });
    assert(r.status === 2 && /refused: plan .* is real-only/.test(r.stderr), plan + ' ' + flag + ': exit ' + r.status + ' ' + String(r.stderr).slice(0, 200));
  }
  assert(!/V29_REAL_ONLY/.test(fs.readFileSync(launch, 'utf8')), 'the launcher still carries a literal real-only list');
});

let failed = 0;`);
  s = s.replace("  const src = fs.readFileSync(path.join(WS, 'work', 'harness', 'launch_v29.mjs'), 'utf8');\n  const m = /const V29_REAL_ONLY = (\\[[^\\]]*\\]);/.exec(src);\n  assert(m, 'launcher real-only list absent');\n  const listed = JSON.parse(m[1].split(\"'\").join('\"'));\n  const realOnly = Object.keys(P.PLAN.plans).filter((p) => P.realOnlyPlan(p));\n  assert(same([...listed].sort(), [...realOnly].sort()), 'launcher ' + JSON.stringify(listed) + ' plan ' + JSON.stringify(realOnly));\n",
    () => "  const realOnly = Object.keys(P.PLAN.plans).filter((p) => P.realOnlyPlan(p));\n");
  fs.writeFileSync(B + 'test_v30.mjs', s);
}
console.log('ok');
