// T28 arrow-event path. Passthrough observers only. Does not modify OM-Emu, the harness, or ref.
// Revisions stay as new files. This is the first revision.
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
const KINDS = new Set(['stock', 'k1e', 'cand']);
const OUT = resolve('work/out');
const CMD = join(OUT, 'cmd');
const SCREENS = join(OUT, 'screens');
mkdirSync(CMD, { recursive: true });
mkdirSync(SCREENS, { recursive: true });
function stdout(s) { writeSync(1, s); }
function stderr(s) { writeSync(2, s); }
if (!capId || (!dry && !KINDS.has(which))) {
  stderr('usage: node26 work/scripts/t28.mjs --dry NN\n       node26 work/scripts/t28.mjs stock|k1e|cand NN\n');
  process.exit(2);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;

const OWNER = 0xa031ed04;
const OWNER_C = 0x6031ed04;
const CONSUMER = 0xa33ca384;
const CONSUMER_C = 0x633ca384;
const STAGING = 0xa33f2ce0;
const SINK = 0xa32d9d08;

// Runtime addresses. ctx.native converts them to the disasm form hook() requires.
const TRANSLATE = 0x60178ac3;
const TABLE_GATE = 0x601777a4;
const MODULE_POST = 0x6002551e;
const SEND_EVENT = 0x611998ec;
const BUTTON = 0x610831e6;
const WRITER = 0x609b3c79;
const DIRECT = [
  [0x6119b920, 'up_direct_af'],
  [0x6119bd22, 'down_direct_af'],
  [0x6119be1a, 'left_direct_af'],
  [0x6119bf12, 'right_direct_af'],
  [0x6119c0c0, 'direct_af_event'],
];

const ARROW = {
  up: { code: 5, full: 0x02000005, rel: 0x02010005, index: 8, msg: 0x9004, repeat: 0x9036, upIndex: 10, upMsg: 0x9005 },
  down: { code: 6, full: 0x02000006, rel: 0x02010006, index: 11, msg: 0x9006, repeat: 0x9037, upIndex: 13, upMsg: 0x9007 },
  left: { code: 7, full: 0x02000007, rel: 0x02010007, index: 14, msg: 0x9008, repeat: 0x9034, upIndex: 16, upMsg: 0x9009 },
  right: { code: 8, full: 0x02000008, rel: 0x02010008, index: 17, msg: 0x900a, repeat: 0x9035, upIndex: 19, upMsg: 0x900b },
};

const { PLAN, T8_OVERLAY } = await import(href('plan_v15.mjs'));
const { runZone } = await import(href('session_v5.mjs'));
const { driveSession } = await import(href('real_v24.mjs'));
const { writeMirrorBytes, readGetter } = await import(href('afon_hooks_v14.mjs'));
const codec = await import(href('codec_v3.mjs'));

stdout('T28 import ok spare ' + codec.SPARE_BITS + ' used ' + codec.USED_BITS + ' record ' + codec.RECORD_BYTES + ' version ' + codec.VERSION + '\n');
if (dry) {
  const model = await import(pathToFileURL(resolve('om-emu/emu/src/fw/model.mjs')).href);
  const rows = [
    ['uiin_post', 0x5014c956],
    ['uiin_forward', 0x5014c3eb],
    ['uiin_task', 0x5014b736],
    ['send_event', 0x5115b286],
    ['geset', 0x510ba2c2],
    ['dispatch', 0x510c2a2e],
    ['button', 0x5104be42],
    ['evmap', 0x614b5a14],
    ['sink', 0xa32daba4],
  ];
  for (const [name, addr] of rows) {
    const ported = model.A(addr) >>> 0;
    stdout('T28 port ' + name + ' E143 ' + hex(addr) + ' A ' + hex(ported) + '\n');
  }
  stdout('T28 runZone-called false\n');
  process.exit(0);
}

stdout('T28 counted-start ' + capId + ' ' + which + '\n');

const hits = [];
const counts = {};
const hist = {};
let currentOp = 'boot';
let record = false;
const samples = [];
const shots = [];
const trialWrites = [];
const presses = [];

function hex(n) {
  return n == null ? null : '0x' + (n >>> 0).toString(16);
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

function interestingValue(name, value) {
  const v = value >>> 0;
  if (name === 'translate') return v === 5 || v === 6 || v === 7 || v === 8 || v === 11;
  if (name === 'table_gate') return (v & 0xffff) === 5 || (v & 0xffff) === 6 || (v & 0xffff) === 7 || (v & 0xffff) === 8 || (v & 0xffff) === 0xb || v === 0x02000005 || v === 0x02000006 || v === 0x02000007 || v === 0x02000008 || v === 0x0200000b || v === 0x02010005 || v === 0x02010006 || v === 0x02010007 || v === 0x02010008 || v === 0x0201000b;
  if (name === 'module_post') return v === 8 || v === 9 || v === 10 || v === 11 || v === 0x2e;
  if (name === 'send_event') return v >= 8 && v <= 19;
  if (name.endsWith('_direct_af') || name === 'direct_af_event') {
    const m = v & 0xffff;
    return (m >= 0x9004 && m <= 0x900b) || (m >= 0x9034 && m <= 0x9037);
  }
  return false;
}

function noteStage(name, value, r) {
  if (!record) return;
  const key = currentOp + '|' + name;
  const n = (counts[key] || 0) + 1;
  counts[key] = n;
  const v = value >>> 0;
  if (v < 0x10000000 && Object.keys(hist).length < 8000) {
    const hk = key + '|' + v.toString(16);
    hist[hk] = (hist[hk] || 0) + 1;
  }
  const keep = interestingValue(name, v) || n <= 4;
  if (keep && hits.length < 5000) {
    hits.push({
      op: currentOp, name, n, value: v,
      d0: r && r.d0 != null ? (r.d0 >>> 0) : null,
      d1: r && r.d1 != null ? (r.d1 >>> 0) : null,
      a0: r && r.a0 != null ? (r.a0 >>> 0) : null,
      a1: r && r.a1 != null ? (r.a1 >>> 0) : null,
      mdr: r && r.mdr != null ? (r.mdr >>> 0) : null,
    });
  }
}

function cell(ctx, key, index) {
  try { return readGetter(ctx, key, index); } catch { return null; }
}

function bytesAt(ctx, addr, n) {
  try { return Array.from(ctx.l.sim.read(addr, n)); } catch (e) { return ['err:' + (e && e.message || e)]; }
}

function sample(ctx, id) {
  const g = (k, n) => {
    try { return readGetter(ctx, k, n); } catch (e) { return 'err:' + (e && e.message || e); }
  };
  let gui = null;
  try {
    const gid = ctx.s.lab.state();
    const name = ctx.s.lab.state_name(gid);
    gui = { id: gid, name, screen: ctx.s.screen() };
  } catch (e) {
    gui = { error: String(e && e.message || e) };
  }
  let pressed = null;
  try { pressed = ctx.s.pressed ? [...ctx.s.pressed] : null; } catch (e) { pressed = ['err:' + (e && e.message || e)]; }
  const cam = ctx.s.camapp;
  const row = {
    id,
    gui,
    pressed,
    owner: ctx.readByte(OWNER),
    ownerCached: ctx.readByte(OWNER_C),
    live: g(0x88b2, 0),
    kind: g(0x84d1, 0),
    zone0: g(0x99a1, 0),
    pos0: g(0x5962, 0),
    sink: ctx.l.sim.u32(SINK) >>> 0,
    staging: bytesAt(ctx, STAGING, 10),
    consumer: bytesAt(ctx, CONSUMER, 10),
    camapp: cam ? { af_stage: cam.af_stage ?? null, shooting: cam.shooting ?? null, s1_af: cam.s1_af ?? null } : null,
  };
  samples.push(row);
  stdout('T28 sample ' + id + ' screen ' + (gui && gui.screen) + ' gui ' + (gui && gui.name) + ' live ' + row.live + ' owner ' + row.owner + ' sink ' + hex(row.sink) + ' pressed ' + JSON.stringify(pressed) + '\n');
  return row;
}

function shot(ctx, id) {
  let rec = null;
  try { rec = ctx.shot(id); } catch (e) { rec = { error: String(e && e.message || e), file: null }; }
  if (rec && rec.file && existsSync(rec.file)) {
    const dest = join(SCREENS, 't28-' + capId + '-' + id + '.png');
    copyFileSync(rec.file, dest);
    rec.copied = dest;
  }
  shots.push({ id, file: rec && rec.file, copied: rec && rec.copied, error: rec && rec.error });
  stdout('T28 shot ' + id + ' ' + (rec && rec.error ? rec.error : 'ok') + '\n');
  return rec;
}

function tally(events) {
  const t = {};
  for (const e of events || []) {
    const k = e[0] + ':' + e[1];
    t[k] = (t[k] || 0) + 1;
  }
  return t;
}

function isArrowEvent(e) {
  const m = String(e[1] || '').toLowerCase();
  return e[0] === 'set' || e[0] === 'take'
    ? /^0x900[4-9a-b]$/.test(m) || /^0x903[4-7]$/.test(m)
    : false;
}

function markLab(ctx) {
  const lab = ctx.s.lab;
  return { events: lab.events.length, uiin: lab.uiin_codes.length, decoded: lab.uiin_decoded.length };
}

function sliceLab(ctx, mark) {
  const lab = ctx.s.lab;
  const events = lab.events.slice(mark.events);
  const uiin = lab.uiin_codes.slice(mark.uiin);
  const decoded = lab.uiin_decoded.slice(mark.decoded);
  return {
    uiin: uiin.slice(0, 60),
    uiinCount: uiin.length,
    decoded: decoded.slice(0, 60),
    decodedCount: decoded.length,
    eventTally: tally(events),
    arrowEvents: events.filter(isArrowEvent).slice(0, 40),
    stateEvents: events.filter((e) => e[0] === 'state').slice(0, 20),
  };
}

function trimKey(wrapped) {
  const r = wrapped && wrapped.result;
  if (!r) return { wrapperKeys: wrapped ? Object.keys(wrapped) : null, result: null };
  const events = Array.isArray(r.events) ? r.events : [];
  return {
    token: r.token,
    state_before: r.state_before,
    state_after: r.state_after,
    state: r.state,
    indices: r.indices,
    messages: r.messages,
    uiin: r.uiin,
    uiin_decoded: r.uiin_decoded,
    gesetevent: r.gesetevent,
    gesetevent_callers: r.gesetevent_callers,
    arrowEvents: events.filter(isArrowEvent).slice(0, 30),
    stateEvents: events.filter((e) => e[0] === 'state').slice(0, 12),
  };
}

function hasCode(list, code) {
  const want = (code >>> 0).toString(16);
  for (const row of list || []) {
    const v = Array.isArray(row) ? row[1] : (row && row.code);
    if (v == null) continue;
    const s = typeof v === 'number' ? (v >>> 0).toString(16) : String(v).toLowerCase().replace(/^0x/, '');
    if (s === want) return true;
  }
  return false;
}

function tallyHas(tallyMap, kind, msg) {
  const key = kind + ':0x' + (msg >>> 0).toString(16);
  return tallyMap[key] || 0;
}

function stageOf(opId, dir, window, keyTrim) {
  const spec = ARROW[dir];
  if (!spec) return { dir };
  const t = window.eventTally || {};
  return {
    dir,
    opId,
    translatedFull: hasCode(window.decoded, spec.full) || hasCode(keyTrim && keyTrim.uiin_decoded, spec.full),
    forwarded: hasCode(window.uiin, spec.full) || hasCode(keyTrim && keyTrim.uiin, spec.full),
    sendIndex: histCount(opId, spec.index),
    setMsg: tallyHas(t, 'set', spec.msg),
    takeMsg: tallyHas(t, 'take', spec.msg),
    setRepeat: tallyHas(t, 'set', spec.repeat),
    takeRepeat: tallyHas(t, 'take', spec.repeat),
    setUp: tallyHas(t, 'set', spec.upMsg),
    takeUp: tallyHas(t, 'take', spec.upMsg),
  };
}

function histCount(opId, value) {
  const tail = '|' + (value >>> 0).toString(16);
  return (hist[opId + '-down|send_event' + tail] || 0) + (hist[opId + '-up|send_event' + tail] || 0);
}

async function press(ctx, gate, id, key) {
  const mark = markLab(ctx);
  const countsBefore = { ...counts };
  currentOp = id + '-down';
  record = true;
  const down = await gate.perform({ id: currentOp, action: 'key', key, dir: 'down', idleMs: 80 });
  currentOp = id + '-up';
  const up = await gate.perform({ id: currentOp, action: 'key', key, dir: 'up', idleMs: 280 });
  record = false;
  const window = sliceLab(ctx, mark);
  const row = {
    id, key,
    down: trimKey(down),
    up: trimKey(up),
    window,
    newCounts: diffCounts(countsBefore, id + '-'),
    stage: stageOf(id, key, window, trimKey(down)),
  };
  presses.push(row);
  const st = row.stage;
  stdout('T28 press ' + id + ' translated ' + st.translatedFull + ' forwarded ' + st.forwarded
    + ' send ' + st.sendIndex + ' set ' + st.setMsg + ' take ' + st.takeMsg + ' screen ' + ctx.s.screen() + '\n');
  return row;
}

function diffCounts(before, prefix) {
  const out = {};
  for (const [k, n] of Object.entries(counts)) {
    if (!k.startsWith(prefix)) continue;
    const d = n - (before[k] || 0);
    if (d) out[k] = d;
  }
  return out;
}

async function home(ctx, gate, tag) {
  if (ctx.s.screen() === 'shooting') return ctx.s.screen();
  await press(ctx, gate, tag + '-ok', 'ok');
  if (ctx.s.screen() !== 'shooting') await press(ctx, gate, tag + '-menu', 'menu');
  return ctx.s.screen();
}

function installObservers(ctx) {
  const installed = [];
  const watch = (addr, name, read) => {
    ctx.l.observe(ctx.native(addr), (_lab, r) => {
      if (!record) return;
      let value = r.d0 >>> 0;
      try { value = read(r) >>> 0; } catch { value = r.d0 >>> 0; }
      noteStage(name, value, r);
    }, 'obs-t28-' + name);
    installed.push(name);
  };
  watch(TRANSLATE, 'translate', (r) => r.d0);
  watch(TABLE_GATE, 'table_gate', (r) => r.d0);
  watch(MODULE_POST, 'module_post', (r) => r.d0);
  watch(SEND_EVENT, 'send_event', (r) => ctx.l.sim.u32(r.a1));
  watch(BUTTON, 'button_lookup', (r) => r.d0);
  watch(WRITER, 'halfpress_writer', (r) => r.d0);
  for (const [addr, name] of DIRECT) watch(addr, name, (r) => r.d0);
  stdout('T28 observers ' + installed.join(',') + '\n');
}

function flush(dir) {
  writeFileSync(join(dir, 'samples.json'), JSON.stringify(samples, null, 2) + '\n');
  writeFileSync(join(dir, 'hits.json'), JSON.stringify(hits, null, 2) + '\n');
  writeFileSync(join(dir, 'counts.json'), JSON.stringify(counts, null, 2) + '\n');
  writeFileSync(join(dir, 'hist.json'), JSON.stringify(hist, null, 2) + '\n');
  writeFileSync(join(dir, 'presses.json'), JSON.stringify(presses, null, 2) + '\n');
  writeFileSync(join(dir, 'shots.json'), JSON.stringify(shots, null, 2) + '\n');
  writeFileSync(join(dir, 'trial-writes.json'), JSON.stringify(trialWrites, null, 2) + '\n');
}

async function openOne(job) {
  const outDir = join(OUT, capId + '-' + job.id);
  if (existsSync(outDir)) throw new Error('refusing to overwrite ' + outDir);
  mkdirSync(outDir, { recursive: true });
  const spec = job.spec;
  const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
  const env = {
    presence: () => ({ ok: true, problems: [] }),
    outDir,
    refs: { idlePeriodMs: 316, boundMs: 600 },
  };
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
      tag: 't28-' + capId + '-' + job.id,
      candidate: spec.image === 'candidate',
      help: !!spec.help,
      rowLabel: !!spec.rowLabel,
      fatalShots: false,
      overlayCsv: spec.overlay || undefined,
      explanation: spec.explanation,
      change: spec.change,
      saveWitness: false,
      async drive(ctx) {
        installObservers(ctx);
        try {
          ctx.s.switch_input('still_movie', 2);
          ctx.s.switch_input('mode_dial', 2);
          ctx.s.camapp.pump();
          ctx.idle(700);
          stdout('T28 switches ' + JSON.stringify(ctx.s.positions()) + '\n');
        } catch (e) {
          stdout('T28 switch-error ' + (e && e.message || e) + '\n');
        }
        await driveSession(ctx, spec, async ({ gate }) => {
          for (const op of spec.ops) {
            currentOp = op.id;
            record = false;
            if (op.action === 'set') noteTrial(op, 'zoneK1eSession boot: Orientation Linked cell, accepted K1e construction. One byte.');
            stdout('T28 op ' + op.id + '\n');
            await gate.perform(op, op.value);
          }
          flush(outDir);
          await job.body(ctx, gate, outDir);
        }, env);
      },
    });
  } catch (e) {
    failed = String(e && e.stack || e);
    stderr(failed + '\n');
  }
  flush(outDir);
  const summary = {
    id: job.id,
    ok: !!(result && result.ok) && !failed,
    failed: failed || (result && result.failed) || null,
    ms: Date.now() - t0,
    samples: samples.length,
    hits: hits.length,
    presses: presses.length,
    shots: shots.length,
    saveWitness: false,
  };
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  stdout('T28 summary ' + JSON.stringify(summary) + '\n');
  return summary;
}

async function heldArrow(ctx, gate, id, key) {
  const back = await home(ctx, gate, id + '-home');
  const watch = [];
  try {
    ctx.l.sim.m.setWatchpoints([
      { id: 'owner', lo: OWNER, hi: OWNER + 1, kind: 3, stop: false },
      { id: 'owner-cached', lo: OWNER_C, hi: OWNER_C + 1, kind: 3, stop: false },
    ], {
      onLog(rec) {
        if (watch.length < 40) watch.push({ pc: rec.pc >>> 0, addr: rec.addr >>> 0, value: rec.value >>> 0, size: rec.size, dir: rec.dir });
      },
    });
  } catch (e) { watch.push({ error: String(e && e.message || e) }); }
  const before = sample(ctx, id + '-before');
  const row = await press(ctx, gate, id, key);
  try { ctx.l.sim.m.setWatchpoints([]); } catch { /* clear */ }
  const after = sample(ctx, id + '-after');
  shot(ctx, id);
  return {
    id, key, returnedTo: back,
    screenBefore: before.gui,
    screenAfter: after.gui,
    ownerBefore: before.owner,
    ownerAfter: after.owner,
    ownerCachedBefore: before.ownerCached,
    liveBefore: before.live,
    liveAfter: after.live,
    pressedBefore: before.pressed,
    sinkBefore: before.sink,
    consumerBefore: before.consumer,
    consumerAfter: after.consumer,
    ownerAccessesDuringPress: watch,
    stage: row.stage,
    newCounts: row.newCounts,
    downState: row.down && { state_before: row.down.state_before, state_after: row.down.state_after, uiin: row.down.uiin, uiin_decoded: row.down.uiin_decoded },
    upState: row.up && { state_before: row.up.state_before, state_after: row.up.state_after, uiin: row.up.uiin, uiin_decoded: row.up.uiin_decoded },
    window: row.window,
  };
}

async function stockBody(ctx, gate, outDir) {
  sample(ctx, 'boot');
  shot(ctx, 'boot');
  await home(ctx, gate, 'pre-free');
  const before = sample(ctx, 'free-right-before');
  const free = await press(ctx, gate, 'free-right', 'right');
  const after = sample(ctx, 'free-right-after');
  shot(ctx, 'free-right');
  writeFileSync(join(outDir, 'free-right.json'), JSON.stringify({
    liveBefore: before.live, liveAfter: after.live,
    screenBefore: before.gui, screenAfter: after.gui,
    sink: before.sink, stage: free.stage, newCounts: free.newCounts,
    down: free.down, up: free.up, window: free.window,
  }, null, 2) + '\n');
  stdout('T28 free-right live ' + before.live + ' -> ' + after.live + ' screen ' + after.gui.screen + '\n');

  await home(ctx, gate, 'pre-afon');
  sample(ctx, 'afon-before');
  currentOp = 'afon-down';
  record = true;
  const mark = markLab(ctx);
  const afDown = await gate.perform({ id: 'afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  record = false;
  const afHeld = sample(ctx, 'afon-held');
  const afDownWindow = sliceLab(ctx, mark);
  shot(ctx, 'afon-held');
  const held = [];
  for (const key of ['up', 'down', 'left', 'right']) {
    const row = await heldArrow(ctx, gate, 'held-' + key, key);
    held.push(row);
    stdout('T28 held ' + key + ' live ' + row.liveBefore + ' -> ' + row.liveAfter + ' owner ' + row.ownerAfter + ' access ' + row.ownerAccessesDuringPress.length + '\n');
    flush(outDir);
  }
  currentOp = 'afon-up';
  record = true;
  const afUp = await gate.perform({ id: 'afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  record = false;
  const released = sample(ctx, 'afon-up');
  writeFileSync(join(outDir, 'held.json'), JSON.stringify({
    afDown: { trim: trimKey(afDown), window: afDownWindow, heldSample: { gui: afHeld.gui, owner: afHeld.owner, pressed: afHeld.pressed, sink: afHeld.sink, camapp: afHeld.camapp } },
    held, released: { gui: released.gui, owner: released.owner, pressed: released.pressed, live: released.live },
    afUp: trimKey(afUp),
  }, null, 2) + '\n');
  flush(outDir);
}

async function k1eBody(ctx, gate, outDir) {
  const bootSample = sample(ctx, 'k1e-boot');
  shot(ctx, 'k1e-boot');
  await home(ctx, gate, 'k1e-pre');
  const before = sample(ctx, 'k1e-before-arrow');
  if (before.gui.screen !== 'shooting') stdout('T28 k1e not on shooting before the arrow: ' + before.gui.screen + '\n');
  const moved = await press(ctx, gate, 'k1e-free-right', 'right');
  const afterArrow = sample(ctx, 'k1e-after-arrow');
  shot(ctx, 'k1e-after-arrow');
  const back = await home(ctx, gate, 'k1e-return');
  const ready = sample(ctx, 'k1e-shooting');
  shot(ctx, 'k1e-shooting');
  stdout('T28 k1e arrow live ' + before.live + ' -> ' + afterArrow.live + ' return ' + back + ' ready ' + ready.gui.screen + '\n');

  const stores = [];
  if (ready.gui.screen === 'shooting') {
    try {
      ctx.l.sim.m.setWatchpoints([
        { id: 'staging', lo: STAGING, hi: STAGING + 10, kind: 2, stop: false },
        { id: 'consumer', lo: CONSUMER, hi: CONSUMER + 10, kind: 2, stop: false },
        { id: 'consumer-cached', lo: CONSUMER_C, hi: CONSUMER_C + 10, kind: 2, stop: false },
      ], {
        onLog(rec) {
          if (stores.length < 80) stores.push({ pc: rec.pc >>> 0, addr: rec.addr >>> 0, value: rec.value >>> 0, size: rec.size, dir: rec.dir });
        },
      });
    } catch (e) { stores.push({ error: String(e && e.message || e) }); }
    const mark = markLab(ctx);
    currentOp = 'k1e-s1-down';
    record = true;
    const down = await gate.perform({ id: 'k1e-s1-down', action: 'key', key: 's1', dir: 'down', idleMs: 250 });
    const held = sample(ctx, 'k1e-s1-held');
    try { ctx.l.sim.m.setWatchpoints([]); } catch { /* clear */ }
    currentOp = 'k1e-s1-up';
    const up = await gate.perform({ id: 'k1e-s1-up', action: 'key', key: 's1', dir: 'up', idleMs: 200 });
    record = false;
    const after = sample(ctx, 'k1e-s1-up');
    shot(ctx, 'k1e-s1-held');
    const trace = {
      startedOnShooting: ready.gui.screen === 'shooting',
      screenReady: ready.gui,
      liveBeforeArrow: before.live,
      liveAfterArrow: afterArrow.live,
      arrowStage: moved.stage,
      bootScreen: bootSample.gui,
      screenAtS1Down: held.gui,
      pressedAtS1: held.pressed,
      writerEntriesWhileDown: counts['k1e-s1-down|halfpress_writer'] || 0,
      stagingBefore: ready.staging,
      stagingHeld: held.staging,
      consumerBefore: ready.consumer,
      consumerHeld: held.consumer,
      consumerAfter: after.consumer,
      storesWhileDown: stores,
      down: trimKey(down),
      up: trimKey(up),
      window: sliceLab(ctx, mark),
    };
    writeFileSync(join(outDir, 's1.json'), JSON.stringify(trace, null, 2) + '\n');
    stdout('T28 k1e s1 writer ' + trace.writerEntriesWhileDown + ' staging ' + held.staging.join(',') + ' consumer ' + held.consumer.join(',') + ' screen ' + held.gui.screen + '\n');
  } else {
    writeFileSync(join(outDir, 's1.json'), JSON.stringify({
      startedOnShooting: false, screenReady: ready.gui, liveBeforeArrow: before.live, liveAfterArrow: afterArrow.live,
      note: 'S1 was not pressed because the screen was not shooting.',
    }, null, 2) + '\n');
    stdout('T28 k1e skipped S1; screen ' + ready.gui.screen + '\n');
  }
  flush(outDir);
}

async function candBody(ctx, gate, outDir) {
  sample(ctx, 'cand-boot');
  shot(ctx, 'cand-boot');
  const mirror = new Array(71).fill(0xff);
  const put = (bank, pos) => {
    const o = 0x0a + 2 * bank;
    mirror[o] = pos & 0xff;
    mirror[o + 1] = (pos >> 8) & 0xff;
  };
  mirror[0] = 1; mirror[2] = 1; mirror[4] = 1;
  put(0, 400); put(2, 400); put(4, 400);
  mirror[0x08] = 0; mirror[0x20] = 0;
  mirror[0x22] = 400 & 0xff; mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({
    op: 'mirror-seed',
    address: '0xa031eeb0 and alias 0x6031eeb0',
    bytes: 71,
    value: 'zone 1 at banks 0, 2, 4; position 400 at those banks and at 0x22; kind 0; size 0; other bytes 0xff',
    reason: 'trial write: AF-ON publication is a non-centre Single point, distinct from the live point. The candidate hook is unchanged.',
  });
  sample(ctx, 'cand-seeded');
  currentOp = 'cand-afon-down';
  record = true;
  const mark = markLab(ctx);
  const afDown = await gate.perform({ id: 'cand-afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  record = false;
  const afHeld = sample(ctx, 'cand-afon-held');
  const afDownWindow = sliceLab(ctx, mark);
  shot(ctx, 'cand-afon-held');
  const held = [];
  for (const key of ['up', 'down', 'left', 'right']) {
    const row = await heldArrow(ctx, gate, 'cand-held-' + key, key);
    held.push(row);
    stdout('T28 cand-held ' + key + ' live ' + row.liveBefore + ' -> ' + row.liveAfter + ' owner ' + row.ownerAfter + ' access ' + row.ownerAccessesDuringPress.length + '\n');
    flush(outDir);
  }
  currentOp = 'cand-afon-up';
  record = true;
  const afUp = await gate.perform({ id: 'cand-afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  record = false;
  sample(ctx, 'cand-afon-up');
  await home(ctx, gate, 'cand-pre-free');
  const freeBefore = sample(ctx, 'cand-free-before');
  const free = await press(ctx, gate, 'cand-free-right', 'right');
  const freeAfter = sample(ctx, 'cand-free-right');
  shot(ctx, 'cand-free-right');
  writeFileSync(join(outDir, 'held.json'), JSON.stringify({
    afDown: { trim: trimKey(afDown), window: afDownWindow, heldSample: { gui: afHeld.gui, owner: afHeld.owner, ownerCached: afHeld.ownerCached, pressed: afHeld.pressed, sink: afHeld.sink, live: afHeld.live, camapp: afHeld.camapp } },
    held,
    afUp: trimKey(afUp),
    free: { liveBefore: freeBefore.live, liveAfter: freeAfter.live, screen: freeAfter.gui, stage: free.stage, newCounts: free.newCounts, window: free.window },
  }, null, 2) + '\n');
  flush(outDir);
}

const boot = bootOf();
const common = { kind: 'zone', ops: boot, persist: false };
let summary;
if (which === 'stock') {
  summary = await openOne({
    id: 'stock',
    spec: {
      ...common, help: false, rowLabel: false,
      id: 't28-stock', hooks: false, image: 'stock', overlay: null,
      explanation: 'T28 stock image. zoneK1eSession setup and boot, no candidate hook, save witness off. EMULATOR-ONLY. Role: behaviour.',
      change: 'none',
    },
    body: stockBody,
  });
} else if (which === 'k1e') {
  summary = await openOne({
    id: 'k1e',
    spec: {
      ...common, help: true, rowLabel: true,
      id: 't28-k1e', hooks: false, image: 'candidate', overlay: T8_OVERLAY,
      explanation: 'Zone K1e, the overlay S1 reference. afon_hooks_v14 is not installed. EMULATOR-ONLY. Role: behaviour.',
      change: 'none',
    },
    body: k1eBody,
  });
} else {
  summary = await openOne({
    id: 'cand',
    spec: {
      ...common, help: false, rowLabel: false,
      id: 't28-cand', hooks: true, image: 'candidate', overlay: T8_OVERLAY,
      explanation: 'T28 candidate. afon_hooks_v14 unchanged, T8 overlay, save witness off. EMULATOR-ONLY. Role: behaviour.',
      change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.',
    },
    body: candBody,
  });
}
if (!summary.ok) process.exitCode = 1;
