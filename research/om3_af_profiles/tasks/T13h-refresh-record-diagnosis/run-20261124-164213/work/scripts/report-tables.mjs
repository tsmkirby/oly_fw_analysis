// Compact tables for the diagnosis write-up. Reads the retained record and the T6-patched image.
import { createReadStream } from 'node:fs';
import fs from 'node:fs';
import readline from 'node:readline';
import { resolve } from 'node:path';

const IMAGE_BASE = 0x60021020;
const GETTER = 0x60063380;
const hex = (n) => '0x' + (n >>> 0).toString(16);
const rom = Buffer.from(fs.readFileSync('inputs/00_0100_50000020.decoded.bin'));
let patched = 0;
for (const row of fs.readFileSync('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv', 'utf8').trim().split(/\r?\n/).slice(1)) {
  const [o, , old, next] = row.split(',');
  const off = parseInt(o, 16);
  if (rom[off] !== parseInt(old, 16)) throw new Error('overlay mismatch at ' + o);
  rom[off] = parseInt(next, 16);
  patched += 1;
}
const LIB = new Map([
  [0x50002909, 'memcpy'], [0x50002a15, 'memset'], [0x60023fe6, 'malloc'],
  [0x60024018, 'free'], [0x50002900, 'core-id'],
]);
function classify(ra) {
  const o7 = (ra - 7) - IMAGE_BASE;
  if (o7 >= 0 && o7 + 7 <= rom.length && rom[o7] === 0xdd) {
    const target = (ra - 7 + rom.readInt32LE(o7 + 1)) >>> 0;
    return { form: 'CALL d32', at: (ra - 7) >>> 0, target, reaches: target === GETTER, bytes: rom.subarray(o7, o7 + 7).toString('hex') };
  }
  const o5 = (ra - 5) - IMAGE_BASE;
  if (o5 >= 0 && o5 + 5 <= rom.length && rom[o5] === 0xcd) {
    const target = (ra - 5 + rom.readInt16LE(o5 + 1)) >>> 0;
    return { form: 'CALL d16', at: (ra - 5) >>> 0, target, reaches: target === GETTER, bytes: rom.subarray(o5, o5 + 5).toString('hex') };
  }
  return { form: 'none', at: null, target: null, reaches: false, bytes: '' };
}
function nameOf(dec) {
  if (dec.reaches) return 'getter';
  if (dec.target != null && LIB.has(dec.target)) return LIB.get(dec.target);
  return 'other';
}

const br = JSON.parse(fs.readFileSync('work/out/breakdown.json', 'utf8'));
const edge = {};
for (const [lab, kinds] of Object.entries(br.orphanEdge)) {
  let getter = 0, spill = 0, spillNull = 0;
  for (const [k, row] of Object.entries(kinds)) {
    if (k === 'getter') getter += row.n;
    else { spill += row.n; spillNull += row.nulls; }
  }
  edge[lab] = { getter, spill, spillNull, total: getter + spill };
}

const subst = {};
for (const s of br.subst) {
  const id = (s.win ? 'window' : 'orphan') + ' ' + s.key + ' back ' + s.back + ' ret ' + s.ret;
  subst[id] = (subst[id] || 0) + 1;
}

const sites = ['0x6041a1fb', '0x6041935b', '0x60419360', '0x6041a202', '0x60a8f71c', '0x60a8f715'];
const decoded = {};
for (const s of ['0x6041a202', '0x60419360', '0x60a8f71c']) decoded[s] = classify(Number(s));
const at = {};
for (const s of [0x6041a1fb, 0x6041935b, 0x60a8f715]) {
  const o = s - IMAGE_BASE;
  at[hex(s)] = rom.subarray(o, o + 8).toString('hex');
}

const dispBacks = {};
const shared = new Map();
const windowOther = new Map();
const rl = readline.createInterface({ input: createReadStream(resolve('ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/refresh-disp-seed-a.jsonl')), crlfDelay: Infinity });
const DISP = new Set([0x1dd1, 0x1e01, 0x1e71]);
for await (const line of rl) {
  if (!line) continue;
  const row = JSON.parse(line);
  if (row.kind === 'window') {
    for (const c of row.calls) {
      const dec = classify(c.back >>> 0);
      const id = hex(c.back >>> 0);
      const g = shared.get(id) || { window: 0, orphan: 0, nulls: 0, kind: nameOf(dec), target: dec.target == null ? null : hex(dec.target) };
      g.window += 1;
      shared.set(id, g);
      if (nameOf(dec) === 'other') {
        const t = dec.target == null ? 'none' : hex(dec.target);
        const w = windowOther.get(t) || { n: 0, nulls: 0, backs: new Set() };
        w.n += 1;
        if (c.ret == null) w.nulls += 1;
        w.backs.add(id);
        windowOther.set(t, w);
      }
    }
  } else if (row.kind === 'orphan') {
    const dec = classify(row.back >>> 0);
    const id = hex(row.back >>> 0);
    const g = shared.get(id) || { window: 0, orphan: 0, nulls: 0, kind: nameOf(dec), target: dec.target == null ? null : hex(dec.target) };
    g.orphan += 1;
    if (row.ret == null) g.nulls += 1;
    shared.set(id, g);
    if (DISP.has(row.key >>> 0) && dec.reaches) {
      const k = hex(row.key >>> 0) + ' ' + id + ' index ' + (row.index >>> 0);
      dispBacks[k] = (dispBacks[k] || 0) + 1;
    }
  }
}
const sharedBoth = [...shared.entries()].filter(([, g]) => g.window > 0 && g.orphan > 0)
  .map(([back, g]) => ({ back, ...g }))
  .sort((a, b) => b.orphan - a.orphan);
const out = {
  patched,
  at,
  decoded,
  edge,
  subst,
  dispBacks,
  sharedBoth,
  windowOther: [...windowOther.entries()].map(([t, g]) => ({ target: t, n: g.n, nulls: g.nulls, backs: [...g.backs] })).sort((a, b) => b.n - a.n),
};
fs.writeFileSync('work/out/tables.json', JSON.stringify(out, null, 2));
const getterSum = Object.values(edge).reduce((n, e) => n + e.getter, 0);
console.log(JSON.stringify({ patched, at, decoded, edge, subst, dispBacks, getterSum, sharedBoth, windowOther: out.windowOther }, null, 2));
