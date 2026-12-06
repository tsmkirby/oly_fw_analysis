// W6b: realOnlyPlan when a v29 plan carries a T15 control (v29-persist reads p-k2-save): a plan is real-only when it has
// v29 sessions and every other session in it is there only as a dependency of those v29 sessions. Identity (whose T15
// sessions are its own) stays a fake-capable plan. sessionsFor in fake mode drops the v29 sessions; for a real-only plan
// the launcher refuses fake and capture before the child, so its controls never run alone.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/plan_v16.mjs';
let s = fs.readFileSync(f, 'utf8');
const a = "export function realOnlyPlan(planName, plan = PLAN) { const all = sessionsOf(planName, plan); return all.length > 0 && all.every((s) => s.v29); }";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "export function realOnlyPlan(planName, plan = PLAN) {\n"
  + "  const all = sessionsOf(planName, plan);\n"
  + "  const v29 = all.filter((s) => s.v29);\n"
  + "  if (!v29.length) return false;\n"
  + "  const deps = new Set(v29.flatMap((s) => planDependencies(s)));\n"
  + "  return all.every((s) => s.v29 || deps.has(s.id));\n"
  + "}");
fs.writeFileSync(f, s);
console.log('ok');
