// Quantitative facts for the W1 / W3 / completion questions, plus the W12 plan shape.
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
const flagCounts = { bindRows: 0, uiMatchClosed: 0, uiMatchOpen: 0, producerCountTrue: 0, producerCountFalse: 0, closed: 0, closedRow: 0, closedSibling: 0, mirrorByte: 0 };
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
      if (c.kind === 'closed') flagCounts.closed += 1;
      if (c.kind === 'closed' && c.row === 'EVF Auto Switch') flagCounts.closedRow += 1;
      if (c.kind === 'closed' && c.sibling === 'Behavior when switched') flagCounts.closedSibling += 1;
      if (c.kind === 'mirrorByte') flagCounts.mirrorByte += 1;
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
log('closed-schema ' + JSON.stringify(R.V29_SCHEMA.closed));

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
const runSrc = fs.readFileSync(path.join(harness, 'run_v29.mjs'), 'utf8');
log('run-sessionsFor ' + runSrc.includes('sessionsFor'));
log('run-expectedOpsFor ' + runSrc.includes('expectedOpsFor'));
log('run-calls-runPlan ' + runSrc.includes('runPlan('));
const exitSrc = fs.readFileSync(path.join(harness, 'exitcheck_v29.mjs'), 'utf8');
log('exit-sessionsFor ' + exitSrc.includes('sessionsFor'));
log('exit-expectedOpsFor ' + exitSrc.includes('expectedOpsFor'));
log('exit-boundaries-compare ' + exitSrc.includes('completion boundaries differ'));
log('exit-run4 ' + exitSrc.includes('run-4 regression not run'));
const freezeSrc = fs.readFileSync(path.join(harness, 'make_freeze_v29.mjs'), 'utf8');
log('freeze-sessionsFor ' + freezeSrc.includes('sessionsFor'));
log('freeze-expectedOpsFor ' + freezeSrc.includes('expectedOpsFor'));
log('freeze-realOnlyPlan ' + freezeSrc.includes('realOnlyPlan'));
log('launch-expectedOpsFor ' + launchSrc.includes('expectedOpsFor'));
log('launch-sessionsFor ' + launchSrc.includes('sessionsFor'));
log('launch-V29_BOUNDARIES ' + launchSrc.includes('V29_BOUNDARIES'));

const rel = fs.readFileSync(path.join(harness, 'relations_v29_v1.mjs'), 'utf8');
const closedBody = rel.split("case 'closed':")[1].split("case 'titleBand':")[0];
log('closed-frame-64 ' + closedBody.includes("typeof q.ui.frame === 'string' && q.ui.frame.length === 64"));
log('closed-pick-null ' + closedBody.includes("q.ui.pick === null && !!after && after.screen === 'menu'"));
log('closed-highlight-eq ' + closedBody.includes('after.highlight === check.row'));
log('closed-sibling-texts ' + closedBody.includes('after.texts.includes(check.sibling)'));
log('closed-row-in-texts ' + closedBody.includes('includes(check.row)'));
log('closed-reads-ui-chooser ' + closedBody.includes('q.ui.chooser'));
log('bindRows-id-order ' + rel.includes('same(q.ui.rowLabels.map((x) => x.id), q.ui.rows)'));
log('uimatch-closed-picks ' + rel.includes('a.pick === null && b.pick === null'));
log('producer-integer-both ' + rel.includes('Number.isInteger(a.calls61086a44) && Number.isInteger(b.calls61086a44)'));
log('producer-integer-literal ' + rel.includes('Number.isInteger(a.calls61086a44) && same([a.calls61086a44, b.calls61086a44], check.calls)'));

const real = fs.readFileSync(path.join(harness, 'real_v25.mjs'), 'utf8');
log('real-rowLabels-only-3d70 ' + real.includes('if (rows && rows.includes(0x3d70)) { rowLabels = []'));
log('real-screenText-texts ' + real.includes('state.texts = v.texts || []; state.highlight = v.highlight || null'));
log('real-frame-sha ' + real.includes("createHash('sha256')"));
log('real-pick-null-when-no-frame ' + real.includes('let pick = null'));

const session = fs.readFileSync(path.join(harness, 'session_v6.mjs'), 'utf8');
log('screen-highlight-from-list-cursor ' + session.includes('highlight = listed.rows[listed.cursor].text'));

const testSrc = fs.readFileSync(path.join(harness, 'test_v30.mjs'), 'utf8');
log('test-fns ' + (testSrc.match(/^t\(/gm) || []).length);
log('test-ambiguous ' + testSrc.includes('a drawn chooser with an ambiguous pick (no list highlight) passed'));
log('test-sibling-missing ' + testSrc.includes('closure without the sibling row passed'));
log('test-wrong-order ' + testSrc.includes('row records with the same ids in the wrong order passed'));
log('test-drawn-pick ' + testSrc.includes('closure with a chooser drawn passed'));
log('test-missing-count ' + testSrc.includes('a missing control count passed'));

const ARROW = new Set(['up', 'down', 'left', 'right']);
function checksOf(op) {
  if (!op.v29Check) return [];
  return Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check];
}
function summarize(c) {
  const bits = [c.kind];
  if (c.closed) bits.push('closed');
  if (c.row) bits.push('row=' + c.row);
  if (c.sibling) bits.push('sib=' + c.sibling);
  if (c.value !== undefined) bits.push('v' + c.value);
  if (c.key) bits.push(c.key + '[' + c.index + ']=' + c.value);
  if (c.offset !== undefined) bits.push('off' + c.offset + '=' + c.value);
  if (c.ref) bits.push(c.ref.session + '/' + c.ref.op);
  if (c.screenText) bits.push('screenText');
  return bits.join(':');
}
for (const id of ['v-k-edges', ...P.V29_EDGE_ARMS.map((a) => 'v-k-edge-' + a[0])]) {
  const ops = P.PLAN.sessions[id].ops;
  const start = ops.findIndex((o) => o.id.endsWith('-start'));
  const nextArrow = ops.findIndex((o, i) => i > start && o.action === 'key' && ARROW.has(o.key));
  const before = ops.slice(Math.max(0, start - 8), start).map((o) => o.id + ':' + o.action + (o.key ? ':' + o.key : ''));
  const checks = start < 0 ? [] : checksOf(ops[start]).map(summarize);
  log('START ' + id + ' start ' + (start < 0 ? 'none' : ops[start].id + '@' + start) + ' nextArrow ' + (nextArrow < 0 ? 'none' : ops[nextArrow].id + '@' + nextArrow) + ' checks ' + (checks.join(' | ') || '(none)') + ' before ' + before.join(','));
}
for (const id of ['v-q-edgem', ...P.V29_EDGE_ARMS.map((a) => 'v-q-edge-' + a[0])]) {
  const ops = P.PLAN.sessions[id].ops;
  const af = ops.find((o) => o.id.endsWith('-afon-down'));
  log('CAND ' + id + ' ' + (af ? af.id : 'none') + ' ' + (af ? checksOf(af).map(summarize).join(' | ') : ''));
}
for (const id of ['v-k-evf', 'v-p-row', 'v-p-row-map']) {
  const ops = P.PLAN.sessions[id].ops;
  for (const o of ops) {
    if (!/-evf-ok-up$|-evf-ok2-up$/.test(o.id)) continue;
    log('EVF ' + id + ' ' + o.id + ' screenText ' + !!o.screenText + ' ' + checksOf(o).map((c) => JSON.stringify(c)).join(' || '));
  }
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
log('sessions-header ' + JSON.stringify(sessionsMd.split('\n')[0]));
log('sessions-w11 ' + sessionsMd.split('\n')[0].includes('W11'));
log('sessions-w12 ' + sessionsMd.split('\n')[0].includes('W12'));

const boundSection = sessionsMd.split('## Boundaries')[1].split('## Requirements')[0];
const docBounds = boundSection.split('\n').map((l) => l.replace(/^- /, '').trim()).filter((l) => l.startsWith('BOUNDARY') || l.startsWith('OPEN'));
log('sessions-boundaries-equal ' + (JSON.stringify(docBounds) === JSON.stringify(P.V29_BOUNDARIES)));
log('sessions-boundary-count ' + docBounds.length);
log('sessions-real-release ' + sessionsMd.includes('A real release (its key was pressed) needs the release code at the sendEvent wrapper.'));
log('sessions-orphan-absence ' + sessionsMd.includes('An orphan release (its key was not pressed) needs the absence of that code, and is a BOUNDARY'));
log('sessions-r9-unlinked ' + sessionsMd.includes('an unlinked own-point move'));
log('sessions-producer-pair ' + sessionsMd.includes('where the pair is `[0, 1]`'));
log('sessions-c2 ' + sessionsMd.includes('V29_V3SEED'));
log('sessions-r13-stock ' + sessionsMd.includes('Genuine stock (`v-k-reg`)'));
log('sessions-r13-k2 ' + sessionsMd.includes('K2 (`v-k2-reg`)'));
log('sessions-r13-record-ids ' + sessionsMd.includes('record ids equal to the displayed rows'));
log('sessions-436 ' + sessionsMd.includes('436-row'));
log('sessions-15 ' + sessionsMd.includes('all 15 real plans'));

const planMd = fs.readFileSync(path.resolve('ref/tasks/T30-v29-harness/v29/PLAN.md'), 'utf8');
const acc = planMd.split('## Acceptance conditions')[1].split('## Review path')[0];
const names = ['R5 drops', 'R12', 'R5 orphan', 'R4', 'R7'];
const positions = names.map((n) => acc.indexOf(n));
log('plan-acceptance-positions ' + JSON.stringify(positions));
log('plan-acceptance-order-matches ' + positions.every((n, i) => n >= 0 && (i === 0 || n > positions[i - 1])));
for (const b of P.V29_BOUNDARIES) log('plan-contains-boundary ' + acc.includes(b.slice(0, 24)) + ' ' + b.slice(0, 40));
log('plan-old-still-to-add ' + planMd.includes('Still to add'));
log('plan-old-link-on-witness ' + planMd.includes('with the link On and standard All'));
log('plan-old-single-stock ' + planMd.includes('The genuine stock image (no hook, no row) is compared with the candidate.'));
log('plan-r5-orphan-boundary ' + planMd.includes('Orphan release: BOUNDARY.'));
log('plan-r5-unpressed ' + planMd.includes('up edge of an unpressed key'));
log('plan-r9-unlinked ' + planMd.includes('An unlinked held Right moves the own point to 404'));
log('plan-r12-pair ' + planMd.includes('where the pair is the literal `[0, 1]`'));
log('plan-r13-extras ' + planMd.includes("the extra texts are exactly the added rows' label texts"));
log('plan-436 ' + planMd.includes('436 rows'));
log('plan-nine-v29 ' + planMd.includes('v29-reg'));
log('plan-six-original ' + acc.includes('The six original T15 reproduction plans'));
log('plan-nine-names ' + (acc.includes('v29-holds') && acc.includes('v29-reg')));

const head = fs.readFileSync('om-emu/.git/HEAD', 'utf8').trim();
log('om-emu-HEAD ' + head);
if (head.startsWith('ref:')) {
  const ref = head.slice(4).trim();
  log('om-emu-ref ' + ref + ' ' + fs.readFileSync(path.join('om-emu/.git', ref), 'utf8').trim());
}

fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/static.txt', lines.join('\n') + '\n');
