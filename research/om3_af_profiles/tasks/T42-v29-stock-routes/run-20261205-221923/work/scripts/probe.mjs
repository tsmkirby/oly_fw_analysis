// T42 stock routes, consumer layout, T33 skip, Position Link highlight.
// EMULATOR-ONLY. Writes only under work/. The v29 session and hook stay in ref.
import { mkdirSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const mode = process.argv[2];
const arm = process.argv[3];
const id = process.argv[4];
const usage = 'usage: node26 work/scripts/probe.mjs stock|smoke|cedge <b1|b2> | skip cand|stock <id> | link <b1|b2>';
if (mode === 'stock' || mode === 'smoke' || mode === 'link' || mode === 'cedge') {
  if (!arm) { console.error(usage); process.exit(2); }
} else if (mode === 'skip') {
  if (!['cand', 'stock'].includes(arm) || !id) { console.error(usage); process.exit(2); }
} else {
  console.error(usage);
  process.exit(2);
}

const loaded = [];
const RESEARCH = 'file:///C:/Dev/OM3-research/';
const refHref = pathToFileURL(resolve('ref')).href.replace(/\/?$/, '/');
const v15 = pathToFileURL(resolve('ref/tasks/T30-v29-harness/v29/afon_hooks_v15.mjs')).href;
const sessionHref = pathToFileURL(resolve('ref/tasks/T30-v29-harness/v29/session_v6.mjs')).href;
function rewrite(url) {
  const lower = url.toLowerCase();
  const marker = '/run-20261129-113702/ref/';
  const at = lower.indexOf(marker);
  if (at >= 0) return refHref + decodeURIComponent(url.slice(at + marker.length));
  if (lower.startsWith(RESEARCH.toLowerCase())) return refHref + url.slice(RESEARCH.length);
  if (lower.endsWith('/afon_hooks_v14.mjs')) return v15;
  return null;
}
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
      let url = null;
      try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
      const next = url && rewrite(url);
      if (next) return nextResolve(next, context);
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    loaded.push(url);
    return nextLoad(url, context);
  },
});

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const { runZone } = await import(sessionHref);
const { installCombined, readGetter, setKey, writeMirrorBytes } = await import(v15);
const { runtime } = await import(pathToFileURL(resolve('om-emu/emu/src/lab/hle.mjs')).href);
const modelMod = await import(pathToFileURL(resolve('om-emu/emu/src/fw/model.mjs')).href);
const menuMod = await import(pathToFileURL(resolve('om-emu/emu/src/lab/menu.mjs')).href);

const T8_OVERLAY = 'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv';
const bootId = mode === 'skip' ? id : arm;
const outDir = resolve('work/out/' + mode + '/' + (mode === 'skip' ? arm + '-' : '') + bootId);
mkdirSync(outDir, { recursive: true });
const summary = { mode, arm: mode === 'skip' ? arm : 'stock', id: bootId, steps: [] };
const flush = () => writeFileSync(resolve(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
const note = (step, extra) => {
  summary.steps.push({ ...extra, step });
  const brief = extra && extra.screen ? extra.screen : '';
  console.log('NOTE ' + step + (brief ? ' ' + brief : ''));
  flush();
};

const CONSUMER = 0xa33ca384;
const HALF = 0xa33f2ce0;
const DIRTY = 0xa33f2cea;
const EXT = 0xa031eeb0;
const OWNER = 0xa031ed04;
const DAT_PRODUCER = 0x62b7f9b8;
const FUN_PRODUCER = 0x61086a44;
const FUN_MODE = 0x610b43f9;
const MODE_CALL = 0x610a2553;
const WRITER = 0x609b3c79;
const ACCESSOR = 0x609b3bb2;
const COPY = 0x60903e55;
const CONSUMER_FILL = 0x608fe2f5;
const SETTER = 0x60063431;
const COLS = 39;

const hits = [];
function pushHit(row) {
  if (hits.length < 5000) hits.push(row);
}
function markHits() { return hits.length; }
function since(mark) { return hits.slice(mark); }

function safe(fn, fallback) {
  try { return fn(); } catch (e) { return fallback === undefined ? String(e && e.message || e).split('\n')[0] : fallback; }
}
function hx(v) { return (v === null || v === undefined) ? null : '0x' + (v >>> 0).toString(16); }
function cell(ctx, key, index) {
  return safe(() => readGetter(ctx, key, index) & 0xffff, null);
}
function raw(ctx, addr, n) {
  return safe(() => Array.from(ctx.l.sim.read(addr, n)), null);
}
function u16(b, i) { return b[i] | (b[i + 1] << 8); }
function decode10(b) {
  if (!b || b.length < 10) return null;
  const pos = u16(b, 0);
  return {
    pos, col: pos % COLS, row: Math.floor(pos / COLS),
    kind: b[2], sizeKey: b[3], vert: u16(b, 4), horiz: u16(b, 6), pri: b[8], plus9: b[9],
  };
}
function place(index) {
  if (typeof index !== 'number') return null;
  return { index, col: index % COLS, row: Math.floor(index / COLS) };
}
function snap(ctx) {
  const consumer = raw(ctx, CONSUMER, 10);
  const half = raw(ctx, HALF, 10);
  const pos = cell(ctx, 0x88b2, 0);
  return {
    screen: safe(() => ctx.s.screen(), null),
    dirty: raw(ctx, DIRTY, 1),
    consumer: decode10(consumer),
    consumerRaw: consumer,
    half: decode10(half),
    halfRaw: half,
    zone: cell(ctx, 0x99a1, 0),
    kind: cell(ctx, 0x84d1, 0),
    pos: place(pos),
    saved: [0, 1, 2, 3, 4, 5].map((i) => cell(ctx, 0x5962, i)),
    stepPair: [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)],
    sizeKey: cell(ctx, 0x9a41, 0),
    dim: [cell(ctx, 0x1dd1, 0), cell(ctx, 0x1dd1, 1)],
    pri: cell(ctx, 0x1df1, 0),
    plus9: cell(ctx, 0x1e01, 0),
    avail: [5, 6, 7, 8].map((i) => cell(ctx, 0x5a11, i)),
    work1338: cell(ctx, 0x8b54, 1338),
    de1: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => cell(ctx, 0x1de1, i)),
  };
}
function tally(rows) {
  const by = {};
  const setters = [];
  for (const h of rows) {
    by[h.name] = (by[h.name] || 0) + 1;
    if (h.name === 'setter' && setters.length < 60) {
      setters.push({ key: hx(h.key), index: h.index, value: h.value, mdr: hx(h.mdr) });
    }
  }
  return { n: rows.length, by, setters };
}
function callSaved(ctx, fn) {
  const saved = ctx.l.sim.registers();
  try { return fn(); } finally { ctx.l.sim.reset(saved); }
}
function watch(ctx, imageAddr, name, fn) {
  const disasm = ctx.native(imageAddr);
  const prev = ctx.l.hooks.get(runtime(disasm));
  const body = (r) => { try { fn(r); } catch { /* read only */ } };
  if (prev) ctx.l.wrap(disasm, (prevStub) => (hle, r) => { body(r); prevStub(hle, r); }, name);
  else ctx.l.observe(disasm, (_lab, r) => body(r), 'obs-' + name);
}
function installWatches(ctx) {
  const named = [
    [WRITER, 'writer'],
    [ACCESSOR, 'accessor'],
    [COPY, 'copy'],
    [CONSUMER_FILL, 'fill608fe2f5'],
    [FUN_PRODUCER, '61086a44'],
    [FUN_MODE, '610b43f9'],
    [MODE_CALL, 'call610a2553'],
  ];
  for (const [addr, name] of named) {
    watch(ctx, addr, name, (r) => {
      pushHit({ name, mdr: r.mdr >>> 0, d0: r.d0 >>> 0 });
    });
  }
  watch(ctx, SETTER, 'setter', (r) => {
    pushHit({ name: 'setter', key: r.d0 & 0xffff, index: r.d1 >>> 0, value: r.a1 >>> 0, mdr: r.mdr >>> 0 });
  });
}
function bring(ctx) {
  const brought = ctx.bringUp();
  ctx.s.switch_input('lever', 1);
  ctx.s.camapp.pump();
  ctx.idle(400);
  const argument = ctx.l.call(ctx.native(0x604050e5), { d0: 289, d1: 0 }, null, null, 200000).d0 >>> 0;
  const api = modelMod.A(0x50ac4afe);
  ctx.l.call(api, { d0: 289, d1: argument }, null, null, 200000);
  ctx.l.call(api, { d0: 1712, d1: 0 }, null, null, 200000);
  ctx.idle(300);
  return { brought, argument: hx(argument), screen: ctx.s.screen() };
}
function home(ctx) {
  if (ctx.s.screen() === 'direct') ctx.press('ok');
  let screen = ctx.s.screen();
  let n = 0;
  while (n < 8 && screen !== 'shooting') {
    ctx.press('menu');
    n += 1;
    screen = ctx.s.screen();
  }
  return { n, screen };
}
function openDirect(ctx) {
  const before = ctx.s.screen();
  if (before !== 'direct') ctx.press('up');
  let screen = ctx.s.screen();
  if (screen !== 'direct') ctx.press('right');
  screen = ctx.s.screen();
  return { before, screen };
}
function dial(ctx, dir) {
  ctx.s.dial_input('main', dir);
  ctx.s.camapp.pump();
  ctx.idle(280);
  return cell(ctx, 0x99a1, 0);
}
function toZone(ctx, code) {
  const trace = [];
  let z = cell(ctx, 0x99a1, 0);
  const start = z;
  trace.push(z);
  for (let i = 0; i < 16 && z !== code; i++) {
    z = dial(ctx, 1);
    trace.push(z);
    if (i > 0 && z === start) break;
  }
  return { want: code, got: z, reached: z === code, trace };
}
function s1(ctx) {
  const mark = markHits();
  const before = snap(ctx);
  ctx.key('s1', 'down');
  ctx.idle(400);
  const down = snap(ctx);
  ctx.key('s1', 'up');
  ctx.idle(400);
  let settle = null;
  try { ctx.s.settle('t42-s1'); settle = 'ok'; } catch (e) { settle = String(e && e.message || e).split('\n')[0]; }
  const up = snap(ctx);
  return { before, down, up, settle, hits: tally(since(mark)) };
}
function publish(ctx, tag) {
  const inEditor = snap(ctx);
  if (ctx.s.screen() === 'direct') ctx.press('ok');
  const afterOk = snap(ctx);
  const left = home(ctx);
  const shot = s1(ctx);
  const produced = refreshRecord(ctx);
  note(tag, { inEditor, afterOk, left, s1: shot, produced });
  return shot;
}
function refreshRecord(ctx) {
  const before = snap(ctx);
  let call = 'copy';
  let error = null;
  try {
    callSaved(ctx, () => ctx.l.call(ctx.native(COPY), { a0: CONSUMER }, null, [0x20, 8], 200000));
  } catch (e) {
    error = String(e && e.message || e).split('\n')[0];
    try {
      callSaved(ctx, () => ctx.l.call(ctx.native(COPY), { a0: CONSUMER }, null, null, 200000));
      call = 'copy-autoframe';
      error = null;
    } catch (e2) {
      call = 'failed';
      error = String(e2 && e2.message || e2).split('\n')[0];
    }
  }
  const after = snap(ctx);
  return {
    call, error,
    before: { consumer: before.consumer, half: before.half, dirty: before.dirty },
    after: {
      consumer: after.consumer, half: after.half, dirty: after.dirty,
      zone: after.zone, kind: after.kind, pos: after.pos, dim: after.dim,
      sizeKey: after.sizeKey, pri: after.pri, plus9: after.plus9, stepPair: after.stepPair,
    },
  };
}
function moves(ctx, keys) {
  const path = [place(cell(ctx, 0x88b2, 0))];
  for (const key of keys) {
    ctx.press(key);
    path.push(place(cell(ctx, 0x88b2, 0)));
  }
  return path;
}
function walkUntilStop(ctx, key, max) {
  const steps = [place(cell(ctx, 0x88b2, 0))];
  for (let i = 0; i < max; i++) {
    ctx.press(key);
    const now = place(cell(ctx, 0x88b2, 0));
    steps.push(now);
    if (now && steps[steps.length - 2] && now.index === steps[steps.length - 2].index) break;
  }
  const distinct = [];
  for (const s of steps) if (s && (!distinct.length || distinct[distinct.length - 1].index !== s.index)) distinct.push(s);
  return {
    steps,
    start: distinct.length >= 2 ? distinct[distinct.length - 2] : distinct[0] || null,
    stop: distinct.length ? distinct[distinct.length - 1] : null,
    stopped: steps.length >= 2 && steps[steps.length - 1] && steps[steps.length - 2] && steps[steps.length - 1].index === steps[steps.length - 2].index,
  };
}

const LAYOUT = [
  { name: 'Single', code: 1 },
  { name: 'Small', code: 2 },
  { name: 'Mid', code: 5 },
  { name: 'C1', code: 6 },
];
const EDGES = [
  { name: 'Single', code: 1 },
  { name: 'Small', code: 2 },
  { name: 'Cross', code: 3 },
  { name: 'Mid', code: 5 },
  { name: 'Large', code: 10 },
  { name: 'C1', code: 6 },
  { name: 'C2', code: 7 },
  { name: 'C3', code: 8 },
  { name: 'C4', code: 9 },
];

function cycle(ctx, tag) {
  const opened = openDirect(ctx);
  const trace = [cell(ctx, 0x99a1, 0)];
  const rows = [snap(ctx)];
  for (let i = 0; i < 14; i++) {
    const z = dial(ctx, 1);
    trace.push(z);
    rows.push({ zone: z, kind: cell(ctx, 0x84d1, 0), step: [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)], pos: place(cell(ctx, 0x88b2, 0)), dim: [cell(ctx, 0x1dd1, 0), cell(ctx, 0x1dd1, 1)] });
    if (i > 0 && z === trace[0]) break;
  }
  note(tag, { opened, trace, rows });
  return trace;
}

async function runStock(ctx) {
  installWatches(ctx);
  note('bring', bring(ctx));
  note('boot', snap(ctx));
  note('s1-boot', s1(ctx));
  note('writer-boot', refreshRecord(ctx));
  const beforeAvail = cycle(ctx, 'cycle-before-avail');
  home(ctx);
  for (const index of [5, 6, 7, 8]) setKey(ctx, 0x5a11, index, 1);
  const availRead = [5, 6, 7, 8].map((i) => cell(ctx, 0x5a11, i));
  note('avail-set', { asked: [1, 1, 1, 1], read: availRead, before: beforeAvail });
  cycle(ctx, 'cycle-after-avail');
  home(ctx);

  const pointKeys = [
    { name: 'P0', keys: [] },
    { name: 'P1', keys: ['right', 'right'] },
    { name: 'P2', keys: ['down', 'down'] },
  ];
  for (const zone of LAYOUT) {
    for (const point of pointKeys) {
      if (mode === 'smoke' && !(zone.name === 'Single' && point.name === 'P1')) continue;
      const opened = openDirect(ctx);
      const selected = toZone(ctx, zone.code);
      const path = moves(ctx, point.keys);
      const at = snap(ctx);
      note('at-' + zone.name + '-' + point.name, { opened, selected, path, at });
      if (selected.reached) publish(ctx, 's1-' + zone.name + '-' + point.name);
      else home(ctx);
    }
    if (mode === 'smoke') break;
  }
  if (mode === 'smoke') return;

  home(ctx);
  const edges = [];
  for (const zone of EDGES) {
    const opened = openDirect(ctx);
    const selected = toZone(ctx, zone.code);
    const row = { zone: zone.name, code: zone.code, opened, selected, stepPair: [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)], dirs: {} };
    if (selected.reached) {
      for (const dir of ['right', 'left', 'up', 'down']) {
        home(ctx);
        openDirect(ctx);
        const again = toZone(ctx, zone.code);
        row.dirs[dir] = { again: again.reached, ...walkUntilStop(ctx, dir, 48) };
        console.log('EDGE ' + zone.name + ' ' + dir + ' start ' + JSON.stringify(row.dirs[dir].start) + ' stop ' + JSON.stringify(row.dirs[dir].stop));
      }
    }
    edges.push(row);
    note('edge-' + zone.name, row);
    home(ctx);
  }
  note('edges', { n: edges.length });

  home(ctx);
  const r7open = openDirect(ctx);
  const r7zone = toZone(ctx, 6);
  const r7 = { opened: r7open, zone: r7zone, phases: [] };
  const phase = (name, fn) => {
    const mark = markHits();
    const before = snap(ctx);
    fn();
    const after = snap(ctx);
    r7.phases.push({ name, before, after, hits: tally(since(mark)) });
  };
  if (r7zone.reached) {
    phase('right', () => ctx.press('right'));
    phase('left', () => ctx.press('left'));
    phase('up', () => ctx.press('up'));
    phase('down', () => ctx.press('down'));
    phase('ok', () => ctx.press('ok'));
    phase('leave', () => { home(ctx); });
    phase('idle', () => ctx.idle(400));
  }
  note('r7', r7);

  home(ctx);
  const stepOpen = openDirect(ctx);
  const stepZone = toZone(ctx, 6);
  const pairs = [[1, 2], [2, 4], [4, 1], [5, 3]];
  const trials = [];
  if (stepZone.reached) {
    for (const [v, h] of pairs) {
      setKey(ctx, 0x5871, 0, v);
      setKey(ctx, 0x5871, 1, h);
      const read = [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)];
      const before = place(cell(ctx, 0x88b2, 0));
      if (ctx.s.screen() !== 'direct') openDirect(ctx);
      ctx.press('right');
      const after = place(cell(ctx, 0x88b2, 0));
      trials.push({ asked: [v, h], read, before, after, delta: before && after ? after.index - before.index : null, screen: ctx.s.screen() });
    }
    setKey(ctx, 0x1de1, 0, 5);
    setKey(ctx, 0x1de1, 1, 5);
    setKey(ctx, 0x5871, 0, 1);
    setKey(ctx, 0x5871, 1, 1);
    const de1 = [cell(ctx, 0x1de1, 0), cell(ctx, 0x1de1, 1)];
    const step = [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)];
    const before = place(cell(ctx, 0x88b2, 0));
    ctx.press('right');
    const after = place(cell(ctx, 0x88b2, 0));
    trials.push({ name: 'de1-5-vs-step-1', de1, step, before, after, delta: before && after ? after.index - before.index : null });
  }
  note('step-pairs', { stepOpen, stepZone, trials });
}

function seedSaved(ctx, pos) {
  const buf = Buffer.from(ctx.l.sim.read(EXT, 71));
  const before = [];
  for (let i = 0; i < 6; i++) before.push(buf[0x0a + i * 2] | (buf[0x0b + i * 2] << 8));
  for (let i = 0; i < 6; i++) buf.writeUInt16LE(pos & 0xffff, 0x0a + i * 2);
  for (let i = 0; i < 8; i++) if (buf[i] === 0xff) buf[i] = 2;
  writeMirrorBytes(ctx, buf);
  const after = raw(ctx, EXT + 0x0a, 12);
  return { before, after };
}
function producerTally(rows) {
  const by = {};
  for (const h of rows) {
    if (!['61086a44', '610b43f9', 'call610a2553'].includes(h.name)) continue;
    const k = h.name + '@' + hx(h.mdr);
    by[k] = (by[k] || 0) + 1;
  }
  return by;
}
async function runSkip(ctx) {
  installWatches(ctx);
  note('bring', bring(ctx));
  const seeded = seedSaved(ctx, 400);
  note('seed', { seeded, owner: raw(ctx, OWNER, 1), dat: raw(ctx, DAT_PRODUCER, 4), cells: snap(ctx) });
  const phase = (name, fn) => {
    const mark = markHits();
    let error = null;
    try { fn(); ctx.idle(250); } catch (e) { error = String(e && e.message || e).split('\n')[0]; }
    return {
      name, error,
      owner: raw(ctx, OWNER, 1),
      dat: raw(ctx, DAT_PRODUCER, 4),
      screen: safe(() => ctx.s.screen(), null),
      calls: producerTally(since(mark)),
      pos: place(cell(ctx, 0x88b2, 0)),
    };
  };
  const phases = [];
  phases.push(phase('free-right-down', () => ctx.key('right', 'down')));
  phases.push(phase('free-right-up', () => ctx.key('right', 'up')));
  let opened = { screen: ctx.s.screen() };
  if (ctx.s.screen() !== 'direct') opened = openDirect(ctx);
  note('direct', { opened, snap: snap(ctx), phases: phases.slice() });
  phases.push(phase('afon-down', () => ctx.key('afon', 'down')));
  phases.push(phase('held-right-down', () => ctx.key('right', 'down')));
  phases.push(phase('right-up', () => ctx.key('right', 'up')));
  phases.push(phase('afon-up', () => ctx.key('afon', 'up')));
  note('skip', { phases });
  try { observeKind2(ctx); } catch (e) { note('kind2-all', { error: String(e && e.message || e).split('\n')[0] }); }
}
function observeKind2(ctx) {
  home(ctx);
  const opened = openDirect(ctx);
  const selected = toZone(ctx, 0);
  const live = snap(ctx);
  const produced = refreshRecord(ctx);
  note('kind2-all', {
    opened, selected,
    livePos: live.pos, liveKind: live.kind, liveDim: live.dim, livePri: live.pri,
    out: produced.after && produced.after.consumer,
    call: produced.call, error: produced.error,
  });
}
async function runCedge(ctx) {
  installWatches(ctx);
  note('bring', bring(ctx));
  for (const index of [5, 6, 7, 8]) setKey(ctx, 0x5a11, index, 1);
  note('avail', { read: [5, 6, 7, 8].map((i) => cell(ctx, 0x5a11, i)) });
  observeKind2(ctx);
  const zones = EDGES.filter((z) => z.code >= 6 && z.code <= 9);
  for (const zone of zones) {
    const row = { zone: zone.name, code: zone.code, dirs: {} };
    for (const dir of ['right', 'left', 'up', 'down']) {
      home(ctx);
      openDirect(ctx);
      const again = toZone(ctx, zone.code);
      row.dirs[dir] = { again: again.reached, stepPair: [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)], ...walkUntilStop(ctx, dir, 48) };
      console.log('EDGE ' + zone.name + ' ' + dir + ' start ' + JSON.stringify(row.dirs[dir].start) + ' stop ' + JSON.stringify(row.dirs[dir].stop));
    }
    note('edge-' + zone.name, row);
    home(ctx);
  }
}

const SECTIONS = new Set([
  'Card/Folder/File', 'Grid/Other Displays', 'Information', 'Live View', 'Operations',
  'Displays', 'File', 'Shooting Assist', 'Sound Recording/Connection', 'Image Stabilizer',
  'ISO/Noise Reduction', 'Picture Mode/WB', 'Basic Settings/Image Quality', 'MF',
  'AF Target Settings & Operations', 'Movie AF', 'AF', 'Monitor/Sound/Connection',
]);
function pageTitle(texts) {
  if (!texts || !texts.length) return null;
  const num = texts.find((t) => /^\d+\.$/.test(t));
  const section = texts.find((t) => SECTIONS.has(t));
  if (num && section) return num + section;
  return texts[0];
}
function glance(ctx) {
  const view = ctx.screen();
  return { title: pageTitle(view.texts), highlight: view.highlight, texts: view.texts, error: view.error || null, gui: ctx.s.screen() };
}
function chooserFrom(ctx) {
  return 0;
}
const chooserLog = [];
function installChooser(ctx) {
  watch(ctx, 0x611f7f6d, 'chooser', (r) => {
    const slot = ((r.a1 >>> 0) + 4) >>> 0;
    chooserLog.push({ obj: (slot - 0x28) >>> 0 });
  });
}
function chooserAddr() {
  const row = chooserLog[chooserLog.length - 1];
  return row ? row.obj : 0;
}
function readObj(ctx, obj) {
  if (!obj) return null;
  const titlePtr = safe(() => ctx.word(obj + 0x28), null);
  const face = safe(() => ctx.word(obj + 0xdb8), null);
  const drawn = safe(() => ctx.half(obj + 0xca8), null);
  const indexByte = safe(() => ctx.l.sim.read(obj, 8)[4], null);
  const near = raw(ctx, obj + 0xc90, 0x40);
  let help = null;
  if (typeof face === 'number') {
    const list = safe(() => ctx.word(face + 0x10), null);
    const count = safe(() => ctx.half(face + 8), null);
    const recs = [];
    if (typeof list === 'number' && typeof count === 'number') {
      for (let i = 0; i < count && i < 4; i++) {
        const a = list + i * 12;
        recs.push({
          value: safe(() => ctx.word(a), null),
          kind: safe(() => ctx.half(a + 4), null),
          id: safe(() => ctx.half(a + 6), null),
        });
      }
    }
    help = { face: hx(face), count, recs };
  }
  let title = null;
  if (typeof titlePtr === 'number') title = { id: safe(() => ctx.half(titlePtr + 2), null), kind: safe(() => ctx.half(titlePtr), null) };
  const ui = safe(() => callSaved(ctx, () => ctx.l.call(ctx.native(0x603f15b6), { d0: 0x3d70, d1: 0 }, null, null, 200000).d0 >>> 0), null);
  return {
    obj: hx(obj),
    indexByte,
    drawnHelpId: drawn,
    near,
    title,
    help,
    uiGetter: ui,
    screen: glance(ctx),
  };
}
function diffBytes(before, after) {
  if (!before || !after) return [];
  const n = Math.min(before.length, after.length);
  const changes = [];
  let i = 0;
  while (i < n) {
    if (before[i] === after[i]) { i += 1; continue; }
    let j = i;
    while (j < n && before[j] !== after[j]) j += 1;
    if (j - i <= 8) {
      changes.push({ off: i, from: before.subarray(i, j).toString('hex'), to: after.subarray(i, j).toString('hex') });
    } else {
      changes.push({ off: i, len: j - i });
    }
    i = j;
    if (changes.length > 80) break;
  }
  return changes;
}
function objBuf(ctx) {
  const obj = chooserAddr();
  if (!obj) return null;
  return safe(() => Buffer.from(ctx.l.sim.read(obj, 0xe20)), null);
}
function openAf(ctx) {
  ctx.press('menu');
  let view = glance(ctx);
  let lefts = 0;
  while (lefts < 24 && !(view.title === '2.AF' && String(view.highlight || '').includes('Subject Detection'))) {
    ctx.press('left');
    lefts += 1;
    view = glance(ctx);
  }
  let downs = 0;
  while (downs < 12 && !String(view.highlight || '').includes('AF Button')) {
    ctx.press('down');
    downs += 1;
    view = glance(ctx);
  }
  ctx.press('ok');
  view = glance(ctx);
  let n = 0;
  while (n < 6 && !String(view.highlight || '').includes('Position Link')) {
    ctx.press('down');
    n += 1;
    view = glance(ctx);
  }
  return { view, lefts, downs, n };
}
function sliceHex(buf, off, n) {
  if (!buf || off + n > buf.length) return null;
  return buf.subarray(off, off + n).toString('hex');
}
async function runLink(ctx) {
  installChooser(ctx);
  note('bring', bring(ctx));
  const afon = installCombined(ctx, modelMod, menuMod, { testHooks: true });
  ctx.bindAfon(afon);
  try { note('load', afon.load()); } catch (e) { note('load', { error: String(e.message || e) }); }
  const openChooser = () => {
    let last = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      home(ctx);
      const af = openAf(ctx);
      const before = chooserLog.length;
      ctx.press('ok');
      const read = readObj(ctx, chooserAddr());
      const buf = objBuf(ctx);
      last = { af, captures: chooserLog.length - before, read, buf, attempt };
      const texts = (read && read.screen && read.screen.texts) || [];
      if (texts.some((t) => String(t).includes('Position Link'))) return last;
    }
    return last;
  };
  const pack = (row, base) => ({
    captures: row.captures,
    indexByte: row.read && row.read.indexByte,
    drawnHelpId: row.read && row.read.drawnHelpId,
    uiGetter: row.read && row.read.uiGetter,
    help: row.read && row.read.help,
    title: row.read && row.read.title,
    highlight: row.read && row.read.screen && row.read.screen.highlight,
    texts: row.read && row.read.screen && row.read.screen.texts,
    atC8c: sliceHex(row.buf, 0xc8c, 8),
    atCa8: sliceHex(row.buf, 0xca8, 8),
    atDb8: sliceHex(row.buf, 0xdb8, 24),
    diffFromBase: base ? diffBytes(base, row.buf) : undefined,
  });
  const first = openChooser();
  let shotOff = null;
  try { shotOff = ctx.shot('link-off'); } catch (e) { shotOff = { error: String(e.message || e) }; }
  note('open-off', { ...pack(first, null), af: { highlight: first.af.view.highlight, n: first.af.n }, shot: shotOff && shotOff.frameSha256 });
  ctx.press('right');
  const moved = { read: readObj(ctx, chooserAddr()), buf: objBuf(ctx), captures: 0 };
  note('cursor-on', pack(moved, first.buf));
  ctx.press('ok');
  ctx.idle(300);
  home(ctx);
  const onOpen = openChooser();
  let shotOn = null;
  try { shotOn = ctx.shot('link-on'); } catch (e) { shotOn = { error: String(e.message || e) }; }
  note('reopen-on', { ...pack(onOpen, first.buf), shot: shotOn && shotOn.frameSha256 });
  if (onOpen.read && onOpen.read.indexByte !== 0) ctx.press('left');
  ctx.press('ok');
  ctx.idle(300);
  const offAgain = openChooser();
  note('reopen-off', pack(offAgain, first.buf));
  ctx.press('right');
  ctx.press('menu');
  const afterCancel = openChooser();
  note('reopen-after-cancel', { ...pack(afterCancel, offAgain.buf), diffFromFirst: diffBytes(first.buf, afterCancel.buf) });
  ctx.press('menu');
}

const candidate = mode === 'link' || (mode === 'skip' && arm === 'cand');
const result = await runZone({
  checkout: 'om-emu',
  outDir,
  outPath: resolve(outDir, 'session.jsonl'),
  tag: mode + '-' + (mode === 'skip' ? arm + '-' : '') + bootId,
  candidate,
  linkRow: candidate,
  linkText: candidate ? { label: 'AF-ON Position Link', help: 'Use the AF target position for AF-ON.\r\nAF-ON keeps its own target mode.' } : undefined,
  help: candidate,
  rowLabel: candidate,
  fatalShots: false,
  overlayCsv: candidate ? T8_OVERLAY : undefined,
  explanation: 'T42 stock routes and consumer layout. EMULATOR-ONLY.',
  change: candidate ? 'EMULATOR-ONLY v29 candidate: session_v6 link row and afon_hooks_v15. Role: behaviour.' : 'Stock image. No hook. Role: observation.',
  async drive(ctx) {
    if (mode === 'stock' || mode === 'smoke') await runStock(ctx);
    else if (mode === 'cedge') await runCedge(ctx);
    else if (mode === 'skip') {
      let afon = null;
      if (candidate) {
        afon = installCombined(ctx, modelMod, menuMod, { testHooks: true });
        ctx.bindAfon(afon);
        try { note('load', afon.load()); } catch (e) { note('load', { error: String(e.message || e) }); }
      }
      await runSkip(ctx);
      if (afon) note('qm', afon.qmLog());
    } else await runLink(ctx);
    flush();
  },
});
writeFileSync(resolve('work/out/loaded-' + mode + '-' + (mode === 'skip' ? arm + '-' : '') + bootId + '.json'), JSON.stringify(loaded, null, 2) + '\n');
flush();
if (!result.ok) {
  console.error(result.failed);
  process.exit(1);
}
console.log('PROBE DONE ' + mode + ' ' + bootId);
process.exit(0);
