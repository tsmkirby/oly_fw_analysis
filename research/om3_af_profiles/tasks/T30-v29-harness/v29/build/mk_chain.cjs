// Forty-first step: the authenticated v29 chain (PLAN v2 Construction), generated from the sealed T15 v28 files.
// - exec_v23: v29 sessions are real-only; in fake and capture mode they are not run and not expected, and the completion
//   lists them (realOnlySkipped). The fake is a toy; the v29 judgements need the emulator.
// - fake_v19: gate_v17; the toy profile store writes codec v4 (link false), as relations_t29_v1 judges; afon_hooks_v15.
// - run_v29: plan_v16, exec_v23, real_v25, fake_v19.
// - launch_v29: run_v29, plan_v16, exitcheck_v29; the v29 plan names.
// - exitcheck_v29: the v29 load set; every v28 chain module is forbidden in every mode.
// - make_freeze_v29: launch_v29, the v29 plans; the v29 real-only modules and the dev evidence are not freeze inputs.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const read = (f) => fs.readFileSync(B + f, 'utf8').split('\r\n').join('\n');
const gen = (src, dst, header, pairs, all = []) => {
  let s = read(src);
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(dst + ' anchor: ' + a.slice(0, 90)); s = s.replace(a, () => b); }
  for (const [a, b] of all) { if (!s.includes(a)) throw new Error(dst + ' all-anchor: ' + a); s = s.split(a).join(b); }
  fs.writeFileSync(B + dst, header + s);
};
const V29_PLANS = "['v29-holds', 'v29-edges', 'v29-steps', 'v29-pose', 'v29-link', 'v29-persist', 'v29-row', 'v29-caf', 'v29-reg']";
// exec_v23 (in place)
{
  let s = read('exec_v23.mjs');
  const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('exec anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
  rep("  const sessions = sessionsOf(planName);\n",
    "  // v23: v29 sessions are real-only (the fake is a toy without the v29 records); fake and capture runs list them\n"
    + "  const realOnlySkipped = mode === 'real' ? [] : sessionsOf(planName).filter((s) => s.v29).map((s) => s.id);\n"
    + "  const sessions = sessionsOf(planName).filter((s) => mode === 'real' || !s.v29);\n"
    + "  const expectedHere = () => expectedOps(planName).filter((k) => !realOnlySkipped.includes(k.split(':')[0]));\n");
  rep("    executed, expected: expectedOps(planName).length, deliveries,", "    executed, expected: expectedHere().length, realOnlySkipped, deliveries,");
  rep("ok: failed.length === 0 && same(executed, expectedOps(planName)),", "ok: failed.length === 0 && same(executed, expectedHere()),");
  fs.writeFileSync(B + 'exec_v23.mjs', s);
}
gen('fake_v18.mjs', 'fake_v19.mjs', '// fake_v19 (v29, Opus 2026-12-06): gate_v17; afon_hooks_v15; the toy store writes codec v4 with link false (relations_t29_v1 judges v4). v29 sessions are not run in fake mode (exec_v23). Otherwise fake_v18.\n', [
  ["import { createGate, guardDelivery } from './gate_v16.mjs';", "import { createGate, guardDelivery } from './gate_v17.mjs';"],
  ["import { decode, encode, ZONE } from './codec_v3.mjs';", "import { decode, encode as encodeV4, ZONE } from './codec_v4.mjs';\nconst encode = (p) => encodeV4({ ...p, link: false });"],
  ["from './afon_hooks_v14.mjs';", "from './afon_hooks_v15.mjs';"],
]);
gen('run_v28.mjs', 'run_v29.mjs', '// run_v29 (v29, Opus 2026-12-06): plan_v16, exec_v23, real_v25, fake_v19. Otherwise run_v28.\n', [], [
  ["plan_v15.mjs", "plan_v16.mjs"], ["exec_v22.mjs", "exec_v23.mjs"], ["real_v24.mjs", "real_v25.mjs"], ["fake_v18.mjs", "fake_v19.mjs"],
]);
gen('launch_v28.mjs', 'launch_v29.mjs', '// launch_v29 (v29, Opus 2026-12-06): run_v29, plan_v16, exitcheck_v29; the v29 plans. Otherwise launch_v28.\n', [
  ["const PLANS = [...PLANS_V1, 'persist']; // T15", "const PLANS = [...PLANS_V1, 'persist', ..." + V29_PLANS + "]; // T15, v29"],
], [
  ["exitcheck_v28.mjs", "exitcheck_v29.mjs"], ["plan_v15.mjs", "plan_v16.mjs"], ["run_v28.mjs", "run_v29.mjs"], ["launch_v28.mjs", "launch_v29.mjs"],
]);
gen('exitcheck_v28.mjs', 'exitcheck_v29.mjs', '// exitcheck_v29 (v29, Opus 2026-12-06): the v29 load set (run_v29, exec_v23, plan_v16, gate_v17, relations_t29_v1, relations_v29_v1, grid_v29, codec_v4, afon_hooks_v15; real: real_v25, session_v6; fake: fake_v19); the v28 chain modules are forbidden. Otherwise exitcheck_v28.\n', [
  ["export const REQUIRED_LOADS = ['run_v28.mjs', 'inventory_v3.mjs', 'exec_v22.mjs', 'plan_v15.mjs', 'gate_v16.mjs', 'navtitle_v1.mjs', 'relations_v4.mjs', 'relations_t15_v10.mjs', 'codec_v3.mjs', 'expect_v3.mjs', 'afon_hooks_v14.mjs'",
   "export const REQUIRED_LOADS = ['run_v29.mjs', 'inventory_v3.mjs', 'exec_v23.mjs', 'plan_v16.mjs', 'gate_v17.mjs', 'navtitle_v1.mjs', 'relations_v4.mjs', 'relations_t29_v1.mjs', 'relations_v29_v1.mjs', 'grid_v29.mjs', 'codec_v4.mjs', 'expect_v3.mjs', 'afon_hooks_v15.mjs'"],
  ["export const MODE_LOADS = { real: ['real_v24.mjs', 'refresh_v5.mjs', 'session_v5.mjs'], fake: ['fake_v18.mjs'], capture: ['fake_v18.mjs'] };",
   "export const MODE_LOADS = { real: ['real_v25.mjs', 'refresh_v5.mjs', 'session_v6.mjs'], fake: ['fake_v19.mjs'], capture: ['fake_v19.mjs'] };\n"
   + "// v29: the v28 chain modules, forbidden in every mode\nconst V28_CHAIN = ['run_v28.mjs', 'exec_v22.mjs', 'plan_v15.mjs', 'gate_v16.mjs', 'relations_t15_v10.mjs', 'afon_hooks_v14.mjs', 'real_v24.mjs', 'session_v5.mjs', 'fake_v18.mjs', 'codec_v3.mjs'];"],
  ["  real: ['fake_v18.mjs', 'exec_v21.mjs',", "  real: [...V28_CHAIN, 'fake_v19.mjs', 'exec_v21.mjs',"],
  ["  fake: ['real_v24.mjs', 'session_v5.mjs',", "  fake: [...V28_CHAIN, 'real_v25.mjs', 'session_v6.mjs', 'real_v24.mjs', 'session_v5.mjs',"],
  ["capture: ['real_v24.mjs', 'session_v5.mjs',", "capture: [...V28_CHAIN, 'real_v25.mjs', 'session_v6.mjs', 'real_v24.mjs', 'session_v5.mjs',"],
]);
gen('make_freeze_v28.mjs', 'make_freeze_v29.mjs', '// make_freeze_v29 (v29, Opus 2026-12-06): launch_v29 for the T15 plans and the v29 plans. Otherwise make_freeze_v28.\n', [
  ["const PLANS = [...PLANS_V1, 'persist']; // T15", "const PLANS = [...PLANS_V1, 'persist', ..." + V29_PLANS + "]; // T15, v29"],
], [["launch_v28.mjs", "launch_v29.mjs"]]);
console.log('ok');
