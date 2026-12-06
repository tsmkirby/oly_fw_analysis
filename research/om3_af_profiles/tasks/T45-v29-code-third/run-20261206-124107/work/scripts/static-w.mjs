// Quantitative facts for the W1 / W3 / completion questions. Prints one record per line.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const harness = path.resolve('work/harness');
const P = await import(pathToFileURL(path.join(harness, 'plan_v16.mjs')).href);
const R = await import(pathToFileURL(path.join(harness, 'relations_v29_v1.mjs')).href);

const problems = P.validatePlans();
console.log('validatePlans ' + problems.length);
for (const p of problems) console.log('PROBLEM ' + p);

const kinds = [...R.V29_KINDS];
const schema = Object.keys(R.V29_SCHEMA);
console.log('kinds ' + kinds.length + ' ' + kinds.join(','));
console.log('schema ' + schema.length + ' ' + schema.join(','));
console.log('kinds-not-schema ' + (kinds.filter((k) => !schema.includes(k)).join(',') || '(none)'));
console.log('schema-not-kinds ' + (schema.filter((k) => !kinds.includes(k)).join(',') || '(none)'));

let checks = 0;
let refs = 0;
let checkProblems = 0;
const kindCounts = {};
for (const s of Object.values(P.PLAN.sessions)) {
  for (const op of s.ops) {
    if (op.v29Check === undefined) continue;
    const list = Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check];
    for (const c of list) {
      checks += 1;
      kindCounts[c.kind] = (kindCounts[c.kind] || 0) + 1;
      refs += R.v29Refs(c).length;
    }
    checkProblems += P.v29CheckProblems(op, s, P.PLAN).length;
  }
}
console.log('v29Checks ' + checks);
console.log('refs ' + refs);
console.log('v29CheckProblems ' + checkProblems);
console.log('kindCounts ' + JSON.stringify(kindCounts));
console.log('kinds-absent-from-plan ' + (kinds.filter((k) => !kindCounts[k]).join(',') || '(none)'));

const launchSrc = fs.readFileSync(path.join(harness, 'launch_v29.mjs'), 'utf8');
const m = /const V29_REAL_ONLY = (\[[^\]]*\]);/.exec(launchSrc);
const listed = JSON.parse(m[1].split("'").join('"')).sort();
const realOnly = Object.keys(P.PLAN.plans).filter((p) => P.realOnlyPlan(p)).sort();
console.log('literal ' + JSON.stringify(listed));
console.log('realOnlyPlan ' + JSON.stringify(realOnly));
console.log('literal-equals-function ' + (JSON.stringify(listed) === JSON.stringify(realOnly)));

for (const p of Object.keys(P.PLAN.plans)) {
  const fake = P.expectedOpsFor(p, 'fake');
  const real = P.expectedOpsFor(p, 'real');
  const outsideFake = P.commitOps(p).filter((k) => !fake.includes(k));
  const commitFakeOutside = P.commitOpsFor(p, 'fake').filter((k) => !fake.includes(k));
  const commitRealOutside = P.commitOpsFor(p, 'real').filter((k) => !real.includes(k));
  console.log(['MODE', p, 'fakeOps', fake.length, 'realOps', real.length, 'sessionsFake', P.sessionsFor(p, 'fake').length, 'sessionsReal', P.sessionsFor(p, 'real').length, 'commitAllOutsideFake', outsideFake.length, 'commitForOutsideFake', commitFakeOutside.length, 'commitForOutsideReal', commitRealOutside.length, 'realOnly', P.realOnlyPlan(p)].join(' '));
}

console.log('boundaries ' + JSON.stringify(P.V29_BOUNDARIES));
console.log('v29-persist ' + JSON.stringify(P.PLAN.plans['v29-persist']));

function count(file, re) {
  const s = fs.readFileSync(path.join(harness, file), 'utf8');
  return (s.match(re) || []).length;
}
console.log('exec-sessionsFor-calls ' + count('exec_v23.mjs', /sessionsFor\(/g));
console.log('exec-expectedOpsFor-calls ' + count('exec_v23.mjs', /expectedOpsFor\(/g));
console.log('exec-commitOpsFor-calls ' + count('exec_v23.mjs', /commitOpsFor\(/g));
console.log('exec-commitOps-calls ' + count('exec_v23.mjs', /commitOps\(/g));
console.log('run-sessionsFor ' + fs.readFileSync(path.join(harness, 'run_v29.mjs'), 'utf8').includes('sessionsFor'));
console.log('run-expectedOpsFor ' + fs.readFileSync(path.join(harness, 'run_v29.mjs'), 'utf8').includes('expectedOpsFor'));
console.log('exit-sessionsFor ' + fs.readFileSync(path.join(harness, 'exitcheck_v29.mjs'), 'utf8').includes('sessionsFor'));
console.log('exit-expectedOpsFor ' + fs.readFileSync(path.join(harness, 'exitcheck_v29.mjs'), 'utf8').includes('expectedOpsFor'));
console.log('exit-boundaries-compare ' + fs.readFileSync(path.join(harness, 'exitcheck_v29.mjs'), 'utf8').includes('completion boundaries differ'));
console.log('freeze-sessionsFor ' + fs.readFileSync(path.join(harness, 'make_freeze_v29.mjs'), 'utf8').includes('sessionsFor'));
console.log('freeze-expectedOpsFor ' + fs.readFileSync(path.join(harness, 'make_freeze_v29.mjs'), 'utf8').includes('expectedOpsFor'));
console.log('freeze-realOnlyPlan ' + fs.readFileSync(path.join(harness, 'make_freeze_v29.mjs'), 'utf8').includes('realOnlyPlan'));
console.log('launch-expectedOpsFor ' + launchSrc.includes('expectedOpsFor'));
console.log('launch-sessionsFor ' + launchSrc.includes('sessionsFor'));
