// T25 stock arrow and position mechanisms. Emulator only.
// Does not modify OM-Emu, the harness, or ref. A counted start is one invocation that calls runZone.
// --dry imports the harness and exits before runZone.
import { appendFileSync, copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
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
const KINDS = new Set(['stock', 'cand', 'ring']);
const OUT = resolve('work/out');
const CMD = join(OUT, 'cmd');
const SCREENS = join(OUT, 'screens');
mkdirSync(CMD, { recursive: true });
mkdirSync(SCREENS, { recursive: true });
function stdout(s) { writeSync(1, s); }
function stderr(s) { writeSync(2, s); }
if (!capId || (!dry && !KINDS.has(which))) {
  stderr('usage: node26 work/scripts/t25.mjs --dry 00\n       node26 work/scripts/t25.mjs stock|cand NN\n');
  process.exit(2);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
const OWNER = 0xa031ed04;
const CONSUMER = 0xa33ca384;
const HLE = 0xa2100007;
const SETTER = 0x60063431;

const { PLAN, T8_OVERLAY, T15_CLOCK } = await import(href('plan_v15.mjs'));
const { runZone } = await import(href('session_v5.mjs'));
const { driveSession } = await import(href('real_v24.mjs'));
const { writeMirrorBytes, readGetter } = await import(href('afon_hooks_v14.mjs'));
const codec = await import(href('codec_v3.mjs'));

stdout('T25 import ok spare ' + codec.SPARE_BITS + ' used ' + codec.USED_BITS + ' record ' + codec.RECORD_BYTES + ' version ' + codec.VERSION + '\n');
stdout('T25 zk1e hooks ' + PLAN.sessions.zk1e.hooks + ' image ' + PLAN.sessions.zk1e.image + '\n');
if (dry) {
  stdout('T25 runZone-called false\n');
  process.exit(0);
}

appendFileSync(join(CMD, 'starts.log'), capId + ' ' + which + '\n');
stdout('T25 counted-start ' + capId + ' ' + which + '\n');

const setters = [];
let currentOp = 'boot';
const samples = [];
const shots = [];
const trialWrites = [];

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
  if (op.action !== 'set') return;
  trialWrites.push({
    op: op.id, key: hex(op.setterKey), index: op.index, value: op.value,
    reason,
  });
}

function sample(ctx, id) {
  const g = (k, n) => {
    try { return readGetter(ctx, k, n); } catch (e) { return 'err:' + (e && e.message || e); }
  };
  let screenName = null;
  try { screenName = ctx.s.screen(); } catch (e) { screenName = 'err:' + (e && e.message || e); }
  let texts = [];
  try { texts = (ctx.screen().texts || []).slice(0, 12); } catch { texts = []; }
  let positions = null;
  try { positions = ctx.s.positions(); } catch { positions = null; }
  const row = {
    id,
    screen: screenName,
    positions,
    texts,
    owner: ctx.readByte(OWNER),
    modeFlag: ctx.readByte(0xa031eef7),
    zone: [0, 1, 2, 3, 4, 5].map((i) => g(0x99a1, i)),
    pos: [0, 1, 2, 3, 4, 5].map((i) => g(0x5962, i)),
    live: g(0x88b2, 0),
    kind: g(0x84d1, 0),
    dim: [g(0x1dd1, 0), g(0x1dd1, 1)],
    step: [g(0x5871, 0), g(0x5871, 1)],
    link: [g(0x1db1, 0), g(0x1dc1, 0)],
    availC1: g(0x5a11, 5),
    raw: {
      zone: [0, 1, 2, 3, 4, 5].map((i) => ctx.l.sim.read(0x6295946c + i, 1)[0]),
      pos: [0, 1, 2, 3, 4, 5].map((i) => { const b = ctx.l.sim.read(0x62920bf0 + i * 2, 2); return b[0] | (b[1] << 8); }),
      live: (() => { const b = ctx.l.sim.read(0x629526c0, 2); return b[0] | (b[1] << 8); })(),
      kind: ctx.l.sim.read(0x62920fa5, 1)[0],
      step: [ctx.l.sim.read(0x62920be4, 1)[0], ctx.l.sim.read(0x62920be5, 1)[0]],
    },
    consumer: Array.from(ctx.l.sim.read(CONSUMER, 10)),
    shadow: ctx.word(0x62953c10),
    global: Array.from(ctx.l.sim.read(0x60379d64, 16)),
  };
  samples.push(row);
  stdout('T25 sample ' + id + ' screen ' + screenName + ' live ' + row.live + ' zone0 ' + row.zone[0] + ' zone1 ' + row.zone[1] + ' owner ' + row.owner + ' consumer ' + row.consumer.join(',') + '\n');
  return row;
}

function shot(ctx, id) {
  let rec = null;
  try { rec = ctx.shot(id); } catch (e) { rec = { error: String(e && e.message || e), file: null }; }
  if (rec && rec.file && existsSync(rec.file)) {
    const dest = join(SCREENS, 't25-' + capId + '-' + id + '.png');
    copyFileSync(rec.file, dest);
    rec.copied = dest;
  }
  shots.push({ id, file: rec && rec.file, copied: rec && rec.copied, error: rec && rec.error, texts: rec && rec.texts });
  stdout('T25 shot ' + id + ' ' + (rec && rec.error ? rec.error : 'ok') + '\n');
  return rec;
}

async function press(gate, id, key) {
  currentOp = id + '-down';
  await gate.perform({ id: currentOp, action: 'key', key, dir: 'down', idleMs: 80 });
  currentOp = id + '-up';
  await gate.perform({ id: currentOp, action: 'key', key, dir: 'up', idleMs: 400 });
}

async function dial(gate, id) {
  currentOp = id;
  await gate.perform({ id, action: 'dial', idleMs: 400 });
}

function cell(ctx, key, index) {
  try { return readGetter(ctx, key, index); } catch { return null; }
}

async function backToShooting(ctx, gate, tag) {
  if (ctx.s.screen() === 'shooting') return;
  await press(gate, tag + '-ok', 'ok');
  if (ctx.s.screen() !== 'shooting') await press(gate, tag + '-menu', 'menu');
}

async function setCell(gate, id, key, index, value, reason) {
  const op = { id, action: 'set', setterKey: key, index, value, idleMs: 0 };
  noteTrial(op, reason);
  currentOp = id;
  await gate.perform(op, value);
}

function flush(dir) {
  writeFileSync(join(dir, 'samples.json'), JSON.stringify(samples, null, 2) + '\n');
  writeFileSync(join(dir, 'setters.json'), JSON.stringify(setters, null, 2) + '\n');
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
    result = await runZone({
      checkout: 'om-emu',
      outDir,
      outPath: join(outDir, 'session.jsonl'),
      tag: 't25-' + capId + '-' + job.id,
      candidate: spec.image === 'candidate',
      help: false,
      rowLabel: false,
      fatalShots: false,
      overlayCsv: spec.overlay || undefined,
      explanation: spec.explanation,
      change: spec.change,
      saveWitness: false,
      async drive(ctx) {
        ctx.l.observe(ctx.native(SETTER), (_lab, r) => {
          if (setters.length > 5000) return;
          setters.push({
            op: currentOp,
            key: r.d0 & 0xffff,
            index: r.d1 & 0xffff,
            value: r.a1 & 0xffff,
            back: r.mdr >>> 0,
            owner: ctx.readByte(OWNER),
            harness: (r.mdr >>> 0) === HLE,
          });
        }, 'obs-t25-setter');
        // T27: stills and mode dial P after the open, before frames. An input, not a cell write.
        try {
          ctx.s.switch_input('still_movie', 2);
          ctx.s.switch_input('mode_dial', 2);
          ctx.s.camapp.pump();
          ctx.idle(700);
          stdout('T25 switches positions ' + JSON.stringify(ctx.s.positions()) + '\n');
        } catch (e) {
          stdout('T25 switch-error ' + (e && e.message || e) + '\n');
        }
        await driveSession(ctx, spec, async ({ gate }) => {
          for (const op of spec.ops) {
            currentOp = op.id;
            if (op.action === 'set') noteTrial(op, 'zoneK1eSession boot: Orientation Linked cell, accepted K1e construction');
            stdout('T25 op ' + op.id + '\n');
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
    setters: setters.length,
    shots: shots.length,
    saveWitness: false,
  };
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  stdout('T25 summary ' + JSON.stringify(summary) + '\n');
  return summary;
}

async function edgeWalk(ctx, gate, tag) {
  const start = cell(ctx, 0x88b2, 0);
  const rows = [];
  for (let i = 0; i < 16; i++) {
    await press(gate, tag + '-r' + i, 'right');
    const live = cell(ctx, 0x88b2, 0);
    rows.push(live);
    if (rows.length >= 2 && rows[rows.length - 1] === rows[rows.length - 2]) break;
  }
  sample(ctx, tag + '-edge');
  shot(ctx, tag + '-edge');
  return { start, rows };
}

async function stockBody(ctx, gate, outDir) {
  sample(ctx, 'shoot-0');
  shot(ctx, 'shoot-0');
  // One press of each arrow from the shooting screen. Leave the direct screen between them.
  for (const key of ['right', 'left', 'down', 'up']) {
    await backToShooting(ctx, gate, 'pre-' + key);
    sample(ctx, 'pre-' + key);
    await press(gate, 'bare-' + key, key);
    sample(ctx, 'bare-' + key);
    shot(ctx, 'bare-' + key);
    flush(outDir);
  }
  await backToShooting(ctx, gate, 'pre-single');
  // Open the direct screen, then dial until Single (zone value 1) shows in index 0 or 1.
  if (ctx.s.screen() === 'shooting') await press(gate, 'open-single', 'up');
  let guard = 0;
  while (guard < 12) {
    const z0 = cell(ctx, 0x99a1, 0);
    const z1 = cell(ctx, 0x99a1, 1);
    if (z0 === 1 || z1 === 1) break;
    await dial(gate, 'single-dial-' + guard);
    guard += 1;
  }
  sample(ctx, 'single-before');
  shot(ctx, 'single-before');
  for (const key of ['up', 'down', 'left', 'right']) {
    await press(gate, 'single-' + key, key);
    sample(ctx, 'single-' + key);
    shot(ctx, 'single-' + key);
  }
  // Commit and publish.
  await press(gate, 'single-ok', 'ok');
  sample(ctx, 'single-ok');
  await press(gate, 'single-s1', 's1');
  sample(ctx, 'single-s1');
  shot(ctx, 'single-s1');
  flush(outDir);

  // Custom C1. Availability is the labelled trial write. Then open or stay and dial to zone 6.
  await setCell(gate, 'offer-c1', 0x5a11, 5, 1, 'trial write: make custom zone C1 available so the stock dial can select it. Address is the live 0x5a11 cell index 5. One byte, value 1.');
  if (ctx.s.screen() === 'shooting') await press(gate, 'custom-open', 'up');
  guard = 0;
  while (guard < 14) {
    const z0 = cell(ctx, 0x99a1, 0);
    const z1 = cell(ctx, 0x99a1, 1);
    if (z0 === 6 || z1 === 6) break;
    await dial(gate, 'custom-dial-' + guard);
    guard += 1;
  }
  sample(ctx, 'custom-before');
  shot(ctx, 'custom-before');
  for (const key of ['up', 'down', 'left', 'right']) {
    await press(gate, 'custom-' + key, key);
    sample(ctx, 'custom-' + key);
    shot(ctx, 'custom-' + key);
  }
  await press(gate, 'custom-s1', 's1');
  sample(ctx, 'custom-s1');
  shot(ctx, 'custom-s1');
  flush(outDir);

  // Zone walk: Single already visited. Move off centre, then Large (10), All (0), Single (1).
  // Re-enter the direct screen if S1 left it.
  if (ctx.s.screen() === 'shooting') await press(gate, 'walk-open', 'up');
  guard = 0;
  while (guard < 14) {
    const z0 = cell(ctx, 0x99a1, 0);
    const z1 = cell(ctx, 0x99a1, 1);
    if (z0 === 1 || z1 === 1) break;
    await dial(gate, 'walk-single-dial-' + guard);
    guard += 1;
  }
  for (let i = 0; i < 4; i++) await press(gate, 'walk-nudge-' + i, 'right');
  sample(ctx, 'walk-single');
  shot(ctx, 'walk-single');
  await press(gate, 'walk-single-s1', 's1');
  sample(ctx, 'walk-single-s1');
  const edgeSingle = await edgeWalk(ctx, gate, 'edge-single');
  writeFileSync(join(outDir, 'edge-single.json'), JSON.stringify(edgeSingle, null, 2) + '\n');

  async function toZone(name, want) {
    if (ctx.s.screen() === 'shooting') await press(gate, name + '-open', 'up');
    let n = 0;
    while (n < 14) {
      const z0 = cell(ctx, 0x99a1, 0);
      const z1 = cell(ctx, 0x99a1, 1);
      if (z0 === want || z1 === want) break;
      await dial(gate, name + '-dial-' + n);
      n += 1;
    }
    sample(ctx, name);
    shot(ctx, name);
    await press(gate, name + '-s1', 's1');
    sample(ctx, name + '-s1');
    shot(ctx, name + '-s1');
    flush(outDir);
  }
  await toZone('walk-large', 10);
  const edgeLarge = await edgeWalk(ctx, gate, 'edge-large');
  writeFileSync(join(outDir, 'edge-large.json'), JSON.stringify(edgeLarge, null, 2) + '\n');
  await toZone('walk-all', 0);
  await toZone('walk-back-single', 1);

  // Stock AF-ON held, then one arrow.
  if (ctx.s.screen() !== 'shooting') {
    await press(gate, 'af-home-ok', 'ok');
    if (ctx.s.screen() !== 'shooting') await press(gate, 'af-home-menu', 'menu');
  }
  sample(ctx, 'afon-before');
  shot(ctx, 'afon-before');
  currentOp = 'afon-down';
  await gate.perform({ id: 'afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  sample(ctx, 'afon-held');
  shot(ctx, 'afon-held');
  const watchHits = [];
  try {
    ctx.l.sim.m.setWatchpoints([{ id: 'owner', lo: OWNER, hi: OWNER + 1, kind: 3, stop: false }], {
      onLog(rec) {
        if (watchHits.length < 40) watchHits.push({ pc: rec.pc >>> 0, addr: rec.addr >>> 0, value: rec.value >>> 0, size: rec.size });
      },
    });
  } catch (e) { watchHits.push({ error: String(e && e.message || e) }); }
  await press(gate, 'afon-held-right', 'right');
  try { ctx.l.sim.m.setWatchpoints([]); } catch { /* clear */ }
  writeFileSync(join(outDir, 'owner-watch.json'), JSON.stringify(watchHits, null, 2) + '\n');
  sample(ctx, 'afon-held-right');
  shot(ctx, 'afon-held-right');
  currentOp = 'afon-up';
  await gate.perform({ id: 'afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 400 });
  sample(ctx, 'afon-up');
  shot(ctx, 'afon-up');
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
  mirror[0] = 1;
  mirror[2] = 1;
  mirror[4] = 1;
  put(0, 400);
  put(2, 400);
  put(4, 400);
  mirror[0x08] = 0;
  mirror[0x20] = 0;
  mirror[0x22] = 400 & 0xff;
  mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({
    op: 'mirror-seed',
    address: '0xa031eeb0 and alias 0x6031eeb0',
    bytes: 71,
    value: 'zone 1 at saved banks 0, 2 and 4; position 400 at those banks and at current 0x22; kind 0; size 0; other bytes 0xff',
    reason: 'trial write: give the AF-ON publication a non-centre Single point so an arrow that moves the standard target is distinct from one that moves the published point',
  });
  stdout('T25 mirror seeded\n');
  sample(ctx, 'cand-seeded');
  currentOp = 'cand-afon-down';
  await gate.perform({ id: 'cand-afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  sample(ctx, 'cand-afon-held');
  shot(ctx, 'cand-afon-held');
  await press(gate, 'cand-held-right', 'right');
  sample(ctx, 'cand-held-right');
  shot(ctx, 'cand-held-right');
  currentOp = 'cand-afon-up';
  await gate.perform({ id: 'cand-afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 400 });
  sample(ctx, 'cand-afon-up');
  shot(ctx, 'cand-afon-up');
  // One arrow with AF-ON released, for the same session's standard path.
  await press(gate, 'cand-free-right', 'right');
  sample(ctx, 'cand-free-right');
  shot(ctx, 'cand-free-right');
  flush(outDir);
}

async function ringBody(ctx, gate, outDir) {
  sample(ctx, 'ring-open-before');
  if (ctx.s.screen() === 'shooting') await press(gate, 'ring-open', 'up');
  const seen = [];
  for (let i = 0; i < 24; i++) {
    const row = {
      i,
      screen: ctx.s.screen(),
      z0: cell(ctx, 0x99a1, 0),
      z1: cell(ctx, 0x99a1, 1),
      live: cell(ctx, 0x88b2, 0),
      kind: cell(ctx, 0x84d1, 0),
      step: [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)],
    };
    seen.push(row);
    stdout('T25 ring ' + i + ' z ' + row.z0 + ' live ' + row.live + ' kind ' + row.kind + ' step ' + row.step.join('/') + '\n');
    await dial(gate, 'ring-dial-' + i);
  }
  sample(ctx, 'ring-end');
  shot(ctx, 'ring-end');
  writeFileSync(join(outDir, 'ring.json'), JSON.stringify(seen, null, 2) + '\n');
  flush(outDir);
}

const boot = bootOf();
const common = {
  kind: 'zone',
  ops: boot,
  help: false,
  rowLabel: false,
  persist: false,
};
let summary;
if (which === 'stock') {
  summary = await openOne({
    id: 'stock',
    spec: {
      ...common,
      id: 't25-stock',
      hooks: false,
      image: 'stock',
      overlay: null,
      explanation: 'T25 stock image. zoneK1eSession setup and boot, no candidate hook, save witness off. EMULATOR-ONLY. Role: behaviour.',
      change: 'none',
    },
    body: stockBody,
  });
} else if (which === 'ring') {
  summary = await openOne({
    id: 'ring',
    spec: {
      ...common,
      id: 't25-ring',
      hooks: false,
      image: 'stock',
      overlay: null,
      explanation: 'T25 stock image. Dial the direct target one detent at a time and record the zone cell. EMULATOR-ONLY. Role: behaviour.',
      change: 'none',
    },
    body: ringBody,
  });
} else {
  summary = await openOne({
    id: 'cand',
    spec: {
      ...common,
      id: 't25-cand',
      hooks: true,
      image: 'candidate',
      overlay: T8_OVERLAY,
      explanation: 'T25 candidate. afon_hooks_v14 unchanged, T8 overlay, save witness off. EMULATOR-ONLY. Role: behaviour.',
      change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.',
    },
    body: candBody,
  });
}
if (!summary.ok) process.exitCode = 1;
void T15_CLOCK;
