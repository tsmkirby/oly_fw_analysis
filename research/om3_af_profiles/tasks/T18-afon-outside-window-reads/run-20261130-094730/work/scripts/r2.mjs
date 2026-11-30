// T18 correction round. One process start may open several sessions. Does not modify OM-Emu, the harness, or ref.
// A process start is one invocation that calls runZone. `static` exits before runZone.
import { appendFileSync, copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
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

const which = process.argv[2];
const capArg = process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : null;
const KINDS = new Set(['all', 'size', 'avail', 'stock']);
const OUT = resolve('work/out');
const R2 = join(OUT, 'r2');
const CMD = join(R2, 'cmd');
const SCREENS = join(R2, 'screens');
const LEDGER = join(OUT, 'cmd', 'ledger.md');

function stdout(s) { writeSync(1, s); }
function stderr(s) { writeSync(2, s); }
mkdirSync(CMD, { recursive: true });
mkdirSync(SCREENS, { recursive: true });
if (!capId || !KINDS.has(which || '')) {
  stderr('usage: node26 work/scripts/r2.mjs all|size|avail|stock NN\n');
  process.exit(2);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
const HLE = 0xa2100007;
const GETTER_ADDR = 0x60063380;
const SETTER_ADDR = 0x60063431;
const WRITER = 0x609b3c79;
const WRITER_RET = 0x609b3d6d;
const MODE_ADDR = 0xa031eef7;
const EXT = 0xa031eeb0;
const LIVE_1DD1 = 0x62920982;
const CONSUMER = 0xa33ca384;
const WATCH = new Set([0x1dd1, 0x1e01, 0x1e71]);
const RET_SITE = new Set([0x60a8f71c, 0x60a8f757, 0x60a8f76e, 0x60a8f789]);
const CONV_LO = 0x609b3ecd;
const CONV_HI = 0x609b3fda;
const SEED = resolve('work/out/effect/nvram.json');

function hex(n) { return n == null ? null : '0x' + (n >>> 0).toString(16); }
function dec(bytes) { return bytes ? bytes.join(',') : null; }
function consumerOf(bytes) {
  if (!bytes || bytes.length < 8) return null;
  const u16 = (i) => (bytes[i] | (bytes[i + 1] << 8)) & 0xffff;
  return { bytes: bytes.slice(0, 10), position: u16(0), kind: u16(2), dimV: u16(4), dimH: u16(6) };
}
function whichAtRead(row) {
  if (row.key !== '0x1dd1') return 'not-size';
  const { ret, live, mirror } = row;
  if (ret == null) return 'no-return';
  const liveHit = live != null && ret === live;
  const mirrorHit = mirror != null && ret === mirror;
  if (liveHit && mirrorHit) return 'both';
  if (mirrorHit) return 'mirror';
  if (liveHit) return 'live';
  return 'neither';
}

let PLAN, T15_CLOCK, T8_OVERLAY, runZone, driveSession, CONSTRUCTION, installRefresh, installCombined;
let profileOf, recordOfCells, LAYOUT, decode, readGetter;
try {
  ({ PLAN, T15_CLOCK, T8_OVERLAY } = await import(href('plan_v15.mjs')));
  ({ runZone } = await import(href('session_v5.mjs')));
  ({ driveSession, CONSTRUCTION } = await import(href('real_v24.mjs')));
  ({ installRefresh } = await import(href('refresh_v5.mjs')));
  ({ installCombined, profileOf, recordOfCells, LAYOUT, readGetter } = await import(href('afon_hooks_v14.mjs')));
  ({ decode } = await import(href('codec_v3.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  process.exit(1);
}
if (!existsSync(SEED)) {
  stderr('missing seed ' + SEED + '\n');
  process.exit(2);
}
stdout('T18 r2 imports ok layout-1dd1 ' + (LAYOUT[0x1dd1] ? 'yes' : 'no') + '\n');

const startsPath = join(CMD, 'starts.log');
const priorStarts = existsSync(startsPath) ? readFileSync(startsPath, 'utf8').split(/\r?\n/).filter(Boolean).length : 0;
if (priorStarts >= 5) {
  stderr('r2 start cap reached\n');
  process.exit(2);
}
appendFileSync(startsPath, capId + ' ' + which + ' process\n');
stdout('T18 r2 process-start ' + (priorStarts + 1) + ' of 5 kind ' + which + '\n');

const opensPath = join(CMD, 'session-opens.log');
const trace = {
  sim: null, lab: null, op: 'boot', session: '', hooks: false,
  writerDepth: 0, writerHle: false, writerEntry: 0,
  rows: [], setters: [], outsideAll: 0, watched: 0,
};
let watchedInstalled = false;
const retStacks = new Map();
const retArmed = new Set();

function resetTrace(session) {
  trace.op = 'boot';
  trace.session = session;
  trace.hooks = false;
  trace.writerDepth = 0;
  trace.writerHle = false;
  trace.writerEntry = 0;
  trace.rows = [];
  trace.setters = [];
  trace.outsideAll = 0;
  trace.watched = 0;
  watchedInstalled = false;
  retStacks.clear();
  retArmed.clear();
}

function cellsAt(sim, key, index) {
  if (key !== 0x1dd1 || index >= 10 || !sim) return { live: null, mirror: null };
  let live = null;
  let mirror = null;
  try { live = sim.read(LIVE_1DD1 + index, 1)[0]; } catch { live = null; }
  try { mirror = sim.read(EXT + 0x16 + index, 1)[0]; } catch { mirror = null; }
  return { live, mirror };
}

function armRuntimeReturn(lab, site, stackMap, armed, label, onHit) {
  const a = site >>> 0;
  const imageBase = 0x60021020;
  const imageLen = lab && lab.image ? lab.image.length : 0;
  if (!lab || a < imageBase || a >= imageBase + imageLen) return 'not-runtime';
  if (armed.has(a)) return 'armed';
  if (lab.hooks && lab.hooks.has(a)) return 'site-already-hooked';
  armed.add(a);
  try {
    lab.hook_rt(a, (_h, rr) => {
      const wait = stackMap.get(a);
      const item = wait && wait.pop();
      if (item) onHit(item, rr);
      lab.passthrough(rr);
    }, label, true);
  } catch (e) {
    armed.delete(a);
    return 'hook-rt-failed';
  }
  return 'armed';
}

function armSetterReturn(site, rec) {
  const a = site >>> 0;
  const lab = trace.lab;
  if (!lab) return;
  let stack = retStacks.get(a);
  if (!stack) { stack = []; retStacks.set(a, stack); }
  stack.push(rec);
  const state = armRuntimeReturn(lab, a, retStacks, retArmed, 'obs-r2-set-ret', (item, rr) => {
    if (item.ret == null) {
      item.ret = rr.d0 & 0xffff;
      item.retVia = 'hook-rt-passthrough';
    }
  });
  if (state !== 'armed') rec.retGap = state;
}

function noteSetter(r) {
  const key = r.d0 & 0xffff;
  const index = r.d1 & 0xffff;
  const pair = cellsAt(trace.sim, key, index);
  const rec = {
    op: trace.op,
    key,
    index,
    value: r.a1 >>> 0,
    back: r.mdr >>> 0,
    harness: (r.mdr >>> 0) === HLE,
    live: pair.live,
    mirror: pair.mirror,
    ret: null,
    retVia: null,
    retGap: null,
  };
  trace.setters.push(rec);
  armSetterReturn(rec.back, rec);
  return rec;
}

function installWatches(ctx) {
  if (watchedInstalled) return;
  watchedInstalled = true;
  trace.sim = ctx.l.sim;
  trace.lab = ctx.l;
  const l = ctx.l;
  const setterNative = ctx.native(SETTER_ADDR) >>> 0;
  l.observe(ctx.native(WRITER), (_lab, r) => {
    trace.writerDepth += 1;
    trace.writerEntry = r.mdr >>> 0;
    trace.writerHle = trace.writerEntry === HLE;
  }, 'obs-r2-writer');
  l.observe(ctx.native(WRITER_RET), () => {
    trace.writerDepth = Math.max(0, trace.writerDepth - 1);
    if (trace.writerDepth === 0) trace.writerHle = false;
  }, 'obs-r2-writer-ret');
  l.observe(setterNative, (_lab, r) => { noteSetter(r); }, 'obs-r2-setter');
  const prevHook = l.hook.bind(l);
  l.hook = (addr, fn, label, ...rest) => {
    if ((addr >>> 0) !== setterNative) return prevHook(addr, fn, label, ...rest);
    return prevHook(addr, (h, r) => {
      noteSetter(r);
      return fn(h, r);
    }, label, ...rest);
  };
}

function annotate(row) {
  if ((row.back >>> 0) === HLE) return;
  if (!WATCH.has(row.key)) {
    if (row.refresh == null) trace.outsideAll += 1;
    return;
  }
  trace.watched += 1;
  const sim = trace.sim;
  let sp = 0;
  const stack = [];
  let callValue = null;
  try {
    sp = sim.registers().sp >>> 0;
    for (let i = 0; i < 16; i++) stack.push(sim.u32((sp + i * 4) >>> 0) >>> 0);
    const b = row.back >>> 0;
    const op7 = sim.read((b - 7) >>> 0, 1)[0];
    const op5 = sim.read((b - 5) >>> 0, 1)[0];
    if (op7 === 0xdd || op5 === 0xcd) callValue = sim.read((b - 1) >>> 0, 1)[0];
  } catch { /* stack unreadable */ }
  const pair = cellsAt(sim, row.key, row.index);
  let mode = null;
  try { mode = sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
  const back = row.back >>> 0;
  let answer;
  if (!trace.hooks) answer = 'no-hook';
  else if (row.substituted) answer = 'substitution';
  else if (row.ret == null) answer = 'passthrough';
  else if (trace.writerHle && trace.writerDepth > 0) answer = 'writer-window';
  else if (RET_SITE.has(back)) answer = 'hook-return-site';
  else if (row.key === 0x1dd1 && back >= CONV_LO && back <= CONV_HI) answer = 'hook-converter';
  else if (mode === 1 && LAYOUT[row.key] && row.key !== 0x5a11 && row.index < LAYOUT[row.key].n) answer = 'mirror';
  else answer = 'passthrough';
  trace.rows.push({
    op: trace.op, key: row.key, index: row.index, back, refresh: row.refresh,
    category: row.category || null, answer, mode,
    writerHle: trace.writerHle && trace.writerDepth > 0,
    writerEntry: trace.writerEntry, sp, callValue, stack,
    live: pair.live, mirror: pair.mirror, substituted: !!row.substituted, src: row,
  });
}

function fnRange(addr) {
  const a = addr >>> 0;
  const ranges = [
    [0x609b3c79, 0x609b3d6d],
    [0x6041a1f9, 0x6041a205],
    [0x609b3ecd, 0x609b3fda],
    [0x60a8f088, 0x60a8f2a9],
    [0x60a8f6bb, 0x60a8f7d4],
  ];
  for (const [lo, hi] of ranges) if (a >= lo && a <= hi) return [lo, hi];
  return null;
}
function codeWord(w) {
  const a = w >>> 0;
  return a >= 0x50000000 && a < 0x70000000;
}
function caller2Of(rec) {
  const fn = fnRange(rec.back);
  const skip = rec.callValue == null ? 0 : Math.floor(rec.callValue / 4);
  for (let i = skip + 1; i < rec.stack.length; i++) {
    const w = rec.stack[i] >>> 0;
    if (!codeWord(w)) continue;
    if (fn && w >= fn[0] && w <= fn[1]) continue;
    return w;
  }
  return null;
}
function plainRow(rec) {
  const row = {
    op: rec.op, key: hex(rec.key), index: rec.index, back: hex(rec.back),
    caller2: hex(caller2Of(rec)),
    ret: rec.src.ret == null ? null : (rec.src.ret & 0xffff),
    refresh: rec.refresh, category: rec.src.category || rec.category,
    answer: rec.answer, mode: rec.mode, writerHle: rec.writerHle,
    writerEntry: hex(rec.writerEntry), sp: hex(rec.sp), callValue: rec.callValue,
    live: rec.live, mirror: rec.mirror, substituted: rec.substituted,
    outside: rec.src.refresh == null,
  };
  row.which = whichAtRead(row);
  return row;
}

function depsFor() {
  return {
    ...CONSTRUCTION,
    installRefresh(ctx, opts) {
      const wantHook = !!opts.hookGetter;
      const use = { ...opts, hookGetter: false, sampleNow: () => {} };
      const rec = installRefresh(ctx, use);
      const orig = rec.noteGetter.bind(rec);
      rec.noteGetter = (row, cat) => {
        const stored = orig(row, cat);
        annotate(stored || row);
        return stored;
      };
      if (wantHook) {
        const pending = new Map();
        const watchedRet = new Set();
        ctx.l.observe(ctx.native(GETTER_ADDR), (lab, r) => {
          if ((r.mdr >>> 0) === HLE) return;
          const row = {
            t: lab.lab_time(), key: r.d0 & 0xffff, index: r.d1 & 0xffff,
            back: r.mdr >>> 0, ret: null, refresh: rec.currentId(),
          };
          rec.noteGetter(row, opts.category ? opts.category() : null);
          const site = r.mdr >>> 0;
          const q = pending.get(site) || [];
          q.push(row);
          pending.set(site, q);
          const state = armRuntimeReturn(lab, site, pending, watchedRet, 'obs-r2-get-ret', (item, rr) => {
            if (item.ret == null) item.ret = rr.d0 & 0xffff;
          });
          if (state === 'site-already-hooked') row.retGap = state;
        }, 'obs-r2-getter');
      }
      return rec;
    },
    installCombined(ctx, modelMod, menuMod, hookOpts) {
      trace.hooks = true;
      return installCombined(ctx, modelMod, menuMod, hookOpts);
    },
  };
}

function copyPng(file, name) {
  if (!file || !existsSync(file)) return null;
  const dest = join(SCREENS, name);
  copyFileSync(file, dest);
  return dest;
}

function writerEvents(outDir) {
  const p = join(outDir, 'session.jsonl');
  if (!existsSync(p)) return [];
  const out = [];
  for (const line of readFileSync(p, 'utf8').split(/\r?\n/)) {
    if (!line.includes('"writer"')) continue;
    try {
      const o = JSON.parse(line);
      if (o.step === 'writer' && Array.isArray(o.bytes)) out.push({ bytes: o.bytes, bank: o.bank });
    } catch { /* not this line */ }
  }
  return out;
}

async function openSession(job) {
  appendFileSync(opensPath, capId + ' ' + job.id + '\n');
  const outDir = join(R2, job.dir);
  if (existsSync(outDir)) throw new Error('refusing to overwrite ' + outDir);
  mkdirSync(outDir, { recursive: true });
  resetTrace(job.id);
  stdout('T18 r2 session-open ' + job.id + '\n');
  const spec = job.spec;
  const env = { presence: () => ({ ok: true, problems: [] }), outDir, refs: { idlePeriodMs: 1, boundMs: 1 } };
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
  let result = null;
  let failed = null;
  const t0 = Date.now();
  try {
    result = await runZone({
      checkout: 'om-emu',
      outDir,
      outPath: join(outDir, 'session.jsonl'),
      tag: 't18-r2-' + job.id,
      candidate: spec.image === 'candidate',
      help: !!spec.help,
      rowLabel: !!spec.rowLabel,
      fatalShots: false,
      overlayCsv: spec.overlay || undefined,
      explanation: spec.explanation,
      change: spec.change,
      clock: spec.persist ? T15_CLOCK : undefined,
      saveWitness: !!spec.persist,
      nvramSeed: job.nvramSeed || null,
      async drive(ctx) {
        installWatches(ctx);
        await driveSession(ctx, spec, async ({ gate, observe }) => {
          await job.body({ ctx, gate, observe, outDir, spec });
        }, env, depsFor());
      },
    });
  } catch (e) {
    failed = String(e && e.stack || e);
    stderr(failed + '\n');
  }
  const rows = trace.rows.map(plainRow);
  writeFileSync(join(outDir, 'reads.json'), JSON.stringify(rows, null, 2) + '\n');
  writeFileSync(join(outDir, 'setters.json'), JSON.stringify(trace.setters.map((s) => ({
    op: s.op, key: hex(s.key), index: s.index, value: s.value & 0xffff, back: hex(s.back),
    harness: s.harness, live: s.live, mirror: s.mirror, ret: s.ret, retVia: s.retVia, retGap: s.retGap,
    which: whichAtRead({ key: hex(s.key), ret: s.value & 0xff, live: s.live, mirror: s.mirror }),
  })), null, 2) + '\n');
  const writers = writerEvents(outDir);
  writeFileSync(join(outDir, 'writers.json'), JSON.stringify(writers, null, 2) + '\n');
  const summary = {
    id: job.id,
    ok: !!(result && result.ok) && !failed,
    failed: failed || (result && result.failed) || null,
    ms: Date.now() - t0,
    hooks: trace.hooks,
    watched: rows.length,
    setterCount: trace.setters.length,
    harnessSetters: trace.setters.filter((s) => s.harness).length,
    writerEvents: writers.length,
  };
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  stdout('T18 r2 summary ' + job.id + ' ' + JSON.stringify({ ok: summary.ok, ms: summary.ms, setters: summary.setterCount, writers: summary.writerEvents }) + '\n');
  return { summary, outDir, rows };
}

function kitOf(api) {
  const { ctx, gate, observe } = api;
  let seq = 0;
  let lastSnap = null;
  function readConsumer() {
    try { return Array.from(ctx.l.sim.read(CONSUMER, 10)); } catch { return null; }
  }
  function snapOf(after, shot, consumerNow) {
    const mirror = after && after.mirror71 ? after.mirror71 : null;
    let profile = null;
    try { profile = mirror ? profileOf(mirror) : null; } catch (e) { profile = { error: String(e.message || e) }; }
    const target = consumerNow || (after && after.target ? after.target.slice() : null);
    return {
      screen: after ? after.screen : null,
      flag: after ? after.flag : null,
      zoneLive: after && after.half && after.half.k99a1 ? after.half.k99a1[0] : null,
      kind: after && after.half && after.half.k84d1 ? after.half.k84d1[0] : null,
      dim: after && after.half && after.half.k1dd1 ? after.half.k1dd1.slice() : null,
      avail: after && after.half && after.half.k5a11 ? after.half.k5a11.slice() : null,
      pos: after && after.half && after.half.k5962 ? after.half.k5962[0] : null,
      target,
      gateTarget: after && after.target ? after.target.slice() : null,
      mirrorZone: profile && profile.zone ? profile.zone.landscape : null,
      mirrorDim: profile && profile.dim ? Array.from(profile.dim) : null,
      texts: shot && shot.texts ? shot.texts.slice() : (after && after.texts ? after.texts.slice() : null),
      highlight: shot && shot.highlight ? shot.highlight : (after && after.highlight ? after.highlight : null),
      shot: shot && shot.file ? basename(shot.file) : null,
    };
  }
  async function one(op, opts = {}) {
    seq += 1;
    trace.op = op.id;
    let performed = null;
    let error = null;
    try { performed = await gate.perform(op, op.value); }
    catch (e) { error = String(e && e.stack || e); }
    const after = performed && performed.after;
    const consumerNow = readConsumer();
    let shot = null;
    if (opts.shot !== false) {
      try { shot = observe.shot(String(seq).padStart(3, '0') + '-' + op.id); }
      catch (e) { shot = { error: String(e && e.message || e) }; }
      if (shot && shot.file) copyPng(shot.file, trace.session + '-' + basename(shot.file));
    }
    if (after && shot && shot.texts) {
      after.texts = shot.texts;
      after.highlight = shot.highlight || null;
    } else if (after && opts.needText) {
      try {
        const view = ctx.screen();
        after.texts = view.texts || [];
        after.highlight = view.highlight || null;
      } catch { /* screen */ }
    }
    lastSnap = snapOf(after, shot, consumerNow);
    lastSnap.consumer = consumerOf(consumerNow);
    stdout('T18 r2 step ' + trace.session + ' ' + op.id + (error ? ' ERR ' + error.split('\n')[0] : '')
      + ' live ' + lastSnap.zoneLive + ' target ' + dec(lastSnap.target) + '\n');
    if (error && opts.soft !== true) throw new Error(error.split('\n')[0]);
    return lastSnap;
  }
  async function press(id, key, upIdle = 400, shot = true, needText = false) {
    await one({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 }, { shot: false, needText });
    return one({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle }, { shot, needText });
  }
  async function held(id, key) {
    const down = await one({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 }, { shot: true });
    const up = await one({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: 400 }, { shot: true });
    return {
      down: { op: id + '-down', held: true, zoneLive: down.zoneLive, avail7: down.avail ? down.avail[7] : null, consumer: down.consumer, target: down.target, gateTarget: down.gateTarget, shot: down.shot, mirrorZone: down.mirrorZone, mirrorDim: down.mirrorDim },
      up: { op: id + '-up', held: false, zoneLive: up.zoneLive, avail7: up.avail ? up.avail[7] : null, consumer: up.consumer, target: up.target, gateTarget: up.gateTarget, shot: up.shot },
    };
  }
  function cellsOf(key, n) {
    return Array.from({ length: n }, (_, i) => readGetter(ctx, key, i));
  }
  function storedNow() {
    const cells = cellsOf(0x5b82, 16);
    const record = Array.from(recordOfCells(cells));
    let decoded = null;
    try { decoded = decode(Uint8Array.from(record)); } catch { decoded = null; }
    return { cells, record, decoded };
  }
  async function sizeEdit() {
    const beforeDim = cellsOf(0x1dd1, 10);
    const beforeStored = storedNow();
    await press('sz-menu', 'menu', 450, true, true);
    let found = false;
    for (let i = 0; i < 40; i++) {
      if (((lastSnap.texts || []).join(' | ')).includes('AF Target Settings')) { found = true; break; }
      await press('sz-left-' + i, 'left', 450, false, true);
    }
    if (!found) throw new Error('AF Target Settings not found for size');
    for (let i = 0; i < 8; i++) {
      if ((lastSnap.highlight || '').includes('AF Target Mode Settings')) break;
      await press('sz-down-tab-' + i, 'down', 450, true, true);
    }
    await press('sz-enter', 'ok', 450, true, true);
    for (let i = 0; i < 7; i++) await press('sz-down-' + i, 'down', 400, false, false);
    await press('sz-right', 'right', 450, true, true);
    const dials = [];
    for (let i = 0; i < 8; i++) {
      await one({ id: 'sz-dial-' + i, action: 'dial', idleMs: 300 }, { shot: true });
      const dim = cellsOf(0x1dd1, 10);
      dials.push(dim.slice(6, 8));
      stdout('T18 r2 size-dial ' + i + ' ' + dim.slice(6, 8).join(',') + '\n');
      if (dim[6] !== beforeDim[6] || dim[7] !== beforeDim[7]) break;
    }
    for (let i = 0; i < 6; i++) {
      await one({ id: 'sz-sub-' + i, action: 'subdial', which: 'sub', idleMs: 300 }, { shot: true });
      const dim = cellsOf(0x1dd1, 10);
      stdout('T18 r2 size-sub ' + i + ' ' + dim.slice(6, 8).join(',') + '\n');
      if (dim[6] !== beforeDim[6] && dim[7] !== beforeDim[7]) break;
    }
    await press('sz-ok', 'ok', 500, true, true);
    const afterDim = cellsOf(0x1dd1, 10);
    const afterStored = storedNow();
    const edit = {
      label: 'native use of the stock size menu in the overlay session',
      beforeDim, afterDim, dials,
      changed: afterDim[6] !== beforeDim[6] || afterDim[7] !== beforeDim[7],
      recordSame: JSON.stringify(beforeStored.record) === JSON.stringify(afterStored.record),
      beforeDecoded: beforeStored.decoded,
      afterDecoded: afterStored.decoded,
    };
    writeFileSync(join(api.outDir, 'size.json'), JSON.stringify(edit, null, 2) + '\n');
    stdout('T18 r2 size-after ' + afterDim.slice(6, 8).join(',') + ' changed ' + edit.changed + ' recordSame ' + edit.recordSame + '\n');
    if (!edit.changed) throw new Error('stock C3 size did not change');
    return edit;
  }
  async function selectLive(target) {
    let guard = 0;
    while (lastSnap && lastSnap.zoneLive !== target && guard < 16) {
      await press('live-' + guard, 'up', 400, true);
      if (lastSnap.zoneLive !== target) await one({ id: 'live-dial-' + guard, action: 'dial', idleMs: 400 }, { shot: true });
      guard += 1;
      stdout('T18 r2 live ' + lastSnap.zoneLive + '\n');
    }
    return lastSnap;
  }
  async function openC3Row(prefix) {
    await press(prefix + '-menu', 'menu', 450, true, true);
    let found = false;
    for (let i = 0; i < 40; i++) {
      if (((lastSnap.texts || []).join(' | ')).includes('AF Target Settings')) { found = true; break; }
      await press(prefix + '-left-' + i, 'left', 450, false, true);
    }
    if (!found) throw new Error('AF Target Settings not found');
    for (let i = 0; i < 8; i++) {
      if ((lastSnap.highlight || '').includes('AF Target Mode Settings')) break;
      await press(prefix + '-down-tab-' + i, 'down', 450, true, true);
    }
    await press(prefix + '-enter', 'ok', 450, true, true);
    for (let d = 0; d < 5; d++) await press(prefix + '-c1-' + d, 'down', 400, true, true);
    await press(prefix + '-c2', 'down', 400, true, true);
    await press(prefix + '-c3', 'down', 400, true, true);
  }
  async function pokeBit(prefix, name, key, want) {
    const before = (lastSnap.avail || []).slice();
    await press(prefix + '-' + name, key, 450, true, true);
    const after = lastSnap;
    const onPage = ((after.texts || []).join(' ')).includes('AF Target Mode Settings');
    const row = { name, key, before7: before[7], after7: after.avail ? after.avail[7] : null, onPage, zoneLive: after.zoneLive, highlight: after.highlight, shot: after.shot };
    stdout('T18 r2 poke ' + prefix + ' ' + name + ' bit7 ' + before[7] + ' -> ' + row.after7 + ' page ' + onPage + ' live ' + after.zoneLive + '\n');
    if (!onPage) await press(prefix + '-' + name + '-back', 'menu', 450, true, true);
    return { row, hit: lastSnap.avail && lastSnap.avail[7] === want };
  }
  function last() { return lastSnap; }
  return { one, press, held, cellsOf, storedNow, sizeEdit, selectLive, openC3Row, pokeBit, last, readConsumer };
}

function bootOps() {
  const ops = [];
  for (const op of PLAN.sessions.zk1e.ops) {
    if (op.id.startsWith('zk1e-z0')) break;
    ops.push(op);
  }
  return ops;
}

function specFor(id, hooks, explain) {
  return {
    id, kind: 'zone', role: hooks ? 'candidate' : 'zk1e', hooks, recorder: true,
    overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true, persist: true,
    explanation: explain,
    change: hooks
      ? 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.'
      : 'EMULATOR-ONLY passthrough observation of setter 0x60063431. No combined AF-ON hook. Role: test-observation.',
  };
}

const CAND = 'T18 r2 candidate. Built as zoneK1eSession plus afon_hooks_v14 unchanged. Seeded from the run-1 C3 profile save. EMULATOR-ONLY. Role: behaviour.';
const STOCK = 'T18 r2 hook-free K1e control, built as zoneK1eSession. Candidate image, T8 overlay, help, row label, pose path, session 0x120b, inherited session_v5 §H writes. afon_hooks_v14 is not installed. EMULATOR-ONLY. Role: test-observation.';

function readsFor(rows, op) {
  return rows.filter((r) => r.op === op && r.outside && !r.substituted).map((r) => ({
    op: r.op, key: r.key, index: r.index, back: r.back, caller2: r.caller2,
    ret: r.ret, answer: r.answer, live: r.live, mirror: r.mirror, which: r.which,
  }));
}

async function sizeBody(api, boot) {
  const kit = kitOf(api);
  for (const op of boot) await kit.one(op, { shot: op.action === 'pose' });
  await kit.one({ id: 'load', action: 'load', idleMs: 0 }, { shot: false });
  await kit.one({ id: 'home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  const stored = kit.storedNow();
  const zone = stored.decoded && stored.decoded.zone && stored.decoded.zone.landscape;
  stdout('T18 r2 size stored zone ' + zone + '\n');
  writeFileSync(join(api.outDir, 'saved-profile.json'), JSON.stringify({ stored }, null, 2) + '\n');
  if (zone !== 8) throw new Error('seeded profile is not C3');
  const edit = await kit.sizeEdit();
  await kit.one({ id: 'after-size-home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  const before = kit.last();
  const beforeStored = kit.storedNow();
  const mark = trace.rows.length;
  const af = await kit.held('af', 'afon');
  const s1 = await kit.held('s1', 's1');
  const fresh = trace.rows.slice(mark).map(plainRow);
  const edges = {
    timing: 'Each down sample is the consumer at 0xa33ca384 immediately after the down operation returned and before the screenshot. The key was still down. The up sample is the same read after the up operation.',
    run1Writer: [19, 0, 7, 0, 3, 0, 3, 0, 0, 0],
    t17Down: [58, 0, 7, 0, 3, 0, 3, 0, 0, 0],
    before: { zoneLive: before.zoneLive, dim: before.dim, mirrorDim: before.mirrorDim, target: before.target },
    beforeStored,
    edit,
    af, s1,
    readsAfDown: readsFor(fresh, 'af-down'),
    readsAfUp: readsFor(fresh, 'af-up'),
    readsS1Down: readsFor(fresh, 's1-down'),
  };
  writeFileSync(join(api.outDir, 'edges.json'), JSON.stringify(edges, null, 2) + '\n');
  return edges;
}

async function availBody(api, boot, hooks) {
  const kit = kitOf(api);
  for (const op of boot) await kit.one(op, { shot: op.action === 'pose' });
  if (hooks) await kit.one({ id: 'load', action: 'load', idleMs: 0 }, { shot: false });
  await kit.one({ id: 'home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  await kit.selectLive(8);
  const onC3 = kit.last();
  const s1Selected = await kit.held('s1-on', 's1');
  await kit.openC3Row('av');
  const attempts = [];
  let off = kit.last().avail && kit.last().avail[7] === 0;
  if (!off) { const p = await kit.pokeBit('av', 'right', 'right', 0); attempts.push(p.row); off = p.hit; }
  if (!off) { const p = await kit.pokeBit('av', 'ok', 'ok', 0); attempts.push(p.row); off = p.hit; }
  if (!off) { const p = await kit.pokeBit('av', 'left', 'left', 0); attempts.push(p.row); off = p.hit; }
  await kit.one({ id: 'av-home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  const shooting = kit.last();
  let pressOff = null;
  if (hooks) {
    pressOff = { af: await kit.held('off-af', 'afon'), s1: await kit.held('off-s1', 's1') };
  } else {
    pressOff = { s1: await kit.held('off-s1', 's1') };
  }
  const decodedOff = kit.storedNow();
  await kit.openC3Row('re');
  const reAttempts = [];
  let on = kit.last().avail && kit.last().avail[7] === 1;
  if (!on) { const p = await kit.pokeBit('re', 'right', 'right', 1); reAttempts.push(p.row); on = p.hit; }
  if (!on) { const p = await kit.pokeBit('re', 'ok', 'ok', 1); reAttempts.push(p.row); on = p.hit; }
  await kit.one({ id: 're-home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  const afterRe = kit.last();
  let pressOn = null;
  if (hooks) pressOn = { af: await kit.held('on-af', 'afon'), s1: await kit.held('on-s1', 's1') };
  else pressOn = { s1: await kit.held('on-s1', 's1') };
  const decodedOn = kit.storedNow();
  const outside = trace.rows.map(plainRow).filter((r) => r.outside && !r.substituted);
  const doc = {
    timing: 'S1-down and AF-ON-down samples are the consumer while the key is held, read before the screenshot. Up samples are after release.',
    onC3: { zoneLive: onC3.zoneLive, avail7: onC3.avail ? onC3.avail[7] : null, target: onC3.target, shot: onC3.shot },
    s1Selected, attempts, off,
    shooting: { zoneLive: shooting.zoneLive, avail7: shooting.avail ? shooting.avail[7] : null, kind: shooting.kind, target: shooting.target, shot: shooting.shot },
    pressOff, decodedOff, reAttempts, on,
    afterRe: { zoneLive: afterRe.zoneLive, avail7: afterRe.avail ? afterRe.avail[7] : null, target: afterRe.target, shot: afterRe.shot },
    pressOn, decodedOn,
    readsOffAfDown: readsFor(outside, 'off-af-down'),
    readsOnAfDown: readsFor(outside, 'on-af-down'),
    readsS1On: readsFor(outside, 's1-on-down'),
    readsS1Off: readsFor(outside, 'off-s1-down'),
    readsS1Re: readsFor(outside, 'on-s1-down'),
  };
  writeFileSync(join(api.outDir, 'avail.json'), JSON.stringify(doc, null, 2) + '\n');
  stdout('T18 r2 avail done off ' + off + ' on ' + on + ' zone-after ' + shooting.zoneLive + '\n');
  return doc;
}

function setupText(stockSetters) {
  const lines = [
    '# r2 setup writes',
    '',
    'The unpatched display K1 session from run 1 stays the T13d comparator. It is not this control.',
    'This control is the hook-free run-11 K1e session: `zoneK1eSession` in `plan_v15.mjs`, candidate image, T8 overlay, help, row label, `afon_hooks_v14` not installed.',
    'The candidate size edit is native use of the stock size menu in the overlay session. It is not a direct setup write.',
    'The availability bit changes are native OK on the stock availability row. They are not direct setup writes.',
    '',
    '## Inherited session_v5.mjs §H writes',
    '',
    'These run because `runZone` is called with `candidate: true` (the image is the candidate image). Line numbers are `session_v5.mjs`. They apply to the size session, the candidate availability session, and the hook-free K1e session.',
    '',
    '| write | address | what | line |',
    '| --- | --- | --- | --- |',
    '| value getter hook | native `0x6041931e` | returns the profile byte for UI `0x3d6f` | 352 |',
    '| value setter hook | native `0x6041937f` | writes the profile byte and the cached copy | 353 |',
    '| mapped getter hook | native `0x60419446` | returns `0xA70F` for that UI | 357 |',
    '| index getter hook | native `0x60419696` | returns 0 for that UI | 358 |',
    '| page pointer | `0x6158f0f8+4` | 8 bytes, pointer `0x6031e930`, count 3 | 359 |',
    '| source pointer | `0x61529ce8+4` | 8 bytes, pointer `0x6031e928`, count 3 | 360 |',
    '| table redirect | `0x6150f5f0` and `+4` | table `0x6031ea00`, count 3 | 361 |',
    '| binding copy | `0x60320000` | 416 records from `0x615c540c` plus one extra record | 362-365 |',
    '| directory | `0x615cc934+4` and `+8` | binding RAM, count 417 | 366 |',
    '| lookup node | `0x6031e9b8` | descriptor `0x6031e9a0` and the previous bucket head | 367-369 |',
    '| lookup bucket | `0x62a84970 + (0x3d6f & 0x7f)*4` | points at the new node | 369 |',
    '| face hook | native `0x611f7f42` | may store face `0x6031ea48` | 370-378 |',
    '',
    'The image build that fills the descriptor from scratch does not run: every r2 session passes the T8 overlay CSV (`session_v5.mjs` lines 182-237). Help is on, so the installed help pointer is `0x6031ea6c`.',
    '',
    '## 0x120b matrix override',
    '',
    '`session_v5.mjs` lines 274-280. `UIIN_ENTRIES.set` installs the single `0x120b` matrix entry. The emitted step is `harness-120b`. This is a harness write on every r2 session, including the hook-free K1e control.',
    '',
    '## Direct setup writes observed on the hook-free K1e session',
    '',
    'Harness caller means MDR `0xa2100007`. These are the `zoneK1eSession` boot prefix, the pose and the two link sets, stopped before `zk1e-z0`.',
    '',
  ];
  const rows = (stockSetters || []).filter((s) => s.harness);
  if (!rows.length) lines.push('No harness setter rows were recorded.');
  for (const r of rows) {
    const reason = r.key === '0x1db1'
      ? 'zk1e bootOps, `plan_v15.mjs` `bootOps` for `0x1db1` index 0.'
      : (r.key === '0x1dc1'
        ? 'zk1e bootOps, `plan_v15.mjs` `bootOps` for `0x1dc1` index 0.'
        : 'UNEXPECTED harness write. Not part of the zk1e boot prefix.');
    lines.push('- op `' + r.op + '` key `' + r.key + '` index ' + r.index + ' value ' + r.value + ' return `' + r.back + '`. ' + reason);
  }
  lines.push('');
  lines.push('Every other setter in that session is caller firmware. Native keys selected C3, cleared `0x5a11[7]` with OK, and set the bit back with OK.');
  lines.push('');
  return lines.join('\n');
}

const seed = JSON.parse(readFileSync(SEED, 'utf8'));
const boot = bootOps();
const jobs = [];
if (which === 'all' || which === 'size') jobs.push('size');
if (which === 'all' || which === 'avail') jobs.push('avail');
if (which === 'all' || which === 'stock') jobs.push('stock');

let failed = null;
let stockSetters = null;
try {
  for (const name of jobs) {
    const hooks = name !== 'stock';
    const opened = await openSession({
      id: capId + '-' + name,
      dir: capId + '-' + name,
      nvramSeed: seed,
      spec: specFor('t18-r2-' + name, hooks, hooks ? CAND : STOCK),
      async body(api) {
        if (name === 'size') await sizeBody(api, boot);
        else await availBody(api, boot, hooks);
      },
    });
    if (name === 'stock') {
      try { stockSetters = JSON.parse(readFileSync(join(opened.outDir, 'setters.json'), 'utf8')); } catch { stockSetters = []; }
    }
    if (!opened.summary.ok) failed = opened.summary.failed || (name + ' failed');
  }
  if (stockSetters) writeFileSync(join(R2, 'setup-writes.md'), setupText(stockSetters));
} catch (e) {
  failed = String(e && e.stack || e);
  stderr(failed + '\n');
}
appendFileSync(LEDGER, '\n## r2 ' + capId + ' ' + which + '\n\nCorrection-round process start. Raw files are `work/out/r2/cmd/' + capId + '-command.txt`, `-' + 'stdout.txt`, `-' + 'stderr.txt`, and `-' + 'exit.txt`.\n\nResult: ' + (failed ? 'failed' : 'script exit 0') + '.\n');
stdout('T18 r2 done ' + (failed ? 'fail' : 'ok') + '\n');
process.exit(failed ? 1 : 0);
