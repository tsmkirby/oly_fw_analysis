// T18 AF-ON outside-window reads. Emulator only. Does not modify OM-Emu, the harness, or ref.
// A process start is one invocation of this file that calls runZone. --dry exits before runZone.
import { createHash } from 'node:crypto';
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

const dry = process.argv.includes('--dry');
const which = dry ? 'dry' : process.argv[2];
const capArg = dry ? (process.argv.find((a) => /^\d\d$/.test(a)) || '00') : process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : null;
const KINDS = new Set(['disp', 'trial']);
const OUT = resolve('work/out');
const CMD = join(OUT, 'cmd');
const SCREENS = join(OUT, 'screens');

function stdout(s) { writeSync(1, s); }
function stderr(s) { writeSync(2, s); }
mkdirSync(CMD, { recursive: true });
mkdirSync(SCREENS, { recursive: true });
if (!capId || (!dry && !KINDS.has(which))) {
  stderr('usage: node26 work/scripts/t18.mjs --dry 00\n       node26 work/scripts/t18.mjs disp|trial NN\n');
  process.exit(2);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
const IMAGE_BASE = 0x60021020;
const HLE = 0xa2100007;
const GETTER_ADDR = 0x60063380;
const SETTER_ADDR = 0x60063431;
const WRITER = 0x609b3c79;
const WRITER_RET = 0x609b3d6d;
const ENTRY_REFRESH = 0x61184dd6;
const MODE_ADDR = 0xa031eef7;
const EXT = 0xa031eeb0;
const LIVE_1DD1 = 0x62920982;
const CONSUMER = 0xa33ca384;
const WATCH = new Set([0x1dd1, 0x1e01, 0x1e71]);
const RET_SITE = new Set([0x60a8f71c, 0x60a8f757, 0x60a8f76e, 0x60a8f789]);
const CALL_CONV = 0x60a8f71f;
const BACK_CONV = 0x60a8f726;
const T13D_FRAME = {
  'disp-seed-a': { 0x1dd1: 38, 0x1e01: 31, 0x1e71: 45 },
  'disp-seed-b': { 0x1dd1: 38, 0x1e01: 31, 0x1e71: 45 },
  'disp-k2': { 0x1dd1: 32, 0x1e01: 28, 0x1e71: 45 },
  'disp-k1': { 0x1dd1: 0, 0x1e01: 0, 0x1e71: 38 },
};

function hex(n) { return n == null ? null : '0x' + (n >>> 0).toString(16); }
function u8(image, addr) { return image[addr - IMAGE_BASE]; }

function verifyBytes() {
  const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
  const want = [
    [0x609b3c79, [0x04]],
    [0x609b3c8c, [0x2c, 0xd1, 0x1d]],
    [0x609b3c92, [0xdd, 0xee, 0xf6, 0x6a, 0xff, 0xc0, 0x0c]],
    [0x609b3c99, [0xf8, 0x93, 0x0c]],
    [0x609b3ca3, [0xdd, 0xdd, 0xf6, 0x6a, 0xff, 0xc0, 0x0c]],
    [0x609b3caa, [0xf8, 0x93, 0x0e]],
    [0x609b3ce4, [0x2c, 0x01, 0x1e]],
    [0x609b3ce7, [0xdd, 0x99, 0xf6, 0x6a, 0xff, 0xc0, 0x0c]],
    [0x609b3cee, [0x16]],
    [0x609b3d6d, [0xdf, 0xe0, 0x20]],
    [0x6041a1f9, [0x1c, 0x1d, 0xdd, 0x85, 0x91, 0xc4, 0xff, 0xc0, 0x0c]],
    [0x6041a202, [0xdf, 0x00, 0x04]],
    [0x60a8f088, [0xff]],
    [0x60a8f158, [0xff]],
    [0x60a8f782, [0xff]],
    [0x60a8f789, [0xff]],
  ];
  const lines = ['# Static byte check (stock image inputs/00_0100_50000020.decoded.bin, base 0x60021020)', ''];
  let bad = 0;
  for (const [addr, bytes] of want) {
    const got = bytes.map((_, i) => u8(image, addr + i));
    const ok = got.every((b, i) => b === bytes[i]);
    if (!ok) bad += 1;
    lines.push('- ' + hex(addr) + ' want ' + bytes.map((b) => b.toString(16).padStart(2, '0')).join(' ')
      + ' got ' + got.map((b) => (b == null ? '??' : b.toString(16).padStart(2, '0'))).join(' ')
      + (ok ? ' OK' : ' MISMATCH'));
  }
  lines.push('');
  lines.push(bad ? ('MISMATCHES ' + bad) : 'all matched');
  lines.push('');
  writeFileSync(join(OUT, 'static-bytes.md'), lines.join('\n'));
  stdout('T18 static-bytes ' + (bad ? 'MISMATCH ' + bad : 'ok') + '\n');
  return bad === 0;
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
stdout('T18 imports ok hook-layout-1dd1 ' + (LAYOUT[0x1dd1] ? 'yes' : 'no') + ' 1e01 ' + (LAYOUT[0x1e01] ? 'yes' : 'no') + ' 1e71 ' + (LAYOUT[0x1e71] ? 'yes' : 'no') + '\n');
stdout('T18 sessions ' + ['disp-seed-a', 'disp-seed-b', 'disp-k2', 'disp-k1'].map((id) => id + ':hooks=' + PLAN.sessions[id].hooks + ',ops=' + PLAN.sessions[id].ops.length).join(' ') + '\n');
const bytesOk = verifyBytes();
if (dry) {
  stdout('T18 runZone-called false\n');
  stdout('T18 dry ' + (bytesOk ? 'ok' : 'byte-mismatch') + '\n');
  process.exit(bytesOk ? 0 : 1);
}

const startsPath = join(CMD, 'starts.log');
const priorStarts = existsSync(startsPath) ? readFileSync(startsPath, 'utf8').split(/\r?\n/).filter(Boolean).length : 0;
if (priorStarts >= 8) {
  stderr('t18 start cap reached\n');
  process.exit(2);
}
appendFileSync(startsPath, capId + ' ' + which + ' process\n');
stdout('T18 process-start ' + (priorStarts + 1) + ' of 8 kind ' + which + '\n');

const opensPath = join(CMD, 'session-opens.log');
const trace = {
  sim: null,
  op: 'boot',
  session: '',
  hooks: false,
  writerDepth: 0,
  writerHle: false,
  writerEntry: 0,
  inConv: false,
  rows: [],
  setters: [],
  outsideAll: 0,
  watched: 0,
};
let watchedInstalled = false;

function resetTrace(session) {
  trace.op = 'boot';
  trace.session = session;
  trace.hooks = false;
  trace.writerDepth = 0;
  trace.writerHle = false;
  trace.writerEntry = 0;
  trace.inConv = false;
  trace.rows = [];
  trace.setters = [];
  trace.outsideAll = 0;
  trace.watched = 0;
  watchedInstalled = false;
}

function installWatches(ctx) {
  if (watchedInstalled) return;
  watchedInstalled = true;
  trace.sim = ctx.l.sim;
  const l = ctx.l;
  l.observe(ctx.native(WRITER), (_lab, r) => {
    trace.writerDepth += 1;
    trace.writerEntry = r.mdr >>> 0;
    trace.writerHle = trace.writerEntry === HLE;
  }, 'obs-t18-writer');
  l.observe(ctx.native(WRITER_RET), () => {
    trace.writerDepth = Math.max(0, trace.writerDepth - 1);
    if (trace.writerDepth === 0) trace.writerHle = false;
  }, 'obs-t18-writer-ret');
  l.observe(ctx.native(CALL_CONV), () => { trace.inConv = true; }, 'obs-t18-conv');
  l.observe(ctx.native(BACK_CONV), () => { trace.inConv = false; }, 'obs-t18-conv-back');
  l.observe(ctx.native(SETTER_ADDR), (_lab, r) => {
    trace.setters.push({
      op: trace.op,
      key: r.d0 & 0xffff,
      index: r.d1 & 0xffff,
      value: r.a1 >>> 0,
      back: r.mdr >>> 0,
      harness: (r.mdr >>> 0) === HLE,
    });
  }, 'obs-t18-setter');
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
  let live = null;
  let mirror = null;
  if (row.key === 0x1dd1 && row.index < 10 && sim) {
    try { live = sim.read(LIVE_1DD1 + row.index, 1)[0]; } catch { live = null; }
    try { mirror = sim.read(EXT + 0x16 + row.index, 1)[0]; } catch { mirror = null; }
  }
  let mode = null;
  try { mode = sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
  const back = row.back >>> 0;
  let answer;
  if (!trace.hooks) answer = 'no-hook';
  else if (row.substituted) answer = 'substitution';
  else if (row.ret == null) answer = 'passthrough';
  else if (trace.writerHle && trace.writerDepth > 0) answer = 'writer-window';
  else if (RET_SITE.has(back)) answer = 'hook-return-site';
  else if (trace.inConv && row.key === 0x1dd1) answer = 'hook-converter';
  else if (mode === 1 && LAYOUT[row.key] && row.key !== 0x5a11 && row.index < LAYOUT[row.key].n) answer = 'mirror';
  else answer = 'hook-answered';
  trace.rows.push({
    op: trace.op,
    key: row.key,
    index: row.index,
    back,
    refresh: row.refresh,
    category: row.category || null,
    answer,
    mode,
    writerHle: trace.writerHle && trace.writerDepth > 0,
    writerEntry: trace.writerEntry,
    inConv: trace.inConv,
    sp,
    callValue,
    stack,
    live,
    mirror,
    substituted: !!row.substituted,
    src: row,
  });
}

function fnRange(addr) {
  const a = addr >>> 0;
  const ranges = [
    [0x609b3c79, 0x609b3d6d],
    [0x6041a1f9, 0x6041a205],
    [0x60a8f088, 0x60a8f2a9],
    [0x60a8f2be, 0x60a8f7d4],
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
  return {
    op: rec.op,
    key: hex(rec.key),
    index: rec.index,
    back: hex(rec.back),
    caller2: hex(caller2Of(rec)),
    ret: rec.src.ret == null ? null : (rec.src.ret & 0xffff),
    refresh: rec.refresh,
    category: rec.src.category || rec.category,
    answer: rec.answer,
    mode: rec.mode,
    writerHle: rec.writerHle,
    writerEntry: hex(rec.writerEntry),
    inConv: rec.inConv,
    sp: hex(rec.sp),
    callValue: rec.callValue,
    stack: rec.stack.map(hex),
    live: rec.live,
    mirror: rec.mirror,
    substituted: rec.substituted,
    outside: rec.src.refresh == null,
  };
}

function tally(rows) {
  const keys = [0x1dd1, 0x1e01, 0x1e71];
  const out = {};
  for (const key of keys) {
    const mine = rows.filter((r) => r.key === hex(key));
    const frame = mine.filter((r) => r.outside && r.category === 'frame' && !r.substituted);
    const outside = mine.filter((r) => r.outside && !r.substituted);
    const backs = {};
    for (const r of frame) {
      const b = r.back;
      backs[b] = backs[b] || { n: 0, indexes: {}, answers: {}, caller2: {}, rets: {} };
      backs[b].n += 1;
      backs[b].indexes[r.index] = (backs[b].indexes[r.index] || 0) + 1;
      backs[b].answers[r.answer] = (backs[b].answers[r.answer] || 0) + 1;
      const c2 = r.caller2 || 'null';
      backs[b].caller2[c2] = (backs[b].caller2[c2] || 0) + 1;
      const rv = r.ret == null ? 'null' : String(r.ret);
      backs[b].rets[rv] = (backs[b].rets[rv] || 0) + 1;
    }
    out[hex(key)] = { watched: mine.length, outside: outside.length, frame: frame.length, backs };
  }
  return out;
}

function depsFor(sampleNow) {
  return {
    ...CONSTRUCTION,
    installRefresh(ctx, opts) {
      const wantHook = !!opts.hookGetter;
      const use = { ...opts, hookGetter: false, ...(sampleNow ? {} : { sampleNow: () => {} }) };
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
            t: lab.lab_time(),
            key: r.d0 & 0xffff,
            index: r.d1 & 0xffff,
            back: r.mdr >>> 0,
            ret: null,
            refresh: rec.currentId(),
          };
          rec.noteGetter(row, opts.category ? opts.category() : null);
          const site = r.mdr >>> 0;
          if (site < 0x50000000 || site >= 0x70000000) return;
          const q = pending.get(site) || [];
          q.push(row);
          pending.set(site, q);
          if (watchedRet.has(site)) return;
          watchedRet.add(site);
          lab.observe(site, (_l, rr) => {
            const wait = pending.get(site);
            const item = wait && wait.shift();
            if (item && item.ret == null) item.ret = rr.d0 & 0xffff;
          }, 'obs-t18-get-ret');
        }, 'obs-t18-getter');
      }
      return rec;
    },
    installCombined(ctx, modelMod, menuMod, hookOpts) {
      trace.hooks = true;
      return installCombined(ctx, modelMod, menuMod, hookOpts);
    },
  };
}

async function openSession(job) {
  appendFileSync(opensPath, capId + ' ' + job.id + '\n');
  const outDir = join(OUT, job.dir);
  if (existsSync(outDir)) throw new Error('refusing to overwrite ' + outDir);
  mkdirSync(outDir, { recursive: true });
  resetTrace(job.id);
  stdout('T18 session-open ' + job.id + '\n');
  const spec = job.spec;
  const env = {
    presence: () => ({ ok: true, problems: [] }),
    outDir,
    refs: job.refs,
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
  let result = null;
  let failed = null;
  const t0 = Date.now();
  try {
    result = await runZone({
      checkout: 'om-emu',
      outDir,
      outPath: join(outDir, 'session.jsonl'),
      tag: 't18-' + job.id,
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
        const hookRt = ctx.l.hook_rt.bind(ctx.l);
        ctx.l.hook_rt = (addr, fn, label, ...rest) => {
          const a = addr >>> 0;
          if (a < 0x50000000 || a >= 0x70000000) return undefined;
          return hookRt(addr, fn, label, ...rest);
        };
        await driveSession(ctx, spec, async ({ gate, observe }) => {
          await job.body({ ctx, gate, observe, outDir, spec });
        }, env, depsFor(job.sampleNow !== false));
      },
    });
  } catch (e) {
    failed = String(e && e.stack || e);
    stderr(failed + '\n');
  }
  const rows = trace.rows.map(plainRow);
  writeFileSync(join(outDir, 'reads.json'), JSON.stringify(rows, null, 2) + '\n');
  const counts = tally(rows);
  writeFileSync(join(outDir, 'counts.json'), JSON.stringify(counts, null, 2) + '\n');
  writeFileSync(join(outDir, 'setters.json'), JSON.stringify(trace.setters.map((s) => ({
    op: s.op, key: hex(s.key), index: s.index, value: s.value, back: hex(s.back), harness: s.harness,
  })), null, 2) + '\n');
  const summary = {
    id: job.id,
    ok: !!(result && result.ok) && !failed,
    failed: failed || (result && result.failed) || null,
    ms: Date.now() - t0,
    hooks: trace.hooks,
    watched: rows.length,
    outsideAllOther: trace.outsideAll,
    counts,
    setterCount: trace.setters.length,
    harnessSetters: trace.setters.filter((s) => s.harness).length,
  };
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  stdout('T18 summary ' + job.id + ' ' + JSON.stringify({ ok: summary.ok, ms: summary.ms, counts: Object.fromEntries(Object.entries(counts).map(([k, v]) => [k, { frame: v.frame, outside: v.outside }])) }) + '\n');
  if (result && typeof result.nvramDoc === 'function') {
    try {
      const doc = result.nvramDoc();
      if (doc) writeFileSync(join(outDir, 'nvram.json'), JSON.stringify(doc));
    } catch (e) { stderr('nvram ' + (e && e.message || e) + '\n'); }
  }
  return { summary, result, outDir, rows };
}

function copyPng(file, name) {
  if (!file || !existsSync(file)) return null;
  const dest = join(SCREENS, name);
  copyFileSync(file, dest);
  return dest;
}

const DISP_REFS = { idlePeriodMs: 316, boundMs: 599.60794 };
const TRIAL_REFS = { idlePeriodMs: 1, boundMs: 1 };

async function runDisplay() {
  const order = ['disp-seed-a', 'disp-seed-b', 'disp-k2', 'disp-k1'];
  const summaries = [];
  for (const id of order) {
    const spec = PLAN.sessions[id];
    const opened = await openSession({
      id,
      dir: id,
      spec,
      refs: DISP_REFS,
      sampleNow: true,
      async body({ gate, observe, outDir }) {
        for (const op of spec.ops) {
          trace.op = op.id;
          stdout('T18 op ' + id + ' ' + op.id + '\n');
          await gate.perform(op, op.value);
          const png = join(outDir, spec.id + '-' + op.id + '.png');
          if (existsSync(png)) copyPng(png, id + '-' + op.id + '.png');
        }
        const rec = observe.refreshRecord();
        writeFileSync(join(outDir, 'refresh-meta.json'), JSON.stringify({
          windows: rec.windows.length,
          outside: rec.outside.length,
          orphans: rec.orphans.length,
          samples: rec.samples.length,
          problems: observe.refreshProblems(),
          lateReturns: rec.lateReturns.length,
          harnessGetters: rec.harnessGetters,
        }, null, 2) + '\n');
      },
    });
    summaries.push(opened.summary);
    if (!opened.summary.ok) break;
  }
  const cmp = {};
  for (const id of order) {
    const file = join(OUT, id, 'counts.json');
    if (!existsSync(file)) continue;
    const counts = JSON.parse(readFileSync(file, 'utf8'));
    cmp[id] = {};
    for (const key of [0x1dd1, 0x1e01, 0x1e71]) {
      const got = counts[hex(key)] ? counts[hex(key)].frame : null;
      cmp[id][hex(key)] = { frame: got, t13d: T13D_FRAME[id][key] };
    }
  }
  writeFileSync(join(OUT, 'disp-compare.json'), JSON.stringify(cmp, null, 2) + '\n');
  stdout('T18 disp-compare ' + JSON.stringify(cmp) + '\n');
  return summaries.every((s) => s.ok);
}

function consumerOf(bytes) {
  if (!bytes || bytes.length < 8) return null;
  const u16 = (i) => (bytes[i] | (bytes[i + 1] << 8)) & 0xffff;
  return { bytes: bytes.slice(0, 10), position: u16(0), kind: u16(2), dimV: u16(4), dimH: u16(6) };
}

async function runTrial() {
  const zk = PLAN.sessions.zk1e;
  const boot = [];
  for (const op of zk.ops) {
    if (op.id.startsWith('zk1e-z0')) break;
    boot.push(op);
  }
  const base = {
    kind: 'zone',
    role: 'candidate',
    hooks: true,
    recorder: true,
    overlay: T8_OVERLAY,
    image: 'candidate',
    help: true,
    rowLabel: true,
    persist: true,
    clock: T15_CLOCK,
    explanation: 'T18 candidate. Built as zoneK1eSession plus afon_hooks_v14 unchanged and the refresh recorder. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.',
  };
  const resume = process.argv.includes('resume');
  const seed = resume ? JSON.parse(readFileSync(join(OUT, 'effect', 'nvram.json'), 'utf8')) : null;
  let savedDoc = null;
  const effect = await openSession({
    id: resume ? 'effect-b' : 'effect',
    dir: resume ? 'effect-b' : 'effect',
    spec: { ...base, id: resume ? 't18-effect-b' : 't18-effect' },
    refs: TRIAL_REFS,
    sampleNow: false,
    nvramSeed: seed,
    async body(api) { savedDoc = await effectBody(api, boot, resume); },
  });
  if (!effect.summary.ok) return false;
  if (!savedDoc) throw new Error('effect produced no nvram document');
  const avail = await openSession({
    id: 'avail',
    dir: 'avail',
    spec: { ...base, id: 't18-avail' },
    refs: TRIAL_REFS,
    sampleNow: false,
    nvramSeed: savedDoc,
    async body(api) { await availBody(api, boot); },
  });
  return avail.summary.ok;
}

async function effectBody(api, boot, resume) {
  const kit = kitOf(api);
  for (const op of boot) await kit.one(op, { shot: op.action === 'pose' });
  if (!resume) {
    await kit.enableCustoms();
    await kit.one({ id: 'home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
    await kit.one({ id: 'load', action: 'load', idleMs: 0 }, { shot: false });
    stdout('T18 effect avail ' + ((kit.last().avail || []).slice(5, 9).join(',')) + ' live ' + kit.last().zoneLive + '\n');
    let guard = 0;
    while (kit.active() !== 8 && guard < 16) {
      if (kit.last().flag !== 1) await kit.one({ id: 'enter-' + guard, action: 'enter', idleMs: 0 }, { shot: true });
      await kit.press('sel-' + guard, 'up', 400, true);
      if (guard > 0) await kit.one({ id: 'sel-dial-' + guard, action: 'dial', idleMs: 400 });
      guard += 1;
      stdout('T18 effect sweep ' + guard + ' active ' + kit.active() + '\n');
    }
    if (kit.active() !== 8) throw new Error('editor did not reach C3, active ' + kit.active());
    await kit.press('c3-ok', 'ok', 400, true);
    await kit.settle('c3-ok-settle');
    const selected = kit.brief(kit.last());
    await kit.press('c3-confirm', 'ok', 400, true);
    await kit.settle('c3-exit');
    const saved = await kit.menuSave('c3-save');
    const stored = kit.storedNow();
    stdout('T18 effect stored zone ' + (stored.decoded && stored.decoded.zone && stored.decoded.zone.landscape) + ' dim ' + (stored.decoded && stored.decoded.dim && stored.decoded.dim.join(',')) + '\n');
    writeFileSync(join(api.outDir, 'saved-profile.json'), JSON.stringify({ selected, stored, menuSaved: saved }, null, 2) + '\n');
  } else {
    await kit.one({ id: 'load', action: 'load', idleMs: 0 }, { shot: false });
    await kit.one({ id: 'home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
    const stored = kit.storedNow();
    const zone = stored.decoded && stored.decoded.zone && stored.decoded.zone.landscape;
    stdout('T18 resume stored zone ' + zone + ' dim ' + (stored.decoded && stored.decoded.dim && stored.decoded.dim.join(',')) + '\n');
    writeFileSync(join(api.outDir, 'saved-profile.json'), JSON.stringify({ stored, resumedFrom: 'effect/nvram.json' }, null, 2) + '\n');
    if (zone !== 8) throw new Error('resumed profile is not C3');
  }
  await kit.one({ id: 'before-size-home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  await kit.sizeEdit();
  await kit.one({ id: 'after-size-home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  const beforePress = kit.brief(kit.last());
  const beforeStored = kit.storedNow();
  const liveDim = kit.cellsOf(0x1dd1, 10);
  stdout('T18 effect before-press liveDim ' + liveDim.join(',') + ' profileDim ' + (beforeStored.decoded && beforeStored.decoded.dim && beforeStored.decoded.dim.join(',')) + '\n');
  const presses = {};
  presses.afDown = await kit.press('af', 'afon', 400, true);
  await kit.settle('af-settle');
  presses.afterAfDown = kit.brief(kit.last());
  presses.afUp = await kit.press('af-rel', 'afon', 400, true);
  await kit.settle('af-rel-settle');
  presses.afterAfUp = kit.brief(kit.last());
  presses.s1 = await kit.press('s1', 's1', 400, true);
  await kit.settle('s1-settle');
  presses.afterS1 = kit.brief(kit.last());
  const outside = trace.rows.map(plainRow).filter((r) => r.outside && !r.substituted);
  const compared = outside.map((r) => {
    const idx = r.index;
    const profileDim = beforeStored.decoded && beforeStored.decoded.dim ? beforeStored.decoded.dim[idx] : null;
    const live = r.key === '0x1dd1' ? liveDim[idx] : null;
    let which = 'neither';
    if (r.key === '0x1dd1' && r.ret === profileDim && r.ret === live) which = 'both';
    else if (r.key === '0x1dd1' && r.ret === profileDim) which = 'profile';
    else if (r.key === '0x1dd1' && r.ret === live) which = 'live';
    else if (r.key !== '0x1dd1') which = 'not-size';
    return { ...r, stack: undefined, profileDim, liveAtPress: live, which };
  });
  writeFileSync(join(api.outDir, 'press.json'), JSON.stringify({
    beforePress, beforeStored, liveDim, presses,
    consumerAf: consumerOf(presses.afterAfDown && presses.afterAfDown.target),
    consumerUp: consumerOf(presses.afterAfUp && presses.afterAfUp.target),
    consumerS1: consumerOf(presses.afterS1 && presses.afterS1.target),
    t17AfDown: [58, 0, 7, 0, 3, 0, 3, 0, 0, 0],
    outside: compared,
  }, null, 2) + '\n');
  stdout('T18 effect af-target ' + (presses.afterAfDown && presses.afterAfDown.target ? presses.afterAfDown.target.join(',') : '-') + '\n');
  const doc = kit.fold();
  writeFileSync(join(api.outDir, 'nvram.json'), JSON.stringify(doc));
  return doc;
}

async function availBody(api, boot) {
  const kit = kitOf(api);
  for (const op of boot) await kit.one(op, { shot: op.action === 'pose' });
  await kit.one({ id: 'load', action: 'load', idleMs: 0 }, { shot: false });
  const loaded = kit.brief(kit.last());
  stdout('T18 avail loaded zone ' + loaded.zoneLive + ' mir ' + loaded.mirrorZone + ' avail ' + ((loaded.avail || []).join(',')) + '\n');
  let guard = 0;
  while (kit.last().zoneLive !== 8 && guard < 16) {
    await kit.press('live-' + guard, 'up', 400, true);
    if (kit.last().zoneLive !== 8) await kit.one({ id: 'live-dial-' + guard, action: 'dial', idleMs: 400 });
    guard += 1;
    stdout('T18 avail live ' + kit.last().zoneLive + '\n');
  }
  const onC3 = kit.brief(kit.last());
  await kit.press('av-menu', 'menu', 450, true, true);
  let found = false;
  for (let i = 0; i < 40; i++) {
    if (((kit.last().texts || []).join(' | ')).includes('AF Target Settings')) { found = true; break; }
    await kit.press('av-left-' + i, 'left', 450, true, true);
  }
  if (!found) throw new Error('AF Target Settings not found for availability');
  for (let i = 0; i < 8; i++) {
    if ((kit.last().highlight || '').includes('AF Target Mode Settings')) break;
    await kit.press('av-down-tab-' + i, 'down', 450, true, true);
  }
  await kit.press('av-enter', 'ok', 450, true, true);
  for (let d = 0; d < 5; d++) await kit.press('av-c1-' + d, 'down', 400, true, true);
  await kit.press('av-c2', 'down', 400, true, true);
  await kit.press('av-c3', 'down', 400, true, true);
  const attempts = [];
  async function poke(name, key) {
    const before = (kit.last().avail || []).slice();
    await kit.press(name, key, 450, true, true);
    const after = kit.brief(kit.last());
    const onPage = ((after.texts || []).join(' ')).includes('AF Target Mode Settings');
    attempts.push({ name, key, before7: before[7], after7: after.avail ? after.avail[7] : null, onPage, zoneLive: after.zoneLive, highlight: after.highlight });
    stdout('T18 avail poke ' + name + ' bit7 ' + before[7] + ' -> ' + (after.avail ? after.avail[7] : '-') + ' page ' + onPage + '\n');
    if (!onPage) await kit.press(name + '-back', 'menu', 450, true, true);
    return kit.last().avail && kit.last().avail[7] === 0;
  }
  let off = kit.last().avail && kit.last().avail[7] === 0;
  if (!off) off = await poke('av-right', 'right');
  if (!off) off = await poke('av-ok', 'ok');
  if (!off) off = await poke('av-left', 'left');
  const afterOff = kit.brief(kit.last());
  await kit.one({ id: 'av-home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  const shooting = kit.brief(kit.last());
  stdout('T18 avail shooting-after-off ' + shooting.zoneLive + ' bit7 ' + (shooting.avail && shooting.avail[7]) + '\n');
  const pressOff = {};
  pressOff.af = await kit.press('off-af', 'afon', 400, true);
  await kit.settle('off-af-settle');
  pressOff.afterAf = kit.brief(kit.last());
  pressOff.up = await kit.press('off-rel', 'afon', 400, true);
  await kit.settle('off-rel-settle');
  pressOff.afterUp = kit.brief(kit.last());
  pressOff.s1 = await kit.press('off-s1', 's1', 400, true);
  await kit.settle('off-s1-settle');
  pressOff.afterS1 = kit.brief(kit.last());
  const decodedOff = kit.storedNow();
  await kit.press('re-menu', 'menu', 450, true, true);
  found = false;
  for (let i = 0; i < 40; i++) {
    if (((kit.last().texts || []).join(' | ')).includes('AF Target Settings')) { found = true; break; }
    await kit.press('re-left-' + i, 'left', 450, true, true);
  }
  if (!found) throw new Error('AF Target Settings not found to re-enable');
  for (let i = 0; i < 8; i++) {
    if ((kit.last().highlight || '').includes('AF Target Mode Settings')) break;
    await kit.press('re-down-tab-' + i, 'down', 450, true, true);
  }
  await kit.press('re-enter', 'ok', 450, true, true);
  for (let d = 0; d < 5; d++) await kit.press('re-c1-' + d, 'down', 400, true, true);
  await kit.press('re-c2', 'down', 400, true, true);
  await kit.press('re-c3', 'down', 400, true, true);
  const reAttempts = [];
  async function enablePoke(name, key) {
    const before = (kit.last().avail || []).slice();
    await kit.press(name, key, 450, true, true);
    const after = kit.brief(kit.last());
    const onPage = ((after.texts || []).join(' ')).includes('AF Target Mode Settings');
    reAttempts.push({ name, before7: before[7], after7: after.avail ? after.avail[7] : null, onPage, highlight: after.highlight });
    stdout('T18 avail re ' + name + ' bit7 ' + before[7] + ' -> ' + (after.avail ? after.avail[7] : '-') + '\n');
    if (!onPage) await kit.press(name + '-back', 'menu', 450, true, true);
    return kit.last().avail && kit.last().avail[7] === 1;
  }
  let on = kit.last().avail && kit.last().avail[7] === 1;
  if (!on) on = await enablePoke('re-right', 'right');
  if (!on) on = await enablePoke('re-ok', 'ok');
  await kit.one({ id: 're-home', action: 'home', max: 8, idleMs: 0 }, { shot: true });
  const pressOn = {};
  pressOn.af = await kit.press('on-af', 'afon', 400, true);
  await kit.settle('on-af-settle');
  pressOn.afterAf = kit.brief(kit.last());
  pressOn.up = await kit.press('on-rel', 'afon', 400, true);
  await kit.settle('on-rel-settle');
  pressOn.afterUp = kit.brief(kit.last());
  const decodedOn = kit.storedNow();
  writeFileSync(join(api.outDir, 'avail.json'), JSON.stringify({
    loaded, onC3, attempts, off, afterOff, shooting, pressOff, decodedOff,
    reAttempts, on, pressOn, decodedOn,
    consumerOff: consumerOf(pressOff.afterAf && pressOff.afterAf.target),
    consumerOn: consumerOf(pressOn.afterAf && pressOn.afterAf.target),
  }, null, 2) + '\n');
  stdout('T18 avail done off ' + off + ' on ' + on + ' zone-after ' + shooting.zoneLive + '\n');
}

function kitOf(api) {
  const { ctx, gate, observe, outDir } = api;
  let seq = 0;
  let lastSnap = null;
  function snapOf(after, shot) {
    const mirror = after && after.mirror71 ? after.mirror71 : null;
    let profile = null;
    try { profile = mirror ? profileOf(mirror) : null; } catch (e) { profile = { error: String(e.message || e) }; }
    return {
      screen: after ? after.screen : null,
      flag: after ? after.flag : null,
      zoneLive: after && after.half && after.half.k99a1 ? after.half.k99a1[0] : null,
      kind: after && after.half && after.half.k84d1 ? after.half.k84d1[0] : null,
      dim: after && after.half && after.half.k1dd1 ? after.half.k1dd1.slice() : null,
      avail: after && after.half && after.half.k5a11 ? after.half.k5a11.slice() : null,
      pos: after && after.half && after.half.k5962 ? after.half.k5962[0] : null,
      target: after && after.target ? after.target.slice() : null,
      mirrorZone: profile && profile.zone ? profile.zone.landscape : null,
      mirrorDim: profile && profile.dim ? Array.from(profile.dim) : null,
      texts: shot && shot.texts ? shot.texts.slice() : (after && after.texts ? after.texts.slice() : null),
      highlight: shot && shot.highlight ? shot.highlight : (after && after.highlight ? after.highlight : null),
    };
  }
  async function one(op, opts = {}) {
    seq += 1;
    trace.op = op.id;
    let performed = null;
    let error = null;
    try { performed = await gate.perform(op, op.value); }
    catch (e) { error = String(e && e.stack || e); }
    let shot = null;
    if (opts.shot !== false) {
      try { shot = observe.shot(String(seq).padStart(3, '0') + '-' + op.id); }
      catch (e) { shot = { error: String(e && e.message || e) }; }
      if (shot && shot.file) copyPng(shot.file, trace.session + '-' + basename(shot.file));
    }
    const after = performed && performed.after;
    if (after && (!shot || !shot.texts || !shot.texts.length) && opts.needText) {
      try {
        const view = ctx.screen();
        after.texts = view.texts || [];
        after.highlight = view.highlight || null;
      } catch { /* screen */ }
    } else if (after && shot && shot.texts) {
      after.texts = shot.texts;
      after.highlight = shot.highlight || null;
    }
    lastSnap = snapOf(after, shot);
    stdout('T18 step ' + trace.session + ' ' + op.id + (error ? ' ERR ' + error.split('\n')[0] : '')
      + ' live ' + lastSnap.zoneLive + ' mir ' + lastSnap.mirrorZone
      + ' avail ' + (lastSnap.avail ? lastSnap.avail.slice(5, 9).join(',') : '-') + '\n');
    if (error && opts.soft !== true) throw new Error(error.split('\n')[0]);
    return lastSnap;
  }
  async function press(id, key, upIdle = 400, shot = true, needText = false) {
    await one({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 }, { shot: false, needText });
    return one({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle }, { shot, needText });
  }
  async function settle(id) {
    let error = null;
    try { ctx.s.settle(id); } catch (e) { error = String(e && e.message || e); }
    let target = null;
    try { target = Array.from(ctx.l.sim.read(CONSUMER, 10)); } catch { target = null; }
    if (lastSnap) lastSnap.target = target;
    stdout('T18 settle ' + id + (error ? ' ERR ' + error : '') + ' target ' + (target ? target.join(',') : '-') + '\n');
    if (error) throw new Error(error);
    return { target };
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
  function active() {
    if (!lastSnap) return null;
    return lastSnap.flag === 1 && lastSnap.mirrorZone != null ? lastSnap.mirrorZone : lastSnap.zoneLive;
  }
  async function enableCustoms() {
    await press('menu-open', 'menu', 450, true, true);
    let found = false;
    for (let i = 0; i < 40; i++) {
      if (((lastSnap.texts || []).join(' | ')).includes('AF Target Settings')) { found = true; break; }
      await press('menu-left-' + i, 'left', 450, true, true);
    }
    stdout('T18 menu-tab ' + (found ? 'found' : 'missing') + '\n');
    if (!found) throw new Error('AF Target Settings not found');
    for (let i = 0; i < 8; i++) {
      if ((lastSnap.highlight || '').includes('AF Target Mode Settings')) break;
      await press('menu-down-' + i, 'down', 450, true, true);
    }
    await press('menu-enter', 'ok', 450, true, true);
    const enableOrder = [['C1', 5, 5], ['C2', 1, 6], ['C3', 1, 7], ['C4', 1, 8]];
    for (const [name, downs, index] of enableOrder) {
      for (let d = 0; d < downs; d++) await press('en-' + name + '-' + d, 'down', 400, true, true);
      const before = (lastSnap.avail || []).slice();
      await press('en-' + name + '-ok', 'ok', 450, true, true);
      if (!((lastSnap.texts || []).join(' ')).includes('AF Target Mode Settings')) {
        await press('en-' + name + '-back', 'menu', 450, true, true);
      } else if ((lastSnap.avail || [])[index] === before[index]) {
        await press('en-' + name + '-right', 'right', 450, true, true);
        if (!((lastSnap.texts || []).join(' ')).includes('AF Target Mode Settings')) {
          await press('en-' + name + '-right-back', 'menu', 450, true, true);
        }
      }
      stdout('T18 enable ' + name + ' ' + (lastSnap.avail || []).slice(5, 9).join(',') + '\n');
    }
    const enabled = (lastSnap.avail || []).slice(5, 9);
    if (enabled.every((v) => v === 0)) throw new Error('custom zones stayed off');
  }
  async function menuSave(tag) {
    const before = ctx.nvramSaves.length;
    await press(tag + '-menu', 'menu', 450, true, true);
    await one({ id: tag + '-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 }, { shot: true, needText: true });
    const keys = ['down', 'down', 'ok', 'ok', 'menu', 'down', 'ok', 'menu', 'down', 'ok', 'right', 'ok', 'menu', 'menu'];
    for (let i = 0; i < keys.length; i++) await press(tag + '-nav-' + i, keys[i], i === keys.length - 1 ? 800 : 450, true, true);
    stdout('T18 menu-save ' + tag + ' ' + before + ' -> ' + ctx.nvramSaves.length + '\n');
    return ctx.nvramSaves.length > before;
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
      await press('sz-down-tab-' + i, 'down', 450, false, true);
    }
    await press('sz-enter', 'ok', 450, true, false);
    for (let i = 0; i < 7; i++) await press('sz-down-' + i, 'down', 400, false, false);
    await press('sz-right', 'right', 450, true, true);
    const dials = [];
    for (let i = 0; i < 8; i++) {
      await one({ id: 'sz-dial-' + i, action: 'dial', idleMs: 300 });
      const dim = cellsOf(0x1dd1, 10);
      dials.push(dim.slice(6, 8));
      stdout('T18 size-dial ' + i + ' ' + dim.slice(6, 8).join(',') + '\n');
      if (dim[6] !== beforeDim[6] || dim[7] !== beforeDim[7]) break;
    }
    for (let i = 0; i < 6; i++) {
      await one({ id: 'sz-sub-' + i, action: 'subdial', which: 'sub', idleMs: 300 });
      const dim = cellsOf(0x1dd1, 10);
      stdout('T18 size-sub ' + i + ' ' + dim.slice(6, 8).join(',') + '\n');
      if (dim[6] !== beforeDim[6] && dim[7] !== beforeDim[7]) break;
    }
    await press('sz-ok', 'ok', 500, true, true);
    const afterDim = cellsOf(0x1dd1, 10);
    const afterStored = storedNow();
    const edit = {
      beforeDim, afterDim, dials,
      changed: afterDim[6] !== beforeDim[6] || afterDim[7] !== beforeDim[7],
      recordSame: JSON.stringify(beforeStored.record) === JSON.stringify(afterStored.record),
      beforeDecoded: beforeStored.decoded,
      afterDecoded: afterStored.decoded,
    };
    writeFileSync(join(outDir, 'size.json'), JSON.stringify(edit, null, 2) + '\n');
    stdout('T18 size-after ' + afterDim.slice(6, 8).join(',') + ' changed ' + edit.changed + ' recordSame ' + edit.recordSame + '\n');
    if (!edit.changed) throw new Error('stock C3 size did not change');
    return edit;
  }
  function brief(s) { return s; }
  function last() { return lastSnap; }
  return { one, press, settle, cellsOf, storedNow, active, enableCustoms, menuSave, sizeEdit, brief, last, fold: () => {
    let doc = null;
    const { nvramSave: save, nvramSaveScpu: scpu, nvramSaveScpuMemory: mem } = nvramFns;
    for (const s of ctx.nvramSaves) {
      if (s.kind === 'store') doc = save(doc, s.name, s.data);
      else if (s.kind === 'scpu') doc = scpu(doc, s.data);
      else if (s.kind === 'scpuMemory') doc = mem(doc, s.data);
    }
    return doc;
  } };
}

const nvramMod = await import(pathToFileURL(resolve('om-emu/emu/src/lab/nvramdoc.mjs')).href);
const nvramFns = { nvramSave: nvramMod.nvramSave, nvramSaveScpu: nvramMod.nvramSaveScpu, nvramSaveScpuMemory: nvramMod.nvramSaveScpuMemory };

let ok = false;
try {
  if (which === 'disp') ok = await runDisplay();
  else ok = await runTrial();
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  ok = false;
}
stdout('T18 done ' + (ok ? 'ok' : 'fail') + '\n');
process.exit(ok ? 0 : 1);
