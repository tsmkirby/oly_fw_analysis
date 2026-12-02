// T25 correction round. New script; work/scripts/t25.mjs is the run-1 revision and is not edited.
// Passthrough observers only. Does not modify OM-Emu, the harness, or ref.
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
const KINDS = new Set(['stock', 'cand']);
const OUT = resolve('work/out/r2');
const CMD = join(OUT, 'cmd');
const SCREENS = join(OUT, 'screens');
mkdirSync(CMD, { recursive: true });
mkdirSync(SCREENS, { recursive: true });
function stdout(s) { writeSync(1, s); }
function stderr(s) { writeSync(2, s); }
if (!capId || (!dry && !KINDS.has(which))) {
  stderr('usage: node26 work/scripts/t25r2.mjs --dry NN\n       node26 work/scripts/t25r2.mjs stock|cand NN\n');
  process.exit(2);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
const OWNER = 0xa031ed04;
const OWNER_C = 0x6031ed04;
const CONSUMER = 0xa33ca384;
const CONSUMER_C = 0x633ca384;
const SETTER = 0x60063431;

const NAMES = [
  [0x6119b920, 'up_direct_af'],
  [0x6119bd22, 'down_direct_af'],
  [0x6119be1a, 'left_direct_af'],
  [0x6119bf12, 'right_direct_af'],
  [0x6119c0c0, 'direct_af_event'],
  [0x603f3fee, 'ui_selector'],
  [0x603f42e5, 'clamp'],
  [0x603f4223, 'custom_adjust'],
  [0x603f46cb, 'adjust_53a'],
  [0x603f4732, 'adjust_53b'],
  [0x603f4ccb, 'wrap_53a'],
  [0x603f1f9d, 'commit_mapped'],
  [0x60419368, 'mapped_wrap'],
  [0x6041985d, 'working_copy'],
  [0x609b3c79, 'halfpress_writer'],
];

const { PLAN, T8_OVERLAY } = await import(href('plan_v15.mjs'));
const { runZone } = await import(href('session_v5.mjs'));
const { driveSession } = await import(href('real_v24.mjs'));
const { writeMirrorBytes, readGetter } = await import(href('afon_hooks_v14.mjs'));
const codec = await import(href('codec_v3.mjs'));

stdout('T25R2 import ok spare ' + codec.SPARE_BITS + ' used ' + codec.USED_BITS + ' record ' + codec.RECORD_BYTES + ' version ' + codec.VERSION + '\n');
if (dry) {
  stdout('T25R2 runZone-called false\n');
  process.exit(0);
}

appendFileSync(resolve('work/out/cmd/starts.log'), 'r2 ' + capId + ' ' + which + '\n');
appendFileSync(join(CMD, 'starts.log'), capId + ' ' + which + '\n');
stdout('T25R2 counted-start ' + capId + ' ' + which + '\n');

const hits = [];
const counts = {};
let currentOp = 'boot';
let record = false;
const samples = [];
const shots = [];
const trialWrites = [];
const s1Traces = [];

function hex(n) { return n == null ? null : '0x' + (n >>> 0).toString(16); }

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

function noteHit(name, r) {
  if (!record) return;
  const key = currentOp + '|' + name;
  const n = (counts[key] || 0) + 1;
  counts[key] = n;
  if (n <= 6 && hits.length < 4000) {
    hits.push({
      op: currentOp, name, n,
      d0: r && r.d0 != null ? (r.d0 >>> 0) : null,
      d1: r && r.d1 != null ? (r.d1 >>> 0) : null,
      mdr: r && r.mdr != null ? (r.mdr >>> 0) : null,
    });
  }
}

function cell(ctx, key, index) {
  try { return readGetter(ctx, key, index); } catch { return null; }
}

function consumerOf(ctx) {
  return Array.from(ctx.l.sim.read(CONSUMER, 10));
}

function sample(ctx, id) {
  const g = (k, n) => {
    try { return readGetter(ctx, k, n); } catch (e) { return 'err:' + (e && e.message || e); }
  };
  let screenName = null;
  try { screenName = ctx.s.screen(); } catch (e) { screenName = 'err:' + (e && e.message || e); }
  const row = {
    id,
    screen: screenName,
    owner: ctx.readByte(OWNER),
    ownerCached: ctx.readByte(OWNER_C),
    zone0: g(0x99a1, 0),
    zone1: g(0x99a1, 1),
    pos: [0, 1, 2, 3, 4, 5].map((i) => g(0x5962, i)),
    live: g(0x88b2, 0),
    kind: g(0x84d1, 0),
    step: [g(0x5871, 0), g(0x5871, 1)],
    link: [g(0x1db1, 0), g(0x1dc1, 0)],
    e1f1: g(0xe1f1, 0),
    s59a1: [g(0x59a1, 0), g(0x59a1, 1)],
    consumer: consumerOf(ctx),
    shadow: ctx.word(0x62953c10),
  };
  samples.push(row);
  stdout('T25R2 sample ' + id + ' screen ' + screenName + ' live ' + row.live + ' z0 ' + row.zone0 + ' kind ' + row.kind + ' owner ' + row.owner + ' consumer ' + row.consumer.join(',') + '\n');
  return row;
}

function shot(ctx, id) {
  let rec = null;
  try { rec = ctx.shot(id); } catch (e) { rec = { error: String(e && e.message || e), file: null }; }
  if (rec && rec.file && existsSync(rec.file)) {
    const dest = join(SCREENS, 't25r2-' + capId + '-' + id + '.png');
    copyFileSync(rec.file, dest);
    rec.copied = dest;
  }
  shots.push({ id, file: rec && rec.file, copied: rec && rec.copied, error: rec && rec.error });
  stdout('T25R2 shot ' + id + ' ' + (rec && rec.error ? rec.error : 'ok') + '\n');
  return rec;
}

async function press(gate, id, key) {
  currentOp = id + '-down';
  record = true;
  await gate.perform({ id: currentOp, action: 'key', key, dir: 'down', idleMs: 80 });
  currentOp = id + '-up';
  await gate.perform({ id: currentOp, action: 'key', key, dir: 'up', idleMs: 280 });
  record = false;
}

async function dial(gate, id) {
  currentOp = id;
  record = true;
  await gate.perform({ id, action: 'dial', idleMs: 280 });
  record = false;
}

async function home(ctx, gate, tag) {
  if (ctx.s.screen() === 'shooting') return;
  await press(gate, tag + '-ok', 'ok');
  if (ctx.s.screen() !== 'shooting') await press(gate, tag + '-menu', 'menu');
}

async function setCell(gate, id, key, index, value, reason) {
  const op = { id, action: 'set', setterKey: key, index, value, idleMs: 0 };
  noteTrial(op, reason);
  currentOp = id;
  record = true;
  await gate.perform(op, value);
  record = false;
}

function countOf(op, name) {
  return counts[op + '|' + name] || 0;
}

function snapCounts() { return { ...counts }; }

function diffCounts(before, prefix) {
  const out = {};
  for (const [k, n] of Object.entries(counts)) {
    if (!k.startsWith(prefix)) continue;
    const d = n - (before[k] || 0);
    if (d) out[k] = d;
  }
  return out;
}

function namesDuring(prefix) {
  const out = {};
  for (const [k, n] of Object.entries(counts)) {
    if (!k.startsWith(prefix)) continue;
    out[k.slice(prefix.length)] = (out[k.slice(prefix.length)] || 0) + n;
  }
  return out;
}

async function s1Held(ctx, gate, id, outDir) {
  const before = sample(ctx, id + '-before');
  const stores = [];
  try {
    ctx.l.sim.m.setWatchpoints([
      { id: 'consumer', lo: CONSUMER, hi: CONSUMER + 10, kind: 2, stop: false },
      { id: 'consumer-cached', lo: CONSUMER_C, hi: CONSUMER_C + 10, kind: 2, stop: false },
    ], {
      onLog(rec) {
        if (stores.length < 40) stores.push({ pc: rec.pc >>> 0, addr: rec.addr >>> 0, value: rec.value >>> 0, size: rec.size, dir: rec.dir });
      },
    });
  } catch (e) { stores.push({ error: String(e && e.message || e) }); }
  const writerBefore = countOf(id + '-down', 'halfpress_writer') + countOf(id + '-up', 'halfpress_writer');
  currentOp = id + '-down';
  record = true;
  await gate.perform({ id: currentOp, action: 'key', key: 's1', dir: 'down', idleMs: 250 });
  const held = sample(ctx, id + '-held');
  const writerHeld = (counts[id + '-down|halfpress_writer'] || 0);
  try { ctx.l.sim.m.setWatchpoints([]); } catch { /* clear */ }
  currentOp = id + '-up';
  await gate.perform({ id: currentOp, action: 'key', key: 's1', dir: 'up', idleMs: 200 });
  record = false;
  const after = sample(ctx, id + '-up');
  const trace = {
    id,
    screenBefore: before.screen,
    screenHeld: held.screen,
    screenAfter: after.screen,
    liveBefore: before.live,
    liveHeld: held.live,
    zone0: held.zone0,
    kind: held.kind,
    consumerBefore: before.consumer,
    consumerHeld: held.consumer,
    consumerAfter: after.consumer,
    writerEntriesWhileDown: writerHeld,
    writerEntriesIgnoredBaseline: writerBefore,
    consumerStoresWhileDown: stores,
    handlersWhileDown: namesDuring(id + '-down|'),
  };
  s1Traces.push(trace);
  writeFileSync(join(outDir, 's1-' + id + '.json'), JSON.stringify(trace, null, 2) + '\n');
  stdout('T25R2 s1 ' + id + ' held-consumer ' + held.consumer.join(',') + ' writer ' + writerHeld + ' stores ' + stores.length + ' screen ' + held.screen + '\n');
  return trace;
}

async function toActive(ctx, gate, name, want) {
  let opened = null;
  if (ctx.s.screen() === 'shooting') {
    const before = cell(ctx, 0x88b2, 0);
    await press(gate, name + '-open', 'up');
    opened = { before, after: cell(ctx, 0x88b2, 0), screen: ctx.s.screen() };
  }
  let n = 0;
  let z0 = cell(ctx, 0x99a1, 0);
  while (n < 10 && z0 !== want) {
    await dial(gate, name + '-dial-' + n);
    n += 1;
    z0 = cell(ctx, 0x99a1, 0);
  }
  return { opened, dials: n, zone0: z0, zone1: cell(ctx, 0x99a1, 1), live: cell(ctx, 0x88b2, 0), reached: z0 === want };
}

async function edgeWalk(ctx, gate, tag) {
  const start = cell(ctx, 0x88b2, 0);
  const rows = [start];
  for (let i = 0; i < 18; i++) {
    await press(gate, tag + '-r' + i, 'right');
    const live = cell(ctx, 0x88b2, 0);
    rows.push(live);
    if (rows[rows.length - 1] === rows[rows.length - 2]) break;
  }
  return { start, rows, stop: rows[rows.length - 1], column: (rows[rows.length - 1] == null ? null : rows[rows.length - 1] % 39) };
}

const PROBE_ONLY = new Set([0x603f3fee, 0x603f42e5, 0x603f4223]);

function installObservers(ctx, probeSetter) {
  const probed = [];
  for (const [addr, name] of NAMES) {
    if (PROBE_ONLY.has(addr)) {
      probed.push(addr);
      continue;
    }
    ctx.l.observe(ctx.native(addr), (_lab, r) => noteHit(name, r), 'obs-t25r2-' + name);
  }
  if (probeSetter) probed.push(0x6041937f, 0x60063431);
  const probeName = new Map(NAMES);
  probeName.set(0x6041937f, 'mapped_setter');
  probeName.set(0x60063431, 'cell_setter');
  if (probed.length) {
    ctx.l.sim.m.setProbes(probed, (pc) => noteHit(probeName.get(pc) || hex(pc), { d0: null, d1: null, mdr: null }));
  }
  if (!probeSetter) {
    ctx.l.observe(ctx.native(0x6041937f), (_lab, r) => noteHit('mapped_setter', r), 'obs-t25r2-mapped-setter');
    ctx.l.observe(ctx.native(SETTER), (_lab, r) => {
      if (!record || hits.length > 4000) return;
      const key = currentOp + '|cell_setter';
      const n = (counts[key] || 0) + 1;
      counts[key] = n;
      if (n <= 8) hits.push({ op: currentOp, name: 'cell_setter', n, d0: r.d0 >>> 0, d1: r.d1 >>> 0, mdr: r.mdr >>> 0, a1: r.a1 >>> 0 });
    }, 'obs-t25r2-cell-setter');
  }
}

function flush(dir) {
  writeFileSync(join(dir, 'samples.json'), JSON.stringify(samples, null, 2) + '\n');
  writeFileSync(join(dir, 'hits.json'), JSON.stringify(hits, null, 2) + '\n');
  writeFileSync(join(dir, 'counts.json'), JSON.stringify(counts, null, 2) + '\n');
  writeFileSync(join(dir, 'shots.json'), JSON.stringify(shots, null, 2) + '\n');
  writeFileSync(join(dir, 'trial-writes.json'), JSON.stringify(trialWrites, null, 2) + '\n');
  writeFileSync(join(dir, 's1-traces.json'), JSON.stringify(s1Traces, null, 2) + '\n');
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
    result = await runZone({
      checkout: 'om-emu',
      outDir,
      outPath: join(outDir, 'session.jsonl'),
      tag: 't25r2-' + capId + '-' + job.id,
      candidate: spec.image === 'candidate',
      help: false,
      rowLabel: false,
      fatalShots: false,
      overlayCsv: spec.overlay || undefined,
      explanation: spec.explanation,
      change: spec.change,
      saveWitness: false,
      async drive(ctx) {
        installObservers(ctx, spec.image === 'candidate');
        try {
          ctx.s.switch_input('still_movie', 2);
          ctx.s.switch_input('mode_dial', 2);
          ctx.s.camapp.pump();
          ctx.idle(700);
          stdout('T25R2 switches ' + JSON.stringify(ctx.s.positions()) + '\n');
        } catch (e) {
          stdout('T25R2 switch-error ' + (e && e.message || e) + '\n');
        }
        await driveSession(ctx, spec, async ({ gate }) => {
          for (const op of spec.ops) {
            currentOp = op.id;
            record = false;
            if (op.action === 'set') noteTrial(op, 'zoneK1eSession boot: Orientation Linked cell, accepted K1e construction. One byte.');
            stdout('T25R2 op ' + op.id + '\n');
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
    shots: shots.length,
    saveWitness: false,
  };
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  stdout('T25R2 summary ' + JSON.stringify(summary) + '\n');
  return summary;
}

async function heldArrow(ctx, gate, id, key) {
  await home(ctx, gate, id + '-home');
  const watch = [];
  try {
    ctx.l.sim.m.setWatchpoints([
      { id: 'owner', lo: OWNER, hi: OWNER + 1, kind: 3, stop: false },
      { id: 'owner-cached', lo: OWNER_C, hi: OWNER_C + 1, kind: 3, stop: false },
    ], {
      onLog(rec) {
        if (watch.length < 30) watch.push({ pc: rec.pc >>> 0, addr: rec.addr >>> 0, value: rec.value >>> 0, size: rec.size, dir: rec.dir });
      },
    });
  } catch (e) { watch.push({ error: String(e && e.message || e) }); }
  const before = sample(ctx, id + '-before');
  const mark = snapCounts();
  await press(gate, id, key);
  try { ctx.l.sim.m.setWatchpoints([]); } catch { /* clear */ }
  const after = sample(ctx, id + '-after');
  shot(ctx, id);
  return {
    id, key,
    screenBefore: before.screen,
    screenAfter: after.screen,
    liveBefore: before.live,
    liveAfter: after.live,
    ownerBefore: before.owner,
    ownerAfter: after.owner,
    consumerBefore: before.consumer,
    consumerAfter: after.consumer,
    publicationHalf: after.consumer[0] | (after.consumer[1] << 8),
    ownerAccessesDuringPress: watch,
    handlers: diffCounts(mark, id + '-'),
  };
}

async function stockBody(ctx, gate, outDir) {
  sample(ctx, 'boot');
  shot(ctx, 'boot');
  await home(ctx, gate, 'pre-free');
  const freeBefore = cell(ctx, 0x88b2, 0);
  await press(gate, 'free-right', 'right');
  const free = {
    liveBefore: freeBefore,
    liveAfter: cell(ctx, 0x88b2, 0),
    screen: ctx.s.screen(),
    handlers: namesDuring('free-right-'),
  };
  sample(ctx, 'free-right');
  shot(ctx, 'free-right');
  writeFileSync(join(outDir, 'free-right.json'), JSON.stringify(free, null, 2) + '\n');
  stdout('T25R2 free-right ' + free.liveBefore + ' -> ' + free.liveAfter + ' ' + JSON.stringify(free.handlers) + '\n');

  await home(ctx, gate, 'pre-afon');
  sample(ctx, 'afon-before');
  currentOp = 'afon-down';
  record = true;
  await gate.perform({ id: 'afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  record = false;
  sample(ctx, 'afon-held');
  const held = [];
  for (const key of ['up', 'down', 'left', 'right']) {
    const row = await heldArrow(ctx, gate, 'held-' + key, key);
    held.push(row);
    stdout('T25R2 held ' + key + ' live ' + row.liveBefore + ' -> ' + row.liveAfter + ' screen ' + row.screenAfter + ' owner-access ' + row.ownerAccessesDuringPress.length + '\n');
    flush(outDir);
  }
  currentOp = 'afon-up';
  record = true;
  await gate.perform({ id: 'afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  record = false;
  sample(ctx, 'afon-up');
  writeFileSync(join(outDir, 'held.json'), JSON.stringify(held, null, 2) + '\n');

  await home(ctx, gate, 'pre-seq');
  if (ctx.s.screen() === 'shooting') await press(gate, 'seq-open', 'up');
  const singleSeek = await toActive(ctx, gate, 'seq-single', 1);
  for (let i = 0; i < 4; i++) await press(gate, 'seq-nudge-' + i, 'right');
  const singleAt = sample(ctx, 'seq-single');
  shot(ctx, 'seq-single');
  await s1Held(ctx, gate, 'seq-single', outDir);

  const largeSeek = await toActive(ctx, gate, 'seq-large', 10);
  sample(ctx, 'seq-large');
  shot(ctx, 'seq-large');
  await s1Held(ctx, gate, 'seq-large', outDir);

  const allSeek = await toActive(ctx, gate, 'seq-all', 0);
  sample(ctx, 'seq-all');
  shot(ctx, 'seq-all');
  await s1Held(ctx, gate, 'seq-all', outDir);

  const backSeek = await toActive(ctx, gate, 'seq-back', 1);
  sample(ctx, 'seq-back');
  shot(ctx, 'seq-back');
  await s1Held(ctx, gate, 'seq-back', outDir);
  writeFileSync(join(outDir, 'sequence.json'), JSON.stringify({
    singleSeek, singleAt: { live: singleAt.live, zone0: singleAt.zone0, kind: singleAt.kind, pos: singleAt.pos },
    largeSeek, allSeek, backSeek,
    note: 'Zone seek reads 0x99a1 index 0 only. Index 1 is not a stop condition.',
  }, null, 2) + '\n');
  flush(outDir);

  await setCell(gate, 'offer-c1', 0x5a11, 5, 1, 'trial write: one byte, value 1, so the stock dial can select custom zone C1. Live 0x5a11 index 5.');
  const c1Seek = await toActive(ctx, gate, 'c1', 6);
  await press(gate, 'c1-right', 'right');
  sample(ctx, 'c1');
  shot(ctx, 'c1');
  await s1Held(ctx, gate, 'c1', outDir);
  writeFileSync(join(outDir, 'c1-seek.json'), JSON.stringify(c1Seek, null, 2) + '\n');

  const backSingle = await toActive(ctx, gate, 'edge-single-zone', 1);
  let live = cell(ctx, 0x88b2, 0);
  const leftRows = [live];
  for (let i = 0; i < 6; i++) {
    await press(gate, 'edge-back-' + i, 'left');
    const next = cell(ctx, 0x88b2, 0);
    leftRows.push(next);
    if (next === leftRows[leftRows.length - 2]) break;
  }
  const interior = cell(ctx, 0x88b2, 0);
  const singleEdge = await edgeWalk(ctx, gate, 'edge-single');
  shot(ctx, 'edge-single');
  let back = cell(ctx, 0x88b2, 0);
  const retreat = [back];
  for (let i = 0; i < 6; i++) {
    await press(gate, 'edge-retreat-' + i, 'left');
    const next = cell(ctx, 0x88b2, 0);
    retreat.push(next);
    if (next === retreat[retreat.length - 2]) break;
  }
  const largeFrom = cell(ctx, 0x88b2, 0);
  const largeZone = await toActive(ctx, gate, 'edge-large-zone', 10);
  const largeEdge = await edgeWalk(ctx, gate, 'edge-large');
  shot(ctx, 'edge-large');
  const edge = {
    backSingle, leftRows, interior,
    singleEdge, retreat, largeFrom, largeZone, largeEdge,
    singleColumn: singleEdge.column,
    largeColumn: largeEdge.column,
    largeStartColumn: largeEdge.start == null ? null : largeEdge.start % 39,
  };
  writeFileSync(join(outDir, 'edge.json'), JSON.stringify(edge, null, 2) + '\n');
  stdout('T25R2 edge single-col ' + edge.singleColumn + ' large-start-col ' + edge.largeStartColumn + ' large-col ' + edge.largeColumn + '\n');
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
    reason: 'trial write: AF-ON publication is a non-centre Single point, distinct from live 526',
  });
  sample(ctx, 'cand-seeded');
  currentOp = 'cand-afon-down';
  record = true;
  await gate.perform({ id: 'cand-afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  record = false;
  sample(ctx, 'cand-afon-held');
  shot(ctx, 'cand-afon-held');
  const held = [];
  for (const key of ['up', 'down', 'left', 'right']) {
    const row = await heldArrow(ctx, gate, 'cand-held-' + key, key);
    held.push(row);
    stdout('T25R2 cand-held ' + key + ' live ' + row.liveBefore + ' -> ' + row.liveAfter + ' owner ' + row.ownerAfter + ' half ' + row.publicationHalf + ' access ' + row.ownerAccessesDuringPress.length + '\n');
    flush(outDir);
  }
  currentOp = 'cand-afon-up';
  record = true;
  await gate.perform({ id: 'cand-afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  record = false;
  sample(ctx, 'cand-afon-up');
  await home(ctx, gate, 'cand-pre-free');
  await press(gate, 'cand-free-right', 'right');
  sample(ctx, 'cand-free-right');
  shot(ctx, 'cand-free-right');
  writeFileSync(join(outDir, 'held.json'), JSON.stringify(held, null, 2) + '\n');
  flush(outDir);
}

const boot = bootOf();
const common = { kind: 'zone', ops: boot, help: false, rowLabel: false, persist: false };
let summary;
if (which === 'stock') {
  summary = await openOne({
    id: 'stock',
    spec: {
      ...common,
      id: 't25r2-stock',
      hooks: false,
      image: 'stock',
      overlay: null,
      explanation: 'T25 r2 stock image. zoneK1eSession setup and boot, no candidate hook, save witness off. EMULATOR-ONLY. Role: behaviour.',
      change: 'none',
    },
    body: stockBody,
  });
} else {
  summary = await openOne({
    id: 'cand',
    spec: {
      ...common,
      id: 't25r2-cand',
      hooks: true,
      image: 'candidate',
      overlay: T8_OVERLAY,
      explanation: 'T25 r2 candidate. afon_hooks_v14 unchanged, T8 overlay, save witness off. EMULATOR-ONLY. Role: behaviour.',
      change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.',
    },
    body: candBody,
  });
}
if (!summary.ok) process.exitCode = 1;
