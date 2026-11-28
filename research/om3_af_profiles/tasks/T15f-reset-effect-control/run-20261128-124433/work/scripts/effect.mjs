// T15f stock-only reset effect. One session per process. Passthrough only.
// --dry imports the harness, checks the firmware table, and does not call runZone.
// reset | reboot | control | creboot each call runZone once.
import { createHash } from 'node:crypto';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '/run-20261128-103646/ref/';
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

const IMAGE_BASE = 0x60021020;
const MAIN_SHA = '5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59';
const RES_SHA = '3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059';
const KNOWN_5B82 = 0x62920ca6;
const KNOWN_8B54 = 0x629529b0;
const SETTER = 0x60063431;
const RECORD = 0x600624d3;
const WAIT_MARKS = [0, 1500, 5000];
const RESET_IDS = [0x3, 0x19, 0x6b6, 0x2726, 0x1, 0x10, 0x6bd, 0x6be, 0x6c1, 0x4, 0x18, 0x6, 0x6c6, 0x6c5];
const PLANT_KEYS = new Set([0x8b54, 0xc021, 0x5b82]);
const CHAIN = [
  [0x618bb95d, 'FUN_618bb95d', true],
  [0x618bb0b8, 'FUN_618bb0b8', true],
  [0x618bae0b, 'FUN_618bae0b', true],
  [0x618d7d3f, 'FUN_618d7d3f', true],
  [0x618cfda1, 'FUN_618cfda1', true],
  [0x604193ca, 'FUN_604193ca', true],
  [0x60063962, 'FUN_60063962', true],
  [0x6006398b, 'FUN_6006398b', true],
  [0x60063116, 'FUN_60063116', true],
  [0x600630a3, 'FUN_600630a3', true],
  [0x6004f3bd, 'FUN_6004f3bd', true],
  [SETTER, 'setter', true],
];

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const argv = process.argv.slice(2);
const dry = argv.includes('--dry');
const capAt = argv.indexOf('--cap');
const mode = argv.find((a) => ['reset', 'reboot', 'control', 'creboot'].includes(a)) || (dry ? 'dry' : '');
const capId = capAt >= 0 ? argv[capAt + 1] : (dry ? '00' : { reset: '01', reboot: '02', control: '03', creboot: '04' }[mode]);
const capCmd = 'node26 work/scripts/effect.mjs ' + argv.join(' ');

function stdout(s) { process.stdout.write(s); }
function stderr(s) { process.stderr.write(s); }
function scriptExit(code) {
  mkdirSync(resolve('work/out/cmd'), { recursive: true });
  writeFileSync(resolve('work/out/cmd', capId + '-script-exit.txt'), String(code) + '\n');
  process.exit(code);
}
if (!capId || (!dry && !mode)) {
  stderr('usage: node26 work/scripts/effect.mjs --dry --cap 00\n       node26 work/scripts/effect.mjs reset|reboot|control|creboot --cap NN\n');
  scriptExit(2);
}
mkdirSync(resolve('work/out/cmd'), { recursive: true });
writeFileSync(resolve('work/out/cmd', capId + '-command.txt'), capCmd + '\n');

function shaFile(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}
function docSha(doc) {
  return createHash('sha256').update(JSON.stringify(doc)).digest('hex');
}
function u16at(image, addr) {
  return image.readUInt16LE(addr - IMAGE_BASE);
}
function u32at(image, addr) {
  return image.readUInt32LE(addr - IMAGE_BASE);
}
function widthOf(key) {
  const bits = key & 7;
  if (bits === 4) return 4;
  if (bits === 2) return 2;
  return 1;
}
function staticTable() {
  const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
  const entryOff = (0x619954b8 + 0x1f * 8) - IMAGE_BASE;
  const delta = image.readUInt32LE(entryOff);
  const target = image.readUInt32LE(entryOff + 4);
  const opcode = image[0x618cfda1 - IMAGE_BASE];
  const low = [];
  for (const id of RESET_IDS) {
    if (id >= 0x8d0) continue;
    const addr = 0x6062555c + id * 4;
    low.push({ id, key: u16at(image, addr), index: u16at(image, addr + 2), addr });
  }
  const hi = 0x6061dd72 + 0x2726 * 4;
  const row = {
    imageBytes: image.length,
    opcodeAt618cfda1: opcode,
    tableAddr: 0x619954b8,
    entryAddr: 0x619954b8 + 0x1f * 8,
    delta,
    target,
    deltaIsAFFF: delta === 0xafff,
    uiLow: low,
    ui2726Addr: hi,
    ui2726key: u16at(image, hi),
    ui2726next: u16at(image, hi + 2),
  };
  mkdirSync(resolve('work/out/static'), { recursive: true });
  writeFileSync(resolve('work/out/static/yes-table.json'), JSON.stringify(row, null, 2) + '\n');
  return row;
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
let PLAN, T15_CLOCK, runZone, driveSession, readGetter, readGetterWord, captureState;
try {
  ({ PLAN, T15_CLOCK } = await import(href('plan_v9.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession, readGetterWord } = await import(href('real_v17.mjs')));
  ({ readGetter } = await import(href('afon_hooks_v13.mjs')));
  ({ captureState } = await import(href('state_v1.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}

function copyOp(op, patch = {}) { return { ...op, ...patch }; }
function bootOps() {
  const art = PLAN.sessions['p-art-k1'];
  const boot = [];
  for (const op of art.ops) {
    if (String(op.id).includes('-art-')) break;
    if (String(op.id).includes('link-')) continue;
    boot.push(op);
  }
  if (boot.length < 5) throw new Error('stock boot prefix short');
  return boot;
}
function resetOps() {
  const src = PLAN.sessions['p-a-open'].ops;
  const names = ['home', 'menu-down', 'menu-up', 'seek', 'enter', 'row', 'yes'];
  const reset = names.map((name) => {
    const op = src.find((item) => item.id === 'pao-rs-' + name);
    if (!op) throw new Error('missing reset op ' + name);
    const id = 'stk-rs-' + name;
    return name === 'yes' ? copyOp(op, { id, idleMs: 0 }) : copyOp(op, { id });
  });
  const backSrc = src.find((item) => item.id === 'pao-rs-back');
  if (!backSrc) throw new Error('missing pao-rs-back');
  return { reset, back: copyOp(backSrc, { id: 'stk-rs-back' }) };
}
const builtBoot = bootOps();
const builtReset = resetOps();
const table = staticTable();
if (!table.deltaIsAFFF || table.opcodeAt618cfda1 !== 0x1c) {
  stderr('static table check failed ' + JSON.stringify(table) + '\n');
  scriptExit(1);
}

if (dry) {
  const mainSha = shaFile(resolve('inputs/00_0100_50000020.decoded.bin'));
  const resSha = shaFile(resolve('inputs/02_0106_458c0020.decoded.bin'));
  if (mainSha !== MAIN_SHA) { stderr('main sha ' + mainSha + '\n'); scriptExit(1); }
  if (resSha !== RES_SHA) { stderr('res sha ' + resSha + '\n'); scriptExit(1); }
  const yes = builtReset.reset.find((op) => op.id === 'stk-rs-yes');
  if (!yes || yes.idleMs !== 0 || yes.action !== 'walk' || yes.pattern !== '^Yes$') {
    stderr('yes op is not the plan walk\n');
    scriptExit(1);
  }
  stdout('main-sha ' + mainSha + '\n');
  stdout('res-sha ' + resSha + '\n');
  stdout('table ' + JSON.stringify({ delta: table.delta, target: table.target, uiLow: table.uiLow, ui2726: table.ui2726key }) + '\n');
  stdout('boot ' + builtBoot.map((op) => op.id).join(',') + '\n');
  stdout('reset ' + builtReset.reset.map((op) => op.id).join(',') + ' back ' + builtReset.back.id + '\n');
  stdout('dry-ok\n');
  scriptExit(0);
}

const outDir = resolve('work/out', mode);
mkdirSync(outDir, { recursive: true });
const opPath = join(outDir, 'ops.jsonl');
const callPath = join(outDir, 'calls.jsonl');
const hitPath = join(outDir, 'hits.jsonl');
const pointPath = join(outDir, 'checkpoints.jsonl');
for (const p of [opPath, callPath, hitPath, pointPath]) writeFileSync(p, '');

let currentOp = 'before-drive';
let traceCtx = null;
let yesAt = null;
let callLines = 0;
let hitLines = 0;
let callDrop = 0;
let hitDrop = 0;
const CALL_CAP = 500;
const HIT_CAP = 4000;
const byLabel = new Map();
const setterByKey = new Map();
const caById = new Map();
const r62ByKey = new Map();
const r8bByKey = new Map();
const cfdaById = new Map();
let ranges = [];
let plantInfo = null;
const checkpoints = [];

function bump(map, key) { map.set(key, (map.get(key) || 0) + 1); }
function inWindow() {
  const op = String(currentOp);
  return op.includes('rs-') || op.startsWith('wait') || op.startsWith('af-') || op.startsWith('plant');
}
function stackWords(sim) {
  try {
    const regs = sim.m.getRegs();
    const sp = regs[8] >>> 0;
    const words = [];
    for (let i = 0; i < 8; i++) words.push(sim.u32((sp + i * 4) >>> 0) >>> 0);
    return { sp, mdr: regs[11] >>> 0, stackWords: words, stackNote: 'eight words at SP; not an unwound call chain' };
  } catch (e) {
    return { error: String(e && e.message || e) };
  }
}
function elapsed(ctx) {
  if (yesAt === null || !ctx) return null;
  return (ctx.l.lab_time() - yesAt) / 1e6;
}
function readScreen(ctx) {
  try {
    const view = ctx.screen();
    return { highlight: view && view.highlight || null, texts: view && view.texts || [], error: view && view.error || null, where: ctx.s.screen() };
  } catch (e) {
    return { error: String(e && e.message || e), texts: [], highlight: null, where: null };
  }
}
function gate8050(ctx) {
  try {
    const b = ctx.l.sim.read(0x8050, 4);
    return b[0] | (b[1] << 8);
  } catch (e) {
    return { error: String(e && e.message || e) };
  }
}
function taskRows(ctx) {
  const rows = [];
  try {
    for (const [tid, info] of ctx.l.nk.tasks()) {
      const entry = Array.isArray(info) ? (info[0] == null ? null : info[0] >>> 0) : null;
      const state = Array.isArray(info) ? info[1] : info;
      if (state === 'DMT') continue;
      rows.push({ tid, entry, state });
    }
  } catch (e) {
    return [{ error: String(e && e.message || e) }];
  }
  return rows;
}
function interesting(label, r) {
  if (inWindow()) return true;
  if (label === 'setter') return PLANT_KEYS.has(r.d0 & 0xffff);
  if (label === 'FUN_618cfda1' || label === 'FUN_618d7d3f') {
    const id = r.d0 & 0xffff;
    return id === 0xffff || id >= 0x5000;
  }
  if (label === 'FUN_604193ca') return RESET_IDS.includes(r.d0 & 0xffff) || (caById.get(r.d0 & 0xffff) || 0) === 1;
  if (label === 'FUN_6006398b' || label === 'FUN_60063962' || label === 'FUN_618bb95d' || label === 'FUN_618bb0b8' || label === 'FUN_618bae0b' || label === 'FUN_600630a3' || label === 'FUN_60063116' || label === 'FUN_6004f3bd') return true;
  return (byLabel.get(label) || 0) <= 3;
}
function noteCall(ctx, label, r) {
  bump(byLabel, label);
  const d0 = r.d0 & 0xffff;
  if (label === 'setter') bump(setterByKey, d0);
  else if (label === 'FUN_604193ca') bump(caById, d0);
  else if (label === 'FUN_60063962') bump(r62ByKey, d0);
  else if (label === 'FUN_6006398b') bump(r8bByKey, d0);
  else if (label === 'FUN_618cfda1') bump(cfdaById, d0);
  if (!interesting(label, r)) return;
  if (callLines >= CALL_CAP) { callDrop += 1; return; }
  callLines += 1;
  const row = {
    n: callLines, op: currentOp, label, d0, d1: r.d1 >>> 0, a0: r.a0 >>> 0, a1: r.a1 >>> 0,
    pc: r.pc >>> 0, mdr: r.mdr >>> 0, t: ctx.l.lab_time(), elapsedMs: elapsed(ctx),
    gate8050: gate8050(ctx),
  };
  if (label === 'setter') row.index = r.d1 & 0xffff;
  Object.assign(row, stackWords(ctx.l.sim));
  appendFileSync(callPath, JSON.stringify(row) + '\n');
}
function recordHit(rec) {
  if (!traceCtx) return;
  if (hitLines >= HIT_CAP) { hitDrop += 1; return; }
  hitLines += 1;
  const row = {
    n: hitLines, op: currentOp, id: rec.id, dir: rec.dir, addr: rec.addr >>> 0,
    value: rec.value >>> 0, size: rec.size, pc: rec.pc >>> 0,
    t: traceCtx.l.lab_time(), elapsedMs: elapsed(traceCtx),
  };
  if (hitLines <= 80) Object.assign(row, stackWords(traceCtx.l.sim));
  appendFileSync(hitPath, JSON.stringify(row) + '\n');
}
function installWatches(lab, plants) {
  const m = lab.sim.m;
  const orig = m.setWatchpoints.bind(m);
  m.setWatchpoints = (list, opts = {}) => {
    const rest = (list || []).filter((r) => !String(r.id || '').startsWith('t15f-'));
    const userLog = opts.onLog;
    return orig([...rest, ...ranges], {
      onLog(rec) {
        if (String(rec.id || '').startsWith('t15f-')) {
          try { recordHit(rec); } catch { /* observation only */ }
        }
        if (userLog) userLog(rec);
      },
    });
  };
  ranges = [];
  for (const plant of plants) {
    if (!plant.addr) continue;
    ranges.push({ id: 't15f-' + plant.name, lo: plant.addr >>> 0, hi: (plant.addr + plant.size) >>> 0, kind: 2, stop: false });
    const alias = (plant.addr + 0x40000000) >>> 0;
    ranges.push({ id: 't15f-' + plant.name + '-alias', lo: alias, hi: (alias + plant.size) >>> 0, kind: 2, stop: false });
  }
  let err = null;
  while (ranges.length) {
    try { m.setWatchpoints([]); err = null; break; }
    catch (e) { err = String(e && e.message || e); ranges.pop(); }
  }
  stdout('watches ' + ranges.map((r) => r.id).join(',') + (err ? ' err ' + err : '') + '\n');
  return { ids: ranges.map((r) => r.id), err };
}
function layer(ctx, addr, label) {
  const note = (_h, r) => { try { noteCall(ctx, label, r); } catch { /* observation only */ } };
  try {
    ctx.l.wrap(addr, (prev) => (h, r) => { note(h, r); return prev(h, r); }, 't15f-' + label);
    return 'wrap';
  } catch (e) {
    if (!/no hook/.test(String(e && e.message || e))) return 'wrap-error ' + String(e && e.message || e);
    try {
      ctx.l.observe(addr, (_lab, r) => note(null, r), 'obs-t15f-' + label);
      return 'observe';
    } catch (e2) {
      return 'observe-error ' + String(e2 && e2.message || e2);
    }
  }
}
function recordBase(ctx, key) {
  const saved = ctx.l.sim.registers();
  try {
    const r = ctx.l.call(ctx.native(RECORD), { d0: key }, null, null, 200000);
    const rec = r.a0 >>> 0;
    if (!rec) return { key, rec: 0, base: 0 };
    const base = ctx.l.sim.u32((rec + 4) >>> 0) >>> 0;
    return { key, rec, base };
  } catch (e) {
    return { key, error: String(e && e.message || e), rec: 0, base: 0 };
  } finally {
    try { ctx.l.sim.reset(saved); } catch { /* registers already lost */ }
  }
}
function plantSites(ctx) {
  const sites = [];
  const spec = [
    { name: '8b54', key: 0x8b54, index: 163, known: KNOWN_8B54 },
    { name: 'c021', key: 0xc021, index: 0, known: null },
    { name: '5b82', key: 0x5b82, index: 0, known: KNOWN_5B82 },
  ];
  for (const item of spec) {
    const rec = recordBase(ctx, item.key);
    const size = widthOf(item.key);
    let addr = rec.base ? (rec.base + item.index * size) >>> 0 : 0;
    let source = rec.base ? 'record+4' : 'none';
    if (!addr && item.known) { addr = item.known; source = 'fallback'; }
    sites.push({ ...item, ...rec, size, addr, source, knownMatch: item.known ? addr === item.known : null });
  }
  return sites;
}
const TASK_LABELS = new Set(['fresh', 'after-plants', 'yes+0', 'yes+1500', 'yes+5000', 'after-stk-rs-back', 'after-boot', 'before-end']);
function checkpoint(ctx, label) {
  const t = ctx.l.lab_time();
  let cells = null;
  let cellsError = null;
  try { cells = Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i) & 0xffff); }
  catch (e) { cellsError = String(e && e.message || e); }
  let work = null;
  let focus = null;
  try { work = readGetterWord(ctx, 0x8b54, 163) >>> 0; } catch (e) { work = String(e && e.message || e); }
  try { focus = readGetter(ctx, 0xc021, 0) & 0xffff; } catch (e) { focus = String(e && e.message || e); }
  let slots = null;
  let slotError = null;
  try { slots = captureState(ctx, readGetter, null).slots; }
  catch (e) { slotError = String(e && e.message || e); }
  const screen = readScreen(ctx);
  const saves = (ctx.saveEvents || []).map((e) => ({ store: e.store, posted: e.posted, status: e.status }));
  const row = {
    label, op: currentOp, t, elapsedMs: elapsed(ctx),
    timeNote: 't and yesAt are ctx.l.lab_time() nanoseconds. elapsedMs is lab time since the Yes walk returned.',
    work8b54: work, focusC021: focus, cells, cellsError, slots, slotError,
    gate8050: gate8050(ctx), screen, saves,
  };
  if (TASK_LABELS.has(label)) row.tasks = taskRows(ctx);
  appendFileSync(pointPath, JSON.stringify(row) + '\n');
  checkpoints.push(row);
  stdout('checkpoint ' + label + ' work ' + work + ' focus ' + focus + ' cell0 ' + (cells ? cells[0] : cellsError) + ' gate ' + row.gate8050 + '\n');
  return row;
}
function idleTo(ctx, target) {
  while (ctx.l.lab_time() + 1e5 < target) {
    const leftMs = (target - ctx.l.lab_time()) / 1e6;
    ctx.idle(Math.min(200, Math.max(1, leftMs)));
  }
}
function escRe(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function isCaf(t) {
  const s = String(t);
  if (s.includes('C-AF+') || s.includes('S-AF')) return false;
  return s === 'C-AF' || s.endsWith('@C-AF') || s.endsWith(' C-AF');
}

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

let seedDoc = null;
if (mode === 'reboot' || mode === 'creboot') {
  const seedMode = mode === 'reboot' ? 'reset' : 'control';
  const seedPath = resolve('work/out', seedMode, 'nvram.json');
  const shaPath = resolve('work/out', seedMode, 'nvram.sha256');
  seedDoc = JSON.parse(readFileSync(seedPath, 'utf8'));
  const got = docSha(seedDoc);
  const expect = readFileSync(shaPath, 'utf8').trim();
  if (got !== expect) {
    stderr('seed sha ' + got + ' expected ' + expect + '\n');
    scriptExit(1);
  }
  stdout('seed-sha ' + got + '\n');
}

const spec = {
  id: 't15f-' + mode,
  kind: 'persist',
  role: 'k1',
  hooks: false,
  overlay: null,
  image: 'stock',
  help: false,
  rowLabel: false,
  writerCalls: null,
  persist: true,
  clock: T15_CLOCK,
  stock: true,
  explanation: 'T15f stock ' + mode + '. No AF-ON hook and no candidate overlay. EMULATOR-ONLY. Role: behaviour.',
  change: 'none',
  seed: seedDoc,
};

stdout('session ' + mode + ' hooks false image stock\n');
const t0 = Date.now();
let result;
let failed = null;
const startedPath = resolve('work/out/cmd', capId + '-started.txt');
writeFileSync(startedPath, 'before-runZone\n');
stdout('EMU-START yes\n');
try {
  result = await runZone({
    checkout: 'om-emu',
    outDir,
    outPath: join(outDir, 'session.jsonl'),
    tag: spec.id,
    candidate: false,
    help: false,
    rowLabel: false,
    fatalShots: true,
    overlayCsv: null,
    explanation: spec.explanation,
    change: spec.change,
    nvramSeed: spec.seed,
    clock: spec.clock,
    saveWitness: true,
    async drive(ctx) {
      traceCtx = ctx;
      const how = [];
      for (const [addr, label] of CHAIN) how.push(label + '=' + layer(ctx, ctx.native(addr), label));
      let caseHow = 'skipped';
      if (table.target) {
        try {
          ctx.l.observe(ctx.native(table.target), (_lab, r) => { try { noteCall(ctx, 'case_FFFF', r); } catch { /* observation only */ } }, 'obs-t15f-case');
          caseHow = 'observe ' + table.target.toString(16);
        } catch (e) { caseHow = 'observe-error ' + String(e && e.message || e); }
      }
      stdout('layers ' + how.join(' ') + ' case ' + caseHow + '\n');
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate }) => {
        async function perform(op) {
          currentOp = op.id;
          stdout('op ' + op.id + '\n');
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, op.value); }
          catch (e) { error = String(e && e.stack || e); }
          appendFileSync(opPath, JSON.stringify({
            op: op.id, action: op.action, error, t: ctx.l.lab_time(),
            result: performed && performed.result || null,
          }) + '\n');
          if (error) throw new Error(op.id + ' ' + error);
          return performed;
        }
        currentOp = 'loaded';
        try { checkpoint(ctx, 'loaded'); } catch (e) { stdout('loaded-checkpoint ' + String(e && e.message || e) + '\n'); }
        for (const op of builtBoot) await perform(op);
        const sites = plantSites(ctx);
        writeFileSync(join(outDir, 'sites.json'), JSON.stringify(sites, null, 2) + '\n');
        stdout('sites ' + sites.map((s) => s.name + '@' + (s.addr || 0).toString(16) + '/' + s.source).join(' ') + '\n');
        currentOp = 'fresh';
        const fresh = checkpoint(ctx, 'fresh');
        installWatches(ctx.l, sites);
        if (mode === 'reboot' || mode === 'creboot') {
          currentOp = 'after-boot';
          checkpoint(ctx, 'after-boot');
          return;
        }
        const freshWork = fresh.work8b54 >>> 0;
        const plant8 = freshWork === 5 ? 10 : 5;
        currentOp = 'plant-8b54';
        await perform({ id: 'plant-8b54', action: 'set', setterKey: 0x8b54, index: 163, value: plant8, idleMs: 0 });
        const back8 = readGetterWord(ctx, 0x8b54, 163) >>> 0;
        if (back8 !== plant8) throw new Error('8b54 readback ' + back8 + ' planted ' + plant8);
        const freshFocus = fresh.focusC021 & 0xffff;
        const afSteps = [];
        async function pressKey(id, key) {
          await perform({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 });
          await perform({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: 450 });
        }
        await pressKey('af-menu', 'menu');
        await perform({ id: 'af-seek', action: 'seek', key: 'left', pattern: '@A02C@AF Mode', max: 40, idleMs: 0 });
        let scr = readScreen(ctx);
        afSteps.push({ step: 'seek', screen: scr, focus: readGetter(ctx, 0xc021, 0) & 0xffff });
        for (let i = 0; i < 8 && !String(scr.highlight || '').includes('@A02C@AF Mode'); i++) {
          await pressKey('af-down' + i, 'down');
          scr = readScreen(ctx);
        }
        let focusNow = readGetter(ctx, 0xc021, 0) & 0xffff;
        let method = null;
        if (String(scr.highlight || '').includes('@A02C@AF Mode')) {
          await pressKey('af-right', 'right');
          focusNow = readGetter(ctx, 0xc021, 0) & 0xffff;
          scr = readScreen(ctx);
          afSteps.push({ step: 'right', focus: focusNow, screen: scr });
          if (focusNow !== freshFocus) method = 'menu-right';
        }
        if (!method) {
          try {
            await perform({ id: 'af-enter', action: 'walk', pattern: escRe('@A02C@AF Mode'), idleMs: 0 });
            scr = readScreen(ctx);
            afSteps.push({ step: 'enter', screen: scr });
            for (let i = 0; i < 4 && !method; i++) {
              const row = (scr.texts || []).find(isCaf);
              if (row) {
                await perform({ id: 'af-caf', action: 'walk', pattern: escRe(row), idleMs: 0 });
                focusNow = readGetter(ctx, 0xc021, 0) & 0xffff;
                scr = readScreen(ctx);
                afSteps.push({ step: 'caf', row, focus: focusNow, screen: scr });
                if (focusNow !== freshFocus) method = 'menu-walk';
                break;
              }
              await pressKey('af-list' + i, 'down');
              scr = readScreen(ctx);
            }
          } catch (e) {
            afSteps.push({ step: 'enter-error', error: String(e && e.message || e) });
          }
        }
        if (!method) {
          const fallback = freshFocus === 2 ? 0 : 2;
          await perform({ id: 'af-setter', action: 'set', setterKey: 0xc021, index: 0, value: fallback, idleMs: 0 });
          focusNow = readGetter(ctx, 0xc021, 0) & 0xffff;
          method = focusNow !== freshFocus ? 'setter-fallback' : 'unchanged';
          afSteps.push({ step: 'setter', fallback, focus: focusNow });
        }
        try { await perform({ id: 'plant-home', action: 'home', max: 8, idleMs: 0 }); }
        catch (e) { stdout('plant-home-error ' + String(e && e.message || e) + '\n'); afSteps.push({ step: 'home-error', error: String(e && e.message || e) }); }
        currentOp = 'plant-5b82';
        await perform({ id: 'plant-5b82', action: 'set', setterKey: 0x5b82, index: 0, value: 0x15e5, idleMs: 0 });
        const cell0 = readGetter(ctx, 0x5b82, 0) & 0xffff;
        if (cell0 !== 0x15e5) throw new Error('5b82 readback ' + cell0);
        focusNow = readGetter(ctx, 0xc021, 0) & 0xffff;
        const workNow = readGetterWord(ctx, 0x8b54, 163) >>> 0;
        if (method === 'unchanged' && focusNow !== freshFocus) method = 'menu-on-exit';
        plantInfo = {
          method, freshWork, plant8, readback8: back8, workAfterMenu: workNow, freshFocus, focus: focusNow, cell0, afSteps,
          named: 'AF Mode', menuText: '@A02C@AF Mode', settingName: 'MODE_FOCUS', uiId: 0x19, key: 0xc021, index: 0,
        };
        writeFileSync(join(outDir, 'plants.json'), JSON.stringify(plantInfo, null, 2) + '\n');
        stdout('plants method ' + method + ' work ' + workNow + ' focus ' + focusNow + ' cell0 ' + cell0 + '\n');
        if (method === 'unchanged') stdout('AF Mode getter did not change; continuing with the other two plants\n');
        currentOp = 'after-plants';
        checkpoint(ctx, 'after-plants');
        if (mode === 'control') {
          // The reset session's store M save was a menu exit. Repeat that after the last plant so the saved document includes all three.
          await pressKey('flush-menu', 'menu');
          await perform({ id: 'flush-home', action: 'home', max: 8, idleMs: 0 });
          currentOp = 'before-end';
          checkpoint(ctx, 'before-end');
          return;
        }
        for (const op of builtReset.reset) {
          await perform(op);
          if (op.id !== 'stk-rs-yes') continue;
          yesAt = ctx.l.lab_time();
          stdout('yes-at ' + yesAt + '\n');
          for (const ms of WAIT_MARKS) {
            if (ms > 0) idleTo(ctx, yesAt + ms * 1e6);
            currentOp = 'wait-' + ms;
            checkpoint(ctx, 'yes+' + ms);
          }
          const endElapsed = (ctx.l.lab_time() - yesAt) / 1e6;
          if (endElapsed < 5000) throw new Error('wait ended at ' + endElapsed + ' ms');
          await perform(builtReset.back);
          currentOp = 'after-back';
          checkpoint(ctx, 'after-' + builtReset.back.id);
        }
      }, env);
    },
  });
} catch (e) {
  failed = String(e && e.stack || e);
  stderr(failed + '\n');
}
let doc = null;
let docError = null;
try { doc = result && result.nvramDoc ? result.nvramDoc() : null; }
catch (e) { docError = String(e && e.message || e); }
const sha = docSha(doc);
if (mode === 'reset' || mode === 'control') {
  writeFileSync(join(outDir, 'nvram.json'), JSON.stringify(doc));
  writeFileSync(join(outDir, 'nvram.sha256'), sha + '\n');
}
function mapRows(map) {
  return [...map.entries()].map(([k, n]) => ({ k, n })).sort((a, b) => b.n - a.n);
}
const summary = {
  mode, ok: !!(result && result.ok) && !failed, failed: failed || (result && result.failed) || null,
  ms: Date.now() - t0, calls: callLines, callDrop, hits: hitLines, hitDrop,
  yesAt, nvramSha256: sha, nvramNull: doc === null, docError,
  seedSha256: result && result.seedSha256 || null,
  byLabel: mapRows(byLabel), setterByKey: mapRows(setterByKey), caById: mapRows(caById),
  reset62ByKey: mapRows(r62ByKey), reset8bByKey: mapRows(r8bByKey), cfdaById: mapRows(cfdaById),
  plantInfo: plantInfo && { ...plantInfo, afSteps: undefined },
  checkpoints: checkpoints.map((c) => ({
    label: c.label, elapsedMs: c.elapsedMs, work8b54: c.work8b54, focusC021: c.focusC021,
    cell0: c.cells && c.cells[0], cells: c.cells, gate8050: c.gate8050,
    saves: (c.saves || []).length, tasks: c.tasks ? c.tasks.length : null,
    highlight: c.screen && c.screen.highlight, where: c.screen && c.screen.where,
  })),
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
stdout(JSON.stringify({ mode, ok: summary.ok, ms: summary.ms, sha, calls: callLines, hits: hitLines }) + '\n');
scriptExit(summary.ok ? 0 : 1);
