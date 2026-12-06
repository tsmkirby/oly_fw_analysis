// relations_t29_v1 (v29, Opus 2026-12-05; tasks/T38-v29-plan-check/decision.md, T30 v29/PLAN.md v2): codec v4 and
// afon_hooks_v15. Every store decodes as version 4 and its non-link fields equal profileOf(mirror71); the link bit is
// judged only against a literal from the plan (check.link), never against a value the hook reports. Otherwise
// relations_t15_v10.
// relations_t15_v10 (T15 v28, tasks/T15-afon-persistence-stage/decision-owner-art.md): judgeArt records the control-trace non-vacuity rule as a BOUNDARY and requires
// the named cells at every step. Otherwise relations_t15_v9.
// relations_t15_v9 (T15 v25): afon_hooks_v14. Otherwise relations_t15_v8.
// relations_t15_v8 (T15 v22, tasks/T15-afon-persistence-stage/decision-code-v21.md): resetKept judges the witness against witnessOp and requires complete
// snapshots. Otherwise relations_t15_v7.
// relations_t15_v7 (T15 v21, tasks/T15f-reset-effect-control/decision-owner.md): adds resetKept. Otherwise relations_t15_v6.
// relations_t15_v6 (T15 v18, T15d): the slot relation reads the working-copy witness 0x8b54[i] from state.work.
// Otherwise relations_t15_v5.
// relations_t15_v5 (T15 v17): afon_hooks_v13. Otherwise relations_t15_v4.
// relations_t15_v4 (T15 v16): afon_hooks_v12. Otherwise relations_t15_v3.
// relations_t15_v3 (T15 v15, T15b): afon_hooks_v11; the store comparison also allows M offset 4, the settings bank
// generation (tasks/T15b-afon-editor-store-leak/decision-owner.md). Otherwise relations_t15_v2.
// relations_t15_v2 (T15 v14, code review run-20261125-141019-review corrections 1 and 3): judgeAfonEdge; the save witness also requires the shooting
// screen. Otherwise relations_t15_v1.
// T15 persistence relations (design v5 §5 with the binding amendments of tasks/T15-afon-persistence-stage/
// decision-design-v5.md). EMULATOR-ONLY. Every relation compares a recorded state with a literal, a frozen fixture,
// a codec computation, or another recorded state; none reads an expected value written by the code under test.
// recorded[sessionId][opId] is the after-state of that operation; self is the current session's map.
import { ALL } from '../../ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs';
import { pageTitle } from '../../ref/analysis/button-af/readiness/t5-afon-button-handoff/scripts/observe_c1.mjs';
import { decode, encode as encodeV4 } from './codec_v4.mjs';
// v29: the expected cells for a fixture profile (no link field): its v4 encoding, link false unless the plan gives one
const encode = (p, link = false) => encodeV4({ ...p, link: p && typeof p.link === 'boolean' ? p.link : link });
import { T15_NAMED, T15_UNNAMED, mirrorOf, profileOf, recordOfCells } from './afon_hooks_v15.mjs';
// v29: a decoded v4 profile without the link bit and the version, for comparison with profileOf(mirror71)
const legacy = (p) => { if (!p) return null; const { link, version, ...rest } = p; return rest; };

export const LITERALS = { ALL };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const allFF = (m) => Array.isArray(m) && m.length === 71 && m.every((v) => v === 0xff);
const cellsOf = (st) => (st && Array.isArray(st.cells5b82) && st.cells5b82.length === 16 ? st.cells5b82 : null);
const unnamedRecord = (st) => { const c = cellsOf(st); return c ? Array.from(recordOfCells(c)) : null; };
const named = (st) => { const c = cellsOf(st); return c ? T15_NAMED.map((i) => c[i]) : null; };
// v6 (T15d): the working-copy witness 0x8b54 is read from the persistence-state field work (index -> getter value).
const slotOf = (st, key, index) => (key === 0x8b54 ? (st && st.work ? st.work[index] : undefined) : (st && st.slots ? (st.slots.find((s) => s.key === key && s.index === index) || {}).value : undefined));

// Profile A' (amendment 1): the run-4 fixture with the EXIF 8 position and current from the K1e EXIF 8 edit.
export function profileAPrime(fixtureA, k1eState) {
  if (!k1eState || !k1eState.half) return null;
  const p = JSON.parse(JSON.stringify(fixtureA.profile));
  p.position.exif8 = k1eState.half.k5962[2];
  p.current = k1eState.half.k88b2[0];
  return p;
}

// One persistence check on one operation. env: { self, recorded, fixtures, result }.
export function judgePersist(judge, opId, check, before, after, env) {
  const { self, recorded, fixtures, result } = env;
  const ref = (session, op) => (recorded[session] ? recorded[session][op] : undefined);
  const ok = (field, source, cond, detail) => judge.result(opId, field, source, !!cond, cond ? null : detail);
  switch (check.kind) {
    case 'load': {
      ok('load', 'literal:decoded=' + check.decoded, result && result.decoded === check.decoded, { got: result });
      if (check.link !== undefined || check.version !== undefined) { const dl = after && cellsOf(after) ? decode(recordOfCells(cellsOf(after))) : null; if (check.link !== undefined) ok('load', 'literal link ' + check.link, !!dl && dl.link === check.link, null); if (check.version !== undefined) ok('load', 'literal version ' + check.version, !!dl && dl.version === check.version, null); }
      const m = after ? after.mirror71 : null;
      if (!check.decoded) ok('mirror71', 'literal:unset mirror (all 0xFF)', allFF(m), { got: m });
      else ok('mirror71', 'codec v4: mirrorOf(decode(cells))', m && same(m, mirrorOf(decode(recordOfCells(cellsOf(after) || new Array(16).fill(0))))), { got: m });
      break;
    }
    case 'reload': {
      const r = ref(check.session, check.op);
      ok('load', 'literal:decoded=true', result && result.decoded === true, { got: result });
      ok('mirror71', 'ref:' + check.session + ':' + check.op + ':mirror71', r && after && same(after.mirror71, r.mirror71), { got: after && after.mirror71, want: r && r.mirror71 });
      const c = cellsOf(after);
      ok('mirror71', 'codec v4: mirrorOf(decode(cells))', c && same(after.mirror71, mirrorOf(decode(recordOfCells(c)))), { cells: c });
      break;
    }
    case 'releaseOwn': {
      const r = self[check.op];
      ok('target', 'ref:self:' + check.op + ':halfTarget', r && after && same(after.target, r.halfTarget), { got: after && after.target, want: r && r.halfTarget });
      ok('halfTarget', 'ref:self:' + check.op + ':halfTarget', r && after && same(after.halfTarget, r.halfTarget), { got: after && after.halfTarget });
      ok('owner', 'literal:0', after && after.owner === 0, { got: after && after.owner });
      break;
    }
    case 'targetLiteral': {
      const want = LITERALS[check.literal];
      ok('target', 'literal:' + check.literal + ' (T6 decision: no-profile AF-ON press is All)', want && after && same(after.target, want), { got: after && after.target, want });
      ok('owner', 'literal:2', after && after.owner === 2, { got: after && after.owner });
      break;
    }
    case 'targetEquals':
    case 'equalsFresh': {
      const r = ref(check.session, check.op);
      const field = check.field || 'target';
      ok('target', 'ref:' + check.session + ':' + check.op + ':' + field, r && after && r[field] && same(after.target, r[field]), { got: after && after.target, want: r && r[field] });
      ok('owner', 'literal:2', after && after.owner === 2, { got: after && after.owner });
      for (const other of check.differs || []) {
        const o = self[other];
        ok('target', 'relation:differs from self:' + other + ' (distinct banks)', o && after && !same(after.target, o.target), { got: after && after.target, other: o && o.target });
      }
      break;
    }
    case 'profileA': {
      if (!fixtures) { ok('fixture', 'fake mode: run-4 fixture relation not evaluated (unit tests cover it)', true, null); break; }
      const want = profileAPrime(fixtures.A, ref(check.session, check.op));
      ok('profile', 'fixture A + ref:' + check.session + ':' + check.op + ' (EXIF 8 position, current)', want && after && same(profileOf(after.mirror71), want), { got: after && profileOf(after.mirror71), want });
      ok('mirror71', 'mirrorOf(A\')', want && after && same(after.mirror71, mirrorOf(want)), { got: after && after.mirror71 });
      ok('cells', 'codec v4: encode(A\', link ' + (check.link ?? false) + ')', want && same(unnamedRecord(after), Array.from(encode(want, check.link ?? false))), { got: unnamedRecord(after) });
      ok('store', 'a completed store', after && after.persist && after.persist.stores >= 1 && same(after.persist.lastRecord, unnamedRecord(after)), { persist: after && after.persist });
      break;
    }
    case 'liveEquals': {
      const r = ref(check.session, check.op);
      ok('slots', 'ref:' + check.session + ':' + check.op + ':slots (K2 control, no edits)', r && after && same(after.slots, r.slots), null);
      ok('sizeRecord', 'ref:' + check.session + ':' + check.op + ':sizeRecord', r && after && same(after.sizeRecord, r.sizeRecord), null);
      break;
    }
    case 'saveTitle': {
      const title = after && after.texts ? pageTitle(after.texts) : null;
      ok('title', 'literal:' + check.literal, title === check.literal, { got: title, texts: after && after.texts });
      if (check.session) { const r = ref(check.session, check.op); ok('title', 'ref:' + check.session + ':' + check.op + ':title', r && r.texts && pageTitle(r.texts) === title, { got: title }); }
      break;
    }
    case 'saveRow': {
      const blob = after ? (after.texts || []).join('\n') + '\n' + (after.highlight || '') : '';
      ok('row', 'literal contains:' + check.contains, blob.includes(check.contains), { highlight: after && after.highlight });
      if (check.session) { const r = ref(check.session, check.op); ok('highlight', 'ref:' + check.session + ':' + check.op + ':highlight', r && after && r.highlight === after.highlight, { got: after && after.highlight, want: r && r.highlight }); }
      break;
    }
    case 'saveScreen': {
      if (check.session) {
        const r = ref(check.session, check.op);
        ok('screen', 'ref:' + check.session + ':' + check.op + ':texts+highlight+screen', r && after && same([after.texts, after.highlight, after.screen], [r.texts, r.highlight, r.screen]), { got: after && [after.highlight, after.screen], want: r && [r.highlight, r.screen] });
      } else ok('screen', 'recorded (K2 control)', !!(after && after.texts), null);
      break;
    }
    case 'saved': {
      const r = self[check.op];
      const n = r && r.saves ? r.saves.length : null;
      const fresh = n === null || !after || !after.saves ? null : after.saves.slice(n);
      const m = fresh ? fresh.filter((e) => e.store === 'M' && e.posted) : [];
      ok('save', 'a fresh posted M with status 0 (T8b amended save criterion; T10 witness)', fresh && m.length > 0 && m.every((e) => e.status === 0), { fresh });
      ok('screen', 'literal:shooting (the save sequence ends on the shooting screen)', after && after.screen === 'shooting', { got: after && after.screen });
      break;
    }
    case 'slot': {
      const v = slotOf(after, check.key, check.index);
      ok('slot', 'literal:' + check.key.toString(16) + '[' + check.index + ']=' + check.value + ' (readback)', v === check.value, { got: v });
      break;
    }
    case 'unchangedSince': {
      const r = self[check.op];
      ok('cells', 'ref:self:' + check.op + ':cells5b82', r && same(cellsOf(after), cellsOf(r)), { got: cellsOf(after), want: cellsOf(r) });
      ok('mirror71', 'ref:self:' + check.op + ':mirror71', r && after && same(after.mirror71, r.mirror71), null);
      break;
    }
    case 'resetCells': {
      const c = cellsOf(after);
      ok('cells', 'literal:all 16 cells zero after Initialize All Settings (T10)', c && c.every((v) => v === 0), { got: c });
      break;
    }
    // v7 (tasks/T15f-reset-effect-control/decision-owner.md): the reset keeps the profile and ran.
    case 'resetKept': {
      // v8 (tasks/T15-afon-persistence-stage/decision-code-v21.md): the witness before the reset is the state immediately before the Yes walk (witnessOp),
      // so a navigation step that restores it cannot satisfy the relation; both preservation snapshots must be
      // complete (16 cells, a 71-byte mirror).
      const r = self[check.op], w = self[check.witnessOp];
      const f = ref(check.session, check.freshOp);
      const full = (st) => !!(cellsOf(st) && Array.isArray(st.mirror71) && st.mirror71.length === 71);
      ok('cells', 'ref:self:' + check.op + ':cells5b82 (owner: reset keeps the profile)', full(r) && full(after) && same(cellsOf(after), cellsOf(r)), { got: cellsOf(after), want: cellsOf(r) });
      ok('mirror71', 'ref:self:' + check.op + ':mirror71', full(r) && full(after) && same(after.mirror71, r.mirror71), null);
      const got = slotOf(after, check.key, check.index), want = slotOf(f, check.key, check.index), was = slotOf(w, check.key, check.index);
      ok('reset', 'ref:self:' + check.witnessOp + ':' + check.key.toString(16) + '[' + check.index + '] differs from the fresh value (not vacuous)', was !== undefined && want !== undefined && was !== want, { was, want });
      ok('reset', 'ref:' + check.session + ':' + check.freshOp + ':' + check.key.toString(16) + '[' + check.index + '] after Yes (the reset ran; T15f)', want !== undefined && got === want, { got, want });
      break;
    }
    case 'unset': {
      ok('mirror71', 'literal:unset mirror after the reset reload', after && allFF(after.mirror71), { got: after && after.mirror71 });
      ok('decode', 'codec v4: decode(cells) is null', after && cellsOf(after) && decode(recordOfCells(cellsOf(after))) === null, null);
      break;
    }
    case 'mirrorFixture': {
      if (!fixtures) { ok('fixture', 'fake mode: run-4 fixture relation not evaluated (unit tests cover it)', true, null); break; }
      const f = fixtures[check.profile];
      ok('mirror71', 'fixture ' + check.profile + ' (run-4 identity)', f && after && same(after.mirror71, f.mirror71), { got: after && after.mirror71, want: f && f.mirror71 });
      break;
    }
    case 'storedFixture': {
      if (!fixtures) { ok('fixture', 'fake mode: run-4 fixture relation not evaluated (unit tests cover it)', true, null); break; }
      const f = fixtures[check.profile];
      ok('cells', 'codec v4: encode(fixture ' + check.profile + ', link ' + (check.link ?? false) + ')', f && same(unnamedRecord(after), Array.from(encode(f.profile, check.link ?? false))), { got: unnamedRecord(after) });
      ok('store', 'a completed store (not vacuous)', after && after.persist && after.persist.stores >= 1 && same(after.persist.lastRecord, unnamedRecord(after)), { persist: after && after.persist });
      break;
    }
    case 'flipped': {
      ok('decode', 'codec v4: the flipped record decodes as null', after && cellsOf(after) && decode(recordOfCells(cellsOf(after))) === null, null);
      ok('named', 'preserve named cells', before && same(named(after), named(before)), null);
      break;
    }
    case 'decodesTo': {
      const r = ref(check.session, check.op);
      const got = after && cellsOf(after) ? decode(recordOfCells(cellsOf(after))) : null;
      ok('decode', 'ref:' + check.session + ':' + check.op + ':profileOf(mirror71) (non-link fields)', r && got && same(legacy(got), profileOf(r.mirror71)), { got });
      if (check.link !== undefined) ok('decode', 'literal link ' + check.link, !!got && got.link === check.link, { link: got ? got.link : null });
      if (check.version !== undefined) ok('decode', 'literal version ' + check.version, !!got && got.version === check.version, { version: got ? got.version : null });
      break;
    }
    case 'record':
    case 'recordScreen':
    case 'art':
      break;
    default:
      judge.fail(opId, 'persistCheck', 'kind', 'unknown kind ' + check.kind);
  }
}

// Every store in a persistence session: the cells equal the codec encoding of the stored mirror, the hook's record
// equals the cells, and the named cells are unchanged.
export function judgeStoreIfAny(judge, opId, before, after, linkWant) {
  if (!before || !after || !before.persist || !after.persist) return;
  if (after.persist.stores <= before.persist.stores) return;
  const rec = unnamedRecord(after);
  const dec = rec ? decode(Uint8Array.from(rec)) : null;
  judge.result(opId, 'store', 'codec v4: cells decode as version 4', !!dec && dec.version === 4, { cells: rec });
  if (linkWant !== undefined) judge.result(opId, 'store', 'literal link ' + linkWant + ' (no Position Link row in this session)', !!dec && dec.link === linkWant, { link: dec ? dec.link : null });
  judge.result(opId, 'store', 'codec v4: non-link fields = profileOf(mirror71)', !!dec && same(legacy(dec), profileOf(after.mirror71)), { cells: rec });
  judge.result(opId, 'store', 'hook record = cells', same(after.persist.lastRecord, rec), null);
  judge.result(opId, 'named', 'preserve named cells 5, 12, 13', same(named(after), named(before)), { got: named(after), want: named(before) });
}

// Store comparison against the K2 control (design v5 §5.4): M may differ only at offsets 2-3 and at the unnamed
// cells of the one located key image; the difference is nonempty; E is identical; lengths equal.
export function judgeStoreCompare(judge, id, candDoc, controlDoc, candState) {
  const b64 = (doc, k) => (doc && typeof doc[k] === 'string' ? Buffer.from(doc[k], 'base64') : null);
  const mC = b64(candDoc, 'M');
  const mK = b64(controlDoc, 'M');
  const eC = b64(candDoc, 'E');
  const eK = b64(controlDoc, 'E');
  if (!mC || !mK || !eC || !eK) { judge.fail(id, 'stores', 'final NVRAM documents', 'absent'); return; }
  judge.result(id, 'E', 'ref:control final E (identical)', eC.equals(eK), eC.equals(eK) ? null : { len: [eC.length, eK.length] });
  judge.result(id, 'M', 'equal length', mC.length === mK.length, { len: [mC.length, mK.length] });
  const cells = cellsOf(candState);
  if (!cells) { judge.fail(id, 'M', 'located key image', 'cells absent'); return; }
  const pat = Buffer.alloc(32);
  cells.forEach((v, i) => pat.writeUInt16LE(v & 0xffff, i * 2));
  const bases = [];
  for (let from = 0; ;) { const at = mC.indexOf(pat, from); if (at < 0) break; bases.push(at); from = at + 2; }
  judge.result(id, 'M', 'the key image is located exactly once', bases.length === 1, { bases });
  if (bases.length !== 1 || mC.length !== mK.length) return;
  const allow = new Set([2, 3, 4]); // v3: offset 4 is the bank generation (T15b owner decision)
  for (const i of T15_UNNAMED) { allow.add(bases[0] + i * 2); allow.add(bases[0] + i * 2 + 1); }
  const diffs = [];
  for (let i = 0; i < mC.length; i++) if (mC[i] !== mK[i]) diffs.push(i);
  const extra = diffs.filter((o) => !allow.has(o));
  judge.result(id, 'M', 'differences only at offsets 2-4 and the unnamed cells (T10 classify; T15b owner decision: offset 4 is the bank generation)', extra.length === 0, { extra: extra.slice(0, 32) });
  judge.result(id, 'M', 'the profile difference is nonempty', diffs.some((o) => !(o >= 2 && o <= 4)), { diffs: diffs.slice(0, 32) });
}

// Art (design v5 §5.5 / T10 art-filters): equal length, equal named cells and screen hashes at every step, and the
// named cells change at least once in the control trace.
// v10 (tasks/T15-afon-persistence-stage/decision-owner-art.md): the last rule is a recorded BOUNDARY, not a failure (the stock navigation does not reach the type-3
// cursor editors in OM-Emu). Every step of both traces must carry a three-cell named array.
export function judgeArt(judge, id, trace, control) {
  if (!trace || !control) { judge.fail(id, 'art', 'traces', 'absent'); return; }
  judge.result(id, 'art', 'equal trace length', trace.length === control.length, { got: trace.length, want: control.length });
  const n = Math.min(trace.length, control.length);
  const full = (r) => !!r && Array.isArray(r.named) && r.named.length === T15_NAMED.length && r.named.every((v) => Number.isInteger(v));
  judge.result(id, 'art', 'every step of both traces has the named cells (three integers)', trace.every(full) && control.every(full), { trace: trace.filter((r) => !full(r)).length, control: control.filter((r) => !full(r)).length });
  for (let i = 0; i < n; i++) {
    judge.result(id + '#' + i, 'named', 'ref:control step ' + i + ' named cells', same(trace[i].named, control[i].named), { got: trace[i].named, want: control[i].named });
    judge.result(id + '#' + i, 'screen', 'ref:control step ' + i + ' screenshot sha256', trace[i].hash === control[i].hash, { got: trace[i].hash, want: control[i].hash });
  }
  const namedChanged = control.some((r, i) => i > 0 && !same(r.named, control[0].named));
  const values = [...new Set(control.map((r) => JSON.stringify(r.named)))].map((x) => JSON.parse(x));
  judge.result(id, 'art-boundary', 'BOUNDARY (owner, decision-owner-art.md): named cells change at least once in the control trace (recorded, not required)', true, { namedChanged, values });
}

// Correction 1: every AF-ON edge of a persistence session (press and release) has edge status 0 and enabled 1.
export function judgeAfonEdge(judge, opId, after) {
  const e = after ? after.edge : undefined;
  judge.result(opId, 'edge', 'literal:{status:0,enabled:1} (AF-ON edge health)', !!e && e.status === 0 && e.enabled === 1, e ? (e.status === 0 && e.enabled === 1 ? null : { got: e }) : 'absent');
}

export { named as namedCells };
