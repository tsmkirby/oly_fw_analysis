// exitcheck_v29 (v29, Opus 2026-12-06): the v29 load set (run_v29, exec_v23, plan_v16, gate_v17, relations_t29_v1, relations_v29_v1, grid_v29, codec_v4, afon_hooks_v15; real: real_v25, session_v6; fake: fake_v19); the v28 chain modules are forbidden. Otherwise exitcheck_v28.
// exitcheck_v28 (T15 v28): the v28 module set; real mode forbids exec_v21 and relations_t15_v9. Otherwise exitcheck_v27.
// exitcheck_v27 (T15 v27): the v27 module set; real mode forbids exec_v20, real_v23 and session_v4. Otherwise exitcheck_v26.
// exitcheck_v26 (T15 v26): the v26 module set; real mode forbids the v25-only modules. Otherwise exitcheck_v25.
// exitcheck_v25 (T15 v25): the v25 module set; real mode forbids the v24-only modules, including afon_hooks_v13. Otherwise exitcheck_v24.
// exitcheck_v24 (T15 v24): the v24 module set; real mode forbids the v23-only modules. Otherwise exitcheck_v23.
// exitcheck_v23 (T15 v23): the v23 module set (navtitle_v1 added); real mode forbids the v22-only modules. Otherwise exitcheck_v22.
// exitcheck_v22 (T15 v22): the v22 module set; real mode forbids the v21-only modules. Otherwise exitcheck_v21.
// exitcheck_v21 (T15 v21): the v21 module set; real mode forbids the v20-only modules. Otherwise exitcheck_v20.
// exitcheck_v20 (T15 v20): the v20 module set; real mode forbids the v19-only modules. Otherwise exitcheck_v19.
// exitcheck_v19 (T15 v19): run_v19, exec_v13, expect_v3, real_v16; real mode forbids real_v15, exec_v12 and expect_v2.
// Otherwise exitcheck_v18.
// exitcheck_v18 (T15 v18): the v18 module set (the hook stays afon_hooks_v13); real mode forbids the v17-only modules.
// Otherwise exitcheck_v17.
// exitcheck_v17 (T15 v17): the v17 module set; real mode forbids afon_hooks_v12 and the other v16-only modules.
// Otherwise exitcheck_v16.
// exitcheck_v16 (T15 v16): the v16 module set; real mode forbids afon_hooks_v11 and the other v15-only modules.
// Otherwise exitcheck_v15.
// exitcheck_v15 (T15 v15): the v15 module set; real mode forbids afon_hooks_v10 and the other v14-only modules.
// Otherwise exitcheck_v14.
// exitcheck_v14 (T15 v14): the v14 module set. Otherwise exitcheck_v13.
// Parent-side exit checks, v13 (T15 persistence stage: run_v13, exec_v7, plan_v3, gate_v4, real_v10, afon_hooks_v10,
// session_v3, codec_v3, relations_t15_v1, expect_v2, fake_v6; every persistence session of the plan has its final NVRAM
// document listed, present and hashed; a real identity run must have run the run-4 regression); v12 (T13d: run_v12, exec_v6, real_v9, afon_hooks_v9, refresh_v5; 'frame' is a declared
// outside category (owner decision "Record, don't fail"); real mode forbids the v11 real modules); v11 (T13d: run_v11, exec_v5, relations_v4, fake_v5; real mode forbids fake_v5 (code review
// run-20261121-170144-review correction 1); v9: run_v9, real_v7; v8: run_v8, real_v6; v7: run_v7, real_v5; v6: run_v6, real_v4; v4: plan_v2, exec_v3, gate_v3, fake_v3; v3: inventory chain v3), from v2 (code review run-20261120-221318-review corrections 2, 3 and the optional mode check).
// Shared by launch_v29.mjs (test_v30 checks the launcher's real-only list against plan_v16). EMULATOR-ONLY harness.
// One policy: a recorded load/read/open/preread must be in the freeze or the per-run extension with the same SHA-256;
// every extension input (nonce, freeze, identity files) must appear as consumed; changed, unknown-descriptor,
// forbidden, refused or unhashable entries fail; the inventory must end with an intact terminator; the modules of
// the selected adapter must have loaded; the completion record must list exactly the plan's operations; every
// recorder session must have a complete persisted refresh record.
import fs from 'node:fs';
import path from 'node:path';
import { pathKey, sha256, within } from './common_v1.mjs';

export const REQUIRED_LOADS = ['run_v29.mjs', 'inventory_v3.mjs', 'exec_v23.mjs', 'plan_v16.mjs', 'gate_v17.mjs', 'navtitle_v1.mjs', 'relations_v4.mjs', 'relations_t29_v1.mjs', 'relations_v29_v1.mjs', 'grid_v29.mjs', 'codec_v4.mjs', 'expect_v3.mjs', 'afon_hooks_v15.mjs'];
export const MODE_LOADS = { real: ['real_v25.mjs', 'refresh_v5.mjs', 'session_v6.mjs'], fake: ['fake_v19.mjs'], capture: ['fake_v19.mjs'] };
// v29: the v28 chain modules, forbidden in every mode
const V28_CHAIN = ['run_v28.mjs', 'exec_v22.mjs', 'plan_v15.mjs', 'gate_v16.mjs', 'relations_t15_v10.mjs', 'afon_hooks_v14.mjs', 'real_v24.mjs', 'session_v5.mjs', 'fake_v18.mjs', 'codec_v3.mjs'];
export const MODE_FORBIDDEN = {
  real: [...V28_CHAIN, 'fake_v19.mjs', 'exec_v21.mjs', 'relations_t15_v9.mjs', 'real_v23.mjs', 'exec_v20.mjs', 'session_v4.mjs', 'real_v22.mjs', 'plan_v14.mjs', 'gate_v15.mjs', 'exec_v19.mjs', 'fake_v17.mjs', 'real_v21.mjs', 'plan_v13.mjs', 'gate_v14.mjs', 'exec_v18.mjs', 'relations_t15_v8.mjs', 'afon_hooks_v13.mjs', 'fake_v16.mjs', 'real_v20.mjs', 'plan_v12.mjs', 'gate_v13.mjs', 'exec_v17.mjs', 'fake_v15.mjs', 'real_v19.mjs', 'plan_v11.mjs', 'gate_v12.mjs', 'exec_v16.mjs', 'fake_v14.mjs', 'real_v18.mjs', 'plan_v10.mjs', 'gate_v11.mjs', 'exec_v15.mjs', 'relations_t15_v7.mjs', 'fake_v13.mjs', 'real_v17.mjs', 'plan_v9.mjs', 'gate_v10.mjs', 'exec_v14.mjs', 'relations_t15_v6.mjs', 'fake_v12.mjs', 'real_v16.mjs', 'plan_v8.mjs', 'gate_v9.mjs', 'exec_v13.mjs', 'fake_v11.mjs', 'real_v15.mjs', 'exec_v12.mjs', 'expect_v2.mjs', 'real_v14.mjs', 'gate_v8.mjs', 'plan_v7.mjs', 'exec_v11.mjs', 'relations_t15_v5.mjs', 'fake_v10.mjs', 'real_v13.mjs', 'gate_v7.mjs', 'plan_v6.mjs', 'exec_v10.mjs', 'relations_t15_v4.mjs', 'afon_hooks_v12.mjs', 'fake_v9.mjs', 'real_v12.mjs', 'gate_v6.mjs', 'plan_v5.mjs', 'exec_v9.mjs', 'relations_t15_v3.mjs', 'afon_hooks_v11.mjs', 'fake_v8.mjs', 'real_v11.mjs', 'gate_v5.mjs', 'plan_v4.mjs', 'exec_v8.mjs', 'relations_t15_v2.mjs', 'afon_hooks_v10.mjs', 'fake_v7.mjs', 'fake_v6.mjs', 'fake_v5.mjs', 'real_v10.mjs', 'session_v3.mjs', 'gate_v4.mjs', 'plan_v3.mjs', 'exec_v7.mjs', 'relations_t15_v1.mjs', 'fake_v4.mjs', 'fake_v3.mjs', 'afon_hooks_v9.mjs', 'afon_hooks_v8.mjs', 'afon_hooks_v7.mjs', 'real_v9.mjs', 'real_v8.mjs', 'real_v7.mjs', 'refresh_v4.mjs', 'session_v2.mjs', 'gate_v3.mjs', 'plan_v2.mjs', 'exec_v6.mjs', 'expect_v1.mjs'],
  fake: [...V28_CHAIN, 'real_v25.mjs', 'session_v6.mjs', 'real_v24.mjs', 'session_v5.mjs', 'real_v23.mjs', 'real_v22.mjs', 'real_v21.mjs', 'real_v20.mjs', 'real_v19.mjs', 'real_v18.mjs', 'real_v17.mjs', 'real_v16.mjs', 'real_v15.mjs', 'real_v14.mjs', 'real_v13.mjs', 'real_v12.mjs', 'real_v11.mjs', 'session_v4.mjs', 'real_v10.mjs', 'session_v3.mjs'], capture: [...V28_CHAIN, 'real_v25.mjs', 'session_v6.mjs', 'real_v24.mjs', 'session_v5.mjs', 'real_v23.mjs', 'real_v22.mjs', 'real_v21.mjs', 'real_v20.mjs', 'real_v19.mjs', 'real_v18.mjs', 'real_v17.mjs', 'real_v16.mjs', 'real_v15.mjs', 'real_v14.mjs', 'real_v13.mjs', 'real_v12.mjs', 'real_v11.mjs', 'session_v4.mjs', 'real_v10.mjs', 'session_v3.mjs'],
};
const OUTSIDE = new Set(['setup', 'seed', 'boot', 'link', 'watch', 'assert', 'frame']);

export function readInventory(file) {
  const problems = [];
  if (!fs.existsSync(file)) return { problems: ['inventory missing'], entries: [], count: 0, chain: null };
  const lines = fs.readFileSync(file, 'utf8').split('\n').filter((l) => l.length);
  let chain = sha256('t13-inventory-v3');
  const entries = [];
  let end = null;
  for (let i = 0; i < lines.length; i++) {
    let row;
    try { row = JSON.parse(lines[i]); } catch { problems.push('inventory line ' + (i + 1) + ' unparsable'); break; }
    if (row.kind === 'end') {
      end = row;
      if (i !== lines.length - 1) problems.push('inventory continues after its end record');
      break;
    }
    if (row.seq !== i + 1) problems.push('inventory sequence at line ' + (i + 1));
    chain = sha256(chain + '\n' + lines[i]);
    entries.push(row);
  }
  if (!end) problems.push('inventory truncated: no end record');
  else {
    if (end.count !== entries.length) problems.push('inventory count ' + end.count + ' != ' + entries.length);
    if (end.chain !== chain) problems.push('inventory chain differs');
  }
  if (!entries.length) problems.push('inventory empty');
  return { problems, entries, chain, count: entries.length };
}

// allowed: Map(pathKey -> { sha256 }) or null (capture: record only). extension: [{ canonical, sha256, reason }].
export function checkEntries(entries, allowed, roots, { mode, extension = [] } = {}) {
  const problems = [];
  const reads = new Map();
  const loads = new Set();
  const consumed = new Map();
  for (const row of entries) {
    if (row.kind === 'load' || row.kind === 'read' || row.kind === 'open' || row.kind === 'preread') {
      const key = pathKey(row.path);
      if (row.kind === 'load') loads.add(path.basename(row.path));
      if (!reads.has(key)) reads.set(key, { path: row.path, sha256: row.sha256, bytes: row.bytes });
      consumed.set(key, row.sha256);
      if (allowed) {
        const a = allowed.get(key);
        if (!a) problems.push('read outside the freeze and extension: ' + row.path);
        else if (a.sha256 !== row.sha256) problems.push('first-read hash differs: ' + row.path);
      }
    } else if (row.kind === 'builtin') {
      // The allowed built-in list is enforced at load in the child; a refused one appears as 'forbidden'.
    } else if (row.kind === 'meta') {
      if (allowed && !roots.some((r) => within(r, row.path))) problems.push('metadata access outside the workspace: ' + row.path);
    } else problems.push('inventory ' + row.kind + ': ' + (row.path || row.url || row.api || row.fd));
  }
  for (const need of [...REQUIRED_LOADS, ...((mode && MODE_LOADS[mode]) || [])]) if (!loads.has(need)) problems.push('inventory lacks the load of ' + need);
  for (const bad of (mode && MODE_FORBIDDEN[mode]) || []) if (loads.has(bad)) problems.push('mode ' + mode + ' loaded ' + bad);
  for (const e of extension) {
    const got = consumed.get(pathKey(e.canonical));
    if (got === undefined) problems.push('extension input not recorded as consumed (' + e.reason + '): ' + e.logical);
    else if (got !== e.sha256) problems.push('extension input consumed with another hash (' + e.reason + '): ' + e.logical);
  }
  return { problems, reads: [...reads.values()].sort((a, b) => (a.path < b.path ? -1 : 1)), loads };
}

// A persisted refresh record (exec_v2) must be complete: every window closed, stamped and with every return; no
// orphan; every outside call categorised and returned; counts equal the completion record.
export function checkRefreshFile(childDir, rec, outputs) {
  const problems = [];
  const file = path.join(childDir, rec.file);
  const listed = outputs.find((o) => o.path === rec.file);
  if (!listed || !fs.existsSync(file)) return ['refresh record missing: ' + rec.file];
  if (listed.sha256 !== rec.sha256 || listed.bytes !== rec.bytes) problems.push('refresh record differs from the completion: ' + rec.file);
  const lines = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const end = lines[lines.length - 1];
  if (!end || end.kind !== 'end') return [...problems, 'refresh record truncated: ' + rec.file];
  const by = (k) => lines.filter((l) => l.kind === k);
  const windows = by('window');
  const counts = { windows: windows.length, outside: by('outside').length, orphans: by('orphan').length, samples: by('sample').length, calls: windows.reduce((n, w) => n + (w.calls || []).length, 0) };
  for (const k of Object.keys(counts)) if (counts[k] !== end[k] || counts[k] !== rec[k]) problems.push('refresh ' + k + ' count ' + counts[k] + ' (end ' + end[k] + ', completion ' + rec[k] + ')');
  if (!counts.windows) problems.push('refresh record has no window');
  if (!counts.calls) problems.push('refresh record has no getter call in a window');
  if (counts.orphans) problems.push('refresh record has ' + counts.orphans + ' orphan getter calls');
  for (const w of windows) {
    if (w.unclosed || w.tEnd == null) problems.push('refresh window ' + w.id + ' unclosed');
    if (w.sampleT == null || w.sig == null) problems.push('refresh window ' + w.id + ' unstamped');
    else if (w.sampleT < w.tEntry || w.sampleT > w.tEnd) problems.push('refresh window ' + w.id + ' sample outside the window');
    for (const c of w.calls || []) if (c.ret == null) problems.push('refresh window ' + w.id + ' null return');
  }
  for (const c of by('outside')) {
    if (!OUTSIDE.has(c.category)) problems.push('outside getter call without a declared category');
    if (c.ret == null) problems.push('outside getter call with a null return');
  }
  return problems;
}

export function checkCompletion(file, want, childDir, outputs) {
  const problems = [];
  if (!fs.existsSync(file)) return { problems: ['completion record missing'], summary: null };
  let c;
  try { c = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return { problems: ['completion record unparsable'], summary: null }; }
  if (c.ok !== true) problems.push('completion not ok: ' + (c.error ? String(c.error).split('\n')[0] : 'see complete.json'));
  if (c.plan !== want.plan) problems.push('completion plan ' + c.plan);
  if (c.planSha !== want.planSha) problems.push('completion plan module differs');
  if (c.mode !== want.mode) problems.push('completion mode ' + c.mode);
  if (JSON.stringify(c.executed) !== JSON.stringify(want.expected)) problems.push('completion does not list exactly the plan operations (' + (c.executed || []).length + '/' + want.expected.length + ')');
  if (!c.relations || c.relations.failed !== 0 || !(c.relations.evaluated > 0)) problems.push('completion relations');
  if (want.plan !== 'identity' && (!c.reproduction || c.reproduction.evaluated !== want.expected.length)) problems.push('completion reproduction count');
  if (want.plan === 'identity' && (!c.identity || !c.identity.sha256)) problems.push('completion has no identity seal');
  const recs = Array.isArray(c.recorder) ? c.recorder : [];
  const sessions = recs.map((r) => r.session);
  if (JSON.stringify(sessions) !== JSON.stringify(want.recorderSessions || [])) problems.push('refresh records for ' + JSON.stringify(sessions) + ', plan needs ' + JSON.stringify(want.recorderSessions || []));
  if (childDir && outputs) for (const r of recs) problems.push(...checkRefreshFile(childDir, r, outputs));
  // T15: one listed, present, hashed final NVRAM document per persistence session, in plan order.
  const nv = Array.isArray(c.nvram) ? c.nvram : [];
  if (JSON.stringify(nv.map((x) => x.session)) !== JSON.stringify(want.persistSessions || [])) problems.push('NVRAM documents for ' + JSON.stringify(nv.map((x) => x.session)) + ', plan needs ' + JSON.stringify(want.persistSessions || []));
  if (outputs) for (const x of nv) {
    const listed = outputs.find((o) => o.path === x.file);
    if (!listed || listed.sha256 !== x.sha256 || listed.bytes !== x.bytes) problems.push('NVRAM document differs from the completion: ' + x.file);
  }
  if (want.run4Required && !(c.run4Rows > 0)) problems.push('run-4 regression not run');
  // v29 (T43 W2d): the accepted BOUNDARY and OPEN cases are listed in the completion exactly as the plan states them
  if (want.boundaries !== undefined && JSON.stringify(c.boundaries || []) !== JSON.stringify(want.boundaries)) problems.push('completion boundaries differ from the plan');
  return {
    problems,
    summary: { executed: (c.executed || []).length, expected: want.expected.length, relations: c.relations, reproduction: c.reproduction, pressReference: c.pressReference, identity: c.identity || null, recorder: recs, nvram: nv, run4Rows: c.run4Rows ?? null },
  };
}
