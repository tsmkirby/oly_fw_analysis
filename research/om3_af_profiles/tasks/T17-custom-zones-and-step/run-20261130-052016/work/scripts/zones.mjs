// T17 custom zones C1–C4 and the live AF-area step 0x5871.
// Stock runs use native keys and passthrough setter logging only.
// Candidate runs install afon_hooks_v14 unchanged (run-11). Any other write is a labelled trial.
// --dry imports the harness and writes the static map. It does not call runZone.
import { appendFileSync, copyFileSync, existsSync, fsyncSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '/run-20261129-113702/ref/';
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
const capArg = dry ? (process.argv.find((a) => /^\d\d$/.test(a)) || '00') : process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : null;
const KINDS = new Set(['stock', 'cand', 'reopen']);
const capCmd = dry
  ? 'node26 work/scripts/zones.mjs --dry ' + capId
  : 'node26 work/scripts/zones.mjs ' + which + ' ' + capId;

function stdout(s) {
  writeSync(1, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* before the directory exists */ }
}
function stderr(s) {
  writeSync(2, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* before the directory exists */ }
}

mkdirSync(resolve('work/out/cmd'), { recursive: true });
mkdirSync(resolve('work/out/screens'), { recursive: true });
if (!capId || (dry && which !== 'dry') || (!dry && !KINDS.has(which))) {
  stderr('usage: node26 work/scripts/zones.mjs --dry 00\n       node26 work/scripts/zones.mjs stock|cand|reopen NN\n');
  process.exit(2);
}
const cmdPath = resolve('work/out/cmd', capId + '-command.txt');
if (existsSync(cmdPath)) {
  stderr('capture ' + capId + ' already exists\n');
  process.exit(2);
}
writeFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), '');
writeFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), '');
writeFileSync(cmdPath, capCmd + '\n');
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
  writeFileSync(resolve('work/out/cmd', capId + '-script-exit.txt'), String(code) + '\n');
  try { fsyncSync(1); } catch { /* pipe */ }
  try { fsyncSync(2); } catch { /* pipe */ }
  process.exit(code);
}

const BASE = 0x60021020;
const LIVE_BASE = 0x62920700;
const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const u16 = (a) => image.readUInt16LE(a - BASE);
const u32 = (a) => image.readUInt32LE(a - BASE);
function bank7Walk() {
  let rom = 0x600e4bec;
  let live = 8;
  const records = [];
  for (let n = 0; n < 5000; n++) {
    const key = u16(rom);
    if (key === 0) return { records, zero: rom };
    const count = u16(rom + 2);
    const width = (key & 3) || 4;
    live = (live + width - 1) & ~(width - 1);
    records.push({ key, count, width, rom, addr: (LIVE_BASE + live) >>> 0 });
    rom = (rom + 4 + count * width + 3) & ~3;
    live += count * width;
  }
  throw new Error('bank7 unbounded');
}
const bank7 = bank7Walk();
function registration(key) {
  return bank7.records.find((r) => r.key === key) || null;
}
const KEYS = [0x99a1, 0x90d1, 0x1dd1, 0x1de1, 0x5a11, 0x5871, 0x9a41, 0x84d1, 0x88b2, 0x5962];
const EXPECT = {
  0x5871: { addr: 0x62920be4, count: 2, width: 1 },
  0x5a11: { addr: 0x62920c18, count: 11, width: 1 },
  0x99a1: { addr: 0x6295946c, count: 8, width: 1 },
  0x90d1: { addr: 0x62959355, count: 8, width: 1 },
  0x1dd1: { addr: 0x62920982, count: 10, width: 1 },
  0x1de1: { addr: 0x6292098c, count: 8, width: 1 },
  0x5962: { addr: 0x62920bf0, count: 6, width: 2 },
  0x84d1: { addr: 0x62920fa5, count: 1, width: 1 },
  0x88b2: { addr: 0x629526c0, count: 1, width: 2 },
};
const UI_MAPS = [
  { name: 'below-2256', base: 0x6062555c, first: 0, count: 2256 },
  { name: '3000-3046', base: 0x606249bc, first: 3000, count: 47 },
  { name: '10000-10070', base: 0x6061dd72, first: 10000, count: 71 },
  { name: '15000-15455', base: 0x6061906e, first: 15000, count: 456 },
];
const names = JSON.parse(readFileSync(resolve('ref/analysis/review/setting-name-candidates.json'), 'utf8'));
const nameOf = new Map(names.names.map((n) => [n.id, n.name]));
const ui = [];
for (const map of UI_MAPS) {
  for (let i = 0; i < map.count; i++) {
    const at = map.base + i * 4;
    const key = u16(at);
    if (!KEYS.includes(key)) continue;
    const id = map.first + i;
    ui.push({ id, name: nameOf.get(id) || null, key, index: u16(at + 2), at });
  }
}
const DESC = 0x6061912c;
const wantIds = new Set(ui.map((row) => row.id));
const descriptors = [];
for (let i = 0; i < 4000; i++) {
  const at = DESC + i * 20;
  if (at + 20 - BASE > image.length) break;
  const id = u16(at);
  if (!wantIds.has(id)) continue;
  const ptr = u32(at + 4);
  const count = u16(at + 0x0c);
  const stride = u16(at + 0x0e) || 1;
  let values = null;
  if (ptr >= BASE && count > 0 && count < 64 && stride <= 4 && ptr + count * stride < BASE + image.length) {
    values = [];
    for (let k = 0; k < count; k++) {
      const a = ptr + k * stride;
      values.push(stride === 1 ? image[a - BASE] : (stride === 2 ? u16(a) : u32(a)));
    }
  }
  descriptors.push({ id, name: nameOf.get(id) || null, at, ptr, count, stride, values });
}
function hex(n) { return '0x' + (n >>> 0).toString(16); }
const staticMap = {
  bank7Records: bank7.records.length,
  bank7Zero: hex(bank7.zero),
  registrations: KEYS.map((key) => {
    const rec = registration(key);
    const expect = EXPECT[key];
    return {
      key: hex(key),
      found: !!rec,
      count: rec ? rec.count : null,
      width: rec ? rec.width : null,
      rom: rec ? hex(rec.rom) : null,
      live: rec ? hex(rec.addr) : null,
      expectOk: !expect || (!!rec && rec.addr === expect.addr && rec.count === expect.count && rec.width === expect.width),
    };
  }),
  ui: ui.map((row) => ({ ...row, key: hex(row.key), at: hex(row.at) })),
  descriptors: descriptors.map((row) => ({ ...row, at: hex(row.at), ptr: hex(row.ptr) })),
};
mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/static-map.json'), JSON.stringify(staticMap, null, 2) + '\n');
for (const row of staticMap.registrations) {
  stdout('reg ' + row.key + ' count ' + row.count + ' width ' + row.width + ' live ' + row.live + ' rom ' + row.rom + (row.expectOk ? '' : ' EXPECT-FAIL') + '\n');
}
if (staticMap.registrations.some((row) => row.expectOk === false)) {
  stderr('registration mismatch\n');
  scriptExit(1);
}
const rec5871 = registration(0x5871);

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
let PLAN;
let T15_CLOCK;
let T8_OVERLAY;
let runZone;
let driveSession;
let CONSTRUCTION;
let profileOf;
let recordOfCells;
let LAYOUT;
let GETTER;
let SETTER;
let FACTORY_HALF;
let installCombined;
let setKey;
let readGetter;
let decode;
let encode;
let ZONE;
let SHARED_NOTE;
try {
  ({ PLAN, T15_CLOCK, T8_OVERLAY } = await import(href('plan_v15.mjs')));
  ({ runZone } = await import(href('session_v5.mjs')));
  ({ driveSession, CONSTRUCTION } = await import(href('real_v24.mjs')));
  ({ profileOf, recordOfCells, LAYOUT, GETTER, SETTER, FACTORY_HALF, installCombined, setKey, readGetter } = await import(href('afon_hooks_v14.mjs')));
  ({ decode, encode, ZONE } = await import(href('codec_v3.mjs')));
  SHARED_NOTE = readFileSync(join(HARNESS, 'afon_hooks_v14.mjs'), 'utf8').includes('const SHARED_KEYS = new Set([0x5a11]);');
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}
const hookSrc = readFileSync(join(HARNESS, 'afon_hooks_v14.mjs'), 'utf8');
const codecSrc = readFileSync(join(HARNESS, 'codec_v3.mjs'), 'utf8');
stdout('layout-keys ' + Object.keys(LAYOUT).map((k) => hex(Number(k))).join(',') + '\n');
stdout('layout-has-5871 ' + (Object.prototype.hasOwnProperty.call(LAYOUT, 0x5871) ? 'yes' : 'no') + '\n');
stdout('shared-5a11 ' + (SHARED_NOTE ? 'yes' : 'no') + '\n');
stdout('codec-zone ' + JSON.stringify(ZONE) + '\n');
stdout('factory-5a11 ' + JSON.stringify(FACTORY_HALF.k5a11) + '\n');
stdout('factory-1de1 ' + JSON.stringify(FACTORY_HALF.k1de1) + '\n');
stdout('factory-1dd1 ' + JSON.stringify(FACTORY_HALF.k1dd1) + '\n');
const round = encode({
  zone: { landscape: 6, exif6: 7, exif8: 8 },
  size: 0,
  position: { landscape: 58, exif6: 58, exif8: 58 },
  dim: FACTORY_HALF.k1dd1.slice(),
  step: FACTORY_HALF.k1de1.slice(),
  kind: 7, priority: 1, aux90d1: 6, current: 58,
});
const back = decode(round);
stdout('codec-c1c2c3-banks ' + (back && back.zone.landscape === 6 && back.zone.exif6 === 7 && back.zone.exif8 === 8 ? 'ok' : 'FAIL') + '\n');
let zone9ok = false;
try {
  const b9 = encode({ ...back, zone: { landscape: 9, exif6: 9, exif8: 9 } });
  const d9 = decode(b9);
  zone9ok = !!(d9 && d9.zone.landscape === 9);
} catch (e) { zone9ok = false; stderr('zone9 ' + e.message + '\n'); }
stdout('codec-c4 ' + (zone9ok ? 'ok' : 'FAIL') + '\n');
stdout('hooks-file-has-5871-layout ' + (hookSrc.includes('0x5871:') ? 'yes' : 'no') + '\n');
stdout('codec-step-indices ' + (codecSrc.includes('const STEP_V_INDEX = [0, 2, 4, 6]') ? 'even-vertical' : 'other') + '\n');

const zk = PLAN.sessions.zk1e;
const bootOps = [];
for (const op of zk.ops) {
  if (op.id.startsWith('zk1e-z0')) break;
  bootOps.push(op);
}
stdout('boot-ops ' + bootOps.length + ' first ' + bootOps[0].id + ' last ' + bootOps.at(-1).id + '\n');
stdout('zk1e-hooks ' + zk.hooks + ' image ' + zk.image + '\n');

if (dry) {
  stdout('runZone-called false\n');
  stdout('dry ok\n');
  scriptExit(0);
}

let nvramSeed = null;
if (which === 'reopen') {
  const p = resolve('work/out/cand-nvram.json');
  if (!existsSync(p)) { stderr('missing cand nvram\n'); scriptExit(2); }
  nvramSeed = JSON.parse(readFileSync(p, 'utf8'));
}

const startsPath = resolve('work/out/cmd/starts.log');
const priorStarts = existsSync(startsPath) ? readFileSync(startsPath, 'utf8').split(/\r?\n/).filter(Boolean).length : 0;
if (priorStarts >= 8) {
  stderr('start cap reached\n');
  scriptExit(2);
}
appendFileSync(startsPath, capId + ' ' + which + '\n');
stdout('start-index ' + (priorStarts + 1) + ' of 8\n');

const CUSTOM = { 6: 'C1', 7: 'C2', 8: 'C3', 9: 'C4' };
const HLE_SENTINEL = 0xa2100007;
const MODE_ADDR = 0xa031eef7;
const WORK = 0x62952724;
const outDir = resolve('work/out', capId + '-' + which);
mkdirSync(outDir, { recursive: true });
const samplePath = join(outDir, 'samples.jsonl');
writeFileSync(samplePath, '');

const capture = { on: false, op: 'boot', rows: [], n: 0, sim: null, getterAddr: 0, setterAddr: 0, installed: false, trial: null };
function maskOf(key, raw) {
  const row = LAYOUT[key];
  const width = row ? row.width : ((key & 3) || 4);
  const mask = width === 1 ? 0xff : (width === 2 ? 0xffff : 0xffffffff);
  return (raw >>> 0) & mask;
}
function installTrafficWrap(lab) {
  if (capture.installed) return;
  capture.installed = true;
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
      if (!(capture.on && kind === 'setter')) return fn(h, r);
      const key = r.d0 & 0xffff;
      const rec = {
        n: ++capture.n,
        op: capture.op,
        kind,
        key,
        index: r.d1 & 0xffff,
        value: maskOf(key, r.a1 >>> 0),
        via: null,
        back: r.mdr >>> 0,
        caller: (r.mdr >>> 0) === HLE_SENTINEL ? 'harness' : 'firmware',
        mode: null,
        trial: capture.trial,
      };
      try { rec.mode = capture.sim.read(MODE_ADDR, 1)[0]; } catch { rec.mode = null; }
      capture.rows.push(rec);
      stack.push(rec);
      const origFinish = h.finish.bind(h);
      h.finish = (rr, val) => {
        if (rec.via === null) rec.via = 'finish';
        return origFinish(rr, val);
      };
      try { return fn(h, r); }
      finally {
        h.finish = origFinish;
        if (rec.via === null) rec.via = 'unknown';
        stack.pop();
      }
    }, label, ...rest);
  };
}
function slim(row) {
  return {
    n: row.n, op: row.op, key: hex(row.key), index: row.index, value: row.value,
    via: row.via, back: hex(row.back), mode: row.mode, caller: row.caller, trial: row.trial,
  };
}
function readByte(sim, addr) { return sim.read(addr >>> 0, 1)[0]; }
function readU32(sim, addr) {
  const b = sim.read(addr >>> 0, 4);
  return (b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24)) >>> 0;
}
function stepMem(sim) {
  return [readByte(sim, rec5871.addr), readByte(sim, rec5871.addr + 1)];
}
function work1338(sim) { return readU32(sim, WORK + 1338 * 4); }

const spec = {
  id: 't17-' + capId + '-' + which,
  kind: 'zone',
  role: which === 'stock' ? 'zk1e' : 'candidate',
  hooks: which !== 'stock',
  overlay: T8_OVERLAY,
  image: 'candidate',
  help: true,
  rowLabel: true,
  persist: true,
  clock: T15_CLOCK,
  explanation: which === 'stock'
    ? 'T17 stock control. Candidate image, T8 overlay, pose path, session 0x120b, no combined AF-ON hook. Native keys only. Passthrough log of setter 0x60063431. EMULATOR-ONLY. Role: test-observation.'
    : (which === 'cand'
      ? 'T17 candidate. Candidate image, T8 overlay, afon_hooks_v14 unchanged, pose path, session 0x120b. Native zone selection inside the AF-ON editor. EMULATOR-ONLY. Role: behaviour.'
      : 'T17 reopen of the candidate NVRAM. afon_hooks_v14 unchanged. Load and one AF-ON press. EMULATOR-ONLY. Role: behaviour.'),
  change: which === 'stock'
    ? 'EMULATOR-ONLY passthrough observation of setter 0x60063431. No combined AF-ON hook. Role: test-observation.'
    : 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.',
};

const zoneReport = {};
const pages = [];
let lastSnap = null;
let failed = null;
const t0 = Date.now();
const BUDGET_MS = 14 * 60 * 1000;
function overBudget() { return Date.now() - t0 > BUDGET_MS; }

function snapOf(after, sim) {
  const half = after && after.half ? after.half : null;
  const mirror = after && after.mirror71 ? after.mirror71 : null;
  let profile = null;
  try { profile = mirror ? profileOf(mirror) : null; } catch (e) { profile = { error: String(e.message || e) }; }
  let stored = null;
  if (after && after.cells5b82) {
    const record = Array.from(recordOfCells(after.cells5b82));
    let decoded = null;
    try { decoded = decode(Uint8Array.from(record)); } catch { decoded = null; }
    stored = { cells: after.cells5b82.slice(), record, decoded };
  }
  const step = sim ? stepMem(sim) : null;
  return {
    screen: after ? after.screen : null,
    flag: after ? after.flag : null,
    zoneLive: half && half.k99a1 ? half.k99a1[0] : null,
    zoneAll: half && half.k99a1 ? half.k99a1.slice() : null,
    zoneSave: half && half.k90d1 ? half.k90d1[0] : null,
    zoneSaveAll: half && half.k90d1 ? half.k90d1.slice() : null,
    kind: half && half.k84d1 ? half.k84d1[0] : null,
    dim: half && half.k1dd1 ? half.k1dd1.slice() : null,
    step1de1: half && half.k1de1 ? half.k1de1.slice() : null,
    avail: half && half.k5a11 ? half.k5a11.slice() : null,
    pos: half && half.k5962 ? half.k5962[0] : null,
    posAll: half && half.k5962 ? half.k5962.slice() : null,
    cur: half && half.k88b2 ? half.k88b2[0] : null,
    size: half && half.k9a41 ? half.k9a41[0] : null,
    priority: half && half.k1df1 ? half.k1df1[0] : null,
    step5871: step,
    work1338: sim ? work1338(sim) : null,
    mirrorZone: profile && profile.zone ? profile.zone.landscape : null,
    mirrorKind: profile && profile.kind != null ? profile.kind : null,
    mirrorPos: profile && profile.position ? profile.position.landscape : null,
    mirrorCur: profile ? profile.current : null,
    mirrorDim: profile && profile.dim ? profile.dim.slice() : null,
    mirrorStep: profile && profile.step ? profile.step.slice() : null,
    mirrorProfile: profile && profile.zone ? profile : null,
    stored,
    target: after && after.target ? after.target.slice() : null,
    halfTarget: after && after.halfTarget ? after.halfTarget.slice() : null,
    texts: after && after.texts ? after.texts.slice() : null,
    highlight: after && after.highlight ? after.highlight : null,
  };
}
function activeZone(snap) {
  if (!snap) return null;
  return snap.flag === 1 && snap.mirrorZone != null ? snap.mirrorZone : snap.zoneLive;
}

let result = null;
try {
  result = await runZone({
    checkout: 'om-emu',
    outDir,
    outPath: join(outDir, 'session.jsonl'),
    tag: spec.id,
    candidate: true,
    help: spec.help,
    rowLabel: spec.rowLabel,
    fatalShots: false,
    overlayCsv: spec.overlay,
    explanation: spec.explanation,
    change: spec.change,
    clock: spec.clock,
    saveWitness: true,
    nvramSeed,
    async drive(ctx) {
      capture.sim = ctx.l.sim;
      capture.getterAddr = ctx.native(GETTER) >>> 0;
      capture.setterAddr = ctx.native(SETTER) >>> 0;
      installTrafficWrap(ctx.l);
      ctx.l.hook(capture.getterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-t17-getter', true);
      ctx.l.hook(capture.setterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-t17-setter', true);
      const env = {
        modelMod: null,
        presence: () => ({ ok: true, problems: [] }),
        outDir,
        refs: { idlePeriodMs: 1, boundMs: 1, display: {} },
      };
      const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
      env.modelMod = await use('src/fw/model.mjs');
      env.menuMod = await use('src/lab/menu.mjs');
      const display = await use('src/lab/display.mjs');
      const png = await use('checks/lib/png.mjs');
      const vscMod = await use('src/dev/vsc.mjs');
      const c1 = await use('src/dev/vsccompose.mjs');
      const c2 = await use('src/dev/vsccompose2.mjs');
      const board = await use('src/fw/board.mjs');
      env.wordsToRgb = display.words_to_rgb;
      env.writePng = png.write_png;
      env.passive = { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D };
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
      let seq = 0;
      async function one(op, opts = {}) {
        seq += 1;
        const id = op.id;
        capture.op = id;
        const row0 = capture.rows.length;
        let performed = null;
        let error = null;
        try { performed = await gate.perform(op, op.value); }
        catch (e) { error = String(e && e.stack || e); }
        const mid = capture.rows.length;
        let shot = null;
        if (opts.shot !== false) {
          try { shot = observe.shot(String(seq).padStart(3, '0') + '-' + id); }
          catch (e) { shot = { error: String(e && e.message || e) }; }
          if (shot && shot.file) {
            try { copyFileSync(shot.file, resolve('work/out/screens', basename(shot.file))); } catch { /* copy */ }
          }
        }
        const setters = capture.rows.slice(row0, mid).map(slim);
        const after = performed && performed.after;
        if (after && shot && shot.texts) { after.texts = shot.texts; after.highlight = shot.highlight || null; }
        const snap = snapOf(after, ctx.l.sim);
        lastSnap = snap;
        const row = {
          n: seq, op: id, action: op.action, key: op.key || null, dir: op.dir || null,
          error: error ? error.split('\n')[0] : null,
          shot: shot && shot.file ? basename(shot.file) : null,
          shotError: shot && shot.error ? shot.error : null,
          setters,
          ...snap,
        };
        appendFileSync(samplePath, JSON.stringify(row) + '\n');
        const z = activeZone(snap);
        stdout('op ' + seq + ' ' + id + (error ? ' ERR ' + row.error : '')
          + ' scr ' + snap.screen + ' flag ' + snap.flag
          + ' live ' + snap.zoneLive + ' mir ' + snap.mirrorZone
          + ' kind ' + snap.kind + ' pos ' + snap.pos + ' cur ' + snap.cur
          + ' step ' + (snap.step5871 ? snap.step5871.join(',') : '-')
          + ' avail5-8 ' + (snap.avail ? snap.avail.slice(5, 9).join(',') : '-')
          + (z != null ? ' active ' + z : '')
          + (setters.length ? ' sets ' + setters.length : '')
          + '\n');
        writeFileSync(join(outDir, 'progress.txt'), id + '\n');
        if (error) throw new Error(row.error);
        return row;
      }
      async function press(id, key, upIdle = 400) {
        await one({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 });
        await one({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle });
      }
      async function settle(id) {
        let error = null;
        try { ctx.s.settle(id); } catch (e) { error = String(e && e.message || e); }
        const snap = snapOf(null, ctx.l.sim);
        snap.stored = lastSnap ? lastSnap.stored : null;
        const row = { n: ++seq, op: id, action: 'settle', error, ...snap };
        appendFileSync(samplePath, JSON.stringify(row) + '\n');
        stdout('op ' + seq + ' ' + id + (error ? ' ERR ' + error : '') + ' step ' + (snap.step5871 ? snap.step5871.join(',') : '-') + '\n');
        if (error) throw new Error(error);
      }
      let gate;
      let observe;
      await driveSession(ctx, spec, async (api) => {
        gate = api.gate;
        observe = api.observe;
        for (const op of bootOps) await one(op, { shot: op.action === 'pose' });
        capture.on = true;
        stdout('boot-done live ' + (lastSnap && lastSnap.zoneLive) + ' step ' + (lastSnap && lastSnap.step5871 && lastSnap.step5871.join(',')) + '\n');
        if (which === 'reopen') {
          await one({ id: 'load', action: 'load', idleMs: 0 });
          await press('reopen-s1', 's1', 400);
          await press('reopen-af', 'afon', 400);
          await settle('reopen-af-settle');
          writeFileSync(join(outDir, 'reopen.json'), JSON.stringify(lastSnap, null, 2) + '\n');
          return;
        }
        await press('menu-open', 'menu', 450);
        let found = false;
        for (let i = 0; i < 40; i++) {
          const text = (lastSnap.texts || []).join(' | ');
          pages.push({ op: 'seek-' + i, texts: lastSnap.texts, highlight: lastSnap.highlight });
          if (text.includes('AF Target Settings')) { found = true; break; }
          await press('menu-left-' + i, 'left', 450);
          if (overBudget()) break;
        }
        stdout('menu-tab ' + (found ? 'found' : 'missing') + ' hl ' + (lastSnap.highlight || '') + '\n');
        if (found) {
          for (let i = 0; i < 8; i++) {
            if ((lastSnap.highlight || '').includes('AF Target Mode Settings')) break;
            await press('menu-down-' + i, 'down', 450);
          }
          await press('menu-enter', 'ok', 450);
          pages.push({ op: 'mode-settings', texts: lastSnap.texts, highlight: lastSnap.highlight });
          writeFileSync(join(outDir, 'menu-page.json'), JSON.stringify(pages, null, 2) + '\n');
          const opened = JSON.stringify(lastSnap.texts || []);
          stdout('mode-settings ' + opened.slice(0, 500) + '\n');
          const toggled = [];
          // Start 01 screenshots: the checkbox page does not publish row names through screen().
          // Highlight starts on All. Downs then land on Single, Cross, Mid, Large, C1, C2, C3, C4, and wrap to All.
          // C1 is 5 downs, then one down each for C2, C3, C4 (shots 058, 060, 062, 064).
          const enableOrder = [['C1', 5, 5], ['C2', 1, 6], ['C3', 1, 7], ['C4', 1, 8]];
          for (const [name, downs, index] of enableOrder) {
            for (let d = 0; d < downs; d++) {
              await press('en-' + name + '-down-' + d, 'down', 400);
              if (overBudget()) break;
            }
            const before = (lastSnap.avail || []).slice();
            await press('en-' + name + '-ok', 'ok', 450);
            let after = (lastSnap.avail || []).slice();
            const onPage = () => ((lastSnap.texts || []).join(' ')).includes('AF Target Mode Settings');
            let keyUsed = 'ok';
            if (!onPage()) {
              await press('en-' + name + '-back', 'menu', 450);
              keyUsed = 'ok-left-page';
            } else if (after[index] === before[index]) {
              await press('en-' + name + '-right', 'right', 450);
              after = (lastSnap.avail || []).slice();
              keyUsed = 'right';
              if (!onPage()) {
                await press('en-' + name + '-right-back', 'menu', 450);
                keyUsed = 'right-left-page';
              }
            }
            toggled.push({ name, index, keyUsed, before, after, screen: lastSnap.screen, texts: lastSnap.texts });
            stdout('enable ' + name + ' key ' + keyUsed + ' ' + before.join(',') + ' -> ' + (lastSnap.avail || []).join(',') + '\n');
            if (overBudget()) break;
          }
          writeFileSync(join(outDir, 'menu-toggles.json'), JSON.stringify(toggled, null, 2) + '\n');
          stdout('avail-after-menu ' + (lastSnap.avail || []).join(',') + '\n');
        }
        const enabled = (lastSnap.avail || []).slice(5, 9);
        if (enabled.every((v) => v === 0)) {
          stdout('enable-failed avail 5-8 still off; sweep skipped\n');
          await one({ id: 'home', action: 'home', max: 8, idleMs: 0 });
          return;
        }
        await one({ id: 'home', action: 'home', max: 8, idleMs: 0 });
        if (which === 'cand') await one({ id: 'load', action: 'load', idleMs: 0 });
        const seen = new Set();
        for (let i = 0; i < 16 && seen.size < 4; i++) {
          if (overBudget()) { stdout('budget-stop sweep ' + i + '\n'); break; }
          if (which === 'cand' && lastSnap.flag !== 1) await one({ id: 'enter-' + i, action: 'enter', idleMs: 0 });
          await press('sel-' + i + '-up', 'up', 400);
          if (i > 0) await one({ id: 'sel-' + i + '-dial', action: 'dial', idleMs: 400 });
          const zone = activeZone(lastSnap);
          stdout('sweep ' + i + ' active ' + zone + ' name ' + (CUSTOM[zone] || '-') + '\n');
          if (!CUSTOM[zone] || seen.has(zone)) {
            await press('sel-' + i + '-ok', 'ok', 400);
            if (which === 'cand') await settle('sel-' + i + '-ok-settle');
            continue;
          }
          seen.add(zone);
          const atSelect = JSON.parse(JSON.stringify(lastSnap));
          await press('c' + zone + '-ok', 'ok', 400);
          if (which === 'cand') {
            await settle('c' + zone + '-ok-settle');
            if (lastSnap.flag !== 1) await one({ id: 'c' + zone + '-reenter', action: 'enter', idleMs: 0 });
          }
          const moves = {};
          for (const dir of ['up', 'down', 'left', 'right']) {
            const before = JSON.parse(JSON.stringify(lastSnap));
            await press('c' + zone + '-' + dir, dir, 400);
            moves[dir] = {
              before: { pos: before.pos, cur: before.cur, work1338: before.work1338, mirrorPos: before.mirrorPos, step5871: before.step5871 },
              after: { pos: lastSnap.pos, cur: lastSnap.cur, work1338: lastSnap.work1338, mirrorPos: lastSnap.mirrorPos, step5871: lastSnap.step5871, screen: lastSnap.screen, flag: lastSnap.flag },
            };
          }
          let sizeProbe = null;
          if (which === 'stock' && zone === 8) {
            const before = JSON.parse(JSON.stringify(lastSnap));
            await press('c3-info', 'info', 400);
            const afterInfo = JSON.parse(JSON.stringify(lastSnap));
            await one({ id: 'c3-sub', action: 'subdial', which: 'sub', idleMs: 300 });
            sizeProbe = { beforeDim: before.dim, beforeStep: before.step5871, before1de1: before.step1de1, afterInfoDim: afterInfo.dim, afterInfoStep: afterInfo.step5871, afterSubDim: lastSnap.dim, afterSubStep: lastSnap.step5871, afterSub1de1: lastSnap.step1de1 };
          }
          await press('c' + zone + '-exit', 'ok', 400);
          if (which === 'cand') await settle('c' + zone + '-exit-settle');
          await press('c' + zone + '-s1', 's1', 400);
          const afterS1 = JSON.parse(JSON.stringify(lastSnap));
          let afterAf = null;
          if (which === 'cand') {
            await press('c' + zone + '-af', 'afon', 400);
            await settle('c' + zone + '-af-settle');
            afterAf = JSON.parse(JSON.stringify(lastSnap));
          }
          zoneReport[zone] = { name: CUSTOM[zone], atSelect, moves, sizeProbe, afterExit: JSON.parse(JSON.stringify(lastSnap)), afterS1, afterAf };
          writeFileSync(join(outDir, 'zones.json'), JSON.stringify(zoneReport, null, 2) + '\n');
          stdout('zone-done ' + CUSTOM[zone] + ' step ' + (atSelect.step5871 || []).join(',') + ' pos ' + atSelect.pos + '\n');
        }
        if (which === 'cand' && zoneReport[8] && !overBudget()) {
          await mismatch(ctx, press, one, settle);
          writeFileSync(join(outDir, 'zones.json'), JSON.stringify(zoneReport, null, 2) + '\n');
        }
        if (which === 'cand' && !overBudget()) {
          try { await menuSave(press, one); }
          catch (e) { stdout('menu-save-error ' + String(e && e.message || e) + '\n'); }
        }
      }, env, deps);
    },
  });
} catch (e) {
  failed = String(e && e.stack || e);
  stderr(failed + '\n');
}

function escapeReg(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

async function menuSave(press, one) {
  await press('sv-menu', 'menu', 450);
  await one({ id: 'sv-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 });
  const keys = ['down', 'down', 'ok', 'ok', 'menu', 'down', 'ok', 'menu', 'down', 'ok', 'right', 'ok', 'menu', 'menu'];
  for (let i = 0; i < keys.length; i++) await press('sv-nav-' + i, keys[i], i === keys.length - 1 ? 800 : 450);
  stdout('menu-save-done\n');
}

function posBrief(snap) {
  return { pos: snap.pos, cur: snap.cur, mirrorPos: snap.mirrorPos, work1338: snap.work1338, step: snap.step5871, zoneLive: snap.zoneLive, mirrorZone: snap.mirrorZone, flag: snap.flag };
}
async function mismatch(ctx, press, one, settle) {
  stdout('mismatch-begin step ' + ((lastSnap.step5871 || []).join(',')) + ' flag ' + lastSnap.flag + ' mir ' + lastSnap.mirrorZone + '\n');
  if (lastSnap.flag !== 1) await one({ id: 'mm-enter', action: 'enter', idleMs: 0 });
  let guard = 0;
  while (activeZone(lastSnap) !== 8 && guard < 8) {
    await press('mm-up-' + guard, 'up', 400);
    await one({ id: 'mm-dial-' + guard, action: 'dial', idleMs: 400 });
    guard += 1;
  }
  const c3step = (lastSnap.step5871 || []).slice();
  await press('mm-c3-ok', 'ok', 400);
  await settle('mm-c3-settle');
  await one({ id: 'mm-home', action: 'home', max: 6, idleMs: 0 });
  guard = 0;
  while (lastSnap.zoneLive !== 6 && guard < 10) {
    await press('mm-live-up-' + guard, 'up', 400);
    if (lastSnap.zoneLive !== 6) await one({ id: 'mm-live-dial-' + guard, action: 'dial', idleMs: 400 });
    guard += 1;
    if (lastSnap.zoneLive === 6) break;
  }
  const afterC1 = JSON.parse(JSON.stringify(lastSnap));
  stdout('mismatch-c1-live ' + lastSnap.zoneLive + ' step ' + ((lastSnap.step5871 || []).join(',')) + '\n');
  await one({ id: 'mm-edit-enter', action: 'enter', idleMs: 0 });
  const natural = {};
  for (const dir of ['up', 'down']) {
    const before = JSON.parse(JSON.stringify(lastSnap));
    await press('mm-nat-' + dir, dir, 400);
    natural[dir] = { before: posBrief(before), after: posBrief(lastSnap) };
  }
  let trial = null;
  const c3sel = ((zoneReport[8].atSelect.step5871 || [1, 1]).join(','));
  const now = ((lastSnap.step5871 || []).join(','));
  if (now === c3sel) {
    const before = JSON.parse(JSON.stringify(lastSnap));
    let mode = null;
    try { mode = ctx.l.sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
    capture.trial = 'step-3-3';
    setKey(ctx, 0x5871, 0, 3);
    setKey(ctx, 0x5871, 1, 3);
    const afterMem = stepMem(ctx.l.sim);
    capture.trial = null;
    const moves = {};
    for (const dir of ['up', 'down']) {
      const b = JSON.parse(JSON.stringify(lastSnap));
      await press('mm-trial-' + dir, dir, 400);
      moves[dir] = { before: posBrief(b), after: posBrief(lastSnap) };
    }
    trial = {
      label: 'trial',
      trial: 'step-3-3',
      reason: 'C1 selection and the C3 editor held the same live 0x5871 bytes (' + now + '). This trial write sets live 0x5871 to 3,3, the pair both earlier sessions hold before a custom zone is selected and a pair UI 1987 and UI 1988 list, so the shooting step differs from the profile while the AF-ON editor moves C3.',
      mode,
      before: before.step5871,
      afterMem,
      moves,
    };
    writeFileSync(join(outDir, 'trial-write.json'), JSON.stringify(trial, null, 2) + '\n');
    stdout('trial-5871 ' + (before.step5871 || []).join(',') + ' -> ' + afterMem.join(',') + '\n');
  }
  await press('mm-exit', 'ok', 400);
  await settle('mm-exit-settle');
  const storedAfterEdit = lastSnap.stored ? JSON.parse(JSON.stringify(lastSnap.stored)) : null;
  await one({ id: 'sz-home', action: 'home', max: 6, idleMs: 0 });
  guard = 0;
  while (lastSnap.zoneLive !== 8 && guard < 10) {
    await press('sz-up-' + guard, 'up', 400);
    if (lastSnap.zoneLive !== 8) await one({ id: 'sz-dial-' + guard, action: 'dial', idleMs: 400 });
    guard += 1;
    if (lastSnap.zoneLive === 8) break;
  }
  const beforeSize = JSON.parse(JSON.stringify(lastSnap));
  await press('sz-open', 'up', 400);
  const afterOpen = JSON.parse(JSON.stringify(lastSnap));
  await press('sz-right', 'right', 400);
  const afterRight = JSON.parse(JSON.stringify(lastSnap));
  await one({ id: 'sz-dial', action: 'dial', idleMs: 300 });
  const afterDial = JSON.parse(JSON.stringify(lastSnap));
  await one({ id: 'sz-sub', action: 'subdial', which: 'sub', idleMs: 300 });
  const afterSub = JSON.parse(JSON.stringify(lastSnap));
  await press('sz-close', 'ok', 400);
  const dimOf = (s) => ({ dim: s.dim, step1de1: s.step1de1, zone: s.zoneLive, step: s.step5871, record: s.stored && s.stored.record, decoded: s.stored && s.stored.decoded });
  zoneReport.mismatch = {
    c3step, afterC1, natural, trial, storedAfterEdit,
    sizeProbe: {
      note: 'Stock start 02: INFO changed no key; sub-dial changed the zone 8 to 7 and did not change 0x1dd1. This probe, at MODE 0 on live C3, presses Right (T3m size-editor mark), the main dial, then the sub-dial, then OK.',
      before: dimOf(beforeSize),
      afterOpen: dimOf(afterOpen),
      afterRight: dimOf(afterRight),
      afterDial: dimOf(afterDial),
      afterSub: dimOf(afterSub),
      afterClose: dimOf(lastSnap),
    },
  };
  stdout('mismatch-done live ' + lastSnap.zoneLive + ' step ' + ((lastSnap.step5871 || []).join(',')) + '\n');
}

let nvramError = null;
try {
  if (result && typeof result.nvramDoc === 'function') {
    const doc = result.nvramDoc();
    if (doc) {
      writeFileSync(join(outDir, 'nvram.json'), JSON.stringify(doc));
      if (which === 'cand') writeFileSync(resolve('work/out/cand-nvram.json'), JSON.stringify(doc));
    }
    writeFileSync(join(outDir, 'seed-sha.txt'), (result.seedSha256 || '') + '\n');
  }
} catch (e) { nvramError = String(e && e.message || e); }
writeFileSync(join(outDir, 'setters.json'), JSON.stringify(capture.rows.map(slim), null, 2) + '\n');
writeFileSync(join(outDir, 'zones.json'), JSON.stringify(zoneReport, null, 2) + '\n');
const summary = {
  which,
  ok: !!(result && result.ok) && !failed,
  failed: failed || (result && result.failed) || null,
  ms: Date.now() - t0,
  nvramError,
  zones: Object.keys(zoneReport),
  setters: capture.rows.length,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
stdout(JSON.stringify(summary) + '\n');
appendFileSync(resolve('work/out/cmd/ledger.md'), '\n## ' + capId + ' ' + which + '\n\nCommand: `' + capCmd + '`.\n\nResult: ' + (summary.ok ? 'exit 0' : 'failed') + '. ms ' + summary.ms + '. zones ' + summary.zones.join(',') + '.\n');
scriptExit(summary.ok ? 0 : 1);
