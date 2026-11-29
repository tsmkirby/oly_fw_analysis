// Records-only alignment of T15l trial C Up down-edge getters with the T15j
// candidate control edit-open-down getters, up to the control's first
// position setter (0x5962[0] = 19, call 1843). Starts no emulator.
import { createReadStream, mkdirSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { resolve } from 'node:path';

const CTRL = resolve('ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/cand/traffic.jsonl');
const TRIAL = resolve('ref/tasks/T15l-custom-available-editor/run-20261129-025342/work/out/trial-c/traffic.jsonl');
const POS_KEY = 0x5962;
const WORK_KEY = 0x8b54;
const LAYOUT = new Set([0x99a1, 0x9a41, 0x5962, 0x1dd1, 0x84d1, 0x88b2, 0x90d1, 0x5a11, 0x1de1, 0x1df1]);

function hex(n) {
  if (n == null) return null;
  return '0x' + (n >>> 0).toString(16);
}
function sig(r) {
  return hex(r.key) + '[' + r.index + ']@' + hex(r.back);
}
async function load(path) {
  const rows = [];
  const rl = createInterface({ input: createReadStream(path), crlfDelay: Infinity });
  for await (const line of rl) {
    if (line) rows.push(JSON.parse(line));
  }
  return rows;
}

const ctrl = await load(CTRL);
const trial = await load(TRIAL);
const setter = ctrl.find((r) => r.kind === 'setter' && r.key === POS_KEY && r.index === 0 && r.value === 19);
if (!setter || setter.n !== 1843) throw new Error('position setter ' + JSON.stringify(setter && { n: setter.n, value: setter.value, back: setter.back }));
const earlier = ctrl.filter((r) => r.kind === 'setter' && r.key === POS_KEY && r.index === 0 && r.n < setter.n);

const ctrlWin = ctrl.filter((r) => r.n < setter.n);
const ctrlGet = ctrlWin.filter((r) => r.kind === 'getter');
const ctrlFw = ctrlGet.filter((r) => r.caller === 'firmware');
const trialUp = trial.filter((r) => r.op === 'pbs-exit-open-down');
const trialGet = trialUp.filter((r) => r.kind === 'getter');
const trialFw = trialGet.filter((r) => r.caller === 'firmware');

function pairPrefix(a, b) {
  const n = Math.min(a.length, b.length);
  let i = 0;
  const diffs = [];
  while (i < n && sig(a[i]) === sig(b[i])) {
    if (a[i].value !== b[i].value) diffs.push({ i, c: a[i], t: b[i] });
    i += 1;
  }
  return { matched: i, diffs, cNext: a[i] || null, tNext: b[i] || null };
}

function keySet(rows) {
  return [...new Set(rows.map((r) => r.key))].sort((x, y) => x - y);
}
function slotSet(rows) {
  return [...new Set(rows.map((r) => hex(r.key) + '[' + r.index + ']'))].sort();
}

const fw = pairPrefix(ctrlFw, trialFw);
const all = pairPrefix(ctrlGet, trialGet);

function classify(c, t) {
  const notes = [];
  if (t.via === 'mirror') notes.push('trial-c-mirror');
  if (c.via === 'passthrough' && t.via === 'passthrough') {
    if (c.key === WORK_KEY) notes.push('working-copy-0x8b54');
    else if (LAYOUT.has(c.key)) notes.push('passthrough-live-cell');
    else notes.push('passthrough-other');
  } else if (t.via === 'mirror' && c.via === 'passthrough') {
    notes.push('control-passthrough');
    if (c.key === WORK_KEY) notes.push('control-key-is-0x8b54');
    else if (LAYOUT.has(c.key)) notes.push('control-live-layout');
  } else {
    notes.push('via-c-' + c.via + '-t-' + t.via);
  }
  return notes;
}

function slim(r) {
  return {
    n: r.n, key: hex(r.key), index: r.index, value: r.value, via: r.via, back: hex(r.back),
    caller: r.caller, mode: r.mode,
  };
}

const fwDiffs = fw.diffs.map((d) => ({
  ord: d.i,
  control: slim(d.c),
  trialC: slim(d.t),
  class: classify(d.c, d.t),
}));

const cKeys = new Set(keySet(ctrlFw.slice(0, fw.matched)));
const tKeys = new Set(keySet(trialFw.slice(0, fw.matched)));
const onlyC = [...cKeys].filter((k) => !tKeys.has(k));
const onlyT = [...tKeys].filter((k) => !cKeys.has(k));

const cAll = new Set(keySet(ctrlFw));
const tAll = new Set(keySet(trialFw));
const restC = ctrlFw.slice(fw.matched, Math.min(ctrlFw.length, fw.matched + 12)).map(slim);
const restT = trialFw.slice(fw.matched, Math.min(trialFw.length, fw.matched + 12)).map(slim);

const bySlot = new Map();
for (const d of fwDiffs) {
  const id = d.control.key + '[' + d.control.index + ']';
  if (!bySlot.has(id)) bySlot.set(id, []);
  bySlot.get(id).push({
    ord: d.ord,
    controlValue: d.control.value,
    trialValue: d.trialC.value,
    controlVia: d.control.via,
    trialVia: d.trialC.via,
    controlBack: d.control.back,
    trialBack: d.trialC.back,
    controlN: d.control.n,
    trialN: d.trialC.n,
    class: d.class,
  });
}

const summary = {
  controlSetter: slim(setter),
  earlierPositionSetters: earlier.length,
  counts: {
    controlCallsBeforeSetter: ctrlWin.length,
    controlGettersBeforeSetter: ctrlGet.length,
    controlFirmwareGettersBeforeSetter: ctrlFw.length,
    trialUpCalls: trialUp.length,
    trialUpGetters: trialGet.length,
    trialUpFirmwareGetters: trialFw.length,
    firmwareSignaturePrefix: fw.matched,
    allGetterSignaturePrefix: all.matched,
    firmwareValueDiffsInPrefix: fw.diffs.length,
    allValueDiffsInPrefix: all.diffs.length,
  },
  divergence: {
    controlNext: fw.cNext ? slim(fw.cNext) : null,
    trialNext: fw.tNext ? slim(fw.tNext) : null,
  },
  differingSlots: Object.fromEntries(bySlot),
  keysOnlyInControlPrefix: onlyC.map(hex),
  keysOnlyInTrialPrefix: onlyT.map(hex),
  firmwareKeysBeforeSetter: keySet(ctrlFw).map(hex),
  firmwareKeysTrialUp: keySet(trialFw).map(hex),
  keysOnlyControlFullWindow: [...cAll].filter((k) => !tAll.has(k)).map(hex),
  keysOnlyTrialFullUp: [...tAll].filter((k) => !cAll.has(k)).map(hex),
  slotsOnlyControlWindow: slotSet(ctrlFw).filter((s) => !new Set(slotSet(trialFw)).has(s)),
  slotsOnlyTrialUp: slotSet(trialFw).filter((s) => !new Set(slotSet(ctrlFw)).has(s)),
  restControl: restC,
  restTrial: restT,
};

mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/q1-align.json'), JSON.stringify(summary, null, 2) + '\n');
process.stdout.write('fw prefix ' + fw.matched + '/' + ctrlFw.length + ' trialFw ' + trialFw.length + ' diffs ' + fw.diffs.length + ' allPrefix ' + all.matched + '\n');
process.stdout.write('slots ' + bySlot.size + '\n');
for (const [id, rows] of bySlot) {
  const vals = [...new Set(rows.map((r) => r.controlValue + ' vs ' + r.trialValue + ' ' + r.class.join('+')))];
  process.stdout.write(id + ' x' + rows.length + ' ' + vals.join(' | ') + '\n');
}
process.stdout.write('onlyC ' + summary.keysOnlyControlFullWindow.join(',') + '\n');
process.stdout.write('onlyT ' + summary.keysOnlyTrialFullUp.join(',') + '\n');
process.stdout.write('divC ' + JSON.stringify(summary.divergence.controlNext) + '\n');
process.stdout.write('divT ' + JSON.stringify(summary.divergence.trialNext) + '\n');

function countKey(rows, key) {
  const hits = rows.filter((r) => r.key === key);
  const slots = {};
  for (const r of hits) {
    const id = hex(r.key) + '[' + r.index + ']';
    if (!slots[id]) slots[id] = [];
    if (slots[id].length < 8) slots[id].push({ n: r.n, value: r.value, via: r.via, back: hex(r.back), mode: r.mode });
  }
  return { n: hits.length, slots };
}
const interesting = [0x8b54, 0x88b2, 0x90d1, 0x5a11, 0x5962, 0x99a1, 0x84d1, 0x1dd1, 0x4e8a, 0x4efa, 0x9a41, 0x1de1, 0x1df1];
for (const key of interesting) {
  const c = countKey(ctrlFw, key);
  const t = countKey(trialFw, key);
  process.stdout.write('KEY ' + hex(key) + ' ctrl ' + c.n + ' trial ' + t.n + '\n');
  if (c.n || t.n) {
    process.stdout.write('  C ' + JSON.stringify(c.slots) + '\n');
    process.stdout.write('  T ' + JSON.stringify(t.slots) + '\n');
  }
}

function resync(a, b, from, window) {
  const best = [];
  for (let skipC = 0; skipC <= window; skipC++) {
    for (let skipT = 0; skipT <= window; skipT++) {
      if (skipC === 0 && skipT === 0) continue;
      let k = 0;
      while (from + skipC + k < a.length && from + skipT + k < b.length && sig(a[from + skipC + k]) === sig(b[from + skipT + k])) k += 1;
      if (k > 30) best.push({ skipC, skipT, run: k });
    }
  }
  best.sort((x, y) => y.run - x.run);
  return best.slice(0, 8);
}
process.stdout.write('resync ' + JSON.stringify(resync(ctrlFw, trialFw, fw.matched, 40)) + '\n');

const ctrlAfter = ctrl.filter((r) => r.op === 'edit-open-down' && r.kind === 'getter' && r.caller === 'firmware' && r.n >= setter.n);
const afterKeys = new Set(keySet(ctrlAfter));
process.stdout.write('ctrlAfterSetter getters ' + ctrlAfter.length + ' keys ' + [...afterKeys].map(hex).join(',') + '\n');
process.stdout.write('4e8a after ' + ctrlAfter.filter((r) => r.key === 0x4e8a).length + ' 4efa after ' + ctrlAfter.filter((r) => r.key === 0x4efa).length + '\n');
process.stdout.write('8b54 after ' + ctrlAfter.filter((r) => r.key === 0x8b54).length + ' 88b2 after ' + ctrlAfter.filter((r) => r.key === 0x88b2).length + '\n');

const skipC = 1;
const run = 1554;
const c0 = fw.matched;
const t0 = fw.matched;
const aligned = [];
for (let k = 0; k < run; k++) {
  const c = ctrlFw[c0 + skipC + k];
  const t = trialFw[t0 + k];
  if (sig(c) !== sig(t)) throw new Error('resync broke at ' + k);
  if (c.value !== t.value) aligned.push({ k, c, t });
}
process.stdout.write('value diffs in resynced run ' + aligned.length + '\n');
const slot2 = new Map();
for (const d of aligned) {
  const id = hex(d.c.key) + '[' + d.c.index + ']';
  if (!slot2.has(id)) slot2.set(id, []);
  slot2.get(id).push(d);
}
for (const [id, rows] of slot2) {
  const uniq = [];
  const seen = new Set();
  for (const d of rows) {
    const rec = {
      ord: c0 + skipC + d.k,
      controlN: d.c.n,
      trialN: d.t.n,
      controlValue: d.c.value,
      trialValue: d.t.value,
      controlVia: d.c.via,
      trialVia: d.t.via,
      back: hex(d.c.back),
      trialBack: hex(d.t.back),
      modeC: d.c.mode,
      modeT: d.t.mode,
    };
    const key = JSON.stringify([rec.controlValue, rec.trialValue, rec.controlVia, rec.trialVia, rec.back, rec.trialBack]);
    if (seen.has(key)) continue;
    seen.add(key);
    uniq.push(rec);
  }
  process.stdout.write('DIFF ' + id + ' x' + rows.length + ' ' + JSON.stringify(uniq) + '\n');
}

const cTail = ctrlFw.slice(c0 + skipC + run);
const tTail = trialFw.slice(t0 + run);
process.stdout.write('tails ctrl ' + cTail.length + ' trial ' + tTail.length + '\n');
process.stdout.write('cTail ' + cTail.map((r) => r.n + ':' + hex(r.key) + '[' + r.index + ']=' + r.value + '@' + hex(r.back)).join(' | ') + '\n');
process.stdout.write('tTail ' + tTail.map((r) => r.n + ':' + hex(r.key) + '[' + r.index + ']=' + r.value + '@' + hex(r.back) + '/' + r.via).join(' | ') + '\n');

const skipped = ctrlFw[c0];
process.stdout.write('skipped control getter ' + JSON.stringify(slim(skipped)) + '\n');

function resync2(a, b, fromA, fromB, window) {
  const best = [];
  for (let skipC2 = 0; skipC2 <= window; skipC2++) {
    for (let skipT2 = 0; skipT2 <= window; skipT2++) {
      if (skipC2 === 0 && skipT2 === 0) continue;
      let k = 0;
      while (fromA + skipC2 + k < a.length && fromB + skipT2 + k < b.length && sig(a[fromA + skipC2 + k]) === sig(b[fromB + skipT2 + k])) k += 1;
      if (k > 5) best.push({ skipC: skipC2, skipT: skipT2, run: k });
    }
  }
  best.sort((x, y) => y.run - x.run);
  return best.slice(0, 6);
}
process.stdout.write('resync2 ' + JSON.stringify(resync2(ctrlFw, trialFw, c0 + skipC + run, t0 + run, 80)) + '\n');

const diffCalls = aligned.map((d) => ({
  key: hex(d.c.key),
  index: d.c.index,
  controlN: d.c.n,
  trialN: d.t.n,
  controlValue: d.c.value,
  trialValue: d.t.value,
  controlVia: d.c.via,
  trialVia: d.t.via,
  back: hex(d.c.back),
}));
const q1 = {
  control: 'T15j candidate control, edit-open-down, availability 1, no combined hook',
  trial: 'T15l trial C, pbs-exit-open-down, availability 1, combined hook, mirror 0x5a11[5] = 1',
  cutoff: { controlSetterN: setter.n, key: '0x5962', index: 0, value: 19, back: hex(setter.back) },
  alignment: {
    firmwareGettersBeforeSetter: ctrlFw.length,
    trialUpFirmwareGetters: trialFw.length,
    identicalPrefix: fw.matched,
    controlOnlyInsertion: slim(skipped),
    resyncedRun: run,
    paired: fw.matched + run,
    valueDiffsInPaired: aligned.length,
    controlUnmatchedTail: cTail.length,
    trialUnmatchedTail: tTail.length,
  },
  differingAnswers: diffCalls,
  keysOnlyInControlBeforeSetter: summary.keysOnlyControlFullWindow,
  keysOnlyInTrialUpEdge: summary.keysOnlyTrialFullUp,
};
writeFileSync(resolve('work/out/q1-align.json'), JSON.stringify(q1, null, 2) + '\n');
process.stdout.write('wrote q1-align diffs ' + diffCalls.length + '\n');
