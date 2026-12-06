// Static answers for T44 W1, W3, and completions. Imports the assembled harness and prints facts.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const H = (...p) => path.join(root, 'work', 'harness', ...p);
const lines = [];
const say = (s) => { lines.push(s); process.stdout.write(s + '\n'); };

const plan = await import(pathToFileURL(H('plan_v16.mjs')).href);
const rel = await import(pathToFileURL(H('relations_v29_v1.mjs')).href);
const common = await import(pathToFileURL(H('common_v1.mjs')).href);

const problems = plan.validatePlans();
say('validatePlans ' + problems.length);
for (const p of problems) say('PROBLEM ' + p);

const kindSet = new Set(rel.V29_KINDS);
const schemaKeys = Object.keys(rel.V29_SCHEMA);
say('V29_KINDS ' + rel.V29_KINDS.length + ' ' + rel.V29_KINDS.join(','));
say('V29_SCHEMA ' + schemaKeys.length + ' ' + schemaKeys.join(','));
const onlyKind = rel.V29_KINDS.filter((k) => !rel.V29_SCHEMA[k]);
const onlySchema = schemaKeys.filter((k) => !kindSet.has(k));
say('kinds-without-schema ' + onlyKind.length + ' ' + onlyKind.join(','));
say('schema-without-kind ' + onlySchema.length + ' ' + onlySchema.join(','));

let checks = 0;
let refCount = 0;
let checkProblems = 0;
const byKind = {};
const sessionsWith = [];
for (const s of Object.values(plan.PLAN.sessions)) {
  let n = 0;
  for (const op of s.ops || []) {
    if (op.v29Check === undefined) continue;
    const list = Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check];
    const ps = plan.v29CheckProblems(op, s, plan.PLAN);
    if (ps.length) {
      checkProblems += ps.length;
      for (const x of ps) say('CHECK-PROBLEM ' + s.id + ' ' + op.id + ' ' + x);
    }
    for (const c of list) {
      checks += 1;
      n += 1;
      byKind[c.kind] = (byKind[c.kind] || 0) + 1;
      const refs = rel.v29Refs(c);
      refCount += refs.length;
      const sch = rel.v29Schema(c);
      if (sch.length) say('SCHEMA-PROBLEM ' + s.id + ' ' + op.id + ' ' + sch.join('; '));
    }
  }
  if (n) sessionsWith.push(s.id + ':' + n + (s.v29 ? '' : ':NOT-V29'));
}
say('v29Checks ' + checks);
say('v29Refs ' + refCount);
say('v29CheckProblems ' + checkProblems);
say('byKind ' + JSON.stringify(byKind));
say('sessions ' + sessionsWith.join(' '));
const uncovered = rel.V29_KINDS.filter((k) => !byKind[k]);
say('kinds-absent-from-plan ' + uncovered.join(','));

say('V29_BOUNDARIES ' + plan.V29_BOUNDARIES.length);
plan.V29_BOUNDARIES.forEach((b, i) => say('BOUNDARY ' + i + ' ' + b));

function quotedFrom(file, marker) {
  const t = fs.readFileSync(file, 'utf8');
  const i = t.indexOf(marker);
  if (i < 0) return [];
  const line = t.slice(i, t.indexOf('\n', i));
  return [...line.matchAll(/'([^']+)'/g)].map((m) => m[1]);
}
const launchPlans = [...common.PLANS, ...quotedFrom(H('launch_v29.mjs'), 'const PLANS = ')];
const freezePlans = [...common.PLANS, ...quotedFrom(H('make_freeze_v29.mjs'), 'const PLANS = ')];
const realOnlyLiteral = quotedFrom(H('launch_v29.mjs'), 'const V29_REAL_ONLY');
const planNames = Object.keys(plan.PLAN.plans);
say('plan-names ' + planNames.join(','));
say('launch-plans ' + launchPlans.join(','));
say('freeze-plans ' + freezePlans.join(','));
say('launch-plans-equal-freeze ' + (JSON.stringify(launchPlans) === JSON.stringify(freezePlans)));
say('real-only-literal ' + realOnlyLiteral.join(','));

const realOnlyFn = planNames.filter((n) => plan.realOnlyPlan(n));
say('realOnlyPlan ' + realOnlyFn.join(','));
const lit = new Set(realOnlyLiteral);
const fn = new Set(realOnlyFn);
say('literal-not-function ' + realOnlyLiteral.filter((n) => !fn.has(n)).join(','));
say('function-not-literal ' + realOnlyFn.filter((n) => !lit.has(n)).join(','));
const freezeCaptured = freezePlans.filter((p) => !p.startsWith('v29-'));
const freezeSkipped = freezePlans.filter((p) => p.startsWith('v29-'));
say('freeze-captures ' + freezeCaptured.join(','));
say('freeze-skips ' + freezeSkipped.join(','));
say('freeze-skip-equals-realOnly ' + (JSON.stringify([...freezeSkipped].sort()) === JSON.stringify([...realOnlyFn].sort())));
const capturedThatAreRealOnly = freezeCaptured.filter((p) => plan.realOnlyPlan(p));
say('captured-but-realOnly ' + capturedThatAreRealOnly.join(','));
const notCapturedNotRealOnly = planNames.filter((p) => !freezeCaptured.includes(p) && !plan.realOnlyPlan(p));
say('omitted-and-not-realOnly ' + notCapturedNotRealOnly.join(','));

const v29ids = new Set(Object.values(plan.PLAN.sessions).filter((s) => s.v29).map((s) => s.id));
for (const name of planNames) {
  for (const mode of ['fake', 'capture', 'real']) {
    const sessions = plan.sessionsFor(name, mode);
    const ops = plan.expectedOpsFor(name, mode);
    const commits = plan.commitOps(name);
    const commitOutside = commits.filter((k) => !sessions.some((s) => s.id === k.split(':')[0]));
    const v29ran = sessions.filter((s) => s.v29).map((s) => s.id);
    say(['MODE', name, mode, 'sessions', sessions.length, 'ops', ops.length, 'v29ran', v29ran.length, 'commits', commits.length, 'commitOutsideMode', commitOutside.length, commitOutside.slice(0, 8).join('|')].join(' '));
  }
}
say('v29-session-ids ' + [...v29ids].join(','));

function calls(file, names) {
  const t = fs.readFileSync(file, 'utf8').split(/\n/);
  const hits = [];
  t.forEach((line, i) => {
    if (names.some((n) => line.includes(n))) hits.push((i + 1) + ':' + line.trim());
  });
  return hits;
}
const names = ['sessionsFor', 'expectedOpsFor', 'realOnlyPlan', 'sessionsOf', 'commitOps', 'V29_BOUNDARIES'];
for (const f of ['run_v29.mjs', 'launch_v29.mjs', 'exitcheck_v29.mjs', 'make_freeze_v29.mjs', 'exec_v23.mjs']) {
  say('FILE ' + f);
  for (const h of calls(H(f), names)) say('  ' + h);
}

// Per-kind event-count assertions, taken from the judgeV29 switch text.
const src = fs.readFileSync(H('relations_v29_v1.mjs'), 'utf8').split(/\n/);
const start = src.findIndex((l) => l.includes('switch (check.kind)'));
const groups = [];
let cur = null;
for (let i = start + 1; i < src.length; i++) {
  const line = src[i];
  const m = /^    case '([^']+)':/.exec(line);
  if (m) {
    if (!cur) cur = { kinds: [], lines: [] };
    cur.kinds.push(m[1]);
    cur.lines.push({ n: i + 1, t: line });
    continue;
  }
  if (!cur) continue;
  cur.lines.push({ n: i + 1, t: line });
  if (line.trim() === 'break;' || line.includes('default:')) {
    if (line.includes('default:')) break;
    groups.push(cur);
    cur = null;
  }
}
for (const g of groups) {
  const interesting = g.lines.filter((l) => /length|events\(|exactly|>= 1|=== 0|=== 1|=== 2/.test(l.t));
  say('KIND ' + g.kinds.join('+'));
  if (!interesting.length) say('  (no length or events() assertion in the case)');
  for (const l of interesting) say('  ' + l.n + ':' + l.t.trim());
}

fs.mkdirSync(path.join(root, 'work/out'), { recursive: true });
fs.writeFileSync(path.join(root, 'work/out/static.txt'), lines.join('\n') + '\n');
