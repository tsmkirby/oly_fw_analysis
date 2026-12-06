// plan_v16 (v29, Opus 2026-12-05; tasks/T38-v29-plan-check/decision.md, T30 v29/PLAN.md v2): two actions.
// - plantRecord (persistence sessions only): writes the 13 unnamed 0x5b82 cells given literally in op.cells, named by
//   op.fixture. The cells are a frozen literal; test_v30 checks they equal codec v3 encode(fixture profile).
// - settle: runs one harness settle (ctx.s.settle) with no input, so owed stores and queued moves complete before a
//   check (PLAN v2, "No vacuous pass").
// Session keys v29 (boolean), linkRow (boolean), linkText ({ label, help }), linkMap (number). Otherwise plan_v15.
import { V29_KINDS, v29Refs, v29Schema } from './relations_v29_v1.mjs';
// plan_v15 (T15 v26, tasks/T15-afon-persistence-stage/decision-run8.md): p-b-save restores the live pair cells to the K2 control's values before the save and
// checks the live state and the stored record; valueFrom may name an earlier persistence session. Otherwise plan_v14.
// plan_v14 (T15 v25, tasks/T15n-editor-5871-source/decision.md): p-b-save sets the custom-target availability and the AF-area step as the stock
// custom-zone selection leaves them for its editor exit, and restores both before the save. Otherwise plan_v13.
// plan_v13 (T15 v24, tasks/T15-afon-persistence-stage/decision-code-v23.md): seekTitleProblems, the seekTitle rule shared by the validator and the gate.
// Otherwise plan_v12.
// plan_v12 (T15 v23, tasks/T15g-save-path-after-reset/decision.md): saveOps reaches 2.AF by a bounded page-title seek (seekTitle, at most 40 Left
// pairs) instead of 20 blind Left pairs. Otherwise plan_v11.
// plan_v11 (T15 v22, tasks/T15-afon-persistence-stage/decision-code-v21.md): resetKept takes the witness's value before the reset from <p>-rs-row, the
// state immediately before the Yes walk (Sol correction 1); the profile baseline stays <p>-rs-home. Otherwise plan_v10.
// plan_v10 (T15 v21, tasks/T15f-reset-effect-control/decision-owner.md): the reset keeps the AF-ON profile. pao-rs-yes checks resetKept (cells and mirror
// unchanged, the C1 witness back at its fresh value) after 1,500 ms as T8c; pao-rs-back checks unchangedSince; the
// presses after the reset and p-a-reopen expect profile A. Otherwise plan_v9.
// plan_v9 (T15 v20, tasks/T15-afon-persistence-stage/decision-run4.md): resetOps enters the Reset/Initialize Settings page before Initialize All Settings.
// Otherwise plan_v8.
// plan_v8 (T15 v18, T15d): the C1 witness is 0x8b54[163]. Otherwise plan_v7.
// plan_v7 (T15 v17): the hook description names afon_hooks_v13. Otherwise plan_v6.
// plan_v6 (T15 v16): the hook description names afon_hooks_v12; p-b-save's final store is compared with the K2 control
// (T15c review correction 5: a changed-zone save, full M comparison). Otherwise plan_v5.
// plan_v5 (T15 v15): the hook description names afon_hooks_v11. Otherwise plan_v4.
// plan_v4 (T15 v14, code review run-20261125-141019-review correction 4): the C1 sequence checks the cells and the full mirror against the pre-Assign
// baseline immediately after Assign and immediately after Recall. Otherwise plan_v3.
// T13 plans as data (design_v2 §0, §5), v3 (T15 persistence stage, design v5 and decision-design-v5.md): adds twelve
// persistence sessions (kind 'persist': two-boot NVRAM seed by nvramFrom, fixed clock, save witness) and the
// 'persist' plan; the nine accepted sessions and the six accepted plans are unchanged. EMULATOR-ONLY.
// T13 plans as data (design_v2 §0, §5), v2. EMULATOR-ONLY.
// v2 (run-results review run-20261120-231437-review correction 1): display sessions prepare first, as the real T9d
// runs did (lib_valid_t9d prepare, obs_seed_t9d): native setup with the T9d waits (lever 250 ms, focus-1712 150 ms)
// and no frame sample; then the plants, links and seed (passive frame reads only); then an explicit install
// operation that adds the recorder and the combined hook (T9d installed its display instrumentation after the
// pokes and the seed); then prepare and the edges. T8d and zone sessions are unchanged (T12 waits 400/300 ms; they
// passed on the emulator in run-20261120-225658).
// The module computes plain objects at import and exports them deep-frozen. validatePlans() rejects any
// function, getter, symbol, unknown key or wrong type. Execution, completion coverage, identity coverage and the
// identity seal all derive from these objects; the seal records this file's SHA-256.
// Payloads, idle times and order are the accepted T12 drive_v12.mjs / display_v5.mjs / setup_v2.mjs values,
// with bring-up split into five operations and focus-arg kept separate (review correction 5).
import { table } from './table_v2.mjs';
import { checkTable } from './check_table_v3.mjs';
import { EDGES } from '../../ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs';

export const T8_OVERLAY = 'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv';
export const T6_OVERLAY = 'ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv';

export const SETUP = [
  { setup: 'init-6071181e', idleMs: 0 },
  { setup: 'init-608fe1b0', idleMs: 0 },
  { setup: 'init-609df7e4', idleMs: 0 },
  { setup: 'take-focus-act', idleMs: 0 },
  { setup: 'take-focus-settle', idleMs: 0 },
  { setup: 'lever', idleMs: 400 },
  { setup: 'focus-arg', idleMs: 0 },
  { setup: 'focus-289', idleMs: 0 },
  { setup: 'focus-1712', idleMs: 300 },
];

const ZONE_NAV = [
  { id: 'z0', nav: ['up'] },
  { id: 'z1', nav: ['up', 'dial'] },
  { id: 'z2', nav: ['up', 'dial'] },
  { id: 'z3', nav: ['up', 'dial'] },
  { id: 'z4', nav: ['up', 'dial'] },
  { id: 'z5', nav: ['up', 'dial'] },
];
// drive_v12 pairArgs: setter key, index, source cell in the zone K1e S1-down state.
const PAIRS = [
  ['99a1', 0x99a1, 0, 'k99a1', 0],
  ['84d1', 0x84d1, 0, 'k84d1', 0],
  ['1dd1', 0x1dd1, 0, 'k1dd1', 0],
  ['1dd1#2', 0x1dd1, 1, 'k1dd1', 1],
  ['88b2', 0x88b2, 0, 'k88b2', 0],
  ['5962', 0x5962, 0, 'k88b2', 0],
  ['9a41', 0x9a41, 0, 'k9a41', 0],
  ['1df1', 0x1df1, 0, 'k1df1', 0],
];

function seedMirror(zone, pos, size0, size1, kind) {
  const m = Array(55).fill(0xff);
  m[0] = zone; m[1] = zone; m[0x08] = 0; m[0x0a] = pos & 0xff; m[0x0b] = (pos >> 8) & 0xff;
  m[0x16] = size0; m[0x17] = size1; m[0x20] = kind;
  // display_v5 also wrote 0x3f into a 55-byte Uint8Array, which drops it; kept identical by omitting it.
  return m;
}

function setupOps(prefix) {
  return SETUP.map((s) => ({ id: prefix + '-' + s.setup, action: 'setup', setup: s.setup, idleMs: s.idleMs }));
}

// T9d prepare: idle(250) after the lever, idle(150) after the three focus calls.
export const DISPLAY_SETUP_IDLE = { lever: 250, 'focus-1712': 150 };
function displaySetupOps(prefix) {
  return SETUP.map((s) => ({ id: prefix + '-' + s.setup, action: 'setup', setup: s.setup, idleMs: DISPLAY_SETUP_IDLE[s.setup] ?? s.idleMs }));
}

function bootOps(prefix, poseId) {
  return [
    { id: poseId, action: 'pose', poseName: 'landscape', idleMs: 500 },
    { id: poseId.replace('landscape', 'link-1db1'), action: 'set', setterKey: 0x1db1, index: 0, value: 1, idleMs: 0 },
    { id: poseId.replace('landscape', 'link-1dc1'), action: 'set', setterKey: 0x1dc1, index: 0, value: 1, idleMs: 0, linkCheck: true },
  ];
}

function tableOps(role, hooks) {
  const ops = [];
  for (const step of table.steps) {
    if (!step.who.includes(role)) continue;
    const base = { table: { step: step.id, role } };
    if (step.action === 'key') {
      ops.push({ ...base, id: role + '-' + step.id + '-down', action: 'key', key: step.key, dir: 'down', idleMs: 80, table: { ...base.table, phase: 'down' } });
      ops.push({ ...base, id: role + '-' + step.id + '-up', action: 'key', key: step.key, dir: 'up', idleMs: 400, table: { ...base.table, phase: 'up' }, shotAfter: step.id });
    } else if (step.action === 'edge') {
      const op = { ...base, id: role + '-' + step.id, action: 'key', key: step.key, dir: step.dir, idleMs: step.dir === 'down' ? 80 : 400, table: { ...base.table, phase: step.dir }, shotAfter: step.id };
      if (hooks) op.refreshBefore = true;
      ops.push(op);
    } else if (step.action === 'enter') {
      ops.push({ ...base, id: role + '-' + step.id, action: 'enter', idleMs: 200, table: { ...base.table, phase: 'enter' }, shotAfter: step.id });
    } else if (step.action === 'pose') {
      const op = { ...base, id: role + '-' + step.id, action: 'pose', poseName: step.key, idleMs: 600, table: { ...base.table, phase: 'pose' }, shotAfter: step.id, linkCheck: true };
      if (hooks) { op.watch = true; op.refreshAfter = true; }
      ops.push(op);
    } else if (step.action === 'check') {
      ops.push({ ...base, id: role + '-' + step.id, action: 'check', idleMs: 0, table: { ...base.table, phase: 'check' }, shotAfter: step.id });
    } else throw new Error('table action ' + step.action);
  }
  return ops;
}

function t8dSession(role) {
  const hooks = role === 'candidate';
  const ops = [...setupOps(role), ...bootOps(role, role + '-pose-landscape')];
  if (hooks) ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push(...tableOps(role, hooks));
  return {
    id: role, kind: 't8d', role, hooks, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true,
    writerCalls: hooks ? 3 : null,
    explanation: hooks
      ? 'Candidate. Combined hook, self-armed writer, saved-bank feed, native pose gate. EMULATOR-ONLY. Role: behaviour.'
      : (role === 'k2' ? 'K2. Combined overlay, no hooks. EMULATOR-ONLY. Role: behaviour.' : 'K1e, the overlay S1 reference. EMULATOR-ONLY. Role: behaviour.'),
    change: hooks ? 'EMULATOR-ONLY combined AF-ON hook. Role: behaviour.' : 'none',
    ops,
  };
}

function navOps(prefix, names) {
  const ops = [];
  for (const name of names) {
    if (name === 'dial') ops.push({ id: prefix + '-dial', action: 'dial', idleMs: 400, afContext: true });
    else {
      ops.push({ id: prefix + '-' + name + '-down', action: 'key', key: name, dir: 'down', idleMs: 80, afContext: true });
      ops.push({ id: prefix + '-' + name + '-up', action: 'key', key: name, dir: 'up', idleMs: 400, afContext: true });
    }
  }
  return ops;
}

function okPair(id) {
  return [
    { id: id + '-down', action: 'key', key: 'ok', dir: 'down', idleMs: 80, afContext: true },
    { id: id + '-up', action: 'key', key: 'ok', dir: 'up', idleMs: 400, afContext: true },
  ];
}

function zoneK1eSession() {
  const ops = [...setupOps('zk1e'), ...bootOps('zk1e', 'zone-landscape')];
  for (const zone of ZONE_NAV) {
    ops.push(...navOps('zk1e-' + zone.id, zone.nav));
    ops.push(...okPair('zk1e-zone-' + zone.id));
    ops.push({ id: 'zk1e-' + zone.id + '-s1-down', action: 'key', key: 's1', dir: 'down', idleMs: 80, afContext: true, zoneRef: { zone: zone.id, which: 'press' } });
    ops.push({ id: 'zk1e-' + zone.id + '-s1-up', action: 'key', key: 's1', dir: 'up', idleMs: 400, afContext: true, zoneRef: { zone: zone.id, which: 'release' } });
  }
  ops.push(...navOps('zk1e-z6', ['up', 'dial']));
  ops.push(...okPair('zk1e-zone-dismiss-0'));
  ops.push({ id: 'offer-custom', action: 'set', setterKey: 0x5a11, index: 5, value: 1, idleMs: 0, afContext: true });
  const seek = (n) => [
    { id: 'seek-' + n + '-down', action: 'key', key: 'up', dir: 'down', idleMs: 80, afContext: true },
    { id: 'seek-' + n + '-up', action: 'key', key: 'up', dir: 'up', idleMs: 400, afContext: true },
    { id: 'seek-' + n + '-dial', action: 'dial', idleMs: 400, afContext: true },
  ];
  for (let i = 0; i < 3; i++) { ops.push(...seek(i)); ops.push(...okPair('seek-ok-' + i)); }
  ops.push(...seek(3));
  ops.push(...okPair('zk1e-zone-custom'));
  ops.push({ id: 'custom-s1-down', action: 'key', key: 's1', dir: 'down', idleMs: 80, afContext: true, zoneRef: { zone: 'custom', which: 'press' } });
  ops.push({ id: 'custom-s1-up', action: 'key', key: 's1', dir: 'up', idleMs: 400, afContext: true, zoneRef: { zone: 'custom', which: 'release' } });
  return {
    id: 'zk1e', kind: 'zone', role: 'zk1e', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true,
    writerCalls: null,
    explanation: 'Zone K1e, the overlay S1 reference. EMULATOR-ONLY. Role: behaviour.', change: 'none', ops,
  };
}

function pairOps(prefix, zone) {
  return PAIRS.map(([name, key, index, cell, cellIndex]) => ({
    id: prefix + name, action: 'set', setterKey: key, index, idleMs: 0, afContext: true,
    valueFrom: { op: zone === 'custom' ? 'custom-s1-down' : 'zk1e-' + zone + '-s1-down', cell, index: cellIndex },
  }));
}

// v14 (tasks/T15n-editor-5871-source/decision.md): p-b-save builds profile B's custom zone by copying cells (pairOps), so two things the stock
// custom-zone selection leaves are missing when its editor exit runs: the custom target is not available
// (zk1e's offer-custom, 0x5a11[5] = 1) and the AF-area step 0x5871 is not 1,1 (T15n: written 1,1 only by the stock
// selection, seek-3-dial). These ops set both for the editor exit and restore both before the menu save, so the save,
// the K2 store comparison and the reopen see what they saw in run 7. Availability takes zk1e's recorded values; the
// step has no captured cell (state_v1 is unchanged for the run-4 chain), so it takes T15n's observed values.
const STEP_KEY = 0x5871;
const STEP_STOCK_CUSTOM = 1; // T15n: the stock custom-zone selection writes [1] = 1 then [0] = 1
const STEP_BEFORE = 3; // T15n: both sessions hold 3,3 from the first post-idle sample; no op changes it
function customSelectOps(p) {
  return [
    { id: p + '-custom-offer', action: 'set', setterKey: 0x5a11, index: 5, valueFrom: { op: 'offer-custom', cell: 'k5a11', index: 5 }, idleMs: 0, persistCheck: { kind: 'slot', key: 0x5a11, index: 5, value: 1 } },
    { id: p + '-custom-step-h', action: 'set', setterKey: STEP_KEY, index: 1, value: STEP_STOCK_CUSTOM, idleMs: 0 },
    { id: p + '-custom-step-v', action: 'set', setterKey: STEP_KEY, index: 0, value: STEP_STOCK_CUSTOM, idleMs: 0 },
  ];
}
function customRestoreOps(p) {
  return [
    { id: p + '-custom-unoffer', action: 'set', setterKey: 0x5a11, index: 5, valueFrom: { op: 'zk1e-zone-dismiss-0-up', cell: 'k5a11', index: 5 }, idleMs: 0, persistCheck: { kind: 'slot', key: 0x5a11, index: 5, value: 0 } },
    { id: p + '-custom-step-v-back', action: 'set', setterKey: STEP_KEY, index: 0, value: STEP_BEFORE, idleMs: 0 },
    { id: p + '-custom-step-h-back', action: 'set', setterKey: STEP_KEY, index: 1, value: STEP_BEFORE, idleMs: 0 },
  ];
}

// v15 (tasks/T15-afon-persistence-stage/decision-run8.md): run 8 stored profile B as fixture B, but the menu save also stored the live shooting setting as the
// custom zone: pbs-custom-live-* (the zone-candidate sequence) set the eight PAIRS cells, and nothing restored them, so
// the K2 store comparison found 0x1df1[0], 0x5962[0], 0x84d1[0], 0x88b2[0] and 0x99a1[0] changed. These ops restore
// each PAIRS cell to the K2 control's recorded pk2-presave value, then check the live state against K2 (as pas-live
// does for profile A) and the stored record again (a live write that re-stored the profile would show there).
function liveRestoreOps(p) {
  return [
    ...PAIRS.map(([name, key, index]) => ({ id: p + '-live-back-' + name, action: 'set', setterKey: key, index, idleMs: 0, afContext: true,
      valueFrom: { session: 'p-k2-save', op: K2CMP + '-presave', cell: 'k' + key.toString(16), index } })),
    { id: p + '-live', action: 'check', idleMs: 0, persistCheck: { kind: 'liveEquals', session: 'p-k2-save', op: K2CMP + '-presave' } },
    { id: p + '-restored', action: 'check', idleMs: 0, persistCheck: { kind: 'storedFixture', profile: 'B' } },
  ];
}

function zoneCandSession() {
  const ops = [...setupOps('zcand'), ...bootOps('zcand', 'zone-landscape#2')];
  for (const zone of ZONE_NAV) {
    ops.push({ id: 'zcand-enter-' + zone.id, action: 'enter', idleMs: 200, afContext: true });
    ops.push(...navOps('zcand-' + zone.id, zone.nav));
    ops.push(...okPair('zcand-zone-' + zone.id));
    ops.push(...pairOps('zcand-' + zone.id + '-set-', zone.id));
    ops.push({ id: 'zcand-' + zone.id + '-af-down', action: 'key', key: 'afon', dir: 'down', idleMs: 80, afContext: true, refreshBefore: true, zoneRef: { zone: zone.id, which: 'press' } });
    ops.push({ id: 'zcand-' + zone.id + '-af-up', action: 'key', key: 'afon', dir: 'up', idleMs: 400, afContext: true, zoneRef: { zone: zone.id, which: 'release' } });
  }
  ops.push({ id: 'zcand-enter-custom', action: 'enter', idleMs: 200, afContext: true });
  ops.push(...pairOps('custom-mirror-', 'custom'));
  ops.push({ id: 'custom-flag-clear', action: 'mode', value: 0, idleMs: 0, afContext: true });
  ops.push(...pairOps('custom-live-', 'custom'));
  ops.push({ id: 'zcand-custom-af-down', action: 'key', key: 'afon', dir: 'down', idleMs: 80, afContext: true, refreshBefore: true, zoneRef: { zone: 'custom', which: 'press' } });
  ops.push({ id: 'zcand-custom-af-up', action: 'key', key: 'afon', dir: 'up', idleMs: 400, afContext: true, zoneRef: { zone: 'custom', which: 'release' } });
  return {
    id: 'zcand', kind: 'zone', role: 'zcand', hooks: true, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true,
    writerCalls: 7,
    explanation: 'Zone candidate. Same combined hook. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY combined AF-ON hook. Role: behaviour.', ops,
  };
}

const JOBS = [
  { job: 'seed-a', seed: seedMirror(2, 529, 3, 3, 3), stock: false },
  { job: 'seed-b', seed: seedMirror(1, 529, 1, 1, 0), stock: false },
  { job: 'k2', seed: null, stock: false },
  { job: 'k1', seed: null, stock: true },
];

function displaySession({ job, seed, stock }) {
  const id = 'disp-' + job;
  const ops = displaySetupOps(id);
  if (!stock) {
    for (const [key, index, value] of [[0x84d1, 0, 2], [0x1dd1, 0, 1], [0x1dd1, 1, 1], [0x99a1, 0, 0]]) {
      ops.push({ id: job + '-set-' + key.toString(16) + '-' + index, action: 'set', setterKey: key, index, value, idleMs: 0, requireFrame: true, relation: 'plant' });
    }
    for (const key of [0x1db1, 0x1dc1]) {
      ops.push({ id: job + '-set-' + key.toString(16), action: 'set', setterKey: key, index: 0, value: 1, idleMs: 0, requireFrame: true, relation: 'hold' });
    }
  }
  if (seed) ops.push({ id: job + '-seed', action: 'mirror', bytes: seed, idleMs: 0, requireFrame: true, relation: 'mirror-seed' });
  ops.push({ id: job + '-install', action: 'install', idleMs: 0, requireFrame: true, relation: 'hold' });
  ops.push({ id: job + '-prepare', action: 'prepare', idleMs: 0, requireFrame: true });
  for (let i = 0; i < EDGES.length; i++) {
    ops.push({
      id: job + '-e' + i, action: 'key', key: EDGES[i][0], dir: EDGES[i][1], idleMs: 0, requireFrame: true, afContext: true,
      settle: 'edge-window', display: { job, edge: i },
    });
  }
  return {
    id, kind: 'display', role: 'display', job, hooks: !stock, overlay: stock ? null : T6_OVERLAY, image: stock ? 'stock' : 'candidate',
    help: false, rowLabel: false, writerCalls: null, recorder: true,
    explanation: stock ? 'K1 stock. No overlay and no combined hook. EMULATOR-ONLY. Role: behaviour.' : 'Display ' + job + '. Combined hook. EMULATOR-ONLY. Role: behaviour.',
    change: stock ? 'none' : 'EMULATOR-ONLY combined AF-ON hook. Role: behaviour.',
    ops,
  };
}

// ---------------- T15 persistence sessions ----------------
export const T15_CLOCK = 1764000000;
// v8 (T15d, tasks/T15d-c1-witness-trace/decision.md): the working-copy cell MODE_AF_AREA_TYPE, which stock C1 Assign saves and Recall restores
// (stock session 06: 5 survived a change to 10). The old witness, the live key 0x99a1[0], is not saved by C1.
export const C1_WITNESS = { key: 0x8b54, index: 163, v1: 5, v2: 10 };
const pair = (id, key, upIdle = 450, extra = {}) => [
  { id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80, ...extra },
  { id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle },
];
function bootFor(p, hooks) {
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  if (hooks) ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  return ops;
}
// The T8d candidate's AF-ON editor steps from base through l-af (no normal-edit n-* steps, no pose-after-edit),
// judged by the same table rows in the session's own record namespace (op.table.ns).
function candidateTableOps(p, ns) {
  const out = [];
  for (const op of tableOps('candidate', true)) {
    const step = op.table.step;
    if (step.startsWith('n-') || step === 'pose-after-edit') continue;
    out.push({ ...op, id: p + '-' + op.id.slice('candidate-'.length), table: { ...op.table, ns }, ...(op.shotAfter ? { shotAfter: p + '-' + op.shotAfter } : {}) });
  }
  return out;
}
function presses(p, tag, hooks, checks = {}) {
  return [
    { id: p + '-' + tag + '-s1-down', action: 'key', key: 's1', dir: 'down', idleMs: 80 },
    { id: p + '-' + tag + '-s1-up', action: 'key', key: 's1', dir: 'up', idleMs: 400 },
    { id: p + '-' + tag + '-af-down', action: 'key', key: 'afon', dir: 'down', idleMs: 80, ...(hooks ? { refreshBefore: true } : {}), ...(checks.press ? { persistCheck: checks.press } : {}) },
    { id: p + '-' + tag + '-af-up', action: 'key', key: 'afon', dir: 'up', idleMs: 400, ...(checks.release !== false && hooks ? { persistCheck: { kind: 'releaseOwn', op: p + '-' + tag + '-s1-down' } } : {}) },
  ];
}
function poseOp(p, tag, poseName, hooks) {
  return { id: p + '-pose-' + tag, action: 'pose', poseName, idleMs: 600, linkCheck: true, ...(hooks ? { refreshAfter: true } : {}) };
}
// T10 menuSave, gated, with checkpoints (design v5 §4). cmp: the K2 control's prefix, or null inside the control.
function saveOps(p, cmp) {
  const ops = [...pair(p + '-sv-menu', 'menu')];
  // v12 (tasks/T15g-save-path-after-reset/decision.md): the menu reopens where it was last closed, so the 20 blind Left pairs reached 2.AF only from a
  // fresh menu. One bounded seek on the page title replaces them; the pair timing is kept.
  ops.push({ id: p + '-sv-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 });
  const at = (n) => (cmp ? { session: 'p-k2-save', op: cmp + '-sv-cp' + n } : {});
  ops.push({ id: p + '-sv-cp1', action: 'check', idleMs: 0, screenText: true, persistCheck: { kind: 'saveTitle', literal: '2.AF', ...at(1) } });
  ['down', 'down', 'ok', 'ok', 'menu', 'down', 'ok', 'menu', 'down'].forEach((k, i) => ops.push(...pair(p + '-sv-nav' + i, k)));
  ops.push({ id: p + '-sv-cp2', action: 'check', idleMs: 0, screenText: true, persistCheck: { kind: 'saveRow', contains: 'AF Target Mode', ...at(2) } });
  ops.push(...pair(p + '-sv-ok1', 'ok'));
  ops.push({ id: p + '-sv-cp3', action: 'check', idleMs: 0, screenText: true, persistCheck: { kind: 'saveScreen', ...at(3) } });
  ops.push(...pair(p + '-sv-right', 'right'), ...pair(p + '-sv-ok2', 'ok'));
  ops.push({ id: p + '-sv-cp4', action: 'check', idleMs: 0, screenText: true, persistCheck: { kind: 'saveScreen', ...at(4) } });
  ops.push(...pair(p + '-sv-menu1', 'menu'), ...pair(p + '-sv-menu2', 'menu', 800));
  ops.push({ id: p + '-sv-done', action: 'check', idleMs: 0, persistCheck: { kind: 'saved', op: p + '-sv-menu-down' } });
  return ops;
}
function c1Ops(p) {
  const w = C1_WITNESS;
  return [
    { id: p + '-c1-v1', action: 'set', setterKey: w.key, index: w.index, value: w.v1, idleMs: 0, persistCheck: { kind: 'slot', key: w.key, index: w.index, value: w.v1 } },
    { id: p + '-c1-mode', action: 'switch', input: 'still_movie', value: 2, idleMs: 400 },
    ...pair(p + '-c1-menu', 'menu'),
    { id: p + '-c1-seek', action: 'seek', key: 'left', pattern: '@A02C@Custom Mode', max: 40, idleMs: 0 },
    { id: p + '-c1-custom', action: 'walk', pattern: '@A02C@Custom Mode', idleMs: 0 },
    { id: p + '-c1-c1', action: 'walk', pattern: '^C1$', idleMs: 0 },
    { id: p + '-c1-assign', action: 'walk', pattern: '^Assign$', idleMs: 0 },
    { id: p + '-c1-assign-ok', action: 'walk', pattern: '^(Set|Yes)$', optional: true, idleMs: 0, screenText: true, persistCheck: { kind: 'recordScreen' } },
    { id: p + '-c1-after-assign', action: 'check', idleMs: 0, persistCheck: { kind: 'unchangedSince', op: p + '-c1-v1' } },
    { id: p + '-c1-v2', action: 'set', setterKey: w.key, index: w.index, value: w.v2, idleMs: 0, persistCheck: { kind: 'slot', key: w.key, index: w.index, value: w.v2 } },
    { id: p + '-c1-recall', action: 'walk', pattern: '^Recall$', idleMs: 0 },
    { id: p + '-c1-recall-ok', action: 'walk', pattern: '^(Set|Yes)$', optional: true, idleMs: 0, persistCheck: { kind: 'slot', key: w.key, index: w.index, value: w.v1 } },
    { id: p + '-c1-after-recall', action: 'check', idleMs: 0, persistCheck: { kind: 'unchangedSince', op: p + '-c1-v1' } },
    { id: p + '-c1-home', action: 'home', max: 6, idleMs: 0, persistCheck: { kind: 'unchangedSince', op: p + '-c1-v1' } },
  ];
}
function resetOps(p) {
  return [
    { id: p + '-rs-home', action: 'home', max: 6, idleMs: 0 },
    ...pair(p + '-rs-menu', 'menu'),
    { id: p + '-rs-seek', action: 'seek', key: 'left', pattern: 'Reset/Initialize|Reset/Clock|Initialize Settings', max: 45, idleMs: 0 },
    // v9 (tasks/T15-afon-persistence-stage/decision-run4.md): enter the Reset/Initialize Settings page first, as T8c's accepted reset path does.
    { id: p + '-rs-enter', action: 'walk', pattern: '^Reset/Initialize Settings', idleMs: 500 },
    { id: p + '-rs-row', action: 'walk', pattern: '^Initialize All Settings$', idleMs: 0 },
    // v10 (tasks/T15f-reset-effect-control/decision-owner.md): the reset keeps the profile, as the stock reset keeps 0x5b82 (T15e, T15f). The check is that the
    // cells and mirror equal their state before the reset, and that the reset ran: the C1 witness 0x8b54[163] is back
    // at its fresh-boot value (T15f: the stock reset restores it) and differs from its value before the reset.
    { id: p + '-rs-yes', action: 'walk', pattern: '^Yes$', idleMs: 1500, persistCheck: { kind: 'resetKept', op: p + '-rs-home', witnessOp: p + '-rs-row', session: 'p-fresh', freshOp: 'pfr-load', key: 0x8b54, index: 163 } },
    { id: p + '-rs-back', action: 'home', max: 6, idleMs: 0, persistCheck: { kind: 'unchangedSince', op: p + '-rs-home' } },
  ];
}
function artOps(p) {
  const ops = [];
  const snap = (op) => { ops.push({ ...op, shotAfter: op.id, persistCheck: { kind: 'art' } }); };
  snap({ id: p + '-art-creative', action: 'switch', input: 'creative_dial', value: 3, idleMs: 700 });
  for (let i = 0; i < 14; i++) snap({ id: p + '-art-main' + i, action: 'dial', idleMs: 350 });
  ['ok', 'right', 'right', 'down', 'up', 'left'].forEach((k, i) => {
    ops.push({ id: p + '-art-k' + i + '-down', action: 'key', key: k, dir: 'down', idleMs: 80 });
    snap({ id: p + '-art-k' + i + '-up', action: 'key', key: k, dir: 'up', idleMs: 450 });
  });
  for (let i = 0; i < 4; i++) snap({ id: p + '-art-sub' + i, action: 'subdial', which: 'sub', idleMs: 300 });
  ops.push({ id: p + '-art-home', action: 'home', max: 6, idleMs: 0 });
  ops.push(...pair(p + '-art-menu', 'menu'));
  ops.push({ id: p + '-art-seek', action: 'seek', key: 'left', pattern: '^Picture Mode/WB$', max: 30, idleMs: 0 });
  snap({ id: p + '-art-row', action: 'walk', pattern: '^(?!Picture Mode/WB$).*(Art|Picture Mode|Toy|Vintage|Partial)', optional: true, idleMs: 0 });
  for (let i = 0; i < 8; i++) snap({ id: p + '-art-psub' + i, action: 'subdial', which: 'sub', idleMs: 250 });
  return ops;
}
function persistSession(id, { role, hooks, stock, nvramFrom, ops, explanation, after }) {
  return {
    id, kind: 'persist', role, hooks, overlay: stock ? null : T8_OVERLAY, image: stock ? 'stock' : 'candidate',
    help: !stock, rowLabel: !stock, writerCalls: null, persist: true, clock: T15_CLOCK,
    ...(nvramFrom ? { nvramFrom } : {}), ...(after ? { after } : {}),
    explanation: explanation + ' EMULATOR-ONLY. Role: behaviour.',
    change: hooks ? 'EMULATOR-ONLY combined AF-ON hook with the T15 profile store and load (afon_hooks_v13, codec v3; T15b/T15c working-copy seed at the editor entry and stock restore at the exit). Role: behaviour.' : 'none',
    ops,
  };
}
const K2CMP = 'pk2';
const load = (p, check) => ({ id: p + '-load', action: 'load', idleMs: 0, persistCheck: check });
const PERSIST = {
  'p-k1e-x8': persistSession('p-k1e-x8', {
    role: 'k1e', hooks: false, explanation: 'T15 K1e EXIF 8 reference: the stock direct editor keys up, down, ok in EXIF 8, then the half-press.',
    ops: [...bootFor('px8', false), poseOp('px8', 'x8', 'exif8', false), ...pair('px8-x8-open', 'up', 400), ...pair('px8-x8-down', 'down', 400), ...pair('px8-x8-ok', 'ok', 400),
      { id: 'px8-x8-s1-down', action: 'key', key: 's1', dir: 'down', idleMs: 80 }, { id: 'px8-x8-s1-up', action: 'key', key: 's1', dir: 'up', idleMs: 400 }],
  }),
  'p-k2-save': persistSession('p-k2-save', {
    role: 'k2', hooks: false, explanation: 'T15 K2 store control: the same poses and presses as p-a-save, no edits, then the stock menu save.',
    ops: [...bootFor(K2CMP, false), ...presses(K2CMP, 'l', false), poseOp(K2CMP, 'x6', 'exif6', false), ...presses(K2CMP, 'x6', false),
      poseOp(K2CMP, 'l2', 'landscape', false), ...presses(K2CMP, 'l2', false), poseOp(K2CMP, 'x8', 'exif8', false), ...presses(K2CMP, 'x8', false),
      { id: K2CMP + '-presave', action: 'check', idleMs: 0, persistCheck: { kind: 'record' } }, ...saveOps(K2CMP, null)],
  }),
  'p-fresh': persistSession('p-fresh', {
    role: 'candidate', hooks: true, explanation: 'T15 candidate with no stored profile: load decodes nothing; the AF-ON press is the no-profile reference.',
    ops: [...bootFor('pfr', true), load('pfr', { kind: 'load', decoded: false }), ...presses('pfr', 'l', true, { press: { kind: 'targetLiteral', literal: 'ALL' } })],
  }),
  'p-a-save': persistSession('p-a-save', {
    role: 'candidate', hooks: true, after: [{ kind: 'storeCompare', with: 'p-k2-save', op: 'pas-presave', control: K2CMP + '-presave' }],
    explanation: 'T15 profile A: the T8d candidate AF-ON editor steps (landscape and EXIF 6), an EXIF 8 edit, presses, then the stock menu save.',
    ops: [...bootFor('pas', true), load('pas', { kind: 'load', decoded: false }), ...candidateTableOps('pas', 'p-a-save'),
      poseOp('pas', 'x8', 'exif8', true), { id: 'pas-enter-x8', action: 'enter', idleMs: 200 },
      ...pair('pas-x8-open', 'up', 400), ...pair('pas-x8-down', 'down', 400), ...pair('pas-x8-ok', 'ok', 400),
      ...presses('pas', 'x8', true, { press: { kind: 'targetEquals', session: 'p-k1e-x8', op: 'px8-x8-s1-down', field: 'halfTarget' } }),
      { id: 'pas-presave', action: 'check', idleMs: 0, persistCheck: { kind: 'profileA', session: 'p-k1e-x8', op: 'px8-x8-ok-up' } },
      { id: 'pas-live', action: 'check', idleMs: 0, persistCheck: { kind: 'liveEquals', session: 'p-k2-save', op: K2CMP + '-presave' } },
      ...saveOps('pas', K2CMP)],
  }),
  'p-a-open': persistSession('p-a-open', {
    role: 'candidate', hooks: true, nvramFrom: 'p-a-save', explanation: 'T15 reopen of profile A: load, presses in all three poses, C1, reset, save.',
    ops: [...bootFor('pao', true), load('pao', { kind: 'reload', session: 'p-a-save', op: 'pas-presave' }),
      ...presses('pao', 'l', true, { press: { kind: 'targetEquals', session: 'p-a-save', op: 'pas-l-af-down', field: 'target' } }),
      poseOp('pao', 'x6', 'exif6', true), ...presses('pao', 'x6', true, { press: { kind: 'targetEquals', session: 'p-a-save', op: 'pas-p-af-down', field: 'target' } }),
      poseOp('pao', 'x8', 'exif8', true), ...presses('pao', 'x8', true, { press: { kind: 'targetEquals', session: 'p-a-save', op: 'pas-x8-af-down', field: 'target', differs: ['pao-l-af-down', 'pao-x6-af-down'] } }),
      poseOp('pao', 'l2', 'landscape', true), ...c1Ops('pao'),
      ...presses('pao', 'c1', true, { press: { kind: 'targetEquals', session: 'p-a-save', op: 'pas-l-af-down', field: 'target' } }),
      ...resetOps('pao'), ...presses('pao', 'rs', true, { press: { kind: 'targetEquals', session: 'p-a-save', op: 'pas-l-af-down', field: 'target' } }), ...saveOps('pao', K2CMP)],
  }),
  'p-a-reopen': persistSession('p-a-reopen', {
    role: 'candidate', hooks: true, nvramFrom: 'p-a-open', explanation: 'T15 reopen after the reset: profile A is kept (owner decision, as stock keeps 0x5b82).',
    ops: [...bootFor('par', true), load('par', { kind: 'reload', session: 'p-a-save', op: 'pas-presave' }), ...presses('par', 'l', true, { press: { kind: 'targetEquals', session: 'p-a-save', op: 'pas-l-af-down', field: 'target' } })],
  }),
  'p-b-save': persistSession('p-b-save', {
    role: 'candidate', hooks: true, after: [{ kind: 'storeCompare', with: 'p-k2-save', op: 'pbs-presave', control: K2CMP + '-presave' }],
    explanation: 'T15 profile B: the full zone-candidate sequence (judged by the zone relations), an editor exit, then the stock menu save. v6 (T15c review correction 5): the saved store is compared with the K2 control, so a changed-zone save is checked byte for byte.',
    ops: [...bootFor('pbs', true), load('pbs', { kind: 'load', decoded: false }),
      ...zoneCandSession().ops.filter((op) => !op.id.startsWith('zcand-init') && !op.id.startsWith('zcand-take') && !op.id.startsWith('zcand-lever') && !op.id.startsWith('zcand-focus') && !op.id.startsWith('zone-landscape') && !op.id.startsWith('zone-link'))
        .map((op) => ({ ...op, id: 'pbs-' + op.id, ...(op.id === 'custom-flag-clear' ? { persistCheck: { kind: 'mirrorFixture', profile: 'B' } } : {}) })),
      ...customSelectOps('pbs'),
      { id: 'pbs-exit-enter', action: 'enter', idleMs: 200 }, ...pair('pbs-exit-open', 'up', 400), ...pair('pbs-exit-back', 'down', 400), ...pair('pbs-exit-ok', 'ok', 400),
      { id: 'pbs-presave', action: 'check', idleMs: 0, persistCheck: { kind: 'storedFixture', profile: 'B' } }, ...customRestoreOps('pbs'), ...liveRestoreOps('pbs'), ...saveOps('pbs', K2CMP)],
  }),
  'p-b-open': persistSession('p-b-open', {
    role: 'candidate', hooks: true, nvramFrom: 'p-b-save', explanation: 'T15 reopen of profile B.',
    ops: [...bootFor('pbo', true), load('pbo', { kind: 'reload', session: 'p-b-save', op: 'pbs-presave' }),
      ...presses('pbo', 'l', true, { press: { kind: 'targetEquals', session: 'p-b-save', op: 'pbs-zcand-custom-af-down', field: 'target' } })],
  }),
  'p-corrupt': persistSession('p-corrupt', {
    role: 'candidate', hooks: true, nvramFrom: 'p-a-save', explanation: 'T15 corruption: one stored bit flipped (test setup), then the stock menu save.',
    ops: [...bootFor('pco', true), load('pco', { kind: 'load', decoded: true }), { id: 'pco-flip', action: 'flip', idleMs: 0, persistCheck: { kind: 'flipped' } }, ...saveOps('pco', K2CMP)],
  }),
  'p-corrupt-open': persistSession('p-corrupt-open', {
    role: 'candidate', hooks: true, nvramFrom: 'p-corrupt', explanation: 'T15 reopen of the corrupted record: no profile.',
    ops: [...bootFor('pcx', true), load('pcx', { kind: 'load', decoded: false }), ...presses('pcx', 'l', true, { press: { kind: 'equalsFresh', session: 'p-fresh', op: 'pfr-l-af-down' } })],
  }),
  'p-art-k1': persistSession('p-art-k1', {
    role: 'k1', hooks: false, stock: true, explanation: 'T15 art-filter navigation on stock K1 (T10 artPass).',
    ops: [...bootFor('pak', false), ...artOps('pak')],
  }),
  'p-art': persistSession('p-art', {
    role: 'candidate', hooks: true, nvramFrom: 'p-a-save', after: [{ kind: 'artCompare', with: 'p-art-k1' }],
    explanation: 'T15 art-filter navigation with profile A stored (T10 artPass).',
    ops: [...bootFor('pat', true), load('pat', { kind: 'load', decoded: true }), ...artOps('pat'),
      { id: 'pat-end', action: 'check', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'p-a-save', op: 'pas-presave' } }],
  }),
};
export const PERSIST_ORDER = ['p-k1e-x8', 'p-k2-save', 'p-fresh', 'p-a-save', 'p-a-open', 'p-a-reopen', 'p-b-save', 'p-b-open', 'p-corrupt', 'p-corrupt-open', 'p-art-k1', 'p-art'];

// ---- v29 sessions (tasks/T30-v29-harness/v29/SESSIONS.md, T40-T42 decisions) ----
// the sealed T15 run-11 title band of the AF Button page with the cursor on row 1 (identity log, p-k2-save
// pk2-sv-nav2-up and pk2-sv-nav4-up ident.title; highlight '@A066@ Priority')
export const V29_SEALED_PAGE_TITLE = '3e9cb96c380a04105dcc8c2502e9340b2e40b92bd2ce31aa45305a2a24bc8d54';
export const V29_LINK_TEXT = Object.freeze({ label: 'AF-ON Position Link', help: 'Use the AF target position for AF-ON.\r\nAF-ON keeps its own target mode.' });
// A 71-byte AF-ON mirror: all 0xff, then the given zone in banks 0, 2 and 4, the given point in those banks and at
// 0x22, size 0, kind 0 (the T30 edge seed).
// T8b lib_map_c1 FACTORY_HALF in the afon_hooks_v15 mirror LAYOUT (offset, count, width)
const V29_FACTORY_LAYOUT = [
  [0x00, [2, 0, 2, 0, 2, 0, 5, 5], 1], [0x08, [0, 1], 1], [0x0a, [526, 526, 526, 526, 526, 526], 2],
  [0x16, [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 1], [0x20, [3], 1], [0x22, [526], 2], [0x24, [2, 2, 2, 2, 2, 2, 5, 5], 1],
  [0x2c, [1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1], 1], [0x37, [1, 1, 1, 1, 1, 1, 1, 1], 1], [0x3f, [1, 1, 1, 1, 0, 0, 0, 0], 1],
];
// AF-ON zone id -> kind (T42 dial: Single 0, Small/Mid/Large 3, Cross 6, C1-C4 7)
const V29_KIND = Object.freeze({ 1: 0, 2: 3, 3: 6, 5: 3, 10: 3, 6: 7, 7: 7, 8: 7, 9: 7 });
export function v29Mirror(zone, pos, steps = null) {
  const m = new Array(71).fill(0xff);
  const put = (o, v) => { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; };
  for (const [off, vals, w] of V29_FACTORY_LAYOUT) vals.forEach((v, i) => (w === 2 ? put(off + 2 * i, v) : (m[off + i] = v)));
  // steps: [[V, H] x 4] for C1-C4 at 0x37 + 2n (V) and 0x38 + 2n (H)
  if (steps) steps.forEach(([v, h], n) => { m[0x37 + 2 * n] = v; m[0x38 + 2 * n] = h; });
  for (const bank of [0, 2, 4]) { m[bank] = zone; put(0x0a + 2 * bank, pos); }
  m[0x08] = 0;
  m[0x20] = V29_KIND[zone] ?? 3;
  put(0x22, pos);
  return m;
}
const k2 = (id, key, dir, idleMs, extra = {}) => ({ id, action: 'key', key, dir, idleMs, ...extra });
function v29Candidate(id, explanation, ops, extra = {}) {
  return {
    id, kind: 'v29', role: 'candidate', hooks: true, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true,
    writerCalls: null, v29: true, linkRow: true, linkText: { ...V29_LINK_TEXT }, ...extra,
    explanation: explanation + ' EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v15 (quick move, position link) and the Position Link row (session_v6). Role: behaviour.',
    ops,
  };
}
const SINGLE = 1;
const HOLD_STEP = [3, 3];
function holdsSession() {
  const p = 'vqh';
  const mv = (from, dir) => ({ kind: 'move', dir, bank: 0, from, step: HOLD_STEP, zone: SINGLE, preset: true });
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(SINGLE, 400), idleMs: 0 });
  // (a) AF-ON down, Right down (the move applies here), AF-ON up before the Right release, then the release
  ops.push(k2(p + '-a-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-a-right-down', 'right', 'down', 120, { v29Check: mv(400, 'right') }));
  ops.push(k2(p + '-a-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
  ops.push(k2(p + '-a-right-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
  // (b) a free Right opens the direct screen; AF-ON down over it; a Right release with no press (orphan); AF-ON up
  ops.push(k2(p + '-b-right-down', 'right', 'down', 80, { v29Check: { kind: 'free', from: 526, to: 529, screen: 'direct' } }));
  ops.push(k2(p + '-b-right-up', 'right', 'up', 450));
  ops.push(k2(p + '-b-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-b-orphan-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'orphan' } }));
  ops.push(k2(p + '-b-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
  // (c) after (b): AF-ON down and a held Right: the T33 skip is active (mode-skip and both claims) and the AF-ON point moves
  ops.push(k2(p + '-c-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-c-right-down', 'right', 'down', 120, { v29Check: [{ kind: 'skip', dir: 'right' }, mv(403, 'right')] }));
  ops.push(k2(p + '-c-right-up', 'right', 'up', 450, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
  ops.push(k2(p + '-c-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
  // the next free Right opens the direct screen and moves the standard point (T33: it was ignored before option 1)
  ops.push(k2(p + '-c-free-down', 'right', 'down', 80, { v29Check: { kind: 'free', from: 529, to: 532, screen: 'direct' } }));
  ops.push(k2(p + '-c-free-up', 'right', 'up', 450));
  return v29Candidate('v-q-holds', 'v29 R1/R5: held Right moves, AF-ON up before the release, AF-ON over the open direct screen, an orphan release, the active T33 skip, and the following free Right.', ops);
}

// C1-C4 profile pairs [V, H], distinct and unequal; the preset pair is the live 3,3
export const V29_STEPS = Object.freeze([[1, 2], [2, 4], [4, 1], [5, 3]]);
function stepsSession() {
  const p = 'vqs';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push({ id: p + '-live-step', action: 'check', idleMs: 0, v29Check: { kind: 'cells', want: { live5871: [3, 3] } } });
  const zones = [[6, 'c1', V29_STEPS[0]], [7, 'c2', V29_STEPS[1]], [8, 'c3', V29_STEPS[2]], [9, 'c4', V29_STEPS[3]], [5, 'mid', null]];
  for (const [zone, tag, pair] of zones) {
    for (const dir of ['up', 'down', 'left', 'right']) {
      const q = p + '-' + tag + '-' + dir;
      const step = pair ? [pair[1], pair[0]] : [3, 3];
      ops.push({ id: q + '-seed', action: 'mirror', bytes: v29Mirror(zone, 400, V29_STEPS), idleMs: 0 });
      ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
      ops.push(k2(q + '-arrow-down', dir, 'down', 120, { v29Check: { kind: 'move', dir, bank: 0, from: 400, step, zone, preset: !pair } }));
      ops.push(k2(q + '-arrow-up', dir, 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
      ops.push(k2(q + '-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
    }
  }
  return v29Candidate('v-q-steps', 'v29 R1/R3: a held arrow in each direction for AF-ON zones C1-C4 (distinct unequal profile pairs) and the preset Mid (live pair).', ops);
}

// Per-bank points: { bank: pos } over v29Mirror (the zone is set in banks 0, 2 and 4)
function v29MirrorBanks(zone, banks, steps) {
  const m = v29Mirror(zone, banks[0], steps);
  for (const [bank, pos] of Object.entries(banks)) { const o = 0x0a + 2 * Number(bank); m[o] = pos & 0xff; m[o + 1] = (pos >> 8) & 0xff; }
  return m;
}
export const V29_POSE_BANKS = Object.freeze({ 0: 400, 2: 205, 4: 595 });
function poseSession() {
  const p = 'vqp';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  const C2 = 7, step = [V29_STEPS[1][1], V29_STEPS[1][0]];
  for (const [poseName, bank] of [['exif6', 4], ['exif8', 2]]) {
    const q = p + '-' + poseName;
    ops.push({ id: q + '-seed', action: 'mirror', bytes: v29MirrorBanks(C2, V29_POSE_BANKS, V29_STEPS), idleMs: 0 });
    ops.push({ id: q + '-pose', action: 'pose', poseName, idleMs: 600 });
    ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
    ops.push(k2(q + '-right-down', 'right', 'down', 120, { v29Check: { kind: 'move', dir: 'right', bank, from: V29_POSE_BANKS[bank], step, zone: C2, preset: false } }));
    ops.push(k2(q + '-right-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
    ops.push(k2(q + '-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
    ops.push({ id: q + '-back', action: 'pose', poseName: 'landscape', idleMs: 600 });
  }
  return v29Candidate('v-q-pose', 'v29 R4: the first held move after a portrait pose moves that pose bank (EXIF 6 bank 4, EXIF 8 bank 2).', ops);
}

function v29Persist(id, explanation, ops, extra = {}) {
  return { ...v29Candidate(id, explanation, ops, extra), kind: 'persist', persist: true, clock: T15_CLOCK };
}
// The Position Link row walk from the shooting screen: menu, the 2.AF page, the AF Button page, the row (walk enters
// its chooser), then Right (On) or Left (Off) and OK, and back to shooting.
function rowSet(p, value, created = null) {
  const set = created === null ? {} : { v29Check: { kind: 'linkSet', link: value, created } };
  return [
    ...pair(p + '-menu', 'menu'),
    { id: p + '-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 },
    { id: p + '-afbutton', action: 'walk', pattern: 'AF Button$', idleMs: 300 },
    { id: p + '-row-text', action: 'seek', key: 'down', pattern: '^AF-ON Position Link$', max: 0, idleMs: 0 },
    ...pair(p + '-down1', 'down'), ...pair(p + '-down2', 'down'), ...pair(p + '-down3', 'down'),
    ...pair(p + '-open', 'ok'),
    ...pair(p + '-pick', value ? 'right' : 'left'),
    k2(p + '-commit-down', 'ok', 'down', 80, set), k2(p + '-commit-up', 'ok', 'up', 450),
    ...pair(p + '-up1', 'up'), ...pair(p + '-up2', 'up'), ...pair(p + '-up3', 'up'),
    ...pair(p + '-back', 'menu'),
    ...pair(p + '-up4', 'up'), ...pair(p + '-up5', 'up'),
    { id: p + '-home', action: 'home', max: 6, idleMs: 300 },
  ];
}
const setStd = (p, zone, kind, pos) => [
  { id: p + '-zone', action: 'set', setterKey: 0x99a1, index: 0, value: zone, idleMs: 0 },
  { id: p + '-kind', action: 'set', setterKey: 0x84d1, index: 0, value: kind, idleMs: 0 },
  ...(pos === undefined ? [] : [
    { id: p + '-pos', action: 'set', setterKey: 0x88b2, index: 0, value: pos, idleMs: 0 },
    { id: p + '-bank', action: 'set', setterKey: 0x5962, index: 0, value: pos, idleMs: 0 }]),
];
export const V29_LINK = Object.freeze({ own: 400, p1: 330, p2: 333 });
function linkSession() {
  const p = 'vpl';
  const C2 = 7, step = [V29_STEPS[1][1], V29_STEPS[1][0]];
  const { own, p1, p2 } = V29_LINK;
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0 }];
  ops.push(...rowSet(p + '-on', true, true));
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(C2, own, V29_STEPS), idleMs: 0 });
  // standard All first: AF-ON publishes its own point; this op is the zone-field reference for AF-ON's zone
  ops.push(...setStd(p + '-all', 0, 2, p1));
  ops.push(k2(p + '-all-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkAll', standard: { kind: 2, pos: p1 }, own: { pos: own } } }));
  ops.push(k2(p + '-all-afon-up', 'afon', 'up', 300));
  const zoneRef = { session: 'v-p-link', op: p + '-all-afon-down' };
  // standard Small at P1: AF-ON publishes P1 with its own zone
  ops.push(...setStd(p + '-small', 2, 3));
  ops.push(k2(p + '-small-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: own }, zoneRef, standardZone: 2 } }));
  ops.push(k2(p + '-small-afon-up', 'afon', 'up', 300));
  // W2d: the standard zone changes Small -> Mid at the same point; the linked publication keeps P1 and AF-ON's own zone
  ops.push(...setStd(p + '-mid', 5, 3));
  ops.push(k2(p + '-mid-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: own }, standardZone: 5 } }));
  ops.push(k2(p + '-mid-afon-up', 'afon', 'up', 300));
  // a linked-All hold in four directions moves only the own point (standard point unchanged)
  ops.push(...setStd(p + '-all2', 0, 2));
  let at = own;
  for (const dir of ['right', 'down', 'left', 'up']) {
    const q = p + '-allmove-' + dir;
    ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
    ops.push(k2(q + '-arrow-down', dir, 'down', 120, { v29Check: { kind: 'move', dir, bank: 0, from: at, step, zone: C2, preset: false } }));
    ops.push(k2(q + '-arrow-up', dir, 'up', 300));
    ops.push(k2(q + '-afon-up', 'afon', 'up', 300));
    at = { right: at + step[0], down: at + 39 * step[1], left: at - step[0], up: at - 39 * step[1] }[dir];
  }
  // back to a point zone: the retained standard point P1
  ops.push(...setStd(p + '-small2', 2, 3));
  ops.push(k2(p + '-back-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: at }, zoneRef } }));
  ops.push(k2(p + '-back-afon-up', 'afon', 'up', 300));
  // the standard point changes to P2: the first publication after it uses P2
  ops.push(...setStd(p + '-p2', 2, 3, p2));
  ops.push(k2(p + '-p2-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p2 }, own: { pos: at }, zoneRef } }));
  ops.push(k2(p + '-p2-afon-up', 'afon', 'up', 300));
  // R7: standard Single; a linked held Right moves the shared standard point by the live step 3,3 (preset bound)
  ops.push(...setStd(p + '-single', 1, 0));
  ops.push(k2(p + '-r7-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-r7-right-down', 'right', 'down', 120, { v29Check: { kind: 'moveLinked', dir: 'right', bank: 0, from: p2, step: [3, 3], zone: 1, preset: true } }));
  ops.push(k2(p + '-r7-right-up', 'right', 'up', 300));
  ops.push(k2(p + '-r7-afon-up', 'afon', 'up', 300));
  return v29Persist('v-p-link', 'v29 R6/R7: link On through the row; standard All and point zones; linked-All own-point moves; the retained and changed standard point; a linked held move of the shared point.', ops);
}

export const V29_V3SEED = Object.freeze([42767, 30467, 7, 51225, 17984, 17476, 17476, 25124, 25221, 526, 8196, 42755, 228]);
export function v29FactoryMirror() {
  const m = new Array(71).fill(0xff);
  const put = (o, v) => { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; };
  for (const [off, vals, w] of V29_FACTORY_LAYOUT) vals.forEach((v, i) => (w === 2 ? put(off + 2 * i, v) : (m[off + i] = v)));
  return m;
}
function persistSaveSession() {
  const p = 'vps';
  const C2 = 7, step = [V29_STEPS[1][1], V29_STEPS[1][0]];
  const seed = v29Mirror(C2, 400, V29_STEPS);
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  ops.push({ id: p + '-seed', action: 'mirror', bytes: seed, idleMs: 0 });
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: [{ kind: 'move', dir: 'right', bank: 0, from: 400, step, zone: C2, preset: false }, { kind: 'stored', link: false, legacy: { mirror: seed }, position: { bank: 0, value: 404 } }] }));
  ops.push(k2(p + '-right-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  const on = rowSet(p + '-on', true);
  on.find((o) => o.id === p + '-on-commit-down').v29Check = [{ kind: 'linkSet', link: true, created: false }, { kind: 'stored', link: true, legacy: { mirror: seed }, position: { bank: 0, value: 404 } }];
  ops.push(...on, ...saveOps(p, null));
  return v29Persist('v-p-save', 'v29 R9: a held move of the own point and its owed v4 store, link On through the row, then the stock menu save; the final document is compared with the K2 store control.', ops, { after: [{ kind: 'storeCompare', with: 'p-k2-save', op: 'vps-on-commit-down', control: 'pk2-presave' }] });
}
function persistOpenSession() {
  const p = 'vpo';
  const ops = [...bootFor(p, true),
    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'v-p-save', op: 'vps-on-commit-down', link: true, version: 4 } }];
  ops.push(...setStd(p + '-all', 0, 2, 330));
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkAll', standard: { kind: 2, pos: 330 }, own: { pos: 404 } } }));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  return v29Persist('v-p-open', 'v29 R9: a fresh session on the saved document decodes link On and the moved point, and publishes it.', ops, { nvramFrom: 'v-p-save' });
}
function v3Session() {
  const p = 'vp3';
  const seed = v29Mirror(7, 400, V29_STEPS);
  const ops = [...bootFor(p, true),
    { id: p + '-plant', action: 'plantRecord', fixture: 'v29-v3seed', cells: [...V29_V3SEED], idleMs: 0, v29Check: { kind: 'planted', words: [...V29_V3SEED] } },
    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: true, link: false, version: 3 }, v29Check: { kind: 'mirror', want: seed } }];
  ops.push(...setStd(p + '-small', 2, 3, 330));
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', negate: true, standard: { kind: 3, pos: 330 }, own: { pos: 400 } } }));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  const on = rowSet(p + '-on', true), off = rowSet(p + '-off', false);
  on.find((o) => o.id === p + '-on-commit-down').v29Check = [{ kind: 'linkSet', link: true, created: false }, { kind: 'stored', link: true, legacy: { mirror: seed } }];
  off.find((o) => o.id === p + '-off-commit-down').v29Check = [{ kind: 'linkSet', link: false, created: false }, { kind: 'stored', link: false, legacy: { mirror: seed } }];
  ops.push(...on, ...off, ...saveOps(p, null));
  return v29Persist('v-p-v3', 'v29 R10: a planted codec v3 record loads with link Off; the first v4 stores (link On, then Off) keep every legacy field.', ops);
}
function v3OpenSession() {
  const p = 'vp3o';
  const ops = [...bootFor(p, true),
    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'v-p-v3', op: 'vp3-off-commit-down', link: false, version: 4 } }];
  return v29Persist('v-p-v3-open', 'v29 R10: the saved record reopens as version 4, link Off.', ops, { nvramFrom: 'v-p-v3' });
}
function newSession() {
  const p = 'vpn';
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  const on = rowSet(p + '-on', true);
  on.find((o) => o.id === p + '-on-commit-down').v29Check = [{ kind: 'linkSet', link: true, created: true }, { kind: 'mirror', want: v29FactoryMirror() }, { kind: 'stored', link: true, legacy: { mirror: v29FactoryMirror() } }];
  ops.push(...on, ...saveOps(p, null));
  return v29Persist('v-p-new', 'v29 R11: link On with no profile creates the profile from the factory slots and stores it.', ops);
}
function newOpenSession() {
  const p = 'vpno';
  const ops = [...bootFor(p, true),
    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'v-p-new', op: 'vpn-on-commit-down', link: true, version: 4 } }];
  return v29Persist('v-p-new-open', 'v29 R11: the created profile reopens with link On.', ops, { nvramFrom: 'v-p-new' });
}

export const V29_ROWS = Object.freeze([0x086a, 0x086b, 0x3d6f, 0x3d70]);
const LINK_CHOOSER = Object.freeze({ parentUi: 0x3d70, title: 0x12f0, help: 0x12f1 });
const EVF = Object.freeze({ parentUi: 0x07b7, title: 0x0cac, on: 0x063d, off: 0x0cb0 });
function rowSession(id, p, extra) {
  const S = id;
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  ops.push(...pair(p + '-menu', 'menu'));
  ops.push({ id: p + '-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 });
  ops.push({ id: p + '-afbutton', action: 'walk', pattern: 'AF Button$', idleMs: 300, screenText: true, v29Check: [{ kind: 'rowIds', want: [...V29_ROWS] }, { kind: 'rowLabel', label: 0x12f0, text: 'AF-ON Position Link' }] });
  ops.push({ id: p + '-row-text', action: 'seek', key: 'down', pattern: '^AF-ON Position Link$', max: 0, idleMs: 0 });
  ops.push(...pair(p + '-down1', 'down'), ...pair(p + '-down2', 'down'), ...pair(p + '-down3', 'down'));
  const open = (tag, want) => [
    k2(p + '-' + tag + '-down', 'ok', 'down', 80, { v29Check: { kind: 'chooser', ...LINK_CHOOSER, fresh: true } }),
    k2(p + '-' + tag + '-up', 'ok', 'up', 450, { v29Check: [{ kind: 'chooser', ...LINK_CHOOSER }, { kind: 'pick', want }] }),
  ];
  // open (Off highlighted), Right (On highlighted; a different frame), OK commits On
  ops.push(...open('open1', 'off'));
  ops[ops.length - 1] = { ...ops[ops.length - 1], v29Check: [...ops[ops.length - 1].v29Check, { kind: 'strings', want: [{ id: 0x12f0, text: V29_LINK_TEXT.label }, { id: 0x12f1, text: V29_LINK_TEXT.help }] }] };
  ops.push(k2(p + '-right1-down', 'right', 'down', 80), k2(p + '-right1-up', 'right', 'up', 450, { v29Check: { kind: 'pick', want: 'on' } }));
  ops.push(k2(p + '-commit1-down', 'ok', 'down', 80, { v29Check: { kind: 'stored', link: true, legacy: { mirror: v29FactoryMirror() } } }), k2(p + '-commit1-up', 'ok', 'up', 450));
  // reopen: On highlighted (the frame after Right); Left, OK commits Off; reopen: Off highlighted (the first open's frame)
  ops.push(...open('open2', 'on'));
  ops.push(k2(p + '-left2-down', 'left', 'down', 80), k2(p + '-left2-up', 'left', 'up', 450, { v29Check: { kind: 'pick', want: 'off' } }));
  ops.push(k2(p + '-commit2-down', 'ok', 'down', 80, { v29Check: { kind: 'stored', link: false, legacy: { mirror: v29FactoryMirror() } } }), k2(p + '-commit2-up', 'ok', 'up', 450));
  ops.push(...open('open3', 'off'));
  ops.push(...pair(p + '-cancel3', 'menu'));
  ops.push(...pair(p + '-up1', 'up'), ...pair(p + '-up2', 'up'), ...pair(p + '-up3', 'up'), ...pair(p + '-back', 'menu'), ...pair(p + '-up4', 'up'), ...pair(p + '-up5', 'up'));
  ops.push({ id: p + '-home', action: 'home', max: 6, idleMs: 300 });
  // EVF Auto Switch (setup menu, Monitor/Sound/Connection, Eye Sensor Settings): its own title and help, and its value
  ops.push(...pair(p + '-evf-menu', 'menu'));
  ops.push({ id: p + '-evf-seek', action: 'seek', key: 'left', pattern: '^Eye Sensor Settings$', max: 45, idleMs: 0 });
  ops.push({ id: p + '-evf-eye', action: 'walk', pattern: '^Eye Sensor Settings$', idleMs: 300 });
  ops.push({ id: p + '-evf-row', action: 'walk', pattern: '^EVF Auto Switch$', idleMs: 300, v29Check: [{ kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.on, fresh: true }, { kind: 'pick', want: 'on' }, { kind: 'cells', want: { c4671: 1 } }] });
  ops.push(k2(p + '-evf-right-down', 'right', 'down', 80), k2(p + '-evf-right-up', 'right', 'up', 450, { v29Check: { kind: 'chooser', title: EVF.title, help: EVF.off } }));
  ops.push(k2(p + '-evf-ok-down', 'ok', 'down', 80), k2(p + '-evf-ok-up', 'ok', 'up', 450, { screenText: true, v29Check: [{ kind: 'cells', want: { c4671: 0 } }, { kind: 'closed', row: 'EVF Auto Switch', sibling: 'Behavior when switched' }] }));
  ops.push(k2(p + '-evf-reopen-down', 'ok', 'down', 80, { v29Check: { kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, fresh: true } }), k2(p + '-evf-reopen-up', 'ok', 'up', 450, { v29Check: { kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.off } }));
  ops.push(k2(p + '-evf-left-down', 'left', 'down', 80), k2(p + '-evf-left-up', 'left', 'up', 450, { v29Check: { kind: 'chooser', title: EVF.title, help: EVF.on } }));
  ops.push(k2(p + '-evf-ok2-down', 'ok', 'down', 80), k2(p + '-evf-ok2-up', 'ok', 'up', 450, { screenText: true, v29Check: [{ kind: 'cells', want: { c4671: 1 } }, { kind: 'closed', row: 'EVF Auto Switch', sibling: 'Behavior when switched' }] }));
  ops.push({ id: p + '-evf-home', action: 'home', max: 6, idleMs: 300 });
  return v29Persist(id, 'v29 R8/R14: the AF Button page row ids; the Position Link chooser title and help; On and Off commits with their reopened highlights; EVF Auto Switch keeps its own title, help and value.', ops, extra);
}

// T39: the menu route to C-AF and Subject Detect Human, and its six literals
export const V29_SDCAF = Object.freeze({ c1e71: 6, pub: { 25: 1, 1712: 6 } });
function sdcafSetup(p, subject = true) {
  const caf = [
    ...pair(p + '-caf-menu', 'menu'),
    { id: p + '-caf-seek', action: 'seek', key: 'left', pattern: '^@A02C@AF Mode$', max: 40, idleMs: 0 },
    { id: p + '-caf-row', action: 'walk', pattern: '^@A02C@AF Mode$', idleMs: 300 },
    ...pair(p + '-caf-down', 'down'),
    k2(p + '-caf-ok-down', 'ok', 'down', 0, { budget: 'caf-confirm' }),
    k2(p + '-caf-ok-up', 'ok', 'up', 0, { budget: 'caf-confirm' }),
    { id: p + '-caf-home', action: 'home', max: 6, idleMs: 300 },
  ];
  if (!subject) return [...caf, { id: p + '-caf-check', action: 'check', idleMs: 0, v29Check: { kind: 'cells', want: { c021: [2, 1], pub: { 25: 1 } } } }];
  return [...caf,
    ...pair(p + '-sd-menu', 'menu'),
    { id: p + '-sd-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 },
    { id: p + '-sd-row', action: 'walk', pattern: '^Subject Detection$', idleMs: 300 },
    ...pair(p + '-sd-right', 'right'),
    k2(p + '-sd-ok-down', 'ok', 'down', 0, { budget: 'caf-confirm' }),
    k2(p + '-sd-ok-up', 'ok', 'up', 0, { budget: 'caf-confirm' }),
    { id: p + '-sd-home', action: 'home', max: 6, idleMs: 300 },
    { id: p + '-sdcaf', action: 'check', idleMs: 0, sdcafCheck: true },
  ];
}
function sdSession() {
  const p = 'vpd';
  const same = { kind: 'cells', want: { c1e71: V29_SDCAF.c1e71, pub: { ...V29_SDCAF.pub } } };
  const mv = (from) => ({ kind: 'move', dir: 'right', bank: 0, from, step: HOLD_STEP, zone: SINGLE, preset: true });
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  ops.push(...sdcafSetup(p));
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(SINGLE, 400), idleMs: 0 });
  const route = [
    ['a-afon-down', 'afon', 'down', 200, [same]],
    ['a-right-down', 'right', 'down', 120, [same, mv(400)]],
    ['a-afon-up', 'afon', 'up', 300, [same]],
    ['a-right-up', 'right', 'up', 300, [same]],
    ['b-right-down', 'right', 'down', 80, [same]],
    ['b-right-up', 'right', 'up', 450, [same]],
    ['b-afon-down', 'afon', 'down', 200, [same]],
    ['b-orphan-up', 'right', 'up', 300, [same]],
    ['b-afon-up', 'afon', 'up', 300, [same]],
    ['c-afon-down', 'afon', 'down', 200, [same]],
    ['c-right-down', 'right', 'down', 120, [same, { kind: 'skip', dir: 'right' }, mv(403)]],
    ['c-right-up', 'right', 'up', 450, [same]],
    ['c-afon-up', 'afon', 'up', 300, [same]],
    ['s1-down', 's1', 'down', 80, [same]],
    ['s1-up', 's1', 'up', 400, [same]],
  ];
  for (const [tag, key, dir, idle, checks] of route) ops.push(k2(p + '-' + tag, key, dir, idle, { v29Check: checks }));
  return v29Persist('v-p-sd', 'v29 R12: C-AF and Subject Detect Human through the stock menus (T39), then the T30 edge route with the active T33 skip and S1; the AF-mode and subject cells stay at their set values.', ops, { subjectFrom: p + '-sd-ok-down' });
}

// K2-style control (T15): the combined overlay, no hooks; the AF-ON button is handed over as in the candidate
function v29K2Persist(id, explanation, ops, extra = {}) {
  return {
    id, kind: 'persist', role: 'k2', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true,
    writerCalls: null, v29: true, persist: true, clock: T15_CLOCK, ...extra,
    explanation: explanation + ' EMULATOR-ONLY. Role: behaviour.', change: 'none', ops,
  };
}
function sdStockSession() {
  const p = 'vkd';
  const same = { kind: 'cells', want: { c1e71: V29_SDCAF.c1e71, pub: { ...V29_SDCAF.pub } } };
  const ops = [...bootFor(p, false), ...sdcafSetup(p)];
  for (const [tag, key, dir, idle] of [['a-afon-down', 'afon', 'down', 200], ['a-right-down', 'right', 'down', 120], ['a-afon-up', 'afon', 'up', 300], ['a-right-up', 'right', 'up', 300],
    ['s1-down', 's1', 'down', 80], ['s1-up', 's1', 'up', 400]]) ops.push(k2(p + '-' + tag, key, dir, idle, { v29Check: [same] }));
  return v29K2Persist('v-k-sd', 'v29 R12 control arm (K2: overlay, no hooks): C-AF and Subject Detect Human through the stock menus, then AF-ON, a held Right and S1.', ops, { subjectFrom: p + '-sd-ok-down' });
}

// R12 in acceptance: C-AF with Subject Detect Off (the Human arm is the OM-Emu CPU3 BOUNDARY, dev runs d11/d12)
const CAF = Object.freeze({ kind: 'cells', want: { c021: [2, 1], pub: { 25: 1 } } });
function cafRoute(p, candidate) {
  const mv = (from) => ({ kind: 'move', dir: 'right', bank: 0, from, step: HOLD_STEP, zone: SINGLE, preset: true });
  const steps = [
    ['a-afon-down', 'afon', 'down', 200, []], ['a-right-down', 'right', 'down', 120, candidate ? [mv(400)] : []],
    ['a-afon-up', 'afon', 'up', 300, []], ['a-right-up', 'right', 'up', 300, []],
    ['b-right-down', 'right', 'down', 80, []], ['b-right-up', 'right', 'up', 450, []],
    ['b-afon-down', 'afon', 'down', 200, []], ['b-orphan-up', 'right', 'up', 300, []], ['b-afon-up', 'afon', 'up', 300, []],
    ['c-afon-down', 'afon', 'down', 200, []], ['c-right-down', 'right', 'down', 120, candidate ? [{ kind: 'skip', dir: 'right' }, mv(403)] : []],
    ['c-right-up', 'right', 'up', 450, []], ['c-afon-up', 'afon', 'up', 300, []],
    ['s1-down', 's1', 'down', 80, candidate ? [{ kind: 's1Std', ref: { session: 'v-k-caf', op: 'vkc-s1-down' }, delta: 3 }] : []], ['s1-up', 's1', 'up', 400, candidate ? [{ kind: 's1Std', ref: { session: 'v-k-caf', op: 'vkc-s1-up' }, delta: 3 }] : []],
  ];
  return steps.map(([tag, key, dir, idle, extra]) => k2(p + '-' + tag, key, dir, idle, { v29Check: [CAF, ...extra,
    ...(candidate ? [{ kind: 'producer', ref: { session: 'v-k-caf', op: 'vkc-' + tag }, count: tag !== 'c-right-down', ...(tag === 'c-right-down' ? { calls: [0, 1] } : {}) }] : [])] }));
}
function cafSession() {
  const p = 'vpc';
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }, ...sdcafSetup(p, false)];
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(SINGLE, 400), idleMs: 0 }, ...cafRoute(p, true));
  return v29Persist('v-p-caf', 'v29 R12: C-AF through the stock menu, then the T30 edge route with the active T33 skip and S1; C-AF stays set.', ops, { afSetup: true });
}
function cafControlSession() {
  const p = 'vkc';
  const ops = [...bootFor(p, false), ...sdcafSetup(p, false), ...cafRoute(p, false)];
  return v29K2Persist('v-k-caf', 'v29 R12 control arm (K2: overlay, no hooks): C-AF through the stock menu, then the same keys.', ops, { afSetup: true });
}

const at = (col, row) => row * 39 + col;
// [zone, preset, step, cases: [startCol, startRow, dir, stop?]]
export const V29_EDGES = Object.freeze([
  ...[[1, 'single'], [2, 'small'], [3, 'cross'], [5, 'mid'], [10, 'large']].map(([zone, name]) => [zone, name, true, [3, 3], [
    [4, 13, 'left', false], [1, 13, 'left', true], [34, 13, 'right', false], [37, 13, 'right', true],
    [19, 4, 'up', false], [19, 1, 'up', true], [19, 22, 'down', false], [19, 25, 'down', true]]]),
  // ring rewrites (T34 correction 1): Small four, Large two rows
  [2, 'small-ring', true, [3, 3], [[3, 13, 'left', false], [35, 13, 'right', false], [19, 3, 'up', false], [19, 23, 'down', false]]],
  [10, 'large-ring', true, [3, 3], [[19, 3, 'up', false], [19, 23, 'down', false]]],
  // C1 (zone 6) at step 1,1: the full grid
  [6, 'c1', false, [1, 1], [[1, 13, 'left', false], [0, 13, 'left', true], [37, 13, 'right', false], [38, 13, 'right', true],
    [19, 1, 'up', false], [19, 0, 'up', true], [19, 25, 'down', false], [19, 26, 'down', true]]],
]);
function edgesSession() {
  const p = 'vqe';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  const c1Steps = [[1, 1], [2, 4], [4, 1], [5, 3]];
  for (const [zone, name, preset, step, cases] of V29_EDGES) {
    cases.forEach(([col, row, dir, stop], i) => {
      const q = p + '-' + name + '-' + i;
      const from = at(col, row);
      ops.push({ id: q + '-seed', action: 'mirror', bytes: v29Mirror(zone, from, c1Steps), idleMs: 0 });
      ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
      ops.push(k2(q + '-arrow-down', dir, 'down', 120, { v29Check: stop
        ? { kind: 'edge', dir, bank: 0, from, step, preset }
        : { kind: 'move', dir, bank: 0, from, step, zone, preset } }));
      ops.push(k2(q + '-arrow-up', dir, 'up', 300));
      ops.push(k2(q + '-afon-up', 'afon', 'up', 300));
    });
  }
  return v29Candidate('v-q-edges', 'v29 R2: quick-move edges for each preset (step 3,3), the observed ring rewrites, and C1 on the full grid (step 1,1).', ops);
}

// R13: the paired regression route; texts are captured on the menu pages (screenText)
function regOps(p, stockId, k2Id = null) {
  const ref = (tag) => (stockId ? { v29Check: { kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag } } } : {});
  const refK2 = (tag) => (k2Id ? { v29Check: { kind: 'pair', ref: { session: k2Id, op: 'vkk-' + tag } } } : {});
  const refTRows = (tag, added, values) => (stockId ? { v29Check: [{ kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag }, fields: ['screen'], texts: 'stockSubset', bindRows: true, added, values },
    ...(k2Id ? [{ kind: 'pair', ref: { session: k2Id, op: 'vkk-' + tag }, fields: ['target', 'halfTarget'] }] : [])] } : {});
  const refT = (tag, texts, extra) => (stockId ? { v29Check: [
    { kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag }, fields: ['screen'], texts, ...(extra ? { extra } : {}) },
    ...(k2Id ? [{ kind: 'pair', ref: { session: k2Id, op: 'vkk-' + tag }, fields: ['target', 'halfTarget'] }] : [])] } : {});
  const ops = [];
  for (const dir of ['right', 'down', 'left', 'up']) {
    ops.push(k2(p + '-free-' + dir + '-down', dir, 'down', 80, ref('free-' + dir + '-down')), k2(p + '-free-' + dir + '-up', dir, 'up', 450, ref('free-' + dir + '-up')));
  }
  ops.push(k2(p + '-close-down', 'ok', 'down', 80, ref('close-down')), k2(p + '-close-up', 'ok', 'up', 450, ref('close-up')));
  ops.push(k2(p + '-s1-down', 's1', 'down', 80, refK2('s1-down')), k2(p + '-s1-up', 's1', 'up', 400, refK2('s1-up')));
  ops.push(...pair(p + '-menu', 'menu'));
  for (const title of ['1.AF', '2.AF', '3.AF', '4.AF']) {
    const tag = 'page-' + title.replace('.', '');
    ops.push({ id: p + '-' + tag, action: 'seekTitle', key: 'left', title, max: 40, downIdle: 80, upIdle: 450, idleMs: 0, screenText: true, ...refT(tag, 'equal') });
  }
  ops.push({ id: p + '-page-2AF-again', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 });
  ops.push({ id: p + '-afbutton', action: 'walk', pattern: 'AF Button$', idleMs: 300, screenText: true, ...refTRows('afbutton', [0x3d6f, 0x3d70], ['Off']) });
  ops.push({ id: p + '-home', action: 'home', max: 6, idleMs: 300 });
  return ops;
}
function regStockSession() {
  const p = 'vkr';
  return { id: 'v-k-reg', kind: 'persist', role: 'k1', hooks: false, overlay: null, image: 'stock', help: false, rowLabel: false,
    writerCalls: null, v29: true, persist: true, clock: T15_CLOCK, explanation: 'v29 R13 genuine stock: free arrows, the direct screen, S1 and the AF menu pages. EMULATOR-ONLY. Role: behaviour.', change: 'none',
    ops: [...bootFor(p, false), ...regOps(p, null)] };
}
function regK2Session() {
  const p = 'vkk';
  return v29K2Persist('v-k2-reg', 'v29 R13 K2 control (overlay, no hooks): the same operations; the S1 reference.', [...bootFor(p, false), ...regOps(p, null)]);
}
function regCandSession() {
  const p = 'vqr';
  return v29Persist('v-q-reg', 'v29 R13 candidate, link Off and AF-ON never pressed: the same operations as v-k-reg, each op equal to stock except the added AF Button rows.', [...bootFor(p, true), ...regOps(p, 'v-k-reg', 'v-k2-reg')]);
}

// R4 bypass: 0x3b69 at 0 and at 1 under EXIF 6 (0x2c does not take a write, T41: OPEN)
function bypassOps(p, candidate) {
  const ops = [];
  for (const v of [0, 1]) {
    const q = p + '-b' + v;
    ops.push({ id: q + '-set', action: 'set', setterKey: 0x3b69, index: 0, value: v, idleMs: 0, v29Check: { kind: 'cells', want: { c3b69: v } } });
    if (candidate) ops.push({ id: q + '-seed', action: 'mirror', bytes: v29MirrorBanks(7, V29_POSE_BANKS, V29_STEPS), idleMs: 0 });
    ops.push({ id: q + '-pose', action: 'pose', poseName: 'exif6', idleMs: 600 });
    if (candidate) {
      ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
      ops.push(k2(q + '-right-down', 'right', 'down', 120, { v29Check: { kind: 'bankMatch', refBefore: { session: 'v-k-bypass', op: 'vkb-b' + v + '-pose' }, refAfter: { session: 'v-k-bypass', op: 'vkb-b' + v + '-right-down' } } }));
      ops.push(k2(q + '-right-up', 'right', 'up', 300), k2(q + '-afon-up', 'afon', 'up', 300));
    } else {
      ops.push(k2(q + '-right-down', 'right', 'down', 120), k2(q + '-right-up', 'right', 'up', 450));
      ops.push(k2(q + '-close-down', 'ok', 'down', 80), k2(q + '-close-up', 'ok', 'up', 450));
    }
    ops.push({ id: q + '-back', action: 'pose', poseName: 'landscape', idleMs: 600 });
  }
  return ops;
}
function bypassControlSession() {
  const p = 'vkb';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape'), ...bypassOps(p, false)];
  return { id: 'v-k-bypass', kind: 'v29', role: 'k2', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true, writerCalls: null, v29: true,
    explanation: 'v29 R4 control (K2: overlay, no hooks): 0x3b69 at 0 and 1, EXIF 6, a free Right; the changed 0x5962 index is the reference bank. EMULATOR-ONLY. Role: behaviour.', change: 'none', ops };
}
function bypassSession() {
  const p = 'vqb';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push(...bypassOps(p, true));
  return v29Candidate('v-q-bypass', 'v29 R4: with 0x3b69 at 0 and at 1 under EXIF 6, the held move uses the bank the control moves.', ops);
}

// R7 (T43 W2): a linked move against a matched K2 arm, compared at the next native commit
function r7Control() {
  const p = 'vk7';
  const ops = [...bootFor(p, false)];
  ops.push(k2(p + '-free1-down', 'right', 'down', 120, { v29Check: [{ kind: 'cells', want: { work1338: 529 } }, { kind: 'writeOrder', want: [[0x8b54, 1338], [0x5962, 0], [0x88b2, 0]] }] }), k2(p + '-free1-up', 'right', 'up', 450));
  ops.push(k2(p + '-close1-down', 'ok', 'down', 80), k2(p + '-close1-up', 'ok', 'up', 450));
  ops.push(k2(p + '-free2-down', 'right', 'down', 120, { v29Check: { kind: 'cells', want: { work1338: 532 } } }), k2(p + '-free2-up', 'right', 'up', 450));
  ops.push(k2(p + '-close2-down', 'ok', 'down', 80), k2(p + '-close2-up', 'ok', 'up', 450));
  ops.push(k2(p + '-s1-down', 's1', 'down', 80), k2(p + '-s1-up', 's1', 'up', 400));
  return v29K2Persist('v-k-r7', 'v29 R7 control (K2: overlay, no hooks): two free Rights from the bring-up standard point (Small, 526), then S1.', ops);
}
function r7Session() {
  const p = 'vq7';
  const ref = (op) => ({ session: 'v-k-r7', op: 'vk7-' + op });
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }, ...rowSet(p + '-on', true)];
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(7, 400, V29_STEPS), idleMs: 0 });
  ops.push({ id: p + '-start', action: 'check', idleMs: 0, v29Check: { kind: 'cells', want: { work1338: 526, live5871: [3, 3] } } });
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200));
  // the linked held Right moves the shared standard point; the working copy is not written (the recorded R7 difference)
  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: [{ kind: 'moveLinked', dir: 'right', bank: 0, from: 526, step: [3, 3], zone: 2, preset: true }, { kind: 'cells', want: { work1338: 526 } }, { kind: 'liveMatch', ref: ref('free1-down'), keys: ['k88b2', 'k5962'] }, { kind: 'writeOrder', want: [[0x88b2, 0], [0x5962, 0]] }] }));
  ops.push(k2(p + '-right-up', 'right', 'up', 300), k2(p + '-afon-up', 'afon', 'up', 300));
  // the next native commit: a free Right continues from the moved point; the working copy and the S1 publication equal the control's
  ops.push(k2(p + '-free2-down', 'right', 'down', 120, { v29Check: [{ kind: 'cells', want: { work1338: 532 } }, { kind: 'free', from: 529, to: 532, screen: 'direct' }] }), k2(p + '-free2-up', 'right', 'up', 450));
  ops.push(k2(p + '-close2-down', 'ok', 'down', 80), k2(p + '-close2-up', 'ok', 'up', 450, { v29Check: { kind: 'pair', ref: ref('close2-up'), fields: ['screen'] } }));
  ops.push(k2(p + '-s1-down', 's1', 'down', 80, { v29Check: { kind: 'pair', ref: ref('s1-down') } }), k2(p + '-s1-up', 's1', 'up', 400, { v29Check: { kind: 'pair', ref: ref('s1-up') } }));
  return v29Persist('v-q-r7', 'v29 R7: a linked held Right moves the shared standard point; the next free Right and S1 equal the K2 control after two free Rights.', ops);
}

// R2 matched control (T43 W2b): the same start (526, Small) and the same key sequence on both arms
export const V29_EDGE_WALK = Object.freeze([['right', 7], ['left', 13], ['up', 5], ['down', 9]]);
function edgeWalk(p) { const out = []; let n = 0; for (const [dir, count] of V29_EDGE_WALK) for (let i = 0; i < count; i++) out.push([dir, p + '-' + dir + (n++)]); return out; }
function edgeControl() {
  const p = 'vke';
  const ops = [...bootFor(p, false), { id: p + '-start', action: 'check', idleMs: 0, v29Check: [{ kind: 'live', key: 'k99a1', index: 0, value: 2 }, { kind: 'live', key: 'k88b2', index: 0, value: 526 }] }];
  for (const [dir, id] of edgeWalk(p)) ops.push(k2(id + '-down', dir, 'down', 120), k2(id + '-up', dir, 'up', 450));
  ops.push(k2(p + '-close-down', 'ok', 'down', 80), k2(p + '-close-up', 'ok', 'up', 450));
  return v29K2Persist('v-k-edges', 'v29 R2 control (K2): free arrows from the bring-up standard point (Small, 526) to each edge and one press past it.', ops);
}
function edgeMatched() {
  const p = 'vqm';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(2, 526), idleMs: 0 });
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: [{ kind: 'mirrorByte', offset: 0, value: 2 }, { kind: 'edgeMatch', ref: { session: 'v-k-edges', op: 'vke-start' } }] }));
  const ctl = edgeWalk('vke');
  edgeWalk(p).forEach(([dir, id], i) => ops.push(k2(id + '-down', dir, 'down', 120, { v29Check: { kind: 'edgeMatch', ref: { session: 'v-k-edges', op: ctl[i][1] + '-down' } } }), k2(id + '-up', dir, 'up', 300)));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
  return v29Candidate('v-q-edgem', 'v29 R2: held arrows on AF-ON Small from 526, the same key sequence as the K2 control; every stop equals the control.', ops);
}

// W2d: the EVF route on genuine stock (the same ops as the candidates' EVF segment), and uiMatch on the candidates
function evfStock() {
  const src = rowSession('v-p-row', 'vpr', {}).ops.filter((o) => o.id.startsWith('vpr-evf-'));
  const ops = [...bootFor('vkv', false), ...src.map((o) => ({ ...o, id: o.id.replace(/^vpr-/, 'vkv-') }))];
  return { id: 'v-k-evf', kind: 'persist', role: 'k1', hooks: false, overlay: null, image: 'stock', help: false, rowLabel: false, writerCalls: null, v29: true, persist: true, clock: T15_CLOCK,
    explanation: 'v29 R8 genuine stock: the EVF Auto Switch route and toggles. EMULATOR-ONLY. Role: behaviour.', change: 'none', ops };
}
function withEvfMatch(sess, p) {
  const MATCH = ['-evf-row', '-evf-right-up', '-evf-ok-up', '-evf-reopen-up', '-evf-left-up', '-evf-ok2-up'];
  return { ...sess, ops: sess.ops.map((o) => {
    const tail = MATCH.find((m) => o.id === p + m);
    if (!tail) return o;
    const prev = o.v29Check ? (Array.isArray(o.v29Check) ? o.v29Check : [o.v29Check]) : [];
    return { ...o, v29Check: [...prev, { kind: 'uiMatch', ref: { session: 'v-k-evf', op: 'vkv' + tail }, ...(tail === '-evf-ok-up' || tail === '-evf-ok2-up' ? { closed: true } : {}) }] };
  }) };
}
function withK2Page(sess) {
  // the sealed T15 run-11 title band of the AF Button page (V29_SEALED_PAGE_TITLE: p-k2-save pk2-sv-nav2-up ident.title)
  return { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqr-afbutton' ? o : { ...o, v29Check: [...o.v29Check, { kind: 'pair', ref: { session: 'v-k2-reg', op: 'vkk-afbutton' }, fields: ['screen'], texts: 'stockSubset', bindRows: true, values: ['Off'], added: [0x3d70] }, { kind: 'titleBand', want: V29_SEALED_PAGE_TITLE }, { kind: 'rowLabel', label: 0x12f0, text: 'AF-ON Position Link' }] })) };
}
// W7b: the K2 arm of the holds keys, and the orphan release pair
function holdsControl() {
  const src = holdsSession().ops.filter((o) => o.action === 'key');
  const ops = [...setupOps('vkh'), ...bootOps('vkh', 'vkh-pose-landscape'), ...src.map((o) => ({ id: o.id.replace(/^vqh-/, 'vkh-'), action: 'key', key: o.key, dir: o.dir, idleMs: o.idleMs }))];
  return { id: 'v-k-holds', kind: 'v29', role: 'k2', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true, writerCalls: null, v29: true,
    explanation: 'v29 R5 control (K2: overlay, no hooks): the same keys as v-q-holds. EMULATOR-ONLY. Role: behaviour.', change: 'none', ops };
}
function withHoldsMatch(sess) {
  const fd = { kind: 'freeDelta', refBefore: { session: 'v-k-holds', op: 'vkh-c-afon-up' }, refAfter: { session: 'v-k-holds', op: 'vkh-c-free-down' }, screen: 'direct' };
  sess = { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqh-c-free-down' ? o : { ...o, v29Check: [...(Array.isArray(o.v29Check) ? o.v29Check : [o.v29Check]), fd] })) };
  return { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqh-b-right-down' ? o : { ...o, v29Check: [...(Array.isArray(o.v29Check) ? o.v29Check : [o.v29Check]), { kind: 'liveMatch', ref: { session: 'v-k-holds', op: 'vkh-b-right-down' }, keys: ['k88b2', 'k5962'] }, { kind: 'pair', ref: { session: 'v-k-holds', op: 'vkh-b-right-down' }, fields: ['screen'] }] })) };
}
function orphanOps(p, candidate) {
  const m = (op) => (candidate ? [{ kind: 'liveMatch', ref: { session: 'v-k-orphan', op: 'vko-' + op }, keys: ['k88b2', 'k5962'] }, { kind: 'pair', ref: { session: 'v-k-orphan', op: 'vko-' + op }, fields: ['screen'] }] : []);
  return [
    k2(p + '-orphan-up', 'right', 'up', 300, candidate ? { v29Check: [{ kind: 'noMove', trigger: 'orphan' }, ...m('orphan-up')] } : {}),
    k2(p + '-free-down', 'right', 'down', 120, candidate ? { v29Check: [{ kind: 'free', from: 526, to: 529, screen: 'direct' }, ...m('free-down')] } : {}),
    k2(p + '-free-up', 'right', 'up', 450), k2(p + '-close-down', 'ok', 'down', 80), k2(p + '-close-up', 'ok', 'up', 450),
  ];
}
function orphanControl() {
  return { id: 'v-k-orphan', kind: 'v29', role: 'k2', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true, writerCalls: null, v29: true,
    explanation: 'v29 R5 control (K2): a Right release with no press, then a free Right. EMULATOR-ONLY. Role: behaviour.', change: 'none',
    ops: [...setupOps('vko'), ...bootOps('vko', 'vko-pose-landscape'), ...orphanOps('vko', false)] };
}
function orphanSession() {
  const p = 'vqo';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(SINGLE, 400), idleMs: 0 }, ...orphanOps(p, true));
  return v29Candidate('v-q-orphan', 'v29 R5: a Right release with no press, then an immediate free Right, matched with the K2 control.', ops);
}

// W7c: matched edge arms per zone (name, zone id, dial turns from Small, custom?)
export const V29_EDGE_ARMS = Object.freeze([['cross', 3, 1, false], ['mid', 5, 2, false], ['large', 10, 3, false], ['single', 1, 5, false], ['c1', 6, 4, true]]);
const C1_UNIT_STEPS = [[1, 1], [1, 1], [1, 1], [1, 1]];
function armWalk(custom) { return custom ? [['right', 19], ['left', 39], ['up', 14], ['down', 27]] : [['right', 7], ['left', 13], ['up', 5], ['down', 9]]; }
function armIds(p, custom) { const out = []; let n = 0; for (const [dir, count] of armWalk(custom)) for (let i = 0; i < count; i++) out.push([dir, p + '-' + dir + (n++)]); return out; }
const enableCustom = (p) => [5, 6, 7, 8].map((i) => ({ id: p + '-c' + i, action: 'set', setterKey: 0x5a11, index: i, value: 1, idleMs: 0 }));
function edgeArmControl([name, zone, dials, custom]) {
  const p = 'vka' + name;
  const ops = [...bootFor(p, false), ...(custom ? enableCustom(p) : [])];
  ops.push(k2(p + '-open-down', 'right', 'down', 120), k2(p + '-open-up', 'right', 'up', 450));
  for (let i = 0; i < dials; i++) ops.push({ id: p + '-dial' + i, action: 'dial', idleMs: 400 });
  ops.push({ id: p + '-start', action: 'check', idleMs: 0, v29Check: [{ kind: 'cells', want: { live5871: custom ? [1, 1] : [3, 3] } }, { kind: 'live', key: 'k99a1', index: 0, value: zone }, { kind: 'live', key: 'k88b2', index: 0, value: 529 }] });
  for (const [dir, id] of armIds(p, custom)) ops.push(k2(id + '-down', dir, 'down', 120), k2(id + '-up', dir, 'up', 450));
  ops.push(k2(p + '-close-down', 'ok', 'down', 80), k2(p + '-close-up', 'ok', 'up', 450));
  return v29K2Persist('v-k-edge-' + name, 'v29 R2 control (K2): the ' + name + ' zone by the main dial on the direct screen, then free arrows to each edge and one press past it.', ops);
}
function edgeArmCandidate([name, zone, dials, custom]) {
  const p = 'vqa' + name;
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0 }, ...(custom ? enableCustom(p) : [])];
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(zone, 529, custom ? C1_UNIT_STEPS : null), idleMs: 0 });
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: [{ kind: 'mirrorByte', offset: 0, value: zone }, { kind: 'edgeMatch', ref: { session: 'v-k-edge-' + name, op: 'vka' + name + '-start' } }] }));
  const ctl = armIds('vka' + name, custom);
  armIds(p, custom).forEach(([dir, id], i) => ops.push(k2(id + '-down', dir, 'down', 120, { v29Check: { kind: 'edgeMatch', ref: { session: 'v-k-edge-' + name, op: ctl[i][1] + '-down' } } }), k2(id + '-up', dir, 'up', 300)));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  return v29Persist('v-q-edge-' + name, 'v29 R2: held arrows on AF-ON ' + name + ' from the control start, the same key sequence; every stop equals the control.', ops);
}

const SESSIONS = {
  k1e: t8dSession('k1e'),
  k2: t8dSession('k2'),
  candidate: t8dSession('candidate'),
  zk1e: zoneK1eSession(),
  zcand: zoneCandSession(),
  'disp-seed-a': displaySession(JOBS[0]),
  'disp-seed-b': displaySession(JOBS[1]),
  'disp-k2': displaySession(JOBS[2]),
  'disp-k1': displaySession(JOBS[3]),
  ...PERSIST,
  'v-k-holds': holdsControl(),
  'v-q-holds': withHoldsMatch(holdsSession()),
  'v-k-orphan': orphanControl(),
  'v-q-orphan': orphanSession(),
  'v-q-edges': edgesSession(),
  'v-k-edges': edgeControl(),
  ...Object.fromEntries(V29_EDGE_ARMS.flatMap((a) => [['v-k-edge-' + a[0], edgeArmControl(a)], ['v-q-edge-' + a[0], edgeArmCandidate(a)]])),
  'v-q-edgem': edgeMatched(),
  'v-q-steps': stepsSession(),
  'v-q-pose': poseSession(),
  'v-k-bypass': bypassControlSession(),
  'v-q-bypass': bypassSession(),
  'v-p-link': linkSession(),
  'v-k-r7': r7Control(),
  'v-q-r7': r7Session(),
  'v-p-save': persistSaveSession(),
  'v-p-open': persistOpenSession(),
  'v-p-v3': v3Session(),
  'v-p-v3-open': v3OpenSession(),
  'v-p-new': newSession(),
  'v-p-new-open': newOpenSession(),
  'v-k-evf': evfStock(),
  'v-p-row': withEvfMatch(rowSession('v-p-row', 'vpr', {}), 'vpr'),
  'v-p-row-map': withEvfMatch(rowSession('v-p-row-map', 'vpm', { linkMap: 1 }), 'vpm'),
  'v-k-caf': cafControlSession(),
  'v-k-reg': regStockSession(),
  'v-k2-reg': regK2Session(),
  'v-q-reg': withK2Page(regCandSession()),
  'v-p-caf': cafSession(),
};

// v16: the v29 sessions, controls first (tasks/T30-v29-harness/v29/SESSIONS.md §4)
// W2d: the accepted BOUNDARY and OPEN cases (T40, T41, T43 decisions; PLAN R4, R5, R7, R12), listed in every completion
export const V29_BOUNDARIES = Object.freeze([
  'BOUNDARY R5: the hold-ended, earlier-hold and record-reloaded drops are not produced by key delivery (every key edge settles); tested in test_v30 through the production settle wrapper',
  'BOUNDARY R12: Subject Detect Human stops both arms at the first AF-ON release (OM-Emu S-CPU3, dev d11/d12); R12 runs with C-AF and Subject Detect Off',
  'BOUNDARY R5: an orphan release (an arrow up with the arrow not pressed) is not producible: OM-Emu posts nothing for an edge already in that state (play.mjs PlaySession.key); the check records that nothing reached the sendEvent wrapper',
  'OPEN R4: 0x2c takes no setter write; its cases and the change-bank selection are not measured',
  'OPEN R7: a direct-editor entry that reads the working copy before any free arrow is left for the owner hardware stage',
]);
export const V29_ORDER = [...V29_EDGE_ARMS.map((a) => 'v-k-edge-' + a[0]), 'v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass', 'v-k-r7', 'v-k-edges', 'v-k-evf', 'v-k-holds', 'v-k-orphan', 'v-q-holds', 'v-q-edges', 'v-q-edgem', 'v-q-steps', 'v-q-pose', 'v-q-bypass', 'v-p-link', 'v-q-r7', 'v-p-save', 'v-p-open', 'v-p-v3', 'v-p-v3-open', 'v-p-new', 'v-p-new-open', 'v-p-row', 'v-p-row-map', 'v-p-caf', 'v-q-reg', 'v-q-orphan', ...V29_EDGE_ARMS.map((a) => 'v-q-edge-' + a[0])];
const PLAN_SESSIONS = {
  identity: ['k1e', 'k2', 'candidate', 'zk1e', 'zcand', 'disp-seed-a', 'disp-seed-b', 'disp-k2', 'disp-k1', ...PERSIST_ORDER, ...V29_ORDER],
  proof: ['k1e', 'k2', 'candidate', 'zk1e', 'zcand'],
  'display-a': ['disp-seed-a'],
  'display-b': ['disp-seed-b'],
  'display-k2': ['disp-k2'],
  'display-k1': ['disp-k1'],
  persist: ['k1e', 'k2', 'zk1e', ...PERSIST_ORDER],
  'v29-holds': ['v-k-holds', 'v-q-holds', 'v-k-orphan', 'v-q-orphan'],
  'v29-edges': ['v-q-edges', 'v-k-edges', 'v-q-edgem', ...V29_EDGE_ARMS.flatMap((a) => ['v-k-edge-' + a[0], 'v-q-edge-' + a[0]])],
  'v29-steps': ['v-q-steps'],
  'v29-pose': ['v-q-pose', 'v-k-bypass', 'v-q-bypass'],
  'v29-link': ['v-p-link', 'v-k-r7', 'v-q-r7'],
  'v29-row': ['v-k-evf', 'v-p-row', 'v-p-row-map'],
  'v29-caf': ['v-k-caf', 'v-p-caf'],
  'v29-reg': ['v-k-reg', 'v-k2-reg', 'v-q-reg'],
  'v29-persist': ['p-k2-save', 'v-p-save', 'v-p-open', 'v-p-v3', 'v-p-v3-open', 'v-p-new', 'v-p-new-open'],
};

function deepFreeze(x) {
  if (x && typeof x === 'object') {
    for (const v of Object.values(x)) deepFreeze(v);
    Object.freeze(x);
  }
  return x;
}

export const PLAN = deepFreeze({
  version: 1,
  sessions: SESSIONS,
  plans: PLAN_SESSIONS,
  pressReference: 'k1e-s1-down-halfTarget',
});

// ---- validation ----
const SESSION_KEYS = {
  id: 'string', kind: 'string', role: 'string', hooks: 'boolean', overlay: 'string|null', image: 'string', help: 'boolean',
  rowLabel: 'boolean', writerCalls: 'number|null', explanation: 'string', change: 'string', ops: 'array', job: 'string',
  recorder: 'boolean', persist: 'boolean', clock: 'number', nvramFrom: 'string', after: 'array',
  v29: 'boolean', linkRow: 'boolean', linkText: 'object', linkMap: 'number', subjectFrom: 'string', afSetup: 'boolean',
};
const OP_KEYS = {
  id: 'string', action: 'string', key: 'string', dir: 'string', setup: 'string', poseName: 'string', setterKey: 'number',
  index: 'number', value: 'number', valueFrom: 'object', bytes: 'array', idleMs: 'number', settle: 'string', table: 'object',
  afContext: 'boolean', watch: 'boolean', refreshBefore: 'boolean', refreshAfter: 'boolean', shotAfter: 'string',
  linkCheck: 'boolean', display: 'object', zoneRef: 'object', requireFrame: 'boolean', relation: 'string',
  pattern: 'string', max: 'number', title: 'string', downIdle: 'number', upIdle: 'number', optional: 'boolean', input: 'string', which: 'string', screenText: 'boolean', persistCheck: 'object',
  fixture: 'string', cells: 'array', budget: 'string', sdcafCheck: 'boolean', v29Check: 'object|array',
};
const NESTED = {
  valueFrom: { op: 'string', cell: 'string', index: 'number', session: 'string' },
  table: { step: 'string', role: 'string', phase: 'string', ns: 'string' },
  persistCheck: { kind: 'string', decoded: 'boolean', session: 'string', op: 'string', freshOp: 'string', witnessOp: 'string', field: 'string', literal: 'string', contains: 'string', key: 'number', index: 'number', value: 'number', profile: 'string', differs: 'array', link: 'boolean', version: 'number' },
  display: { job: 'string', edge: 'number' },
  zoneRef: { zone: 'string', which: 'string' },
};
const ACTIONS = new Set(['setup', 'key', 'dial', 'pose', 'set', 'mode', 'mirror', 'enter', 'check', 'prepare', 'install', 'load', 'walk', 'home', 'seek', 'switch', 'subdial', 'flip', 'seekTitle', 'plantRecord', 'settle']);
const AFTER_KEYS = { kind: 'string', with: 'string', op: 'string', control: 'string' };
const PERSIST_ACTIONS = new Set(['load', 'walk', 'home', 'seek', 'switch', 'subdial', 'flip', 'seekTitle', 'plantRecord']);
// v16: the planted record is exactly the 13 unnamed cells, each a 16-bit word
// v16: a v29Check names a known kind; only in v29 sessions; a ref names an earlier identity session or an earlier op here
export function v29CheckProblems(op, s, plan) {
  const list = Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check];
  if (!list.length) return ['empty list'];
  const p = [];
  for (const c of list) {
  if (!c || typeof c !== 'object' || Object.getPrototypeOf(c) !== Object.prototype) { p.push('not a plain object'); continue; }
  if (!s.v29) p.push('outside a v29 session');
  if (!V29_KINDS.includes(c.kind)) p.push('kind ' + c.kind);
  else p.push(...v29Schema(c));
  for (const ref of v29Refs(c)) {
    if (!ref || typeof ref.session !== 'string' || typeof ref.op !== 'string') { p.push('malformed ref'); continue; }
    const ids = plan && plan.plans ? plan.plans.identity : null;
    const here = s.ops.findIndex((o) => o.id === op.id);
    const sameEarlier = ref.session === s.id && s.ops.slice(0, here).some((o) => o.id === ref.op);
    const otherEarlier = ids && ids.indexOf(ref.session) >= 0 && ids.indexOf(ref.session) < ids.indexOf(s.id) && plan.sessions[ref.session] && plan.sessions[ref.session].ops.some((o) => o.id === ref.op);
    if (!sameEarlier && !otherEarlier) p.push('ref ' + JSON.stringify(ref) + ' is not an earlier recorded op');
  }
  }
  return p;
}
export function plantProblems(op) {
  const p = [];
  if (typeof op.fixture !== 'string' || !op.fixture.length) p.push('fixture name');
  if (!Array.isArray(op.cells) || op.cells.length !== 13 || !op.cells.every((v) => Number.isInteger(v) && v >= 0 && v <= 0xffff)) p.push('cells must be 13 words');
  return p;
}
const SETUP_NAMES = new Set(SETUP.map((s) => s.setup));

function typeOk(v, want) {
  return want.split('|').some((t) => (t === 'null' ? v === null : t === 'array' ? Array.isArray(v) : t === 'object' ? (v !== null && typeof v === 'object' && !Array.isArray(v)) : typeof v === t));
}

function plainKeys(obj, allowed, where, problems) {
  if (obj === null || typeof obj !== 'object') { problems.push(where + ' is not an object'); return; }
  if (Object.getPrototypeOf(obj) !== Object.prototype) problems.push(where + ' is not a plain object');
  if (Object.getOwnPropertySymbols(obj).length) problems.push(where + ' has symbol keys');
  for (const [k, d] of Object.entries(Object.getOwnPropertyDescriptors(obj))) {
    if (d.get || d.set) { problems.push(where + '.' + k + ' is an accessor'); continue; }
    if (typeof d.value === 'function') { problems.push(where + '.' + k + ' is a function'); continue; }
    if (!(k in allowed)) { problems.push(where + ' unknown key ' + k); continue; }
    if (!typeOk(d.value, allowed[k])) problems.push(where + '.' + k + ' type');
  }
}

export function validatePlans(plan = PLAN) {
  const problems = [];
  // v16 (T44 W6): every plan contains, earlier than each session, the sessions it reads from
  for (const [name, list] of Object.entries((plan && plan.plans) || {})) {
    (list || []).forEach((sid, i) => {
      const sess = plan.sessions && plan.sessions[sid];
      if (!sess) return;
      for (const dep of planDependencies(sess)) if (list.indexOf(dep) < 0 || list.indexOf(dep) >= i) problems.push('plan ' + name + ': ' + sid + ' reads ' + dep + ', which is not earlier in the plan');
    });
  }
  const top = { version: 'number', sessions: 'object', plans: 'object', pressReference: 'string' };
  plainKeys(plan, top, 'plan', problems);
  const seen = new Set();
  for (const [sid, s] of Object.entries(plan.sessions || {})) {
    plainKeys(s, SESSION_KEYS, 'session ' + sid, problems);
    if (s.id !== sid) problems.push('session id ' + sid);
    for (const op of s.ops || []) {
      plainKeys(op, OP_KEYS, 'op ' + (op && op.id), problems);
      if (!op || typeof op !== 'object') continue;
      if (seen.has(op.id)) problems.push('duplicate op ' + op.id);
      seen.add(op.id);
      if (!ACTIONS.has(op.action)) problems.push('op ' + op.id + ' action ' + op.action);
      if (op.action === 'setup' && !SETUP_NAMES.has(op.setup)) problems.push('op ' + op.id + ' setup ' + op.setup);
      if (op.action === 'key' && (!op.key || (op.dir !== 'down' && op.dir !== 'up'))) problems.push('op ' + op.id + ' key');
      // v13 (tasks/T15-afon-persistence-stage/decision-code-v23.md): one rule for the plan and the gate (seekTitleProblems).
      if (op.action === 'seekTitle') for (const x of seekTitleProblems(op)) problems.push('op ' + op.id + ' seekTitle ' + x);
      if (op.action === 'plantRecord') for (const x of plantProblems(op)) problems.push('op ' + op.id + ' plantRecord ' + x);
      if (s.subjectFrom !== undefined && (!s.v29 || !s.ops.some((o) => o.id === s.subjectFrom)) && op === s.ops[0]) problems.push('session ' + s.id + ' subjectFrom must name one of its ops (v29 only)');
      if (op.action !== 'plantRecord' && (op.cells !== undefined || op.fixture !== undefined)) problems.push('op ' + op.id + ' cells/fixture outside plantRecord');
      if (op.budget !== undefined && (op.budget !== 'caf-confirm' || op.action !== 'key' || op.key !== 'ok' || !(s.subjectFrom || s.afSetup) || op.idleMs !== 0)) problems.push('op ' + op.id + ' budget only caf-confirm on an ok key in a subjectFrom or afSetup session, with idleMs 0 (the delivery idles inside the override)');
      if (op.sdcafCheck !== undefined && (!s.v29 || !s.subjectFrom)) problems.push('op ' + op.id + ' sdcafCheck outside a v29 subjectFrom session');
      if (op.v29Check !== undefined) for (const x of v29CheckProblems(op, s, plan)) problems.push('op ' + op.id + ' v29Check ' + x);
      if (op.action === 'set' && (typeof op.setterKey !== 'number' || (op.value === undefined && !op.valueFrom))) problems.push('op ' + op.id + ' set');
      if (typeof op.idleMs !== 'number') problems.push('op ' + op.id + ' idleMs');
      for (const [k, allowed] of Object.entries(NESTED)) if (op[k] !== undefined) plainKeys(op[k], allowed, 'op ' + op.id + '.' + k, problems);
      if (op.bytes) for (const b of op.bytes) if (!Number.isInteger(b) || b < 0 || b > 255) problems.push('op ' + op.id + ' byte');
      if (PERSIST_ACTIONS.has(op.action) && !s.persist) problems.push('op ' + op.id + ' persistence action outside a persistence session');
      if (op.persistCheck !== undefined && !s.persist) problems.push('op ' + op.id + ' persistCheck outside a persistence session');
      // v15 (tasks/T15-afon-persistence-stage/decision-run8.md): a session value source is an earlier persistence session, in every plan that runs this one.
      if (op.valueFrom && op.valueFrom.session !== undefined) {
        const src = (plan.sessions || {})[op.valueFrom.session];
        if (!s.persist || !src || !src.persist) problems.push('op ' + op.id + ' valueFrom session ' + op.valueFrom.session);
        else if (!(src.ops || []).some((o) => o.id === op.valueFrom.op)) problems.push('op ' + op.id + ' valueFrom op ' + op.valueFrom.op);
        for (const list of Object.values(plan.plans || {})) {
          if (Array.isArray(list) && list.includes(sid) && !list.slice(0, list.indexOf(sid)).includes(op.valueFrom.session)) problems.push('op ' + op.id + ' valueFrom session ' + op.valueFrom.session + ' is not earlier');
        }
      }
    }
    if (s.persist && (typeof s.clock !== 'number')) problems.push('session ' + sid + ' persistence session without a clock');
    if (!s.persist && (s.nvramFrom !== undefined || s.clock !== undefined || s.after !== undefined)) problems.push('session ' + sid + ' persistence fields outside a persistence session');
    for (const a of s.after || []) plainKeys(a, AFTER_KEYS, 'session ' + sid + ' after', problems);
  }
  for (const [name, list] of Object.entries(plan.plans || {})) {
    if (!Array.isArray(list)) { problems.push('plan ' + name); continue; }
    for (const sid of list) if (!plan.sessions[sid]) problems.push('plan ' + name + ' session ' + sid);
    // T15: a seed must come from an earlier session of the same plan.
    list.forEach((sid, i) => {
      const from = plan.sessions[sid] && plan.sessions[sid].nvramFrom;
      if (from !== undefined && !list.slice(0, i).includes(from)) problems.push('plan ' + name + ' session ' + sid + ' nvramFrom ' + from + ' is not an earlier session');
    });
  }
  problems.push(...checkTable(table).map((p) => 'table: ' + p));
  return problems;
}

export function sessionsOf(planName, plan = PLAN) {
  const list = plan.plans[planName];
  if (!list) throw new Error('unknown plan ' + planName);
  return list.map((sid) => plan.sessions[sid]);
}

// The exact operation ids a plan executes, in order (the completion check compares with this list).
// v16 (T43 W1): v29 sessions are real-only. Every mode-dependent list comes from these three functions.
export function sessionsFor(planName, mode, plan = PLAN) { return sessionsOf(planName, plan).filter((s) => mode === 'real' || !s.v29); }
export function expectedOpsFor(planName, mode, plan = PLAN) { return sessionsFor(planName, mode, plan).flatMap((s) => s.ops.map((op) => s.id + ':' + op.id)); }
export function realOnlyPlan(planName, plan = PLAN) {
  const all = sessionsOf(planName, plan);
  const v29 = all.filter((s) => s.v29);
  if (!v29.length) return false;
  const deps = new Set(v29.flatMap((s) => planDependencies(s)));
  return all.every((s) => s.v29 || deps.has(s.id));
}
export function expectedOps(planName, plan = PLAN) {
  return sessionsOf(planName, plan).flatMap((s) => s.ops.map((op) => s.id + ':' + op.id));
}

export const COMMIT_KEYS = Object.freeze(['ok', 'menu', 'afon', 's1']);

// v13 (tasks/T15-afon-persistence-stage/decision-code-v23.md): a seekTitle may only press Left (never a commit key), with a nonempty title, an integer
// bound 0..40 and finite nonnegative waits. Used by validatePlans and by the gate before any delivery.
export const SEEK_TITLE_KEYS = Object.freeze(['left']);
export const SEEK_TITLE_MAX = 40;
export function seekTitleProblems(op) {
  const p = [];
  if (!op || op.action !== 'seekTitle') return ['not a seekTitle'];
  if (!SEEK_TITLE_KEYS.includes(op.key)) p.push('key ' + op.key);
  if (typeof op.title !== 'string' || op.title.length === 0) p.push('title');
  if (!Number.isInteger(op.max) || op.max < 0 || op.max > SEEK_TITLE_MAX) p.push('max ' + op.max);
  for (const k of ['downIdle', 'upIdle']) if (typeof op[k] !== 'number' || !Number.isFinite(op[k]) || op[k] < 0) p.push(k + ' ' + op[k]);
  return p;
}

// Commit operations of a plan: every key edge whose key is a commit key. Classification is by key only, so an
// operation cannot opt out (the gate applies the same rule; review correction 6, unmarked classification).
// v16 (T44 W6): the commit coverage for a mode
export function commitOpsFor(planName, mode, plan = PLAN) {
  return sessionsFor(planName, mode, plan).flatMap((s) => s.ops.filter((op) => op.action === 'key' && COMMIT_KEYS.includes(op.key)).map((op) => s.id + ':' + op.id));
}
// v16 (T44 W6): the sessions a session reads recorded data from
export function planDependencies(s) {
  const out = new Set();
  if (s.nvramFrom) out.add(s.nvramFrom);
  for (const a of s.after || []) if (a && a.with) out.add(a.with);
  for (const op of s.ops) {
    if (op.valueFrom && op.valueFrom.session) out.add(op.valueFrom.session);
    if (op.persistCheck && op.persistCheck.session) out.add(op.persistCheck.session);
    for (const c of op.v29Check ? (Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check]) : []) for (const r of v29Refs(c)) if (r && r.session) out.add(r.session);
  }
  out.delete(s.id);
  return [...out];
}
export function commitOps(planName, plan = PLAN) {
  return sessionsOf(planName, plan).flatMap((s) => s.ops.filter((op) => op.action === 'key' && COMMIT_KEYS.includes(op.key)).map((op) => s.id + ':' + op.id));
}

export { table, EDGES };
