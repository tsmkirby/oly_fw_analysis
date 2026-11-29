// T15n: writers of live 0x5871, and trial G with the hook's own zone pair.
// Passthrough observation of setter 0x60063431 (and the getter, so a recorded
// setter's via is the hook's own passthrough or finish). The only writes that
// are not the firmware's are the labelled trial writes in trial-g and trial-g0.
// --dry imports the harness and prints the plan. It does not call runZone.
import { appendFileSync, fsyncSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '/run-20261128-193013/ref/';
function rewriteRef(url) {
  const lower = url.toLowerCase();
  const i = lower.indexOf(MARKER);
  if (i < 0) return null;
  const rest = decodeURIComponent(url.slice(i + MARKER.length));
  return pathToFileURL(resolve('ref', rest)).href;
}
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
      let url = null;
      try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
      if (url) {
        const rewritten = rewriteRef(url);
        if (rewritten) return nextResolve(rewritten, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const dry = process.argv.includes('--dry');
const which = dry ? 'dry' : process.argv[2];
const CAP = { dry: '00', 'watch-pbs': '01', 'watch-cand': '02', 'trial-g': '03', 'trial-g0': '04' };
const KEY_5871 = 0x5871;
const KEY_5A11 = 0x5a11;
const WORK = 0x62952724;
const WORK_INDEXES = [163, 240, 1338];
const capArg = process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : CAP[which];
const HLE_SENTINEL = 0xa2100007;
const EXT = 0xa031eeb0;
const EXT_CACHED = 0x6031eeb0;
const MODE_ADDR = 0xa031eef7;
const LIVE_5A11 = 0x62920c18;
const BASE = 0x60021020;
const LIVE_BASE = 0x62920700;

const capCmd = dry
  ? 'node26 work/scripts/trace.mjs --dry' + (capArg && /^\d\d$/.test(capArg) ? ' ' + capArg : '')
  : ('node26 work/scripts/trace.mjs ' + which + (capArg && /^\d\d$/.test(capArg) ? ' ' + capArg : ''));

function stdout(s) {
  writeSync(1, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* before the directory exists */ }
}
function stderr(s) {
  writeSync(2, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* before the directory exists */ }
}

mkdirSync(resolve('work/out/cmd'), { recursive: true });
if (!capId || (dry && which !== 'dry') || (!dry && !CAP[which])) {
  stderr('usage: node26 work/scripts/trace.mjs --dry [NN]\n       node26 work/scripts/trace.mjs watch-pbs|watch-cand|trial-g|trial-g0 [NN]\n');
  process.exit(2);
}
writeFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), '');
writeFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), '');
const origLog = console.log;
const origErr = console.error;
console.log = (...args) => {
  const s = args.map((x) => (typeof x === 'string' ? x : String(x))).join(' ') + '\n';
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* closed */ }
  if (!s.startsWith('{')) origLog(...args);
};
console.error = (...args) => {
  const s = args.map((x) => (typeof x === 'string' ? x : String(x))).join(' ') + '\n';
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* closed */ }
  origErr(...args);
};

function scriptExit(code) {
  mkdirSync(resolve('work/out/cmd'), { recursive: true });
  writeFileSync(resolve('work/out/cmd', capId + '-command.txt'), capCmd + '\n');
  writeFileSync(resolve('work/out/cmd', capId + '-script-exit.txt'), String(code) + '\n');
  try { fsyncSync(1); } catch { /* a pipe may refuse fsync */ }
  try { fsyncSync(2); } catch { /* a pipe may refuse fsync */ }
  process.exit(code);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness');
const CELLS = resolve('ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/cand/cells.json');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;

let PLAN;
let T15_CLOCK;
let runZone;
let driveSession;
let profileOf;
let recordOfCells;
let decode;
let encode;
let crc16;
let USED_BYTES;
let LAYOUT;
let GETTER;
let SETTER;
let FACTORY_HALF;
let CONSTRUCTION;
let installCombined;
let setKey;
let readGetter;
try {
  ({ PLAN, T15_CLOCK } = await import(href('plan_v13.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession, CONSTRUCTION } = await import(href('real_v21.mjs')));
  ({ profileOf, recordOfCells, LAYOUT, GETTER, SETTER, FACTORY_HALF, installCombined, setKey, readGetter } = await import(href('afon_hooks_v13.mjs')));
  ({ decode, encode, crc16, USED_BYTES } = await import(href('codec_v3.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}

const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
function rom16(addr) { return image.readUInt16LE(addr - BASE); }
function bank7Record(key) {
  let rom = 0x600e4bec;
  let live = 8;
  for (let n = 0; n < 2000; n++) {
    const k = rom16(rom);
    if (k === 0) return null;
    const count = rom16(rom + 2);
    const width = (k & 3) || 4;
    live = (live + width - 1) & ~(width - 1);
    if (k === key) return { key, count, width, rom, live, addr: (LIVE_BASE + live) >>> 0 };
    rom = (rom + 4 + count * width + 3) & ~3;
    live += count * width;
  }
  return null;
}
const rec5871 = bank7Record(KEY_5871);
const rec5a11 = bank7Record(KEY_5A11);
const rec5962 = bank7Record(0x5962);

const fixB = JSON.parse(readFileSync(join(HARNESS, 'fixtures/profile_b.json'), 'utf8'));
const wantProfile = fixB.profile;
const wantEncode = Array.from(encode(wantProfile));
function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function hex(n) { return '0x' + (n >>> 0).toString(16); }
function aliasOf(addr) {
  const a = addr >>> 0;
  if (a >= 0x60000000 && a < 0x80000000) return (a + 0x40000000) >>> 0;
  if (a >= 0xa0000000 && a < 0xc0000000) return (a - 0x40000000) >>> 0;
  return null;
}
function workAt(index) { return (WORK + index * 4) >>> 0; }
function readU32(sim, addr) {
  const b = sim.read(addr >>> 0, 4);
  return (b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24)) >>> 0;
}
function memWork(sim) {
  const out = {};
  for (const index of WORK_INDEXES) {
    const at = workAt(index);
    const alias = aliasOf(at);
    const value = readU32(sim, at);
    const aliasValue = alias === null ? null : readU32(sim, alias);
    out[index] = { at: hex(at), alias: alias === null ? null : hex(alias), value, aliasValue, same: value === aliasValue };
  }
  return out;
}
function untilId(ops, id) {
  const i = ops.findIndex((op) => op.id === id);
  if (i < 0) throw new Error('missing ' + id);
  return ops.slice(0, i + 1);
}
function landOf(profile) {
  if (!profile || profile.error) return null;
  return {
    zone: profile.zone.landscape,
    position: profile.position.landscape,
    current: profile.current,
    kind: profile.kind,
    dim: profile.dim,
    exif6Zone: profile.zone.exif6,
    exif6Position: profile.position.exif6,
    exif8Zone: profile.zone.exif8,
    exif8Position: profile.position.exif8,
    size: profile.size,
    step: profile.step,
    priority: profile.priority,
    aux90d1: profile.aux90d1,
  };
}
function fullOf(profile) {
  if (!profile || profile.error) return null;
  return {
    zone: profile.zone,
    position: profile.position,
    size: profile.size,
    dim: profile.dim,
    step: profile.step,
    kind: profile.kind,
    priority: profile.priority,
    aux90d1: profile.aux90d1,
    current: profile.current,
  };
}
function decodeProfile(bytes) {
  if (!bytes || bytes.length !== 71) return { error: 'length' };
  try { return profileOf(bytes); } catch (e) { return { error: String(e && e.message || e) }; }
}
function maskOf(key, raw) {
  const row = LAYOUT[key];
  const width = row ? row.width : ((key & 3) || 4);
  const mask = width === 1 ? 0xff : (width === 2 ? 0xffff : 0xffffffff);
  return (raw >>> 0) & mask;
}

const zk = PLAN.sessions.zk1e;
const pbs = PLAN.sessions['p-b-save'];
const pbsThroughEnter = untilId(pbs.ops, 'pbs-exit-enter');
const pbsThroughPresave = untilId(pbs.ops, 'pbs-presave');
const plan5871 = pbs.ops.filter((op) => op.action === 'set' && op.setterKey === KEY_5871);
const zk5871 = zk.ops.filter((op) => op.action === 'set' && op.setterKey === KEY_5871);

if (dry) {
  let cells = null;
  try { cells = JSON.parse(readFileSync(CELLS, 'utf8')); }
  catch (e) { stderr('cells: ' + String(e && e.message || e) + '\n'); scriptExit(1); }
  const missing = [];
  for (const op of pbsThroughPresave) {
    if (!op.valueFrom) continue;
    const st = cells[op.valueFrom.op];
    if (!st || !st.half || typeof st.half[op.valueFrom.cell]?.[op.valueFrom.index] !== 'number') missing.push(op.id + ' <- ' + op.valueFrom.op);
  }
  stdout('factory-5a11 ' + JSON.stringify(FACTORY_HALF.k5a11) + '\n');
  stdout('fixture-encode ' + JSON.stringify(wantEncode) + '\n');
  stdout('fixture-land ' + JSON.stringify(landOf(wantProfile)) + '\n');
  stdout('plan-5871-writes pbs ' + plan5871.length + ' zk1e ' + zk5871.length + '\n');
  stdout('5871 ' + (rec5871 ? ('count ' + rec5871.count + ' width ' + rec5871.width + ' live ' + hex(rec5871.addr) + ' rom ' + hex(rec5871.rom)) : 'ABSENT') + '\n');
  stdout('5a11-check ' + (rec5a11 && rec5a11.addr === LIVE_5A11 && rec5a11.count === 11 ? 'ok' : 'FAIL') + '\n');
  stdout('5962-check ' + (rec5962 && rec5962.addr === 0x62920bf0 ? 'ok' : 'FAIL') + '\n');
  stdout('zk1e ops ' + zk.ops.length + ' hooks ' + zk.hooks + ' image ' + zk.image + ' last ' + zk.ops.at(-1).id + '\n');
  stdout('pbs-through-enter ' + pbsThroughEnter.length + ' last ' + pbsThroughEnter.at(-1).id + ' hooks ' + pbs.hooks + '\n');
  stdout('pbs-through-presave ' + pbsThroughPresave.length + ' last ' + pbsThroughPresave.at(-1).id + ' clock ' + T15_CLOCK + '\n');
  stdout('valueFrom-missing ' + (missing.length ? missing.join(',') : 'none') + '\n');
  stdout('getter ' + hex(GETTER) + ' setter ' + hex(SETTER) + '\n');
  stdout('layout-has-5871 ' + (Object.prototype.hasOwnProperty.call(LAYOUT, KEY_5871) ? 'yes' : 'no') + '\n');
  stdout('runZone-called false\n');
  if (!rec5871 || rec5871.width !== 1 || !rec5a11 || rec5a11.addr !== LIVE_5A11 || !rec5962 || rec5962.addr !== 0x62920bf0) {
    stderr('registration\n'); scriptExit(1);
  }
  if (pbs.hooks !== true || zk.hooks !== false || missing.length || plan5871.length || zk5871.length) { stderr('dry check\n'); scriptExit(1); }
  if (pbsThroughEnter.at(-1).id !== 'pbs-exit-enter') { stderr('enter edge\n'); scriptExit(1); }
  if (Object.prototype.hasOwnProperty.call(LAYOUT, KEY_5871)) { stderr('layout\n'); scriptExit(1); }
  stdout('dry ok\n');
  scriptExit(0);
}

const NAMES = {
  'watch-pbs': 'Hooked p-b-save passthrough watch',
  'watch-cand': 'Candidate control passthrough watch, zk1e then edit-open-down',
  'trial-g': 'Trial G, hook pair left at seedWork, live 0x5871[0] and [1] = 1',
  'trial-g0': 'Trial G0, hook pair left at seedWork, only live 0x5871[0] = 1',
};
const isTrial = which === 'trial-g' || which === 'trial-g0';
const isWatch = which === 'watch-pbs' || which === 'watch-cand';

let spec;
if (which === 'watch-pbs') {
  spec = {
    ...pbs,
    id: 't15n-watch-pbs',
    ops: pbsThroughEnter,
    explanation: 'T15n hooked p-b-save from a clean session through pbs-exit-enter. Installed: candidate image, T8 overlay, combined AF-ON hook, pose path, session 0x120b. Passthrough log of setter 0x60063431 for key 0x5871. No trial write. EMULATOR-ONLY. Role: test-observation.',
    change: 'EMULATOR-ONLY passthrough observation of setter 0x60063431. No answer change. Role: test-observation.',
  };
} else if (which === 'watch-cand') {
  spec = {
    ...zk,
    id: 't15n-watch-cand',
    ops: [...zk.ops, { id: 'edit-open-down', action: 'key', key: 'up', dir: 'down', idleMs: 80, afContext: true }],
    explanation: 'T15n candidate-image control without the combined hook. Installed: candidate image, T8 overlay, pose hooks, session 0x120b. The zk1e sequence, then edit-open-down. Passthrough log of setter 0x60063431 for key 0x5871. No trial write. EMULATOR-ONLY. Role: test-observation.',
    change: 'EMULATOR-ONLY passthrough observation of setter 0x60063431. No combined AF-ON hook. Role: test-observation.',
  };
} else if (isTrial) {
  const both = which === 'trial-g';
  spec = {
    ...pbs,
    id: 't15n-' + which,
    ops: pbsThroughPresave,
    explanation: 'T15n ' + NAMES[which] + '. Clean hooked replay of p-b-save through pbs-presave. Installed: candidate image, T8 overlay, combined AF-ON hook, pose path, session 0x120b. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY labelled trial. Before pbs-exit-enter, live and mirror 0x5a11[5] = 1. After seedWork, live 0x5871'
      + (both ? '[0] and [1] = 1' : '[0] = 1, [1] left as the session wrote it')
      + '. 0x8b54[163] and [240] stay as seedWork wrote them. Role: behaviour.',
  };
} else {
  stderr('unknown run\n');
  scriptExit(2);
}

let states = {};
if (which !== 'watch-cand') {
  try { states = JSON.parse(readFileSync(CELLS, 'utf8')); }
  catch (e) { stderr('cand cells: ' + String(e && e.message || e) + '\n'); scriptExit(2); }
  for (const op of spec.ops) {
    if (!op.valueFrom) continue;
    const st = states[op.valueFrom.op];
    if (!st || !st.half || typeof st.half[op.valueFrom.cell]?.[op.valueFrom.index] !== 'number') {
      stderr('missing value source ' + op.valueFrom.op + ' ' + op.valueFrom.cell + '[' + op.valueFrom.index + ']\n');
      scriptExit(2);
    }
  }
}

const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const samplePath = join(outDir, 'samples.jsonl');
const trafficPath = join(outDir, 'traffic.jsonl');
writeFileSync(samplePath, '');

const FOCUS_KEYS = new Set([0x5962, 0x88b2, 0x99a1, 0x84d1, 0x1dd1, 0x8b54]);
function focusSetter(key, index) {
  if (key === 0x8b54) return index === 1338 || index === 163 || index === 240;
  if (key === 0x1dd1) return index === 0 || index === 1;
  if (key === 0x5962 || key === 0x88b2 || key === 0x99a1 || key === 0x84d1) return index === 0;
  return false;
}

const capture = {
  on: false,
  op: 'before-ops',
  n: 0,
  rows: [],
  getterAddr: 0,
  setterAddr: 0,
  sim: null,
  installed: false,
  lab: null,
};

function beginRec(kind, r) {
  const back = r.mdr >>> 0;
  const rec = {
    n: null,
    op: capture.op,
    kind,
    key: r.d0 & 0xffff,
    index: r.d1 & 0xffff,
    value: kind === 'setter' ? maskOf(r.d0 & 0xffff, r.a1 >>> 0) : null,
    raw: kind === 'setter' ? (r.a1 >>> 0) : null,
    via: null,
    back,
    caller: back === HLE_SENTINEL ? 'harness' : 'firmware',
    mode: null,
    trial: null,
  };
  try { rec.mode = capture.sim.read(MODE_ADDR, 1)[0]; } catch { rec.mode = null; }
  return rec;
}
function installTrafficWrap(lab) {
  if (capture.installed) return;
  capture.installed = true;
  capture.lab = lab;
  capture.origPassthrough = lab.passthrough.bind(lab);
  const prevHook = lab.hook.bind(lab);
  const stack = [];
  lab.passthrough = (rr) => {
    const rec = stack.at(-1);
    if (rec && rec.via === null) {
      rec.via = 'passthrough';
      if (rec.kind === 'setter') rec.value = maskOf(rec.key, rr.a1 >>> 0);
    }
    return capture.origPassthrough(rr);
  };
  lab.hook = (addr, fn, label, ...rest) => {
    const a = addr >>> 0;
    if (a !== capture.getterAddr && a !== capture.setterAddr) return prevHook(addr, fn, label, ...rest);
    const kind = a === capture.getterAddr ? 'getter' : 'setter';
    return prevHook(addr, (h, r) => {
      const key = r.d0 & 0xffff;
      const index = r.d1 & 0xffff;
      const want = key === KEY_5871
        ? kind === 'setter'
        : (capture.on && kind === 'setter' && FOCUS_KEYS.has(key) && focusSetter(key, index));
      if (!want) return fn(h, r);
      const rec = beginRec(kind, r);
      rec.n = ++capture.n;
      if (which === 'trial-g' || which === 'trial-g0') {
        if (key === KEY_5871 && rec.caller === 'harness' && capture.trialWriteOpen) rec.trial = which;
      }
      capture.rows.push(rec);
      stack.push(rec);
      const origFinish = h.finish.bind(h);
      h.finish = (rr, val) => {
        if (rec.via === null) {
          rec.via = 'finish';
          if (kind === 'setter') rec.value = maskOf(key, r.a1 >>> 0);
        }
        return origFinish(rr, val);
      };
      try {
        return fn(h, r);
      } finally {
        h.finish = origFinish;
        if (rec.via === null) rec.via = 'unknown';
        stack.pop();
      }
    }, label, ...rest);
  };
}

function readAvail(sim) {
  const ext = Array.from(sim.read(EXT, 71));
  const cached = Array.from(sim.read(EXT_CACHED, 71));
  const off = LAYOUT[KEY_5A11].off;
  const n = LAYOUT[KEY_5A11].n;
  const liveMem = Array.from(sim.read(LIVE_5A11, n));
  return { mirror: ext.slice(off, off + n), cached: cached.slice(off, off + n), liveMem, ext, cachedFull: cached };
}
function readByte(sim, addr) {
  return sim.read(addr >>> 0, 1)[0];
}
function mem5871(sim) {
  if (!rec5871) return null;
  const out = [];
  for (let i = 0; i < rec5871.count; i++) out.push(readByte(sim, rec5871.addr + i));
  return out;
}
function live5871(ctx) {
  return [readGetter(ctx, KEY_5871, 0), readGetter(ctx, KEY_5871, 1)];
}
function writeLive5(ctx, value) {
  const sim = ctx.l.sim;
  const before = readAvail(sim);
  let mode = null;
  try { mode = sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
  if (mode === 1) throw new Error('trial live write while MODE is 1');
  setKey(ctx, KEY_5A11, 5, value);
  const after = readAvail(sim);
  if (after.liveMem[5] !== (value & 0xff)) throw new Error('trial live readback 0x5a11[5] got ' + after.liveMem[5]);
  return { before: { mirror: before.mirror, cached: before.cached, liveMem: before.liveMem }, after: { mirror: after.mirror, cached: after.cached, liveMem: after.liveMem }, mode, value: value & 0xff };
}
function writeMirror5(sim, value) {
  const row = LAYOUT[KEY_5A11];
  const off = row.off + 5;
  const buf = Buffer.from([value & 0xff]);
  sim.write((EXT + off) >>> 0, buf);
  sim.write((EXT_CACHED + off) >>> 0, buf);
  const after = readAvail(sim);
  if (after.mirror[5] !== (value & 0xff) || after.cached[5] !== (value & 0xff)) throw new Error('trial mirror readback 0x5a11[5]');
  return { off, aliases: [hex(EXT + off), hex(EXT_CACHED + off)], mirror5: after.mirror[5], cached5: after.cached[5] };
}

function liveOf(half) {
  if (!half) return null;
  return {
    k99a1: half.k99a1, k84d1: half.k84d1, k1dd1: half.k1dd1, k88b2: half.k88b2,
    k5962: half.k5962, k90d1: half.k90d1, k9a41: half.k9a41, k5a11: half.k5a11,
    k1de1: half.k1de1, k1df1: half.k1df1,
  };
}
function storedOf(cells) {
  if (!cells || cells.length !== 16) return { cells: null, record: null, decoded: null, crc: null, recordEqualsEncodeB: false };
  const record = Array.from(recordOfCells(cells));
  let decoded = null;
  try { decoded = fullOf(decode(Uint8Array.from(record))); } catch { decoded = null; }
  const crc = crc16(Uint8Array.from(record).subarray(0, USED_BYTES - 2));
  return { cells: cells.slice(), record, decoded, crc, recordEqualsEncodeB: same(record, wantEncode) };
}
function sampleOf(after, sim, ctx) {
  const avail = sim ? readAvail(sim) : null;
  const ext = avail ? avail.ext : (after && after.mirror71 ? after.mirror71.slice() : null);
  const cachedFull = avail ? avail.cachedFull : null;
  const profile = ext ? decodeProfile(ext) : null;
  const cachedProfile = cachedFull ? decodeProfile(cachedFull) : null;
  const stored = storedOf(after && after.cells5b82 ? after.cells5b82 : null);
  const half = after && after.half;
  const s = ctx ? live5871(ctx) : null;
  const mem = sim ? mem5871(sim) : null;
  return {
    screen: after ? after.screen : null,
    flag: after ? after.flag : null,
    live: liveOf(half),
    land: landOf(profile),
    profile: fullOf(profile),
    aliasesEqual: !!(ext && cachedFull && same(ext, cachedFull)),
    avail: avail ? { mirror: avail.mirror, cached: avail.cached, live: half && half.k5a11 ? half.k5a11.slice() : avail.liveMem, liveMem: avail.liveMem } : null,
    target: after && after.target ? after.target.slice() : null,
    cells: stored.cells,
    record: stored.record,
    decoded: stored.decoded,
    crc: stored.crc,
    recordEqualsEncodeB: stored.recordEqualsEncodeB,
    work: sim ? memWork(sim) : null,
    s5871: s,
    s5871mem: mem,
    s5871match: !!(s && mem && s[0] === mem[0] && s[1] === mem[1]),
  };
}
function flushTraffic() {
  const text = capture.rows.map((row) => JSON.stringify(row)).join('\n');
  writeFileSync(trafficPath, text.length ? text + '\n' : '');
}
function slim(row) {
  if (!row) return null;
  return {
    n: row.n, op: row.op, kind: row.kind, key: row.key, index: row.index,
    value: row.value, via: row.via, back: row.back, mode: row.mode, caller: row.caller, trial: row.trial,
  };
}

const edges = [];
let trialWrite = null;
const t0 = Date.now();
let result;
let failedOp = null;
const EDGE_IDS = new Set([
  'pbs-exit-enter', 'pbs-exit-open-down', 'pbs-exit-open-up', 'pbs-exit-back-down', 'pbs-exit-back-up',
  'pbs-exit-ok-down', 'pbs-exit-ok-up', 'pbs-presave', 'edit-open-down',
]);

try {
  result = await runZone({
    checkout: 'om-emu',
    outDir,
    outPath: join(outDir, 'session.jsonl'),
    tag: spec.id,
    candidate: spec.image === 'candidate',
    help: spec.help,
    rowLabel: spec.rowLabel,
    fatalShots: true,
    overlayCsv: spec.overlay,
    explanation: spec.explanation,
    change: spec.change,
    clock: spec.persist ? spec.clock : undefined,
    saveWitness: !!spec.persist,
    async drive(ctx) {
      capture.sim = ctx.l.sim;
      capture.getterAddr = ctx.native(GETTER) >>> 0;
      capture.setterAddr = ctx.native(SETTER) >>> 0;
      const deps = {
        ...CONSTRUCTION,
        installCombined(hookCtx, modelMod, menuMod, hookOpts) {
          capture.getterAddr = hookCtx.native(GETTER) >>> 0;
          capture.setterAddr = hookCtx.native(SETTER) >>> 0;
          capture.sim = hookCtx.l.sim;
          installTrafficWrap(hookCtx.l);
          return installCombined(hookCtx, modelMod, menuMod, hookOpts);
        },
      };
      installTrafficWrap(ctx.l);
      ctx.l.hook(capture.getterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-t15n-getter', true);
      ctx.l.hook(capture.setterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-t15n-setter', true);
      const startMem = mem5871(ctx.l.sim);
      const startGet = live5871(ctx);
      const startRow = { n: 0, op: 'session-start', s5871: startGet, s5871mem: startMem, match: startGet[0] === startMem[0] && startGet[1] === startMem[1] };
      appendFileSync(samplePath, JSON.stringify(startRow) + '\n');
      stdout('session-start 5871 getter ' + startGet.join(',') + ' mem ' + startMem.join(',') + (startRow.match ? '' : ' MISMATCH') + '\n');
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate }) => {
        let n = 0;
        async function one(op) {
          n += 1;
          capture.op = op.id;
          const settersBefore = capture.n;
          if (isTrial && op.id === 'pbs-exit-enter') {
            const live = writeLive5(ctx, 1);
            const mirror = writeMirror5(ctx.l.sim, 1);
            trialWrite = {
              label: 'trial',
              trial: which,
              reason: 'live 0x5a11[5] = 1 through the setter and mirror 0x5a11[5] = 1 on both aliases, immediately before pbs-exit-enter, as T15m did',
              avail: { ...live, mirror },
            };
            writeFileSync(join(outDir, 'trial-write.json'), JSON.stringify(trialWrite, null, 2) + '\n');
          }
          capture.on = isTrial && (op.id === 'pbs-exit-enter' || capture.on);
          let value = op.value;
          if (op.valueFrom) {
            const st = states[op.valueFrom.op];
            value = st.half[op.valueFrom.cell][op.valueFrom.index];
          }
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, value); }
          catch (e) { error = String(e && e.stack || e); }
          if (!error && isTrial && op.id === 'pbs-exit-enter') {
            capture.trialWriteOpen = true;
            const beforeGet = live5871(ctx);
            const beforeMem = mem5871(ctx.l.sim);
            const beforeWork = memWork(ctx.l.sim);
            let mode = null;
            try { mode = ctx.l.sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
            setKey(ctx, KEY_5871, 0, 1);
            if (which === 'trial-g') setKey(ctx, KEY_5871, 1, 1);
            const afterGet = live5871(ctx);
            const afterMem = mem5871(ctx.l.sim);
            const afterWork = memWork(ctx.l.sim);
            capture.trialWriteOpen = false;
            const expect1 = which === 'trial-g' ? 1 : beforeGet[1];
            if (afterGet[0] !== 1 || afterGet[1] !== expect1) throw new Error('trial 0x5871 readback ' + afterGet.join(','));
            if (afterWork[163].value !== beforeWork[163].value || afterWork[240].value !== beforeWork[240].value) {
              throw new Error('trial moved the zone pair');
            }
            trialWrite.s5871 = {
              key: '0x5871',
              when: 'after seedWork at pbs-exit-enter, before Up',
              how: which === 'trial-g'
                ? 'setKey through the setter for index 0 and index 1. 0x5871 is not a LAYOUT key, so MODE 1 does not divert the setter.'
                : 'setKey through the setter for index 0 only. Index 1 is left as the session wrote it.',
              indexes: which === 'trial-g' ? [0, 1] : [0],
              mode,
              before: beforeGet,
              after: afterGet,
              beforeMem,
              afterMem,
              workBefore: beforeWork,
              workAfter: afterWork,
            };
            writeFileSync(join(outDir, 'trial-write.json'), JSON.stringify(trialWrite, null, 2) + '\n');
            stdout('trial-5871 before ' + beforeGet.join(',') + ' after ' + afterGet.join(',')
              + ' work 163 ' + beforeWork[163].value + '->' + afterWork[163].value
              + ' 240 ' + beforeWork[240].value + '->' + afterWork[240].value
              + ' 1338 ' + afterWork[1338].value + ' mode ' + mode + '\n');
          }
          const after = performed && performed.after;
          const view = after ? sampleOf(after, ctx.l.sim, ctx) : { s5871: live5871(ctx), s5871mem: mem5871(ctx.l.sim) };
          const newSetters = capture.rows.slice(settersBefore).filter((row) => row.kind === 'setter' && row.key === KEY_5871).map(slim);
          const row = {
            n, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null,
            setterKey: op.setterKey || null, setterIndex: op.index == null ? null : op.index,
            error: error ? error.split('\n')[0] : null,
            s5871: view.s5871, s5871mem: view.s5871mem, s5871match: view.s5871match,
            setters: newSetters,
            zone: view.live && view.live.k99a1 ? view.live.k99a1[0] : null,
            kind: view.live && view.live.k84d1 ? view.live.k84d1[0] : null,
            pos: view.live && view.live.k5962 ? view.live.k5962[0] : null,
            cur: view.live && view.live.k88b2 ? view.live.k88b2[0] : null,
          };
          if (isTrial || EDGE_IDS.has(op.id)) row.view = view;
          appendFileSync(samplePath, JSON.stringify(row) + '\n');
          if (EDGE_IDS.has(op.id)) edges.push(row);
          const s = view.s5871 ? view.s5871.join(',') : '-';
          stdout('op ' + n + ' ' + op.id + (error ? ' ERR' : '')
            + ' 5871 ' + s
            + (row.zone !== null ? ' zone ' + row.zone + ' kind ' + row.kind + ' pos ' + row.pos + ' cur ' + row.cur : '')
            + (view.land ? ' mir ' + view.land.zone + '/' + view.land.position + '/' + view.land.current + '/' + view.land.kind : '')
            + (newSetters.length ? ' sets ' + newSetters.map((r) => r.index + '=' + r.value + '@' + hex(r.back)).join(',') : '')
            + (view.recordEqualsEncodeB ? ' encodeB' : '')
            + '\n');
          writeFileSync(join(outDir, 'progress.txt'), op.id + '\n');
          if (isTrial && op.id === 'pbs-presave') capture.on = false;
          if (error) {
            failedOp = op.id;
            throw new Error(error);
          }
          return performed;
        }
        for (const op of spec.ops) await one(op);
        flushTraffic();
      }, env, deps);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
  try { flushTraffic(); } catch { /* keep the session error */ }
}

const setters = capture.rows.filter((row) => row.kind === 'setter' && row.key === KEY_5871).map(slim);
writeFileSync(join(outDir, 'setters.json'), JSON.stringify(setters, null, 2) + '\n');
const focusRows = capture.rows.filter((row) => row.kind === 'setter' && row.key !== KEY_5871).map(slim);
writeFileSync(join(outDir, 'focus-setters.json'), JSON.stringify(focusRows, null, 2) + '\n');

const summary = {
  which,
  name: NAMES[which] || which,
  installed: {
    image: spec.image,
    overlay: spec.overlay || null,
    combinedHook: !!spec.hooks,
    pose: true,
    session120b: true,
    hooks: spec.hooks,
  },
  ok: !!(result && result.ok) && !failedOp,
  failed: failedOp || (result && result.failed) || null,
  ms: Date.now() - t0,
  getter: hex(GETTER),
  setter: hex(SETTER),
  live5871: rec5871 ? hex(rec5871.addr) : null,
  calls: capture.n,
  setterCount: setters.length,
  ops: spec.ops.length,
  planSets5871: which === 'watch-cand' ? zk5871.length : plan5871.length,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
if (isTrial) writeFileSync(join(outDir, 'edges.json'), JSON.stringify(edges, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, failed: summary.failed, setters: setters.length, calls: capture.n }) + '\n');
scriptExit(summary.ok ? 0 : 1);

async function emuEnv(dir) {
  const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
  const modelMod = await use('src/fw/model.mjs');
  const menuMod = await use('src/lab/menu.mjs');
  const display = await use('src/lab/display.mjs');
  const png = await use('checks/lib/png.mjs');
  const vscMod = await use('src/dev/vsc.mjs');
  const c1 = await use('src/dev/vsccompose.mjs');
  const c2 = await use('src/dev/vsccompose2.mjs');
  const board = await use('src/fw/board.mjs');
  const passive = { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D };
  return {
    modelMod, menuMod, wordsToRgb: display.words_to_rgb, writePng: png.write_png, passive,
    outDir: dir, refs: { idlePeriodMs: 1, boundMs: 1, display: {} }, presence: () => ({ ok: true, problems: [] }),
  };
}
