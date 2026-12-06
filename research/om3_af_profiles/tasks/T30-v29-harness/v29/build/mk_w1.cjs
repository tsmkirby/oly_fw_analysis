// W1 (T43 decision): one mode-aware source for sessions and operations.
// - plan_v16 exports sessionsFor(plan, mode), expectedOpsFor(plan, mode) and realOnlyPlan(plan): v29 sessions run only
//   in real mode; a plan whose sessions are all v29 is real-only.
// - exec_v23 uses them for the run, the coverage preflight and the completion.
// - launch_v29 refuses a real-only plan in fake or capture mode before starting the child, and passes the mode-aware
//   operations, recorder and persistence sessions to exitcheck_v29.
// - make_freeze_v29 captures only plans that run in fake mode (the T15 plans); the v29 plans are real-only.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('plan_v16.mjs', [
  ["export function expectedOps(planName, plan = PLAN) {",
   "// v16 (T43 W1): v29 sessions are real-only. Every mode-dependent list comes from these three functions.\n"
   + "export function sessionsFor(planName, mode, plan = PLAN) { return sessionsOf(planName, plan).filter((s) => mode === 'real' || !s.v29); }\n"
   + "export function expectedOpsFor(planName, mode, plan = PLAN) { return sessionsFor(planName, mode, plan).flatMap((s) => s.ops.map((op) => s.id + ':' + op.id)); }\n"
   + "export function realOnlyPlan(planName, plan = PLAN) { const all = sessionsOf(planName, plan); return all.length > 0 && all.every((s) => s.v29); }\n"
   + "export function expectedOps(planName, plan = PLAN) {"],
]);
edit('exec_v23.mjs', [
  ["import { expectedOps, commitOps, sessionsOf, table } from './plan_v16.mjs';", "import { expectedOps, expectedOpsFor, commitOps, sessionsOf, sessionsFor, table } from './plan_v16.mjs';"],
  ["  const realOnlySkipped = mode === 'real' ? [] : sessionsOf(planName).filter((s) => s.v29).map((s) => s.id);\n",
   "  const realOnlySkipped = sessionsOf(planName).filter((s) => !sessionsFor(planName, mode).includes(s)).map((s) => s.id);\n"],
  ["  const sessions = sessionsOf(planName).filter((s) => mode === 'real' || !s.v29);\n", "  const sessions = sessionsFor(planName, mode);\n"],
  ["  const expectedHere = () => expectedOps(planName).filter((k) => !realOnlySkipped.includes(k.split(':')[0]));\n", "  const expectedHere = () => expectedOpsFor(planName, mode);\n"],
  ["    for (const key of expectedOps(planName)) {", "    for (const key of expectedOpsFor(planName, mode)) {"],
]);
edit('launch_v29.mjs', [
  ["  if (!PLANS.includes(opt.plan)) throw new Error('unknown plan ' + opt.plan);",
   "  if (!PLANS.includes(opt.plan)) throw new Error('unknown plan ' + opt.plan);\n"
   + "  // v29 (T43 W1): a plan of v29 sessions only is real-only; fake and capture are refused before the child starts\n"
   + "  if (opt.mode !== 'real' && V29_REAL_ONLY.includes(opt.plan)) throw new Error('plan ' + opt.plan + ' is real-only (v29 sessions need the emulator records)');"],
  ["  const { expectedOps, sessionsOf } = await import(pathToFileURL(planFile).href);",
   "  const { expectedOpsFor, sessionsFor } = await import(pathToFileURL(planFile).href);"],
  ["  const recorderSessions = sessionsOf(opt.plan).filter((s) => s.recorder).map((s) => s.id);\n  const persistSessions = sessionsOf(opt.plan).filter((s) => s.persist).map((s) => s.id);\n  const comp = checkCompletion(path.join(paths.child, 'complete.json'), { plan: opt.plan, planSha, mode, expected: expectedOps(opt.plan),",
   "  const recorderSessions = sessionsFor(opt.plan, mode).filter((s) => s.recorder).map((s) => s.id);\n  const persistSessions = sessionsFor(opt.plan, mode).filter((s) => s.persist).map((s) => s.id);\n  const comp = checkCompletion(path.join(paths.child, 'complete.json'), { plan: opt.plan, planSha, mode, expected: expectedOpsFor(opt.plan, mode),"],
]);
// the launcher's real-only list is a literal, checked against plan_v16.realOnlyPlan by test_v30
{
  let s = fs.readFileSync(B + 'launch_v29.mjs', 'utf8');
  const a = "const PLANS = [...PLANS_V1, 'persist', ...";
  if (s.split(a).length !== 2) throw new Error('launch PLANS anchor');
  s = s.replace(a, () => "const V29_REAL_ONLY = ['v29-holds', 'v29-edges', 'v29-steps', 'v29-pose', 'v29-link', 'v29-persist', 'v29-row', 'v29-caf', 'v29-reg'];\n" + a);
  fs.writeFileSync(B + 'launch_v29.mjs', s);
}
edit('make_freeze_v29.mjs', [
  ["  for (const plan of PLANS) {\n    const tag = validateTag(prefix + '-' + plan);",
   "  // v29 (T43 W1): only plans that run in fake mode are captured; the v29 plans are real-only\n"
   + "  for (const plan of PLANS.filter((p) => !p.startsWith('v29-'))) {\n    const tag = validateTag(prefix + '-' + plan);"],
]);
console.log('ok');
