// T13h: classify the retained disp-seed-a refresh record. Read-only.
// Records and harness modules are imported or read, never written.
import { createReadStream } from 'node:fs';
import fs from 'node:fs';
import readline from 'node:readline';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const HARNESS = resolve('ref/tasks/T13d-display-proof/run-20261124-161518/work/harness/refresh_v4.mjs');
const { OUTSIDE } = await import(pathToFileURL(HARNESS).href);

const IMAGE_BASE = 0x60021020;
const IMAGE_END = (IMAGE_BASE + 33554368) >>> 0;
const GETTER = 0x60063380;
const ENTRY = 0x61184dd6;
const FIRMWARE = [0x50000000, 0x70000000];
const DISP_KEYS = new Map([[0x1dd1, '0x1dd1'], [0x1e01, '0x1e01'], [0x1e71, '0x1e71']]);

// Permanent hooks installed for disp-seed-a (candidate, combined hook, recorder, page28 off).
// Addresses are runtime keys of l.hooks. STATIC from session_v2.mjs, afon_hooks_v7.mjs, refresh_v4.mjs.
const KNOWN_HOOKS = new Map([
  [0x6041931e, 'session value getter'],
  [0x6041937f, 'session afon setter'],
  [0x60419446, 'session mapped getter'],
  [0x60419696, 'session index getter'],
  [0x611f7f42, 'session face record'],
  [0x611c7785, 'session obs-611c7785'],
  [0x611c77a1, 'session obs-611c77a1'],
  [0x6006a8ab, 'obs-pose-issue'],
  [0x6007805e, 'obs-pose-publish'],
  [0x60a8f71f, 'obs-builder-converter'],
  [0x60a8f726, 'obs-builder-converter-back'],
  [0x60063380, 'getter hook'],
  [0x60063431, 'setter hook'],
  [0x6119af02, 'editor-copy hook'],
  [0x60a8f2be, 'obs-recon-entry'],
  [0x60a8f4c1, 'obs-recon-builder'],
  [0x60a8f647, 'obs-recon-ret'],
  [0x6041935b, 'display position/zone call'],
  [0x6041a1fb, 'display size call'],
  [0x61184dd6, 'obs-refresh-entry'],
]);

const hex = (n) => '0x' + (n >>> 0).toString(16);
const rom = fs.readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));

function off(runtime) {
  const o = (runtime >>> 0) - IMAGE_BASE;
  if (o < 0 || o >= rom.length) return null;
  return o;
}
function u8(runtime) {
  const o = off(runtime);
  return o === null ? null : rom[o];
}
function i32(runtime) {
  const o = off(runtime);
  if (o === null || o + 4 > rom.length) return null;
  return rom.readInt32LE(o);
}
function i16(runtime) {
  const o = off(runtime);
  if (o === null || o + 2 > rom.length) return null;
  return rom.readInt16LE(o);
}
function bytesAt(runtime, n) {
  const o = off(runtime);
  if (o === null) return null;
  return Buffer.from(rom.subarray(o, Math.min(rom.length, o + n))).toString('hex');
}

function callForm(ra) {
  const forms = [];
  if (u8(ra - 7) === 0xdd && i32(ra - 6) !== null) {
    const disp = i32(ra - 6);
    const target = (ra - 7 + disp) >>> 0;
    forms.push({ form: 'CALL d32', len: 7, callAt: (ra - 7) >>> 0, target, bytes: bytesAt(ra - 7, 7) });
  }
  if (u8(ra - 5) === 0xcd && i16(ra - 4) !== null) {
    const disp = i16(ra - 4);
    const target = (ra - 5 + disp) >>> 0;
    forms.push({ form: 'CALL d16', len: 5, callAt: (ra - 5) >>> 0, target, bytes: bytesAt(ra - 5, 5) });
  }
  if (u8(ra - 6) === 0xfc && u8(ra - 5) === 0xff && i32(ra - 4) !== null) {
    const disp = i32(ra - 4);
    const target = (ra - 6 + disp) >>> 0;
    forms.push({ form: 'calls d32', len: 6, callAt: (ra - 6) >>> 0, target, bytes: bytesAt(ra - 6, 6) });
  }
  if (u8(ra - 2) === 0xf0) {
    const p = u8(ra - 1);
    if (p >= 0xf0 && p <= 0xf3) {
      forms.push({ form: 'calls (An)', len: 2, callAt: (ra - 2) >>> 0, target: null, reg: p & 3, bytes: bytesAt(ra - 2, 2) });
    }
  }
  return forms;
}

function followJmp(target, limit = 8) {
  const chain = [];
  let pc = target >>> 0;
  for (let i = 0; i < limit; i++) {
    if (pc === GETTER) return { reached: true, chain };
    const op = u8(pc);
    if (op === null) return { reached: false, chain, stop: 'unmapped' };
    if (op === 0xcc && i16(pc + 1) !== null) {
      const disp = i16(pc + 1);
      const next = (pc + disp) >>> 0;
      chain.push({ at: pc, form: 'jmp d16', target: next, bytes: bytesAt(pc, 3) });
      pc = next;
      continue;
    }
    if (op === 0xdc && i32(pc + 1) !== null) {
      const disp = i32(pc + 1);
      const next = (pc + disp) >>> 0;
      chain.push({ at: pc, form: 'jmp d32', target: next, bytes: bytesAt(pc, 5) });
      pc = next;
      continue;
    }
    if (op === 0xca) {
      const disp = (u8(pc + 1) << 24) >> 24;
      const next = (pc + disp) >>> 0;
      chain.push({ at: pc, form: 'jmp d8', target: next, bytes: bytesAt(pc, 2) });
      pc = next;
      continue;
    }
    return { reached: pc === GETTER, chain, stop: 'not-jmp', at: pc, bytes: bytesAt(pc, 8) };
  }
  return { reached: pc === GETTER, chain, stop: 'limit' };
}

function decodeSite(ra) {
  const forms = callForm(ra);
  const direct = forms.find((f) => f.target === GETTER);
  if (direct) return { ...direct, reaches: true, via: 'direct', forms: forms.map((f) => f.form) };
  const callable = forms.find((f) => f.target != null);
  if (callable) {
    const via = followJmp(callable.target);
    return { ...callable, reaches: via.reached, via: via.reached ? 'jmp-thunk' : 'other-target', thunk: via, forms: forms.map((f) => f.form) };
  }
  const indirect = forms.find((f) => f.form === 'calls (An)');
  if (indirect) return { ...indirect, reaches: false, via: 'indirect', forms: forms.map((f) => f.form) };
  return { form: 'none', len: 0, callAt: null, target: null, bytes: bytesAt(ra - 8, 8), reaches: false, via: 'not-a-call', forms: [] };
}

function scanCallsTo(target) {
  const rets = [];
  for (let o = 0; o + 7 <= rom.length; o++) {
    const pc = (IMAGE_BASE + o) >>> 0;
    if (rom[o] === 0xdd) {
      const disp = rom.readInt32LE(o + 1);
      if (((pc + disp) >>> 0) === target) rets.push((pc + 7) >>> 0);
    } else if (rom[o] === 0xcd && o + 5 <= rom.length) {
      const disp = rom.readInt16LE(o + 1);
      if (((pc + disp) >>> 0) === target) rets.push((pc + 5) >>> 0);
    } else if (rom[o] === 0xfc && rom[o + 1] === 0xff && o + 6 <= rom.length) {
      const disp = rom.readInt32LE(o + 2);
      if (((pc + disp) >>> 0) === target) rets.push((pc + 6) >>> 0);
    }
  }
  return rets;
}

const getterRets = new Set(scanCallsTo(GETTER));
const refreshRets = scanCallsTo(ENTRY);

const windows = [];
const orphans = [];
const outside = [];
const samples = [];
const refused = [];
const kinds = {};
let endRow = null;

const recPath = resolve('ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/refresh-disp-seed-a.jsonl');
const rl = readline.createInterface({ input: createReadStream(recPath), crlfDelay: Infinity });
for await (const line of rl) {
  if (!line) continue;
  const row = JSON.parse(line);
  kinds[row.kind] = (kinds[row.kind] || 0) + 1;
  if (row.kind === 'window') windows.push(row);
  else if (row.kind === 'orphan') orphans.push(row);
  else if (row.kind === 'outside') outside.push(row);
  else if (row.kind === 'sample') samples.push(row);
  else if (row.kind === 'refusedReturn') refused.push(row);
  else if (row.kind === 'end') endRow = row;
}

function problemsOf() {
  const out = [];
  let cur = null;
  for (const win of windows) {
    if (cur) out.push('unclosed-current-replay');
    if (win.unclosed || win.tEnd == null) out.push('unclosed ' + win.id);
    if (win.tEnd != null && win.sampleT == null) out.push('unstamped ' + win.id);
    for (const call of win.calls) if (call.ret == null) out.push('null ' + win.id);
  }
  for (const call of orphans) {
    out.push('orphan');
    if (call.ret == null) out.push('null-orphan');
  }
  for (const call of outside) if (call.ret == null) out.push('null-outside');
  const hist = {};
  for (const p of out) hist[p] = (hist[p] || 0) + 1;
  return { total: out.length, hist };
}

const prob = problemsOf();

function bump(map, key, retNull) {
  let row = map.get(key);
  if (!row) map.set(key, row = { n: 0, nulls: 0 });
  row.n += 1;
  if (retNull) row.nulls += 1;
  return row;
}

const siteCalls = new Map();
let seq = 0;
function noteCall(call, cls, winId) {
  const back = call.back >>> 0;
  const retNull = call.ret == null;
  const item = {
    seq: seq++, cls, win: winId, t: call.t, key: call.key >>> 0, index: call.index >>> 0,
    back, retNull, pending: !!call.pending, substituted: !!call.substituted,
    category: call.category || null,
  };
  let list = siteCalls.get(back);
  if (!list) siteCalls.set(back, list = []);
  list.push(item);
  return item;
}

for (const win of windows) for (const call of win.calls) noteCall(call, 'window', win.id);
for (const call of outside) noteCall(call, 'outside', null);
for (const call of orphans) noteCall(call, 'orphan', null);

function classifyNulls(list) {
  const pending = list.filter((c) => c.pending);
  const filledIdx = [];
  pending.forEach((c, i) => { if (!c.retNull) filledIdx.push(i); });
  const lastFill = filledIdx.length ? filledIdx[filledIdx.length - 1] : -1;
  let aOneshot = 0;
  let aOtherTemporary = 0;
  let trailing = 0;
  let stuckCandidate = 0;
  pending.forEach((c, i) => {
    if (!c.retNull) return;
    const laterFill = i < lastFill;
    if (!laterFill) {
      trailing += 1;
      c.nullClass = 'trailing';
      return;
    }
    const earlierPending = i > 0;
    if (earlierPending) {
      aOneshot += 1;
      c.nullClass = 'a-oneshot';
    } else {
      aOtherTemporary += 1;
      c.nullClass = 'a-other-temporary';
    }
  });
  if (trailing > 0) stuckCandidate = 1;
  return {
    pending: pending.length,
    filled: filledIdx.length,
    nulls: pending.filter((c) => c.retNull).length,
    knownAtEntry: list.filter((c) => !c.pending).length,
    aOneshot, aOtherTemporary, trailing, stuckCandidate,
    firstPendingNull: pending.length ? pending[0].retNull : null,
  };
}

const siteSummary = [];
for (const [back, list] of siteCalls) {
  const dec = decodeSite(back);
  const cls = classifyNulls(list);
  const byClass = { window: { n: 0, nulls: 0 }, outside: { n: 0, nulls: 0 }, orphan: { n: 0, nulls: 0 } };
  const keys = new Map();
  let tMin = Infinity;
  let tMax = -Infinity;
  let subst = 0;
  for (const c of list) {
    byClass[c.cls].n += 1;
    if (c.retNull) byClass[c.cls].nulls += 1;
    if (c.substituted) subst += 1;
    if (c.t < tMin) tMin = c.t;
    if (c.t > tMax) tMax = c.t;
    const k = bump(keys, c.key, c.retNull);
    k.index = k.index || new Map();
    bump(k.index, c.index, c.retNull);
  }
  const bursts = new Map();
  for (const c of list) {
    if (!c.pending) continue;
    const id = String(c.t);
    let b = bursts.get(id);
    if (!b) bursts.set(id, b = { t: c.t, n: 0, filled: 0, nulls: 0 });
    b.n += 1;
    if (c.retNull) b.nulls += 1;
    else b.filled += 1;
  }
  let burstAllFilled = 0; let burstAllNull = 0; let burstMixed = 0; let burstN = 0;
  for (const b of bursts.values()) {
    burstN += 1;
    if (b.nulls === 0) burstAllFilled += 1;
    else if (b.filled === 0) burstAllNull += 1;
    else burstMixed += 1;
  }
  siteSummary.push({
    back: hex(back),
    knownHook: KNOWN_HOOKS.get(back) || null,
    inStaticGetterRets: getterRets.has(back),
    n: list.length,
    ...cls,
    byClass,
    subst,
    tMin, tMax,
    burstN, burstAllFilled, burstAllNull, burstMixed,
    call: {
      form: dec.form, via: dec.via, reaches: dec.reaches, target: dec.target == null ? null : hex(dec.target),
      callAt: dec.callAt == null ? null : hex(dec.callAt), bytes: dec.bytes, thunkStop: dec.thunk ? dec.thunk.stop : null,
    },
    keys: [...keys.entries()].map(([key, row]) => ({
      key: hex(key), n: row.n, nulls: row.nulls,
      indexes: [...row.index.entries()].map(([index, ir]) => ({ index, n: ir.n, nulls: ir.nulls })),
    })).sort((a, b) => b.n - a.n),
  });
}
siteSummary.sort((a, b) => b.n - a.n);

const winOut = windows.map((win) => {
  const nulls = win.calls.filter((c) => c.ret == null);
  const subst = win.calls.filter((c) => c.substituted);
  const groups = new Map();
  for (const c of nulls) {
    const id = hex(c.back >>> 0) + ' key ' + hex(c.key >>> 0) + ' index ' + (c.index >>> 0);
    groups.set(id, (groups.get(id) || 0) + 1);
  }
  const substGroups = new Map();
  for (const c of subst) {
    const id = hex(c.back >>> 0) + ' key ' + hex(c.key >>> 0) + ' idx ' + (c.index >>> 0) + ' ret ' + c.ret;
    substGroups.set(id, (substGroups.get(id) || 0) + 1);
  }
  return {
    id: win.id, tEntry: win.tEntry, tEnd: win.tEnd, unclosed: !!win.unclosed, sampleT: win.sampleT,
    phase: win.phase, sig: win.sig && win.sig.sha256 ? win.sig.sha256 : win.sig,
    n: win.calls.length, nulls: nulls.length,
    withRet: win.calls.length - nulls.length,
    subst: subst.length,
    substRetPresent: subst.filter((c) => c.ret != null).length,
    substRetNull: subst.filter((c) => c.ret == null).length,
    nullGroups: [...groups.entries()].map(([id, n]) => ({ id, n })).sort((a, b) => b.n - a.n),
    substGroups: [...substGroups.entries()].map(([id, n]) => ({ id, n })).sort((a, b) => b.n - a.n),
  };
});

const outsideByCat = {};
for (const c of outside) {
  const cat = c.category || '(none)';
  if (!outsideByCat[cat]) outsideByCat[cat] = { n: 0, nulls: 0, tMin: Infinity, tMax: -Infinity, inOutsideSet: OUTSIDE.has(cat) };
  const row = outsideByCat[cat];
  row.n += 1;
  if (c.ret == null) row.nulls += 1;
  if (c.t < row.tMin) row.tMin = c.t;
  if (c.t > row.tMax) row.tMax = c.t;
}

const windowBacks = new Set();
for (const win of windows) for (const c of win.calls) windowBacks.add(c.back >>> 0);

const orphanTriples = new Map();
const orphanBacks = new Map();
const orphanKeys = new Map();
let orphanTMin = Infinity; let orphanTMax = -Infinity;
let orphanDisp = { n: 0, nulls: 0, byKey: {} };
let orphanShared = 0; let orphanSharedNull = 0;
const sharedBackSet = new Set();
for (const c of orphans) {
  const back = c.back >>> 0;
  const key = c.key >>> 0;
  const index = c.index >>> 0;
  const id = hex(back) + ',' + hex(key) + ',' + index;
  let row = orphanTriples.get(id);
  if (!row) orphanTriples.set(id, row = { back: hex(back), key: hex(key), index, n: 0, nulls: 0, tMin: c.t, tMax: c.t });
  row.n += 1;
  if (c.ret == null) row.nulls += 1;
  if (c.t < row.tMin) row.tMin = c.t;
  if (c.t > row.tMax) row.tMax = c.t;
  bump(orphanBacks, back, c.ret == null);
  bump(orphanKeys, key, c.ret == null);
  if (c.t < orphanTMin) orphanTMin = c.t;
  if (c.t > orphanTMax) orphanTMax = c.t;
  if (DISP_KEYS.has(key)) {
    orphanDisp.n += 1;
    if (c.ret == null) orphanDisp.nulls += 1;
    const name = DISP_KEYS.get(key);
    if (!orphanDisp.byKey[name]) orphanDisp.byKey[name] = { n: 0, nulls: 0, indexes: {} };
    orphanDisp.byKey[name].n += 1;
    if (c.ret == null) orphanDisp.byKey[name].nulls += 1;
    const ix = orphanDisp.byKey[name].indexes;
    ix[index] = (ix[index] || 0) + 1;
  }
  if (windowBacks.has(back)) {
    orphanShared += 1;
    if (c.ret == null) orphanSharedNull += 1;
    sharedBackSet.add(back);
  }
}

const edges = [];
const logPath = resolve('ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/log.jsonl');
const logRl = readline.createInterface({ input: createReadStream(logPath), crlfDelay: Infinity });
const logOps = [];
for await (const line of logRl) {
  if (!line) continue;
  const row = JSON.parse(line);
  if (row.session !== 'disp-seed-a') continue;
  const settle = row.settle;
  const times = settle && Array.isArray(settle.times) ? settle.times : null;
  const op = {
    id: row.id, pass: row.pass, windows: row.windows, calls: row.calls, outside: row.outside,
    t0: settle ? settle.t0 : null,
    boundNs: settle ? settle.boundNs : null,
    nTimes: times ? times.length : 0,
    tMin: times && times.length ? Math.min(...times) : null,
    tMax: times && times.length ? Math.max(...times) : null,
  };
  logOps.push(op);
  if (settle) edges.push(op);
}

function placeWindow(t) {
  let before = 0; let after = 0; let coincident = []; let inside = []; let between = null;
  const sorted = windows.map((w, i) => ({ i, id: w.id, a: w.tEntry, b: w.tEnd }));
  for (const w of sorted) {
    if (w.b != null && t > w.a && t < w.b) inside.push(w.id);
    if (t === w.a || t === w.b) coincident.push(w.id);
  }
  if (sorted.length && t < sorted[0].a) before = 1;
  if (sorted.length && sorted[sorted.length - 1].b != null && t > sorted[sorted.length - 1].b) after = 1;
  for (let i = 0; i + 1 < sorted.length; i++) {
    const left = sorted[i].b;
    const right = sorted[i + 1].a;
    if (left != null && t > left && t < right) between = sorted[i].id + '|' + sorted[i + 1].id;
  }
  return { before, after, coincident, inside, between };
}

const place = {
  beforeFirst: 0, afterLast: 0, coincident: 0, strictlyInside: 0, between: 0, onEdgeEqualOnly: 0,
};
const betweenHist = new Map();
const coincidentHist = new Map();
for (const c of orphans) {
  const p = placeWindow(c.t);
  if (p.before) place.beforeFirst += 1;
  if (p.after) place.afterLast += 1;
  if (p.inside.length) place.strictlyInside += 1;
  if (p.coincident.length && !p.inside.length) {
    place.coincident += 1;
    const id = p.coincident.join('+');
    coincidentHist.set(id, (coincidentHist.get(id) || 0) + 1);
  }
  if (p.between) {
    place.between += 1;
    betweenHist.set(p.between, (betweenHist.get(p.between) || 0) + 1);
  }
}

const edgePlace = {};
function edgeLabel(t) {
  if (!edges.length) return 'no-edges';
  if (t < edges[0].t0) return 'before-' + edges[0].id + '-settle';
  for (let i = 0; i < edges.length; i++) {
    const e = edges[i];
    if (t >= e.t0 && t <= e.tMax) return 'settle:' + e.id;
    if (i + 1 < edges.length && t > e.tMax && t < edges[i + 1].t0) return 'gap:' + e.id + '..' + edges[i + 1].id;
  }
  if (t > edges[edges.length - 1].tMax) return 'after-' + edges[edges.length - 1].id + '-settle';
  return 'unplaced';
}
for (const c of orphans) {
  const lab = edgeLabel(c.t);
  if (!edgePlace[lab]) edgePlace[lab] = { n: 0, nulls: 0, disp: 0, shared: 0 };
  edgePlace[lab].n += 1;
  if (c.ret == null) edgePlace[lab].nulls += 1;
  if (DISP_KEYS.has(c.key >>> 0)) edgePlace[lab].disp += 1;
  if (windowBacks.has(c.back >>> 0)) edgePlace[lab].shared += 1;
}

const reach = { backs: siteSummary.length, reaches: 0, not: [] };
for (const s of siteSummary) {
  if (s.call.reaches) reach.reaches += 1;
  else reach.not.push({ back: s.back, n: s.n, call: s.call });
}
const orphanReach = { backs: 0, reaches: 0, records: 0, recordsReach: 0, not: [] };
for (const [back, row] of orphanBacks) {
  const dec = decodeSite(back);
  orphanReach.backs += 1;
  orphanReach.records += row.n;
  if (dec.reaches) {
    orphanReach.reaches += 1;
    orphanReach.recordsReach += row.n;
  } else orphanReach.not.push({ back: hex(back), n: row.n, call: { form: dec.form, via: dec.via, target: dec.target == null ? null : hex(dec.target), bytes: dec.bytes } });
}

function causeTotals() {
  const out = { aOneshot: 0, aOtherTemporary: 0, trailing: 0, knownHookNulls: 0, byClass: {} };
  for (const s of siteSummary) {
    out.aOneshot += s.aOneshot;
    out.aOtherTemporary += s.aOtherTemporary;
    out.trailing += s.trailing;
    if (s.knownHook) out.knownHookNulls += s.nulls;
    for (const cls of ['window', 'outside', 'orphan']) {
      if (!out.byClass[cls]) out.byClass[cls] = { n: 0, nulls: 0 };
      out.byClass[cls].n += s.byClass[cls].n;
      out.byClass[cls].nulls += s.byClass[cls].nulls;
    }
  }
  return out;
}

const nullSites = siteSummary.filter((s) => s.nulls > 0).map((s) => ({
  back: s.back, knownHook: s.knownHook, n: s.n, pending: s.pending, filled: s.filled, nulls: s.nulls,
  aOneshot: s.aOneshot, aOtherTemporary: s.aOtherTemporary, trailing: s.trailing,
  byClass: s.byClass, burstN: s.burstN, burstAllFilled: s.burstAllFilled, burstAllNull: s.burstAllNull, burstMixed: s.burstMixed,
  call: s.call, inStaticGetterRets: s.inStaticGetterRets,
  nullKeys: s.keys.filter((k) => k.nulls > 0),
}));

const rangeMiss = [];
for (const s of siteSummary) {
  const b = Number(s.back);
  if (b < FIRMWARE[0] || b >= FIRMWARE[1]) rangeMiss.push(s.back);
}

const substAll = { n: 0, retPresent: 0, retNull: 0, inWindow: 0, inWindowRet: 0, outside: 0, orphan: 0 };
for (const list of siteCalls.values()) for (const c of list) {
  if (!c.substituted) continue;
  substAll.n += 1;
  if (c.retNull) substAll.retNull += 1;
  else substAll.retPresent += 1;
  substAll[c.cls] += 1;
  if (c.cls === 'window' && !c.retNull) substAll.inWindowRet += 1;
}

const sampleTs = samples.map((s) => s.t);
const winIntervals = windows.map((w) => ({ id: w.id, tEntry: w.tEntry, tEnd: w.tEnd, closed: w.tEnd != null && !w.unclosed, stamped: w.sampleT != null, span: w.tEnd == null ? null : w.tEnd - w.tEntry }));

const summary = {
  outsideSet: [...OUTSIDE],
  kinds,
  endRow,
  refused: refused.length,
  refusedRows: refused,
  problems: { total: prob.total, unclosed: Object.keys(prob.hist).filter((k) => k.startsWith('unclosed')).reduce((n, k) => n + prob.hist[k], 0), unstamped: Object.keys(prob.hist).filter((k) => k.startsWith('unstamped')).reduce((n, k) => n + prob.hist[k], 0) },
  problemHist: prob.hist,
  windows: winOut,
  windowSpans: {
    n: windows.length,
    allClosed: windows.every((w) => w.tEnd != null && !w.unclosed),
    allStamped: windows.every((w) => w.sampleT != null),
    equalSpan: windows.filter((w) => w.tEnd === w.tEntry).length,
    phases: [...new Set(windows.map((w) => w.phase))],
  },
  outsideByCat,
  orphans: {
    n: orphans.length,
    nulls: orphans.filter((c) => c.ret == null).length,
    distinctBack: orphanBacks.size,
    distinctKey: orphanKeys.size,
    distinctTriple: orphanTriples.size,
    tMin: orphanTMin, tMax: orphanTMax,
    displayKeys: orphanDisp,
    sharedWithWindows: { records: orphanShared, nulls: orphanSharedNull, backs: sharedBackSet.size },
    place,
    topBacks: [...orphanBacks.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 40).map(([back, row]) => ({ back: hex(back), ...row })),
    topKeys: [...orphanKeys.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 40).map(([key, row]) => ({ key: hex(key), ...row })),
  },
  edgePlace,
  logOps,
  reach,
  orphanReach,
  staticGetterRetSites: getterRets.size,
  recordedBacksMissingFromScan: siteSummary.filter((s) => s.call.reaches && !s.inStaticGetterRets).map((s) => s.back),
  recordedBacksNotReaching: reach.not,
  refreshEntryReturnSites: refreshRets.map(hex),
  causes: causeTotals(),
  nullSites,
  rangeMiss,
  substAll,
  samples: { n: samples.length, tMin: sampleTs.length ? Math.min(...sampleTs) : null, tMax: sampleTs.length ? Math.max(...sampleTs) : null },
  intervals: winIntervals,
};

fs.mkdirSync(resolve('work/out'), { recursive: true });
fs.writeFileSync(resolve('work/out/analysis.json'), JSON.stringify(summary, null, 2));

const tripleLines = ['back,key,index,n,nulls,tMin,tMax'];
const triplesSorted = [...orphanTriples.values()].sort((a, b) => b.n - a.n || a.back.localeCompare(b.back) || a.key.localeCompare(b.key) || a.index - b.index);
for (const row of triplesSorted) tripleLines.push([row.back, row.key, row.index, row.n, row.nulls, row.tMin, row.tMax].join(','));
fs.writeFileSync(resolve('work/out/orphan-triples.csv'), tripleLines.join('\n') + '\n');

const siteLines = ['back,n,nulls,filled,aOneshot,aOtherTemporary,trailing,knownHook,reaches,form,target,windowN,windowNull,outsideN,outsideNull,orphanN,orphanNull'];
for (const s of siteSummary) {
  siteLines.push([
    s.back, s.n, s.nulls, s.filled, s.aOneshot, s.aOtherTemporary, s.trailing,
    JSON.stringify(s.knownHook), s.call.reaches, s.call.form, s.call.target || '',
    s.byClass.window.n, s.byClass.window.nulls, s.byClass.outside.n, s.byClass.outside.nulls,
    s.byClass.orphan.n, s.byClass.orphan.nulls,
  ].join(','));
}
fs.writeFileSync(resolve('work/out/sites.csv'), siteLines.join('\n') + '\n');

console.log(JSON.stringify({
  kinds,
  endRow,
  refused: refused.length,
  problemsTotal: prob.total,
  windowSpans: summary.windowSpans,
  orphanN: orphans.length,
  orphanBacks: orphanBacks.size,
  orphanTriples: orphanTriples.size,
  reachBacks: reach.backs,
  reachYes: reach.reaches,
  reachNo: reach.not.length,
  orphanReach: orphanReach.backs + '/' + orphanReach.reaches,
  causes: summary.causes,
  substAll,
  displayOrphans: orphanDisp,
  shared: summary.orphans.sharedWithWindows,
  place,
  outsideByCat,
  nullSites: nullSites.length,
  rangeMiss,
  refreshRets: summary.refreshEntryReturnSites,
  edgePlaceKeys: Object.keys(edgePlace),
}, null, 2));
