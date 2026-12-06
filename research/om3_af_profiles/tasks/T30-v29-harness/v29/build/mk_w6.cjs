// W6 (T44 decision): structure.
// - plan_v16: planDependencies(session) lists every session a session reads from (v29Check refs, persistCheck.session,
//   after[].with, nvramFrom, valueFrom.session); validatePlans requires each to be in the same plan and earlier in it
//   (a standalone plan builds its comparison maps from its own run, exec_v23). v29-persist gains p-k2-save, the
//   control document of v-p-save's store compare.
// - commitOpsFor(plan, mode): the commit coverage preflight in exec_v23 is mode-aware.
// - launch_v29: the real-only selection comes from plan_v16.realOnlyPlan; the launcher's literal list is checked
//   against it after the plan module is verified as frozen, and a mismatch is a launch problem.
// - make_freeze_v29: the captured plans are those plan_v16.realOnlyPlan does not mark real-only.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('plan_v16.mjs', [
  ["export function commitOps(planName, plan = PLAN) {",
   "// v16 (T44 W6): the commit coverage for a mode\n"
   + "export function commitOpsFor(planName, mode, plan = PLAN) {\n"
   + "  return sessionsFor(planName, mode, plan).flatMap((s) => s.ops.filter((op) => op.action === 'key' && COMMIT_KEYS.includes(op.key)).map((op) => s.id + ':' + op.id));\n"
   + "}\n"
   + "// v16 (T44 W6): the sessions a session reads recorded data from\n"
   + "export function planDependencies(s) {\n"
   + "  const out = new Set();\n"
   + "  if (s.nvramFrom) out.add(s.nvramFrom);\n"
   + "  for (const a of s.after || []) if (a && a.with) out.add(a.with);\n"
   + "  for (const op of s.ops) {\n"
   + "    if (op.valueFrom && op.valueFrom.session) out.add(op.valueFrom.session);\n"
   + "    if (op.persistCheck && op.persistCheck.session) out.add(op.persistCheck.session);\n"
   + "    for (const c of op.v29Check ? (Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check]) : []) for (const r of v29Refs(c)) if (r && r.session) out.add(r.session);\n"
   + "  }\n"
   + "  out.delete(s.id);\n"
   + "  return [...out];\n"
   + "}\n"
   + "export function commitOps(planName, plan = PLAN) {"],
  ["  'v29-persist': ['v-p-save',", "  'v29-persist': ['p-k2-save', 'v-p-save',"],
]);
// the closure check inside validatePlans: after the existing per-op loop, per plan
{
  let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
  const a = "export function validatePlans(plan = PLAN) {\n  const problems = [];\n";
  if (s.split(a).length !== 2) throw new Error('validatePlans anchor');
  s = s.replace(a, () => a
    + "  // v16 (T44 W6): every plan contains, earlier than each session, the sessions it reads from\n"
    + "  for (const [name, list] of Object.entries((plan && plan.plans) || {})) {\n"
    + "    (list || []).forEach((sid, i) => {\n"
    + "      const sess = plan.sessions && plan.sessions[sid];\n"
    + "      if (!sess) return;\n"
    + "      for (const dep of planDependencies(sess)) if (list.indexOf(dep) < 0 || list.indexOf(dep) >= i) problems.push('plan ' + name + ': ' + sid + ' reads ' + dep + ', which is not earlier in the plan');\n"
    + "    });\n"
    + "  }\n");
  fs.writeFileSync(B + 'plan_v16.mjs', s);
}
edit('exec_v23.mjs', [
  ["import { V29_BOUNDARIES, expectedOps, expectedOpsFor, commitOps, sessionsOf, sessionsFor, table } from './plan_v16.mjs';",
   "import { V29_BOUNDARIES, expectedOps, expectedOpsFor, commitOps, commitOpsFor, sessionsOf, sessionsFor, table } from './plan_v16.mjs';"],
  ["    for (const key of commitOps(planName)) {", "    for (const key of commitOpsFor(planName, mode)) {"],
]);
edit('launch_v29.mjs', [
  ["  const { expectedOpsFor, sessionsFor, V29_BOUNDARIES } = await import(pathToFileURL(planFile).href);",
   "  const { expectedOpsFor, sessionsFor, V29_BOUNDARIES, realOnlyPlan, PLAN: PLAN_V16 } = await import(pathToFileURL(planFile).href);\n"
   + "  // v29 (T44 W6): the pre-run refusal list must be exactly the plan's real-only plans\n"
   + "  const fromPlan = Object.keys(PLAN_V16.plans).filter((p) => realOnlyPlan(p)).sort();\n"
   + "  if (JSON.stringify(fromPlan) !== JSON.stringify([...V29_REAL_ONLY].sort())) record.problems.push('launcher real-only list differs from plan_v16.realOnlyPlan');"],
]);
edit('make_freeze_v29.mjs', [
  ["  for (const plan of PLANS.filter((p) => !p.startsWith('v29-'))) {",
   "  for (const plan of PLANS.filter((p) => !REAL_ONLY_PLANS.has(p))) {"],
  ["function capture(prefix) {",
   "// v29 (T44 W6): the real-only plans come from plan_v16 (a bootstrap tool; the freeze it writes pins plan_v16 itself)\n"
   + "const P16 = await import(new URL('./plan_v16.mjs', import.meta.url).href);\n"
   + "const REAL_ONLY_PLANS = new Set(Object.keys(P16.PLAN.plans).filter((p) => P16.realOnlyPlan(p)));\n"
   + "function capture(prefix) {"],
]);
console.log('ok');
