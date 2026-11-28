// T15e read-only reset trace. One session per process. Passthrough only.
// --dry imports the harness and builds both plans. It does not call runZone.
import { createHash } from 'node:crypto';
import { appendFileSync, fsyncSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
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

const SEED_PATH = 'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/out/t15r5-identity/nvram-p-a-save.json';
const SEED_SHA = '69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea';
const LIVE = 0x62920ca6;
const LIVE_N = 32;
const ALIAS = (LIVE + 0x40000000) >>> 0;
const EXT = 0xa031eeb0;
const RESET_FN = 0x6006398b;
const SETTER = 0x60063431;
const HLE = 0xa2100007;
const PLANT_INDEX = 0;
const PLANT_VALUE = 0x15e5;
const WAIT_MARKS = [0, 800, 1500, 5000];

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

function stdout(s) {
  writeSync(1, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* before the directory exists */ }
}
function stderr(s) {
  writeSync(2, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* before the directory exists */ }
}

const dry = process.argv.includes('--dry');
const which = process.argv[2];
const capId = dry ? '00' : (which === 'hooked' ? '01' : '02');
const capCmd = dry ? 'node26 work/scripts/trace.mjs --dry' : 'node26 work/scripts/trace.mjs ' + which;
mkdirSync(resolve('work/out/cmd'), { recursive: true });
writeFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), '');
writeFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), '');
if (!dry && which !== 'hooked' && which !== 'stock') {
  stderr('usage: node26 work/scripts/trace.mjs --dry\n       node26 work/scripts/trace.mjs hooked|stock\n');
  process.exit(2);
}

function scriptExit(code) {
  mkdirSync(resolve('work/out/cmd'), { recursive: true });
  writeFileSync(resolve('work/out/cmd', capId + '-command.txt'), capCmd + '\n');
  writeFileSync(resolve('work/out/cmd', capId + '-script-exit.txt'), String(code) + '\n');
  try { fsyncSync(1); } catch { /* a pipe may refuse fsync */ }
  try { fsyncSync(2); } catch { /* a pipe may refuse fsync */ }
  process.exit(code);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;

let PLAN;
let T15_CLOCK;
let T8_OVERLAY;
let T15_UNNAMED;
let T15_NAMED;
let runZone;
let driveSession;
let readGetter;
let captureState;
try {
  ({ PLAN, T15_CLOCK, T8_OVERLAY } = await import(href('plan_v9.mjs')));
  ({ T15_UNNAMED, T15_NAMED } = await import(href('afon_hooks_v13.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession } = await import(href('real_v17.mjs')));
  ({ readGetter } = await import(href('afon_hooks_v13.mjs')));
  ({ captureState } = await import(href('state_v1.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}

function docSha(doc) {
  return createHash('sha256').update(JSON.stringify(doc)).digest('hex');
}
function loadSeed() {
  const doc = JSON.parse(readFileSync(resolve(SEED_PATH), 'utf8'));
  const sha = docSha(doc);
  return { doc, sha };
}

function copyOp(op, patch = {}) {
  return { ...op, ...patch };
}
function hookedOps() {
  const src = PLAN.sessions['p-a-open'].ops;
  const ops = [];
  let yes = null;
  let back = null;
  for (const op of src) {
    if (op.id === 'pao-rs-yes') yes = copyOp(op, { idleMs: 0 });
    else if (op.id === 'pao-rs-back') back = copyOp(op);
    else if (!yes) ops.push(op);
  }
  if (!yes || !back) throw new Error('p-a-open reset ops missing');
  ops.push(yes);
  return { ops, back };
}
function stockOps() {
  const art = PLAN.sessions['p-art-k1'];
  const boot = [];
  for (const op of art.ops) {
    if (String(op.id).includes('-art-')) break;
    boot.push(op);
  }
  if (boot.length < 5) throw new Error('stock boot prefix short');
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
  const plant = { id: 'stk-plant', action: 'set', setterKey: 0x5b82, index: PLANT_INDEX, value: PLANT_VALUE, idleMs: 0 };
  return { ops: [...boot, plant, ...reset], back: copyOp(backSrc, { id: 'stk-rs-back' }) };
}
function specFor(kind, seed) {
  if (kind === 'hooked') {
    const built = hookedOps();
    const src = PLAN.sessions['p-a-open'];
    return {
      id: 't15e-hooked', kind: 'persist', role: src.role, hooks: true, overlay: T8_OVERLAY, image: 'candidate',
      help: true, rowLabel: true, writerCalls: null, persist: true, clock: T15_CLOCK, nvramFrom: 'p-a-save',
      explanation: 'T15e reset trace: p-a-open hooked and seeded from the retained nvram-p-a-save.json, through pao-rs-yes, then 5000 ms, then pao-rs-back. EMULATOR-ONLY. Role: behaviour.',
      change: src.change,
      seed: seed.doc,
      ops: built.ops,
      back: built.back,
    };
  }
  const built = stockOps();
  return {
    id: 't15e-stock', kind: 'persist', role: 'k1', hooks: false, overlay: null, image: 'stock',
    help: false, rowLabel: false, writerCalls: null, persist: true, clock: T15_CLOCK, stock: true,
    explanation: 'T15e stock control: fresh boot, no AF-ON hook, one unnamed 0x5b82 cell written through the setter, then the same reset path and 5000 ms wait. EMULATOR-ONLY. Role: behaviour.',
    change: 'none',
    seed: null,
    ops: built.ops,
    back: built.back,
  };
}

const seed = loadSeed();
const hooked = specFor('hooked', seed);
const stock = specFor('stock', seed);
if (!T15_UNNAMED.includes(PLANT_INDEX)) throw new Error('plant index is named');
if (T15_NAMED.includes(PLANT_INDEX)) throw new Error('plant index is named');

if (dry) {
  if (seed.sha !== SEED_SHA) {
    stderr('seed sha ' + seed.sha + '\n');
    scriptExit(1);
  }
  if (!T8_OVERLAY || !readFileSync(resolve(T8_OVERLAY))) {
    stderr('overlay missing\n');
    scriptExit(1);
  }
  stdout('seed-sha ' + seed.sha + '\n');
  stdout('unnamed ' + T15_UNNAMED.join(',') + '\n');
  stdout('named ' + T15_NAMED.join(',') + '\n');
  for (const spec of [hooked, stock]) {
    stdout(spec.id + ' ops ' + spec.ops.length + ' hooks ' + spec.hooks + ' image ' + spec.image + ' back ' + spec.back.id + '\n');
    stdout(spec.ops.map((op) => op.id).join(',') + '\n');
  }
  const yes = hooked.ops.find((op) => op.id === 'pao-rs-yes');
  if (!yes || yes.idleMs !== 0 || yes.action !== 'walk' || yes.pattern !== '^Yes$') {
    stderr('yes op not the plan walk with the wait moved out\n');
    scriptExit(1);
  }
  stdout('dry-ok\n');
  scriptExit(0);
}

const spec = which === 'hooked' ? hooked : stock;
const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const opPath = join(outDir, 'ops.jsonl');
const keyPath = join(outDir, 'keys.jsonl');
const callPath = join(outDir, 'calls.jsonl');
const hitPath = join(outDir, 'hits.jsonl');
const pointPath = join(outDir, 'checkpoints.jsonl');
const hookPath = join(outDir, 'hook-events.jsonl');
for (const p of [opPath, keyPath, callPath, hitPath, pointPath, hookPath]) writeFileSync(p, '');

let currentOp = 'before-drive';
let traceCtx = null;
let yesAt = null;
let tracingKeys = false;
let inScreen = false;
let callLines = 0;
let hitLines = 0;
let callDrop = 0;
let hitDrop = 0;
const resetAgg = new Map();
const HIT_CAP = 4000;
const CALL_CAP = 4000;
let ranges = [];

function u16s(sim, addr, n) {
  const b = sim.read(addr >>> 0, n);
  const out = [];
  for (let i = 0; i < n; i += 2) out.push(b[i] | (b[i + 1] << 8));
  return out;
}
function chainOf(sim) {
  try {
    const regs = sim.m.getRegs();
    const sp = regs[8] >>> 0;
    const words = [];
    for (let i = 0; i < 8; i++) words.push(sim.u32((sp + i * 4) >>> 0) >>> 0);
    return { sp, mdr: regs[11] >>> 0, words };
  } catch (e) {
    return { error: String(e && e.message || e) };
  }
}
function elapsed(ctx) {
  if (yesAt === null) return null;
  return (ctx.l.lab_time() - yesAt) / 1e6;
}
function readScreen(ctx) {
  inScreen = true;
  try {
    const view = ctx.screen();
    return {
      highlight: view && view.highlight || null,
      texts: view && view.texts || [],
      error: view && view.error || null,
      t: ctx.l.lab_time(),
    };
  } catch (e) {
    return { error: String(e && e.message || e), texts: [], highlight: null, t: null };
  } finally {
    inScreen = false;
  }
}
function logKey(ctx, k, dir, texts) {
  const row = {
    op: currentOp, key: k, dir, t: ctx.l.lab_time(), elapsedMs: elapsed(ctx), texts: texts || null,
  };
  appendFileSync(keyPath, JSON.stringify(row) + '\n');
}
function noteReset(ctx, r) {
  const key = r.d0 & 0xffff;
  const mdr = r.mdr >>> 0;
  const aggKey = key + ':' + mdr.toString(16);
  const n = (resetAgg.get(aggKey) || 0) + 1;
  resetAgg.set(aggKey, n);
  const detail = key === 0x5b82 || String(currentOp).includes('-rs-') || String(currentOp).startsWith('wait') || n === 1;
  if (!detail) return;
  if (callLines >= CALL_CAP && key !== 0x5b82) { callDrop += 1; return; }
  callLines += 1;
  const row = {
    n: callLines, op: currentOp, kind: 'FUN_6006398b', key, mdr, pc: r.pc >>> 0,
    t: ctx.l.lab_time(), elapsedMs: elapsed(ctx), count: n,
  };
  if (key === 0x5b82 || n === 1) {
    try { row.chain = chainOf(ctx.l.sim); } catch { row.chain = null; }
  }
  appendFileSync(callPath, JSON.stringify(row) + '\n');
}
function noteSetter(ctx, r) {
  const key = r.d0 & 0xffff;
  if (key !== 0x5b82) return;
  if (callLines >= CALL_CAP) { callDrop += 1; return; }
  callLines += 1;
  const row = {
    n: callLines, op: currentOp, kind: 'setter', key, index: r.d1 & 0xffff, value: r.a1 >>> 0,
    mdr: r.mdr >>> 0, pc: r.pc >>> 0, harness: (r.mdr >>> 0) === HLE,
    t: ctx.l.lab_time(), elapsedMs: elapsed(ctx),
  };
  try { row.chain = chainOf(ctx.l.sim); } catch { row.chain = null; }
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
  if (hitLines <= 200) {
    try { row.chain = chainOf(traceCtx.l.sim); } catch { row.chain = null; }
  }
  appendFileSync(hitPath, JSON.stringify(row) + '\n');
}
function installWatches(lab) {
  const m = lab.sim.m;
  const orig = m.setWatchpoints.bind(m);
  m.setWatchpoints = (list, opts = {}) => {
    const rest = (list || []).filter((r) => !String(r.id || '').startsWith('t15e-'));
    const userLog = opts.onLog;
    return orig([...rest, ...ranges], {
      onLog(rec) {
        if (String(rec.id || '').startsWith('t15e-')) {
          try { recordHit(rec); } catch { /* observation only */ }
        }
        if (userLog) userLog(rec);
      },
    });
  };
  ranges = [
    { id: 't15e-live', lo: LIVE >>> 0, hi: (LIVE + LIVE_N) >>> 0, kind: 2, stop: false },
    { id: 't15e-alias', lo: ALIAS >>> 0, hi: (ALIAS + LIVE_N) >>> 0, kind: 2, stop: false },
  ];
  m.setWatchpoints([]);
  stdout('watches-installed\n');
}
function layer(ctx, addr, label, note) {
  try {
    ctx.l.wrap(addr, (prev) => (h, r) => {
      try { note(ctx, r); } catch { /* observation only */ }
      return prev(h, r);
    }, 't15e-' + label);
    return 'wrap';
  } catch (e) {
    if (!/no hook/.test(String(e && e.message || e))) throw e;
    ctx.l.observe(addr, (_lab, r) => { try { note(ctx, r); } catch { /* observation only */ } }, 'obs-t15e-' + label);
    return 'observe';
  }
}
function checkpoint(ctx, label) {
  const t = ctx.l.lab_time();
  let cells = null;
  let cellsError = null;
  try { cells = Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i) & 0xffff); }
  catch (e) { cellsError = String(e && e.message || e); }
  let raw = null;
  let alias = null;
  let mirror71 = null;
  try { raw = u16s(ctx.l.sim, LIVE, LIVE_N); } catch (e) { raw = String(e && e.message || e); }
  try { alias = u16s(ctx.l.sim, ALIAS, LIVE_N); } catch (e) { alias = String(e && e.message || e); }
  try { mirror71 = Array.from(ctx.l.sim.read(EXT, 71)); } catch (e) { mirror71 = String(e && e.message || e); }
  let slots = null;
  let slotError = null;
  try { slots = captureState(ctx, readGetter, null).slots; }
  catch (e) { slotError = String(e && e.message || e); }
  const screen = readScreen(ctx);
  const saves = (ctx.saveEvents || []).map((e) => ({ store: e.store, posted: e.posted, status: e.status }));
  const row = {
    label, op: currentOp, t, elapsedMs: yesAt === null ? null : (t - yesAt) / 1e6,
    cells, cellsError, raw, alias, mirror71, slots, slotError, screen, saves,
    named: cells ? { 5: cells[5], 12: cells[12], 13: cells[13] } : null,
  };
  appendFileSync(pointPath, JSON.stringify(row) + '\n');
  stdout('checkpoint ' + label + ' cells ' + (cells ? cells.join(',') : cellsError) + '\n');
  return row;
}
function idleTo(ctx, target) {
  while (ctx.l.lab_time() + 1e5 < target) {
    const leftMs = (target - ctx.l.lab_time()) / 1e6;
    ctx.idle(Math.min(200, Math.max(1, leftMs)));
    if (tracingKeys) {
      const view = readScreen(ctx);
      appendFileSync(keyPath, JSON.stringify({
        op: currentOp, key: null, dir: 'wait-sample', t: view.t, elapsedMs: elapsed(ctx), texts: view,
      }) + '\n');
    }
  }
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

stdout('session ' + which + ' ops ' + spec.ops.length + ' hooks ' + spec.hooks + ' image ' + spec.image + '\n');
const t0 = Date.now();
let result;
let failedOp = null;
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
    nvramSeed: spec.seed,
    clock: spec.clock,
    saveWitness: true,
    async drive(ctx) {
      traceCtx = ctx;
      installWatches(ctx.l);
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate, observe }) => {
        const origEmit = ctx.emit.bind(ctx);
        ctx.emit = (role, row) => {
          try {
            if (row && (row.step === 'afon-store' || row.step === 'afon-load')) {
              appendFileSync(hookPath, JSON.stringify({
                op: currentOp, role, step: row.step, why: row.why, cells: row.cells || null,
                before: row.before || null, after: row.after || null, decoded: row.decoded,
                t: ctx.l.lab_time(), elapsedMs: elapsed(ctx),
              }) + '\n');
            }
          } catch { /* observation only */ }
          return origEmit(role, row);
        };
        const guardedKey = ctx.s.key.bind(ctx.s);
        ctx.s.key = (k, d) => {
          const ret = guardedKey(k, d);
          try { logKey(ctx, k, d, null); } catch { /* observation only */ }
          return ret;
        };
        const origScreen = ctx.screen.bind(ctx);
        ctx.screen = () => {
          const view = origScreen();
          if (!inScreen) {
            try {
              logKey(ctx, null, 'screen', {
                highlight: view && view.highlight || null,
                texts: view && view.texts || [],
                error: view && view.error || null,
                t: ctx.l.lab_time(),
              });
            } catch { /* observation only */ }
          }
          return view;
        };
        const origRead = ctx.walk.read.bind(ctx.walk);
        ctx.walk.read = () => {
          const scr = origRead();
          try {
            logKey(ctx, null, 'walk-read', {
              texts: (scr.texts || []).map((t) => t && t.text),
              t: ctx.l.lab_time(),
            });
          } catch { /* observation only */ }
          return scr;
        };
        const guardedPress = ctx.press.bind(ctx);
        ctx.press = (k) => {
          const ret = guardedPress(k);
          if (!inScreen && (String(currentOp).endsWith('-home') || String(currentOp).endsWith('-back'))) {
            try { readScreen(ctx); } catch { /* observation only */ }
          }
          try { logKey(ctx, k, 'press', null); } catch { /* observation only */ }
          return ret;
        };
        const howS = layer(ctx, ctx.native(SETTER), 'setter', noteSetter);
        const howR = layer(ctx, ctx.native(RESET_FN), 'reset', noteReset);
        stdout('layer setter ' + howS + ' reset ' + howR + '\n');
        let n = 0;
        for (const op of spec.ops) {
          currentOp = op.id;
          if (String(op.id).includes('-rs-') || op.id === 'stk-plant') tracingKeys = true;
          n += 1;
          stdout('op ' + n + ' ' + op.id + '\n');
          if (op.refreshBefore && spec.hooks) observe.hooksRefresh();
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, op.value); }
          catch (e) { error = String(e && e.stack || e); }
          if (op.refreshAfter && spec.hooks) observe.hooksRefresh();
          const after = performed && performed.after;
          appendFileSync(opPath, JSON.stringify({
            op: op.id, action: op.action, error,
            result: performed && performed.result,
            cells: after && after.cells5b82 || null,
            mirror71: after && after.mirror71 || null,
            highlight: after && after.highlight || null,
            texts: after && after.texts || null,
            screen: after && after.screen || null,
            t: ctx.l.lab_time(),
          }) + '\n');
          if (error) {
            failedOp = op.id;
            throw new Error(error);
          }
          if (op.id === 'stk-plant') {
            const planted = checkpoint(ctx, 'after-stk-plant');
            if (!planted.cells || planted.cells[PLANT_INDEX] !== PLANT_VALUE) {
              failedOp = op.id;
              throw new Error('plant readback ' + JSON.stringify(planted.cells));
            }
          } else if (op.id === 'pao-load' || op.id.endsWith('-pose-landscape')) {
            checkpoint(ctx, 'after-' + op.id);
          }
          if (op.id.endsWith('-rs-yes')) {
            yesAt = ctx.l.lab_time();
            currentOp = 'wait-after-yes';
            stdout('yes-at ' + yesAt + '\n');
            for (const ms of WAIT_MARKS) {
              if (ms > 0) idleTo(ctx, yesAt + ms * 1e6);
              currentOp = 'wait-' + ms;
              checkpoint(ctx, 'yes+' + ms);
            }
            const endElapsed = (ctx.l.lab_time() - yesAt) / 1e6;
            if (endElapsed < 5000) throw new Error('wait ended at ' + endElapsed + ' ms');
            currentOp = spec.back.id;
            stdout('op back ' + spec.back.id + '\n');
            let backError = null;
            let backPerformed = null;
            try { backPerformed = await gate.perform(spec.back, spec.back.value); }
            catch (e) { backError = String(e && e.stack || e); }
            appendFileSync(opPath, JSON.stringify({
              op: spec.back.id, action: spec.back.action, error: backError,
              result: backPerformed && backPerformed.result,
              cells: backPerformed && backPerformed.after && backPerformed.after.cells5b82 || null,
              mirror71: backPerformed && backPerformed.after && backPerformed.after.mirror71 || null,
              t: ctx.l.lab_time(),
            }) + '\n');
            checkpoint(ctx, 'after-' + spec.back.id);
            if (backError) {
              failedOp = spec.back.id;
              throw new Error(backError);
            }
          }
        }
        currentOp = 'after-ops';
      }, env);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
}
const summary = {
  which, ok: !!(result && result.ok) && !failedOp, failed: (result && result.failed) || failedOp, ms: Date.now() - t0,
  hooks: spec.hooks, image: spec.image, calls: callLines, callDrop, hits: hitLines, hitDrop,
  resetAgg: [...resetAgg.entries()].map(([k, n]) => ({ k, n })),
  yesAt,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, calls: callLines, hits: hitLines }) + '\n');
scriptExit(summary.ok ? 0 : 1);
