// Quantitative facts for the W1 / W3 / completion questions, plus the W10 plan shape.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const harness = path.resolve('work/harness');
const P = await import(pathToFileURL(path.join(harness, 'plan_v16.mjs')).href);
const R = await import(pathToFileURL(path.join(harness, 'relations_v29_v1.mjs')).href);

const lines = [];
const log = (s) => { lines.push(s); console.log(s); };

const problems = P.validatePlans();
log('validatePlans ' + problems.length);
for (const p of problems) log('PROBLEM ' + p);

const kinds = [...R.V29_KINDS];
const schema = Object.keys(R.V29_SCHEMA);
log('kinds ' + kinds.length + ' ' + kinds.join(','));
log('schema ' + schema.length + ' ' + schema.join(','));
log('kinds-not-schema ' + (kinds.filter((k) => !schema.includes(k)).join(',') || '(none)'));
log('schema-not-kinds ' + (schema.filter((k) => !kinds.includes(k)).join(',') || '(none)'));

let checks = 0;
let refs = 0;
let checkProblems = 0;
const kindCounts = {};
const flagCounts = { bindRows: 0, uiMatchClosed: 0, uiMatchOpen: 0, producerCountTrue: 0, producerCountFalse: 0 };
for (const s of Object.values(P.PLAN.sessions)) {
  for (const op of s.ops) {
    if (op.v29Check === undefined) continue;
    const list = Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check];
    for (const c of list) {
      checks += 1;
      kindCounts[c.kind] = (kindCounts[c.kind] || 0) + 1;
      refs += R.v29Refs(c).length;
      if (c.bindRows) flagCounts.bindRows += 1;
      if (c.kind === 'uiMatch' && c.closed === true) flagCounts.uiMatchClosed += 1;
      if (c.kind === 'uiMatch' && c.closed !== true) flagCounts.uiMatchOpen += 1;
      if (c.kind === 'producer' && c.count === true) flagCounts.producerCountTrue += 1;
      if (c.kind === 'producer' && c.count === false) flagCounts.producerCountFalse += 1;
    }
    checkProblems += P.v29CheckProblems(op, s, P.PLAN).length;
  }
}
log('v29Checks ' + checks);
log('refs ' + refs);
log('v29CheckProblems ' + checkProblems);
log('kindCounts ' + JSON.stringify(kindCounts));
log('kinds-absent-from-plan ' + (kinds.filter((k) => !kindCounts[k]).join(',') || '(none)'));
log('flags ' + JSON.stringify(flagCounts));

const launchSrc = fs.readFileSync(path.join(harness, 'launch_v29.mjs'), 'utf8');
const realOnly = Object.keys(P.PLAN.plans).filter((p) => P.realOnlyPlan(p)).sort();
log('launcher-has-V29_REAL_ONLY ' + /V29_REAL_ONLY/.test(launchSrc));
log('launcher-calls-realOnlyPlan ' + launchSrc.includes('realOnlyPlan'));
log('realOnlyPlan ' + JSON.stringify(realOnly));

for (const p of Object.keys(P.PLAN.plans)) {
  const fake = P.expectedOpsFor(p, 'fake');
  const real = P.expectedOpsFor(p, 'real');
  const outsideFake = P.commitOps(p).filter((k) => !fake.includes(k));
  const commitFakeOutside = P.commitOpsFor(p, 'fake').filter((k) => !fake.includes(k));
  const commitRealOutside = P.commitOpsFor(p, 'real').filter((k) => !real.includes(k));
  log(['MODE', p, 'fakeOps', fake.length, 'realOps', real.length, 'sessionsFake', P.sessionsFor(p, 'fake').length, 'sessionsReal', P.sessionsFor(p, 'real').length, 'commitAllOutsideFake', outsideFake.length, 'commitForOutsideFake', commitFakeOutside.length, 'commitForOutsideReal', commitRealOutside.length, 'realOnly', P.realOnlyPlan(p)].join(' '));
}

log('boundaries ' + JSON.stringify(P.V29_BOUNDARIES));
log('v29-persist ' + JSON.stringify(P.PLAN.plans['v29-persist']));

function count(file, re) {
  const s = fs.readFileSync(path.join(harness, file), 'utf8');
  return (s.match(re) || []).length;
}
log('exec-sessionsFor-calls ' + count('exec_v23.mjs', /sessionsFor\(/g));
log('exec-expectedOpsFor-calls ' + count('exec_v23.mjs', /expectedOpsFor\(/g));
log('exec-commitOpsFor-calls ' + count('exec_v23.mjs', /commitOpsFor\(/g));
log('exec-commitOps-bare ' + count('exec_v23.mjs', /(?<![\w])commitOps\(/g));
log('run-sessionsFor ' + fs.readFileSync(path.join(harness, 'run_v29.mjs'), 'utf8').includes('sessionsFor'));
log('run-expectedOpsFor ' + fs.readFileSync(path.join(harness, 'run_v29.mjs'), 'utf8').includes('expectedOpsFor'));
log('exit-sessionsFor ' + fs.readFileSync(path.join(harness, 'exitcheck_v29.mjs'), 'utf8').includes('sessionsFor'));
log('exit-expectedOpsFor ' + fs.readFileSync(path.join(harness, 'exitcheck_v29.mjs'), 'utf8').includes('expectedOpsFor'));
log('exit-boundaries-compare ' + fs.readFileSync(path.join(harness, 'exitcheck_v29.mjs'), 'utf8').includes('completion boundaries differ'));
log('freeze-sessionsFor ' + fs.readFileSync(path.join(harness, 'make_freeze_v29.mjs'), 'utf8').includes('sessionsFor'));
log('freeze-expectedOpsFor ' + fs.readFileSync(path.join(harness, 'make_freeze_v29.mjs'), 'utf8').includes('expectedOpsFor'));
log('freeze-realOnlyPlan ' + fs.readFileSync(path.join(harness, 'make_freeze_v29.mjs'), 'utf8').includes('realOnlyPlan'));
log('launch-expectedOpsFor ' + launchSrc.includes('expectedOpsFor'));
log('launch-sessionsFor ' + launchSrc.includes('sessionsFor'));

const rel = fs.readFileSync(path.join(harness, 'relations_v29_v1.mjs'), 'utf8');
log('producer-integer-both ' + rel.includes('Number.isInteger(a.calls61086a44) && Number.isInteger(b.calls61086a44)'));
log('producer-integer-literal ' + rel.includes('Number.isInteger(a.calls61086a44) && same([a.calls61086a44, b.calls61086a44], check.calls)'));
log('rowlabel-getstring ' + rel.includes('GetString of the 0x3D70 row label'));
log('uimatch-chooser-drawn ' + rel.includes('a chooser is drawn on both arms'));
log('uimatch-closed-both ' + rel.includes('the chooser closed on both arms'));
log('closed-menu ' + rel.includes("q.ui.pick === null && !!after && after.screen === 'menu'"));

const real = fs.readFileSync(path.join(harness, 'real_v25.mjs'), 'utf8');
log('real-rowLabels ' + real.includes('rowLabels'));
log('real-getstring ' + real.includes('0x610f56a6'));
log('real-table ' + real.includes('0x60322738'));

const ARROW = new Set(['up', 'down', 'left', 'right']);
function checksOf(op) {
  if (!op.v29Check) return [];
  return Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check];
}
function firstArrow(ops) {
  return ops.findIndex((o) => o.action === 'key' && ARROW.has(o.key));
}
function describe(id, want) {
  const ops = P.PLAN.sessions[id].ops;
  const arrow = firstArrow(ops);
  const before = arrow < 0 ? ops : ops.slice(0, arrow);
  const hits = [];
  before.forEach((o, i) => {
    for (const c of checksOf(o)) {
      if (want(c)) hits.push(o.id + '@' + i + ':' + c.kind + (c.closed ? ':closed' : '') + (c.value !== undefined ? ':v' + c.value : '') + (c.ref ? ':' + c.ref.session + '/' + c.ref.op : ''));
    }
  });
  log('EDGE ' + id + ' ops ' + ops.length + ' firstArrow ' + (arrow < 0 ? 'none' : ops[arrow].id + '@' + arrow) + ' pre ' + (hits.join(' | ') || '(none)'));
}
for (const id of ['v-q-edgem', ...P.V29_EDGE_ARMS.map((a) => 'v-q-edge-' + a[0])]) {
  describe(id, (c) => c.kind === 'mirrorByte' || c.kind === 'edgeMatch');
}
for (const id of ['v-k-edges', ...P.V29_EDGE_ARMS.map((a) => 'v-k-edge-' + a[0])]) {
  describe(id, (c) => c.kind === 'live' || c.kind === 'cells' || c.kind === 'mirrorByte' || c.kind === 'edgeMatch');
}

const sessionsMd = fs.readFileSync(path.resolve('ref/tasks/T30-v29-harness/v29/SESSIONS.md'), 'utf8');
const table = [];
for (const line of sessionsMd.split(/\n/)) {
  const m = /^\| `([^`]+)` \| [^|]+ \| ([^|]+) \| (\d+) \|/.exec(line);
  if (m) table.push({ id: m[1], plan: m[2].trim(), ops: Number(m[3]) });
}
let tableBad = 0;
for (const row of table) {
  const s = P.PLAN.sessions[row.id];
  const n = s ? s.ops.length : null;
  const plans = Object.entries(P.PLAN.plans).filter(([, list]) => list.includes(row.id)).map(([name]) => name);
  const ok = s && n === row.ops && plans.includes(row.plan);
  if (!ok) { tableBad += 1; log('SESSIONS-DIFF ' + row.id + ' doc ' + row.ops + ' ' + row.plan + ' code ' + n + ' ' + plans.join(',')); }
}
const codeIds = Object.keys(P.PLAN.sessions).filter((id) => id.startsWith('v-'));
const docIds = new Set(table.map((r) => r.id));
for (const id of codeIds) if (!docIds.has(id)) { tableBad += 1; log('SESSIONS-MISSING ' + id); }
log('sessions-table ' + table.length + ' code-v29 ' + codeIds.length + ' diffs ' + tableBad);

const planMd = fs.readFileSync(path.resolve('ref/tasks/T30-v29-harness/v29/PLAN.md'), 'utf8');
const acc = planMd.split('## Acceptance conditions')[1].split('## Review path')[0];
const orphanAt = acc.indexOf('R5 orphan');
const humanAt = acc.indexOf('R12 Human');
log('plan-acceptance-orphan-before-human ' + (orphanAt >= 0 && humanAt >= 0 && orphanAt < humanAt));
log('plan-still-to-add-producer ' + planMd.includes('Still to add:** the producer comparison'));
log('sessions-draft ' + sessionsMd.split('\n')[0]);
const head = fs.readFileSync('om-emu/.git/HEAD', 'utf8').trim();
log('om-emu-HEAD ' + head);
if (head.startsWith('ref:')) {
  const ref = head.slice(4).trim();
  log('om-emu-ref ' + ref + ' ' + fs.readFileSync(path.join('om-emu/.git', ref), 'utf8').trim());
}

fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/static.txt', lines.join('\n') + '\n');
