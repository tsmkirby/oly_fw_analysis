// Split retained calls into real getter calls and shared-finish spills.
import { createReadStream } from 'node:fs';
import fs from 'node:fs';
import readline from 'node:readline';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { OUTSIDE } = await import(pathToFileURL(resolve('ref/tasks/T13d-display-proof/run-20261124-161518/work/harness/refresh_v4.mjs')).href);
const IMAGE_BASE = 0x60021020;
const GETTER = 0x60063380;
const hex = (n) => '0x' + (n >>> 0).toString(16);
const rom = Buffer.from(fs.readFileSync('inputs/00_0100_50000020.decoded.bin'));
for (const row of fs.readFileSync('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv', 'utf8').trim().split(/\r?\n/).slice(1)) {
  const [o, , old, next] = row.split(',');
  const off = parseInt(o, 16);
  if (rom[off] !== parseInt(old, 16)) throw new Error('overlay mismatch');
  rom[off] = parseInt(next, 16);
}
const LIB = new Map([
  [0x50002909, 'memcpy'],
  [0x50002a15, 'memset'],
  [0x60023fe6, 'malloc'],
  [0x60024018, 'free'],
  [0x50002900, 'core-id'],
]);
function targetOf(ra) {
  const o = (ra - 7) - IMAGE_BASE;
  if (o >= 0 && o + 7 <= rom.length && rom[o] === 0xdd) {
    const target = (ra - 7 + rom.readInt32LE(o + 1)) >>> 0;
    return { form: 'CALL d32', target, reaches: target === GETTER };
  }
  const o5 = (ra - 5) - IMAGE_BASE;
  if (o5 >= 0 && o5 + 5 <= rom.length && rom[o5] === 0xcd) {
    const target = (ra - 5 + rom.readInt16LE(o5 + 1)) >>> 0;
    return { form: 'CALL d16', target, reaches: target === GETTER };
  }
  return { form: 'none', target: null, reaches: false };
}
function kindOf(dec) {
  if (dec.reaches) return 'getter';
  if (dec.target != null && LIB.has(dec.target)) return LIB.get(dec.target);
  return 'other';
}

const edges = [];
const logRl = readline.createInterface({ input: createReadStream(resolve('ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/log.jsonl')), crlfDelay: Infinity });
for await (const line of logRl) {
  if (!line) continue;
  const row = JSON.parse(line);
  if (row.session === 'disp-seed-a' && row.settle) {
    const times = row.settle.times;
    edges.push({ id: row.id, t0: row.settle.t0, tMax: Math.max(...times), n: times.length });
  }
}
function edgeLabel(t) {
  if (t < edges[0].t0) return 'before-' + edges[0].id + '-settle';
  for (let i = 0; i < edges.length; i++) {
    const e = edges[i];
    if (t >= e.t0 && t <= e.tMax) return 'settle:' + e.id;
    if (i + 1 < edges.length && t > e.tMax && t < edges[i + 1].t0) return 'gap:' + e.id + '..' + edges[i + 1].id;
  }
  return 'after-' + edges[edges.length - 1].id;
}

const tally = {};
function add(bucket, call, dec) {
  const k = kindOf(dec);
  if (!tally[bucket]) tally[bucket] = {};
  if (!tally[bucket][k]) tally[bucket][k] = { n: 0, nulls: 0 };
  tally[bucket][k].n += 1;
  if (call.ret == null) tally[bucket][k].nulls += 1;
}

const winRows = [];
const orphanEdge = {};
const disp = { getter: { n: 0, nulls: 0 }, other: { n: 0, nulls: 0 } };
const DISP = new Set([0x1dd1, 0x1e01, 0x1e71]);
const windowBacks = new Set();
const orphanBacks = new Map();
const subst = [];
const otherTargets = new Map();
let orphanTMin = Infinity;
let orphanTMax = -Infinity;
let realOrphanTriples = new Map();

const rl = readline.createInterface({ input: createReadStream(resolve('ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/refresh-disp-seed-a.jsonl')), crlfDelay: Infinity });
for await (const line of rl) {
  if (!line) continue;
  const row = JSON.parse(line);
  if (row.kind === 'window') {
    const nullGroups = new Map();
    const real = { n: 0, nulls: 0 };
    const spill = { n: 0, nulls: 0 };
    for (const c of row.calls) {
      const dec = targetOf(c.back >>> 0);
      const k = kindOf(dec);
      add('window', c, dec);
      add('window:' + row.id, c, dec);
      if (k === 'getter') { real.n += 1; if (c.ret == null) real.nulls += 1; windowBacks.add(c.back >>> 0); }
      else { spill.n += 1; if (c.ret == null) spill.nulls += 1; }
      if (c.ret == null) {
        const id = (LIB.get(dec.target) || hex(dec.target || 0)) + ' back ' + hex(c.back >>> 0) + ' key ' + hex(c.key >>> 0) + ' index ' + (c.index >>> 0);
        nullGroups.set(id, (nullGroups.get(id) || 0) + 1);
      }
      if (c.substituted) subst.push({ win: row.id, back: hex(c.back >>> 0), key: hex(c.key >>> 0), index: c.index, ret: c.ret, reaches: dec.reaches });
    }
    winRows.push({ id: row.id, phase: row.phase, t: row.tEntry, n: row.calls.length, nulls: row.calls.filter((c) => c.ret == null).length, real, spill, stamped: row.sampleT != null, closed: row.tEnd != null && !row.unclosed, span: row.tEnd - row.tEntry, nullGroups: [...nullGroups.entries()].sort((a, b) => b[1] - a[1]).map(([id, n]) => n + ' ' + id) });
  } else if (row.kind === 'orphan' || row.kind === 'outside') {
    const dec = targetOf(row.back >>> 0);
    add(row.kind, row, dec);
    if (row.kind === 'orphan') {
      if (row.t < orphanTMin) orphanTMin = row.t;
      if (row.t > orphanTMax) orphanTMax = row.t;
      const lab = edgeLabel(row.t);
      const k = kindOf(dec);
      if (!orphanEdge[lab]) orphanEdge[lab] = {};
      if (!orphanEdge[lab][k]) orphanEdge[lab][k] = { n: 0, nulls: 0 };
      orphanEdge[lab][k].n += 1;
      if (row.ret == null) orphanEdge[lab][k].nulls += 1;
      if (DISP.has(row.key >>> 0)) {
        const slot = dec.reaches ? disp.getter : disp.other;
        slot.n += 1;
        if (row.ret == null) slot.nulls += 1;
      }
      if (dec.reaches) {
        const id = hex(row.back >>> 0) + ',' + hex(row.key >>> 0) + ',' + (row.index >>> 0);
        realOrphanTriples.set(id, (realOrphanTriples.get(id) || 0) + 1);
        const b = orphanBacks.get(row.back >>> 0) || { n: 0, nulls: 0, inWindow: windowBacks.has(row.back >>> 0) };
        b.n += 1;
        if (row.ret == null) b.nulls += 1;
        orphanBacks.set(row.back >>> 0, b);
      } else if (row.ret == null && dec.target != null && !LIB.has(dec.target)) {
        const t = hex(dec.target);
        const g = otherTargets.get(t) || { n: 0, backs: new Set(), keys: new Map() };
        g.n += 1;
        g.backs.add(hex(row.back >>> 0));
        g.keys.set(hex(row.key >>> 0), (g.keys.get(hex(row.key >>> 0)) || 0) + 1);
        otherTargets.set(t, g);
      }
      if (row.substituted) subst.push({ win: null, back: hex(row.back >>> 0), key: hex(row.key >>> 0), index: row.index, ret: row.ret, reaches: dec.reaches });
    }
  }
}
// window backs were collected while scanning windows, which come first in the file. Re-scan orphan shared now that the set is complete.
let sharedReal = 0;
for (const [back, row] of orphanBacks) if (windowBacks.has(back)) sharedReal += row.n;

const realKeys = new Map();
for (const [id, n] of realOrphanTriples) {
  const key = id.split(',')[1];
  realKeys.set(key, (realKeys.get(key) || 0) + n);
}

const out = {
  OUTSIDE: [...OUTSIDE],
  tally,
  wins: winRows,
  orphanEdge,
  disp,
  subst,
  sharedRealOrphans: sharedReal,
  realOrphanBacks: orphanBacks.size,
  realOrphanTriples: realOrphanTriples.size,
  topRealKeys: [...realKeys.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15),
  otherTargets: [...otherTargets.entries()].map(([t, g]) => ({ target: t, n: g.n, backs: g.backs.size, topKeys: [...g.keys.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4) })),
  orphanT: [orphanTMin, orphanTMax],
  edges,
};
fs.writeFileSync('work/out/breakdown.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify({
  tally: out.tally,
  disp: out.disp,
  substN: subst.length,
  substWins: subst.filter((s) => s.win).length,
  sharedRealOrphans: sharedReal,
  realOrphanBacks: orphanBacks.size,
  realOrphanTriples: realOrphanTriples.size,
  topRealKeys: out.topRealKeys,
  otherTargets: out.otherTargets,
  orphanT: out.orphanT,
}, null, 2));
