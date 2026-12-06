// exec_v23 (v29, Opus 2026-12-05; tasks/T38-v29-plan-check/decision.md, T30 v29/PLAN.md v2): relations_t29_v1. Each
// operation's v29 evidence (the hook's qm.log entries since the operation began, and the named cells the adapter reads)
// goes to qmrec.jsonl, a separate file. log.jsonl rows and the identity rows are built exactly as in exec_v22, so the
// run-4 comparison is over unchanged rows. An adapter without qmMark/qmRec (the T15 fake) writes no qmrec rows.
// plan_v16. Otherwise exec_v22.
// exec_v22 (T15 v28): relations_t15_v10; the session-checks row lists the BOUNDARY observations. Otherwise exec_v21.
// exec_v21 (T15 v27): the art frame hash and the run-4 regression's session rows and refresh bytes come from memory,
// not from reading work/out back. Otherwise exec_v20.
// exec_v20 (T15 v26): plan_v15; valueFrom may name a persistence session. Otherwise exec_v19.
// exec_v19 (T15 v25): plan_v14, relations_t15_v9. Otherwise exec_v18.
// exec_v18 (T15 v24): plan_v13. Otherwise exec_v17.
// exec_v17 (T15 v23): plan_v12; a seekTitle row records its delivery result (title, presses). Otherwise exec_v16.
// exec_v16 (T15 v22): plan_v11 and relations_t15_v8. Otherwise exec_v15.
// exec_v15 (T15 v21): plan_v10 and relations_t15_v7. Otherwise exec_v14.
// exec_v14 (T15 v20): plan_v9. Otherwise exec_v13.
// exec_v13 (T15 v19): expect_v3. Otherwise exec_v12.
// exec_v12 (T15 v18): plan_v8 and relations_t15_v6. Otherwise exec_v11.
// exec_v11 (T15 v17): plan_v7 and relations_t15_v5. Otherwise exec_v10.
// exec_v10 (T15 v16): plan_v6 and relations_t15_v4. Otherwise exec_v9.
// exec_v9 (T15 v15): plan_v5 and relations_t15_v3. Otherwise exec_v8.
// exec_v8 (T15 v14, code review run-20261125-141019-review corrections 1 and 2): plan_v4 and relations_t15_v2; every persistence AF-ON edge is judged
// for edge health; the run-4 comparison also compares the settle late-return rows of every accepted session.
// Otherwise exec_v7.
// Plan interpreter, v7 (T15 persistence stage; design v5 and decision-design-v5.md): plan_v3, expect_v2 and
// relations_t15_v1. Table operations with op.table.ns are judged and recorded in that session's own namespace (the
// accepted k1e and k2 references stay shared); a pose operation outside the table expects its pose's word; persistence
// sessions get their persistCheck relations, the per-store relation and the art trace; each persistence session's
// final NVRAM document is written, listed in the completion and bound into reproduction (row '#nvram'); the seed of
// nvramFrom is the earlier session's final document; session-level store and art comparisons run after the session;
// the identity plan in real mode compares the accepted sessions with the run-4 identity (env.run4).
// Plan interpreter, v6 (T13d v12: the recorder check is named refresh_v5). v5 (T13d v11: relations_v4). v3 (plan_v2; the active operation id and partial counters are logged on an exception,
// run-results review run-20261120-231437-review optional item). From v2 (code review run-20261120-221318-review
// corrections 3-5). EMULATOR-ONLY.
// v2: display plant/hold/seed relations hold the frame again (display_v5); display edges judge the redraw deadline
// from the sample times; every display session persists its full refresh record (windows, getter calls with returns
// and substitutions, outside calls with categories, orphans, timestamped samples) and the completion lists it.
// Runs plan data (plan_v1.mjs) through a session adapter (session_v1.mjs real, fake_v1.mjs fake). The adapter
// builds the gate with its private delivery functions; this module only sees { gate, observe }.
// Stops at the first failing operation. Returns the completion record the parent checks.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { V29_BOUNDARIES, expectedOps, expectedOpsFor, commitOps, commitOpsFor, sessionsOf, sessionsFor, table } from './plan_v16.mjs';
import { fileURLToPath } from 'node:url';
import { reproduce, rowKey, shapeProblems } from './expect_v3.mjs';
import { judgeAfonEdge, judgeArt, judgePersist, judgeStoreCompare, judgeStoreIfAny, namedCells } from './relations_t29_v1.mjs';
import { judgeV29 } from './relations_v29_v1.mjs';
import {
  AFON_PRESS_REFERENCE, createJudge, judgeDisplayEdge, judgeIdentityFrom, judgePoseWatch, judgeTableOp, judgeWriter,
} from './relations_v4.mjs';
import { writeIdentity } from './seal_v1.mjs';

const STEP = new Map(table.steps.map((s) => [s.id, s]));
const POSE_WORD = { landscape: 1, exif6: 2, exif8: 4 };
const sha256Of = (buf) => createHash('sha256').update(buf).digest('hex');
function loadFixtures() {
  const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
  const read = (n) => JSON.parse(fs.readFileSync(path.join(dir, n), 'utf8'));
  return { A: read('profile_a.json'), B: read('profile_b.json') };
}

// Run-4 regression (design v5 §5.6): the accepted sessions' identity rows, log observations and refresh files must
// equal the accepted run-4 identity's; only plan, freeze, seal and sourceMap.fields may differ.
export function compareRun4(judge, run4, now) {
  const ids = run4.sessions;
  const old = JSON.parse(fs.readFileSync(path.join(run4.dir, 'identity.json'), 'utf8'));
  const oldLog = fs.readFileSync(path.join(run4.dir, 'log.jsonl'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
  const pickLog = (r) => ({ pass: r.pass, problems: r.problems, commit: r.commit, settle: r.settle, before: r.before, after: r.after, ident: r.ident, relations: r.sourceMap ? r.sourceMap.relations : undefined });
  let rows = 0;
  for (const sid of ids) {
    for (const opId of now.opsOf(sid)) {
      const a = old.rows[rowKey(old.planSha, sid, opId)];
      const b = now.rows[rowKey(now.planSha, sid, opId)];
      rows += 1;
      if (!a || !b) { judge.fail('run4:' + sid + ':' + opId, 'row', 'run-4 identity row', !a ? 'run-4 row absent' : 'row absent'); continue; }
      const ok = JSON.stringify({ before: a.before, after: a.after, ident: a.ident }) === JSON.stringify({ before: b.before, after: b.after, ident: b.ident });
      if (!ok) judge.fail('run4:' + sid + ':' + opId, 'row', 'run-4 identity row (before, after, ident)', 'differs');
      const la = oldLog.find((r) => r.session === sid && r.id === opId);
      const lb = now.log.find((r) => r.session === sid && r.id === opId);
      if (!la || !lb || JSON.stringify(pickLog(la)) !== JSON.stringify(pickLog(lb))) judge.fail('run4:' + sid + ':' + opId, 'log', 'run-4 log row (observations, settle, relations)', !la || !lb ? 'absent' : 'differs');
    }
  }
  // Correction 2: the settle late-return observations of every accepted session (session JSONL), compared row by row.
  // v21 (tasks/T15-afon-persistence-stage/decision-run9.md): this run's rows come from memory (now.sessionLines); the child cannot read its own outputs.
  const late = (text) => text.split('\n').filter(Boolean).map((l) => JSON.parse(l))
    .filter((r) => r.step === 'settle-late-return').map((r) => ({ op: r.op, predicted: r.predicted, actual: r.actual, overNs: r.overNs, cap: r.cap }));
  for (const sid of ids) {
    const a = late(fs.readFileSync(path.join(run4.dir, 'session-' + sid + '.jsonl'), 'utf8'));
    const mine = now.sessionLines && now.sessionLines[sid];
    if (!Array.isArray(mine)) { judge.fail('run4:late-' + sid, 'late', 'this run\'s session JSONL rows (in memory)', 'absent'); continue; }
    const b = late(mine.join('\n'));
    const ok = JSON.stringify(a) === JSON.stringify(b);
    judge.result('run4:late-' + sid, 'late', 'run-4 settle-late-return rows (op, predicted, actual, overNs, cap)', ok, ok ? null : { run4: a.length, now: b.length, first: a.find((x, i) => JSON.stringify(x) !== JSON.stringify(b[i])) || b[a.length] || null });
  }
  for (const sid of run4.refresh) {
    const a = fs.readFileSync(path.join(run4.dir, 'refresh-' + sid + '.jsonl'));
    // v21 (tasks/T15-afon-persistence-stage/decision-run9.md): this run's refresh file bytes come from memory (now.refreshBufs).
    const b = now.refreshBufs && now.refreshBufs[sid];
    if (!Buffer.isBuffer(b)) { judge.fail('run4:refresh-' + sid, 'refresh', 'this run\'s refresh file (in memory)', 'absent'); continue; }
    judge.result('run4:refresh-' + sid, 'refresh', 'run-4 refresh file (byte-equal)', a.equals(b), a.equals(b) ? null : { got: sha256Of(b), want: sha256Of(a) });
  }
  judge.result('run4', 'rows', 'every accepted row compared', rows > 0, { rows });
  return rows;
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function compact(state) {
  if (!state) return null;
  return {
    screen: state.screen, poseWord: state.poseWord, flag: state.flag, owner: state.owner, subject: state.subject,
    target: state.target, halfTarget: state.halfTarget, readBank: state.readBank, edge: state.edge,
    frame: state.frame ? { boxes: state.frame.boxes, pixels: state.frame.pixels, n31: state.frame.n31, sha256: state.frame.sha256 } : null,
  };
}

function holdFields(judge, opId, before, after, fields) {
  for (const f of fields) judge.eq(opId, f, 'preserve', after, before ? before[f] : undefined);
}

function judgeOpRelation(judge, op, opId, before, after) {
  if (op.relation === 'plant') {
    const slots = before.slots.map((s) => ({ ...s }));
    const hit = slots.find((s) => s.key === op.setterKey && s.index === op.index);
    if (!hit) judge.fail(opId, 'slots', 'plant', 'no slot ' + op.setterKey.toString(16) + ':' + op.index);
    else hit.value = op.value;
    judge.eq(opId, 'slots', 'previous slots with one declared write (display_v5 plantExpect)', after, slots);
    holdFields(judge, opId, before, after, ['owner', 'flag', 'target', 'halfTarget', 'mirror71', 'frame']);
  } else if (op.relation === 'hold') {
    holdFields(judge, opId, before, after, ['slots', 'mirror71', 'flag', 'target', 'halfTarget', 'owner', 'frame']);
  } else if (op.relation === 'mirror-seed') {
    judge.eq(opId, 'mirror', 'literal:declared seed (display_v5 mirrorHeadExpect)', after, op.bytes, (s) => (s.mirror71 ? s.mirror71.slice(0, 55) : undefined));
    judge.eq(opId, 'mirrorTail', 'preserve', after, before.mirror71 ? before.mirror71.slice(55) : undefined, (s) => (s.mirror71 ? s.mirror71.slice(55) : undefined));
    holdFields(judge, opId, before, after, ['slots', 'owner', 'flag', 'target', 'halfTarget', 'frame']);
  } else if (op.relation) throw new Error('relation ' + op.relation);
}

export async function runPlan(env) {
  const { planName, mode, planSha, freezeSha, adapter, refs, outDir } = env;
  // v23: v29 sessions are real-only (the fake is a toy without the v29 records); fake and capture runs list them
  const realOnlySkipped = sessionsOf(planName).filter((s) => !sessionsFor(planName, mode).includes(s)).map((s) => s.id);
  const sessions = sessionsFor(planName, mode);
  const expectedHere = () => expectedOpsFor(planName, mode);
  const isIdentity = planName === 'identity';
  const logPath = path.join(outDir, 'log.jsonl');
  const logRows = [];
  const log = (row) => { fs.appendFileSync(logPath, JSON.stringify(row) + '\n'); logRows.push(row); };
  // v29: per-operation evidence, kept out of log.jsonl and the identity rows
  const qmrecPath = path.join(outDir, 'qmrec.jsonl');
  const qmrecRows = [];
  const qmrec = (row) => { fs.appendFileSync(qmrecPath, JSON.stringify(row) + '\n'); qmrecRows.push(row); };
  // v29: after-states of v29 ops, for v29Check refs (an earlier identity session, or an earlier op of this one)
  const v29States = {};
  const refState = (sid, opId) => (v29States[sid] && v29States[sid][opId]) || null;
  const v29Q = {};
  const refQ = (sid, opId) => (v29Q[sid] && v29Q[sid][opId]) || null;
  const sealedRows = isIdentity ? null : (env.identity && env.identity.rows);
  if (!isIdentity && !sealedRows) throw new Error('plan ' + planName + ' needs the sealed identity table');

  // Identity coverage before any session starts (design_v2 §5): one sealed row with identity per commit.
  if (!isIdentity) {
    const missing = [];
    for (const key of commitOpsFor(planName, mode)) {
      const [sid, ...rest] = key.split(':');
      const row = sealedRows[rowKey(planSha, sid, rest.join(':'))];
      if (!row || !row.ident) missing.push(key);
    }
    for (const key of expectedOpsFor(planName, mode)) {
      const [sid, ...rest] = key.split(':');
      if (!sealedRows[rowKey(planSha, sid, rest.join(':'))]) missing.push('state ' + key);
    }
    log({ id: 'identity-coverage', pass: missing.length === 0, missing });
    if (missing.length) throw new Error('identity coverage refused before any session: ' + missing.slice(0, 5).join(', ') + (missing.length > 5 ? ' (+' + (missing.length - 5) + ')' : ''));
  }

  const judge = createJudge();
  const rows = {};
  const executed = [];
  const recorded = { k1e: {}, k2: {}, candidate: {} };
  // T15
  const nsRecorded = {};
  const persistRec = {};
  const artTrace = {};
  // v21 (tasks/T15-afon-persistence-stage/decision-run9.md): what the child wrote and the run-4 regression compares, kept in memory.
  const sessionLines = {};
  const refreshBufs = {};
  const nvramDocs = {};
  const nvramList = [];
  // Fixtures are read in every mode (so the execution-derived freeze lists them) and used in real mode only: the toy
  // cannot produce the run-4 editor states, so fake runs leave the fixture relations unevaluated (never valid runs).
  const loadedFixtures = sessions.some((x) => x.persist) ? loadFixtures() : null;
  const fixtures = mode === 'real' ? loadedFixtures : null;
  const producers = {};
  const zone = { zk1e: {}, states: {} };
  let reproduced = 0;
  const recorder = [];
  let deliveries = 0;
  log({ id: 'plan', plan: planName, mode, planSha, freezeSha, pressReference: AFON_PRESS_REFERENCE, sessions: sessions.map((s) => s.id) });

  const presence = (sid, op) => {
    if (isIdentity) return { ok: true, problems: [] };
    const row = sealedRows[rowKey(planSha, sid, op.id)];
    if (!row) return { ok: false, problems: ['sealed table has no row ' + sid + ':' + op.id] };
    if (!row.ident) return { ok: false, problems: ['sealed row ' + sid + ':' + op.id + ' has no identity'] };
    return { ok: true, problems: [] };
  };

  for (const s of sessions) {
    await adapter.runSession(s, async ({ gate, observe }) => {
      let sdOn = false;
      for (const op of s.ops) {
        const key = rowKey(planSha, s.id, op.id);
        observe.markReads();
        if (observe.qmMark) observe.qmMark();
        if (op.refreshBefore) observe.hooksRefresh();
        if (op.watch) observe.armWatches(op.table.step);
        let value = op.value;
        if (op.valueFrom) {
          // v20 (tasks/T15-afon-persistence-stage/decision-run8.md): a valueFrom with a session reads that persistence session's recorded state.
          const st = op.valueFrom.session !== undefined ? (persistRec[op.valueFrom.session] || {})[op.valueFrom.op] : zone.states[op.valueFrom.op];
          if (!st) throw new Error(op.id + ' value source ' + (op.valueFrom.session !== undefined ? op.valueFrom.session + ':' : '') + op.valueFrom.op + ' not recorded');
          value = st.half[op.valueFrom.cell][op.valueFrom.index];
          if (typeof value !== 'number') throw new Error(op.id + ' value source cell');
        }
        let r;
        try {
          r = await gate.perform(op, value);
        } catch (error) {
          log({ id: op.id, session: s.id, pass: false, active: true, problems: [String(error && error.message ? error.message : error).split('\n')[0]], executedSoFar: executed.length, relationsSoFar: judge.out.length });
          throw error;
        }
        if (op.refreshAfter) observe.hooksRefresh();
        const problems = [...shapeProblems(r.before, 'before'), ...shapeProblems(r.after, 'after')];
        const sourceMap = { fields: {}, relations: [] };
        if (isIdentity) {
          rows[key] = { before: r.before, after: r.after, ident: r.ident };
          sourceMap.fields = 'recorded (identity pass)';
        } else {
          const rp = reproduce(sealedRows[key], r);
          problems.push(...rp.problems);
          sourceMap.fields = rp.fields;
          reproduced += 1;
        }
        const mark = judge.out.length;
        // v23 (T39): an R12 session expects Human (6) from its subjectFrom op (the op that sets it) on, 0 before it
        const sdWant = s.subjectFrom && (sdOn || op.id === s.subjectFrom) ? 6 : 0;
        judge.eq(op.id, 'subject', 'literal:' + sdWant + ' (0x1e71[0])', r.after, sdWant);
        if (s.subjectFrom && op.id === s.subjectFrom) sdOn = true;
        if (op.table) {
          const step = STEP.get(op.table.step);
          const { role, phase } = op.table;
          const view = op.table.ns ? { ...recorded, [role]: (nsRecorded[op.table.ns] ||= {}) } : recorded;
          judgeTableOp(judge, view, { opId: op.id, role, step, phase, before: r.before, after: r.after });
          if (r.commit && step.commit) {
            const upKey = step.action === 'key' && phase === 'up';
            const producerKey = upKey ? step.who[0] + ':' + step.id + '-up' : step.identityFrom;
            const ownKey = role + ':' + step.id + (upKey ? '-up' : '');
            if (producerKey !== ownKey && (phase === 'down' || step.action === 'edge' || upKey)) {
              judgeIdentityFrom(judge, op.id, r.ident, producers[producerKey], producerKey);
            }
          }
          view[role][step.id] = r.after;
          if (phase === 'down' && step.action === 'key') view[role][step.id + '-down'] = r.after;
          if (r.commit) producers[role + ':' + step.id + (step.action === 'key' && phase === 'up' ? '-up' : '')] = r.ident;
        }
        if (op.action === 'pose' && !op.table) judge.eq(op.id, 'poseWord', op.poseName === 'landscape' ? 'literal:1 (landscape)' : 'literal:' + POSE_WORD[op.poseName] + ' (' + op.poseName + ', pose.mjs index)', r.after, POSE_WORD[op.poseName]);
        if (s.persist) {
          const self = (persistRec[s.id] ||= {});
          judgeStoreIfAny(judge, op.id, r.before, r.after, s.linkRow ? undefined : false); // W3: no Position Link row, so every store is link false
          if (op.action === 'key' && op.key === 'afon') judgeAfonEdge(judge, op.id, r.after);
          if (op.persistCheck) judgePersist(judge, op.id, op.persistCheck, r.before, r.after, { self, recorded: persistRec, fixtures, result: r.result });
          self[op.id] = r.after;
        }
        if (op.watch) judgePoseWatch(judge, op.id, observe.poseWatch(op.table.step));
        if (op.linkCheck) {
          const links = [observe.readGetter(0x1db1, 0), observe.readGetter(0x1dc1, 0)];
          judge.result(op.id, 'links', 'literal:[1,1] (0x1db1, 0x1dc1 read back)', same(links, [1, 1]), same(links, [1, 1]) ? null : { got: links });
        }
        if (op.relation) judgeOpRelation(judge, op, op.id, r.before, r.after);
        if (op.display) judgeDisplayEdge(judge, op.id, op.display.job, op.display.edge, refs.display, r.before, r.after, (st) => st.frame, r.settle);
        if (op.zoneRef) {
          if (s.id === 'zk1e') zone.zk1e[op.zoneRef.zone + ':' + op.zoneRef.which] = r.after;
          else {
            const ref = zone.zk1e[op.zoneRef.zone + ':' + op.zoneRef.which];
            const src = 'ref:zk1e:' + op.zoneRef.zone + ':s1-' + (op.zoneRef.which === 'press' ? 'down' : 'up') + ':target';
            if (ref) judge.eq(op.id, 'target', src, r.after, ref.target);
            else if (sessions.some((x) => x.id === 'zk1e')) judge.fail(op.id, 'target', src, 'reference absent');
          }
        }
        if (s.id === 'zk1e') zone.states[op.id] = r.after;
        if (observe.qmRec) {
          const q = observe.qmRec(op);
          if (op.sdcafCheck) {
            const c = q.cells || {};
            // the harness bring-up (lever 1): the stills AF Mode commit writes 0xc021[0] / public 25 (T39 used lever 0 and index 2)
            const want = [['0xc021[0]', c.c021 && c.c021[0], 2], ['public 25', c.pub && c.pub[25], 1], ['0x1e71[0]', c.c1e71, 6], ['public 1712', c.pub && c.pub[1712], 6]];
            for (const [name, got, lit] of want) { const ok = got === lit; judge.result(op.id, 'sdcaf', 'literal:' + lit + ' (' + name + ', harness bring-up)', ok, { got }); }
          }
          (v29Q[s.id] ||= {})[op.id] = q;
          if (op.v29Check) for (const c of (Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check])) judgeV29(judge, op.id, c, r.before, r.after, q, refState, refQ, op);
          qmrec({ id: op.id, session: s.id, ...q });
        }
        if (s.v29) (v29States[s.id] ||= {})[op.id] = r.after;
        if (op.v29Check && !observe.qmRec) judge.fail(op.id, 'v29', 'qmrec', 'v29Check on an adapter without v29 records');
        const rels = judge.out.slice(mark);
        sourceMap.relations = rels.map((x) => ({ field: x.field, source: x.source }));
        for (const x of rels) if (!x.ok) problems.push('relation ' + x.field + ' [' + x.source + '] ' + JSON.stringify(x.detail));
        log({ id: op.id, session: s.id, pass: problems.length === 0, problems, commit: r.commit, sourceMap, settle: r.settle ? { t0: r.settle.t0, times: r.settle.times, boundNs: r.settle.boundNs } : null, before: compact(r.before), after: compact(r.after), ident: r.ident, ...(op.action === 'seekTitle' ? { result: r.result } : {}) });
        if (problems.length) throw new Error(s.id + ':' + op.id + ' ' + problems.slice(0, 4).join(' | '));
        if (op.shotAfter) {
          const shot = observe.shot(op.shotAfter);
          if (s.persist && op.persistCheck && op.persistCheck.kind === 'art') {
            const file = shot && shot.file;
            // v21 (tasks/T15-afon-persistence-stage/decision-run9.md): the frame hash comes from the shot itself; the child cannot read the PNG back.
            const hash = shot && typeof shot.frameSha256 === 'string' ? shot.frameSha256 : null;
            if (mode === 'real' && (!file || hash === null)) throw new Error(s.id + ':' + op.id + ' art shot without a file and a frame hash');
            (artTrace[s.id] ||= []).push({ op: op.id, named: namedCells(r.after), hash });
          }
        }
        executed.push(s.id + ':' + op.id);
      }
      if (s.writerCalls != null) {
        const mark = judge.out.length;
        judgeWriter(judge, s.id + '-writer-calls', observe.writerCount(), s.writerCalls);
        const bad = judge.out.slice(mark).filter((x) => !x.ok);
        log({ id: s.id + '-writer-calls', session: s.id, pass: bad.length === 0, problems: bad.map((x) => JSON.stringify(x.detail)) });
        if (bad.length) throw new Error(s.id + ' writer calls');
      }
      if (s.recorder) {
        const record = observe.refreshRecord();
        const lines = [
          ...record.windows.map((w) => JSON.stringify({ kind: 'window', ...w })),
          ...record.outside.map((c) => JSON.stringify({ kind: 'outside', ...c })),
          ...record.orphans.map((c) => JSON.stringify({ kind: 'orphan', ...c })),
          ...record.samples.map((x) => JSON.stringify({ kind: 'sample', t: x.t, sig: x.sig && x.sig.sha256 ? x.sig.sha256 : null })),
          ...(record.refusedReturns || []).map((x) => JSON.stringify({ kind: 'refusedReturn', ...x })),
        ];
        const counts = { windows: record.windows.length, outside: record.outside.length, orphans: record.orphans.length, samples: record.samples.length, calls: record.windows.reduce((n, w) => n + w.calls.length, 0) };
        lines.push(JSON.stringify({ kind: 'end', ...counts }));
        const buf = Buffer.from(lines.join('\n') + '\n');
        const file = 'refresh-' + s.id + '.jsonl';
        fs.writeFileSync(path.join(outDir, file), buf);
        refreshBufs[s.id] = buf;
        recorder.push({ session: s.id, file, bytes: buf.length, sha256: createHash('sha256').update(buf).digest('hex'), ...counts });
        const rec = observe.refreshProblems();
        const problems = [...rec.problems];
        if (!rec.windows) problems.push('no-refresh');
        if (!rec.calls) problems.push('no-getters');
        judge.result(s.id + '-refresh', 'recorder', 'refresh_v5 rules', problems.length === 0, problems.length ? problems : null);
        log({ id: s.id + '-refresh', session: s.id, pass: problems.length === 0, problems, windows: rec.windows, calls: rec.calls, outside: rec.outside });
        if (problems.length) throw new Error(s.id + ' recorder ' + problems.join(','));
      }
      deliveries += gate.deliveries();
    }, {
      presence, mode, refs, outDir,
      // T15: the seed is the earlier session's final document (validated order); the final document comes back here.
      nvramSeedFor: (spec) => {
        if (!spec.nvramFrom) return null;
        if (!nvramDocs[spec.nvramFrom]) throw new Error(spec.id + ' seed ' + spec.nvramFrom + ' was not recorded');
        return nvramDocs[spec.nvramFrom].doc;
      },
      onSessionLines: (spec, lines) => { sessionLines[spec.id] = lines; },
      onNvram: (spec, doc, seedSha256) => {
        const buf = Buffer.from(JSON.stringify(doc) + '\n');
        const file = 'nvram-' + spec.id + '.json';
        fs.writeFileSync(path.join(outDir, file), buf);
        nvramDocs[spec.id] = { doc, sha256: sha256Of(buf), seedSha256 };
        nvramList.push({ session: spec.id, file, bytes: buf.length, sha256: sha256Of(buf), seedSha256 });
      },
    });
    if (s.persist) {
      const got = nvramDocs[s.id];
      const key = rowKey(planSha, s.id, '#nvram');
      const mark = judge.out.length;
      if (!got) judge.fail(s.id + '-nvram', 'nvram', 'final NVRAM document', 'absent');
      else if (isIdentity) rows[key] = { nvram: { seed: got.seedSha256, final: got.sha256 } };
      else {
        const sealed = sealedRows[key];
        judge.result(s.id + '-nvram', 'nvram', 'sealed seed and final document hashes', !!sealed && sealed.nvram.seed === got.seedSha256 && sealed.nvram.final === got.sha256, { got: { seed: got.seedSha256, final: got.sha256 }, sealed: sealed ? sealed.nvram : null });
      }
      for (const a of s.after || []) {
        if (a.kind === 'storeCompare') judgeStoreCompare(judge, s.id + '-store-compare', got && got.doc, nvramDocs[a.with] && nvramDocs[a.with].doc, persistRec[s.id] && persistRec[s.id][a.op]);
        else if (a.kind === 'artCompare') judgeArt(judge, s.id + '-art-compare', artTrace[s.id], artTrace[a.with]);
        else judge.fail(s.id + '-after', 'after', 'kind', 'unknown ' + a.kind);
      }
      const bad = judge.out.slice(mark).filter((x) => !x.ok);
      // v22 (tasks/T15-afon-persistence-stage/decision-owner-art.md): the BOUNDARY observations are listed on the row.
      const boundaries = judge.out.slice(mark).filter((x) => x.field === 'art-boundary').map((x) => ({ op: x.op, source: x.source, detail: x.detail }));
      log({ id: s.id + '-session-checks', session: s.id, pass: bad.length === 0, problems: bad.map((x) => x.field + ' [' + x.source + '] ' + JSON.stringify(x.detail)), nvram: got ? { seed: got.seedSha256, final: got.sha256 } : null, ...(boundaries.length ? { boundaries } : {}) });
      if (bad.length) throw new Error(s.id + ' session checks ' + bad.slice(0, 3).map((x) => x.source).join(' | '));
    }
  }
  let run4Rows = null;
  if (isIdentity && env.run4) {
    const mark = judge.out.length;
    run4Rows = compareRun4(judge, env.run4, { rows, planSha, sessionLines, refreshBufs, log: logRows, opsOf: (sid) => sessions.find((x) => x.id === sid).ops.map((o) => o.id) });
    const bad = judge.out.slice(mark).filter((x) => !x.ok);
    log({ id: 'run4-regression', pass: bad.length === 0, rows: run4Rows, problems: bad.slice(0, 20).map((x) => x.op + ' ' + x.field + ' [' + x.source + '] ' + JSON.stringify(x.detail)) });
    if (bad.length) throw new Error('run-4 regression: ' + bad.length + ' differences, first ' + bad[0].op);
  }

  const failed = judge.out.filter((x) => !x.ok);
  let identity = null;
  if (isIdentity) identity = writeIdentity(outDir, { plan: 'identity', planSha, freezeSha, mode, pressReference: AFON_PRESS_REFERENCE, rows });
  const completion = {
    plan: planName, mode, planSha, freezeSha, pressReference: AFON_PRESS_REFERENCE,
    executed, expected: expectedHere().length, realOnlySkipped, deliveries,
    boundaries: sessions.some((s) => s.v29) ? [...V29_BOUNDARIES] : [],
    relations: { evaluated: judge.out.length, failed: failed.length },
    reproduction: { evaluated: reproduced },
    identity, recorder, nvram: nvramList, run4Rows, ok: failed.length === 0 && same(executed, expectedHere()),
  };
  log({ id: planName + '-done', pass: completion.ok, relations: completion.relations, reproduction: completion.reproduction });
  return completion;
}
