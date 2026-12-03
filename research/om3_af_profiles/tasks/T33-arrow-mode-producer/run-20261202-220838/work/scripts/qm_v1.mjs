// QM prototype driver (Opus, scratch): the T28 r2 driver with afon_hooks_v14 redirected to afon_hooks_qm.mjs.
// Revisions stay as new files. Outputs go under work/out/r2 and do not replace run 1.
import { appendFileSync, copyFileSync, existsSync, mkdirSync, writeFileSync, writeSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '/run-20261129-113702/ref/';
function rewriteRef(url) {
  const lower = url.toLowerCase();
  const i = lower.indexOf(MARKER);
  if (i < 0) return null;
  const rest = decodeURIComponent(url.slice(i + MARKER.length));
  return pathToFileURL(resolve('ref', rest)).href;
}
const QM_HOOK = pathToFileURL(resolve('work/scripts/afon_hooks_qm.mjs')).href;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
      let url = null;
      try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
      if (url) {
        if (url.toLowerCase().endsWith('/afon_hooks_v14.mjs')) return nextResolve(QM_HOOK, context);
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
const capId = process.argv[3];
const KINDS = new Set(['stock', 'cand']);
if (!KINDS.has(which) || !/^q\d\d$/.test(capId || '')) {
  writeSync(2, 'usage: node26 work/scripts/t28-r2.mjs stock|cand NN\n');
  process.exit(2);
}

const OUT = resolve('work/out/qm');
const CMD = join(OUT, 'cmd');
const SCREENS = join(OUT, 'screens');
mkdirSync(CMD, { recursive: true });
mkdirSync(SCREENS, { recursive: true });
const stdout = (s) => writeSync(1, s);
const stderr = (s) => writeSync(2, s);

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;

const OWNER = 0xa031ed04;
const OWNER_C = 0x6031ed04;
const CONSUMER = 0xa33ca384;
const MIRROR = 0xa031eeb0;
const SINK = 0xa32d9d08;
const WBYTE = 0xa31f1cca;
const MODE = 0xa340bf0c;
const STAGING = 0xa33f2ce0;

const FULL = 0x600460ff;
const FULL_EARLY = 0x6004610c;
const FULL_PAST = 0x6004610f;
const FULL_HAND = 0x60046167;
const RING = 0x6004728c;
const MODULE = 0x6002551e;
const MODULE_ZERO = 0x60025563;
const MODULE_COUNT = 0x60025576;
const MODULE_STATUS = 0x601777d6;
const FORWARD = 0x601785a4;
const TABLE = 0x601777a4;
const TRANSLATE = 0x60178ac3;
const WRAP = 0x610c7fa9;
const WRAP_A1 = 0x610c7fae;
const WRAP_SLOT = 0x610c7fbc;
const WRAP_CALLS = 0x610c8011;
const POSTER = 0x6108166e;
const POSTER_CALLS = [0x61081e41, 0x61081e59, 0x61081e78];
const SEND = 0x611998ec;
const HANDLER = 0x61257424;
const ACTUATOR = 0x6119bed3;
const ACT_CALLER = 0x6119c01d;
const STATE_LOG = 0x61293070;
const RIGHT = 0x6119bf12;
const LOOKUP = 0x610831e6;
const LOOKUP_RET = 0x6108306a;

const ARROW_INDEX = new Set([8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 0x9f, 0xaf, 0xb0]);

const { PLAN, T8_OVERLAY } = await import(href('plan_v15.mjs'));
const { runZone } = await import(href('session_v5.mjs'));
const { driveSession } = await import(href('real_v24.mjs'));
const { writeMirrorBytes, readGetter } = await import(href('afon_hooks_v14.mjs'));

stdout('T28r2 import ok runZone-not-yet\n');

const hits = [];
const counts = {};
let currentOp = 'boot';
let record = false;
const samples = [];
const shots = [];
const trialWrites = [];
const watches = [];

// T33 passthrough observer. The two wrapper argument words (T28: A1 at the calls
// 0x61081e41 and 0x61081e59). w0 is object+0xc, w1 is object+0x24. The u-suffixed
// ranges are the uncached aliases. Logging only; the hook file is unchanged.
const MODE_WORDS = [
  { id: 'w0', lo: 0x6246593c },
  { id: 'w1', lo: 0x62465954 },
  { id: 'w0u', lo: 0xa246593c },
  { id: 'w1u', lo: 0xa2465954 },
];
const MODE_IDS = new Set(MODE_WORDS.map((w) => w.id));
const modeChanges = [];
const modeWrites = [];
const modeLast = {};
let modeWatchOn = false;
let modeTrunc = false;
function modeRanges() {
  return MODE_WORDS.map((w) => ({ id: w.id, lo: w.lo, hi: (w.lo + 4) >>> 0, kind: 2, stop: false }));
}
function onModeWrite(rec) {
  const addr = rec.addr >>> 0;
  const value = rec.value >>> 0;
  const pc = rec.pc >>> 0;
  const prev = Object.prototype.hasOwnProperty.call(modeLast, addr) ? modeLast[addr] : null;
  if (prev !== value) {
    if (modeChanges.length < 20000) modeChanges.push({ op: currentOp, id: rec.id, addr, from: prev, to: value, pc, size: rec.size });
    else modeTrunc = true;
    modeLast[addr] = value;
  }
  const last = modeWrites.length ? modeWrites[modeWrites.length - 1] : null;
  if (last && last.pc === pc && last.addr === addr && last.value === value && last.op === currentOp) last.n += 1;
  else if (modeWrites.length < 20000) modeWrites.push({ op: currentOp, id: rec.id, pc, addr, value, size: rec.size, n: 1 });
  else modeTrunc = true;
}
const sourceChanges = [];
const sourcePubs = [];
let sourceBase = null;
function sourceRanges() {
  if (sourceBase == null) return [];
  return [
    { id: 's20', lo: (sourceBase + 0x20) >>> 0, hi: (sourceBase + 0x24) >>> 0, kind: 2, stop: false },
    { id: 's38', lo: (sourceBase + 0x38) >>> 0, hi: (sourceBase + 0x3c) >>> 0, kind: 2, stop: false },
  ];
}
function onSourceWrite(rec) {
  const addr = rec.addr >>> 0;
  const value = rec.value >>> 0;
  const pc = rec.pc >>> 0;
  const prev = Object.prototype.hasOwnProperty.call(modeLast, addr) ? modeLast[addr] : null;
  if (prev !== value) {
    if (sourceChanges.length < 20000) sourceChanges.push({ op: currentOp, id: rec.id, addr, from: prev, to: value, pc, size: rec.size });
    else modeTrunc = true;
    modeLast[addr] = value;
  }
}
function armMode(ctx) {
  modeWatchOn = true;
  try {
    ctx.l.sim.m.setWatchpoints([...modeRanges(), ...sourceRanges()], {
      onLog(rec) { if (rec.id === 's20' || rec.id === 's38') onSourceWrite(rec); else onModeWrite(rec); },
    });
  } catch (e) { modeWrites.push({ error: String(e && e.message || e) }); }
}

function hex(n) { return n == null ? null : '0x' + (n >>> 0).toString(16); }
function u8at(ctx, addr) {
  try { return ctx.l.sim.read(addr, 1)[0]; } catch { return null; }
}
function u32at(ctx, addr) {
  try { return ctx.l.sim.u32(addr) >>> 0; } catch { return null; }
}
function regs(r) {
  const o = {};
  if (!r) return o;
  for (const k of ['d0', 'd1', 'd2', 'd3', 'a0', 'a1', 'a2', 'a3', 'mdr']) {
    if (r[k] != null) o[k] = r[k] >>> 0;
  }
  return o;
}
function bump(name) {
  const key = currentOp + '|' + name;
  counts[key] = (counts[key] || 0) + 1;
  return counts[key];
}
function keep(name, extra) {
  if (!record || hits.length >= 6000) return;
  const n = counts[currentOp + '|' + name] || 0;
  hits.push({ op: currentOp, name, n, ...extra });
}

function bootOf() {
  const ops = [];
  for (const op of PLAN.sessions.zk1e.ops) {
    if (op.id.startsWith('zk1e-z0')) break;
    ops.push(op);
  }
  return ops;
}
function noteTrial(op, reason) {
  if (!op || op.action !== 'set') return;
  trialWrites.push({
    op: op.id, key: hex(op.setterKey), index: op.index, value: op.value, bytes: 1, reason,
  });
}

function sample(ctx, id) {
  const g = (k, n) => { try { return readGetter(ctx, k, n); } catch (e) { return 'err:' + (e && e.message || e); } };
  let gui = null;
  try { gui = { id: ctx.s.lab.state(), name: ctx.s.lab.state_name(ctx.s.lab.state()), screen: ctx.s.screen() }; }
  catch (e) { gui = { error: String(e && e.message || e) }; }
  let pressed = null;
  try { pressed = ctx.s.pressed ? [...ctx.s.pressed] : null; } catch (e) { pressed = [String(e && e.message || e)]; }
  const cam = ctx.s.camapp;
  const row = {
    id, gui, pressed,
    owner: u8at(ctx, OWNER),
    w: u8at(ctx, WBYTE),
    mode: u8at(ctx, MODE),
    w0: u32at(ctx, 0x6246593c),
    w1: u32at(ctx, 0x62465954),
    sink: u32at(ctx, SINK),
    live: g(0x88b2, 0),
    staging: Array.from(ctx.l.sim.read(STAGING, 10)),
    consumer: Array.from(ctx.l.sim.read(CONSUMER, 10)),
    camapp: cam ? { af_stage: cam.af_stage ?? null, shooting: cam.shooting ?? null, s1_af: cam.s1_af ?? null } : null,
  };
  samples.push(row);
  stdout('T28r2 sample ' + id + ' screen ' + (gui && gui.screen) + ' gui ' + (gui && gui.name)
    + ' live ' + row.live + ' owner ' + row.owner + ' w ' + row.w + ' mode ' + row.mode
    + ' w0 ' + hex(row.w0) + ' w1 ' + hex(row.w1)
    + ' pressed ' + JSON.stringify(pressed) + '\n');
  return row;
}

function shot(ctx, id) {
  let rec = null;
  try { rec = ctx.shot(id); } catch (e) { rec = { error: String(e && e.message || e) }; }
  if (rec && rec.file && existsSync(rec.file)) {
    const dest = join(SCREENS, 't28r2-' + capId + '-' + id + '.png');
    copyFileSync(rec.file, dest);
    rec.copied = dest;
  }
  shots.push({ id, file: rec && rec.file, copied: rec && rec.copied, error: rec && rec.error });
  stdout('T28r2 shot ' + id + ' ' + (rec && rec.error ? rec.error : 'ok') + '\n');
}

function install(ctx) {
  const watch = (addr, name, extra) => {
    ctx.l.observe(ctx.native(addr), (_lab, r) => {
      const n = bump(name);
      if (!record) return;
      let more = {};
      try { more = extra ? extra(r) : {}; } catch (e) { more = { readError: String(e && e.message || e) }; }
      if (n <= 12 || name === 'module_status' || name === 'fullcode' || name === 'fullcode_early' || name === 'fullcode_past' || name === 'handler9713' || name === 'actuator' || name === 'right_direct' || name === 'send' || name === 'wrap_entry' || name === 'wrap_a1' || name === 'wrap_slot' || name === 'wrap_calls' || name === 'state_log' || name === 'module_count' || name === 'module_zero') {
        keep(name, { ...regs(r), ...more });
      }
    }, 'obs-t28r2-' + name);
  };
  watch(TRANSLATE, 'translate');
  watch(FORWARD, 'forward');
  watch(TABLE, 'table');
  watch(FULL, 'fullcode', (r) => ({ w: u8at(ctx, WBYTE) }));
  watch(FULL_EARLY, 'fullcode_early', () => ({ w: u8at(ctx, WBYTE) }));
  watch(FULL_PAST, 'fullcode_past', () => ({ w: u8at(ctx, WBYTE) }));
  watch(FULL_HAND, 'fullcode_hand');
  watch(RING, 'ring_copy');
  watch(MODULE, 'module_entry', () => ({ mode: u8at(ctx, MODE) }));
  watch(MODULE_ZERO, 'module_zero');
  watch(MODULE_COUNT, 'module_count');
  watch(MODULE_STATUS, 'module_status');
  watch(WRAP, 'wrap_entry', (r) => ({
    starA1: r.a1 ? u32at(ctx, r.a1 >>> 0) : null,
    slot44: r.a0 ? u32at(ctx, (r.a0 + 0x44) >>> 0) : null,
  }));
  watch(WRAP_A1, 'wrap_a1');
  watch(WRAP_SLOT, 'wrap_slot');
  watch(WRAP_CALLS, 'wrap_calls');
  watch(POSTER, 'poster');
  POSTER_CALLS.forEach((addr, i) => watch(addr, 'poster_call' + i));
  watch(SEND, 'send', (r) => {
    const index = r.a1 ? u32at(ctx, r.a1 >>> 0) : null;
    return { index, arrowish: index != null && ARROW_INDEX.has(index) };
  });
  watch(HANDLER, 'handler9713');
  watch(ACTUATOR, 'actuator');
  watch(ACT_CALLER, 'act_caller');
  watch(STATE_LOG, 'state_log');
  watch(RIGHT, 'right_direct');
  watch(LOOKUP, 'lookup');
  watch(LOOKUP_RET, 'lookup_ret');
  ctx.l.observe(ctx.native(0x610b9e01), (_lab, r) => {
    const n = bump('ctor');
    if (n <= 6) stdout('T33 ctor n=' + n + ' a0=' + hex(r && r.a0) + ' op=' + currentOp + '\n');
  }, 'obs-t33-ctor');
  // At 0x610ba1b2 the publisher stores D0 to (A0). A0 is already dest+0xc and A1 is already source+0x20.
  ctx.l.observe(ctx.native(0x610ba1b2), (_lab, r) => {
    const a0 = r.a0 >>> 0, a1 = r.a1 >>> 0, d0 = r.d0 >>> 0;
    const dest = (a0 - 0xc) >>> 0, src = (a1 - 0x20) >>> 0;
    if (sourcePubs.length < 500) sourcePubs.push({ op: currentOp, dest, src, d0 });
    if (dest === 0x62465930 && src !== sourceBase && src >= 0x60000000 && src < 0x70000000) {
      sourceBase = src;
      stdout('T33 source-base ' + hex(src) + ' value ' + hex(d0) + ' op ' + currentOp + '\n');
      try { armMode(ctx); } catch (e) { stdout('T33 rearm ' + (e && e.message || e) + '\n'); }
    }
  }, 'obs-t33-publish');
  armMode(ctx);
  stdout('T28r2 observers installed\n');
  stdout('T33 mode watch armed\n');
}

function armWatch(ctx, id) {
  const bag = [];
  try {
    ctx.l.sim.m.setWatchpoints([
      { id: 'owner', lo: OWNER, hi: OWNER + 1, kind: 3, stop: false },
      { id: 'owner-cached', lo: OWNER_C, hi: OWNER_C + 1, kind: 3, stop: false },
      { id: 'consumer', lo: CONSUMER, hi: CONSUMER + 10, kind: 2, stop: false },
      { id: 'mirror', lo: MIRROR, hi: MIRROR + 71, kind: 2, stop: false },
      ...modeRanges(),
      ...sourceRanges(),
    ], {
      onLog(rec) {
        if (rec.id === 's20' || rec.id === 's38') { onSourceWrite(rec); return; }
        if (MODE_IDS.has(rec.id)) { onModeWrite(rec); return; }
        if (bag.length < 80) bag.push({
          id: rec.id, pc: rec.pc >>> 0, addr: rec.addr >>> 0, value: rec.value >>> 0, size: rec.size, dir: rec.dir,
        });
      },
    });
  } catch (e) { bag.push({ error: String(e && e.message || e) }); }
  return bag;
}
function clearWatch(ctx) {
  if (modeWatchOn) armMode(ctx);
  else { try { ctx.l.sim.m.setWatchpoints([]); } catch { /* clear */ } }
}

async function press(ctx, id, key) {
  const before = sample(ctx, id + '-before');
  const bag = armWatch(ctx, id);
  currentOp = id + '-down';
  record = true;
  const down = await ctx.gate.perform({ id: currentOp, action: 'key', key, dir: 'down', idleMs: 80 });
  currentOp = id + '-up';
  const up = await ctx.gate.perform({ id: currentOp, action: 'key', key, dir: 'up', idleMs: 280 });
  record = false;
  clearWatch(ctx);
  const after = sample(ctx, id + '-after');
  watches.push({ id, accesses: bag });
  const row = { id, key, before, after, down: trim(down), up: trim(up) };
  stdout('T28r2 press ' + id + ' live ' + before.live + ' -> ' + after.live + ' screen ' + (after.gui && after.gui.screen) + '\n');
  return row;
}
function trim(wrapped) {
  const r = wrapped && wrapped.result;
  if (!r) return null;
  return {
    token: r.token,
    state_before: r.state_before,
    state_after: r.state_after,
    messages: r.messages,
    uiin_decoded: r.uiin_decoded,
    gesetevent: r.gesetevent,
  };
}

async function home(ctx, tag) {
  if (ctx.s.screen() === 'shooting') return;
  await press(ctx, tag + '-ok', 'ok');
  if (ctx.s.screen() !== 'shooting') await press(ctx, tag + '-menu', 'menu');
}

function poseInventory() {
  trialWrites.push({
    op: 'pose-injection',
    site: '0x6006f28e ASYNC_READ and 0x6006f3a5 SYNC_READ',
    bytes: '14 at ASYNC_READ (the landscape sample when D1 low byte is 0x20, otherwise 14 zero bytes); up to 16 at SYNC_READ',
    destination: 'the firmware buffer in A0 at that call. This script does not hook those sites: hook() replaces the stand-in.',
    reason: 'Inherited zone pose path. real_v24 constructionOf sets pose for every non-display role, and attachPose writes these buffers. EMULATOR-ONLY. Role: behaviour.',
  });
}

async function openOne(job) {
  const outDir = join(OUT, capId + '-' + job.id);
  if (existsSync(outDir)) throw new Error('refusing to overwrite ' + outDir);
  mkdirSync(outDir, { recursive: true });
  const spec = job.spec;
  const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
  const env = { presence: () => ({ ok: true, problems: [] }), outDir, refs: { idlePeriodMs: 316, boundMs: 600 } };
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
  const t0 = Date.now();
  let result = null;
  let failed = null;
  try {
    appendFileSync(join(CMD, 'starts.log'), capId + ' ' + which + '\n');
    result = await runZone({
      checkout: 'om-emu',
      outDir,
      outPath: join(outDir, 'session.jsonl'),
      tag: 't28r2-' + capId + '-' + job.id,
      candidate: spec.image === 'candidate',
      help: !!spec.help,
      rowLabel: !!spec.rowLabel,
      fatalShots: false,
      overlayCsv: spec.overlay || undefined,
      explanation: spec.explanation,
      change: spec.change,
      saveWitness: false,
      async drive(ctx) {
        install(ctx);
        try {
          ctx.s.switch_input('still_movie', 2);
          ctx.s.switch_input('mode_dial', 2);
          ctx.s.camapp.pump();
          ctx.idle(700);
          stdout('T28r2 switches ' + JSON.stringify(ctx.s.positions()) + '\n');
        } catch (e) { stdout('T28r2 switch-error ' + (e && e.message || e) + '\n'); }
        await driveSession(ctx, spec, async ({ gate }) => {
          ctx.gate = gate;
          poseInventory();
          for (const op of spec.ops) {
            currentOp = op.id;
            record = false;
            if (op.action === 'set') noteTrial(op, 'zoneK1eSession boot: Orientation Linked cell, accepted K1e construction. One byte.');
            if (op.action === 'pose') {
              trialWrites.push({
                op: op.id, bytes: 14, destination: 'A0 at ASYNC_READ 0x6006f28e',
                value: 'landscape sample (0, -16384, 0) when the read is register 0x20',
                reason: 'Inherited pose deliver in the zone boot. The stand-in writes the 14-byte sample. EMULATOR-ONLY. Role: behaviour.',
              });
            }
            await gate.perform(op, op.value);
          }
          await job.body(ctx, outDir);
        }, env);
      },
    });
  } catch (e) {
    failed = String(e && e.stack || e);
    stderr(failed + '\n');
  }
  const summary = { id: job.id, ok: !!(result && result.ok) && !failed, failed: failed || (result && result.failed) || null, ms: Date.now() - t0, hits: hits.length, samples: samples.length };
  writeFileSync(join(outDir, 'hits.json'), JSON.stringify(hits, null, 2) + '\n');
  writeFileSync(join(outDir, 'counts.json'), JSON.stringify(counts, null, 2) + '\n');
  writeFileSync(join(outDir, 'samples.json'), JSON.stringify(samples, null, 2) + '\n');
  writeFileSync(join(outDir, 'shots.json'), JSON.stringify(shots, null, 2) + '\n');
  writeFileSync(join(outDir, 'trial-writes.json'), JSON.stringify(trialWrites, null, 2) + '\n');
  writeFileSync(join(outDir, 'watches.json'), JSON.stringify(watches, null, 2) + '\n');
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  writeFileSync(join(outDir, 'mode-changes.json'), JSON.stringify({ truncated: modeTrunc, n: modeChanges.length, changes: modeChanges }, null, 2) + '\n');
  writeFileSync(join(outDir, 'mode-writes.json'), JSON.stringify({ truncated: modeTrunc, n: modeWrites.length, writes: modeWrites }, null, 2) + '\n');
  writeFileSync(join(outDir, 'source-pubs.json'), JSON.stringify({ base: sourceBase, pubs: sourcePubs }, null, 2) + '\n');
  writeFileSync(join(outDir, 'source-changes.json'), JSON.stringify({ truncated: modeTrunc, n: sourceChanges.length, changes: sourceChanges }, null, 2) + '\n');
  stdout('T33 source-base ' + hex(sourceBase) + ' source-changes ' + sourceChanges.length + '\n');
  const spcs = new Set();
  for (const c of sourceChanges) spcs.add(c.pc);
  stdout('T33 source-pcs ' + [...spcs].map(hex).join(' ') + '\n');
  for (const c of sourceChanges) {
    stdout('T33 src ' + c.op + ' ' + c.id + ' ' + hex(c.addr) + ' ' + (c.from == null ? 'null' : hex(c.from)) + ' -> ' + hex(c.to) + ' pc ' + hex(c.pc) + '\n');
  }
  const interest = new Set([1, 0x9f, 0xaf, 0x11, 0x13, 0xb0, 0x9c, 0x9b, 0]);
  stdout('T33 mode-changes ' + modeChanges.length + ' writes ' + modeWrites.length + ' truncated ' + modeTrunc + '\n');
  const pcs = new Set();
  for (const c of modeChanges) pcs.add(c.pc);
  stdout('T33 mode-pcs ' + [...pcs].map(hex).join(' ') + '\n');
  for (const c of modeChanges) {
    if (interest.has(c.to) || (c.from != null && interest.has(c.from))) {
      stdout('T33 ch ' + c.op + ' ' + c.id + ' ' + hex(c.addr) + ' ' + (c.from == null ? 'null' : hex(c.from)) + ' -> ' + hex(c.to) + ' pc ' + hex(c.pc) + ' sz ' + c.size + '\n');
    }
  }
  stdout('T28r2 summary ' + JSON.stringify(summary) + '\n');
  return summary;
}

async function stockBody(ctx, outDir) {
  sample(ctx, 'boot');
  shot(ctx, 'boot');
  await home(ctx, 'pre-free');
  const free = await press(ctx, 'free-right', 'right');
  shot(ctx, 'free-right');
  await home(ctx, 'pre-afon');
  sample(ctx, 'afon-before');
  const bag = armWatch(ctx, 'afon');
  currentOp = 'afon-down';
  record = true;
  const afDown = await ctx.gate.perform({ id: 'afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  record = false;
  clearWatch(ctx);
  watches.push({ id: 'afon-down', accesses: bag });
  const heldSample = sample(ctx, 'afon-held');
  shot(ctx, 'afon-held');
  const held = [];
  for (const key of ['up', 'down', 'left', 'right']) {
    const row = await press(ctx, 'held-' + key, key);
    shot(ctx, 'held-' + key);
    held.push({ id: row.id, before: row.before, after: row.after, down: row.down, up: row.up });
  }
  const upBag = armWatch(ctx, 'afon-up');
  currentOp = 'afon-up';
  record = true;
  const afUp = await ctx.gate.perform({ id: 'afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  record = false;
  clearWatch(ctx);
  watches.push({ id: 'afon-up', accesses: upBag });
  const released = sample(ctx, 'afon-up');
  writeFileSync(join(outDir, 'trace.json'), JSON.stringify({
    free, heldSample, held, released, afDown: trim(afDown), afUp: trim(afUp),
  }, null, 2) + '\n');
}

async function candBody(ctx, outDir) {
  const mirror = new Array(71).fill(0xff);
  const put = (bank, pos) => { const o = 0x0a + 2 * bank; mirror[o] = pos & 0xff; mirror[o + 1] = (pos >> 8) & 0xff; };
  mirror[0] = 1; mirror[2] = 1; mirror[4] = 1;
  put(0, 400); put(2, 400); put(4, 400);
  mirror[0x08] = 0; mirror[0x20] = 0;
  mirror[0x22] = 400 & 0xff; mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({ op: 'mirror-seed', address: '0xa031eeb0 (+alias)', bytes: 71, value: 'Single, position 400 at banks 0, 2, 4 and 0x22', reason: 'QM prototype: AF-ON point to move.' });
  const pos = (row) => row.consumer[0] | (row.consumer[1] << 8);
  const mpos = () => { const m = ctx.l.sim.read(MIRROR, 71); return m[0x0a] | (m[0x0b] << 8); };
  const steps = [];
  const note = (id, row) => { const e = { id, consumer: pos(row), mirror0: mpos(), live: row.live, owner: row.owner, screen: row.gui && row.gui.screen }; steps.push(e); stdout('QM ' + JSON.stringify(e) + '\n'); return e; };
  await home(ctx, 'pre-afon');
  note('boot', sample(ctx, 'boot'));
  await ctx.gate.perform({ id: 'afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  note('afon-down', sample(ctx, 'afon-held'));
  shot(ctx, 'afon-held');
  for (const key of ['right', 'right', 'down', 'up', 'left', 'left', 'left', 'left', 'left', 'left', 'left']) {
    const row = await press(ctx, 'held-' + key + '-' + steps.length, key);
    note('held-' + key, row.after);
  }
  shot(ctx, 'after-moves');
  await ctx.gate.perform({ id: 'afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  note('afon-up', sample(ctx, 'afon-up'));
  await home(ctx, 'pre-afon2');
  await ctx.gate.perform({ id: 'afon-down2', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  note('afon-down2', sample(ctx, 'afon-held2'));
  shot(ctx, 'afon-held2');
  await ctx.gate.perform({ id: 'afon-up2', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  note('afon-up2', sample(ctx, 'afon-up2'));
  await home(ctx, 'pre-free');
  const free = await press(ctx, 'free-right', 'right');
  note('free-right', free.after);
  shot(ctx, 'free-right');
  writeFileSync(join(outDir, 'qm-steps.json'), JSON.stringify(steps, null, 2) + '\n');
}

const boot = bootOf();
const common = { kind: 'zone', ops: boot, persist: false };
const spec = which === 'stock'
  ? {
      ...common, help: false, rowLabel: false, id: 't28r2-stock', hooks: false, image: 'stock', overlay: null,
      explanation: 'T28 r2 stock. Passthrough probes on the full-code call, the module status, and the send wrapper. EMULATOR-ONLY. Role: behaviour.',
      change: 'none',
    }
  : {
      ...common, help: false, rowLabel: false, id: 't28r2-cand', hooks: true, image: 'candidate', overlay: T8_OVERLAY,
      explanation: 'QM prototype r2: afon_hooks_v14 replaced by the resolver with afon_hooks_qm.mjs (quick move and position link). EMULATOR-ONLY. Role: behaviour.',
      change: 'EMULATOR-ONLY combined AF-ON hook: the QM prototype (afon_hooks_qm.mjs), substituted for afon_hooks_v14 by the module resolver. Role: behaviour.',
    };
async function linkBody(ctx, outDir) {
  const mirror = new Array(71).fill(0xff);
  const put = (bank, pos) => { const o = 0x0a + 2 * bank; mirror[o] = pos & 0xff; mirror[o + 1] = (pos >> 8) & 0xff; };
  mirror[0] = 1; mirror[2] = 1; mirror[4] = 1;
  put(0, 400); put(2, 400); put(4, 400);
  mirror[0x08] = 0; mirror[0x20] = 0;
  mirror[0x22] = 400 & 0xff; mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({ op: 'mirror-seed', address: '0xa031eeb0 (+alias)', bytes: 71, value: 'Single, own point 400', reason: 'QM link prototype.' });
  const pos = (row) => row.consumer[0] | (row.consumer[1] << 8);
  const mpos = () => { const m = ctx.l.sim.read(MIRROR, 71); return m[0x0a] | (m[0x0b] << 8); };
  const steps = [];
  const note = (id, row) => { const e = { id, consumer: pos(row), cons: row.consumer.slice(0, 10), mirror0: mpos(), live: row.live, owner: row.owner, screen: row.gui && row.gui.screen }; steps.push(e); stdout('QM ' + JSON.stringify(e) + '\n'); return e; };
  const afon = async (tag) => {
    await home(ctx, 'pre-' + tag);
    await ctx.gate.perform({ id: tag + '-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
    note(tag + '-down', sample(ctx, tag + '-held'));
    shot(ctx, tag + '-held');
  };
  const afonUp = async (tag) => {
    await ctx.gate.perform({ id: tag + '-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
    note(tag + '-up', sample(ctx, tag + '-up'));
  };
  await home(ctx, 'pre');
  note('boot', sample(ctx, 'boot'));
  await afon('a1');                       // linked, standard Small at 526: AF-ON should use 526 with its own zone
  for (const key of ['right']) note('a1-held-' + key, (await press(ctx, 'a1-held-' + key, key)).after);
  await afonUp('a1');
  await home(ctx, 'pre-std');
  note('free-right', (await press(ctx, 'free-right', 'right')).after);   // opens the direct screen, moves standard
  for (let i = 0; i < 4; i++) { await ctx.gate.perform({ id: 'dial-' + i, action: 'dial', idleMs: 400 }); note('dial-' + i, sample(ctx, 'dial-' + i)); }
  shot(ctx, 'std-all');
  await home(ctx, 'post-dial');
  note('std-all', sample(ctx, 'std-all'));
  await afon('a2');                       // standard All: AF-ON uses its own point 400
  for (const key of ['left']) note('a2-held-' + key, (await press(ctx, 'a2-held-' + key, key)).after);
  await afonUp('a2');
  writeFileSync(join(outDir, 'qm-steps.json'), JSON.stringify(steps, null, 2) + '\n');
}
async function edgeBody(ctx, outDir) {
  const mirror = new Array(71).fill(0xff);
  const put = (bank, pos) => { const o = 0x0a + 2 * bank; mirror[o] = pos & 0xff; mirror[o + 1] = (pos >> 8) & 0xff; };
  mirror[0] = 1; mirror[2] = 1; mirror[4] = 1; put(0, 400); put(2, 400); put(4, 400);
  mirror[0x08] = 0; mirror[0x20] = 0; mirror[0x22] = 400 & 0xff; mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({ op: 'mirror-seed', address: '0xa031eeb0 (+alias)', bytes: 71, value: 'Single, own point 400', reason: 'QM edge-case test.' });
  const pos = (row) => row.consumer[0] | (row.consumer[1] << 8);
  const mpos = () => { const m = ctx.l.sim.read(MIRROR, 71); return m[0x0a] | (m[0x0b] << 8); };
  const steps = [];
  const note = (id) => { const row = sample(ctx, id); const e = { id, consumer: pos(row), mirror0: mpos(), live: row.live, owner: row.owner, screen: row.gui && row.gui.screen, gui: row.gui && row.gui.name, w0: row.w0, w1: row.w1 }; steps.push(e); stdout('QM ' + JSON.stringify(e) + '\n'); return e; };
  const k = async (key, dir, idleMs = 120) => {
    currentOp = key + '-' + dir + '-' + steps.length;
    record = true;
    await ctx.gate.perform({ id: currentOp, action: 'key', key, dir, idleMs });
    record = false;
  };
  await home(ctx, 'pre'); note('boot');
  // (a) AF-ON down, Right down, AF-ON up, Right up (the release is no longer claimed)
  await k('afon', 'down', 200); note('a-afon-down');
  await k('right', 'down'); note('a-right-down');
  await k('afon', 'up', 300); note('a-afon-up');
  await k('right', 'up', 300); note('a-right-up');
  shot(ctx, 'a-end');
  await home(ctx, 'mid'); note('a-home');
  // (b) Right down free, AF-ON down, Right up (claimed without its press), AF-ON up
  await k('right', 'down'); note('b-right-down');
  await k('afon', 'down', 200); note('b-afon-down');
  await k('right', 'up', 300); note('b-right-up');
  await k('afon', 'up', 300); note('b-afon-up');
  shot(ctx, 'b-end');
  await home(ctx, 'end'); note('b-home');
  // after both: a normal held move and a free move still behave
  await k('afon', 'down', 200); await k('right', 'down'); await k('right', 'up', 300); note('c-held-right'); await k('afon', 'up', 300); note('c-afon-up');
  await home(ctx, 'pre-free'); await press(ctx, 'c-free-right', 'right'); note('c-free-right');
  writeFileSync(join(outDir, 'qm-steps.json'), JSON.stringify(steps, null, 2) + '\n');
}
async function ineditBody(ctx, outDir) {
  const mirror = new Array(71).fill(0xff);
  const put = (bank, pos) => { const o = 0x0a + 2 * bank; mirror[o] = pos & 0xff; mirror[o + 1] = (pos >> 8) & 0xff; };
  mirror[0] = 1; mirror[2] = 1; mirror[4] = 1; put(0, 400); put(2, 400); put(4, 400);
  mirror[0x08] = 0; mirror[0x20] = 0; mirror[0x22] = 400 & 0xff; mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({ op: 'mirror-seed', address: '0xa031eeb0 (+alias)', bytes: 71, value: 'Single, own point 400', reason: 'T33 in-editor word sequence.' });
  const pos = (row) => row.consumer[0] | (row.consumer[1] << 8);
  const mpos = () => { const m = ctx.l.sim.read(MIRROR, 71); return m[0x0a] | (m[0x0b] << 8); };
  const steps = [];
  const note = (id) => { const row = sample(ctx, id); const e = { id, consumer: pos(row), mirror0: mpos(), live: row.live, owner: row.owner, screen: row.gui && row.gui.screen, gui: row.gui && row.gui.name, w0: row.w0, w1: row.w1 }; steps.push(e); stdout('QM ' + JSON.stringify(e) + '\n'); return e; };
  const k = async (key, dir, idleMs = 120) => {
    currentOp = key + '-' + dir + '-' + steps.length;
    record = true;
    await ctx.gate.perform({ id: currentOp, action: 'key', key, dir, idleMs });
    record = false;
  };
  await home(ctx, 'pre'); note('boot');
  await k('right', 'down'); note('open-down');
  await k('right', 'up', 200); note('open-up');
  await k('right', 'down'); note('in-down');
  await k('right', 'up', 200); note('in-up');
  await k('afon', 'down', 200); note('close');
  await k('afon', 'up', 300); note('afon-up');
  await k('afon', 'down', 200); note('held-afon');
  await k('right', 'down'); note('held-down');
  await k('right', 'up', 200); note('held-up');
  await k('afon', 'up', 300); note('held-release');
  await home(ctx, 'post'); note('home');
  await k('right', 'down'); note('free-down');
  await k('right', 'up', 200); note('free-up');
  writeFileSync(join(outDir, 'qm-steps.json'), JSON.stringify(steps, null, 2) + '\n');
}
const LINK = process.env.QM_LINK === '1';
const summary = await openOne({ id: which, spec, body: process.env.QM_INEDIT === '1' ? ineditBody : (process.env.QM_EDGE === '1' ? edgeBody : (which === 'stock' ? stockBody : (LINK ? linkBody : candBody))) });
if (!summary.ok) process.exitCode = 1;
