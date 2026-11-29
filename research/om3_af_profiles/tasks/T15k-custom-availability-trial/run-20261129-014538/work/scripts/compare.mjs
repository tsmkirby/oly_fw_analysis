// Compare T15k samples with the T15j hooked replay. Starts no emulator session.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

function lines(path) {
  return readFileSync(path, 'utf8').trim().split(/\n/).filter(Boolean).map((line) => JSON.parse(line));
}
function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
const T15J = resolve('ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/hooked/samples.jsonl');
const jRows = lines(T15J);
const bRows = lines(resolve('work/out/trial-b/samples.jsonl'));
const aRows = lines(resolve('work/out/trial-a/samples.jsonl'));
const hRows = lines(resolve('work/out/hooked/samples.jsonl'));
const by = (rows) => new Map(rows.map((row) => [row.op, row]));
const jBy = by(jRows);
const bBy = by(bRows);
const aBy = by(aRows);
const hBy = by(hRows);

function viewDiff(left, right, fields) {
  const out = [];
  for (const field of fields) {
    const x = left && left.view ? left.view[field] : undefined;
    const y = right && right.view ? right.view[field] : undefined;
    if (!same(x, y)) out.push(field);
  }
  return out;
}

const earlier = [];
const overlap = [];
for (const row of bRows) {
  const j = jBy.get(row.op);
  if (!j) continue;
  const fields = viewDiff(j, row, ['screen', 'flag', 'live', 'land', 'record']);
  const item = { op: row.op, n: row.n, fields, error: row.error };
  overlap.push(item);
  if (row.op !== 'pbs-exit-enter' && !String(row.op).startsWith('pbs-exit-')) earlier.push(item);
}
const earlierDiffs = earlier.filter((row) => row.fields.length);
const overlapDiffs = overlap.filter((row) => row.fields.length);

const targetDiffs = [];
for (const row of bRows) {
  const h = hBy.get(row.op);
  if (!h) continue;
  const fields = viewDiff(h, row, ['screen', 'flag', 'live', 'land', 'record', 'target', 'halfTarget', 'avail', 'profile', 'cells', 'decoded']);
  if (fields.length) targetDiffs.push({ op: row.op, fields });
}

const aVsB = [];
for (const row of bRows) {
  const a = aBy.get(row.op);
  if (!a) continue;
  const fields = viewDiff(a, row, ['screen', 'flag', 'live', 'land', 'record', 'target', 'halfTarget', 'avail', 'decoded']);
  if (fields.length) aVsB.push({ op: row.op, fields });
}

function edge(rows) {
  return rows.filter((row) => row.op.startsWith('pbs-exit-') || row.op === 'pbs-presave').map((row) => ({
    op: row.op,
    screen: row.view.screen,
    liveZone: row.view.live.k99a1[0],
    liveKind: row.view.live.k84d1[0],
    livePos: row.view.live.k5962[0],
    liveCurrent: row.view.live.k88b2[0],
    mirror: row.view.land,
    avail5: row.view.avail.mirror[5],
    live5: row.view.avail.live[5],
    record: row.view.record,
    decoded: row.view.decoded,
    equalsB: row.view.recordEqualsEncodeB,
  }));
}

function focus(path) {
  const data = JSON.parse(readFileSync(path, 'utf8'));
  const slim = (row) => row && ({
    n: row.n, kind: row.kind, key: row.key, index: row.index, value: row.value,
    via: row.via, back: row.back, mode: row.mode, trial: row.trial, divertedFrom: row.divertedFrom, caller: row.caller,
  });
  return {
    call1476: slim(data.call1476),
    avail5: data.avail5.map(slim),
    zoneSetter: data.zoneSetter.map(slim),
    kindSetter: data.kindSetter.map(slim),
    dimSetter: data.dimSetter.map(slim),
    zoneCellSetter: data.zoneCellSetter.map(slim),
  };
}

function divertMismatch(path) {
  const rows = lines(path);
  const diverted = rows.filter((row) => row.trial === 'B');
  const mismatch = diverted.filter((row) => row.divertedFrom !== row.value);
  const byVia = {};
  for (const row of diverted) byVia[row.via] = (byVia[row.via] || 0) + 1;
  return {
    diverted: diverted.length,
    mismatch: mismatch.length,
    mismatchSample: mismatch.slice(0, 12).map((row) => ({
      n: row.n, op: row.op, index: row.index, divertedFrom: row.divertedFrom, value: row.value, via: row.via, back: row.back,
    })),
    via: byVia,
    indexes: diverted.reduce((m, row) => { m[row.index] = (m[row.index] || 0) + 1; return m; }, {}),
  };
}

const availB = JSON.parse(readFileSync(resolve('work/out/trial-b/availability.json'), 'utf8'));
const report = {
  t15jOps: jRows.length,
  hookedOps: hRows.length,
  trialAOps: aRows.length,
  trialBOps: bRows.length,
  t15jHasTarget: jRows.some((row) => row.view && Object.prototype.hasOwnProperty.call(row.view, 'target')),
  earlierCompared: earlier.length,
  earlierDiffs,
  overlapCompared: overlap.length,
  overlapDiffs,
  trialBVersusCleanHookedDiffs: targetDiffs,
  trialAVersusTrialBDiffs: aVsB,
  trialAEdges: edge(aRows),
  trialBEdges: edge(bRows),
  trialAFocus: focus(resolve('work/out/trial-a/up-focus.json')),
  trialBFocus: focus(resolve('work/out/trial-b/up-focus.json')),
  trialBDivertInWindow: divertMismatch(resolve('work/out/trial-b/traffic.jsonl')),
  trialBDivertSampleOutside: availB.divertSample.filter((row) => row.window === false).slice(0, 8),
  trialBDivertCount: availB.divertCount,
  trialBSetters: availB.setters.length,
};
writeFileSync(resolve('work/out/compare.json'), JSON.stringify(report, null, 2) + '\n');
process.stdout.write('earlier ' + earlier.length + ' diffs ' + earlierDiffs.length
  + ' overlap ' + overlap.length + ' overlapDiffs ' + overlapDiffs.length
  + ' vsClean ' + targetDiffs.length + ' aVsB ' + aVsB.length
  + ' divert ' + report.trialBDivertInWindow.diverted + ' mismatch ' + report.trialBDivertInWindow.mismatch + '\n');
