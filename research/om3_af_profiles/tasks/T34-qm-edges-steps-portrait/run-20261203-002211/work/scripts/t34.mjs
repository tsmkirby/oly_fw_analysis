// T34 measurement driver. New file.
// Bootstrap (module resolver, runZone, stills + mode-dial 2, zone-K1e boot) follows
// work/scripts/qm_v1.mjs, which is an unchanged copy of the T30 edge-fix driver.
// This file adds passthrough observers and new bodies. It does not change quick-move movement.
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
const bodyName = process.argv[4];
const KINDS = new Set(['stock', 'cand']);
const BODIES = new Set(['edges', 'rest', 'step', 'more']);
if (!KINDS.has(which) || !/^q\d\d$/.test(capId || '') || !BODIES.has(bodyName || '')) {
  writeSync(2, 'usage: node26 work/scripts/t34.mjs stock|cand qNN edges|rest|step|more\n');
  process.exit(2);
}

const OUT = resolve('work/out/qm');
const CMD = join(OUT, 'cmd');
const SCREENS = resolve('work/out/screens');
mkdirSync(CMD, { recursive: true });
mkdirSync(SCREENS, { recursive: true });
const stdout = (s) => writeSync(1, s);
const stderr = (s) => writeSync(2, s);

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;

const OWNER = 0xa031ed04;
const CONSUMER = 0xa33ca384;
const MIRROR = 0xa031eeb0;
const POSE = 0xa32c568c;
const COLS = 39;
const ROWS = 27;

const ZONES = [
  { name: 'Single', code: 1 },
  { name: 'Small', code: 2 },
  { name: 'Cross', code: 3 },
  { name: 'Mid', code: 5 },
  { name: 'Large', code: 10 },
  { name: 'C1', code: 6, custom: true },
];

const { PLAN, T8_OVERLAY } = await import(href('plan_v15.mjs'));
const { runZone } = await import(href('session_v5.mjs'));
const { driveSession } = await import(href('real_v24.mjs'));
const { writeMirrorBytes, readGetter } = await import(href('afon_hooks_v14.mjs'));

stdout('T34 import ok\n');

const trialWrites = [];
const probeLog = [];
const shots = [];
let currentOp = 'boot';
let record = false;
let watchUi = false;
const uiStack = [];

function bootOf() {
  const ops = [];
  for (const op of PLAN.sessions.zk1e.ops) {
    if (op.id.startsWith('zk1e-z0')) break;
    ops.push(op);
  }
  return ops;
}

function cell(ctx, key, index) {
  try { return readGetter(ctx, key, index) & 0xffff; } catch (e) { return null; }
}
function place(index) {
  if (index == null || index < 0) return null;
  return { index, col: index % COLS, row: Math.floor(index / COLS) };
}
function u8(ctx, addr) {
  try { return ctx.l.sim.read(addr, 1)[0]; } catch { return null; }
}
function consumerOf(ctx) {
  try { return Array.from(ctx.l.sim.read(CONSUMER, 10)); } catch { return null; }
}
function consPos(bytes) {
  if (!bytes || bytes.length < 2) return null;
  return bytes[0] | (bytes[1] << 8);
}
function mirrorBytes(ctx) {
  try { return Array.from(ctx.l.sim.read(MIRROR, 71)); } catch { return null; }
}
function bankPos(m, bank) {
  if (!m) return null;
  const o = 0x0a + 2 * bank;
  return m[o] | (m[o + 1] << 8);
}
function poseWord(ctx) {
  try { return ctx.l.sim.u32(POSE) >>> 0; } catch { return null; }
}
function noteTrial(row) { trialWrites.push(row); }

function labelBoot(op) {
  if (!op || op.action === 'pose') {
    noteTrial({
      op: op && op.id, action: 'pose', pose: op && op.poseName, bytes: 14,
      destination: 'A0 at ASYNC_READ 0x6006f28e when the register is 0x20',
      reason: 'pose trial. Boot stand-in, landscape sample (0, -16384, 0). EMULATOR-ONLY. Role: behaviour.',
    });
    return;
  }
  if (op.action !== 'set') return;
  const key = op.setterKey;
  let reason = 'boot set';
  if (key === 0x1db1) reason = 'orientation-link cell 0x1db1[0]=1 (area). One byte. Inherited zone-K1e boot.';
  else if (key === 0x1dc1) reason = 'orientation-link cell 0x1dc1[0]=1 (AF Target Point). One byte. Inherited zone-K1e boot.';
  noteTrial({ op: op.id, action: 'set', key: '0x' + key.toString(16), index: op.index, value: op.value, bytes: 1, reason });
}

const UI_WATCH = new Set([0x2c, 0x3b69, 0x3ba0, 0x673, 0x217, 0x53e, 0x822, 0xd6c]);

function installProbes(ctx, withUi) {
  const obs = (addr, name, fn) => {
    ctx.l.observe(ctx.native(addr), (_lab, r) => {
      if (!record) return;
      try { fn(r); } catch (e) { probeLog.push({ op: currentOp, name, error: String(e && e.message || e) }); }
    }, 'obs-t34-' + name);
  };
  obs(0x603f42e5, 'bound-entry', (r) => {
    probeLog.push({ op: currentOp, name: 'bound-entry', d0: r.d0 >>> 0, d1: r.d1 >>> 0 });
  });
  obs(0x603f46c8, 'bound-ret', (r) => {
    probeLog.push({ op: currentOp, name: 'bound-ret', d0: r.d0 & 0xffff });
  });
  obs(0x603f4223, 'adjust-entry', (r) => {
    probeLog.push({ op: currentOp, name: 'adjust-entry', d0: r.d0 & 0xffff, d1: r.d1 >>> 0 });
  });
  obs(0x603f42e2, 'adjust-ret', (r) => {
    probeLog.push({ op: currentOp, name: 'adjust-ret', d0: r.d0 & 0xffff });
  });
  obs(0x603f423c, 'adjust-ret-early', (r) => {
    probeLog.push({ op: currentOp, name: 'adjust-ret-early', d0: r.d0 & 0xffff });
  });
  obs(0x603f3fee, 'select-entry', (r) => {
    probeLog.push({ op: currentOp, name: 'select-entry', d0: r.d0 & 0xff });
  });
  obs(0x603f4104, 'select-ret', (r) => {
    probeLog.push({ op: currentOp, name: 'select-ret', d0: r.d0 & 0xffff });
  });
  if (withUi) {
    obs(0x603f15b6, 'ui-entry', (r) => {
      if (!watchUi) return;
      uiStack.push(r.d0 & 0xffff);
    });
    obs(0x603f162f, 'ui-ret', (r) => {
      if (!watchUi) return;
      const id = uiStack.pop();
      if (id == null || !UI_WATCH.has(id)) return;
      probeLog.push({ op: currentOp, name: 'ui', id, ret: r.d0 & 0xff });
    });
  }
}

function lastOf(events, name) {
  for (let i = events.length - 1; i >= 0; i--) if (events[i].name === name) return events[i];
  return null;
}
function summarize(events) {
  const ui = {};
  for (const e of events) if (e.name === 'ui') ui['0x' + e.id.toString(16)] = e.ret;
  const bE = lastOf(events, 'bound-entry');
  const bR = lastOf(events, 'bound-ret');
  const aE = lastOf(events, 'adjust-entry');
  const aR = lastOf(events, 'adjust-ret');
  const aEarly = lastOf(events, 'adjust-ret-early');
  const sR = lastOf(events, 'select-ret');
  const boundIn = bE ? bE.d0 & 0xffff : null;
  const boundOut = bR ? bR.d0 : null;
  const adjustIn = aE ? aE.d0 : null;
  const adjustOut = aR ? aR.d0 : (aEarly ? aEarly.d0 : null);
  return {
    boundIn, boundOut, boundChanged: boundIn != null && boundOut != null && boundIn !== boundOut,
    adjustIn, adjustOut, adjustChanged: adjustIn != null && adjustOut != null && adjustIn !== adjustOut,
    select: sR ? sR.d0 : null,
    boundN: events.filter((e) => e.name === 'bound-entry').length,
    adjustN: events.filter((e) => e.name === 'adjust-entry').length,
    selectN: events.filter((e) => e.name === 'select-ret').length,
    ui,
  };
}

async function press(ctx, gate, id, key) {
  uiStack.length = 0;
  const mark = probeLog.length;
  currentOp = id + '-down';
  record = true;
  await gate.perform({ id: currentOp, action: 'key', key, dir: 'down', idleMs: 80 });
  currentOp = id + '-up';
  await gate.perform({ id: currentOp, action: 'key', key, dir: 'up', idleMs: 280 });
  record = false;
  return summarize(probeLog.slice(mark));
}
async function dial(gate, id) {
  currentOp = id;
  record = false;
  await gate.perform({ id, action: 'dial', idleMs: 280 });
}
async function home(ctx, gate, tag) {
  if (ctx.s.screen() === 'shooting') return 'shooting';
  await press(ctx, gate, tag + '-ok', 'ok');
  if (ctx.s.screen() !== 'shooting') await press(ctx, gate, tag + '-menu', 'menu');
  return ctx.s.screen();
}
async function setCell(gate, id, key, index, value, reason) {
  const op = { id, action: 'set', setterKey: key, index, value, idleMs: 0 };
  noteTrial({ op: id, action: 'set', key: '0x' + key.toString(16), index, value, bytes: key === 0x5962 || key === 0x88b2 || key === 0x5871 ? 2 : 1, reason });
  currentOp = id;
  record = false;
  await gate.perform(op, value);
}
function shot(ctx, id) {
  let rec = null;
  try { rec = ctx.shot(id); } catch (e) { rec = { error: String(e && e.message || e) }; }
  if (rec && rec.file && existsSync(rec.file)) {
    const dest = join(SCREENS, capId + '-' + id + '.png');
    copyFileSync(rec.file, dest);
    rec.copied = dest;
  }
  shots.push({ id, copied: rec && rec.copied, error: rec && rec.error });
  stdout('T34 shot ' + id + ' ' + (rec && rec.error ? rec.error : 'ok') + '\n');
}

function sizeOf(ctx) {
  const a = [];
  for (let i = 0; i < 10; i++) a.push(cell(ctx, 0x1dd1, i));
  return a;
}
function stepOf(ctx) { return [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)]; }
function zoneInfo(ctx) {
  return {
    zone0: cell(ctx, 0x99a1, 0),
    zone1: cell(ctx, 0x99a1, 1),
    kind: cell(ctx, 0x84d1, 0),
    step: stepOf(ctx),
    size: sizeOf(ctx),
    live: place(cell(ctx, 0x88b2, 0)),
    link: [cell(ctx, 0x1db1, 0), cell(ctx, 0x1dc1, 0)],
    e1f1: cell(ctx, 0xe1f1, 0),
    s59a1: [cell(ctx, 0x59a1, 0), cell(ctx, 0x59a1, 1)],
    screen: ctx.s.screen(),
    owner: u8(ctx, OWNER),
    pose: poseWord(ctx),
  };
}
function banksOf(ctx) {
  const pos = [];
  for (let i = 0; i < 6; i++) pos.push(cell(ctx, 0x5962, i));
  return pos;
}

async function toZone(ctx, gate, name, want) {
  if (ctx.s.screen() === 'shooting') await press(ctx, gate, name + '-open', 'up');
  let n = 0;
  let z = cell(ctx, 0x99a1, 0);
  while (n < 12 && z !== want) {
    await dial(gate, name + '-dial-' + n);
    n += 1;
    z = cell(ctx, 0x99a1, 0);
  }
  const info = zoneInfo(ctx);
  info.dials = n;
  info.reached = z === want;
  stdout('T34 zone ' + name + ' want ' + want + ' got ' + z + ' dials ' + n + ' step ' + info.step + ' kind ' + info.kind + '\n');
  return info;
}

function nearIndex(edge, step) {
  // Two steps inside the last lattice cell that still sits in the observed stock
  // inset (columns 1..37, rows 1..25), counted from centre column 19, row 13.
  const sy = Math.max(1, step[0] | 0);
  const sx = Math.max(1, step[1] | 0);
  let col = 19;
  let row = 13;
  if (edge === 'right') col = 19 + Math.floor((37 - 19) / sx) * sx - 2 * sx;
  if (edge === 'left') col = 19 - Math.floor((19 - 1) / sx) * sx + 2 * sx;
  if (edge === 'up') row = 13 - Math.floor((13 - 1) / sy) * sy + 2 * sy;
  if (edge === 'down') row = 13 + Math.floor((25 - 13) / sy) * sy - 2 * sy;
  col = Math.max(0, Math.min(38, col));
  row = Math.max(0, Math.min(26, row));
  return row * COLS + col;
}

async function seedLive(ctx, gate, id, index, reason) {
  await setCell(gate, id + '-live', 0x88b2, 0, index, reason + ' Live position 0x88b2[0].');
  await setCell(gate, id + '-saved', 0x5962, 0, index, reason + ' Landscape saved position 0x5962[0].');
  return { asked: index, live: cell(ctx, 0x88b2, 0), saved0: cell(ctx, 0x5962, 0) };
}

async function walkEdge(ctx, gate, tag, key, max = 8) {
  const steps = [];
  const rewrites = [];
  let prev = cell(ctx, 0x88b2, 0);
  steps.push({ i: -1, ...place(prev), screen: ctx.s.screen() });
  let stopProbe = null;
  let stopped = false;
  for (let i = 0; i < max; i++) {
    const probe = await press(ctx, gate, tag + '-' + i, key);
    const now = cell(ctx, 0x88b2, 0);
    const row = { i, ...place(now), screen: ctx.s.screen(), probe };
    steps.push(row);
    if (probe && (probe.boundChanged || probe.adjustChanged)) rewrites.push({ from: place(prev), to: place(now), probe });
    if (now === prev) { stopProbe = probe; stopped = true; break; }
    prev = now;
    stopProbe = probe;
  }
  const last = steps[steps.length - 1];
  return { steps, stop: place(last.index), stopped, stopProbe, rewrites, screen: last.screen };
}

async function stockEdges(ctx, gate, outDir) {
  const zones = [];
  await home(ctx, gate, 'pre');
  const boot = zoneInfo(ctx);
  shot(ctx, 'boot');
  stdout('T34 boot ' + JSON.stringify(boot) + '\n');
  for (const zone of ZONES) {
    try {
      if (zone.custom) {
        await setCell(gate, 'offer-c1', 0x5a11, 5, 1, 'zone cell 0x5a11[5]=1 so the stock dial can select custom C1. One byte.');
      }
      const selected = await toZone(ctx, gate, 'z-' + zone.name, zone.code);
      let sizeNote = null;
      if (zone.custom) {
        const s = selected.size || [];
        const dims = s.filter((v) => typeof v === 'number');
        const maxDim = dims.reduce((a, b) => Math.max(a, b), 0);
        if (maxDim <= 1) {
          await setCell(gate, 'c1-size-v', 0x1dd1, 0, 5, 'custom size other than 1x1. 0x1dd1[0]=5 vertical. The selected C1 size bytes were all 0 or 1.');
          await setCell(gate, 'c1-size-h', 0x1dd1, 1, 3, 'custom size other than 1x1. 0x1dd1[1]=3 horizontal.');
          sizeNote = 'wrote 5x3 because selected size was ' + JSON.stringify(s);
          selected.size = sizeOf(ctx);
        } else sizeNote = 'selected size bytes already exceed 1';
      }
      await home(ctx, gate, 'z-' + zone.name + '-home');
      const edges = {};
      for (const edge of ['right', 'left', 'up', 'down']) {
        const index = nearIndex(edge, selected.step || [3, 3]);
        const seeded = await seedLive(ctx, gate, zone.name + '-' + edge + '-seed', index,
          'position seed near the ' + edge + ' edge for stock zone ' + zone.name + ' (' + zone.code + ').');
        const walk = await walkEdge(ctx, gate, zone.name + '-' + edge, edge === 'right' ? 'right' : edge);
        edges[edge] = { seed: index, seeded, walk };
        const stop = walk.stop;
        stdout('T34 stock ' + zone.name + ' ' + edge + ' seed ' + index + ' read ' + seeded.live + ' stop ' + (stop && stop.index) + ' c' + (stop && stop.col) + ' r' + (stop && stop.row) + '\n');
      }
      shot(ctx, 'stock-' + zone.name);
      zones.push({ zone, selected, sizeNote, edges });
      writeFileSync(join(outDir, 'edges.json'), JSON.stringify({ boot, zones }, null, 2) + '\n');
    } catch (e) {
      zones.push({ zone, error: String(e && e.stack || e) });
      stdout('T34 stock zone error ' + zone.name + ' ' + (e && e.message || e) + '\n');
      writeFileSync(join(outDir, 'edges.json'), JSON.stringify({ boot, zones }, null, 2) + '\n');
    }
  }
}

async function stockRest(ctx, gate, outDir) {
  await home(ctx, gate, 'pre');
  const boot = zoneInfo(ctx);
  shot(ctx, 'rest-boot');
  const edges = [];
  for (const zone of ZONES) {
    if (ctx.s.screen() === 'shooting') await press(ctx, gate, 'live-' + zone.name + '-open', 'up');
    if (zone.custom) {
      await setCell(gate, 'offer-c1-live', 0x5a11, 5, 1, 'zone cell 0x5a11[5]=1 while the direct screen is open, so the stock dial can select custom C1. One byte.');
    }
    const selected = await toZone(ctx, gate, 'live-' + zone.name, zone.code);
    selected.offer = cell(ctx, 0x5a11, 5);
    const walks = {};
    const cap = zone.custom ? 42 : 18;
    if (selected.reached) {
      for (const edge of ['left', 'down', 'right', 'up']) {
        const walk = await walkEdge(ctx, gate, 'live-' + zone.name + '-' + edge, edge, cap);
        walks[edge] = { stopped: walk.stopped, stop: walk.stop, n: walk.steps.length - 1, steps: walk.steps.map((s) => s.index), lastProbe: walk.stopProbe };
        stdout('T34 live ' + zone.name + ' ' + edge + ' stop ' + (walk.stop && walk.stop.index) + ' c' + (walk.stop && walk.stop.col) + ' r' + (walk.stop && walk.stop.row) + ' stopped ' + walk.stopped + '\n');
      }
    }
    shot(ctx, 'live-' + zone.name);
    edges.push({ zone, selected, walks });
    writeFileSync(join(outDir, 'live-edges.json'), JSON.stringify(edges, null, 2) + '\n');
  }
  const c1 = edges.find((e) => e.zone.custom);
  await setCell(gate, 'step-v', 0x5871, 0, 1, 'step cell 0x5871[0]=1 vertical. Unequal custom step 1 x 2 on C1.');
  await setCell(gate, 'step-h', 0x5871, 1, 2, 'step cell 0x5871[1]=2 horizontal. Unequal custom step 1 x 2 on C1.');
  const stepRead = stepOf(ctx);
  if (ctx.s.screen() === 'shooting') await press(ctx, gate, 'step-open', 'up');
  const moves = {};
  let prev = cell(ctx, 0x88b2, 0);
  for (const key of ['down', 'right', 'left', 'up']) {
    const probe = await press(ctx, gate, 'step-' + key, key);
    const now = cell(ctx, 0x88b2, 0);
    moves[key] = { before: place(prev), after: place(now), delta: now == null || prev == null ? null : now - prev, step: stepOf(ctx), probe, screen: ctx.s.screen() };
    stdout('T34 step ' + key + ' ' + prev + ' -> ' + now + ' d ' + (now - prev) + '\n');
    prev = now;
  }
  shot(ctx, 'step-c1');
  const single = await toZone(ctx, gate, 'portrait-single', 1);
  await home(ctx, gate, 'portrait-home');
  const singleStep = stepOf(ctx);
  watchUi = true;
  const poses = {};
  for (const pose of ['exif6', 'exif8']) {
    await setCell(gate, 'portrait-' + pose + '-live', 0x88b2, 0, 526, 'position seed 526 before the portrait free arrow. Not a pose write.');
    for (let i = 0; i < 6; i++) {
      await setCell(gate, 'portrait-' + pose + '-b' + i, 0x5962, i, 526, 'position seed 0x5962[' + i + ']=526 so the free arrow under pose ' + pose + ' shows which bank changes.');
    }
    const beforeBanks = banksOf(ctx);
    const beforeLive = cell(ctx, 0x88b2, 0);
    noteTrial({
      op: 'portrait-pose-' + pose, action: 'pose', pose, bytes: 14,
      destination: 'A0 at ASYNC_READ 0x6006f28e when the register is 0x20',
      reason: 'pose trial. Stand-in ' + pose + ' (EXIF ' + (pose === 'exif6' ? '6' : '8') + '). EMULATOR-ONLY. Role: behaviour.',
    });
    currentOp = 'portrait-pose-' + pose;
    await ctx.gate.perform({ id: 'portrait-pose-' + pose, action: 'pose', poseName: pose, idleMs: 600 });
    const posed = { poseWord: poseWord(ctx), link: [cell(ctx, 0x1db1, 0), cell(ctx, 0x1dc1, 0)], banks: banksOf(ctx), live: cell(ctx, 0x88b2, 0) };
    const probe = await press(ctx, gate, 'portrait-' + pose + '-right', 'right');
    const afterBanks = banksOf(ctx);
    const changed = [];
    const base = posed.banks || beforeBanks;
    for (let i = 0; i < 6; i++) if (afterBanks[i] !== base[i]) changed.push({ index: i, from: base[i], to: afterBanks[i] });
    poses[pose] = { beforeBanks, beforeLive, posed, afterBanks, changed, live: cell(ctx, 0x88b2, 0), probe, screen: ctx.s.screen(), step: stepOf(ctx) };
    stdout('T34 portrait ' + pose + ' word ' + posed.poseWord + ' changed ' + JSON.stringify(changed) + ' select ' + (probe && probe.select) + ' ui ' + JSON.stringify(probe && probe.ui) + '\n');
    shot(ctx, 'portrait-' + pose);
    await home(ctx, gate, 'portrait-' + pose + '-home');
  }
  writeFileSync(join(outDir, 'rest.json'), JSON.stringify({ boot, c1, stepRead, moves, single, singleStep, poses }, null, 2) + '\n');
}

function buildMirror(opts) {
  const m = new Array(71).fill(0xff);
  const put = (bank, pos) => {
    const o = 0x0a + 2 * bank;
    m[o] = pos & 0xff;
    m[o + 1] = (pos >> 8) & 0xff;
  };
  const zone = opts.zone;
  const positions = opts.positions || [opts.pos, opts.pos, opts.pos, opts.pos, opts.pos, opts.pos];
  for (let b = 0; b < 6; b++) m[b] = (opts.zones && opts.zones[b] != null) ? opts.zones[b] : zone;
  for (let b = 0; b < 6; b++) put(b, positions[b]);
  m[0x08] = opts.sizeByte == null ? 0 : opts.sizeByte;
  if (opts.dim) for (let i = 0; i < 10; i++) if (opts.dim[i] != null) m[0x16 + i] = opts.dim[i] & 0xff;
  m[0x20] = opts.kind == null ? 0 : opts.kind & 0xff;
  const cur = opts.current == null ? positions[0] : opts.current;
  m[0x22] = cur & 0xff;
  m[0x23] = (cur >> 8) & 0xff;
  if (opts.step) for (let i = 0; i < opts.step.length; i++) m[0x37 + i] = opts.step[i] & 0xff;
  return m;
}

async function holdWalk(ctx, gate, tag, key, max) {
  const rows = [];
  const read = () => {
    const m = mirrorBytes(ctx);
    const cons = consumerOf(ctx);
    return { mirror0: bankPos(m, 0), banks: [0, 1, 2, 3, 4, 5].map((b) => bankPos(m, b)), consumer: consPos(cons), cons, owner: u8(ctx, OWNER), screen: ctx.s.screen(), live: cell(ctx, 0x88b2, 0), pose: poseWord(ctx) };
  };
  await ctx.gate.perform({ id: tag + '-afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  rows.push({ i: 'held', ...read() });
  let prev = rows[0].mirror0;
  for (let i = 0; i < max; i++) {
    await press(ctx, gate, tag + '-' + i, key);
    const row = { i, ...read() };
    rows.push(row);
    if (row.mirror0 === prev) break;
    prev = row.mirror0;
  }
  await ctx.gate.perform({ id: tag + '-afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  rows.push({ i: 'up', ...read() });
  return rows;
}

async function stockStep(ctx, gate, outDir) {
  await home(ctx, gate, 'pre');
  const boot = zoneInfo(ctx);
  shot(ctx, 'step-boot');
  await setCell(gate, 'axis-v', 0x5871, 0, 1, 'step cell 0x5871[0]=1 vertical, set on the shooting screen before the direct editor opens.');
  await setCell(gate, 'axis-h', 0x5871, 1, 2, 'step cell 0x5871[1]=2 horizontal. Unequal step 1 x 2. Labelled trial write.');
  if (ctx.s.screen() === 'shooting') await press(ctx, gate, 'axis-open', 'up');
  const opened = zoneInfo(ctx);
  const axes = {};
  let prev = cell(ctx, 0x88b2, 0);
  for (const key of ['right', 'left', 'up', 'down']) {
    const probe = await press(ctx, gate, 'axis-' + key, key);
    const now = cell(ctx, 0x88b2, 0);
    axes[key] = { before: place(prev), after: place(now), delta: now == null || prev == null ? null : now - prev, step: stepOf(ctx), probe, screen: ctx.s.screen() };
    stdout('T34 axis ' + key + ' ' + prev + ' -> ' + now + ' d ' + (now - prev) + ' step ' + stepOf(ctx) + '\n');
    prev = now;
  }
  await home(ctx, gate, 'inset-home');
  await setCell(gate, 'inset-v', 0x5871, 0, 1, 'step cell 0x5871[0]=1 so a free arrow can reach row 0 and row 26.');
  await setCell(gate, 'inset-h', 0x5871, 1, 1, 'step cell 0x5871[1]=1 so a free arrow can reach column 0 and column 38.');
  if (ctx.s.screen() === 'shooting') await press(ctx, gate, 'inset-open', 'up');
  const insetOpen = zoneInfo(ctx);
  const inset = {};
  for (const edge of ['right', 'up', 'left', 'down']) {
    const walk = await walkEdge(ctx, gate, 'inset-' + edge, edge, 42);
    inset[edge] = { stopped: walk.stopped, stop: walk.stop, n: walk.steps.length - 1, steps: walk.steps.map((s) => s.index), rewrites: walk.rewrites, lastProbe: walk.stopProbe };
    stdout('T34 inset ' + edge + ' stop ' + (walk.stop && walk.stop.index) + ' c' + (walk.stop && walk.stop.col) + ' r' + (walk.stop && walk.stop.row) + ' stopped ' + walk.stopped + ' rewrites ' + walk.rewrites.length + '\n');
  }
  await home(ctx, gate, 'c1-home');
  await setCell(gate, 'offer-c1-shoot', 0x5a11, 5, 1, 'zone cell 0x5a11[5]=1 on the shooting screen, before the direct screen opens.');
  if (ctx.s.screen() === 'shooting') await press(ctx, gate, 'c1-open', 'up');
  const dials = [];
  let z = cell(ctx, 0x99a1, 0);
  dials.push(z);
  let n = 0;
  while (n < 16 && z !== 6) {
    await dial(gate, 'c1-dial-' + n);
    n += 1;
    z = cell(ctx, 0x99a1, 0);
    dials.push(z);
  }
  let selected = zoneInfo(ctx);
  selected.dials = dials;
  selected.reached = z === 6;
  stdout('T34 c1 dials ' + JSON.stringify(dials) + ' step ' + selected.step + ' kind ' + selected.kind + '\n');
  let zoneWrite = null;
  if (z !== 6) {
    await setCell(gate, 'c1-zone', 0x99a1, 0, 6, 'labelled trial write of live zone 0x99a1[0]=6. The stock dial did not reach zone 6.');
    selected = zoneInfo(ctx);
    selected.reached = selected.zone0 === 6;
    zoneWrite = selected.zone0;
    stdout('T34 c1 zone-write got ' + selected.zone0 + ' step ' + selected.step + ' kind ' + selected.kind + '\n');
  }
  const walks = {};
  if (selected.zone0 === 6 || selected.reached) {
    if (ctx.s.screen() === 'shooting') await press(ctx, gate, 'c1-reopen', 'up');
    for (const edge of ['left', 'down', 'right', 'up']) {
      const walk = await walkEdge(ctx, gate, 'c1-' + edge, edge, 42);
      walks[edge] = { stopped: walk.stopped, stop: walk.stop, n: walk.steps.length - 1, steps: walk.steps.map((s) => s.index), rewrites: walk.rewrites, lastProbe: walk.stopProbe };
      stdout('T34 c1 ' + edge + ' stop ' + (walk.stop && walk.stop.index) + ' c' + (walk.stop && walk.stop.col) + ' r' + (walk.stop && walk.stop.row) + ' stopped ' + walk.stopped + ' rewrites ' + walk.rewrites.length + '\n');
    }
  }
  shot(ctx, 'c1');
  const end = zoneInfo(ctx);
  writeFileSync(join(outDir, 'step.json'), JSON.stringify({ boot, opened, axes, insetOpen, inset, selected, zoneWrite, walks, end }, null, 2) + '\n');
}

async function candEdges(ctx, gate, outDir) {
  await home(ctx, gate, 'pre');
  const boot = zoneInfo(ctx);
  shot(ctx, 'cand-boot');
  const zones = [];
  for (const zone of ZONES) {
    try {
      if (zone.custom) {
        await setCell(gate, 'cand-offer-c1', 0x5a11, 5, 1, 'zone cell 0x5a11[5]=1 so the stock dial selects C1 and the live step is C1\'s. One byte.');
      }
      const selected = await toZone(ctx, gate, 'cand-z-' + zone.name, zone.code);
      await home(ctx, gate, 'cand-z-' + zone.name + '-home');
      const edges = {};
      for (const edge of ['right', 'left', 'up', 'down']) {
        const index = nearIndex(edge, selected.step || [3, 3]);
        const mirror = buildMirror({ zone: zone.code, pos: index, kind: selected.kind, dim: selected.size, sizeByte: 0 });
        writeMirrorBytes(ctx, mirror);
        noteTrial({
          op: 'mirror-' + zone.name + '-' + edge, action: 'mirror', address: '0xa031eeb0 (+alias 0x6031eeb0)', bytes: 71,
          value: 'AF-ON zone ' + zone.name + ' code ' + zone.code + ' at banks 0-5, position ' + index + ' near the ' + edge + ' edge, kind ' + selected.kind,
          reason: 'mirror seed. AF-ON zone for the quick-move edge, same zone code as the standard zone just selected so the live step matches. Labelled.',
        });
        const readBack = bankPos(mirrorBytes(ctx), 0);
        const rows = await holdWalk(ctx, gate, zone.name + '-' + edge, edge, 8);
        const moved = rows.filter((r) => typeof r.i === 'number');
        const stop = moved.length ? moved[moved.length - 1].mirror0 : rows[0].mirror0;
        edges[edge] = { seed: index, readBack, rows, stop: place(stop) };
        stdout('T34 cand ' + zone.name + ' ' + edge + ' seed ' + index + ' stop ' + stop + '\n');
        await home(ctx, gate, zone.name + '-' + edge + '-home');
      }
      shot(ctx, 'cand-' + zone.name);
      zones.push({ zone, selected, edges });
      writeFileSync(join(outDir, 'edges.json'), JSON.stringify({ boot, zones }, null, 2) + '\n');
    } catch (e) {
      zones.push({ zone, error: String(e && e.stack || e) });
      stdout('T34 cand zone error ' + zone.name + ' ' + (e && e.message || e) + '\n');
      writeFileSync(join(outDir, 'edges.json'), JSON.stringify({ boot, zones }, null, 2) + '\n');
    }
  }
}

async function candRest(ctx, gate, outDir) {
  await home(ctx, gate, 'pre');
  const boot = zoneInfo(ctx);
  const standard = await toZone(ctx, gate, 'std-single', 1);
  await home(ctx, gate, 'std-home');
  const stdInfo = zoneInfo(ctx);
  const center = 526;
  const mirror = buildMirror({
    zone: 6, pos: center, kind: 7, dim: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], sizeByte: 0,
    step: [1, 2, 1, 2, 1, 2, 1, 2],
  });
  writeMirrorBytes(ctx, mirror);
  noteTrial({
    op: 'mirror-step', action: 'mirror', address: '0xa031eeb0 (+alias 0x6031eeb0)', bytes: 71,
    value: 'AF-ON zone C1 (6), kind 7, dim 3x3, profile step bytes 1,2 repeated at 0x37, position 526. Standard zone stays Single.',
    reason: 'mirror seed for the unequal-step comparison. The profile step bytes are labelled. The live step is the standard zone\'s and is not written here.',
  });
  const stepMoves = {};
  for (const key of ['right', 'up']) {
    const m2 = buildMirror({
      zone: 6, pos: center, kind: 7, dim: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], sizeByte: 0,
      step: [1, 2, 1, 2, 1, 2, 1, 2],
    });
    writeMirrorBytes(ctx, m2);
    noteTrial({
      op: 'mirror-step-' + key, action: 'mirror', address: '0xa031eeb0 (+alias)', bytes: 71,
      value: 'AF-ON C1 position re-seeded to 526 before one held ' + key,
      reason: 'mirror seed. Resets the AF-ON point so each axis starts at the centre. Zone C1, standard zone left as selected.',
    });
    const rows = await holdWalk(ctx, gate, 'qm-step-' + key, key, 1);
    stepMoves[key] = { rows, liveStep: stepOf(ctx), standard: zoneInfo(ctx) };
    const a = rows[0] && rows[0].mirror0;
    const b = rows[1] && rows[1].mirror0;
    stdout('T34 qm-step ' + key + ' ' + a + ' -> ' + b + ' liveStep ' + stepOf(ctx) + '\n');
    await home(ctx, gate, 'qm-step-' + key + '-home');
  }
  await setCell(gate, 'qm-inset-v', 0x5871, 0, 1, 'step cell 0x5871[0]=1. Labelled, so quick move can be walked onto row 0.');
  await setCell(gate, 'qm-inset-h', 0x5871, 1, 1, 'step cell 0x5871[1]=1. Labelled, so quick move can be walked onto column 0.');
  const insetSeeds = { up: 2 * 39 + 19, left: 13 * 39 + 2, down: 24 * 39 + 19, right: 13 * 39 + 36 };
  const inset = {};
  for (const edge of ['up', 'left', 'down', 'right']) {
    const index = insetSeeds[edge];
    const m = buildMirror({ zone: 1, pos: index, kind: 0, dim: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], sizeByte: 0 });
    writeMirrorBytes(ctx, m);
    noteTrial({
      op: 'mirror-inset-' + edge, action: 'mirror', address: '0xa031eeb0 (+alias 0x6031eeb0)', bytes: 71,
      value: 'AF-ON zone Single, position ' + index + ' two cells inside the outer ring, toward the ' + edge + ' edge',
      reason: 'mirror seed. Live step is 1,1. Compares the quick-move stop with the stock inset.',
    });
    const rows = await holdWalk(ctx, gate, 'qm-inset-' + edge, edge, 6);
    const moved = rows.filter((r) => typeof r.i === 'number');
    const stop = moved.length ? moved[moved.length - 1].mirror0 : rows[0].mirror0;
    inset[edge] = { seed: index, stop: place(stop), rows };
    stdout('T34 qm-inset ' + edge + ' seed ' + index + ' stop ' + stop + '\n');
    await home(ctx, gate, 'qm-inset-' + edge + '-home');
  }
  watchUi = true;
  const poses = {};
  const posePos = { exif6: [400, 500, 600, 700, 800, 900], exif8: [410, 510, 610, 710, 810, 910] };
  for (const pose of ['exif6', 'exif8']) {
    const positions = posePos[pose];
    const pm = buildMirror({
      zone: 1, positions, kind: 0, current: positions[0], zones: [1, 1, 1, 1, 1, 1],
    });
    writeMirrorBytes(ctx, pm);
    noteTrial({
      op: 'mirror-portrait-' + pose, action: 'mirror', address: '0xa031eeb0 (+alias)', bytes: 71,
      value: 'AF-ON zone Single at every bank, distinct positions ' + positions.join(',') + ' for banks 0..5',
      reason: 'mirror seed. Distinct saved positions so the published AF-ON point identifies bank() under pose ' + pose + '.',
    });
    noteTrial({
      op: 'qm-pose-' + pose, action: 'pose', pose, bytes: 14,
      destination: 'A0 at ASYNC_READ 0x6006f28e when the register is 0x20',
      reason: 'pose trial. Stand-in ' + pose + ' (EXIF ' + (pose === 'exif6' ? '6' : '8') + ') before quick move. EMULATOR-ONLY. Role: behaviour.',
    });
    await ctx.gate.perform({ id: 'qm-pose-' + pose, action: 'pose', poseName: pose, idleMs: 600 });
    const posed = { poseWord: poseWord(ctx), link: [cell(ctx, 0x1db1, 0), cell(ctx, 0x1dc1, 0)] };
    const rows = await holdWalk(ctx, gate, 'qm-portrait-' + pose, 'right', 1);
    const after = mirrorBytes(ctx);
    const afterBanks = [0, 1, 2, 3, 4, 5].map((b) => bankPos(after, b));
    const changed = [];
    for (let i = 0; i < 6; i++) if (afterBanks[i] !== positions[i]) changed.push({ index: i, from: positions[i], to: afterBanks[i] });
    poses[pose] = { positions, posed, rows, afterBanks, changed };
    stdout('T34 qm portrait ' + pose + ' word ' + posed.poseWord + ' consumer ' + (rows[0] && rows[0].consumer) + ' changed ' + JSON.stringify(changed) + '\n');
    shot(ctx, 'qm-portrait-' + pose);
    await home(ctx, gate, 'qm-portrait-' + pose + '-home');
  }
  writeFileSync(join(outDir, 'rest.json'), JSON.stringify({ boot, standard, stdInfo, stepMoves, inset, poses }, null, 2) + '\n');
}

async function openOne(job) {
  const outDir = join(OUT, capId + '-' + which);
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
    appendFileSync(join(CMD, 'starts.log'), capId + ' ' + which + ' ' + bodyName + '\n');
    result = await runZone({
      checkout: 'om-emu',
      outDir,
      outPath: join(outDir, 'session.jsonl'),
      tag: 't34-' + capId + '-' + which,
      candidate: spec.image === 'candidate',
      help: !!spec.help,
      rowLabel: !!spec.rowLabel,
      fatalShots: false,
      overlayCsv: spec.overlay || undefined,
      explanation: spec.explanation,
      change: spec.change,
      saveWitness: false,
      async drive(ctx) {
        installProbes(ctx, bodyName === 'rest');
        try {
          ctx.s.switch_input('still_movie', 2);
          ctx.s.switch_input('mode_dial', 2);
          ctx.s.camapp.pump();
          ctx.idle(700);
          stdout('T34 switches ' + JSON.stringify(ctx.s.positions()) + '\n');
        } catch (e) { stdout('T34 switch-error ' + (e && e.message || e) + '\n'); }
        await driveSession(ctx, spec, async ({ gate, observe }) => {
          ctx.gate = gate;
          noteTrial({
            op: 'pose-injection',
            site: '0x6006f28e ASYNC_READ and 0x6006f3a5 SYNC_READ',
            bytes: '14 at ASYNC_READ (the landscape sample when D1 low byte is 0x20, otherwise 14 zero bytes); up to 16 at SYNC_READ',
            destination: 'the firmware buffer in A0 at that call',
            reason: 'Inherited zone pose path. real_v24 constructionOf sets pose for every non-display role, and attachPose writes these buffers. EMULATOR-ONLY. Role: behaviour.',
          });
          for (const op of spec.ops) {
            currentOp = op.id;
            record = false;
            labelBoot(op);
            await gate.perform(op, op.value);
          }
          await job.body(ctx, gate, outDir, observe);
        }, env);
      },
    });
  } catch (e) {
    failed = String(e && e.stack || e);
    stderr(failed + '\n');
  }
  const summary = { id: which, body: bodyName, ok: !!(result && result.ok) && !failed, failed: failed || (result && result.failed) || null, ms: Date.now() - t0 };
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  writeFileSync(join(outDir, 'trial-writes.json'), JSON.stringify(trialWrites, null, 2) + '\n');
  writeFileSync(join(outDir, 'probes.json'), JSON.stringify(probeLog, null, 2) + '\n');
  writeFileSync(join(outDir, 'shots.json'), JSON.stringify(shots, null, 2) + '\n');
  stdout('T34 summary ' + JSON.stringify(summary) + '\n');
  return summary;
}

const boot = bootOf();
const common = { kind: 'zone', ops: boot, persist: false };
const spec = which === 'stock'
  ? {
      ...common, help: false, rowLabel: false, id: 't34-stock', hooks: false, image: 'stock', overlay: null,
      explanation: 'T34 stock measurement. Passthrough probes on the bound, custom-adjust and bank selector. EMULATOR-ONLY. Role: behaviour.',
      change: 'none',
    }
  : {
      ...common, help: false, rowLabel: false, id: 't34-cand', hooks: true, image: 'candidate', overlay: T8_OVERLAY,
      explanation: 'T34 quick-move measurement. afon_hooks_v14 replaced by the resolver with the unchanged afon_hooks_qm.mjs. EMULATOR-ONLY. Role: behaviour.',
      change: 'EMULATOR-ONLY combined AF-ON hook: the QM prototype (afon_hooks_qm.mjs), substituted for afon_hooks_v14 by the module resolver. Role: behaviour.',
    };

async function stockUnequal(ctx, gate, outDir) {
  await home(ctx, gate, 'pre');
  await setCell(gate, 'offer-c1', 0x5a11, 5, 1, 'zone cell 0x5a11[5]=1 on the shooting screen, so the next direct-screen dial can select C1.');
  if (ctx.s.screen() === 'shooting') await press(ctx, gate, 'c1-open', 'up');
  const dials = [cell(ctx, 0x99a1, 0)];
  let n = 0;
  while (n < 8 && dials[dials.length - 1] !== 6) {
    await dial(gate, 'c1-dial-' + n);
    n += 1;
    dials.push(cell(ctx, 0x99a1, 0));
  }
  const onC1 = zoneInfo(ctx);
  const native = {};
  let prev = cell(ctx, 0x88b2, 0);
  for (const key of ['right', 'up']) {
    const probe = await press(ctx, gate, 'native-' + key, key);
    const now = cell(ctx, 0x88b2, 0);
    native[key] = { before: place(prev), after: place(now), delta: now - prev, step: stepOf(ctx), probe };
    stdout('T34 native ' + key + ' ' + prev + ' -> ' + now + ' d ' + (now - prev) + '\n');
    prev = now;
  }
  await setCell(gate, 'uneq-v', 0x5871, 0, 1, 'step cell 0x5871[0]=1 vertical, written while C1 is the selected zone.');
  await setCell(gate, 'uneq-h', 0x5871, 1, 2, 'step cell 0x5871[1]=2 horizontal. Unequal custom step 1 x 2 on C1. Labelled trial write.');
  const stepRead = stepOf(ctx);
  const unequal = {};
  for (const key of ['right', 'left', 'up', 'down']) {
    const probe = await press(ctx, gate, 'uneq-' + key, key);
    const now = cell(ctx, 0x88b2, 0);
    unequal[key] = { before: place(prev), after: place(now), delta: now - prev, step: stepOf(ctx), probe };
    stdout('T34 unequal ' + key + ' ' + prev + ' -> ' + now + ' d ' + (now - prev) + ' step ' + stepOf(ctx) + '\n');
    prev = now;
  }
  writeFileSync(join(outDir, 'unequal.json'), JSON.stringify({ dials, onC1, native, stepRead, unequal, end: zoneInfo(ctx) }, null, 2) + '\n');
}

async function candBank(ctx, gate, outDir, observe) {
  await home(ctx, gate, 'pre');
  const before = { link: [cell(ctx, 0x1db1, 0), cell(ctx, 0x1dc1, 0)], pose: poseWord(ctx), step: stepOf(ctx) };
  let refreshed = false;
  if (observe && observe.hooksRefresh) {
    observe.hooksRefresh();
    refreshed = true;
  }
  noteTrial({
    op: 'hooks-refresh', action: 'refresh', bytes: 0,
    destination: 'the prototype link cache (link.area, link.pos)',
    reason: 'Calls the hook refresh so bank() re-reads 0x1db1 and 0x1dc1. No image bytes are written. The q04 portrait did not call this.',
  });
  const poses = {};
  const posePos = { exif6: [400, 500, 600, 700, 800, 900], exif8: [410, 510, 610, 710, 810, 910] };
  for (const pose of ['exif6', 'exif8']) {
    const positions = posePos[pose];
    writeMirrorBytes(ctx, buildMirror({ zone: 1, positions, kind: 0, current: positions[0], zones: [1, 1, 1, 1, 1, 1] }));
    noteTrial({
      op: 'mirror-bank-' + pose, action: 'mirror', address: '0xa031eeb0 (+alias 0x6031eeb0)', bytes: 71,
      value: 'distinct bank positions ' + positions.join(','),
      reason: 'mirror seed after refresh, so the moved bank identifies bank() under pose ' + pose + '.',
    });
    noteTrial({
      op: 'pose-' + pose, action: 'pose', pose, bytes: 14,
      destination: 'A0 at ASYNC_READ 0x6006f28e when the register is 0x20',
      reason: 'pose trial. Stand-in ' + pose + '. EMULATOR-ONLY. Role: behaviour.',
    });
    await ctx.gate.perform({ id: 'pose-' + pose, action: 'pose', poseName: pose, idleMs: 600 });
    const posed = { poseWord: poseWord(ctx), link: [cell(ctx, 0x1db1, 0), cell(ctx, 0x1dc1, 0)] };
    const rows = await holdWalk(ctx, gate, 'bank-' + pose, 'right', 1);
    const after = [0, 1, 2, 3, 4, 5].map((b) => bankPos(mirrorBytes(ctx), b));
    const changed = [];
    for (let i = 0; i < 6; i++) if (after[i] !== positions[i]) changed.push({ index: i, from: positions[i], to: after[i] });
    poses[pose] = { positions, posed, rows, after, changed };
    stdout('T34 bank ' + pose + ' word ' + posed.poseWord + ' holdPose ' + (rows[1] && rows[1].pose) + ' changed ' + JSON.stringify(changed) + ' consumer ' + (rows[1] && rows[1].consumer) + '\n');
    await home(ctx, gate, 'bank-' + pose + '-home');
  }
  writeFileSync(join(outDir, 'bank.json'), JSON.stringify({ before, refreshed, poses }, null, 2) + '\n');
}

const bodies = {
  edges: which === 'stock' ? stockEdges : candEdges,
  rest: which === 'stock' ? stockRest : candRest,
  step: stockStep,
  more: which === 'stock' ? stockUnequal : candBank,
};
const summary = await openOne({ spec, body: bodies[bodyName] });
if (!summary.ok) process.exitCode = 1;
