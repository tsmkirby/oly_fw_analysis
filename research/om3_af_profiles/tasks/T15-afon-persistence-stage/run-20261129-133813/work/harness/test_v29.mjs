// T15 unit and boundary tests, v29 (T15 v28, tasks/T15-afon-persistence-stage/decision-owner-art.md: relations_t15_v10
// records the art control-trace non-vacuity rule as a BOUNDARY; exec_v22; module names moved to v28; the versioned
// tests keep testing their own modules). From test_v28:
// T15 unit and boundary tests, v28 (T15 v27, tasks/T15-afon-persistence-stage/decision-run9.md: exec_v21 keeps the art
// frame hash, the session rows and the refresh bytes in memory; session_v5 and real_v24 supply them; module names moved
// to v27; the versioned tests keep testing their own modules). From test_v27:
// T15 unit and boundary tests, v27 (T15 v26, tasks/T15-afon-persistence-stage/decision-run8.md: plan_v15 restores
// p-b-save's live pair cells to the K2 control's values before the save; exec_v20 reads a session value source; module
// names moved to v26; the versioned tests keep testing their own modules). From test_v26:
// T15 unit and boundary tests, v26 (T15 v25, tasks/T15n-editor-5871-source/decision.md: afon_hooks_v14 passes 0x5a11
// through in MODE 1; plan_v14 gives p-b-save's editor exit the stock custom selection's availability and step; module
// names moved to v25; the versioned tests keep testing their own modules). From test_v25:
// T15 unit and boundary tests, v25 (T15 v24, tasks/T15-afon-persistence-stage/decision-code-v23.md: seekTitle is
// Left-only with checked bounds in the plan and the gate; module names moved to v24; the versioned tests keep testing their own modules).
// From test_v24:
// T15 unit and boundary tests, v24 (T15 v23, tasks/T15g-save-path-after-reset/decision.md: saveOps reaches 2.AF by
// a bounded page-title seek, navtitle_v1; fake fault seekMiss; module names moved to v23; the versioned tests keep testing their own modules).
// From test_v23:
// T15 unit and boundary tests, v23 (T15 v22, decision-code-v21: resetKept takes the witness from <p>-rs-row and
// requires complete snapshots; fake fault resetEarly; module names moved to v22; the versioned tests keep testing their own modules).
// From test_v22:
// T15 unit and boundary tests, v22 (T15 v21, tasks/T15f-reset-effect-control/decision-owner.md: the reset keeps the
// AF-ON profile; resetKept; fake reset faults; module names moved to v21; the versioned tests keep testing their own modules).
// From test_v21:
// T15 unit and boundary tests, v21 (T15 v20, decision-run4: the reset enters Reset/Initialize Settings; the toy menu
// nests Initialize All Settings; module names moved to v20; the versioned tests keep testing their own modules).
// From test_v20:
// T15 unit and boundary tests, v20 (T15 v19: code review run-20261128-091539-review corrections 1-2: the 32-bit
// witness capture and work in sealed reproduction; module names moved to v19; the versioned tests keep testing their
// own modules). From test_v19:
// T15 unit and boundary tests, v19 (T15 v18, T15d: the C1 witness is the working-copy cell 0x8b54[163]; module names
// moved to v18; the versioned tests keep testing their own modules). From test_v18:
// T15 unit and boundary tests, v18: test-only round (code review run-20261125-190839-review correction 1): the armed
// B sequence through the deferred store on the real afon_hooks_v13. The production modules are v17's. From v17:
// T15 unit and boundary tests, v17 (code review run-20261125-185744-review corrections 1-2: afon_hooks_v13 restores a
// pending working-copy snapshot after a raw MODE clear; module names moved to v17; the v15 and v16 tests keep testing
// their own modules). From v16:
// T15 unit and boundary tests, v16 (T15c: afon_hooks_v12 seeds the editor's working-copy cells at the entry and
// restores stock at the exit; p-b-save store comparison; module names moved to v16; the v15 tests keep testing the v15
// modules). From v15:
// T15 unit and boundary tests, v15 (T15b: afon_hooks_v11 working-copy restore at the editor exit; store comparison
// allows M offset 4 by the owner decision; module names moved to v15). From v14:
// T15 unit and boundary tests, v14 (code review run-20261125-141019-review corrections 1-5: edge health, run-4 late-return
// rows, final save screen, C1 checks after Assign and Recall, the NVRAM host fold and the missing negative cases; module
// names moved to v14). From v13:
// T15 unit and boundary tests, v13 (persistence stage: codec v3, afon_hooks_v10, session_v3, real_v10, gate_v4, plan_v3,
// exec_v7, expect_v2, relations_t15_v1, fake_v6, run_v13, exitcheck_v13, launch_v13, make_freeze_v13, run4_v1; the v12
// tests are kept with the module names moved to v13).
// T13d unit and boundary tests, v12 (v12: afon_hooks_v9 local getter finish, refresh_v5 'frame' category, real_v9,
// exec_v6; T13h decision, owner decision "Record, don't fail"; the controlled lab's HLE object is shared, as in OM-Emu).
// From v11 (v11: relations_v4 takeover/held owner-2 records, exec_v5, fake_v5, real mode
// forbids fake loads; owner decision "Behave like stock"; v10 withdrawn). From v9 (v9: real_v7 keeps actual shot times and logs late returns; review
// run-20261121-085859-review). From v8 (real_v6 settle loop predicts the boundary shot time; T13d run
// run-20261121-083634). From v7 (v7: real_v5 wrappers forward registration arguments; the accepted hook and
// recorder run in a controlled lab; code review run-20261121-081725-review). From v6 (real_v4 passive device sample and entry-time getter separation, on the
// T13c audit). From v4 (v4: run-results review run-20261120-231437-review corrections 1-3). From v3 (code review run-20261120-223058-review corrections 1-2). From v2 (design_v2 §6; design review corrections 1-6; code review
// run-20261120-221318-review corrections 1-7). Pure Node; never starts the emulator.
//   node26 work/harness/test_v29.mjs <run-name>        scratch: work/test-scratch/<run-name> (kept under work/)
// Pure tests run against this harness. Launcher tests copy work/harness into <scratch-dir>/ws, add a 'ref'
// junction to the research tree, build a minimal freeze there with make_freeze_v28.mjs --minimal, and launch.
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { outPaths, sha256, validateTag } from './common_v1.mjs';
import { reproduce, rowKey } from './expect_v3.mjs';
import { checkCompletion, checkEntries, checkRefreshFile, readInventory } from './exitcheck_v28.mjs';
import { createFakeAdapter, fakeRefs } from './fake_v18.mjs';
import { evaluateT11, loadT11 } from './fixture_t11_v2.mjs';
import { readGrants, reverify, verifyFreeze } from './freeze_v1.mjs';
import { classifyCommit, createGate, guardDelivery } from './gate_v16.mjs';
import { FS_CLASSES, PROMISES_CLASSES, unclassified } from './inventory_v3.mjs';
import { createPoseGate } from './predicates_v3.mjs';
import { installRefresh } from './refresh_v5.mjs';
import { runPlan } from './exec_v22.mjs';
import { PLAN, commitOps, expectedOps, validatePlans } from './plan_v15.mjs';
import { AFON_PRESS_REFERENCE, PRESS_REFERENCES, createJudge, judgeDisplayEdge, displayWant } from './relations_v4.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WS = path.resolve(HERE, '..', '..');
const NODE = process.execPath;
const runName = process.argv[2];
if (!runName || !/^[a-z0-9][a-z0-9-]{0,40}$/.test(runName)) { console.error('usage: test_v29.mjs <run-name>'); process.exit(2); }
const SCRATCH = path.join(WS, 'work', 'test-scratch', runName);
if (fs.existsSync(SCRATCH)) { console.error('scratch directory exists: ' + SCRATCH); process.exit(2); }
fs.mkdirSync(SCRATCH, { recursive: true });

const results = [];
// v13: files in subdirectories (fixtures/) are fingerprinted too, by their relative path.
const FINGERPRINTS = Object.fromEntries(fs.readdirSync(HERE, { recursive: true }).map((f) => f.split(path.sep).join('/')).filter((f) => fs.statSync(path.join(HERE, f)).isFile()).sort().map((f) => [f, sha256(fs.readFileSync(path.join(HERE, f)))]));
const FIXTURE_INPUTS = ['identity-t11-v10.jsonl', 'identity-t11-v10.json'].map((f) => {
  const p = path.join(WS, 'ref', 'analysis', 'button-af', 'readiness', 't11-afon-acceptance-harness', 'out', f);
  return { path: 'ref/analysis/button-af/readiness/t11-afon-acceptance-harness/out/' + f, sha256: sha256(fs.readFileSync(p)) };
});
const tests = [];
const t = (name, fn) => tests.push({ name, fn });
const assert = (cond, msg) => { if (!cond) throw new Error(msg || 'assertion failed'); };
const fails = async (fn, re) => {
  try { await fn(); } catch (e) { if (re && !re.test(String(e.message))) throw new Error('wrong failure: ' + e.message); return String(e.message); }
  throw new Error('expected a failure' + (re ? ' matching ' + re : ''));
};

// ---------------- pure tests ----------------
let fakeIdentity = null;
const runFake = async (planName, faults, identity, outName) => {
  const out = path.join(SCRATCH, 'pure', outName || (planName + '-' + Object.keys(faults || {}).join('-')));
  fs.mkdirSync(out, { recursive: true });
  return runPlan({ planName, mode: 'fake', planSha: 'plan-sha-test', freezeSha: null, adapter: createFakeAdapter(faults || {}), refs: fakeRefs(), outDir: out, identity });
};

t('relations on the retained T11 identity-v10 emulator records', () => {
  const { judge, evaluated } = evaluateT11(loadT11());
  const bad = judge.out.filter((x) => !x.ok);
  assert(evaluated === 80, 'evaluated ' + evaluated);
  assert(judge.out.length > 500, 'relations ' + judge.out.length);
  assert(bad.length === 0, JSON.stringify(bad.slice(0, 3)));
  return { evaluated, relations: judge.out.length };
});

t('T11 records: a wrong AF-ON press byte fails the named press reference', () => {
  const { judge } = evaluateT11(loadT11(), (id, s) => { if (id === 'candidate-af-down') s.target[0] ^= 1; return s; });
  const bad = judge.out.filter((x) => !x.ok);
  assert(bad.some((x) => x.op === 'candidate-af-down' && x.field === 'target' && x.source.includes('[' + AFON_PRESS_REFERENCE + ']')), JSON.stringify(bad));
  return { failed: bad.map((x) => x.op + ':' + x.field) };
});

t('correction 1: pose-after-edit compares all live cells with K2 and keeps the candidate mirror on its own source', () => {
  const t11 = loadT11();
  const cand = t11.lines.find((l) => l.id === 'candidate-pose-after-edit').actual;
  const k2 = t11.lines.find((l) => l.id === 'k2-pose-after-edit').actual;
  assert(cand.seals.mirror !== k2.seals.mirror, 'fixture mirrors differ by role');
  const ok = evaluateT11(t11).judge.out.filter((x) => x.op === 'candidate-pose-after-edit');
  assert(ok.every((x) => x.ok) && ok.some((x) => x.field === 'half' && x.source.includes('all-live-cells')), JSON.stringify(ok));
  assert(ok.some((x) => x.field === 'mirror' && x.source === 'ref:k1e:p-menu:half->mirror'), 'mirror source');
  const bad = evaluateT11(t11, (id, s) => { if (id === 'candidate-pose-after-edit') s.half.k5962[3] += 1; return s; }).judge.out.filter((x) => !x.ok);
  assert(bad.some((x) => x.field === 'half'), 'non-bank cell change must fail');
  return { relations: ok.length };
});

t('the AF-ON press reference is named in one place', () => {
  assert(PLAN.pressReference === AFON_PRESS_REFERENCE && PRESS_REFERENCES[AFON_PRESS_REFERENCE], 'reference');
  const code = fs.readFileSync(path.join(HERE, 'relations_v4.mjs'), 'utf8').split('\n').filter((l) => !l.trim().startsWith('//')).join('\n');
  assert((code.match(/'k1e-s1-down-halfTarget'/g) || []).length === 2, 'defined once and selected once');
  for (const f of ['exec_v22.mjs', 'gate_v16.mjs', 'expect_v3.mjs', 'fake_v18.mjs', 'real_v24.mjs']) {
    assert(!fs.readFileSync(path.join(HERE, f), 'utf8').includes('k1e-s1-down-halfTarget'), 'reference literal in ' + f);
  }
});

t('plan validator accepts the plans and rejects functions, getters, symbols and unknown keys', () => {
  assert(validatePlans().length === 0, validatePlans().join('; '));
  const clone = () => structuredClone(PLAN);
  const p1 = clone(); p1.sessions.k1e.ops[0].run = () => 1;
  const p2 = clone(); Object.defineProperty(p2.sessions.k2.ops[0], 'idleMs', { get: () => 0, enumerable: true });
  const p3 = clone(); p3.sessions.zk1e.ops[0][Symbol('x')] = 1;
  const p4 = clone(); p4.sessions.zcand.ops[0].extra = 1;
  const p5 = clone(); p5.sessions.k1e.ops.push({ ...p5.sessions.k1e.ops[0] });
  const r = [p1, p2, p3, p4, p5].map((p) => validatePlans(p));
  assert(r[0].some((x) => /function/.test(x)), 'function');
  assert(r[1].some((x) => /accessor/.test(x)), 'getter');
  assert(r[2].some((x) => /symbol/.test(x)), 'symbol');
  assert(r[3].some((x) => /unknown key extra/.test(x)), 'unknown key');
  assert(r[4].some((x) => /duplicate/.test(x)), 'duplicate');
  return { identity: expectedOps('identity').length, commits: commitOps('identity').length };
});

t('correction 5: bring-up is five operations and focus-arg stays separate, in setup_v2 order', () => {
  const ids = PLAN.sessions.k1e.ops.slice(0, 9).map((o) => o.setup);
  assert(JSON.stringify(ids) === JSON.stringify(['init-6071181e', 'init-608fe1b0', 'init-609df7e4', 'take-focus-act', 'take-focus-settle', 'lever', 'focus-arg', 'focus-289', 'focus-1712']), ids.join(','));
  for (const s of Object.values(PLAN.sessions)) assert(s.ops.filter((o) => o.setup === 'focus-arg').length === 1, s.id);
});

t('six plans end to end on the fake through the common implementation', async () => {
  const id = await runFake('identity', {}, null, 'identity');
  assert(id.ok && id.executed.length === expectedOps('identity').length, 'identity');
  fakeIdentity = JSON.parse(fs.readFileSync(path.join(SCRATCH, 'pure', 'identity', 'identity.json'), 'utf8'));
  const counts = { identity: id.executed.length };
  for (const p of ['proof', 'display-a', 'display-b', 'display-k2', 'display-k1']) {
    const c = await runFake(p, {}, fakeIdentity, p);
    assert(c.ok && c.reproduction.evaluated === expectedOps(p).length, p);
    counts[p] = c.executed.length;
  }
  return counts;
});

t('identity pass: faults fail on behaviour relations alone', async () => {
  const msgs = {};
  msgs.press = await fails(() => runFake('identity', { pressByte: 6 }), /relation target/);
  msgs.readBank = await fails(() => runFake('identity', { readBank: 3 }), /relation readBank/);
  msgs.poseLeak = await fails(() => runFake('identity', { poseLeak: 1 }), /poseWatch/);
  msgs.writer = await fails(() => runFake('identity', { writerExtra: 1 }), /writer calls/);
  msgs.subject = await fails(() => runFake('identity', { subject: 1 }), /subject/);
  return Object.fromEntries(Object.entries(msgs).map(([k, v]) => [k, v.slice(0, 90)]));
});

t('proof: wrong value, changed unexpected field, absent field and identity title each fail', async () => {
  const m = {};
  m.wrong = await fails(() => runFake('proof', { pressByte: 4 }, fakeIdentity), /differs from the sealed identity row/);
  m.drift = await fails(() => runFake('display-a', { frameDrift: 1 }, fakeIdentity), /frame/);
  m.absent = await fails(() => runFake('proof', { dropField: 'k2-k2-af-down' }, fakeIdentity), /field edge absent/);
  m.title = await fails(() => runFake('proof', { title: 1 }, fakeIdentity), /identity title/);
  m.link = await fails(() => runFake('proof', { loseLink: 1 }, fakeIdentity), /links/);
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.slice(0, 90)]));
});

t('preservation rule: a field the identity pass preserved must not change', () => {
  const state = (owner) => ({ slots: [], mirror71: [], sizeRecord: [], flag: 0, target: [], halfTarget: [], owner, subject: 0, poseWord: 1, screen: 's', edge: {}, readBank: null, frame: null });
  const sealed = { before: state(5), after: state(5), ident: null };
  const r = reproduce(sealed, { before: state(5), after: state(6), commit: false });
  assert(r.problems.some((p) => /owner changed where the identity pass preserved it/.test(p)), r.problems.join('; '));
  assert(r.fields.owner === 'sealed+preserve', 'source map');
});

t('static missing row: identity coverage refuses before any session (zero deliveries)', async () => {
  const id = structuredClone(fakeIdentity);
  delete id.rows[rowKey('plan-sha-test', 'candidate', 'candidate-af-down')];
  let delivered = 0;
  const adapter = { runSession: async () => { delivered += 1; } };
  const msg = await fails(() => runPlan({ planName: 'proof', mode: 'fake', planSha: 'plan-sha-test', freezeSha: null, adapter, refs: fakeRefs(), outDir: fs.mkdtempSync(path.join(SCRATCH, 'cov-')), identity: id }), /identity coverage refused/);
  assert(delivered === 0, 'session started');
  return { msg: msg.slice(0, 80) };
});

t('dynamic missing row: the gate refuses a commit with zero deliveries; unmarked commit keys are classified', async () => {
  const calls = [];
  const deliver = new Proxy({}, { get: (_t, k) => (...a) => { calls.push([k, ...a]); } });
  const gate = createGate('s', deliver, {
    capture: () => ({}), frame: () => null, idle: () => {}, settleWindow: async () => null, identityNow: () => ({}),
    presence: () => ({ ok: false, problems: ['no row'] }), requireFrame: () => false,
  });
  await fails(() => gate.perform({ id: 'x', action: 'key', key: 'ok', dir: 'down', idleMs: 0 }), /refused before delivery/);
  assert(calls.length === 0 && gate.deliveries() === 0 && gate.refused() === 1, 'delivered');
  for (const key of ['ok', 'menu', 'afon', 's1']) assert(classifyCommit({ action: 'key', key }), key);
  for (const op of [{ action: 'key', key: 'up' }, { action: 'dial' }, { action: 'set', key: 'ok' }]) assert(!classifyCommit(op), JSON.stringify(op));
});

t('identity is read after the input and its settle', async () => {
  const order = [];
  const gate = createGate('s', { key: () => order.push('deliver') }, {
    capture: (_f, _o, when) => { order.push('capture-' + when); return {}; }, frame: () => null, idle: () => order.push('idle'),
    settleWindow: async () => null, identityNow: () => { order.push('identity'); return {}; }, presence: () => ({ ok: true, problems: [] }), requireFrame: () => false,
  });
  await gate.perform({ id: 'x', action: 'key', key: 's1', dir: 'up', idleMs: 400 });
  assert(JSON.stringify(order) === JSON.stringify(['capture-before', 'deliver', 'idle', 'identity', 'capture-after']), order.join(','));
});

t('correction 6: raw delivery wrappers refuse outside the gate', async () => {
  let delivering = false;
  const obj = { key: () => 'k', dial_input: () => 'd', inject: () => 'i', g4_set: () => 'g', set: () => 's', switch_input: () => 'w' };
  const raw = guardDelivery(obj, Object.keys(obj), () => delivering, 'session');
  for (const name of Object.keys(obj)) {
    await fails(() => obj[name](), new RegExp('raw session.' + name + ' outside the gate'));
    delivering = true; assert(obj[name]() === raw[name](), name); delivering = false;
  }
  let fakeRaw = null;
  const spec = PLAN.sessions.k1e;
  await createFakeAdapter().runSession(spec, async ({ observe }) => { fakeRaw = observe.guarded; }, { presence: () => ({ ok: true, problems: [] }), refs: fakeRefs() });
  await fails(() => fakeRaw.key('ok', 'down'), /outside the gate/);
});

t('deleting an identity-bearing operation removes it from execution and coverage together', () => {
  const p = structuredClone(PLAN);
  const ops = p.sessions.candidate.ops;
  const at = ops.findIndex((o) => o.id === 'candidate-af-down');
  ops.splice(at, 1);
  assert(!expectedOps('proof', p).includes('candidate:candidate-af-down'), 'execution');
  assert(!commitOps('proof', p).includes('candidate:candidate-af-down'), 'coverage');
  assert(expectedOps('proof', p).length === expectedOps('proof').length - 1, 'one fewer');
});

t('custom zone is reached and judged', () => {
  const log = fs.readFileSync(path.join(SCRATCH, 'pure', 'identity', 'log.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const press = log.find((r) => r.id === 'zcand-custom-af-down');
  assert(press && press.pass && press.sourceMap.relations.some((x) => x.source === 'ref:zk1e:custom:s1-down:target'), 'custom press');
  const rel = log.find((r) => r.id === 'zcand-custom-af-up');
  assert(rel && rel.sourceMap.relations.some((x) => x.source === 'ref:zk1e:custom:s1-up:target'), 'custom release');
});

t('pose instrumentation toggles change no refusal (accepted predicates_v3)', () => {
  let n = 0;
  for (const poseActive of [false, true]) for (const mode of [0, 1]) for (const key of [0x5962, 0x99a1, 0x1dd1]) for (const index of [0, 4]) for (const value of [526, 409]) {
    const write = { mode, key, index, value, live: 526, mirrored: 409, bank: 0, reset: 526 };
    const a = createPoseGate(); const b = createPoseGate();
    if (poseActive) { a.issue(); b.issue(); }
    b.setWatch(true);
    assert(a.decide(write) === b.decide(write), JSON.stringify(write));
    n += 1;
  }
  return { cases: n };
});

t('recorder: return-hook completion, substitution, categories, orphan, null, unclosed, in-window sampling', () => {
  const mk = () => {
    const obs = new Map(); const hooks = new Map(); const clock = { t: 0 };
    const l = { hooks, lab_time: () => clock.t, observe: (a, f) => obs.set(a, f), hook_rt: (a, f) => hooks.set(a, f), passthrough() {} };
    return { l, obs, hooks, clock, fire: (a, r) => obs.get(a)(l, r), ret: (a, r) => { const f = hooks.get(a); f({}, r); } };
  };
  const E = 0x61184dd6; const G = 0x60063380;
  // Complete window with a getter, in-window sample, a substitution and an assert getter outside.
  const a = mk();
  let cat = null;
  const ra = installRefresh({ l: a.l, native: (x) => x }, { hookGetter: true, category: () => cat, sampleNow: () => ra.sample({ s: 1 }, a.clock.t) });
  a.clock.t = 10; a.fire(E, { mdr: 0x60001000 });
  a.fire(G, { d0: 0x88b2, d1: 0, mdr: 0x60002000 }); a.ret(0x60002000, { d0: 526 });
  ra.noteGetter({ t: 11, key: 0x99a1, index: 0, ret: 2, substituted: true }, null);
  a.clock.t = 12; a.ret(0x60001000, {});
  cat = 'assert'; a.fire(G, { d0: 0x1e71, d1: 0, mdr: 0x60003000 }); a.ret(0x60003000, { d0: 0 });
  assert(ra.problems().length === 0, ra.problems().join(','));
  assert(ra.windows.length === 1 && ra.windows[0].sampleT === 10 && ra.windows[0].calls.length === 2 && ra.outside.length === 1, 'window');
  assert(ra.windows[0].calls.some((c) => c.substituted), 'substitution');
  // Orphan getter (no category), null return, unclosed window.
  const b = mk();
  const rb = installRefresh({ l: b.l, native: (x) => x }, { hookGetter: true, category: () => null });
  b.fire(G, { d0: 1, d1: 0, mdr: 0x60004000 });
  b.fire(E, { mdr: 0x60005000 });
  b.fire(G, { d0: 2, d1: 0, mdr: 0x60006000 });
  b.ret(0x60005000, {});
  b.fire(E, { mdr: 0x60008000 });
  const p = rb.problems();
  assert(p.includes('orphan') && p.includes('null-orphan') && p.includes('unclosed-current') && p.some((x) => /^null r0/.test(x)), p.join(','));
  // A sample outside the window does not stamp it.
  const c = mk();
  const rc = installRefresh({ l: c.l, native: (x) => x }, {});
  c.clock.t = 5; c.fire(E, { mdr: 0x60007000 }); c.clock.t = 6; c.ret(0x60007000, {});
  rc.sample({ s: 2 }, 9);
  assert(rc.problems().includes('unstamped r0'), rc.problems().join(','));
});

t('correction 4: tag validation and output containment', async () => {
  for (const bad of ['', 'A', '../x', 'a/b', 'a\\b', 'a.launch', '-a', 'x'.repeat(49), 'a b']) await fails(() => validateTag(bad), /bad tag/);
  const p = outPaths('C:/w', 'ok-tag-1');
  assert(p.child !== p.launch && p.launch.endsWith('ok-tag-1.launch'), 'paths');
});

t('exit checks: missing, truncated, reordered and tampered inventory; missing or short completion', () => {
  const dir = fs.mkdtempSync(path.join(SCRATCH, 'inv-'));
  const f = path.join(dir, 'inventory.jsonl');
  assert(readInventory(f).problems.includes('inventory missing'), 'missing');
  let chain = sha256('t13-inventory-v3');
  const lines = [];
  for (let i = 1; i <= 3; i++) { const line = JSON.stringify({ seq: i, kind: 'load', path: 'C:/x/' + ['run_v28.mjs', 'inventory_v3.mjs', 'exec_v22.mjs'][i - 1], sha256: 'h', bytes: 1 }); chain = sha256(chain + '\n' + line); lines.push(line); }
  fs.writeFileSync(f, lines.join('\n') + '\n' + JSON.stringify({ seq: 4, kind: 'end', count: 3, chain }) + '\n');
  assert(readInventory(f).problems.length === 0, readInventory(f).problems.join(','));
  fs.writeFileSync(f, lines.join('\n') + '\n');
  assert(readInventory(f).problems.some((x) => /truncated/.test(x)), 'truncated');
  fs.writeFileSync(f, [lines[0], lines[2], lines[1]].join('\n') + '\n' + JSON.stringify({ seq: 4, kind: 'end', count: 3, chain }) + '\n');
  assert(readInventory(f).problems.some((x) => /sequence|chain/.test(x)), 'reordered');
  fs.writeFileSync(f, lines.join('\n').replace('"h"', '"g"') + '\n' + JSON.stringify({ seq: 4, kind: 'end', count: 3, chain }) + '\n');
  assert(readInventory(f).problems.some((x) => /chain/.test(x)), 'tampered');
  const want = { plan: 'proof', planSha: 'p', mode: 'fake', expected: ['a', 'b'] };
  assert(checkCompletion(path.join(dir, 'none.json'), want).problems.includes('completion record missing'), 'missing completion');
  fs.writeFileSync(path.join(dir, 'c.json'), JSON.stringify({ ok: true, plan: 'proof', planSha: 'p', mode: 'fake', executed: ['a'], relations: { evaluated: 3, failed: 0 }, reproduction: { evaluated: 1 } }));
  assert(checkCompletion(path.join(dir, 'c.json'), want).problems.some((x) => /exactly the plan operations/.test(x)), 'short completion');
  const e = checkEntries([{ kind: 'load', path: 'C:/x/run_v28.mjs', sha256: 'h' }], new Map(), ['C:/x'], { mode: 'real' });
  assert(e.problems.some((x) => /outside the freeze/.test(x)) && e.problems.some((x) => /lacks the load of exec_v22/.test(x)) && e.problems.some((x) => /lacks the load of real_v24/.test(x)), e.problems.join(','));
  const f2 = checkEntries([{ kind: 'load', path: 'C:/x/real_v24.mjs', sha256: 'h' }], null, ['C:/x'], { mode: 'fake' });
  assert(f2.problems.some((x) => /mode fake loaded real_v24/.test(x)), 'mode-specific forbidden load');
  const ext = [{ logical: 'work/out/t.launch/nonce', canonical: 'C:/x/nonce', sha256: 'n', reason: 'nonce' }];
  assert(checkEntries([], null, ['C:/x'], { extension: ext }).problems.some((x) => /not recorded as consumed \(nonce\)/.test(x)), 'nonce consumption');
  assert(checkEntries([{ kind: 'preread', path: 'C:/x/nonce', sha256: 'm' }], null, ['C:/x'], { extension: ext }).problems.some((x) => /another hash/.test(x)), 'nonce hash');
  assert(checkCompletion(path.join(dir, 'c.json'), { ...want, recorderSessions: ['disp-k1'] }).problems.some((x) => /refresh records for/.test(x)), 'recorder session required');
});

t('reused modules are byte-identical to the accepted T12 copies', () => {
  const src = path.join(WS, 'ref', 'analysis', 'button-af', 'readiness', 't12-afon-harness-completion', 'harness');
  const out = {};
  for (const f of ['state_v1.mjs', 'predicates_v3.mjs', 'table_v2.mjs', 'check_table_v3.mjs']) {
    const a = sha256(fs.readFileSync(path.join(src, f)));
    assert(a === sha256(fs.readFileSync(path.join(HERE, f))), f);
    out[f] = a.slice(0, 12);
  }
  return out;
});

t('real-path modules load without starting the emulator; delivery names cover the design list', async () => {
  const real = await import('./real_v24.mjs');
  const session = await import('./session_v2.mjs');
  assert(typeof real.createRealAdapter === 'function' && typeof session.runZone === 'function', 'exports');
  for (const n of ['key', 'dial_input', 'inject', 'g4_set', 'set', 'switch_input']) assert(real.DELIVERY_S.includes(n), n);
  for (const n of ['key', 'press']) assert(real.DELIVERY_CTX.includes(n), n);
  const f = real.asFrame({ marks: [{ x: 1, y: 2, w: 3, h: 4 }], pixels: 5, n31: 5 });
  assert(f.boxes.length === 1 && /^[0-9a-f]{64}$/.test(f.sha256), 'asFrame');
});

t('session_v2.diff is the retained diff of session_v2.mjs against zone_session_k1.mjs', () => {
  const src = path.join(WS, 'ref', 'analysis', 'button-af', 'readiness', 't5-afon-button-handoff', 'scripts', 'zone_session_k1.mjs');
  const a = fs.readFileSync(src, 'utf8').replaceAll('\r\n', '\n').split('\n');
  const b = fs.readFileSync(path.join(HERE, 'session_v2.mjs'), 'utf8').replaceAll('\r\n', '\n').split('\n');
  const diff = fs.readFileSync(path.join(HERE, 'session_v2.diff'), 'utf8').split('\n');
  const removed = diff.filter((l) => l.startsWith('-') && !l.startsWith('---')).map((l) => l.slice(1));
  const added = diff.filter((l) => l.startsWith('+') && !l.startsWith('+++')).map((l) => l.slice(1));
  for (const l of removed) assert(a.includes(l) && !b.includes(l) || b.filter((x) => x === l).length < a.filter((x) => x === l).length, 'removed line still present: ' + l);
  for (const l of added) assert(b.includes(l), 'added line absent: ' + l);
  const keep = a.filter((l) => !removed.includes(l));
  for (const l of keep) assert(b.includes(l), 'unchanged line lost: ' + l);
  // The permitted areas are outputs, NVRAM, bring-up and the overlay CSV path. Every hook, observer, overlay,
  // help-record, face-record and 0x120b line of the original must survive unchanged.
  const anchors = a.filter((l) => /l\.hook\(|l\.observe\(|UIIN_ENTRIES|apply_uiin_layout|patchedFirmware|helpRecords|byOff\.set|face\.write|HELP_|writeU32\(|l\.sim\.write\(|PLAYER_PARSER|new Player|camapp_/.test(l));
  for (const l of anchors) assert(!removed.includes(l), 'protected line changed: ' + l.trim());
  const removedText = removed.join('\n');
  for (const word of ['fileNvram', 'work/out', 'const inits = [];', 'checkout, outPath, tag, drive }', "from 'node:path'"]) assert(removedText.includes(word), 'expected change missing: ' + word);
  assert(removed.length <= 30 && added.length <= 70, 'diff size ' + removed.length + '/' + added.length);
  return { removed: removed.length, added: added.length, protectedLines: anchors.length };
});

// ---------------- launcher and child tests (scratch workspace) ----------------
const SWS = path.join(SCRATCH, 'ws');
const SH = path.join(SWS, 'work', 'harness');
let FREEZE_SHA = null;
const launch = (args, opts = {}) => spawnSync(NODE, [path.join(SH, 'launch_v28.mjs'), ...args], { cwd: SWS, encoding: 'utf8', ...opts });
const exitOf = (tag) => JSON.parse(fs.readFileSync(path.join(SWS, 'work', 'out', tag + '.launch', 'exit.json'), 'utf8'));

t('scratch workspace: copy, junction, minimal freeze through six capture runs', () => {
  fs.mkdirSync(SH, { recursive: true });
  for (const f of Object.keys(FINGERPRINTS)) {
    fs.mkdirSync(path.dirname(path.join(SH, f)), { recursive: true });
    fs.copyFileSync(path.join(HERE, f), path.join(SH, f));
    assert(sha256(fs.readFileSync(path.join(SH, f))) === FINGERPRINTS[f], 'copy differs from the tested source: ' + f);
  }
  const j = spawnSync('cmd', ['/c', 'mklink', '/J', path.join(SWS, 'ref'), fs.realpathSync.native(path.join(WS, 'ref'))], { encoding: 'utf8' });
  assert(j.status === 0, 'junction ' + j.stderr);
  const r = spawnSync(NODE, [path.join(SH, 'make_freeze_v28.mjs'), 'cap', '--minimal'], { cwd: SWS, encoding: 'utf8' });
  assert(r.status === 0, 'make_freeze ' + r.stderr + r.stdout);
  const out = JSON.parse(r.stdout.trim().split('\n').pop());
  FREEZE_SHA = out.sha256;
  for (const p of ['identity', 'proof', 'display-a', 'display-b', 'display-k2', 'display-k1']) {
    const e = exitOf('cap-' + p);
    assert(e.mode === 'capture' && e.ok === false && e.valid === false && e.captureComplete === true, 'capture ' + p);
  }
  return { files: out.files, sha256: FREEZE_SHA.slice(0, 16) };
});

t('fake runs through the launcher: identity then five reproductions, ok but never valid', () => {
  const out = {};
  let r = launch(['identity', 'f-identity', '--freeze-sha', FREEZE_SHA, '--fake']);
  let e = exitOf('f-identity');
  assert(r.status === 0 && e.ok === true && e.valid === false && e.mode === 'fake', JSON.stringify(e.problems));
  out.identity = e.completion.executed;
  for (const p of ['proof', 'display-a', 'display-b', 'display-k2', 'display-k1']) {
    r = launch([p, 'f-' + p, '--freeze-sha', FREEZE_SHA, '--fake', '--identity', 'f-identity']);
    e = exitOf('f-' + p);
    assert(r.status === 0 && e.ok === true && e.valid === false, p + ' ' + JSON.stringify(e.problems));
    out[p] = e.completion.reproduction.evaluated;
  }
  return out;
});

t('refused: wrong freeze digest writes a failing exit record', () => {
  const r = launch(['identity', 'bad-digest', '--freeze-sha', '0'.repeat(64), '--fake']);
  const e = exitOf('bad-digest');
  assert(r.status === 1 && e.ok === false && e.problems.some((p) => /freeze digest/.test(p)), JSON.stringify(e.problems));
});

t('refused: an existing tag; its evidence is preserved', () => {
  const before = fs.readFileSync(path.join(SWS, 'work', 'out', 'f-identity.launch', 'exit.json'));
  const r = launch(['identity', 'f-identity', '--freeze-sha', FREEZE_SHA, '--fake']);
  assert(r.status === 2 && /tag exists/.test(r.stderr), r.stderr);
  assert(Buffer.compare(before, fs.readFileSync(path.join(SWS, 'work', 'out', 'f-identity.launch', 'exit.json'))) === 0, 'exit.json changed');
  assert(fs.readdirSync(path.join(SWS, 'work', 'out', '_refusals')).some((f) => f.startsWith('f-identity-')), 'refusal record');
});

t('refused: unlisted file in a frozen directory, changed file, link inside a frozen directory', () => {
  const extra = path.join(SH, 'planted.mjs');
  fs.writeFileSync(extra, 'export const x = 1;\n');
  launch(['identity', 'bad-unlisted', '--freeze-sha', FREEZE_SHA, '--fake']);
  fs.rmSync(extra);
  assert(exitOf('bad-unlisted').problems.some((p) => /unlisted file in work\/harness: work\/harness\/planted.mjs/.test(p)), 'unlisted');
  const target = path.join(SH, 'common_v1.mjs');
  const saved = fs.readFileSync(target);
  fs.appendFileSync(target, '// changed\n');
  launch(['identity', 'bad-changed', '--freeze-sha', FREEZE_SHA, '--fake']);
  fs.writeFileSync(target, saved);
  assert(exitOf('bad-changed').problems.some((p) => /sha256 work\/harness\/common_v1.mjs|length work\/harness\/common_v1.mjs/.test(p)), 'changed');
  const link = path.join(SH, 'linked');
  spawnSync('cmd', ['/c', 'mklink', '/J', link, path.join(SWS, 'ref')]);
  launch(['identity', 'bad-link', '--freeze-sha', FREEZE_SHA, '--fake']);
  fs.rmdirSync(link);
  assert(exitOf('bad-link').problems.some((p) => /link inside work\/harness/.test(p)), 'link ' + JSON.stringify(exitOf('bad-link').problems));
});

t('refused: missing identity, identity of another mode, capture identity for a fake proof', () => {
  launch(['proof', 'bad-noid', '--freeze-sha', FREEZE_SHA, '--fake']);
  assert(exitOf('bad-noid').problems.some((p) => /needs --identity/.test(p)), 'no identity');
  launch(['proof', 'bad-capid', '--freeze-sha', FREEZE_SHA, '--fake', '--identity', 'cap-identity']);
  assert(exitOf('bad-capid').problems.some((p) => /not ok|mode capture != fake/.test(p)), 'capture identity');
  launch(['proof', 'bad-realid', '--freeze-sha', FREEZE_SHA, '--identity', 'f-identity']);
  assert(exitOf('bad-realid').problems.some((p) => /identity mode fake != real/.test(p)), 'real proof on fake identity ' + JSON.stringify(exitOf('bad-realid').problems));
  const idj = path.join(SWS, 'work', 'out', 'f-identity', 'identity.seal.json');
  const saved = fs.readFileSync(idj);
  fs.appendFileSync(idj, ' ');
  launch(['proof', 'bad-seal', '--freeze-sha', FREEZE_SHA, '--fake', '--identity', 'f-identity']);
  fs.writeFileSync(idj, saved);
  assert(exitOf('bad-seal').problems.some((p) => /identity output identity.seal.json changed/.test(p)), 'seal');
});

t('refused: runtime not the frozen one', () => {
  const f = path.join(SWS, 'work', 'freeze', 'freeze_v1.json');
  const raw = fs.readFileSync(f);
  const fr = JSON.parse(raw);
  const rt = fr.files.find((x) => x.path === fr.runtime.path);
  rt.sha256 = '0'.repeat(64);
  const alt = Buffer.from(JSON.stringify(fr, null, 1) + '\n');
  fs.writeFileSync(f, alt);
  launch(['identity', 'bad-runtime', '--freeze-sha', sha256(alt), '--fake']);
  fs.writeFileSync(f, raw);
  assert(exitOf('bad-runtime').problems.some((p) => /sha256 ref\/tooling|runtime sha256/.test(p)), JSON.stringify(exitOf('bad-runtime').problems));
});

t('grants: files inside frozen directories are covered by the directory grant only', () => {
  const facts = new Map();
  for (let i = 0; i < 1000; i++) facts.set('om-emu/f' + i, { logical: 'om-emu/f' + i, physical: 'C:\\w\\om-emu\\f' + i, canonical: 'C:\\w\\om-emu\\f' + i });
  facts.set('ref/x.mjs', { logical: 'ref/x.mjs', physical: 'C:\\w\\ref\\x.mjs', canonical: 'C:\\r\\x.mjs' });
  const g = readGrants({ facts, dirs: [{ logical: 'om-emu', physical: 'C:\\w\\om-emu', canonical: 'C:\\w\\om-emu' }] }, []);
  assert(g.length === 3 && g.includes('C:\\w\\om-emu\\') && g.includes('C:\\w\\ref\\x.mjs') && g.includes('C:\\r\\x.mjs'), JSON.stringify(g));
});

t('drift at exit: a frozen file changed after verification is reported', () => {
  const ws2 = SWS;
  const fr = JSON.parse(fs.readFileSync(path.join(ws2, 'work', 'freeze', 'freeze_v1.json'), 'utf8'));
  const check = verifyFreeze(ws2, fr);
  assert(check.problems.length === 0, check.problems.join(','));
  const target = path.join(SH, 'seal_v1.mjs');
  const saved = fs.readFileSync(target);
  fs.appendFileSync(target, '//x\n');
  const p = reverify(ws2, fr, check.facts);
  fs.writeFileSync(target, saved);
  assert(p.some((x) => /at exit: changed work\/harness\/seal_v1.mjs/.test(x)), p.join(','));
});

const childFlags = (out, extra = []) => {
  const reads = [SH + path.sep, path.join(SWS, 'ref') + path.sep, fs.realpathSync.native(path.join(SWS, 'ref')) + path.sep];
  return ['--permission', ...reads.map((r) => '--allow-fs-read=' + r), ...extra, '--allow-fs-write=' + out + path.sep];
};
const childArgs = (out, flags, nonce) => ['--plan', 'identity', '--tag', 'x', '--mode', 'fake', '--out', out, '--nonce', nonce, '--freeze-sha', 'none', '--plan-sha', 'x', '--execargv-sha', createHash('sha256').update(JSON.stringify(flags)).digest('hex'), '--sentinel', path.join(SWS, 'not-granted.txt')];
const cleanEnv = { SystemRoot: process.env.SystemRoot, PATH: path.dirname(NODE) };

t('child refuses an unrestricted start, wrong flags, NODE_OPTIONS and a missing nonce', () => {
  const out = fs.mkdtempSync(path.join(SCRATCH, 'child-'));
  const nonce = path.join(SH, 'nonce-missing.txt');
  const flags = childFlags(out);
  const run = (f, env) => spawnSync(NODE, [...f, path.join(SH, 'run_v28.mjs'), ...childArgs(out, f, nonce)], { cwd: SWS, encoding: 'utf8', env });
  const a = spawnSync(NODE, [path.join(SH, 'run_v28.mjs'), ...childArgs(out, [], nonce)], { cwd: SWS, encoding: 'utf8', env: cleanEnv });
  assert(a.status === 3 && /not started under --permission/.test(a.stderr), a.stderr);
  const extra = childFlags(out, ['--allow-addons']);
  const b = run(extra, cleanEnv);
  assert(b.status === 3 && /unexpected flag --allow-addons/.test(b.stderr), b.stderr);
  const c = run(flags, { ...cleanEnv, NODE_OPTIONS: '--max-old-space-size=512' });
  assert(c.status === 3 && /environment NODE_OPTIONS is set/.test(c.stderr), c.stderr);
  const d = run(flags, cleanEnv);
  assert(d.status === 3 && /nonce unreadable/.test(d.stderr), d.stderr);
  return { unrestricted: a.status, flags: b.status, nodeOptions: c.status, nonce: d.status };
});

t('abnormal child exit writes a failing exit record', async () => {
  const tag = 'killed';
  const child = spawn(NODE, [path.join(SH, 'launch_v28.mjs'), 'identity', tag, '--freeze-sha', FREEZE_SHA, '--fake'], { cwd: SWS, stdio: 'ignore' });
  const stdout = path.join(SWS, 'work', 'out', tag + '.launch', 'stdout.txt');
  let pid = null;
  for (let i = 0; i < 400 && pid == null; i++) {
    await new Promise((r) => setTimeout(r, 25));
    try { const line = fs.readFileSync(stdout, 'utf8').split('\n')[0]; if (line) pid = JSON.parse(line).pid; } catch { /* not yet */ }
  }
  assert(pid, 'child pid');
  process.kill(pid);
  await new Promise((r) => child.on('close', r));
  const e = exitOf(tag);
  assert(e.ok === false && e.problems.some((p) => /child exit|completion|inventory truncated/.test(p)), JSON.stringify(e.problems));
  return { problems: e.problems.slice(0, 3) };
});

t('code review 2: every fs and fs/promises function on the pinned runtime is classified', () => {
  const left = unclassified();
  assert(left.length === 0, 'unclassified: ' + left.join(', '));
  return { fs: Object.values(FS_CLASSES).flat().length, promises: Object.values(PROMISES_CLASSES).flat().length };
});

t('code review 2: every content, metadata and listing interface records its own target; refused ones are refused', () => {
  const pdir = path.join(SCRATCH, 'probe-ok');
  const ddir = path.join(SCRATCH, 'probe-denied');
  const out = path.join(SCRATCH, 'probe-out');
  for (const d of [pdir, ddir, out]) fs.mkdirSync(d, { recursive: true });
  const content = {};
  for (let i = 1; i <= 19; i++) {
    const n = 'c' + String(i).padStart(2, '0') + (i === 10 ? '.cjs' : i === 11 ? '.mjs' : '.txt');
    const body = i === 10 ? 'module.exports = 10;\n' : i === 11 ? 'export default 11;\n' : 'content ' + i + '\n';
    fs.writeFileSync(path.join(pdir, n), body);
    content[n] = sha256(Buffer.from(body));
  }
  const meta = [];
  fs.mkdirSync(path.join(pdir, 'jt'));
  for (let i = 1; i <= 28; i++) {
    const id = String(i).padStart(2, '0');
    if ([9, 10, 11, 12, 13, 28].includes(i)) { fs.mkdirSync(path.join(pdir, 'd' + id)); fs.writeFileSync(path.join(pdir, 'd' + id, 'x.txt'), 'x\n'); meta.push('d' + id); }
    else if ([18, 20, 21].includes(i)) {
      const j = spawnSync('cmd', ['/c', 'mklink', '/J', path.join(pdir, 'L' + id), path.join(pdir, 'jt')], { encoding: 'utf8' });
      assert(j.status === 0, 'junction L' + id);
      meta.push('L' + id);
    } else { fs.writeFileSync(path.join(pdir, 'm' + id + '.txt'), 'm\n'); meta.push('m' + id + '.txt'); }
  }
  fs.writeFileSync(path.join(pdir, 'pre.txt'), 'pre\n');
  for (const n of ['b.txt', 'b.mjs', 'b.cjs']) fs.writeFileSync(path.join(ddir, n), 'x\n');
  // The probe may also read its own output directory (copy destinations are checked there).
  const flags = ['--permission', '--allow-fs-read=' + pdir + path.sep, '--allow-fs-read=' + SH + path.sep, '--allow-fs-read=' + out + path.sep, '--allow-fs-write=' + out + path.sep];
  const r = spawnSync(NODE, [...flags, path.join(SH, 'probe_v3.mjs'), pdir, ddir, out], { cwd: SWS, encoding: 'utf8', env: cleanEnv });
  fs.writeFileSync(path.join(out, 'probe.stdout.txt'), r.stdout);
  fs.writeFileSync(path.join(out, 'probe.stderr.txt'), r.stderr);
  fs.writeFileSync(path.join(out, 'probe.cmd.json'), JSON.stringify({ node: NODE, flags, entry: path.join(SH, 'probe_v3.mjs'), args: [pdir, ddir, out], exit: r.status }, null, 2) + '\n');
  assert(r.status === 0, r.stderr);
  const res = JSON.parse(r.stdout.trim().split('\n').pop());
  for (const [k, v] of Object.entries(res.ok)) assert(v === 'ok', 'permitted ' + k + ': ' + v);
  for (const [k, v] of Object.entries(res.refused)) assert(v !== 'ok', 'refused ' + k + ' was allowed');
  assert(res.unclassified.length === 0, 'unclassified after install');
  const inv = readInventory(path.join(out, 'inventory.jsonl'));
  assert(inv.problems.length === 0, inv.problems.join(','));
  const at = (name) => inv.entries.filter((e) => e.path && path.basename(e.path) === name);
  for (const [n, h] of Object.entries(content)) {
    const es = at(n).filter((e) => ['read', 'open', 'load'].includes(e.kind));
    assert(es.length && es.every((e) => e.sha256 === h && e.bytes > 0), 'content not recorded with path, length and hash: ' + n);
  }
  for (const n of meta) {
    const es = at(n).filter((e) => e.kind === 'meta');
    assert(es.length, 'metadata/listing not recorded: ' + n);
  }
  const pre = at('pre.txt').find((e) => e.kind === 'preread');
  assert(pre && pre.sha256 === sha256(Buffer.from('pre\n')), 'preread');
  for (const api of ['fs.openAsBlob', 'fs.watch', 'fs.watchFile', 'fs.promises.watch', 'fs.cpSync', 'fs.promises.cp', 'fs.globSync', 'fs.glob', 'fs.promises.glob', 'fs.realpath']) assert(inv.entries.some((e) => e.kind === 'refused' && e.api === api), 'refusal recorded: ' + api);
  assert(inv.entries.some((e) => e.kind === 'forbidden' && e.url === 'node:sqlite'), 'forbidden built-in');
  assert(inv.entries.some((e) => e.kind === 'unknown-fd' && e.fd === 987), 'unknown descriptor');
  assert(!inv.entries.some((e) => e.path && e.path.includes('probe-denied')), 'denied path recorded');
  const allowed = new Map();
  for (const n of [...Object.keys(content), 'pre.txt']) allowed.set(path.join(pdir, n).replaceAll('\\', '/').toLowerCase(), { sha256: sha256(fs.readFileSync(path.join(pdir, n))) });
  for (const f of ['probe_v3.mjs', 'inventory_v3.mjs', 'common_v1.mjs']) allowed.set(path.join(SH, f).replaceAll('\\', '/').toLowerCase(), { sha256: sha256(fs.readFileSync(path.join(SH, f))) });
  const c = checkEntries(inv.entries, allowed, [SCRATCH]);
  const unexpected = c.problems.filter((p) => !/forbidden|unknown-fd|refused|lacks the load of/.test(p));
  assert(unexpected.length === 0, unexpected.join(' | '));
  allowed.delete(path.join(pdir, 'c07.txt').replaceAll('\\', '/').toLowerCase());
  assert(checkEntries(inv.entries, allowed, [SCRATCH]).problems.some((p) => /outside the freeze.*c07.txt/.test(p)), 'unlisted read detected');
  return { permitted: Object.keys(res.ok).length, refused: Object.keys(res.refused).length, entries: inv.count, evidence: path.relative(WS, out).replaceAll('\\', '/') };
});

t('code review 2: launcher runs record the nonce and the freeze as consumed inputs', () => {
  const inv = readInventory(path.join(SWS, 'work', 'out', 'f-identity', 'inventory.jsonl'));
  const ext = JSON.parse(fs.readFileSync(path.join(SWS, 'work', 'out', 'f-identity.launch', 'inputs.json'), 'utf8'));
  for (const reason of ['nonce', 'freeze']) {
    const e = ext.find((x) => x.reason === reason);
    assert(e, 'extension lacks ' + reason);
    assert(inv.entries.some((r) => r.kind === 'preread' && r.path.toLowerCase() === e.canonical.toLowerCase() && r.sha256 === e.sha256), reason + ' not recorded as consumed');
  }
  const p = JSON.parse(fs.readFileSync(path.join(SWS, 'work', 'out', 'f-proof.launch', 'inputs.json'), 'utf8'));
  assert(p.filter((x) => x.reason === 'identity').length === 2, 'identity extension');
});

// Stub session for real_v3 construction tests: records native calls, frame policies, observers and return hooks.
function stubSession() {
  const rec = { labCall: 0, framePolicies: [], observers: new Map(), hookRt: [], getterOpts: [], observerFired: 0 };
  const s = { key() {}, dial_input() {}, inject() {}, g4_set() {}, set() {}, switch_input() {}, camapp: { pump() {} }, frame: (policy) => { rec.framePolicies.push(policy); return null; }, screen: () => 'shooting' };
  const l = {
    lab_time: () => 0,
    sim: { registers: () => ({}), reset() {}, read: () => [0, 0] },
    observe: (addr, fn) => { rec.observers.set(addr >>> 0, fn); },
    hook: () => {},
    hook_rt: (addr) => { rec.hookRt.push(addr >>> 0); },
    call: (addr) => {
      rec.labCall += 1;
      if (rec.hookOpts) rec.getterOpts.push(typeof rec.hookOpts.onGetter);
      const obs = rec.observers.get(addr >>> 0);
      if (obs) obs(l, { d0: 0, d1: 0, mdr: 0xa2100007 });
      return { d0: 0 };
    },
  };
  const ctx = { s, l, native: (x) => x, key() {}, press() {}, readOwn: () => [], bringUpSteps: {}, emit() {}, idle() {}, screen: () => ({}), shot() {} };
  return { ctx, rec };
}

function stubDeps(rec, calls) {
  return {
    attachPose: () => { calls.attachPose += 1; return { setPose() {}, deliver() {} }; },
    installCombined: (_ctx, _m, _n, opts) => { calls.installCombined += 1; rec.hookOpts = opts; return { reads: [], counts: { writer: 0 }, refresh() {}, enter() {}, armWatches() {}, drainWatches: () => [] }; },
    installRefresh: (ctx, opts) => {
      calls.installRefresh += 1;
      rec.refreshOpts = opts;
      ctx.l.observe(0x60063380, () => { rec.observerFired += 1; });
      return { windows: [], outside: [], orphans: [], samples: [], problems: () => [], sample() {}, noteGetter() {}, currentId: () => null };
    },
    captureState: () => ({}),
  };
}

const realEnv = () => ({ refs: { display: { idlePeriodMs: 0, boundMs: 0 } }, outDir: SCRATCH, presence: () => ({ ok: true, problems: [] }), modelMod: {}, menuMod: {}, wordsToRgb: () => [], writePng() {} });

t('run review 1: display sessions prepare without instrumentation, T9d waits, install before prepare', () => {
  for (const s of Object.values(PLAN.sessions)) {
    const ids = s.ops.map((o) => o.action);
    if (s.kind !== 'display') {
      assert(!ids.includes('install'), s.id + ' install outside display');
      assert(s.ops.find((o) => o.setup === 'lever').idleMs === 400 && s.ops.find((o) => o.setup === 'focus-1712').idleMs === 300, s.id + ' T12 waits');
      continue;
    }
    const setup = s.ops.filter((o) => o.action === 'setup');
    assert(setup.length === 9 && setup.every((o) => !o.requireFrame), s.id + ' setup frames');
    assert(setup.find((o) => o.setup === 'lever').idleMs === 250 && setup.find((o) => o.setup === 'focus-1712').idleMs === 150, s.id + ' T9d waits');
    const install = ids.indexOf('install');
    const lastPrep = Math.max(...ids.map((a, i) => (a === 'setup' || a === 'set' || a === 'mirror' ? i : -1)));
    assert(install === lastPrep + 1 && ids[install + 1] === 'prepare' && ids.filter((a) => a === 'install').length === 1, s.id + ' install position');
  }
});

t('run review 1: construction installs only the pose path for T8d/zone and nothing display-specific before install', async () => {
  const real = await import('./real_v24.mjs');
  const out = {};
  for (const spec of Object.values(PLAN.sessions)) {
    const calls = { attachPose: 0, installCombined: 0, installRefresh: 0 };
    const { ctx, rec } = stubSession();
    let atConstruction = null;
    await real.driveSession(ctx, spec, async ({ gate }) => {
      atConstruction = { ...calls, labCall: rec.labCall, frames: rec.framePolicies.length };
      if (spec.kind === 'display') await gate.perform({ id: spec.id + '-install', action: 'install', idleMs: 0 });
    }, realEnv(), stubDeps(rec, calls));
    const display = spec.kind === 'display';
    assert(atConstruction.attachPose === (display ? 0 : 1), spec.id + ' attachPose');
    assert(atConstruction.installCombined === (display ? 0 : (spec.hooks ? 1 : 0)), spec.id + ' hook at construction');
    assert(atConstruction.installRefresh === 0 || !display, spec.id + ' recorder at construction');
    assert(atConstruction.labCall === 0 && atConstruction.frames === 0, spec.id + ' native call or frame during construction');
    assert(calls.installCombined === (spec.hooks ? 1 : 0) && calls.installRefresh === (spec.recorder ? 1 : 0), spec.id + ' after install');
    out[spec.id] = [atConstruction.installCombined, atConstruction.installRefresh, calls.installCombined, calls.installRefresh].join('');
  }
  return out;
});

// T13d stubs: a session whose execution APIs throw, a fake VSC device and debugger reads, and a hook registry.
function execGuardSession(opts = {}) {
  const rec = { exec: [], dset: [], composed: 0, hooks: new Map(), observers: new Map(), hookRt: [], onGetterCalls: 0, handlerRuns: 0, observerRuns: 0 };
  const boom = (name) => () => { rec.exec.push(name); throw new Error('executing API called: ' + name); };
  let errTotal = 5;
  let noteTotal = 7;
  const errs = [];
  const dev = {
    tables() {},
    dset(o, v) { rec.dset.push([o, v]); if (o === 8) errTotal = v; if (o === 12) noteTotal = v; },
  };
  const vsc = {
    errors: () => [errTotal, errs.slice(-Math.min(errs.length, 64))],
    notes: () => [noteTotal, []],
    header: () => ({ width: 2, height: 1 }),
    output: () => [0x000080, 0x000080],
  };
  const s = { key() {}, dial_input() {}, inject() {}, g4_set() {}, set() {}, switch_input() {}, camapp: { pump() {} }, frame: boom('s.frame'), screen: () => 'shooting', device: 'tft', idle_slice: boom('s.idle_slice') };
  const l = {
    lab_time: () => 1000,
    vsc,
    sim: { registers: () => ({}), reset() {}, read: () => [0, 0], cpu_store: boom('sim.cpu_store'), m: { devices: { vsc: dev } } },
    observe: (addr, fn) => { rec.observers.set(addr >>> 0, fn); },
    hook: (addr, fn) => { rec.hooks.set(addr >>> 0, fn); },
    hook_rt: (addr) => { rec.hookRt.push(addr >>> 0); },
    call: boom('l.call'),
    compose: boom('lab.compose'),
  };
  const ctx = { s, l, native: (x) => x, key() {}, press() {}, readOwn: () => [], bringUpSteps: {}, emit() {}, idle() {}, screen: boom('ctx.screen'), shot() {} };
  const passive = {
    kind: 1,
    DEVICE: { tft: { channel: 2 }, evf: { channel: 1 } },
    D: { ERR_TOTAL: 8, NOTE_TOTAL: 12 },
    compose: (v, c) => {
      rec.composed += 1;
      rec.lastChannel = c;
      errTotal += opts.newErrors ? opts.newErrors.length : 0;
      noteTotal += 1;
      if (opts.newErrors) errs.push(...opts.newErrors.map((name) => ({ name })));
      return opts.status || 0;
    },
    compose2: boom('compose2 (kind 1 expected)'),
  };
  return { ctx, rec, passive, totals: () => ({ errTotal, noteTotal }) };
}

function hookDeps(rec, calls) {
  return {
    attachPose: () => { calls.attachPose += 1; return { setPose() {}, deliver() {} }; },
    // A minimal stand-in with the accepted hook's GETTER structure: onGetter read at call time; return hook when set.
    installCombined: (ctx, _m, _n, opts) => {
      calls.installCombined += 1;
      rec.hookOpts = opts;
      ctx.l.hook(0x60063380, (h, r) => {
        rec.handlerRuns += 1;
        if (opts.onGetter) { rec.onGetterCalls += 1; opts.onGetter({ t: 0, key: r.d0, index: r.d1, back: r.mdr, ret: null }); ctx.l.hook_rt(r.mdr, () => {}, 'obs-get-ret'); }
      }, 'getter');
      return { reads: [], counts: { writer: 0 }, refresh() {}, enter() {}, armWatches() {}, drainWatches: () => [] };
    },
    installRefresh: (ctx, opts) => {
      calls.installRefresh += 1;
      rec.refreshOpts = opts;
      rec.samples = [];
      ctx.l.observe(0x60063380, () => { rec.observerRuns += 1; });
      return { windows: [], outside: [], orphans: [], samples: rec.samples, problems: () => [], sample(sig, t) { rec.samples.push({ sig, t }); }, noteGetter() {}, currentId: () => null };
    },
    captureState: () => ({}),
  };
}

const passiveEnv = (passive) => ({ refs: { display: { idlePeriodMs: 0, boundMs: 0 } }, outDir: SCRATCH, presence: () => ({ ok: true, problems: [] }), modelMod: {}, menuMod: {}, wordsToRgb: (w) => w.map(() => [0, 0, 0]), writePng() {}, passive });

t('T13d: the passive sample composes on the device only, restores the diagnostic totals, and never executes', async () => {
  const real = await import('./real_v24.mjs');
  const spec = PLAN.sessions['disp-seed-a'];
  const g = execGuardSession();
  const calls = { attachPose: 0, installCombined: 0, installRefresh: 0 };
  let out = null;
  await real.driveSession(g.ctx, spec, async ({ gate }) => {
    const before = g.totals();
    await gate.perform({ id: 'seed-a-set-84d1-0', action: 'set', setterKey: 0x84d1, index: 0, value: 2, idleMs: 0, requireFrame: true }, 2).catch((e) => { if (!/l\.call/.test(e.message)) throw e; });
    await gate.perform({ id: 'seed-a-install', action: 'install', idleMs: 0, requireFrame: true });
    g.rec.refreshOpts.sampleNow();
    out = { before, after: g.totals() };
  }, passiveEnv(g.passive), hookDeps(g.rec, calls));
  assert(g.rec.composed >= 3, 'composed ' + g.rec.composed);
  assert(g.rec.lastChannel === 2, 'tft channel');
  assert(g.rec.exec.filter((x) => x !== 'l.call').length === 0, 'executing APIs: ' + g.rec.exec.join(','));
  assert(out.after.errTotal === out.before.errTotal && out.after.noteTotal === out.before.noteTotal, 'totals restored ' + JSON.stringify(out));
  assert(g.rec.samples.length === 1 && g.rec.samples[0].sig && g.rec.samples[0].t === 1000, 'in-window sample stamped');
  return { composed: g.rec.composed };
});

t('T13d: an invalid composite stops a gate frame and fails the recorder; PAL_UNWRITTEN alone is valid', async () => {
  const real = await import('./real_v24.mjs');
  const spec = PLAN.sessions['disp-seed-a'];
  const install = { id: 'seed-a-install', action: 'install', idleMs: 0, requireFrame: true };
  for (const [opts, re] of [[{ status: 3 }, /compose status 3/], [{ newErrors: ['IMG_EDGE'] }, /compose errors IMG_EDGE/]]) {
    const g = execGuardSession(opts);
    await fails(() => real.driveSession(g.ctx, spec, async ({ gate }) => { await gate.perform(install); }, passiveEnv(g.passive), hookDeps(g.rec, { attachPose: 0, installCombined: 0, installRefresh: 0 })), re);
  }
  const g = execGuardSession({ status: 3 });
  let problems = null;
  await real.driveSession(g.ctx, spec, async ({ observe, gate }) => {
    await gate.perform({ id: 'seed-a-install', action: 'install', idleMs: 0 });
    g.rec.refreshOpts.sampleNow();
    problems = observe.refreshProblems().problems;
  }, passiveEnv(g.passive), hookDeps(g.rec, { attachPose: 0, installCombined: 0, installRefresh: 0 }));
  assert(problems.some((p) => /invalid in-window samples: 1 \(compose status 3\)/.test(p)), problems.join(','));
  const ok = execGuardSession({ newErrors: ['PAL_UNWRITTEN'] });
  await real.driveSession(ok.ctx, spec, async ({ gate }) => { await gate.perform(install); }, passiveEnv(ok.passive), hookDeps(ok.rec, { attachPose: 0, installCombined: 0, installRefresh: 0 }));
});

t('T13d: getter entries are classified by MDR at entry; sentinel entries are answered but not recorded or return-hooked', async () => {
  const real = await import('./real_v24.mjs');
  const spec = PLAN.sessions['disp-seed-a'];
  const g = execGuardSession();
  let record = null;
  await real.driveSession(g.ctx, spec, async ({ gate, observe }) => {
    await gate.perform({ id: 'seed-a-install', action: 'install', idleMs: 0 });
    const handler = g.rec.hooks.get(0x60063380);
    const observer = g.rec.observers.get(0x60063380);
    handler({}, { d0: 0x1e71, d1: 0, mdr: real.HLE_SENTINEL });
    observer(g.ctx.l, { d0: 0x1e71, d1: 0, mdr: real.HLE_SENTINEL });
    assert(g.rec.handlerRuns === 1 && g.rec.onGetterCalls === 0 && g.rec.hookRt.length === 0 && g.rec.observerRuns === 0, 'sentinel entry ' + JSON.stringify({ h: g.rec.handlerRuns, o: g.rec.onGetterCalls, rt: g.rec.hookRt, ob: g.rec.observerRuns }));
    assert(typeof g.rec.hookOpts.onGetter === 'function', 'onGetter restored after the sentinel entry');
    handler({}, { d0: 0x88b2, d1: 0, mdr: 0x6041a000 });
    observer(g.ctx.l, { d0: 0x88b2, d1: 0, mdr: 0x6041a000 });
    assert(g.rec.onGetterCalls === 1 && g.rec.hookRt.length === 1 && g.rec.hookRt[0] === 0x6041a000 && g.rec.observerRuns === 1, 'firmware entry recorded');
    g.ctx.l.hook_rt(real.HLE_SENTINEL, () => {}, 'stray');
    record = observe.refreshRecord();
  }, passiveEnv(g.passive), hookDeps(g.rec, { attachPose: 0, installCombined: 0, installRefresh: 0 }));
  assert(record.harnessGetters.hook === 1 && record.harnessGetters.recorder === 1, 'harness getter counts');
  assert(record.refusedReturns.length === 1 && record.refusedReturns[0].site === '0xa2100007', 'stray sentinel return hook refused');
});

t('T13d: firmware getters during an assertion read are still recorded (no global suppression)', async () => {
  const real = await import('./real_v24.mjs');
  const spec = PLAN.sessions['disp-seed-a'];
  const g = execGuardSession();
  g.ctx.l.call = (addr) => {
    const handler = g.rec.hooks.get(0x60063380);
    if (handler && (addr >>> 0) === 0x60063380) {
      handler({}, { d0: 0x1db1, d1: 0, mdr: real.HLE_SENTINEL });
      handler({}, { d0: 0x99a1, d1: 0, mdr: 0x6041b000 });
    }
    return { d0: 1 };
  };
  await real.driveSession(g.ctx, spec, async ({ gate, observe }) => {
    await gate.perform({ id: 'seed-a-install', action: 'install', idleMs: 0 });
    observe.readGetter(0x1db1, 0);
  }, passiveEnv(g.passive), hookDeps(g.rec, { attachPose: 0, installCombined: 0, installRefresh: 0 }));
  assert(g.rec.onGetterCalls === 1 && g.rec.hookRt.length === 1 && g.rec.hookRt[0] === 0x6041b000, 'firmware entry during the read ' + JSON.stringify({ o: g.rec.onGetterCalls, rt: g.rec.hookRt }));
});

t('T13d: the sampler code calls no executing API (source check of real_v7)', () => {
  const src = fs.readFileSync(path.join(HERE, 'real_v24.mjs'), 'utf8');
  const body = src.slice(src.indexOf('const passiveSample = () => {'), src.indexOf('// Gate frames (plant/hold/seed/install/edges before and after)'));
  assert(body.length > 200, 'sampler body found');
  for (const bad of ['.frame(', 'l.call', 'cpu_store', 'doorbell', 'deliver', 'idle', 'screen(', '.compose(dev, true', 'run_to_frame']) assert(!body.includes(bad), 'sampler uses ' + bad);
});

// Controlled lab for the accepted afon_hooks_v9 and refresh_v4 (code review run-20261121-081725-review correction 2):
// byte memory, a hook registry with OM-Emu's real MenuLab.prototype.observe, and HLE-style getter entries. A direct
// l.call enters the registered getter handler with MDR = HLE sentinel; the handler either finishes (the hook's
// answer) or passes through (a stand-in firmware getter answers, and a return hook at a firmware MDR completes).
async function controlledLab(real) {
  const menu = await import(pathToFileURL(path.join(WS, 'om-emu', 'emu', 'src', 'lab', 'menu.mjs')).href);
  const mem = new Map();
  const read = (a, n) => { const b = Buffer.alloc(n); for (let i = 0; i < n; i++) { const v = mem.get((a + i) >>> 0); b[i] = v === undefined ? 0 : v; } return b; };
  const write = (a, buf) => { for (let i = 0; i < buf.length; i++) mem.set((a + i) >>> 0, buf[i]); };
  const clock = { t: 5000 };
  const fw = { values: { 0x1db1: 1, 0x1dc1: 1, 0x1e71: 0, 0x88b2: 526, 0x5962: 526, 0x99a1: 2 }, nested: null };
  const rec = { hookRtAll: [], composed: 0 };
  let errTotal = 0;
  const dev = { tables() {}, dset(o, v) { if (o === 8) errTotal = v; } };
  const vsc = { errors: () => [errTotal, []], notes: () => [0, []], header: () => ({ width: 2, height: 1 }), output: () => [0x000080, 0x000080] };
  const l = {
    hooks: new Map(),
    lab_time: () => clock.t,
    vsc,
    sim: { read, write, u32: (a) => read(a, 4).readUInt32LE(0), registers: () => ({}), reset() {}, m: { devices: { vsc: dev }, setWatchpoints() {} } },
    hook(addr, stub, name = null, pass = false) { this.hooks.set(addr >>> 0, [stub, name, pass]); },
    hook_rt(addr, stub, name, pass = false) { rec.hookRtAll.push(addr >>> 0); this.hooks.set(addr >>> 0, [stub, name, pass]); },
    wrap(addr, make) { const prev = this.hooks.get(addr >>> 0); this.hooks.set(addr >>> 0, [make(prev ? prev[0] : () => {}), 'wrapped', false]); },
    observe: menu.MenuLab.prototype.observe,
    passthrough() {},
    state: () => 0,
    call(addr, regs) { return enter(addr, { ...regs, mdr: real.HLE_SENTINEL }); },
  };
  // One getter entry. Returns { d0 }.
  // One HLE object shared by every hook and stub, as in OM-Emu (hle.mjs passes `this` to each stub).
  const H = { cur: null, finish(_rr, val = {}) { this.cur.result = val.d0 == null ? 0 : val.d0; }, skip_call(rr) { this.cur.result = rr.d0; } };
  // A library stub (memcpy-like) finishing through the shared object.
  function stubFinish(r) { const prev = H.cur; H.cur = { result: null }; H.finish(r, { a0: r.a0 }); H.cur = prev; }
  function enter(addr, r) {
    const e = l.hooks.get(addr >>> 0);
    const frame = { result: null };
    const prev = H.cur;
    H.cur = frame;
    if (e) e[0](H, r);
    H.cur = prev;
    let result = frame.result;
    if (result === null) {
      if (fw.nested && (addr >>> 0) === 0x60063380) { const n = fw.nested; fw.nested = null; enter(0x60063380, n); }
      result = fw.values[r.d0 & 0xffff] ?? 0;
      const ret = l.hooks.get(r.mdr >>> 0);
      if (ret && (r.mdr >>> 0) !== real.HLE_SENTINEL) ret[0]({}, { d0: result });
    }
    return { d0: result };
  }
  const s = { key() {}, dial_input() {}, inject() {}, g4_set() {}, set() {}, switch_input() {}, settle() {}, camapp: { pump() {} }, device: 'tft',
    frame: () => { throw new Error('executing API called: s.frame'); }, screen: () => 'shooting' };
  const ctx = { s, l, native: (x) => x, key() {}, press() {}, readOwn: () => Array(48).fill(0), bringUpSteps: {}, emit() {}, idle() {}, screen: () => ({}), shot() {} };
  const passive = { kind: 1, DEVICE: { tft: { channel: 2 } }, D: { ERR_TOTAL: 8, NOTE_TOTAL: 12 }, compose: () => { rec.composed += 1; return 0; }, compose2: () => { throw new Error('kind 1'); } };
  const env = { refs: { display: { idlePeriodMs: 0, boundMs: 0 } }, outDir: SCRATCH, presence: () => ({ ok: true, problems: [] }), modelMod: { fact: (_k, d) => (d === undefined ? null : d) }, menuMod: { STATE_LOG: 0x60aa0000 }, wordsToRgb: (w) => w.map(() => [0, 0, 0]), writePng() {}, passive };
  return { ctx, l, mem, write, read, fw, rec, enter, stubFinish, clock, env };
}

t('code review v6 corrections 1-2: the accepted hook and recorder in a controlled lab: registration flags, sentinel answers, firmware returns, assertion reads, a stamped window', async () => {
  const real = await import('./real_v24.mjs');
  const spec = PLAN.sessions['disp-seed-a'];
  const L = await controlledLab(real);
  const MODE = 0xa031eef7;
  const EXT = 0xa031eeb0;
  L.write(MODE, Buffer.from([0]));
  const out = {};
  await real.driveSession(L.ctx, spec, async ({ gate, observe }) => {
    await gate.perform({ id: 'seed-a-install', action: 'install', idleMs: 0, requireFrame: true });
    // 1. Registration arguments survive the wrappers (MenuLab.observe registers through this.hook with pass).
    L.ctx.l.observe(0x60aa1111, () => {}, 'obs-check');
    assert(L.l.hooks.get(0x60aa1111)[2] === true, 'observer pass flag lost through the wrapper');
    assert(L.l.hooks.get(0x61184dd6) && L.l.hooks.get(0x61184dd6)[2] === true, 'recorder entry observer pass flag');
    const before = observe.refreshRecord();
    const outside0 = before.outside.length;
    // 2a. Sentinel passthrough: the firmware stand-in answers; nothing is recorded or return-hooked.
    assert(observe.readGetter(0x1db1, 0) === 1, 'sentinel passthrough answer');
    // 2b. Substituted answer from the mirror while the flag is set.
    L.write(MODE, Buffer.from([1]));
    L.write(EXT, Buffer.from([7]));
    assert(observe.readGetter(0x99a1, 0) === 7, 'substituted mirror answer');
    L.write(MODE, Buffer.from([0]));
    // 2c. The hook's internal refresh() link reads are sentinel entries too.
    observe.hooksRefresh();
    let r = observe.refreshRecord();
    assert(r.outside.length === outside0 && !L.rec.hookRtAll.includes(real.HLE_SENTINEL) && r.refusedReturns.length === 0, 'sentinel entries recorded or hooked ' + JSON.stringify({ o: r.outside.length, rt: L.rec.hookRtAll.map((x) => x.toString(16)) }));
    assert(r.harnessGetters.hook >= 4, 'harness getter count ' + r.harnessGetters.hook);
    // 2d. A firmware entry is recorded and its return completes the record.
    L.enter(0x60063380, { d0: 0x88b2, d1: 0, mdr: 0x60b00010 });
    r = observe.refreshRecord();
    const fwRec = r.outside[r.outside.length - 1];
    assert(r.outside.length === outside0 + 1 && fwRec.back === 0x60b00010 && fwRec.ret === 526, 'firmware entry ' + JSON.stringify(fwRec));
    // 2e. A firmware getter nested in an advancing assertion read is still recorded, with category assert.
    L.fw.nested = { d0: 0x5962, d1: 0, mdr: 0x60b00020 };
    observe.readGetter(0x1dc1, 0);
    r = observe.refreshRecord();
    const nested = r.outside[r.outside.length - 1];
    assert(nested.back === 0x60b00020 && nested.category === 'assert' && nested.ret === 526, 'firmware entry during an assertion read ' + JSON.stringify(nested));
    // 2f. A refresh window opens on the real recorder, takes a passive sample at entry, records a firmware getter
    //     with its return, and closes on its return hook.
    const composed0 = L.rec.composed;
    L.clock.t = 6000;
    L.l.hooks.get(0x61184dd6)[0]({}, { mdr: 0x60c00000 });
    L.clock.t = 6100;
    L.enter(0x60063380, { d0: 0x99a1, d1: 0, mdr: 0x60b00030 });
    L.clock.t = 6200;
    L.l.hooks.get(0x60c00000)[0]({}, {});
    r = observe.refreshRecord();
    const w = r.windows[r.windows.length - 1];
    assert(L.rec.composed === composed0 + 1, 'one passive sample at window entry');
    assert(w && w.sampleT === 6000 && w.sig && w.tEnd === 6200 && !w.unclosed && w.calls.length === 1 && w.calls[0].ret === 2, 'window ' + JSON.stringify(w && { s: w.sampleT, e: w.tEnd, c: w.calls }));
    out.problems = observe.refreshProblems().problems;
    out.record = r;
  }, L.env);
  assert(out.problems.length === 0, 'recorder problems ' + out.problems.join(','));
  return { windows: out.record.windows.length, outside: out.record.outside.length, harness: out.record.harnessGetters };
});

// The settle loop against boundary-advancing shots (T13d run run-20261121-083634: seed-a-e1 sample at 617.26 ms).
// phaseNs: where the 50 ms boundary grid sits relative to the edge time t0 (t0 is when the settle loop starts).
async function settleWith(realPath, phaseNs, extraNs = 0) {
  const real = await import(realPath);
  const spec = PLAN.sessions['disp-seed-a'];
  const g = execGuardSession();
  const P = 50e6;
  let t = 4723238060;
  g.ctx.l.lab_time = () => t;
  g.ctx.idle = (ms) => { t += ms * 1e6; };
  const t0 = t;
  g.ctx.s.next_boundary = () => t0 + phaseNs + Math.ceil((t - t0 - phaseNs + 1) / P) * P;
  g.ctx.s.frame = (policy) => { if (policy !== 'boundary') throw new Error('policy ' + policy); { const nb = g.ctx.s.next_boundary(); t = nb + (typeof extraNs === 'function' ? extraNs(nb - t0) : extraNs); } return [2, 1, [0x80, 0x80]]; };
  const emitted = [];
  g.ctx.emit = (_role, row) => { emitted.push(row); };
  g.ctx.screen = () => ({ texts: [], highlight: null, frame: null }); // identity read after the commit edge (outside any callback)
  const env = passiveEnv(g.passive);
  env.refs = { idlePeriodMs: 0, boundMs: 599.60794 }; // driveSession receives the display refs object itself
  let out = null;
  await real.driveSession(g.ctx, spec, async ({ gate }) => {
    await gate.perform({ id: 'seed-a-install', action: 'install', idleMs: 0, requireFrame: true });
    out = await gate.perform({ id: 'seed-a-e1', action: 'key', key: 's1', dir: 'up', idleMs: 0, requireFrame: true, settle: 'edge-window' });
  }, env, hookDeps(g.rec, { attachPose: 0, installCombined: 0, installRefresh: 0 }));
  return { ...out.settle, emitted };
}

t('T13d run fix: every settle shot lands within the bound, and the loop stops within one frame of it', async () => {
  const res = {};
  for (const phase of [0, 16.7e6, 33.3e6, 49e6]) {
    const st = await settleWith('./real_v24.mjs', phase);
    const rel = st.times.map((x) => (x - st.t0) / 1e6);
    assert(st.times.length > 0 && rel.every((x) => x <= 599.60794), 'late sample ' + rel.join(','));
    assert(599.60794 - rel.at(-1) < 50, 'stopped early: last ' + rel.at(-1));
    res[phase / 1e6] = rel.at(-1).toFixed(1);
  }
  // The v5 loop overshoots under the same mechanism (boundary-advancing shots against a pre-idle guard); this
  // reproduces the mechanism with the run's first-sample phase, not the retained timing sequence itself.
  const old = await settleWith('./real_v5.mjs', 0.05e6); // the run: first sample 50.05 ms after t0, last 617.26 ms
  const late = old.times.filter((x) => x - old.t0 > 599.60794e6);
  assert(late.length > 0, 'v5 expected to overshoot');
  return res;
});

t('T13d v9: a shot that returns later than predicted keeps its actual time, is logged, and a late one fails the deadline', async () => {
  // Within the bound: +5 ms past every predicted boundary; all actual times kept, every late return logged.
  const a = await settleWith('./real_v24.mjs', 0.05e6, 5e6);
  const relA = a.times.map((x) => (x - a.t0) / 1e6);
  const logged = a.emitted.filter((r) => r.step === 'settle-late-return');
  assert(logged.length === a.times.length && logged.every((r) => r.overNs === 5e6), 'late returns logged ' + logged.length + '/' + a.times.length);
  assert(a.times.every((x, i) => x === logged[i].actual), 'actual times kept');
  // Past the bound: only the final predicted shot (550.05 ms) returns 60 ms late, after t0 + bound; it is kept
  // and the deadline relation fails on it.
  const b = await settleWith('./real_v24.mjs', 0.05e6, (rel) => (rel > 540e6 ? 60e6 : 0));
  assert(b.emitted.filter((r) => r.step === 'settle-late-return').length === 1, 'one late return logged');
  const relB = b.times.map((x) => (x - b.t0) / 1e6);
  assert(relB.at(-1) > 599.60794, 'late sample kept, not discarded: ' + relB.join(','));
  const j = createJudge();
  const refs = fakeRefs().display;
  const want = displayWant('seed-a', 1, refs);
  const st = { subject: 0, owner: want.owner, target: want.target, halfTarget: want.target, frame: want.frame, slots: [{ key: 0x88b2, index: 0, value: 526 }], mirror71: [], flag: 0 };
  judgeDisplayEdge(j, 'seed-a-e1', 'seed-a', 1, refs, st, st, (s) => s.frame, b);
  assert(j.out.some((x) => x.field === 'deadline' && !x.ok), 'deadline relation must fail on the late actual time');
  return { withinLast: relA.at(-1).toFixed(2), lateLast: relB.at(-1).toFixed(2) };
});

// T13d v11 (owner decision "Behave like stock").
t('T13d v11: seed-a owner-2 edges expect the writer record on takeover and the reconcile record while AF-ON stays owner', () => {
  const refs = fakeRefs().display;
  const WRITER = [17, 2, 3, 0, 3, 0, 3, 0, 0, 0];
  const RECON = [17, 2, 3, 0, 1, 0, 1, 0, 0, 0];
  const want = {};
  for (let i = 0; i < 12; i++) {
    const w = displayWant('seed-a', i, refs);
    want[i] = w.owner === 2 ? JSON.stringify(w.target) : null;
  }
  for (const i of [2, 5, 8]) assert(want[i] === JSON.stringify(WRITER), 'takeover edge ' + i + ' ' + want[i]);
  for (const i of [9, 10]) assert(want[i] === JSON.stringify(RECON), 'held edge ' + i + ' ' + want[i]);
  // seed-b and k2 records agree in both cases.
  for (const i of [2, 9]) {
    assert(JSON.stringify(displayWant('seed-b', i, refs).target) === JSON.stringify([17, 2, 0, 0, 1, 0, 1, 0, 0, 0]), 'seed-b ' + i);
  }
  // The relation's source names which stock record it is.
  const j = createJudge();
  const st = (target) => ({ subject: 0, owner: 2, target, halfTarget: [14, 2, 2, 0, 1, 0, 1, 0, 0, 0], frame: refs.k1eFrame.a });
  judgeDisplayEdge(j, 'e9', 'seed-a', 9, refs, st(WRITER), st(WRITER), (x) => x.frame, { times: [1], t0: 0, boundNs: 10 });
  const tg = j.out.find((x) => x.field === 'target');
  assert(tg && !tg.ok && /held \(stock reconcile record; T9d\)/.test(tg.source || tg.ref || JSON.stringify(tg)), 'e9 with the writer record fails, named ' + JSON.stringify(tg));
  return { takeover: [2, 5, 8], held: [9, 10] };
});

t('T13d v11 (code review run-20261121-170144-review correction 1): a real-mode inventory with a fake adapter load is rejected', () => {
  for (const f of ['fake_v18.mjs', 'fake_v4.mjs', 'fake_v3.mjs']) {
    const e = checkEntries([{ kind: 'load', path: 'C:/x/' + f, sha256: 'h' }], null, ['C:/x'], { mode: 'real' });
    assert(e.problems.some((x) => x === 'mode real loaded ' + f), f + ' ' + JSON.stringify(e.problems));
  }
  const ok = checkEntries([{ kind: 'load', path: 'C:/x/real_v24.mjs', sha256: 'h' }], null, ['C:/x'], { mode: 'real' });
  assert(!ok.problems.some((x) => /mode real loaded/.test(x)), 'real adapter load is not forbidden');
  return true;
});


// T13d v12 (T13h decision; owner decision "Record, don't fail").
// One scenario on the controlled lab with a shared HLE object: a firmware getter entry, then a library stub finishing
// through the shared object, then a known-return getter answer (RET_PLUS9). Returns what the recorder holds.
async function sharedFinishScenario(adapterFile) {
  const real = await import(adapterFile);
  const spec = PLAN.sessions['disp-seed-a'];
  const L = await controlledLab(real);
  L.write(0xa031eef7, Buffer.from([0]));
  const out = {};
  await real.driveSession(L.ctx, spec, async ({ gate, observe }) => {
    await gate.perform({ id: 'seed-a-install', action: 'install', idleMs: 0, requireFrame: true });
    L.enter(0x60063380, { d0: 0x88b2, d1: 0, mdr: 0x60b00010 });
    L.stubFinish({ d0: 0x40, d1: 8, mdr: 0x60b00050, a0: 0x1000 });
    L.enter(0x60063380, { d0: 0x1234, d1: 0, mdr: 0x60a8f789 });
    const r = observe.refreshRecord();
    out.all = [...r.windows.flatMap((w) => w.calls), ...r.outside, ...r.orphans];
    out.problems = observe.refreshProblems().problems;
    out.hookRt = L.rec.hookRtAll.slice();
  }, L.env);
  return out;
}

t('T13h (v12): a library stub finishing through the shared HLE object is not recorded as a getter call; getter answers are', async () => {
  const v12 = await sharedFinishScenario('./real_v24.mjs');
  assert(!v12.all.some((c) => c.back === 0x60b00050), 'stub finish recorded as a getter ' + JSON.stringify(v12.all));
  const fw = v12.all.find((c) => c.back === 0x60b00010);
  assert(fw && fw.ret === 526, 'firmware getter with its return ' + JSON.stringify(fw));
  const known = v12.all.filter((c) => c.back === 0x60a8f789);
  assert(known.length === 1 && known[0].ret === 0 && known[0].key === 0x1234, 'known-return answer recorded once ' + JSON.stringify(known));
  assert(!v12.hookRt.includes(0x60a8f789), 'no return hook for a known-return answer');
  assert(v12.all.length === 2 && v12.problems.length === 0, 'records ' + v12.all.length + ' problems ' + v12.problems.join(','));
  // Discrimination: the v11 adapter with the T12 hook records the same stub finish as a getter call with a null return.
  const v11 = await sharedFinishScenario('./real_v7.mjs');
  const bad = v11.all.find((c) => c.back === 0x60b00050);
  assert(bad && bad.ret == null && v11.problems.length > 0, 'v11 hook should record the stub finish ' + JSON.stringify(v11.all));
  return { v12: v12.all.length, v11: v11.all.length, v11problems: v11.problems };
});

t('T13h (v12, owner decision): during the edges a getter call outside a window is kept under frame; nulls and orphans still fail', async () => {
  const real = await import('./real_v24.mjs');
  const { OUTSIDE } = await import('./refresh_v5.mjs');
  assert(real.categoryFor('edges', false) === 'frame' && real.categoryFor('edges', true) === 'assert', 'edges');
  for (const p of ['boot', 'link', 'seed']) assert(real.categoryFor(p, false) === p && OUTSIDE.has(p), p);
  assert(OUTSIDE.has('frame') && OUTSIDE.size === 7, 'OUTSIDE ' + [...OUTSIDE].join(','));
  const obs = new Map(); const hooks = new Map(); const clock = { t: 0 };
  const l = { hooks, lab_time: () => clock.t, observe: (a, f) => obs.set(a, f), hook_rt: (a, f) => hooks.set(a, f), passthrough() {} };
  let cat = 'frame';
  const rr = installRefresh({ l, native: (x) => x }, { hookGetter: true, category: () => cat });
  obs.get(0x60063380)(l, { d0: 0x1e71, d1: 0, mdr: 0x60001000 }); hooks.get(0x60001000)({}, { d0: 0 });
  assert(rr.outside.length === 1 && rr.outside[0].category === 'frame' && rr.problems().length === 0, 'frame row ' + rr.problems().join(','));
  obs.get(0x60063380)(l, { d0: 0x1dd1, d1: 0, mdr: 0x60002000 });
  assert(rr.problems().includes('null-outside'), 'a null return under frame still fails');
  cat = null;
  obs.get(0x60063380)(l, { d0: 0x1dd1, d1: 1, mdr: 0x60003000 }); hooks.get(0x60003000)({}, { d0: 3 });
  assert(rr.problems().includes('orphan'), 'an uncategorised call still fails');
  return true;
});

t('T13h (v12): the parent refresh check accepts frame rows with returns and fails nulls and orphans', () => {
  const dir = fs.mkdtempSync(path.join(SCRATCH, 'rf-'));
  const mk = (rows, name) => {
    const counts = { windows: 1, outside: rows.filter((x) => x.kind === 'outside').length, orphans: rows.filter((x) => x.kind === 'orphan').length, samples: 1, calls: 1 };
    const lines = [
      { kind: 'window', id: 'r0', tEntry: 1, tEnd: 1, sampleT: 1, sig: 's', unclosed: false, calls: [{ key: 0x1dd1, index: 0, ret: 3 }] },
      ...rows, { kind: 'sample', t: 1, sig: 's' }, { kind: 'end', ...counts },
    ].map((x) => JSON.stringify(x));
    const buf = Buffer.from(lines.join('\n') + '\n');
    fs.writeFileSync(path.join(dir, name), buf);
    const rec = { file: name, sha256: sha256(buf), bytes: buf.length, ...counts };
    return checkRefreshFile(dir, rec, [{ path: name, sha256: rec.sha256, bytes: rec.bytes }]);
  };
  const ok = mk([{ kind: 'outside', key: 0x1e71, category: 'frame', ret: 0 }], 'a.jsonl');
  assert(ok.length === 0, 'frame row with return ' + ok.join(','));
  const nul = mk([{ kind: 'outside', key: 0x1e71, category: 'frame', ret: null }], 'b.jsonl');
  assert(nul.includes('outside getter call with a null return'), 'null ' + nul.join(','));
  const orph = mk([{ kind: 'orphan', key: 0x1e71, category: null, ret: 0 }], 'c.jsonl');
  assert(orph.some((x) => /orphan getter calls/.test(x)), 'orphan ' + orph.join(','));
  const undeclared = mk([{ kind: 'outside', key: 0x1e71, category: 'edges', ret: 0 }], 'd.jsonl');
  assert(undeclared.includes('outside getter call without a declared category'), 'undeclared ' + undeclared.join(','));
  return true;
});

t('T13h (v12): afon_hooks_v9 and refresh_v5 differ from the accepted T12 copies only as their headers state', () => {
  const src = path.join(WS, 'ref', 'analysis', 'button-af', 'readiness', 't12-afon-harness-completion', 'harness');
  const rd = (p) => fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  const H7 = 'afon_hooks_' + 'v7.mjs';
  const R4 = 'refresh_' + 'v4.mjs';
  // Hook: drop v9's header note and local fin block, drop v7's shared-finish wrapper, map fin( back to h.finish(.
  let v9 = rd(path.join(HERE, 'afon_hooks_v9.mjs'));
  let v7 = rd(path.join(src, H7));
  const head = v9.indexOf('// v9 (T13d v12'); const headEnd = v9.indexOf('// Accepted parts only');
  assert(head > 0 && headEnd > head, 'v9 header');
  v9 = v9.slice(0, head) + v9.slice(headEnd);
  const f0 = v9.indexOf('    // T13h: record this getter'); const f1 = v9.indexOf('      return h.finish(rr, val);\n    };\n');
  assert(f0 > 0 && f1 > f0, 'fin block');
  v9 = v9.slice(0, f0) + v9.slice(f1 + '      return h.finish(rr, val);\n    };\n'.length);
  assert((v9.match(/fin\(r, /g) || []).length === 9, 'nine local finishes');
  v9 = v9.split('fin(r, ').join('h.finish(r, ');
  const w0 = v7.indexOf('    if (!h.t11Noted) {'); const w1 = v7.indexOf('      h.t11Noted = true;\n    }\n');
  assert(w0 > 0 && w1 > w0, 'v7 wrapper');
  v7 = v7.slice(0, w0) + v7.slice(w1 + '      h.t11Noted = true;\n    }\n'.length);
  assert(v9 === v7, 'afon_hooks_v9 differs from T12 v7 beyond the getter finish change');
  // Recorder: drop v5's header note and map the category set back.
  let r5 = rd(path.join(HERE, 'refresh_v5.mjs'));
  const r4 = rd(path.join(src, R4));
  const n0 = r5.indexOf('// v5 (T13d v12'); const n1 = r5.indexOf('const ENTRY');
  r5 = r5.slice(0, n0) + r5.slice(n1);
  r5 = r5.replace(", 'assert', 'frame']);", ", 'assert']);");
  assert(r5 === r4, 'refresh_v5 differs from T12 v4 beyond the frame category');
  return true;
});

t('T13h (v12): real mode requires the v12 hook, recorder and adapter and forbids the v11 ones', () => {
  for (const f of ['afon_hooks_' + 'v7.mjs', 'real_' + 'v7.mjs', 'refresh_' + 'v4.mjs']) {
    const e = checkEntries([{ kind: 'load', path: 'C:/x/' + f, sha256: 'h' }], null, ['C:/x'], { mode: 'real' });
    assert(e.problems.includes('mode real loaded ' + f), f + ' ' + JSON.stringify(e.problems));
  }
  const none = checkEntries([], null, ['C:/x'], { mode: 'real' });
  for (const f of ['real_v24.mjs', 'session_v5.mjs', 'refresh_v5.mjs']) assert(none.problems.includes('inventory lacks the load of ' + f), f); // v13 modules
  return true;
});

// ---------------- T15 (persistence stage; design v5 and decision-design-v5.md) ----------------
const T15H = (f) => pathToFileURL(path.join(HERE, f)).href;
const FIXA = JSON.parse(fs.readFileSync(path.join(HERE, 'fixtures', 'profile_a.json'), 'utf8'));
const FIXB = JSON.parse(fs.readFileSync(path.join(HERE, 'fixtures', 'profile_b.json'), 'utf8'));
const REFS15 = JSON.parse(fs.readFileSync(path.join(HERE, 'fixtures', 'references.json'), 'utf8'));

t('T15: codec v3 unit tests pass (codec_v3.test.mjs, ported from T10b)', () => {
  const r = spawnSync(NODE, [path.join(HERE, 'codec_v3.test.mjs')], { cwd: WS, encoding: 'utf8' });
  assert(r.status === 0, 'codec tests exit ' + r.status + ' ' + (r.stderr || '').slice(0, 400));
  const j = JSON.parse(r.stdout.trim().split('\n').pop());
  assert(j.ok === true && j.version === 3 && j.used_bytes === 25 && j.spare_bits === 8, JSON.stringify(j));
  return { round_trips: j.round_trips, rejected: j.rejected };
});

t('T15: afon_hooks_v10 differs from afon_hooks_v9 only in its T15 blocks', () => {
  const rd = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  let v10 = rd('afon_hooks_v10.mjs');
  const v9 = rd('afon_hooks_v9.mjs');
  const cut = (s, a, b) => { const i = s.indexOf(a); const j = s.indexOf(b, i); assert(i >= 0 && j > i, 'block ' + a.slice(0, 40)); return s.slice(0, i) + s.slice(j); };
  v10 = cut(v10, '// v10 (T15 persistence', '// v9 (T13d v12');
  v10 = v10.replace("import { decode, encode } from './codec_v3.mjs';\n", '');
  v10 = cut(v10, '// T15: profile <-> mirror (design v5 §2).', 'function callSaved(ctx, fn) {');
  v10 = cut(v10, '  // T15 persistence state and functions (armed only by the load operation).', '  const leave = (why) => {');
  v10 = v10.replace("    if (persist.armed && why !== 'session-end') persist.storeOwed = true;\n", '');
  v10 = v10.replace(`    // T15 order: owed store, then the changed-record reload, then the owed writer.
    if (persist.storeOwed) { persist.storeOwed = false; storeProfile('editor-exit'); }
    const reloaded = reloadIfChanged();
    if (owed) {
      if (reloaded) throw new Error('T15: the stored record changed in a settle that owes the writer');`, `    if (owed) {`);
  const k = v10.indexOf('    // T15\n    load: () =>');
  const e = v10.indexOf('  };\n}', k);
  assert(k > 0 && e > k, 'api block');
  v10 = v10.slice(0, k) + v10.slice(e);
  assert(v10 === v9, 'afon_hooks_v10 differs from v9 beyond the T15 blocks');
  return true;
});

t('T15: the fixtures come from the accepted run-4 identity and mirrorOf/profileOf reproduce them byte for byte', async () => {
  const h = await import(T15H('afon_hooks_v14.mjs'));
  const id = path.join(WS, FIXA.provenance.file);
  assert(sha256(fs.readFileSync(id)) === FIXA.provenance.sha256 && FIXA.provenance.sha256 === '3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748', 'identity.json pin');
  const rows = JSON.parse(fs.readFileSync(id, 'utf8')).rows;
  for (const f of [FIXA, FIXB]) {
    assert(JSON.stringify(rows[f.provenance.rowKey].after.mirror71) === JSON.stringify(f.mirror71), 'fixture mirror is the identity state ' + f.provenance.rowKey);
    assert(JSON.stringify(h.profileOf(f.mirror71)) === JSON.stringify(f.profile), 'profileOf');
    assert(JSON.stringify(h.mirrorOf(f.profile)) === JSON.stringify(f.mirror71), 'mirrorOf');
  }
  assert(JSON.stringify(h.mirrorOf(null)) === JSON.stringify(new Array(71).fill(255)), 'unset');
  return { a: FIXA.profile.position, b: FIXB.profile.kind };
});

// A controlled lab for afon_hooks_v10's persistence (store, load, reload, guards) on the real hook module.
async function persistLab(opts = {}) {
  const hooksMod = await import(T15H(opts.hooks || 'afon_hooks_v14.mjs'));
  const menu = await import(pathToFileURL(path.join(WS, 'om-emu', 'emu', 'src', 'lab', 'menu.mjs')).href);
  const mem = new Map();
  const read = (a, n) => { const b = Buffer.alloc(n); for (let i = 0; i < n; i++) { const v = mem.get((a + i) >>> 0); b[i] = v === undefined ? 0 : v; } return b; };
  const write = (a, buf) => { for (let i = 0; i < buf.length; i++) mem.set((a + i) >>> 0, buf[i]); };
  const cells = Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? 0x0c80 : 0));
  const H = { cur: null, finish(_rr, val = {}) { this.cur.result = val.d0 == null ? 0 : val.d0; }, skip_call(rr) { this.cur.result = rr.d0; } };
  const calls = { getter: 0, setter: 0 };
  const l = {
    hooks: new Map(),
    lab_time: () => 0,
    sim: { read, write, u32: (a) => read(a, 4).readUInt32LE(0), registers: () => ({}), reset() {}, m: { setWatchpoints() {} } },
    hook(addr, stub, name = null, pass = false) { this.hooks.set(addr >>> 0, [stub, name, pass]); },
    hook_rt(addr, stub, name, pass = false) { this.hooks.set(addr >>> 0, [stub, name, pass]); },
    wrap(addr, make) { const prev = this.hooks.get(addr >>> 0); this.hooks.set(addr >>> 0, [make(prev ? prev[0] : () => {}), 'wrapped', false]); },
    observe: menu.MenuLab.prototype.observe,
    passthrough() {},
    state: () => 0,
    call(addr, regs) {
      const e = this.hooks.get(addr >>> 0);
      const frame = { result: null };
      const prev = H.cur; H.cur = frame;
      if (e) e[0](H, { mdr: 0xa2100007, ...regs });
      H.cur = prev;
      if (frame.result !== null) return { d0: frame.result };
      if ((addr >>> 0) === 0x60063380) { calls.getter += 1; return { d0: (regs.d0 & 0xffff) === 0x5b82 ? cells[regs.d1 & 0xffff] : 0 }; }
      if ((addr >>> 0) === 0x60063431) {
        calls.setter += 1;
        if ((regs.d0 & 0xffff) === 0x5b82 && !opts.setterFault) cells[regs.d1 & 0xffff] = regs.a1 & 0xffff;
        if (opts.touchNamed) cells[5] ^= 1;
        return { d0: 0 };
      }
      return { d0: 0 };
    },
  };
  const s = { key() {}, dial_input() {}, settle() {}, camapp: { pump() {} } };
  const ctx = { l, s, native: (x) => x, emit() {}, readOwn: () => Array(48).fill(0), cbDepth: 0 };
  const STATE_LOG = 0x60aa0000;
  const hooks = hooksMod.installCombined(ctx, { fact: (_k, d) => (d === undefined ? null : d) }, { STATE_LOG }, {});
  const MODE = 0xa031eef7;
  const setMirror = (bytes) => { write(0xa031eeb0, Buffer.from(bytes)); write(0x6031eeb0, Buffer.from(bytes)); };
  const mirror = () => Array.from(read(0xa031eeb0, 71));
  // An editor exit: the flag is set and STATE_LOG reports a change out of the direct screen.
  const exitEditor = () => { write(MODE, Buffer.from([1])); l.hooks.get(STATE_LOG)[0](H, { d0: 0x1234, a0: 0x0405, a1: 0x0001 }); };
  return { hooksMod, hooks, ctx, cells, calls, setMirror, mirror, exitEditor, settle: () => ctx.s.settle('t'), l, write, read };
}

t('T15: the store runs only after an editor exit, in the settle wrapper, and writes encode(profileOf(mirror)) with named cells kept', async () => {
  const { encode } = await import(T15H('codec_v3.mjs'));
  const L = await persistLab();
  // Unarmed: an editor exit stores nothing and the settle reads no cell.
  L.setMirror(FIXA.mirror71);
  L.exitEditor();
  const g0 = L.calls.getter;
  L.settle();
  assert(L.calls.setter === 0 && L.calls.getter === g0, 'unarmed hook stored or read cells');
  // Armed by load (no profile in the cells): the unset mirror.
  const p = L.hooks.load();
  assert(p === null && JSON.stringify(L.mirror()) === JSON.stringify(new Array(71).fill(255)), 'load null');
  // An editor exit with profile A's mirror, then the settle: the store.
  L.setMirror(FIXA.mirror71);
  L.exitEditor();
  assert(L.calls.setter === 0, 'store inside the STATE_LOG callback');
  L.settle();
  const want = Array.from(encode(FIXA.profile));
  const got = [];
  for (const i of [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15]) got.push(L.cells[i] & 0xff, (L.cells[i] >> 8) & 0xff);
  assert(JSON.stringify(got) === JSON.stringify(want), 'cells ' + JSON.stringify(got));
  assert([5, 12, 13].every((i) => L.cells[i] === 0x0c80), 'named cells');
  assert(L.hooks.persistState().stores === 1 && JSON.stringify(L.hooks.persistState().lastRecord) === JSON.stringify(want), 'state');
  return { stores: 1 };
});

t('T15: store failures are closed: setter fault, named-cell change, out-of-domain mirror, call inside a callback', async () => {
  const fault = await persistLab({ setterFault: true });
  fault.hooks.load();
  fault.setMirror(FIXA.mirror71); fault.exitEditor();
  await fails(() => fault.settle(), /readback mismatch/);
  const named = await persistLab({ touchNamed: true });
  named.hooks.load();
  named.setMirror(FIXA.mirror71); named.exitEditor();
  await fails(() => named.settle(), /changed named cell/);
  const domain = await persistLab();
  domain.hooks.load();
  const bad = FIXA.mirror71.slice(); bad[0] = 4; // zone 4 is outside the codec domain
  domain.setMirror(bad); domain.exitEditor();
  await fails(() => domain.settle(), /zone/);
  const depth = await persistLab();
  depth.ctx.cbDepth = 1;
  await fails(() => depth.hooks.load(), /inside an emulator callback/);
  return true;
});

t('T15: a changed stored record reloads after the settle; a mirror seed without a cell change does not; a reload with an owed writer fails', async () => {
  const L = await persistLab();
  L.cells.splice(0, 16, ...Array.from({ length: 16 }, () => 0));
  // Store profile A first.
  L.hooks.load(); L.setMirror(FIXA.mirror71); L.exitEditor(); L.settle();
  // A seed of the mirror without a cell change: no reload.
  const seeded = FIXB.mirror71;
  L.setMirror(seeded); L.settle();
  assert(JSON.stringify(L.mirror()) === JSON.stringify(seeded), 'seed was overwritten');
  // A native reset (cells zero): the next settle loads the unset mirror.
  for (let i = 0; i < 16; i++) L.cells[i] = 0;
  L.settle();
  assert(JSON.stringify(L.mirror()) === JSON.stringify(new Array(71).fill(255)), 'reset not followed');
  // Owed writer and a changed record in one settle.
  const W = await persistLab();
  W.hooks.load(); W.setMirror(FIXA.mirror71); W.exitEditor(); W.settle();
  const OWNER = 0xa031ed04;
  W.write(OWNER, Buffer.from([0]));
  W.l.hooks.get(0x60a8f2be)[0]({}, { d0: 1 });
  W.l.hooks.get(0x60a8f4c1)[0]({}, {});
  W.write(OWNER, Buffer.from([2]));
  W.l.hooks.get(0x60a8f647)[0]({}, {});
  W.cells[0] ^= 1;
  await fails(() => W.settle(), /stored record changed in a settle that owes the writer/);
  return true;
});

t('T15: persistence relations fail on wrong values (profileA, storedFixture, reload, differs, slot, saved, saveTitle, store comparison, art)', async () => {
  const R = await import(T15H('relations_t15_v10.mjs'));
  const h = await import(T15H('afon_hooks_v14.mjs'));
  const { encode } = await import(T15H('codec_v3.mjs'));
  const cellsFor = (profile) => { const c = Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? 0x0c80 : 0)); const b = encode(profile); let o = 0; for (const i of h.T15_UNNAMED) { c[i] = b[o] | (b[o + 1] << 8); o += 2; } return c; };
  const st = (over) => ({ mirror71: FIXA.mirror71.slice(), cells5b82: cellsFor(FIXA.profile), persist: { stores: 1, lastRecord: Array.from(encode(FIXA.profile)) }, target: [1], halfTarget: [1], owner: 2, slots: [], sizeRecord: [], saves: [], ...over });
  const run = (check, before, after, env) => { const j = createJudge(); R.judgePersist(j, 'op', check, before, after, { self: {}, recorded: {}, fixtures: { A: FIXA, B: FIXB }, result: null, ...env }); return j.out; };
  const bad = (out) => out.some((x) => !x.ok);
  // profileA: A' anchored to the K1e EXIF 8 edit.
  const k1e = { half: { k5962: [0, 0, 526, 0, 0, 0], k88b2: [409] } };
  const good = run({ kind: 'profileA', session: 'k', op: 'x' }, null, st({}), { recorded: { k: { x: k1e } } });
  assert(!bad(good), 'profileA good ' + JSON.stringify(good.filter((x) => !x.ok)));
  const wrong = run({ kind: 'profileA', session: 'k', op: 'x' }, null, st({}), { recorded: { k: { x: { half: { k5962: [0, 0, 400, 0, 0, 0], k88b2: [409] } } } } });
  assert(bad(wrong), 'profileA wrong EXIF 8 position passed');
  // storedFixture: no store is not vacuous.
  const bst = st({ mirror71: FIXB.mirror71.slice(), cells5b82: cellsFor(FIXB.profile), persist: { stores: 0, lastRecord: null } });
  assert(bad(run({ kind: 'storedFixture', profile: 'B' }, null, bst)), 'storedFixture without a store passed');
  // reload: a changed non-table mirror byte fails.
  const saved = st({});
  const changed = st({}); changed.mirror71[0x21] ^= 1;
  assert(bad(run({ kind: 'reload', session: 's', op: 'o' }, null, changed, { recorded: { s: { o: saved } }, result: { decoded: true } })), 'reload with a changed byte passed');
  // targetEquals with differs: equal targets fail.
  assert(bad(run({ kind: 'targetEquals', session: 's', op: 'o', field: 'target', differs: ['l'] }, null, st({}), { recorded: { s: { o: st({}) } }, self: { l: st({}) } })), 'differs passed on equal targets');
  // C1: a failed second write (readback is not v2).
  assert(bad(run({ kind: 'slot', key: 0x99a1, index: 0, value: 10 }, null, st({ slots: [{ key: 0x99a1, index: 0, value: 5 }] }))), 'slot readback passed');
  // save: no fresh posted M fails.
  assert(bad(run({ kind: 'saved', op: 'm' }, null, st({ saves: [] }), { self: { m: st({ saves: [] }) } })), 'saved without a fresh M passed');
  assert(bad(run({ kind: 'saveTitle', literal: '2.AF' }, null, st({ texts: ['3.', 'Displays'] }))), 'wrong title passed');
  // store comparison: extra difference, two matches, empty difference.
  const mk = (cells, extra) => { const M = Buffer.alloc(256); cells.forEach((v, i) => M.writeUInt16LE(v, 64 + 2 * i)); if (extra) M[200] = 9; return { M: M.toString('base64'), E: Buffer.alloc(8).toString('base64') }; };
  const k2cells = Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? 0x0c80 : 0));
  const ca = cellsFor(FIXA.profile);
  const cmp = (cand, ctl, state) => { const j = createJudge(); R.judgeStoreCompare(j, 'cmp', cand, ctl, state); return j.out; };
  assert(!bad(cmp(mk(ca), mk(k2cells), { cells5b82: ca })), 'store compare good');
  assert(bad(cmp(mk(ca, true), mk(k2cells), { cells5b82: ca })), 'extra difference passed');
  assert(bad(cmp(mk(k2cells), mk(k2cells), { cells5b82: k2cells })), 'empty difference passed');
  const twice = (() => { const d = mk(ca); const M = Buffer.from(d.M, 'base64'); ca.forEach((v, i) => M.writeUInt16LE(v, 128 + 2 * i)); return { M: M.toString('base64'), E: d.E }; })();
  assert(bad(cmp(twice, mk(k2cells), { cells5b82: ca })), 'two matches passed');
  // art: a short trace fails.
  const tr = [{ named: [1], hash: 'a' }, { named: [2], hash: 'b' }];
  const aj = createJudge(); R.judgeArt(aj, 'art', tr.slice(0, 1), tr);
  assert(aj.out.some((x) => !x.ok), 'short art trace passed');
  return true;
});

t('T15: the plan validator refuses a forward or missing nvramFrom and persistence fields outside a persistence session', async () => {
  const P = await import(T15H('plan_v15.mjs'));
  const clone = JSON.parse(JSON.stringify(P.PLAN));
  clone.plans.persist = clone.plans.persist.filter((x) => x !== 'p-a-save');
  assert(P.validatePlans(clone).some((x) => /nvramFrom p-a-save is not an earlier session/.test(x)), 'missing seed accepted');
  const c2 = JSON.parse(JSON.stringify(P.PLAN));
  c2.sessions.k1e.nvramFrom = 'k2';
  assert(P.validatePlans(c2).some((x) => /persistence fields outside a persistence session/.test(x)), 'nvramFrom outside persistence accepted');
  const c3 = JSON.parse(JSON.stringify(P.PLAN));
  c3.sessions.k1e.ops[0] = { ...c3.sessions.k1e.ops[0], action: 'flip' };
  assert(P.validatePlans(c3).some((x) => /persistence action outside a persistence session/.test(x)), 'persistence action outside accepted');
  return { persistOps: P.expectedOps('persist').length, identityOps: P.expectedOps('identity').length };
});

t('T15: the parent checks require the v13 modules, forbid the v12 ones, and check the NVRAM documents and the run-4 regression', () => {
  for (const f of ['real_v9.mjs', 'afon_hooks_v9.mjs', 'session_v2.mjs', 'gate_v3.mjs', 'plan_v2.mjs', 'exec_v6.mjs', 'fake_v18.mjs']) {
    const e = checkEntries([{ kind: 'load', path: 'C:/x/' + f, sha256: 'h' }], null, ['C:/x'], { mode: 'real' });
    assert(e.problems.includes('mode real loaded ' + f), f);
  }
  const none = checkEntries([], null, ['C:/x'], { mode: 'real' });
  for (const f of ['real_v24.mjs', 'session_v5.mjs', 'codec_v3.mjs', 'relations_t15_v10.mjs', 'afon_hooks_v14.mjs']) assert(none.problems.includes('inventory lacks the load of ' + f), f);
  const dir = fs.mkdtempSync(path.join(SCRATCH, 'nv-'));
  const base = { ok: true, plan: 'identity', planSha: 'p', mode: 'real', executed: ['a'], relations: { evaluated: 1, failed: 0 }, identity: { sha256: 'x' }, recorder: [] };
  fs.writeFileSync(path.join(dir, 'c.json'), JSON.stringify({ ...base, nvram: [{ session: 'p1', file: 'nvram-p1.json', sha256: 'aa', bytes: 2 }] }));
  const want = { plan: 'identity', planSha: 'p', mode: 'real', expected: ['a'], persistSessions: ['p1'], run4Required: true };
  const r1 = checkCompletion(path.join(dir, 'c.json'), want, dir, [{ path: 'nvram-p1.json', sha256: 'bb', bytes: 2 }]);
  assert(r1.problems.some((x) => /NVRAM document differs/.test(x)) && r1.problems.some((x) => /run-4 regression not run/.test(x)), r1.problems.join(','));
  const r2 = checkCompletion(path.join(dir, 'c.json'), { ...want, persistSessions: ['p1', 'p2'] }, dir, []);
  assert(r2.problems.some((x) => /NVRAM documents for/.test(x)), 'missing document session');
  return true;
});

t('T15: the run-4 inputs are authenticated against the pinned manifest; a tampered input is refused', async () => {
  const { authenticateRun4 } = await import(T15H('run4_v1.mjs'));
  const ok = authenticateRun4(REFS15.run4, WS);
  assert(ok.checked.length === REFS15.run4.files.length, 'authenticated');
  const dir = fs.mkdtempSync(path.join(SCRATCH, 'r4-'));
  const R = REFS15.run4;
  fs.mkdirSync(path.join(dir, R.dir), { recursive: true });
  fs.mkdirSync(path.join(dir, path.dirname(R.manifest)), { recursive: true });
  fs.copyFileSync(path.join(WS, R.base, R.manifest), path.join(dir, R.manifest));
  for (const f of R.files) fs.copyFileSync(path.join(WS, R.base, R.dir, f), path.join(dir, R.dir, f));
  const tampered = path.join(dir, R.dir, 'log.jsonl');
  fs.appendFileSync(tampered, '{}\n');
  await fails(() => authenticateRun4({ ...R, base: '.' }, dir), /differs from its manifest entry/);
  await fails(() => authenticateRun4({ ...R, base: '.', manifestSha256: '0'.repeat(64) }, dir), /manifest digest differs/);
  return true;
});

t('T15: the run-4 comparator passes on equal records and fails on a changed observation or a missing row', async () => {
  const { compareRun4 } = await import(T15H('exec_v22.mjs'));
  const dir = fs.mkdtempSync(path.join(SCRATCH, 'cmp-'));
  const now = fs.mkdtempSync(path.join(SCRATCH, 'now-'));
  const row = { before: { a: 1 }, after: { a: 2 }, ident: null };
  fs.writeFileSync(path.join(dir, 'identity.json'), JSON.stringify({ planSha: 'old', rows: { 'old:s:o': row } }));
  fs.writeFileSync(path.join(dir, 'log.jsonl'), JSON.stringify({ id: 'o', session: 's', pass: true, problems: [], settle: null, before: {}, after: {}, sourceMap: { fields: 'x', relations: [] } }) + '\n');
  fs.writeFileSync(path.join(dir, 'refresh-s.jsonl'), 'r\n');
  fs.writeFileSync(path.join(dir, 'session-s.jsonl'), '{"step":"x"}\n');
  const run4 = { dir, sessions: ['s'], refresh: ['s'] };
  const logNow = [{ id: 'o', session: 's', pass: true, problems: [], settle: null, before: {}, after: {}, sourceMap: { fields: 'y', relations: [] } }];
  const cmp = (rows, log) => { const j = createJudge(); compareRun4(j, run4, { rows, planSha: 'new', sessionLines: { s: ['{"step":"x"}'] }, refreshBufs: { s: Buffer.from('r\n') }, log, opsOf: () => ['o'] }); return j.out.filter((x) => !x.ok); };
  assert(cmp({ 'new:s:o': row }, logNow).length === 0, 'equal records failed');
  assert(cmp({ 'new:s:o': { ...row, after: { a: 3 } } }, logNow).length > 0, 'changed observation passed');
  assert(cmp({}, logNow).length > 0, 'missing row passed');
  return true;
});

// ---------------- T15 v14 (code review run-20261125-141019-review corrections) ----------------
t('T15 v14 correction 1: every persistence AF-ON edge is judged for edge health; wrong status, disabled and missing fail', async () => {
  const R = await import(T15H('relations_t15_v10.mjs'));
  const run = (after) => { const j = createJudge(); R.judgeAfonEdge(j, 'e', after); return j.out; };
  assert(run({ edge: { status: 0, enabled: 1 } }).every((x) => x.ok), 'healthy edge failed');
  assert(run({ edge: { status: 1, enabled: 1 } }).some((x) => !x.ok), 'wrong status passed');
  assert(run({ edge: { status: 0, enabled: 0 } }).some((x) => !x.ok), 'disabled passed');
  assert(run({}).some((x) => !x.ok), 'missing edge passed');
  // The executor applies it to every AF-ON key op of a persistence session, including B's zone sequence.
  const src = fs.readFileSync(path.join(HERE, 'exec_v22.mjs'), 'utf8');
  assert(/if \(op\.action === 'key' && op\.key === 'afon'\) judgeAfonEdge\(judge, op\.id, r\.after\);/.test(src), 'executor hook');
  const P = await import(T15H('plan_v15.mjs'));
  const afonOps = P.PLAN.sessions['p-b-save'].ops.filter((o) => o.action === 'key' && o.key === 'afon');
  assert(afonOps.length >= 14, 'B zone sequence AF-ON edges ' + afonOps.length);
  return { bAfonEdges: afonOps.length };
});

t('T15 v14 correction 3: the save witness requires the shooting screen at the end', async () => {
  const R = await import(T15H('relations_t15_v10.mjs'));
  const ev = [{ store: 'M', posted: true, status: 0 }];
  const run = (screen) => { const j = createJudge(); R.judgePersist(j, 'op', { kind: 'saved', op: 'm' }, null, { saves: ev, screen }, { self: { m: { saves: [] } }, recorded: {}, fixtures: null, result: null }); return j.out; };
  assert(run('shooting').every((x) => x.ok), 'good save failed');
  assert(run('menu').some((x) => !x.ok), 'a posted M on the wrong final screen passed');
  return true;
});

t('T15 v14 correction 4: C1 preservation is checked right after Assign and right after Recall; an Assign change restored by Recall fails', async () => {
  const P = await import(T15H('plan_v15.mjs'));
  const ids = P.PLAN.sessions['p-a-open'].ops.map((o) => o.id);
  const ia = ids.indexOf('pao-c1-after-assign');
  const ir = ids.indexOf('pao-c1-after-recall');
  assert(ia === ids.indexOf('pao-c1-assign-ok') + 1 && ir === ids.indexOf('pao-c1-recall-ok') + 1, 'check positions ' + ia + ' ' + ir);
  for (const id of ['pao-c1-after-assign', 'pao-c1-after-recall']) {
    const c = P.PLAN.sessions['p-a-open'].ops.find((o) => o.id === id).persistCheck;
    assert(c.kind === 'unchangedSince' && c.op === 'pao-c1-v1', id);
  }
  const R = await import(T15H('relations_t15_v10.mjs'));
  const base = { cells5b82: Array(16).fill(1), mirror71: Array(71).fill(2) };
  const changed = { cells5b82: Array(16).fill(1).map((v, i) => (i === 0 ? 9 : v)), mirror71: Array(71).fill(2) };
  const judgeAt = (after) => { const j = createJudge(); R.judgePersist(j, 'op', { kind: 'unchangedSince', op: 'v1' }, null, after, { self: { v1: base }, recorded: {}, fixtures: null, result: null }); return j.out; };
  assert(judgeAt(changed).some((x) => !x.ok), 'Assign change passed');
  assert(judgeAt(base).every((x) => x.ok), 'restored state failed');
  // A skipped Recall leaves v2 on the witness: the readback check fails.
  const j2 = createJudge();
  R.judgePersist(j2, 'op', { kind: 'slot', key: 0x99a1, index: 0, value: 5 }, null, { slots: [{ key: 0x99a1, index: 0, value: 10 }] }, { self: {}, recorded: {}, fixtures: null, result: null });
  assert(j2.out.some((x) => !x.ok), 'skipped Recall passed');
  return true;
});

t('T15 v14 correction 5: an omitted B prerequisite fails the fixture relation', async () => {
  const R = await import(T15H('relations_t15_v10.mjs'));
  const m = FIXB.mirror71.slice();
  m[0x24] = 2; // aux90d1 back at its factory value: the zone-candidate prerequisite (aux90d1 = 1) is missing
  const j = createJudge();
  R.judgePersist(j, 'op', { kind: 'mirrorFixture', profile: 'B' }, null, { mirror71: m }, { self: {}, recorded: {}, fixtures: { A: FIXA, B: FIXB }, result: null });
  assert(j.out.some((x) => !x.ok), 'omitted prerequisite passed');
  return true;
});

t('T15 v14 correction 5: the session NVRAM host folds M, E, SCPU words, SCPU memory and the clock, chains, and keeps teardown saves', async () => {
  const { createNvramHost } = await import(T15H('session_v5.mjs'));
  const doc = await import(pathToFileURL(path.join(WS, 'om-emu', 'emu', 'src', 'lab', 'nvramdoc.mjs')).href);
  const fns = { hostNow: doc.hostNow, nvramDecode: doc.nvramDecode, nvramSave: doc.nvramSave, nvramSaveScpu: doc.nvramSaveScpu, nvramSaveScpuMemory: doc.nvramSaveScpuMemory };
  const a = createNvramHost({ nvramSeed: null, clock: 1764000000 }, fns);
  assert(a.nv.load() === null && a.nv.doc() === null && a.nv.now() === 1764000000, 'fresh host');
  a.nv.save('M', Uint8Array.from([1, 2, 3]));
  a.nv.save('E', Uint8Array.from([9]));
  a.nv.saveScpu({ 0: 5, 8: 6 });
  a.nv.saveScpuMemory({ clock_offset: 7, clock_status: 1, words: { 1: 2 } });
  const d1 = a.doc();
  assert(d1 && d1.M && d1.E && d1.scpu && d1.clock_offset === 7 && d1.scpu_words && d1.model, 'folded document ' + JSON.stringify(Object.keys(d1 || {})));
  // Chained: the next session's seed is this final document; its load decodes it, and its saves fold onto a copy.
  const b = createNvramHost({ nvramSeed: d1, clock: 1764000000 }, fns);
  const loaded = b.nv.load();
  assert(loaded && Array.from(loaded.M) .join() === '1,2,3' && Array.from(loaded.E).join() === '9' && loaded.clock_offset === 7, 'seed decode');
  b.nv.save('M', Uint8Array.from([4]));
  assert(Buffer.from(b.doc().M, 'base64').join() === '4' && Buffer.from(d1.M, 'base64').join() === '1,2,3', 'fold onto a copy, seed untouched');
  // A save after the drive (teardown) is in the document read afterwards.
  const read = b.doc;
  b.nv.saveScpuMemory({ clock_offset: 8, clock_status: 1, words: {} });
  assert(read().clock_offset === 8, 'teardown save');
  return true;
});

t('T15 v14 correction 2: the run-4 comparison includes the settle late-return rows; missing, extra and changed rows fail', async () => {
  const { compareRun4 } = await import(T15H('exec_v22.mjs'));
  const mkdirs = () => [fs.mkdtempSync(path.join(SCRATCH, 'l4-')), fs.mkdtempSync(path.join(SCRATCH, 'ln-'))];
  const row = { before: {}, after: {}, ident: null };
  const lr = (over) => JSON.stringify({ step: 'settle-late-return', op: 'o', predicted: 1, actual: 2, overNs: 1, cap: 9, tag: 's', ...over });
  const setup = (oldLines, newLines) => {
    const [dir, now] = mkdirs();
    fs.writeFileSync(path.join(dir, 'identity.json'), JSON.stringify({ planSha: 'old', rows: { 'old:s:o': row } }));
    const logRow = { id: 'o', session: 's', pass: true, problems: [], settle: null, before: {}, after: {}, sourceMap: { relations: [] } };
    fs.writeFileSync(path.join(dir, 'log.jsonl'), JSON.stringify(logRow) + '\n');
    fs.writeFileSync(path.join(dir, 'session-s.jsonl'), oldLines.join('\n') + '\n');
    const j = createJudge();
    compareRun4(j, { dir, sessions: ['s'], refresh: [] }, { rows: { 'new:s:o': row }, planSha: 'new', sessionLines: { s: newLines }, log: [logRow], opsOf: () => ['o'] });
    return j.out.filter((x) => !x.ok && x.field === 'late');
  };
  assert(setup([lr({})], [lr({}), '{"step":"other"}']).length === 0, 'equal late rows failed');
  assert(setup([lr({})], []).length > 0, 'missing late row passed');
  assert(setup([lr({})], [lr({}), lr({ op: 'p' })]).length > 0, 'extra late row passed');
  assert(setup([lr({})], [lr({ actual: 3 })]).length > 0, 'changed actual passed');
  assert(setup([lr({})], [lr({ predicted: 0 })]).length > 0, 'changed predicted passed');
  return true;
});

t('T15 v14: references_v2 authenticates the session JSONL files with the other run-4 inputs', async () => {
  const { authenticateRun4 } = await import(T15H('run4_v1.mjs'));
  const R2 = JSON.parse(fs.readFileSync(path.join(HERE, 'fixtures', 'references_v2.json'), 'utf8')).run4;
  const ok = authenticateRun4(R2, WS);
  assert(ok.checked.length === 16 && ok.checked.filter((x) => /session-/.test(x.path)).length === 9, 'checked ' + ok.checked.length);
  return { checked: ok.checked.length };
});

t('T15 v15 (T15b): afon_hooks_v11 is afon_hooks_v10 plus the working-copy restore blocks only', () => {
  const rd = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  let v11 = rd('afon_hooks_v11.mjs');
  const head = v11.indexOf('// Combined AF-ON hook, one labelled change.');
  assert(head > 0 && v11.slice(0, head).split('\n').every((x) => x === '' || x.startsWith('//')), 'v11 header');
  v11 = v11.slice(head);
  const PAIRS = [["const SHADOW_N = 4;\n","const SHADOW_N = 4;\n// v11 (T15b): the settings working copy 0x8b54 (2300 dwords) and the indexes the editor writes through the native\n// setter while MODE is 1: 1338 MODE_AF_FRAME_POS, 1646 (EXIF 8), 1648 MODE_AF_FRAME_POS_CW.\nconst WORK = 0x62952724;\nconst WORK_N = 2300;\nconst WORK_LEAK = [1338, 1646, 1648];\nconst WORK_SHADOW = 1339;\n"],["  const st = { zoneSnap: null, sizeOpen: false, inited: false, globalSnap: null, shadowSnap: null, heldPos: null, sizeSnap: null };","  const st = { zoneSnap: null, sizeOpen: false, inited: false, globalSnap: null, shadowSnap: null, heldPos: null, sizeSnap: null, workSnap: null };"],["      st.heldPos = readU16(LIVE.k5962.addr + 2);\n      editorObj = null;","      st.heldPos = readU16(LIVE.k5962.addr + 2);\n      st.workSnap = readBytes(WORK, WORK_N * 4);\n      editorObj = null;"],["  // T15 persistence state and functions (armed only by the load operation).","  // v11 (T15b): at the editor exit only (leave), the WORK_LEAK dwords go back to their values at the editor entry, on\n  // both address aliases. Not called from the editor-copy returns. The row also lists every other working-copy\n  // index that changed while the editor was open (reported, not restored; 1339 is the T3m shadow restore).\n  const restoreWork = (why) => {\n    if (!st.workSnap) return null;\n    const now = readBytes(WORK, WORK_N * 4);\n    const row = { step: 'work-restore', why, restored: [], other: [], writes: [] };\n    for (const i of WORK_LEAK) {\n      const was = st.workSnap.readUInt32LE(i * 4);\n      const got = now.readUInt32LE(i * 4);\n      const cell = st.workSnap.subarray(i * 4, i * 4 + 4);\n      const at = (WORK + i * 4) >>> 0;\n      row.writes.push(writeBytes(at, cell), writeBytes(aliasOf(at), cell));\n      row.restored.push({ index: i, from: got, to: was });\n    }\n    for (let i = 0; i < WORK_N; i++) {\n      if (WORK_LEAK.includes(i)) continue;\n      const was = st.workSnap.readUInt32LE(i * 4);\n      const got = now.readUInt32LE(i * 4);\n      if (was !== got) row.other.push({ index: i, from: was, to: got, shadow: i === WORK_SHADOW });\n    }\n    ctx.emit('behaviour', { ...row, label: 'EMULATOR-ONLY T15b: at the editor exit, the working-copy cells 0x8b54[1338], [1646] and [1648] the AF-ON editor wrote through the native setter return to their values at the editor entry (both aliases). Role: behaviour.' });\n    return row;\n  };\n  // T15 persistence state and functions (armed only by the load operation)."],["    restoreLeaks('leave-' + why);\n    armCopy = copiesWhileFlag === 0;","    restoreLeaks('leave-' + why);\n    restoreWork('leave-' + why);\n    st.workSnap = null;\n    armCopy = copiesWhileFlag === 0;"],["    st.heldPos = null;\n    editorObj = null;\n    copiesWhileFlag = 0;\n    armCopy = false;\n    writeByte(MODE, 1);","    st.heldPos = null;\n    st.workSnap = null;\n    editorObj = null;\n    copiesWhileFlag = 0;\n    armCopy = false;\n    writeByte(MODE, 1);"]];
  for (const [a, b] of PAIRS.slice().reverse()) {
    assert(v11.split(b).length === 2, 'block once: ' + b.slice(0, 60));
    v11 = v11.replace(b, () => a);
  }
  assert(v11 === rd('afon_hooks_v10.mjs'), 'afon_hooks_v11 differs from v10 beyond the T15b blocks');
  // Sol correction 2 (T15b review): the restore runs from leave only, not from the editor-copy returns.
  const src = rd('afon_hooks_v11.mjs');
  const calls = src.split('restoreWork(').length - 1;
  assert(calls === 1 && src.includes("    restoreLeaks('leave-' + why);\n    restoreWork('leave-' + why);\n"), 'restoreWork call sites ' + calls);
  return { blocks: PAIRS.length };
});

t('T15 v15 (T15b): the editor exit restores 0x8b54[1338], [1646] and [1648] on both aliases to their entry values, and reports other changes', async () => {
  const L = await persistLab({ hooks: 'afon_hooks_v11.mjs' });
  const rows = [];
  L.ctx.emit = (kind, row) => { if (row && row.step === 'work-restore') rows.push(row); };
  const WORK = 0x62952724;
  const at = (i) => WORK + i * 4;
  const put = (i, v) => { const b = Buffer.alloc(4); b.writeUInt32LE(v, 0); L.write(at(i), b); L.write(at(i) + 0x40000000, b); };
  const get = (a) => L.read(a, 4).readUInt32LE(0);
  for (const i of [1338, 1646, 1648, 1500]) put(i, 526);
  // Before the editor: no snapshot, so an exit restores nothing.
  // The editor opens: the first hooked getter call at MODE 1 takes the snapshot (noteEntry).
  L.write(0xa031eef7, Buffer.from([1]));
  L.l.call(0x60063380, { d0: 0x8b54, d1: 1338 });
  // The native setter body writes the edit positions (simulated stores, both aliases as the firmware sees them).
  put(1338, 292); put(1648, 409); put(1646, 409); put(1646, 526); put(1500, 7);
  L.exitEditor();
  assert(rows.length === 1, 'one restore row ' + rows.length);
  for (const i of [1338, 1646, 1648]) {
    assert(get(at(i)) === 526 && get(at(i) + 0x40000000) === 526, 'restored ' + i + ': ' + get(at(i)) + '/' + get(at(i) + 0x40000000));
  }
  assert(get(at(1500)) === 7, 'an unlisted index is not restored');
  assert(JSON.stringify(rows[0].other) === JSON.stringify([{ index: 1500, from: 526, to: 7, shadow: false }]), 'other ' + JSON.stringify(rows[0].other));
  assert(JSON.stringify(rows[0].restored.map((x) => [x.index, x.from, x.to])) === JSON.stringify([[1338, 292, 526], [1646, 526, 526], [1648, 409, 526]]), 'restored rows');
  assert(rows[0].writes.every((w) => w === true), 'writes');
  // A second exit without a new entry restores nothing more.
  put(1338, 111);
  L.exitEditor();
  assert(get(at(1338)) === 111 && rows.length === 1, 'restore without a new snapshot');
  return { restored: 3 };
});

t('T15 v15 (T15b owner decision): the store comparison allows M offset 4 and nothing else beyond 2-3 and the unnamed cells', async () => {
  const R = await import(T15H('relations_t15_v3.mjs'));
  const h = await import(T15H('afon_hooks_v11.mjs'));
  const { encode } = await import(T15H('codec_v3.mjs'));
  const cellsFor = (profile) => { const c = Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? 0x0c80 : 0)); const b = encode(profile); let o = 0; for (const i of h.T15_UNNAMED) { c[i] = b[o] | (b[o + 1] << 8); o += 2; } return c; };
  const k2cells = Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? 0x0c80 : 0));
  const ca = cellsFor(FIXA.profile);
  const mk = (cells, set) => { const M = Buffer.alloc(256); cells.forEach((v, i) => M.writeUInt16LE(v, 64 + 2 * i)); for (const [o, v] of set || []) M[o] = v; return { M: M.toString('base64'), E: Buffer.alloc(8).toString('base64') }; };
  const cmp = (cand, ctl, state) => { const j = createJudge(); R.judgeStoreCompare(j, 'cmp', cand, ctl, state); return j.out; };
  const bad = (out) => out.some((x) => !x.ok);
  assert(!bad(cmp(mk(ca, [[4, 3]]), mk(k2cells, [[4, 2]]), { cells5b82: ca })), 'offset 4 difference failed');
  assert(bad(cmp(mk(ca, [[5, 1]]), mk(k2cells), { cells5b82: ca })), 'offset 5 difference passed');
  assert(bad(cmp(mk(ca, [[1, 1]]), mk(k2cells), { cells5b82: ca })), 'offset 1 difference passed');
  assert(bad(cmp(mk(k2cells, [[4, 3]]), mk(k2cells, [[4, 2]]), { cells5b82: k2cells })), 'a difference at offset 4 alone counted as the profile difference');
  return true;
});

t('T15 v15: the parent checks require afon_hooks_v11 and relations_t15_v3 and forbid afon_hooks_v10 in real mode', async () => {
  const X = await import(T15H('exitcheck_v15.mjs'));
  assert(X.REQUIRED_LOADS.includes('afon_hooks_v11.mjs') && X.REQUIRED_LOADS.includes('relations_t15_v3.mjs') && !X.REQUIRED_LOADS.includes('afon_hooks_v10.mjs'), 'required');
  assert(X.MODE_FORBIDDEN.real.includes('afon_hooks_v10.mjs') && X.MODE_FORBIDDEN.real.includes('relations_t15_v2.mjs') && X.MODE_FORBIDDEN.real.includes('real_v11.mjs'), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v12.mjs') && X.MODE_LOADS.fake.includes('fake_v8.mjs'), 'mode loads');
  return true;
});

t('T15 v16 (T15c): afon_hooks_v12 is afon_hooks_v11 plus the seed and carry blocks only; one seed call (noteEntry), one restore call (leave)', () => {
  const rd = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  let v12 = rd('afon_hooks_v12.mjs');
  const head = v12.indexOf('// v11 (T15b,');
  assert(head > 0 && v12.slice(0, head).split('\n').every((x) => x === '' || x.startsWith('//')), 'v12 header');
  v12 = v12.slice(head);
  const PAIRS = [["const WORK_LEAK = [1338, 1646, 1648];\n","const WORK_LEAK = [1338, 1646, 1648];\n// v12 (T15c): the cells the editor uses between sessions. Positions are seeded from the mirror bank at entry\n// (1338 bank 0 landscape, 1646 bank 2 EXIF 8, 1648 bank 4 EXIF 6). The zone cells 163 (MODE_AF_AREA_TYPE) and 240\n// (MODE_AF_AREA_TYPE_SAVE) are carried: their values at the last AF-ON exit are written back at the next entry.\n// All five return to their pre-entry (stock) values at the exit.\nconst WORK_SEED = [[1338, 0], [1646, 2], [1648, 4]];\nconst WORK_CARRY = [163, 240];\nconst WORK_STOCK = [1338, 1646, 1648, 163, 240];\n"],["  const restoreWork = (why) => {","  // v12 (T15c): AF-ON values of the carried zone cells at the last exit (null before the first exit).\n  let workCarry = null;\n  const putWork = (i, v) => {\n    const b = Buffer.alloc(4);\n    b.writeUInt32LE(v >>> 0, 0);\n    const at = (WORK + i * 4) >>> 0;\n    return [writeBytes(at, b), writeBytes(aliasOf(at), b)];\n  };\n  // v12 (T15c): at the editor entry, after the stock snapshot, give the editor its AF-ON cells.\n  const seedWork = () => {\n    const row = { step: 'work-seed', seeded: [], writes: [] };\n    for (const [i, b] of WORK_SEED) {\n      const v = readU16(slotAddr(0x5962, b));\n      if (v === 0xffff) continue;\n      row.seeded.push({ index: i, bank: b, from: st.workSnap.readUInt32LE(i * 4), to: v });\n      row.writes.push(...putWork(i, v));\n    }\n    if (workCarry) {\n      for (const i of WORK_CARRY) {\n        row.seeded.push({ index: i, carry: true, from: st.workSnap.readUInt32LE(i * 4), to: workCarry[i] });\n        row.writes.push(...putWork(i, workCarry[i]));\n      }\n    }\n    ctx.emit('behaviour', { ...row, label: 'EMULATOR-ONLY T15c: at the editor entry, the working-copy position cells 0x8b54[1338], [1646] and [1648] take the AF-ON mirror positions of banks 0, 2 and 4, and the zone cells [163] and [240] take their values at the last AF-ON exit (both aliases). Role: behaviour.' });\n    return row;\n  };\n  const restoreWork = (why) => {"],["    const row = { step: 'work-restore', why, restored: [], other: [], writes: [] };\n    for (const i of WORK_LEAK) {","    const row = { step: 'work-restore', why, restored: [], other: [], writes: [] };\n    workCarry = Object.fromEntries(WORK_CARRY.map((i) => [i, now.readUInt32LE(i * 4)]));\n    for (const i of WORK_STOCK) {"],["      if (WORK_LEAK.includes(i)) continue;","      if (WORK_STOCK.includes(i)) continue;"],["label: 'EMULATOR-ONLY T15b: at the editor exit, the working-copy cells 0x8b54[1338], [1646] and [1648] the AF-ON editor wrote through the native setter return to their values at the editor entry (both aliases). Role: behaviour.'","label: 'EMULATOR-ONLY T15b/T15c: at the editor exit, the working-copy cells 0x8b54[1338], [1646], [1648], [163] and [240] return to their stock values from before the editor entry (both aliases); other lists the differences that remain after restoreLeaks. Role: behaviour.'"],["      st.workSnap = readBytes(WORK, WORK_N * 4);\n","      st.workSnap = readBytes(WORK, WORK_N * 4);\n      seedWork();\n"]];
  for (const [a, b] of PAIRS.slice().reverse()) {
    assert(v12.split(b).length === 2, 'block once: ' + b.slice(0, 60));
    v12 = v12.replace(b, () => a);
  }
  assert(v12 === rd('afon_hooks_v11.mjs'), 'afon_hooks_v12 differs from v11 beyond the T15c blocks');
  const src = rd('afon_hooks_v12.mjs');
  assert(src.split('seedWork()').length - 1 === 1 && src.includes('      st.workSnap = readBytes(WORK, WORK_N * 4);\n      seedWork();\n'), 'seedWork call site');
  assert(src.split('restoreWork(').length - 1 === 1 && src.includes("    restoreLeaks('leave-' + why);\n    restoreWork('leave-' + why);\n"), 'restoreWork call site');
  return { blocks: PAIRS.length };
});

t('T15 v16 (T15c): the entry seeds the position cells from the mirror banks and carries the zone cells; every exit restores all five to stock on both aliases', async () => {
  const L = await persistLab({ hooks: 'afon_hooks_v12.mjs' });
  const rows = [];
  L.ctx.emit = (kind, row) => { if (row && (row.step === 'work-restore' || row.step === 'work-seed')) rows.push(row); };
  const WORK = 0x62952724;
  const at = (i) => WORK + i * 4;
  const put = (i, v) => { const b = Buffer.alloc(4); b.writeUInt32LE(v, 0); L.write(at(i), b); L.write(at(i) + 0x40000000, b); };
  const both = (i) => [L.read(at(i), 4).readUInt32LE(0), L.read(at(i) + 0x40000000, 4).readUInt32LE(0)];
  const is = (i, v, what) => { const g = both(i); assert(g[0] === v && g[1] === v, what + ' [' + i + '] ' + JSON.stringify(g) + ' want ' + v); };
  const mirror = (p0, p2, p4) => { const m = Buffer.from(FIXA.mirror71); m.writeUInt16LE(p0, 0x0a); m.writeUInt16LE(p2, 0x0e); m.writeUInt16LE(p4, 0x12); L.setMirror(Array.from(m)); };
  const open = () => { L.write(0xa031eef7, Buffer.from([1])); L.l.call(0x60063380, { d0: 0x8b54, d1: 1338 }); };
  for (const i of [1338, 1646, 1648]) put(i, 526);
  for (const i of [163, 240]) put(i, 2);
  put(1500, 1);
  // First entry: positions from banks 0, 2 and 4 (distinct values); no carry yet.
  mirror(409, 301, 207);
  open();
  is(1338, 409, 'seed bank 0'); is(1646, 301, 'seed bank 2'); is(1648, 207, 'seed bank 4');
  is(163, 2, 'no carry'); is(240, 2, 'no carry');
  // The editor (simulated native stores): a new landscape position, a zone change, an unrelated cell.
  put(1338, 292); put(163, 5); put(240, 3); put(1500, 7);
  L.exitEditor();
  for (const i of [1338, 1646, 1648]) is(i, 526, 'stock after exit 1');
  for (const i of [163, 240]) is(i, 2, 'stock after exit 1');
  is(1500, 7, 'unrelated cell not restored');
  const r1 = rows.filter((r) => r.step === 'work-restore');
  assert(r1.length === 1 && JSON.stringify(r1[0].other) === JSON.stringify([{ index: 1500, from: 1, to: 7, shadow: false }]), 'other ' + JSON.stringify(r1[0] && r1[0].other));
  assert(r1[0].writes.length === 10 && r1[0].writes.every((w) => w === true), 'restore writes');
  // Second entry: the mirror now holds the edited landscape position; the zone cells take their values at exit 1.
  mirror(292, 301, 207);
  open();
  is(1338, 292, 'seed bank 0 again'); is(163, 5, 'carry 163'); is(240, 3, 'carry 240 (distinct from 163)');
  const s2 = rows.filter((r) => r.step === 'work-seed')[1];
  assert(s2 && s2.seeded.filter((x) => x.carry).map((x) => [x.index, x.from, x.to]).join() === '163,2,5,240,2,3', 'carry row ' + JSON.stringify(s2 && s2.seeded));
  put(163, 0);
  L.exitEditor();
  for (const i of [1338, 1646, 1648]) is(i, 526, 'stock after exit 2');
  for (const i of [163, 240]) is(i, 2, 'stock after exit 2');
  // An unset mirror position (0xFFFF) is not seeded.
  mirror(0xffff, 301, 207);
  open();
  is(1338, 526, 'unset bank 0 not seeded'); is(163, 0, 'carry from exit 2');
  return { seeds: rows.filter((r) => r.step === 'work-seed').length };
});

t('T15 v16 (T15c review correction 5): p-b-save compares its saved store with the K2 control', async () => {
  const P = await import(T15H('plan_v6.mjs'));
  const after = P.PLAN.sessions['p-b-save'].after || [];
  assert(after.length === 1 && after[0].kind === 'storeCompare' && after[0].with === 'p-k2-save' && after[0].op === 'pbs-presave', 'p-b-save after ' + JSON.stringify(after));
  assert(P.PLAN.sessions['p-b-save'].ops.some((o) => o.id === 'pbs-presave'), 'pbs-presave op');
  return true;
});

t('T15 v16: the parent checks require afon_hooks_v12 and relations_t15_v4 and forbid afon_hooks_v11 in real mode', async () => {
  const X = await import(T15H('exitcheck_v16.mjs'));
  assert(X.REQUIRED_LOADS.includes('afon_hooks_v12.mjs') && X.REQUIRED_LOADS.includes('relations_t15_v4.mjs') && !X.REQUIRED_LOADS.includes('afon_hooks_v11.mjs'), 'required');
  assert(['afon_hooks_v11.mjs', 'afon_hooks_v10.mjs', 'relations_t15_v3.mjs', 'real_v12.mjs', 'plan_v5.mjs', 'exec_v9.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v13.mjs') && X.MODE_LOADS.fake.includes('fake_v9.mjs'), 'mode loads');
  return true;
});

t('T15 v17 (code review run-20261125-185744-review correction 1): afon_hooks_v13 is afon_hooks_v12 plus flushWork only; restoreWork is called from leave and flushWork', () => {
  const rd = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  let v13 = rd('afon_hooks_v13.mjs');
  const head = v13.indexOf('// v12 (T15c,');
  assert(head > 0 && v13.slice(0, head).split('\n').every((x) => x === '' || x.startsWith('//')), 'v13 header');
  v13 = v13.slice(head);
  const PAIRS = [["  const restoreWork = (why) => {","  // v13 (code review run-20261125-185744-review correction 1): an editor ended by a raw MODE clear (the plan's 'mode' delivery, e.g.\n  // custom-flag-clear) never runs leave, so its stock snapshot is still pending. Before another entry can replace it,\n  // and at the session end, the pending snapshot is restored (carry recorded first). While the flag stays clear and no\n  // entry follows, the cells are left as the editor left them, as in the accepted sessions.\n  const flushWork = (why) => {\n    if (!st.workSnap || readByte(MODE) === 1) return null;\n    const row = restoreWork(why);\n    st.workSnap = null;\n    return row;\n  };\n  const restoreWork = (why) => {"],["  if (shutdownEntry) l.observe(shutdownEntry, () => { leave('session-end'); }, 'EMULATOR-ONLY exit: session-end shutDown');","  if (shutdownEntry) l.observe(shutdownEntry, () => { leave('session-end'); flushWork('session-end'); }, 'EMULATOR-ONLY exit: session-end shutDown');"],["    if (readByte(MODE) === 1) throw new Error('enter while the flag is set');\n","    if (readByte(MODE) === 1) throw new Error('enter while the flag is set');\n    flushWork('mode-clear-before-enter');\n"]];
  for (const [a, b] of PAIRS.slice().reverse()) {
    assert(v13.split(b).length === 2, 'block once: ' + b.slice(0, 60));
    v13 = v13.replace(b, () => a);
  }
  assert(v13 === rd('afon_hooks_v12.mjs'), 'afon_hooks_v13 differs from v12 beyond the correction blocks');
  const src = rd('afon_hooks_v13.mjs');
  assert(src.split('restoreWork(').length - 1 === 2 && src.split('flushWork(').length - 1 === 2, 'call sites');
  return { blocks: PAIRS.length };
});

t('T15 v17 (correction 2): B-like sequence on the real v13 module: entry with mirror and carry, raw MODE clear, entry, ordinary exit; both aliases return to the original distinct stock values', async () => {
  const L = await persistLab({ hooks: 'afon_hooks_v13.mjs' });
  const rows = [];
  L.ctx.emit = (kind, row) => { if (row && (row.step === 'work-restore' || row.step === 'work-seed')) rows.push(row); };
  const WORK = 0x62952724;
  const at = (i) => WORK + i * 4;
  const put = (i, v) => { const b = Buffer.alloc(4); b.writeUInt32LE(v, 0); L.write(at(i), b); L.write(at(i) + 0x40000000, b); };
  const both = (i) => [L.read(at(i), 4).readUInt32LE(0), L.read(at(i) + 0x40000000, 4).readUInt32LE(0)];
  const is = (i, v, what) => { const g = both(i); assert(g[0] === v && g[1] === v, what + ' [' + i + '] ' + JSON.stringify(g) + ' want ' + v); };
  const mirror = (p0, p2, p4) => { const m = Buffer.from(FIXA.mirror71); m.writeUInt16LE(p0, 0x0a); m.writeUInt16LE(p2, 0x0e); m.writeUInt16LE(p4, 0x12); L.setMirror(Array.from(m)); };
  const STOCK = { 1338: 521, 1646: 522, 1648: 523, 163: 2, 240: 4 };
  for (const [i, v] of Object.entries(STOCK)) put(Number(i), v);
  // An ordinary editor session first, so a carry exists (zones 1 and 1, as the accepted B state).
  mirror(526, 526, 526);
  L.hooks.enter();
  put(163, 1); put(240, 1); put(1338, 58);
  L.exitEditor();
  for (const [i, v] of Object.entries(STOCK)) is(Number(i), v, 'stock after the ordinary exit');
  // B's custom entry: seeded from the mirror (58) and the carry (1, 1); then the raw MODE clear (custom-flag-clear).
  mirror(58, 526, 526);
  L.hooks.enter();
  is(1338, 58, 'seed'); is(163, 1, 'carry'); is(240, 1, 'carry');
  L.hooksMod.writeMode(L.ctx, 0);
  is(1338, 58, 'raw clear leaves the cells (as the accepted sessions)'); is(163, 1, 'raw clear leaves the cells');
  // B's exit entry: the pending snapshot is restored before the new snapshot, then the seed again.
  L.hooks.enter();
  const flush = rows.filter((r) => r.step === 'work-restore' && r.why === 'mode-clear-before-enter');
  assert(flush.length === 1, 'one flush row');
  assert(JSON.stringify(flush[0].restored.map((x) => [x.index, x.to])) === JSON.stringify([[1338, 521], [1646, 522], [1648, 523], [163, 2], [240, 4]]), 'flush restores the original stock ' + JSON.stringify(flush[0].restored));
  const seeds = rows.filter((r) => r.step === 'work-seed');
  const last = seeds[seeds.length - 1];
  assert(JSON.stringify(last.seeded.map((x) => [x.index, x.from])) === JSON.stringify([[1338, 521], [1646, 522], [1648, 523], [163, 2], [240, 4]]), 'the new snapshot is the original stock ' + JSON.stringify(last.seeded));
  // The ordinary exit of that entry: the original stock values on both aliases.
  L.exitEditor();
  for (const [i, v] of Object.entries(STOCK)) is(Number(i), v, 'stock after the final exit');
  return { flush: flush.length };
});

t('T15 v17 (correction 2): a leaked working-copy cell fails the store comparison against K2 (M offsets 205488, 205796, 210188)', async () => {
  const R = await import(T15H('relations_t15_v5.mjs'));
  const h = await import(T15H('afon_hooks_v13.mjs'));
  const { encode } = await import(T15H('codec_v3.mjs'));
  const cellsFor = (profile) => { const c = Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? 0x0c80 : 0)); const b = encode(profile); let o = 0; for (const i of h.T15_UNNAMED) { c[i] = b[o] | (b[o + 1] << 8); o += 2; } return c; };
  const k2cells = Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? 0x0c80 : 0));
  const cb = cellsFor(FIXB.profile);
  const mk = (cells, set) => { const M = Buffer.alloc(212000); cells.forEach((v, i) => M.writeUInt16LE(v, 1446 + 2 * i)); for (const [o, v] of set || []) M.writeUInt32LE(v, o); return { M: M.toString('base64'), E: Buffer.alloc(8).toString('base64') }; };
  const stock = [[205488, 2], [205796, 2], [210188, 526]];
  const cmp = (cand) => { const j = createJudge(); R.judgeStoreCompare(j, 'cmp', cand, mk(k2cells, stock), { cells5b82: cb }); return j.out; };
  const bad = (out) => out.some((x) => !x.ok);
  assert(!bad(cmp(mk(cb, stock))), 'stock cells and B profile passed');
  for (const [o, v] of [[205488, 1], [205796, 1], [210188, 58]]) {
    const leak = stock.map(([oo, vv]) => [oo, oo === o ? v : vv]);
    assert(bad(cmp(mk(cb, leak))), 'leak at ' + o + ' passed');
  }
  return true;
});

t('T15 v17: the parent checks require afon_hooks_v13 and relations_t15_v5 and forbid afon_hooks_v12 in real mode', async () => {
  const X = await import(T15H('exitcheck_v17.mjs'));
  assert(X.REQUIRED_LOADS.includes('afon_hooks_v13.mjs') && X.REQUIRED_LOADS.includes('relations_t15_v5.mjs') && !X.REQUIRED_LOADS.includes('afon_hooks_v12.mjs'), 'required');
  assert(['afon_hooks_v12.mjs', 'afon_hooks_v11.mjs', 'relations_t15_v4.mjs', 'real_v13.mjs', 'plan_v6.mjs', 'exec_v10.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v14.mjs') && X.MODE_LOADS.fake.includes('fake_v10.mjs'), 'mode loads');
  return true;
});

t('T15 v18 (code review run-20261125-190839-review correction 1): armed B sequence on the real v13 module through the deferred store: restore precedes the store, stock survives it on both aliases, the profile cells are stored and the named cells kept', async () => {
  const { encode } = await import(T15H('codec_v3.mjs'));
  const L = await persistLab({ hooks: 'afon_hooks_v13.mjs' });
  const order = [];
  L.ctx.emit = (kind, row) => { if (row && ['work-restore', 'work-seed', 'afon-store'].includes(row.step)) order.push({ step: row.step, why: row.why || null, setter: L.calls.setter }); };
  const WORK = 0x62952724;
  const at = (i) => WORK + i * 4;
  const put = (i, v) => { const b = Buffer.alloc(4); b.writeUInt32LE(v, 0); L.write(at(i), b); L.write(at(i) + 0x40000000, b); };
  const both = (i) => [L.read(at(i), 4).readUInt32LE(0), L.read(at(i) + 0x40000000, 4).readUInt32LE(0)];
  const STOCK = { 1338: 521, 1646: 522, 1648: 523, 163: 2, 240: 4 };
  const stockOk = (what) => { for (const [i, v] of Object.entries(STOCK)) { const g = both(Number(i)); assert(g[0] === v && g[1] === v, what + ' [' + i + '] ' + JSON.stringify(g) + ' want ' + v); } };
  for (const [i, v] of Object.entries(STOCK)) put(Number(i), v);
  // Armed by the load operation (no stored profile), then profile B's mirror.
  assert(L.hooks.load() === null, 'load');
  L.setMirror(FIXB.mirror71);
  const p58 = Buffer.from(FIXB.mirror71).readUInt16LE(0x0a);
  // Ordinary session: zone cells changed, ordinary exit, settle (store 1).
  L.hooks.enter();
  put(163, 1); put(240, 1);
  L.exitEditor();
  L.settle();
  assert(L.hooks.persistState().stores === 1, 'store 1');
  stockOk('after store 1');
  // B's custom entry: seeded from the mirror and the carry; raw MODE clear (custom-flag-clear).
  L.hooks.enter();
  assert(both(1338)[0] === p58 && both(163)[0] === 1 && both(240)[0] === 1, 'seeded ' + JSON.stringify([both(1338), both(163), both(240)]));
  L.hooksMod.writeMode(L.ctx, 0);
  L.settle();
  assert(L.hooks.persistState().stores === 1, 'a raw MODE clear owes no store');
  // B's exit entry (enter, then the ordinary exit), then the settle that runs the owed store.
  L.hooks.enter();
  L.exitEditor();
  const setterBefore = L.calls.setter;
  stockOk('after the exit, before the store');
  L.settle();
  assert(L.hooks.persistState().stores === 2 && L.calls.setter > setterBefore, 'store 2');
  stockOk('after store 2');
  // Order: the flush and the exit restore are recorded before the second store, and no store precedes its restore.
  const flushAt = order.findIndex((r) => r.step === 'work-restore' && r.why === 'mode-clear-before-enter');
  const exitAt = order.findIndex((r, k) => k > flushAt && r.step === 'work-restore' && r.why && r.why.startsWith('leave-'));
  const storeAt = order.findIndex((r, k) => k > exitAt && r.step === 'afon-store');
  assert(flushAt >= 0 && exitAt > flushAt && storeAt > exitAt, 'order ' + JSON.stringify(order));
  assert(order[exitAt].setter === setterBefore, 'the exit restore ran before any store setter call');
  // The stored cells: encode(profileOf(mirror)) in the 13 unnamed cells, the named cells unchanged.
  const want = Array.from(encode(L.hooksMod.profileOf(L.mirror())));
  const got = [];
  for (const i of L.hooksMod.T15_UNNAMED) got.push(L.cells[i] & 0xff, (L.cells[i] >> 8) & 0xff);
  assert(JSON.stringify(got) === JSON.stringify(want), 'cells ' + JSON.stringify(got));
  assert([5, 12, 13].every((i) => L.cells[i] === 0x0c80), 'named cells');
  return { stores: 2, order: order.map((r) => r.step + (r.why ? ':' + r.why : '')).join(',') };
});

t('T15 v18 (T15d): the C1 witness is the working-copy cell 0x8b54[163] (5, then 10), and the C1 slot checks use it', async () => {
  const P = await import(T15H('plan_v8.mjs'));
  assert(JSON.stringify(P.C1_WITNESS) === JSON.stringify({ key: 0x8b54, index: 163, v1: 5, v2: 10 }), 'witness ' + JSON.stringify(P.C1_WITNESS));
  const ops = P.PLAN.sessions['p-a-open'].ops;
  const by = (id) => ops.find((o) => o.id === id);
  for (const [id, v] of [['pao-c1-v1', 5], ['pao-c1-v2', 10]]) {
    const o = by(id);
    assert(o && o.action === 'set' && o.setterKey === 0x8b54 && o.index === 163 && o.value === v, id + ' set');
    assert(o.persistCheck.kind === 'slot' && o.persistCheck.key === 0x8b54 && o.persistCheck.index === 163 && o.persistCheck.value === v, id + ' check');
  }
  const r = by('pao-c1-recall-ok');
  assert(r.persistCheck.kind === 'slot' && r.persistCheck.key === 0x8b54 && r.persistCheck.index === 163 && r.persistCheck.value === 5, 'recall check');
  assert(['pao-c1-after-assign', 'pao-c1-after-recall', 'pao-c1-home'].every((id) => by(id).persistCheck.kind === 'unchangedSince'), 'profile and mirror checks kept');
  return true;
});

t('T15 v18 (T15d): the slot relation reads 0x8b54 from state.work and fails on a wrong or absent value; other keys still read slots', async () => {
  const R = await import(T15H('relations_t15_v6.mjs'));
  const run = (check, after) => { const j = createJudge(); R.judgePersist(j, 'op', check, null, after, { self: {}, recorded: {}, fixtures: null, result: null }); return j.out; };
  const bad = (out) => out.some((x) => !x.ok);
  const w = { kind: 'slot', key: 0x8b54, index: 163, value: 5 };
  assert(!bad(run(w, { work: { 163: 5 }, slots: [] })), 'work 5 failed');
  assert(bad(run(w, { work: { 163: 2 }, slots: [] })), 'work 2 passed');
  assert(bad(run(w, { slots: [{ key: 0x8b54, index: 163, value: 5 }] })), 'absent work passed (a slot entry must not stand in)');
  assert(!bad(run({ kind: 'slot', key: 0x99a1, index: 0, value: 5 }, { slots: [{ key: 0x99a1, index: 0, value: 5 }], work: { 163: 2 } })), 'live key path');
  return true;
});

t('T15 v18 (T15d): real_v15 captures the witness through the firmware getter in the persistence state; fake_v11 C1 saves and restores it', () => {
  const real = fs.readFileSync(path.join(HERE, 'real_v15.mjs'), 'utf8');
  assert(real.includes('      state.work = { 163: assertRead(() => readGetter(ctx, 0x8b54, 163)) };'), 'real capture');
  const at = real.indexOf('state.work = '), p = real.lastIndexOf('if (persist) {', at);
  assert(p > 0 && at - p < 400, 'inside the persistence block');
  const fake = fs.readFileSync(path.join(HERE, 'fake_v11.mjs'), 'utf8');
  assert(fake.includes("if (hit === 'Assign') P.c1 = { half: clone(m.half), work163: P.work163 };") && fake.includes('P.work163 = P.c1.work163;'), 'toy C1');
  return true;
});

t('T15 v18: the parent checks require the v18 modules and forbid the v17-only real path', async () => {
  const X = await import(T15H('exitcheck_v18.mjs'));
  assert(['run_v18.mjs', 'exec_v12.mjs', 'plan_v8.mjs', 'gate_v9.mjs', 'relations_t15_v6.mjs', 'afon_hooks_v13.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(['real_v14.mjs', 'plan_v7.mjs', 'exec_v11.mjs', 'relations_t15_v5.mjs', 'gate_v8.mjs', 'fake_v11.mjs', 'afon_hooks_v12.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v15.mjs') && X.MODE_LOADS.fake.includes('fake_v11.mjs'), 'mode loads');
  return true;
});

t('T15 v19 (code review run-20261128-091539-review correction 1): the witness is captured as the full 32-bit getter word, and a wrong value with the expected low 16 bits fails the relation', async () => {
  const real = await import(T15H('real_v16.mjs'));
  const R = await import(T15H('relations_t15_v6.mjs'));
  const H = await import(T15H('afon_hooks_v13.mjs'));
  const mk = (d0) => {
    const log = { calls: [], resets: 0 };
    const ctx = { native: (x) => x, l: { sim: { registers: () => ({ tag: 'saved' }), reset: (r) => { if (r && r.tag === 'saved') log.resets += 1; } }, call: (addr, regs, a, b, budget) => { log.calls.push({ addr, regs, budget }); return { d0 }; } } };
    return { ctx, log };
  };
  const wrong = mk(0x00010005);
  const w = real.captureWork(wrong.ctx);
  assert(JSON.stringify(w) === JSON.stringify({ 163: 65541 }), 'word ' + JSON.stringify(w));
  assert(wrong.log.calls.length === 1 && wrong.log.calls[0].addr === H.GETTER && wrong.log.calls[0].regs.d0 === 0x8b54 && wrong.log.calls[0].regs.d1 === 163 && wrong.log.calls[0].budget === 200000 && wrong.log.resets === 1, 'call ' + JSON.stringify(wrong.log));
  const run = (work) => { const j = createJudge(); R.judgePersist(j, 'op', { kind: 'slot', key: 0x8b54, index: 163, value: 5 }, null, { work, slots: [] }, { self: {}, recorded: {}, fixtures: null, result: null }); return j.out; };
  assert(run(w).some((x) => !x.ok), 'a wrong value with the expected low 16 bits passed');
  const good = mk(5);
  assert(run(real.captureWork(good.ctx)).every((x) => x.ok), 'the exact value failed');
  assert(H.readGetter(wrong.ctx, 0x5b82, 0) === 5, 'the other cells keep the 16-bit read');
  const src = fs.readFileSync(path.join(HERE, 'real_v16.mjs'), 'utf8');
  assert(src.includes('      state.work = assertRead(() => captureWork(ctx));') && src.includes('readGetter(ctx, 0x5b82, i)'), 'capture site');
  return { word: w[163] };
});

t('T15 v19 (correction 2): sealed reproduction includes work; a changed or missing work at an endpoint without a literal check fails', async () => {
  const E = await import(T15H('expect_v3.mjs'));
  assert(E.PERSIST_FIELDS.includes('work'), 'field');
  const base = Object.fromEntries(E.STATE_FIELDS.map((f) => [f, f === 'slots' ? [] : 0]));
  const st = (work, extra = {}) => ({ ...base, cells5b82: [1], persist: null, saves: [], ...(work === undefined ? {} : { work }), ...extra });
  const sealed = { before: st({ 163: 2 }), after: st({ 163: 2 }), ident: { title: 't', highlight: null, screen: 's' } };
  const ok = E.reproduce(sealed, { before: st({ 163: 2 }), after: st({ 163: 2 }), commit: false });
  assert(ok.problems.length === 0 && ok.fields.work === 'sealed', 'equal ' + JSON.stringify(ok));
  const changed = E.reproduce(sealed, { before: st({ 163: 2 }), after: st({ 163: 7 }), commit: false });
  assert(changed.problems.includes('work differs from the sealed identity row'), 'changed ' + JSON.stringify(changed.problems));
  const missing = E.reproduce(sealed, { before: st(undefined), after: st(undefined), commit: false });
  assert(missing.problems.some((p) => p.includes('work')), 'missing ' + JSON.stringify(missing.problems));
  return true;
});

t('T15 v19: the parent checks require exec_v13, expect_v3 and real_v16, and forbid real_v15, exec_v12 and expect_v2 in real mode', async () => {
  const X = await import(T15H('exitcheck_v19.mjs'));
  assert(['run_v19.mjs', 'exec_v13.mjs', 'expect_v3.mjs', 'plan_v8.mjs', 'relations_t15_v6.mjs', 'afon_hooks_v13.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)) && !X.REQUIRED_LOADS.includes('expect_v2.mjs'), 'required');
  assert(['real_v15.mjs', 'exec_v12.mjs', 'expect_v2.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v16.mjs') && X.MODE_LOADS.fake.includes('fake_v11.mjs'), 'mode loads');
  return true;
});

t('T15 v20 (decision-run4): resetOps enters Reset/Initialize Settings between the seek and Initialize All Settings', async () => {
  const P = await import(T15H('plan_v9.mjs'));
  const ids = P.PLAN.sessions['p-a-open'].ops.map((o) => o.id);
  const at = (id) => ids.indexOf(id);
  assert(at('pao-rs-seek') >= 0 && at('pao-rs-enter') === at('pao-rs-seek') + 1 && at('pao-rs-row') === at('pao-rs-enter') + 1, 'order ' + ids.slice(at('pao-rs-home'), at('pao-rs-back') + 1).join(','));
  const enter = P.PLAN.sessions['p-a-open'].ops[at('pao-rs-enter')];
  assert(enter.action === 'walk' && new RegExp(enter.pattern).test('Reset/Initialize Settings') && !new RegExp(enter.pattern).test('Initialize All Settings'), 'enter op ' + JSON.stringify(enter));
  return { ops: ids.length };
});

t('T15 v20: on fake_v12 the reset without the page entry fails as on the emulator; with it, Initialize All Settings and Yes are reached', async () => {
  const P = await import(T15H('plan_v9.mjs'));
  const F = await import(T15H('fake_v12.mjs'));
  const spec = P.sessionsOf('identity').find((s) => s.id === 'p-a-open');
  const stop = spec.ops.findIndex((o) => o.id === 'pao-rs-yes');
  const drive = async (ops) => {
    let error = null; const done = [];
    try {
      await F.createFakeAdapter({}).runSession(spec, async ({ gate }) => { for (const op of ops) { await gate.perform(op, op.value); done.push(op.id); } }, { presence: () => ({ ok: true, problems: [] }), mode: 'fake', refs: F.fakeRefs(), outDir: SCRATCH, nvramSeedFor: () => null, onNvram: () => {} });
    } catch (e) { error = String(e && e.message || e); }
    return { error, done };
  };
  const withEntry = await drive(spec.ops.slice(0, stop + 1));
  assert(withEntry.error === null && withEntry.done[withEntry.done.length - 1] === 'pao-rs-yes', 'v9 reset ' + JSON.stringify(withEntry.error) + ' last ' + withEntry.done.slice(-1));
  const without = await drive(spec.ops.slice(0, stop + 1).filter((o) => o.id !== 'pao-rs-enter'));
  assert(without.error && without.error.includes('walk: no row matches ^Initialize All Settings$'), 'without the entry: ' + JSON.stringify(without.error));
  return { reached: withEntry.done.length };
});

t('T15 v20: the parent checks require the v20 modules and forbid the v19-only real path', async () => {
  const X = await import(T15H('exitcheck_v20.mjs'));
  assert(['run_v20.mjs', 'exec_v14.mjs', 'plan_v9.mjs', 'gate_v10.mjs', 'expect_v3.mjs', 'relations_t15_v6.mjs', 'afon_hooks_v13.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(['real_v16.mjs', 'plan_v8.mjs', 'gate_v9.mjs', 'exec_v13.mjs', 'fake_v12.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v17.mjs') && X.MODE_LOADS.fake.includes('fake_v12.mjs'), 'mode loads');
  return true;
});

t('T15 v21 (owner: reset keeps the profile): the reset checks are resetKept after 1,500 ms and unchangedSince; the presses after it and p-a-reopen expect profile A', async () => {
  const P = await import(T15H('plan_v10.mjs'));
  const ops = P.PLAN.sessions['p-a-open'].ops;
  const by = (id) => ops.find((o) => o.id === id);
  const y = by('pao-rs-yes');
  assert(y.idleMs === 1500 && JSON.stringify(y.persistCheck) === JSON.stringify({ kind: 'resetKept', op: 'pao-rs-home', session: 'p-fresh', freshOp: 'pfr-load', key: 0x8b54, index: 163 }), 'rs-yes ' + JSON.stringify(y));
  assert(JSON.stringify(by('pao-rs-back').persistCheck) === JSON.stringify({ kind: 'unchangedSince', op: 'pao-rs-home' }), 'rs-back');
  const rsPress = ops.filter((o) => o.id.startsWith('pao-rs-') && o.persistCheck && o.persistCheck.kind === 'targetEquals');
  assert(rsPress.length === 1 && rsPress[0].id === 'pao-rs-af-down' && rsPress[0].persistCheck.session === 'p-a-save' && rsPress[0].persistCheck.op === 'pas-l-af-down', 'reset press ' + JSON.stringify(rsPress));
  const anyPress = JSON.stringify(ops.filter((o) => o.id.startsWith('pao-rs-'))).includes('targetLiteral');
  assert(!anyPress, 'a reset press still expects ALL');
  const par = P.PLAN.sessions['p-a-reopen'];
  const load = par.ops.find((o) => o.id === 'par-load');
  assert(par.nvramFrom === 'p-a-open' && JSON.stringify(load.persistCheck) === JSON.stringify({ kind: 'reload', session: 'p-a-save', op: 'pas-presave' }), 'par-load');
  assert(!JSON.stringify(par.ops).includes('equalsFresh'), 'p-a-reopen still expects the fresh press');
  assert(P.validatePlans(P.PLAN).length === 0, 'validate');
  return { rsPressChecks: rsPress.length };
});

t('T15 v21: resetKept passes only when the cells and mirror are kept and the witness is back at a different fresh value', async () => {
  const R = await import(T15H('relations_t15_v7.mjs'));
  const cells = [1, 2, 3, 4, 5, 3200, 7, 8, 9, 10, 11, 12, 3200, 3200, 15, 16];
  const mirror = new Array(71).fill(7);
  const pre = { cells5b82: cells, mirror71: mirror, work: { 163: 5 } };
  const fresh = { work: { 163: 2 } };
  const check = { kind: 'resetKept', op: 'pre', session: 'pf', freshOp: 'fl', key: 0x8b54, index: 163 };
  const run = (after, pre2, fresh2) => { const j = createJudge(); R.judgePersist(j, 'op', check, null, after, { self: { pre: pre2 || pre }, recorded: { pf: { fl: fresh2 === undefined ? fresh : fresh2 } }, fixtures: null, result: null }); return j.out; };
  const bad = (out) => out.some((x) => !x.ok);
  const good = { cells5b82: cells.slice(), mirror71: mirror.slice(), work: { 163: 2 } };
  assert(!bad(run(good)), 'good failed ' + JSON.stringify(run(good).filter((x) => !x.ok)));
  assert(bad(run({ ...good, cells5b82: new Array(16).fill(0) })), 'zeroed cells passed');
  assert(bad(run({ ...good, mirror71: new Array(71).fill(255) })), 'unset mirror passed');
  assert(bad(run({ ...good, work: { 163: 5 } })), 'a reset that did not run passed');
  assert(bad(run(good, { ...pre, work: { 163: 2 } })), 'vacuous (witness already fresh) passed');
  assert(bad(run(good, null, null)), 'absent fresh reference passed');
  assert(bad(run({ cells5b82: cells.slice(), mirror71: mirror.slice() })), 'absent work passed');
  return true;
});

t('T15 v21: on fake_v13 the identity plan fails on a zeroing reset (cells) and on a no-op reset (reset)', async () => {
  const m = {};
  m.zero = await fails(() => runFake('identity', { resetZero: 1 }), /pao-rs-yes[\s\S]*relation cells|relation cells[\s\S]*pao-rs-yes/);
  m.noop = await fails(() => runFake('identity', { resetNoop: 1 }), /pao-rs-yes[\s\S]*relation reset|relation reset[\s\S]*pao-rs-yes/);
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.slice(0, 120)]));
});

t('T15 v21: the parent checks require the v21 modules and forbid the v20-only real path', async () => {
  const X = await import(T15H('exitcheck_v21.mjs'));
  assert(['run_v21.mjs', 'exec_v15.mjs', 'plan_v10.mjs', 'gate_v11.mjs', 'expect_v3.mjs', 'relations_t15_v7.mjs', 'afon_hooks_v13.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(['real_v17.mjs', 'plan_v9.mjs', 'gate_v10.mjs', 'exec_v14.mjs', 'relations_t15_v6.mjs', 'fake_v13.mjs', 'fake_v12.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v18.mjs') && X.MODE_LOADS.fake.includes('fake_v13.mjs'), 'mode loads');
  return true;
});

t('T15 v22 (code review correction 1): resetKept takes the witness from pao-rs-row, the state immediately before the Yes walk', async () => {
  const P = await import(T15H('plan_v11.mjs'));
  const ops = P.PLAN.sessions['p-a-open'].ops;
  const ids = ops.map((o) => o.id);
  assert(ids.indexOf('pao-rs-row') === ids.indexOf('pao-rs-yes') - 1, 'pao-rs-row is not immediately before pao-rs-yes');
  const y = ops.find((o) => o.id === 'pao-rs-yes');
  assert(JSON.stringify(y.persistCheck) === JSON.stringify({ kind: 'resetKept', op: 'pao-rs-home', witnessOp: 'pao-rs-row', session: 'p-fresh', freshOp: 'pfr-load', key: 0x8b54, index: 163 }), 'rs-yes ' + JSON.stringify(y.persistCheck));
  assert(P.validatePlans(P.PLAN).length === 0, 'validate');
  return true;
});

t('T15 v22: relations_t15_v8 resetKept fails on a witness restored before Yes and on incomplete snapshots', async () => {
  const R = await import(T15H('relations_t15_v8.mjs'));
  const cells = [1, 2, 3, 4, 5, 3200, 7, 8, 9, 10, 11, 12, 3200, 3200, 15, 16];
  const mirror = new Array(71).fill(7);
  const home = { cells5b82: cells, mirror71: mirror, work: { 163: 5 } };
  const row = { cells5b82: cells, mirror71: mirror, work: { 163: 5 } };
  const check = { kind: 'resetKept', op: 'home', witnessOp: 'row', session: 'pf', freshOp: 'fl', key: 0x8b54, index: 163 };
  const run = (after, self) => { const j = createJudge(); R.judgePersist(j, 'op', check, null, after, { self: self || { home, row }, recorded: { pf: { fl: { work: { 163: 2 } } } }, fixtures: null, result: null }); return j.out; };
  const bad = (out) => out.some((x) => !x.ok);
  const good = { cells5b82: cells.slice(), mirror71: mirror.slice(), work: { 163: 2 } };
  assert(!bad(run(good)), 'good failed ' + JSON.stringify(run(good).filter((x) => !x.ok)));
  assert(bad(run(good, { home, row: { ...row, work: { 163: 2 } } })), 'witness restored by navigation passed');
  assert(bad(run(good, { home })), 'absent witness state passed');
  assert(bad(run({ work: { 163: 2 } }, { home: { work: { 163: 5 } }, row })), 'absent cells and mirror on both sides passed');
  assert(bad(run({ ...good, mirror71: mirror.slice(0, 70) }, { home: { ...home, mirror71: mirror.slice(0, 70) }, row })), 'short mirrors passed');
  assert(bad(run({ ...good, work: { 163: 5 } })), 'a reset that did not run passed');
  return true;
});

t('T15 v22: on fake_v14 a reset whose navigation restores the witness and whose Yes does nothing fails at pao-rs-yes', async () => {
  const m = {};
  m.early = await fails(() => runFake('identity', { resetEarly: 1 }), /pao-rs-yes relation reset \[ref:self:pao-rs-row/);
  m.noop = await fails(() => runFake('identity', { resetNoop: 1 }), /pao-rs-yes relation reset/);
  m.zero = await fails(() => runFake('identity', { resetZero: 1 }), /pao-rs-yes relation cells/);
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, v.slice(0, 140)]));
});

t('T15 v22: the parent checks require the v22 modules and forbid the v21-only real path', async () => {
  const X = await import(T15H('exitcheck_v22.mjs'));
  assert(['run_v22.mjs', 'exec_v16.mjs', 'plan_v11.mjs', 'gate_v12.mjs', 'expect_v3.mjs', 'relations_t15_v8.mjs', 'afon_hooks_v13.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(['real_v18.mjs', 'plan_v10.mjs', 'gate_v11.mjs', 'exec_v15.mjs', 'relations_t15_v7.mjs', 'fake_v14.mjs', 'fake_v13.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v19.mjs') && X.MODE_LOADS.fake.includes('fake_v14.mjs'), 'mode loads');
  return true;
});

// ---- T15 v23 (tasks/T15g-save-path-after-reset/decision.md): the bounded page-title seek of the menu save path ----
// A stub menu of numbered pages; each Left pair moves one page back (T15g: one page per press).
function stubMenu(pages, start) {
  let at = start;
  const log = [];
  return {
    log,
    io: {
      texts: () => [pages[at][0], pages[at][1], 'row'],
      key: (k, d) => { log.push(k + ':' + d); if (k === 'left' && d === 'up') at = (at - 1 + pages.length) % pages.length; },
      idle: (ms) => log.push('idle:' + ms),
    },
  };
}
const PAGES = [['1.', 'Card/Folder/File'], ['2.', 'AF'], ['3.', 'Shooting'], ['4.', 'Display'], ['5.', 'Movie'], ['6.', 'Setup'], ['7.', 'MF']];

t('T15 v23: seekTitle stops on the wanted page title, checks before each press and after the last, and throws when not reached', async () => {
  const { seekTitle } = await import(T15H('navtitle_v1.mjs'));
  const out = {};
  const a = stubMenu(PAGES, 1); out.already = seekTitle(a.io, 'left', '2.AF', 40, 80, 450).presses;
  assert(out.already === 0 && a.log.length === 0, 'already there: no press');
  const b = stubMenu(PAGES, 6); const rb = seekTitle(b.io, 'left', '2.AF', 40, 80, 450); out.used = rb.presses;
  assert(rb.presses === 5 && rb.title === '2.AF', 'used start ' + rb.presses);
  assert(JSON.stringify(b.log.slice(0, 4)) === JSON.stringify(['left:down', 'idle:80', 'left:up', 'idle:450']), 'pair timing ' + b.log.slice(0, 4));
  const c = stubMenu(PAGES, 6); out.exact = seekTitle(c.io, 'left', '2.AF', 5, 80, 450).presses;
  assert(out.exact === 5, 'reached on the last allowed press (checked after it)');
  const d = stubMenu(PAGES, 6); out.short = await fails(() => seekTitle(d.io, 'left', '2.AF', 4, 80, 450), /seekTitle: page title 2\.AF not reached after 4 left pairs/);
  assert(d.log.filter((x) => x === 'left:down').length === 4, 'exactly max presses');
  const e = stubMenu(PAGES.map(([n, s]) => [n, s === 'AF' ? 'AFX' : s]), 6); out.never = await fails(() => seekTitle(e.io, 'left', '2.AF', 40, 80, 450), /not reached after 40/);
  out.badMax = await fails(() => seekTitle(stubMenu(PAGES, 0).io, 'left', '2.AF', -1, 80, 450), /seekTitle: max/);
  return out;
});

t('T15 v23: every save sequence reaches 2.AF by one seekTitle before cp1; no blind Left pair is left; cp1-cp4 are unchanged', async () => {
  const P12 = await import(T15H('plan_v12.mjs'));
  const P11 = await import(T15H('plan_v11.mjs'));
  const seen = [];
  for (const [sid, s] of Object.entries(P12.PLAN.sessions)) {
    const ids = s.ops.map((o) => o.id);
    const cps = ids.filter((id) => /-sv-cp1$/.test(id));
    if (!cps.length) continue;
    assert(!ids.some((id) => /-sv-left\d+-/.test(id)), sid + ' blind left pairs');
    for (const cp of cps) {
      const p = cp.slice(0, -'-sv-cp1'.length);
      const i = ids.indexOf(cp);
      const seek = s.ops[i - 1];
      assert(seek.id === p + '-sv-seek' && seek.action === 'seekTitle' && seek.key === 'left' && seek.title === '2.AF' && seek.max === 40 && seek.downIdle === 80 && seek.upIdle === 450, sid + ' seek ' + JSON.stringify(seek));
      assert(ids[i - 2] === p + '-sv-menu-up' && ids[i - 3] === p + '-sv-menu-down', sid + ' menu open before the seek');
      const old = P11.PLAN.sessions[sid].ops;
      const tail = (ops) => JSON.stringify(ops.slice(ops.findIndex((o) => o.id === cp)).filter((o) => o.id.startsWith(p + '-sv-')));
      assert(tail(s.ops) === tail(old), sid + ' cp1 onward differs from plan_v11');
      const cp1 = s.ops[i];
      assert(cp1.persistCheck.kind === 'saveTitle' && cp1.persistCheck.literal === '2.AF', sid + ' cp1');
      seen.push(sid);
    }
  }
  assert(seen.includes('p-a-open') && seen.includes('p-k2-save') && seen.includes('p-a-save'), 'sessions ' + seen);
  const strip = (ops) => JSON.stringify(ops.filter((o) => !/-sv-(left\d+-(down|up)|seek)$/.test(o.id)));
  for (const sid of Object.keys(P11.PLAN.sessions)) assert(strip(P12.PLAN.sessions[sid].ops) === strip(P11.PLAN.sessions[sid].ops), sid + ' other ops changed');
  return seen;
});

t('T15 v23: the plan validator rejects a malformed seekTitle and a seekTitle outside a persistence session', async () => {
  const P12 = await import(T15H('plan_v12.mjs'));
  const clone = () => JSON.parse(JSON.stringify(P12.PLAN));
  const at = (pl) => pl.sessions['p-a-open'].ops.find((o) => o.id === 'pao-sv-seek');
  const a = clone(); delete at(a).title;
  const b = clone(); at(b).max = 2.5;
  const c = clone(); const k = Object.values(c.sessions).find((s) => !s.persist); k.ops.push({ id: 'x-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 });
  const r = { title: P12.validatePlans(a), max: P12.validatePlans(b), outside: P12.validatePlans(c), ok: P12.validatePlans() };
  assert(r.ok.length === 0, 'plan ok');
  assert(r.title.some((x) => /pao-sv-seek seekTitle/.test(x)) && r.max.some((x) => /pao-sv-seek seekTitle/.test(x)), 'malformed');
  assert(r.outside.some((x) => /x-seek persistence action outside/.test(x)), 'outside');
  return r;
});

t('T15 v23: on fake_v15 a save whose page title is never reached fails at the seek, not later', async () => {
  const F15 = await import(T15H('fake_v15.mjs'));
  const E17 = await import(T15H('exec_v17.mjs'));
  const out = path.join(SCRATCH, 'pure', 'v23-seekMiss');
  fs.mkdirSync(out, { recursive: true });
  const msg = await fails(() => E17.runPlan({ planName: 'identity', mode: 'fake', planSha: 'plan-sha-test', freezeSha: null, adapter: F15.createFakeAdapter({ seekMiss: 1 }), refs: F15.fakeRefs(), outDir: out }), /seekTitle: page title 2\.AF not reached after 40 left pairs/);
  const rows = fs.readFileSync(path.join(out, 'log.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const last = rows[rows.length - 1];
  assert(last.id === 'pk2-sv-seek' && last.pass === false && last.problems.some((p) => /seekTitle: page title 2\.AF not reached/.test(p)), 'last row ' + JSON.stringify(last).slice(0, 200));
  assert(!rows.some((r) => /-sv-cp1$/.test(r.id || '') && r.session === 'p-k2-save'), 'cp1 reached');
  return { msg: msg.slice(0, 120), last: last.id };
});

t('T15 v23: on fake_v15 every save seek row records its result (title 2.AF, presses), and only seek rows carry one', async () => {
  const out = path.join(SCRATCH, 'pure', 'v23-seek-rows');
  fs.mkdirSync(out, { recursive: true });
  await runFake('identity', {}, undefined, 'v23-seek-rows');
  const rows = fs.readFileSync(path.join(out, 'log.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const seeks = rows.filter((r) => /-sv-seek$/.test(r.id || ''));
  assert(seeks.length === 5, 'seek rows ' + seeks.length);
  assert(seeks.every((r) => r.pass && r.result && r.result.title === '2.AF' && r.result.presses === 0), 'results ' + JSON.stringify(seeks.map((r) => r.result)));
  assert(!rows.some((r) => !/-sv-seek$/.test(r.id || '') && 'result' in r), 'result on another row');
  return seeks.map((r) => r.id + ':' + r.result.presses);
});

t('T15 v23: the parent checks require the v23 modules and forbid the v22-only real path', async () => {
  const X = await import(T15H('exitcheck_v23.mjs'));
  assert(['run_v23.mjs', 'exec_v17.mjs', 'plan_v12.mjs', 'gate_v13.mjs', 'navtitle_v1.mjs', 'expect_v3.mjs', 'relations_t15_v8.mjs', 'afon_hooks_v13.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(['real_v19.mjs', 'plan_v11.mjs', 'gate_v12.mjs', 'exec_v16.mjs', 'fake_v15.mjs', 'fake_v14.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v20.mjs') && X.MODE_LOADS.fake.includes('fake_v15.mjs'), 'mode loads');
  assert(X.MODE_FORBIDDEN.fake.includes('real_v20.mjs') && X.MODE_FORBIDDEN.capture.includes('real_v20.mjs'), 'fake forbids real_v20');
  return true;
});

// ---- T15 v24 (tasks/T15-afon-persistence-stage/decision-code-v23.md): seekTitle is Left-only with checked bounds ----
const BAD_SEEKS = {
  ok: { key: 'ok' }, menu: { key: 'menu' }, right: { key: 'right' }, emptyTitle: { title: '' }, noTitle: { title: undefined },
  maxNeg: { max: -1 }, max41: { max: 41 }, maxFrac: { max: 2.5 }, downNeg: { downIdle: -1 }, upInf: { upIdle: Infinity }, downNaN: { downIdle: NaN },
};
const goodSeek = () => ({ id: 'x-sv-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 });
const withBad = (over) => { const o = { ...goodSeek(), ...over }; for (const k of Object.keys(o)) if (o[k] === undefined) delete o[k]; return o; };

t('T15 v24: seekTitleProblems accepts the plan seek and bounds 0 and 40, and rejects every malformed field', async () => {
  const P13 = await import(T15H('plan_v13.mjs'));
  assert(P13.seekTitleProblems(goodSeek()).length === 0, 'good');
  assert(P13.seekTitleProblems(withBad({ max: 0 })).length === 0 && P13.seekTitleProblems(withBad({ max: 40 })).length === 0, 'bounds');
  const out = {};
  for (const [name, over] of Object.entries(BAD_SEEKS)) { out[name] = P13.seekTitleProblems(withBad(over)); assert(out[name].length > 0, name + ' accepted'); }
  for (const [sid, s] of Object.entries(P13.PLAN.sessions)) for (const op of s.ops) if (op.action === 'seekTitle') assert(P13.seekTitleProblems(op).length === 0, sid + ' ' + op.id);
  return out;
});

t('T15 v24: the plan validator rejects each malformed seek in the plan (OK key, empty title, bounds, waits)', async () => {
  const P13 = await import(T15H('plan_v13.mjs'));
  assert(P13.validatePlans().length === 0, 'plan ok');
  const out = {};
  for (const [name, over] of Object.entries(BAD_SEEKS)) {
    if (name === 'upInf' || name === 'downNaN') continue; // not representable in JSON; covered by seekTitleProblems and the gate
    const pl = JSON.parse(JSON.stringify(P13.PLAN));
    const ops = pl.sessions['p-a-open'].ops;
    const i = ops.findIndex((o) => o.id === 'pao-sv-seek');
    ops[i] = { ...withBad(over), id: 'pao-sv-seek' };
    const pr = P13.validatePlans(pl);
    out[name] = pr.filter((x) => /pao-sv-seek seekTitle/.test(x));
    assert(out[name].length > 0, name + ' not rejected: ' + pr.join('; '));
  }
  return out;
});

t('T15 v24: the gate refuses a malformed seek before capture and delivery; an OK seek delivers no edge', async () => {
  const G14 = await import(T15H('gate_v14.mjs'));
  const out = {};
  for (const [name, over] of Object.entries(BAD_SEEKS)) {
    const calls = [];
    const deliver = { seekTitle: (...a) => { calls.push(['seekTitle', ...a]); return { title: '2.AF', presses: 0 }; }, key: (...a) => calls.push(['key', ...a]) };
    const deps = { capture: () => { calls.push(['capture']); return {}; }, frame: () => 'f', idle: () => {}, settleWindow: async () => null, identityNow: () => ({}), presence: () => ({ ok: true, problems: [] }), requireFrame: () => false };
    const gate = G14.createGate('s', deliver, deps);
    out[name] = await fails(() => gate.perform(withBad(over)), /x-sv-seek refused before delivery: seekTitle/);
    assert(calls.length === 0, name + ' reached ' + JSON.stringify(calls));
    assert(gate.refused() === 1 && gate.deliveries() === 0, name + ' counters');
  }
  const calls = [];
  const gate = G14.createGate('s', { seekTitle: (...a) => { calls.push(a); return { title: '2.AF', presses: 3 }; } }, { capture: () => ({}), frame: () => 'f', idle: () => {}, settleWindow: async () => null, identityNow: () => ({}), presence: () => ({ ok: true, problems: [] }), requireFrame: () => false });
  const r = await gate.perform(goodSeek());
  assert(calls.length === 1 && calls[0][0] === 'left' && r.result.presses === 3, 'good seek delivered');
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.slice(0, 90)]));
});

t('T15 v24: the parent checks require the v24 modules and forbid the v23-only real path', async () => {
  const X = await import(T15H('exitcheck_v24.mjs'));
  assert(['run_v24.mjs', 'exec_v18.mjs', 'plan_v13.mjs', 'gate_v14.mjs', 'navtitle_v1.mjs', 'expect_v3.mjs', 'relations_t15_v8.mjs', 'afon_hooks_v13.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(['real_v20.mjs', 'plan_v12.mjs', 'gate_v13.mjs', 'exec_v17.mjs', 'fake_v16.mjs', 'fake_v15.mjs', 'real_v19.mjs', 'plan_v11.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v21.mjs') && X.MODE_LOADS.fake.includes('fake_v16.mjs'), 'mode loads');
  assert(X.MODE_FORBIDDEN.fake.includes('real_v21.mjs') && X.MODE_FORBIDDEN.capture.includes('real_v21.mjs'), 'fake forbids real_v21');
  return true;
});

// ---- T15 v25 (tasks/T15n-editor-5871-source/decision.md): 0x5a11 passthrough; p-b-save's custom selection ----
t('T15 v25: afon_hooks_v14 passes 0x5a11 through in MODE 1 (getter and setter); profile keys still use the mirror; v13 used the mirror', async () => {
  const EXT = 0xa031eeb0, MODE = 0xa031eef7, OFF5 = 0x2c + 5, OFF_ZONE = 0x00;
  const probe = async (hooks) => {
    const L = await persistLab({ hooks });
    const m = FIXB.mirror71.slice(); m[OFF5] = 7; // a distinctive mirror byte at 0x5a11[5]
    L.setMirror(m);
    L.write(MODE, Buffer.from([1]));
    L.l.call(0x60063380, { d0: 0x99a1, d1: 1 }); // warm-up: initMirror and noteEntry run on the first MODE-1 call
    const g0 = L.calls.getter;
    const avail = L.l.call(0x60063380, { d0: 0x5a11, d1: 5 }).d0;
    const nativeGets = L.calls.getter - g0;
    const zone = L.l.call(0x60063380, { d0: 0x99a1, d1: 0 }).d0;
    const s0 = L.calls.setter;
    L.l.call(0x60063431, { d0: 0x5a11, d1: 5, a1: 1 });
    const nativeSets = L.calls.setter - s0;
    const after = L.read(EXT + OFF5, 1)[0];
    const s1 = L.calls.setter;
    L.l.call(0x60063431, { d0: 0x99a1, d1: 0, a1: 1 });
    const zoneSets = L.calls.setter - s1;
    return { avail, nativeGets, zone, nativeSets, after, zoneSets, zoneAfter: L.read(EXT + OFF_ZONE, 1)[0] };
  };
  const v13 = await probe('afon_hooks_v13.mjs');
  const v14 = await probe('afon_hooks_v14.mjs');
  assert(v13.avail === 7 && v13.nativeGets === 0 && v13.nativeSets === 0 && v13.after === 1, 'v13 mirror routing ' + JSON.stringify(v13));
  assert(v14.avail === 0 && v14.nativeGets === 1, 'v14 getter passthrough ' + JSON.stringify(v14));
  assert(v14.nativeSets === 1 && v14.after === 7, 'v14 setter passthrough ' + JSON.stringify(v14));
  for (const r of [v13, v14]) assert(r.zone === FIXB.mirror71[OFF_ZONE] && r.zoneSets === 0 && r.zoneAfter === 1, 'profile key still mirrored ' + JSON.stringify(r));
  return { v13, v14 };
});

t('T15 v25: afon_hooks_v14 is afon_hooks_v13 apart from SHARED_KEYS, mirrorSlot and its three call sites', async () => {
  const norm = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  let v14 = norm('afon_hooks_v14.mjs');
  const v13 = norm('afon_hooks_v13.mjs');
  const head = v14.indexOf('// v13 (T15 v17');
  assert(head > 0, 'header');
  v14 = v14.slice(head);
  assert((v14.match(/mirrorSlot\(key, index\)/g) || []).length === 3, 'three call sites');
  assert(v14.includes('const SHARED_KEYS = new Set([0x5a11]);'), 'shared keys');
  v14 = v14.replace(/\n\/\/ v14 \([^\n]*\n(\/\/[^\n]*\n)*const SHARED_KEYS = new Set\(\[0x5a11\]\);/, '');
  v14 = v14.replace(/\n  \/\/ v14 \([^\n]*\n(  \/\/[^\n]*\n)*  const mirrorSlot = [^\n]*/, '');
  v14 = v14.split('mirrorSlot(key, index)').join('slotAddr(key, index)');
  assert(v14 === v13, 'afon_hooks_v14 differs from v13 beyond the v14 change');
  return true;
});

t('T15 v25: plan_v14 changes only p-b-save: availability and step around the editor exit, restored before the save', async () => {
  const P13 = await import(T15H('plan_v13.mjs'));
  const P14 = await import(T15H('plan_v14.mjs'));
  assert(P14.validatePlans().length === 0, 'plan_v14 valid');
  const s13 = P13.PLAN.sessions, s14 = P14.PLAN.sessions;
  assert(JSON.stringify(Object.keys(s13)) === JSON.stringify(Object.keys(s14)), 'session list');
  for (const id of Object.keys(s13)) if (id !== 'p-b-save') assert(JSON.stringify(s13[id]) === JSON.stringify(s14[id]), id + ' changed');
  for (const name of Object.keys(P13.PLAN)) if (name !== 'sessions') assert(JSON.stringify(P13.PLAN[name]) === JSON.stringify(P14.PLAN[name]), 'PLAN.' + name);
  const ops = s14['p-b-save'].ops;
  const ids = ops.map((o) => o.id);
  const ADDED = ['pbs-custom-offer', 'pbs-custom-step-h', 'pbs-custom-step-v', 'pbs-custom-unoffer', 'pbs-custom-step-v-back', 'pbs-custom-step-h-back'];
  const rest = ops.filter((o) => !ADDED.includes(o.id));
  assert(JSON.stringify(rest) === JSON.stringify(s13['p-b-save'].ops), 'p-b-save otherwise unchanged');
  const at = (id) => ids.indexOf(id);
  assert(at('pbs-zcand-custom-af-up') + 1 === at('pbs-custom-offer') && at('pbs-custom-step-v') + 1 === at('pbs-exit-enter'), 'before the exit');
  assert(at('pbs-presave') + 1 === at('pbs-custom-unoffer') && at('pbs-custom-step-h-back') + 1 === at('pbs-sv-menu-down'), 'after the presave check, before the save');
  const op = (id) => ops[at(id)];
  const z = s14.zk1e.ops.map((o) => o.id);
  assert(op('pbs-custom-offer').setterKey === 0x5a11 && op('pbs-custom-offer').index === 5 && op('pbs-custom-offer').valueFrom.op === 'offer-custom' && op('pbs-custom-offer').valueFrom.cell === 'k5a11', 'offer');
  assert(op('pbs-custom-unoffer').valueFrom.op === 'zk1e-zone-dismiss-0-up' && z.indexOf('zk1e-zone-dismiss-0-up') + 1 === z.indexOf('offer-custom'), 'unoffer source is the op before offer-custom');
  assert(op('pbs-custom-offer').persistCheck.value === 1 && op('pbs-custom-unoffer').persistCheck.value === 0, 'slot checks');
  for (const [id, index, value] of [['pbs-custom-step-h', 1, 1], ['pbs-custom-step-v', 0, 1], ['pbs-custom-step-v-back', 0, 3], ['pbs-custom-step-h-back', 1, 3]]) {
    assert(op(id).setterKey === 0x5871 && op(id).index === index && op(id).value === value, id);
  }
  return ids.slice(at('pbs-custom-offer'), at('pbs-sv-menu-down'));
});

t('T15 v25: fake_v17 keeps 0x5a11 live in MODE 1 (toy setter) and imports afon_hooks_v14 and gate_v15', async () => {
  const src = fs.readFileSync(path.join(HERE, 'fake_v17.mjs'), 'utf8');
  assert(src.includes("key !== 0x5a11 ? m.mirror : m.half"), 'toy routing');
  assert(src.includes("from './afon_hooks_v14.mjs'") && src.includes("from './gate_v15.mjs'"), 'imports');
  return true;
});

t('T15 v25: the parent checks require the v25 modules and forbid the v24-only real path, including afon_hooks_v13', async () => {
  const X = await import(T15H('exitcheck_v25.mjs'));
  assert(['run_v25.mjs', 'exec_v19.mjs', 'plan_v14.mjs', 'gate_v15.mjs', 'navtitle_v1.mjs', 'expect_v3.mjs', 'relations_t15_v9.mjs', 'afon_hooks_v14.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(!X.REQUIRED_LOADS.includes('afon_hooks_v13.mjs'), 'v13 not required');
  assert(['real_v21.mjs', 'plan_v13.mjs', 'gate_v14.mjs', 'exec_v18.mjs', 'relations_t15_v8.mjs', 'afon_hooks_v13.mjs', 'fake_v17.mjs', 'fake_v16.mjs', 'real_v20.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v22.mjs') && X.MODE_LOADS.fake.includes('fake_v17.mjs'), 'mode loads');
  assert(X.MODE_FORBIDDEN.fake.includes('real_v22.mjs') && X.MODE_FORBIDDEN.capture.includes('real_v22.mjs'), 'fake forbids real_v22');
  return true;
});

// ---- T15 v26 (tasks/T15-afon-persistence-stage/decision-run8.md): p-b-save restores the live pair cells before the save ----
t('T15 v26: plan_v15 changes only p-b-save: the eight live pair cells restored from pk2-presave, then pbs-live and pbs-restored, before the save', async () => {
  const P14 = await import(T15H('plan_v14.mjs'));
  const P15 = await import(T15H('plan_v15.mjs'));
  assert(P15.validatePlans().length === 0, 'plan_v15 valid');
  const s14 = P14.PLAN.sessions, s15 = P15.PLAN.sessions;
  assert(JSON.stringify(Object.keys(s14)) === JSON.stringify(Object.keys(s15)), 'session list');
  for (const id of Object.keys(s14)) if (id !== 'p-b-save') assert(JSON.stringify(s14[id]) === JSON.stringify(s15[id]), id + ' changed');
  for (const name of Object.keys(P14.PLAN)) if (name !== 'sessions') assert(JSON.stringify(P14.PLAN[name]) === JSON.stringify(P15.PLAN[name]), 'PLAN.' + name);
  const ops = s15['p-b-save'].ops, ids = ops.map((o) => o.id);
  const live = ops.filter((o) => o.id.startsWith('pbs-custom-live-'));
  assert(live.length === 8, 'eight custom-live ops');
  const ADDED = [...live.map((o) => o.id.replace('pbs-custom-live-', 'pbs-live-back-')), 'pbs-live', 'pbs-restored'];
  const rest = ops.filter((o) => !ADDED.includes(o.id));
  assert(JSON.stringify(rest) === JSON.stringify(s14['p-b-save'].ops), 'p-b-save otherwise unchanged');
  const at = (id) => ids.indexOf(id);
  assert(at('pbs-custom-step-h-back') + 1 === at(ADDED[0]), 'after the v25 restores');
  ADDED.forEach((id, i) => assert(at(id) === at(ADDED[0]) + i, 'contiguous ' + id));
  assert(at('pbs-restored') + 1 === at('pbs-sv-menu-down'), 'before the save');
  const k2 = s15['p-k2-save'].ops.map((o) => o.id);
  live.forEach((src, i) => {
    const op = ops[at(ADDED[i])];
    assert(op.action === 'set' && op.setterKey === src.setterKey && op.index === src.index && op.afContext === true && op.idleMs === 0, 'same cell as ' + src.id);
    assert(op.value === undefined && JSON.stringify(op.valueFrom) === JSON.stringify({ session: 'p-k2-save', op: 'pk2-presave', cell: 'k' + src.setterKey.toString(16), index: src.index }), 'source ' + op.id);
  });
  assert(k2.includes('pk2-presave'), 'pk2-presave exists');
  assert(JSON.stringify(ops[at('pbs-live')].persistCheck) === JSON.stringify({ kind: 'liveEquals', session: 'p-k2-save', op: 'pk2-presave' }), 'pbs-live');
  assert(JSON.stringify(ops[at('pbs-restored')].persistCheck) === JSON.stringify({ kind: 'storedFixture', profile: 'B' }), 'pbs-restored');
  for (const plan of Object.values(P15.PLAN.plans)) if (plan.includes('p-b-save')) assert(plan.indexOf('p-k2-save') >= 0 && plan.indexOf('p-k2-save') < plan.indexOf('p-b-save'), 'K2 runs first');
  return ids.slice(at(ADDED[0]), at('pbs-sv-menu-down'));
});

t('T15 v26: plan_v15 rejects a session value source that is unknown, not a persistence session, not earlier, or names an unknown op', async () => {
  const P15 = await import(T15H('plan_v15.mjs'));
  const bad = (mut) => {
    const p = JSON.parse(JSON.stringify(P15.PLAN));
    const op = p.sessions['p-b-save'].ops.find((o) => o.id === 'pbs-live-back-99a1');
    mut(op, p);
    return P15.validatePlans(p).filter((x) => x.includes('pbs-live-back-99a1'));
  };
  assert(bad(() => {}).length === 0, 'baseline');
  assert(bad((op) => { op.valueFrom.session = 'nope'; }).length > 0, 'unknown session');
  assert(bad((op) => { op.valueFrom.session = 'zk1e'; }).length > 0, 'not a persistence session');
  assert(bad((op) => { op.valueFrom.session = 'p-b-open'; op.valueFrom.op = 'pbo-load'; }).length > 0, 'later session');
  assert(bad((op) => { op.valueFrom.op = 'pk2-nope'; }).length > 0, 'unknown op');
  return true;
});

t('T15 v26: exec_v20 is exec_v19 apart from its header, the plan import and the session value source', async () => {
  const norm = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  let v20 = norm('exec_v20.mjs');
  const v19 = norm('exec_v19.mjs');
  assert(v20.startsWith('// exec_v20 (T15 v26)'), 'header');
  v20 = v20.slice(v20.indexOf('\n') + 1).replace("from './plan_v15.mjs';", "from './plan_v14.mjs';");
  v20 = v20.replace(/\n {10}\/\/ v20 \([^\n]*\n {10}const st = op\.valueFrom\.session !== undefined \? \(persistRec\[op\.valueFrom\.session\] \|\| \{\}\)\[op\.valueFrom\.op\] : zone\.states\[op\.valueFrom\.op\];\n {10}if \(!st\) throw new Error\(op\.id \+ ' value source ' \+ \(op\.valueFrom\.session !== undefined \? op\.valueFrom\.session \+ ':' : ''\) \+ op\.valueFrom\.op \+ ' not recorded'\);/,
    "\n          const st = zone.states[op.valueFrom.op];\n          if (!st) throw new Error(op.id + ' value source ' + op.valueFrom.op + ' not recorded');");
  assert(v20 === v19, 'exec_v20 differs from v19 beyond the v20 change');
  assert(v19.indexOf('const persistRec = {};') < v19.indexOf('if (op.valueFrom) {'), 'persistRec is declared before the value source');
  return true;
});

t('T15 v26: gate_v16, real_v23 and fake_v18 differ from v15/v22/v17 only by their header and one import', async () => {
  const norm = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  for (const [nw, old, a, b] of [['gate_v16.mjs', 'gate_v15.mjs', 'plan_v15.mjs', 'plan_v14.mjs'], ['real_v23.mjs', 'real_v22.mjs', 'gate_v16.mjs', 'gate_v15.mjs'], ['fake_v18.mjs', 'fake_v17.mjs', 'gate_v16.mjs', 'gate_v15.mjs']]) {
    const s = norm(nw);
    assert(s.split("from './" + a + "'").length === 2, nw + ' import');
    assert(s.slice(s.indexOf('\n') + 1).replace("from './" + a + "'", "from './" + b + "'") === norm(old), nw + ' differs from ' + old);
  }
  return true;
});

t('T15 v26: the parent checks require the v26 modules and forbid the v25-only real path', async () => {
  const X = await import(T15H('exitcheck_v26.mjs'));
  assert(['run_v26.mjs', 'exec_v20.mjs', 'plan_v15.mjs', 'gate_v16.mjs', 'relations_t15_v9.mjs', 'afon_hooks_v14.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(!['run_v25.mjs', 'exec_v19.mjs', 'plan_v14.mjs', 'gate_v15.mjs'].some((f) => X.REQUIRED_LOADS.includes(f)), 'v25 not required');
  assert(['real_v22.mjs', 'plan_v14.mjs', 'gate_v15.mjs', 'exec_v19.mjs', 'fake_v18.mjs', 'fake_v17.mjs', 'real_v21.mjs', 'afon_hooks_v13.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'forbidden');
  assert(X.MODE_LOADS.real.includes('real_v23.mjs') && X.MODE_LOADS.fake.includes('fake_v18.mjs'), 'mode loads');
  assert(X.MODE_FORBIDDEN.fake.includes('real_v23.mjs') && X.MODE_FORBIDDEN.capture.includes('real_v23.mjs'), 'fake forbids real_v23');
  return true;
});

// ---- T15 v27 (tasks/T15-afon-persistence-stage/decision-run9.md): the child never reads its own outputs back ----
const lineDiff = (newer, older) => {
  const a = newer.replace(/\r\n/g, '\n').split('\n'), b = older.replace(/\r\n/g, '\n').split('\n');
  const count = (xs) => xs.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map());
  const ca = count(a), cb = count(b);
  const only = (x, y) => [...x].flatMap(([l, n]) => Array(Math.max(0, n - (y.get(l) || 0))).fill(l));
  return { added: only(ca, cb), removed: only(cb, ca) };
};
const allMatch = (lines, marks) => lines.filter((l) => l.trim() !== '' && !marks.some((m) => l.includes(m)));

t('T15 v27: compareRun4 (exec_v21) takes this run\'s session rows and refresh bytes from memory; absent or changed ones fail', async () => {
  const { compareRun4 } = await import(T15H('exec_v21.mjs'));
  const dir = fs.mkdtempSync(path.join(SCRATCH, 'm4-'));
  const row = { before: { a: 1 }, after: { a: 2 }, ident: null };
  const logRow = { id: 'o', session: 's', pass: true, problems: [], settle: null, before: {}, after: {}, sourceMap: { relations: [] } };
  const lr = JSON.stringify({ step: 'settle-late-return', op: 'o', predicted: 1, actual: 2, overNs: 1, cap: 9 });
  fs.writeFileSync(path.join(dir, 'identity.json'), JSON.stringify({ planSha: 'old', rows: { 'old:s:o': row } }));
  fs.writeFileSync(path.join(dir, 'log.jsonl'), JSON.stringify(logRow) + '\n');
  fs.writeFileSync(path.join(dir, 'session-s.jsonl'), lr + '\n');
  fs.writeFileSync(path.join(dir, 'refresh-s.jsonl'), 'r\n');
  const cmp = (now) => { const j = createJudge(); compareRun4(j, { dir, sessions: ['s'], refresh: ['s'] }, { rows: { 'new:s:o': row }, planSha: 'new', log: [logRow], opsOf: () => ['o'], outDir: path.join(dir, 'no-such-dir'), ...now }); return j.out.filter((x) => !x.ok).map((x) => x.field); };
  const good = { sessionLines: { s: [lr, '{"step":"done"}'] }, refreshBufs: { s: Buffer.from('r\n') } };
  assert(cmp(good).length === 0, 'equal in-memory records failed ' + cmp(good));
  assert(cmp({ ...good, sessionLines: {} }).includes('late'), 'absent session rows passed');
  assert(cmp({ ...good, refreshBufs: {} }).includes('refresh'), 'absent refresh bytes passed');
  assert(cmp({ ...good, refreshBufs: { s: Buffer.from('x\n') } }).includes('refresh'), 'changed refresh bytes passed');
  assert(cmp({ ...good, sessionLines: { s: [] } }).includes('late'), 'missing late row passed');
  return true;
});

t('T15 v27: under the permission model with no read grant on this run\'s output directory, compareRun4 (exec_v21) completes and the directory is refused', async () => {
  const grant = fs.mkdtempSync(path.join(SCRATCH, 'pg-'));
  const outDir = fs.mkdtempSync(path.join(SCRATCH, 'po-'));
  const row = { before: {}, after: {}, ident: null };
  const logRow = { id: 'o', session: 's', pass: true, problems: [], settle: null, before: {}, after: {}, sourceMap: { relations: [] } };
  fs.writeFileSync(path.join(grant, 'identity.json'), JSON.stringify({ planSha: 'old', rows: { 'old:s:o': row } }));
  fs.writeFileSync(path.join(grant, 'log.jsonl'), JSON.stringify(logRow) + '\n');
  fs.writeFileSync(path.join(grant, 'session-s.jsonl'), '{"step":"x"}\n');
  fs.writeFileSync(path.join(grant, 'refresh-s.jsonl'), 'r\n');
  fs.writeFileSync(path.join(outDir, 'session-s.jsonl'), '{"step":"x"}\n');
  fs.writeFileSync(path.join(outDir, 'refresh-s.jsonl'), 'r\n');
  const child = path.join(grant, 'child.mjs');
  fs.writeFileSync(child, `import fs from 'node:fs';
import { compareRun4 } from ${JSON.stringify(T15H('exec_v21.mjs'))};
import { createJudge } from ${JSON.stringify(T15H('relations_v4.mjs'))};
const j = createJudge();
const row = { before: {}, after: {}, ident: null };
const logRow = ${JSON.stringify(logRow)};
compareRun4(j, { dir: ${JSON.stringify(grant)}, sessions: ['s'], refresh: ['s'] }, { rows: { 'new:s:o': row }, planSha: 'new', log: [logRow], opsOf: () => ['o'], outDir: ${JSON.stringify(outDir)}, sessionLines: { s: ['{"step":"x"}'] }, refreshBufs: { s: Buffer.from('r\\n') } });
let refused = null;
try { fs.readFileSync(${JSON.stringify(path.join(outDir, 'session-s.jsonl'))}); refused = false; } catch (e) { refused = e.code; }
process.stdout.write(JSON.stringify({ failed: j.out.filter((x) => !x.ok).length, total: j.out.length, refused }));
`);
  const research = fs.realpathSync.native(path.join(WS, 'ref'));
  const flags = ['--permission', '--allow-fs-read=' + HERE + path.sep, '--allow-fs-read=' + path.join(WS, 'ref') + path.sep, '--allow-fs-read=' + research + path.sep, '--allow-fs-read=' + grant + path.sep];
  const r = spawnSync(process.execPath, [...flags, child], { encoding: 'utf8' });
  assert(r.status === 0, 'child exit ' + r.status + ' ' + (r.stderr || '').slice(0, 600));
  const got = JSON.parse(r.stdout);
  assert(got.refused === 'ERR_ACCESS_DENIED', 'the output directory was readable: ' + JSON.stringify(got));
  assert(got.failed === 0 && got.total > 0, 'comparison under the sandbox ' + JSON.stringify(got));
  return got;
});

t('T15 v27: exec_v21 differs from exec_v20 only in the in-memory art hash, session rows and refresh bytes; no read of its own outputs remains', async () => {
  const norm = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  const v21 = norm('exec_v21.mjs'), v20 = norm('exec_v20.mjs');
  const d = lineDiff(v21, v20);
  assert(allMatch(d.added, ['v21 (', 'exec_v21', 'not from reading work/out back', 'sessionLines', 'refreshBufs', 'const late = (text)', 'late(fs.readFileSync(path.join(run4.dir', 'late(mine', 'frameSha256', 'art shot without', '(in memory)', "named: namedCells(r.after), hash });"]).length === 0, 'unexpected added lines ' + JSON.stringify(allMatch(d.added, ['v21 (', 'exec_v21', 'not from reading work/out back', 'sessionLines', 'refreshBufs', 'const late = (text)', 'late(fs.readFileSync(path.join(run4.dir', 'late(mine', 'frameSha256', 'art shot without', '(in memory)', "named: namedCells(r.after), hash });"])));
  assert(allMatch(d.removed, ['now.outDir', 'fs.existsSync(file)', 'const late = (file)', 'late(path.join(run4.dir', 'outDir, log: logRows']).length === 0, 'unexpected removed lines ' + JSON.stringify(d.removed));
  assert(!/now\.outDir|existsSync/.test(v21), 'a read of the output directory remains');
  assert(/refreshBufs\[s\.id\] = buf;/.test(v21) && /onSessionLines: \(spec, lines\) => \{ sessionLines\[spec\.id\] = lines; \}/.test(v21), 'in-memory capture');
  assert(/compareRun4\(judge, env\.run4, \{ rows, planSha, sessionLines, refreshBufs, log: logRows/.test(v21), 'regression call');
  return { added: d.added.length, removed: d.removed.length };
});

t('T15 v27: session_v5 is session_v4 plus the shot frame hash and lines(); real_v24 is real_v23 plus session_v5 and onSessionLines before the failure throw', async () => {
  const norm = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  const s = lineDiff(norm('session_v5.mjs'), norm('session_v4.mjs'));
  const sAdded = allMatch(s.added, ['session_v5', 'v5 (', 'JSONL rows as written', 'frameSha256', 'const rgb = words_to_rgb(view.frame[2]);', 'write_png(file, view.frame[0], view.frame[1], rgb);', 'lines: () => lines.slice()']);
  assert(sAdded.length === 0, 'session_v5 added ' + JSON.stringify(sAdded));
  assert(allMatch(s.removed, ['write_png(file, view.frame[0], view.frame[1], words_to_rgb(view.frame[2]));', 'return { texts: view.texts, highlight: view.highlight, file, error', 'return { ok: true, failed: null, nvramDoc: nvDocOf, seedSha256: docSha(seedDoc) };', 'return { ok: false, failed, nvramDoc: nvDocOf, seedSha256: docSha(seedDoc) };']).length === 0, 'session_v5 removed ' + JSON.stringify(s.removed));
  const r24 = norm('real_v24.mjs');
  const r = lineDiff(r24, norm('real_v23.mjs'));
  assert(allMatch(r.added, ['real_v24', "from './session_v5.mjs'", 'v24 (', 'onSessionLines']).length === 0 && allMatch(r.removed, ["from './session_v4.mjs'"]).length === 0, 'real_v24 diff ' + JSON.stringify(r));
  assert(r24.indexOf('env.onSessionLines(spec, result.lines())') < r24.indexOf("if (!result.ok) throw new Error(spec.id + ' ' + result.failed);"), 'lines before the throw');
  // The frame hash is over the dimensions and the RGB bytes the PNG is written from.
  const { createHash } = await import('node:crypto');
  const rgb = Buffer.from([1, 2, 3, 4, 5, 6]);
  const h = createHash('sha256').update(2 + 'x' + 1 + '\n').update(rgb).digest('hex');
  assert(h.length === 64 && norm('session_v5.mjs').includes("createHash('sha256').update(view.frame[0] + 'x' + view.frame[1] + '\\n').update(rgb).digest('hex')"), 'frame hash expression');
  return true;
});

t('T15 v27: the parent checks require the v27 modules and forbid the v26-only real path', async () => {
  const X = await import(T15H('exitcheck_v27.mjs'));
  assert(['run_v27.mjs', 'exec_v21.mjs', 'plan_v15.mjs', 'gate_v16.mjs', 'relations_t15_v9.mjs', 'afon_hooks_v14.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(!['run_v26.mjs', 'exec_v20.mjs'].some((f) => X.REQUIRED_LOADS.includes(f)), 'v26 not required');
  assert(X.MODE_LOADS.real.includes('real_v24.mjs') && X.MODE_LOADS.real.includes('session_v5.mjs') && !X.MODE_LOADS.real.includes('session_v4.mjs'), 'real loads');
  assert(['real_v23.mjs', 'exec_v20.mjs', 'session_v4.mjs', 'real_v22.mjs', 'fake_v18.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'real forbids');
  assert(['real_v24.mjs', 'session_v5.mjs'].every((f) => X.MODE_FORBIDDEN.fake.includes(f) && X.MODE_FORBIDDEN.capture.includes(f)), 'fake forbids');
  return true;
});

// ---- T15 v28 (tasks/T15-afon-persistence-stage/decision-owner-art.md): the art non-vacuity rule is a recorded BOUNDARY ----
t('T15 v28: judgeArt (relations_t15_v10) records the control-trace non-vacuity rule without failing, and still fails on wrong or absent named cells and hashes', async () => {
  const R = await import(T15H('relations_t15_v10.mjs'));
  const run = (trace, control) => { const j = createJudge(); R.judgeArt(j, 'art', trace, control); return j.out; };
  const bad = (out) => out.filter((x) => !x.ok).map((x) => x.source);
  const still = [{ named: [3200, 3200, 3200], hash: 'a' }, { named: [3200, 3200, 3200], hash: 'b' }];
  const out = run(still.map((r) => ({ ...r })), still);
  assert(bad(out).length === 0, 'unchanging equal traces failed ' + JSON.stringify(bad(out)));
  const b = out.filter((x) => x.field === 'art-boundary');
  assert(b.length === 1 && b[0].ok === true && b[0].detail.namedChanged === false && JSON.stringify(b[0].detail.values) === '[[3200,3200,3200]]', 'boundary record ' + JSON.stringify(b));
  assert(/^BOUNDARY \(owner, decision-owner-art\.md\)/.test(b[0].source), 'boundary source');
  const moving = [{ named: [3200, 3200, 3200], hash: 'a' }, { named: [3201, 3200, 3200], hash: 'b' }];
  const m = run(moving.map((r) => ({ ...r })), moving).filter((x) => x.field === 'art-boundary');
  assert(m.length === 1 && m[0].detail.namedChanged === true && m[0].detail.values.length === 2, 'changed named cells not recorded');
  assert(bad(run([still[0], { ...still[1], hash: 'x' }], still)).some((s) => /screenshot sha256/.test(s)), 'a different frame hash passed');
  assert(bad(run([still[0], { ...still[1], named: [1, 3200, 3200] }], still)).some((s) => /named cells$/.test(s)), 'different named cells passed');
  const nulls = still.map((r) => ({ ...r, named: null }));
  assert(bad(run(nulls, nulls)).includes('every step of both traces has the named cells (three integers)'), 'absent named cells passed');
  assert(bad(run(still.slice(0, 1), still)).length > 0, 'a short trace passed');
  assert(bad(run(null, still)).length > 0, 'an absent trace passed');
  return true;
});

t('T15 v28: relations_t15_v10 differs from relations_t15_v9 only in judgeArt; exec_v22 differs from exec_v21 only in the import and the boundaries on the session-checks row', async () => {
  const norm = (f) => fs.readFileSync(path.join(HERE, f), 'utf8').replace(/\r\n/g, '\n');
  const r = lineDiff(norm('relations_t15_v10.mjs'), norm('relations_t15_v9.mjs'));
  const rAdded = allMatch(r.added, ['relations_t15_v10', 'v10 (', 'cursor editors in OM-Emu', 'const full = (r)', 'every step of both traces has the named cells', 'const namedChanged', 'const values', 'art-boundary', 'the named cells at every step']);
  assert(rAdded.length === 0, 'relations added ' + JSON.stringify(rAdded));
  assert(allMatch(r.removed, ["judge.result(id, 'art', 'named cells change at least once in the control trace'"]).length === 0 && r.removed.length === 1, 'relations removed ' + JSON.stringify(r.removed));
  const e = lineDiff(norm('exec_v22.mjs'), norm('exec_v21.mjs'));
  const eAdded = allMatch(e.added, ['exec_v22', "from './relations_t15_v10.mjs';", 'v22 (', 'const boundaries =', "...(boundaries.length ? { boundaries } : {})"]);
  assert(eAdded.length === 0, 'exec added ' + JSON.stringify(eAdded));
  assert(allMatch(e.removed, ["from './relations_t15_v9.mjs';", "log({ id: s.id + '-session-checks'"]).length === 0 && e.removed.length === 2, 'exec removed ' + JSON.stringify(e.removed));
  return { relations: [r.added.length, r.removed.length], exec: [e.added.length, e.removed.length] };
});

t('T15 v28: the parent checks require the v28 modules and forbid the v27-only modules in real mode', async () => {
  const X = await import(T15H('exitcheck_v28.mjs'));
  assert(['run_v28.mjs', 'exec_v22.mjs', 'relations_t15_v10.mjs', 'plan_v15.mjs', 'gate_v16.mjs', 'afon_hooks_v14.mjs'].every((f) => X.REQUIRED_LOADS.includes(f)), 'required');
  assert(!['run_v27.mjs', 'exec_v21.mjs', 'relations_t15_v9.mjs'].some((f) => X.REQUIRED_LOADS.includes(f)), 'v27 not required');
  assert(X.MODE_LOADS.real.includes('real_v24.mjs') && X.MODE_LOADS.real.includes('session_v5.mjs'), 'real loads');
  assert(['exec_v21.mjs', 'relations_t15_v9.mjs', 'real_v23.mjs', 'fake_v18.mjs'].every((f) => X.MODE_FORBIDDEN.real.includes(f)), 'real forbids');
  return true;
});

t('run review 1: prepare before install fails in both adapters', async () => {
  await fails(() => createFakeAdapter().runSession(PLAN.sessions['disp-k1'], async ({ gate }) => {
    await gate.perform({ id: 'k1-prepare', action: 'prepare', idleMs: 0 });
  }, { presence: () => ({ ok: true, problems: [] }), refs: fakeRefs() }), /prepare before install/);
  const real = await import('./real_v24.mjs');
  const { ctx, rec } = stubSession();
  await fails(() => real.driveSession(ctx, PLAN.sessions['disp-k1'], async ({ gate }) => {
    await gate.perform({ id: 'k1-prepare', action: 'prepare', idleMs: 0 });
  }, realEnv(), stubDeps(rec, { attachPose: 0, installCombined: 0, installRefresh: 0 })), /prepare before install/);
});

t('code review 3: refresh records are persisted, listed and complete; incomplete ones are refused', () => {
  const e = exitOf('f-display-k1');
  const rec = e.completion.recorder;
  assert(rec.length === 1 && rec[0].session === 'disp-k1' && rec[0].windows > 0 && rec[0].calls > 0 && rec[0].samples > 0, JSON.stringify(rec));
  const childDir = path.join(SWS, 'work', 'out', 'f-display-k1');
  assert(checkRefreshFile(childDir, rec[0], e.outputs).length === 0, 'good record');
  const dir = fs.mkdtempSync(path.join(SCRATCH, 'refresh-'));
  const lines = fs.readFileSync(path.join(childDir, rec[0].file), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const w = lines.find((l) => l.kind === 'window');
  w.calls[0].ret = null;
  const bad = Buffer.from(lines.map((l) => JSON.stringify(l)).join('\n') + '\n');
  fs.writeFileSync(path.join(dir, rec[0].file), bad);
  const outputs = [{ path: rec[0].file, sha256: sha256(bad), bytes: bad.length }];
  assert(checkRefreshFile(dir, { ...rec[0], sha256: sha256(bad), bytes: bad.length }, outputs).some((p) => /null return/.test(p)), 'null return refused');
  assert(checkRefreshFile(dir, { ...rec[0], file: 'missing.jsonl' }, outputs).some((p) => /missing/.test(p)), 'missing record refused');
  const trunc = Buffer.from(lines.slice(0, -1).map((l) => JSON.stringify(l)).join('\n') + '\n');
  fs.writeFileSync(path.join(dir, 't.jsonl'), trunc);
  assert(checkRefreshFile(dir, { ...rec[0], file: 't.jsonl', sha256: sha256(trunc), bytes: trunc.length }, [{ path: 't.jsonl', sha256: sha256(trunc), bytes: trunc.length }]).some((p) => /truncated/.test(p)), 'truncated record refused');
  return { windows: rec[0].windows, calls: rec[0].calls, samples: rec[0].samples };
});

t('code review 4: a redraw after the deadline fails; every sample is within the bound', async () => {
  const late = await fails(() => runFake('identity', { lateRedraw: 1 }), /seed-a-e|seed-b-e|k2-e|frame/);
  const over = await fails(() => runFake('display-a', { sampleLate: 1 }, fakeIdentity), /deadline/);
  const log = fs.readFileSync(path.join(SCRATCH, 'pure', 'display-a', 'log.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const edges = log.filter((r) => r.settle);
  assert(edges.length === 12 && edges.every((r) => r.settle.times.length && r.settle.times.every((t) => t - r.settle.t0 <= r.settle.boundNs)), 'samples within bound');
  const j = createJudge();
  const refs = fakeRefs().display;
  const want = displayWant('seed-a', 0, refs);
  const st = { subject: 0, owner: want.owner, target: want.target, halfTarget: want.target, frame: want.frame, slots: [{ key: 0x88b2, index: 0, value: 526 }], mirror71: [], flag: 0 };
  judgeDisplayEdge(j, 'x', 'seed-a', 0, refs, st, st, (s) => s.frame, { t0: 0, times: [25e6, 600e6], boundNs: 599.6e6 });
  assert(j.out.some((x) => x.field === 'deadline' && !x.ok), 'late sample time fails');
  return { late: late.slice(0, 70), over: over.slice(0, 70) };
});

t('code review 5: display plant, hold and seed operations hold the frame again', async () => {
  const msg = await fails(() => runFake('identity', { frameOnSet: 1 }), /relation frame \[preserve\]/);
  const log = fs.readFileSync(path.join(SCRATCH, 'pure', 'identity', 'log.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  for (const id of ['seed-a-set-84d1-0', 'seed-a-set-1db1', 'seed-a-seed']) {
    const row = log.find((r) => r.id === id);
    assert(row && row.sourceMap.relations.some((x) => x.field === 'frame' && x.source === 'preserve'), id);
  }
  return { msg: msg.slice(0, 80) };
});

t('code review 6: a redirected work/out is refused before anything is written', () => {
  const outDir = path.join(SWS, 'work', 'out');
  const aside = path.join(SWS, 'work', 'out-aside');
  const elsewhere = path.join(SCRATCH, 'elsewhere');
  fs.mkdirSync(elsewhere, { recursive: true });
  fs.renameSync(outDir, aside);
  const j = spawnSync('cmd', ['/c', 'mklink', '/J', outDir, elsewhere], { encoding: 'utf8' });
  let r;
  try {
    assert(j.status === 0, 'junction ' + j.stderr);
    r = launch(['identity', 'redirected', '--freeze-sha', FREEZE_SHA, '--fake']);
  } finally {
    try { fs.rmdirSync(outDir); } catch { /* junction absent */ }
    fs.renameSync(aside, outDir);
  }
  assert(r.status === 2 && /work.out is not a plain directory/.test(r.stderr), r.stderr);
  assert(fs.readdirSync(elsewhere).length === 0, 'wrote through the redirect');
});

t('code review v2 correction 2: an existing tag with a redirected _refusals writes nothing through the redirect', () => {
  const ref = path.join(SWS, 'work', 'out', '_refusals');
  const aside = path.join(SWS, 'work', 'out', '_refusals-aside');
  const elsewhere = path.join(SCRATCH, 'refusals-elsewhere');
  fs.mkdirSync(elsewhere, { recursive: true });
  if (fs.existsSync(ref)) fs.renameSync(ref, aside);
  const j = spawnSync('cmd', ['/c', 'mklink', '/J', ref, elsewhere], { encoding: 'utf8' });
  let r;
  try {
    assert(j.status === 0, 'junction ' + j.stderr);
    r = launch(['identity', 'f-identity', '--freeze-sha', FREEZE_SHA, '--fake']);
  } finally {
    try { fs.rmdirSync(ref); } catch { /* junction absent */ }
    if (fs.existsSync(aside)) fs.renameSync(aside, ref);
  }
  assert(r.status === 2 && /_refusals is not a plain directory/.test(r.stderr), r.stderr);
  assert(fs.readdirSync(elsewhere).length === 0, 'wrote through the redirect');
});

// ---------------- run ----------------
let failed = 0;
for (const test of tests) {
  const t0 = Date.now();
  try {
    const info = await test.fn();
    results.push({ name: test.name, pass: true, ms: Date.now() - t0, info: info || null });
    console.log('PASS ' + test.name + (info ? ' ' + JSON.stringify(info) : ''));
  } catch (e) {
    failed += 1;
    results.push({ name: test.name, pass: false, ms: Date.now() - t0, error: String(e && e.stack ? e.stack : e) });
    console.log('FAIL ' + test.name + ': ' + String(e && e.message ? e.message : e));
  }
}
fs.writeFileSync(path.join(SCRATCH, 'test-results.json'), JSON.stringify({ node: process.version, scratch: path.relative(WS, SCRATCH).replaceAll('\\', '/'), fingerprints: FINGERPRINTS, fixtureInputs: FIXTURE_INPUTS, passed: tests.length - failed, failed, results }, null, 2) + '\n');
console.log(JSON.stringify({ tests: tests.length, passed: tests.length - failed, failed }));
process.exitCode = failed ? 1 : 0;
