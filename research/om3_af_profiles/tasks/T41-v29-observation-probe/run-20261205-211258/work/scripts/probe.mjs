// T41 observation probe. EMULATOR-ONLY.
// Adapted from ref/tasks/T30-v29-harness/v29/check/qm_row_v2.mjs and qm_evf.mjs.
// The v29 session and the v15 hook are loaded from ref. This file only adds passthrough reads.
import { mkdirSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const mode = process.argv[2];
const arm = process.argv[3];
const id = process.argv[4];
if (!['ui', 'prod', 'setup'].includes(mode) || !['cand', 'stock'].includes(arm) || !id) {
  console.error('usage: node26 work/scripts/probe.mjs ui|prod|setup cand|stock <id>');
  process.exit(2);
}

const RESEARCH = 'file:///C:/Dev/OM3-research/';
const refHref = pathToFileURL(resolve('ref')).href.replace(/\/?$/, '/');
const v15 = pathToFileURL(resolve('ref/tasks/T30-v29-harness/v29/afon_hooks_v15.mjs')).href;
const sessionHref = pathToFileURL(resolve('ref/tasks/T30-v29-harness/v29/session_v6.mjs')).href;
function rewrite(url) {
  const lower = url.toLowerCase();
  // The harness spells its ref as ../../ref, which is not this workspace. Take the path after that marker
  // before the broader OM3-research prefix, or the marker itself is copied into the rewritten URL.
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
});

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const { runZone } = await import(sessionHref);
const { installCombined, readGetter, setKey } = await import(v15);
const { attachPose } = await import(pathToFileURL(resolve('ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs')).href);
const { runtime } = await import(pathToFileURL(resolve('om-emu/emu/src/lab/hle.mjs')).href);
const modelMod = await import(pathToFileURL(resolve('om-emu/emu/src/fw/model.mjs')).href);
const menuMod = await import(pathToFileURL(resolve('om-emu/emu/src/lab/menu.mjs')).href);

const T8_OVERLAY = 'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv';
const outDir = resolve('work/out/' + mode + '/' + arm + '-' + id);
mkdirSync(outDir, { recursive: true });
const summary = { mode, arm, id, steps: [] };
const note = (step, extra) => {
  summary.steps.push({ step, ...extra });
  console.log('NOTE ' + step + ' ' + JSON.stringify(extra));
};
const hx = (v) => (v === null || v === undefined) ? null : '0x' + (v >>> 0).toString(16);
const hid = (v) => '0x' + (v & 0xffff).toString(16).padStart(4, '0');

const SOURCE_TABLE = 0x61529ba4;
const SOURCE_STRIDE = 12;
const SOURCE_COUNT = 0x76;
const PAGE27 = 0x6158f0f8;
const DAT_PRODUCER = 0x62b7f9b8;
const FUN_PRODUCER = 0x61086a44;
const FUN_MODE = 0x610b43f9;
const MODE_CALL = 0x610a2553;
const CONSUMER = 0xa33ca384;
const OWNER = 0xa031ed04;
const POSE_WORD = 0xa32c568c;

function safe(fn, fallback) {
  try { return fn(); } catch (e) { return fallback === undefined ? { error: String(e && e.message || e).split('\n')[0] } : fallback; }
}

function readRowSource(ctx) {
  const hits = [];
  for (let i = 0; i < SOURCE_COUNT; i++) {
    const entry = (SOURCE_TABLE + i * SOURCE_STRIDE) >>> 0;
    const group = safe(() => ctx.word(entry), null);
    const ptr = safe(() => ctx.word(entry + 4), null);
    const count = safe(() => ctx.half(entry + 8), null);
    if (typeof ptr !== 'number' || typeof count !== 'number') continue;
    if (count < 1 || count > 12) continue;
    if (ptr < 0x60000000 || ptr >= 0x70000000) continue;
    let first = null;
    try { first = ctx.half(ptr); } catch { continue; }
    if (first === 0x086a) {
      const ids = [];
      for (let j = 0; j < count; j++) ids.push(hid(ctx.half(ptr + j * 2)));
      hits.push({ index: i, entry: hx(entry), group: hx(group), ptr: hx(ptr), count, ids });
    }
  }
  const rowPtr = safe(() => ctx.word(PAGE27 + 4), null);
  const rowCount = safe(() => ctx.half(PAGE27 + 8), null);
  const rowIds = [];
  if (typeof rowPtr === 'number' && typeof rowCount === 'number') {
    for (let i = 0; i < rowCount && i < 8; i++) {
      try { rowIds.push(hid(ctx.word(rowPtr + i * 36))); } catch { rowIds.push(null); }
    }
  }
  return {
    how: 'Walk the source table at 0x61529ba4, stride 12, 0x76 entries, the walk FUN_611afaa1 uses. Keep the entry whose id list starts with 0x086a. The pointer is the word at entry+4 and the count is the halfword at entry+8. Ids are halfwords. This does not read a hook variable.',
    hits,
    page27: { entry: hx(PAGE27), rowPtr: hx(rowPtr), rowCount, rowIds },
  };
}

function u16s(ctx, addr, n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    try { out.push(ctx.half(addr + i * 2)); } catch { out.push(null); }
  }
  return out;
}

function helpOf(ctx, face) {
  if (!face) return null;
  const list = safe(() => ctx.word(face + 0x10), null);
  const values = safe(() => ctx.word(face + 0x0c), null);
  const count = safe(() => ctx.half(face + 8), null);
  const recs = [];
  const valueList = [];
  if (typeof count === 'number') {
    if (typeof list === 'number') {
      for (let i = 0; i < count && i < 8; i++) {
        const a = list + i * 12;
        recs.push({
          value: safe(() => ctx.word(a), null),
          kind: safe(() => ctx.half(a + 4), null),
          id: safe(() => hid(ctx.half(a + 6)), null),
        });
      }
    }
    if (typeof values === 'number') {
      for (let i = 0; i < count && i < 8; i++) valueList.push(safe(() => ctx.word(values + i * 4), null));
    }
  }
  return { face: hx(face), list: hx(list), values: hx(values), valueList, count, entry0: recs[0] || null, recs };
}

function readChooser(ctx, obj) {
  if (!obj) return { obj: null };
  const titlePtr = safe(() => ctx.word(obj + 0x28), null);
  const face = safe(() => ctx.word(obj + 0xdb8), null);
  const parent = safe(() => ctx.word(obj + 0x998), null);
  const parentUi = typeof parent === 'number' ? safe(() => ctx.half(parent + 0x54), null) : null;
  const cursor = u16s(ctx, obj + 0x20, 16);
  let title = null;
  if (typeof titlePtr === 'number') {
    title = {
      ptr: hx(titlePtr),
      kind: safe(() => ctx.half(titlePtr), null),
      id: safe(() => hid(ctx.half(titlePtr + 2)), null),
    };
  }
  const view = safe(() => ctx.screen(), { texts: [], highlight: null, error: 'screen' });
  const indexByte = safe(() => ctx.l.sim.read(obj, 8)[4], null);
  const drawnHelpId = safe(() => hid(ctx.half(obj + 0xca8)), null);
  return {
    obj: hx(obj),
    parent: hx(parent),
    parentUi: typeof parentUi === 'number' ? hx(parentUi) : parentUi,
    title,
    help: typeof face === 'number' ? helpOf(ctx, face) : null,
    indexByte,
    drawnHelpId,
    halfFrom0x20: cursor.map((v) => (typeof v === 'number' ? hx(v) : v)),
    screen: { texts: view.texts, highlight: view.highlight, error: view.error || null },
  };
}

function cell(ctx, key, index) {
  return safe(() => readGetter(ctx, key, index) & 0xffff, null);
}
function cells(ctx) {
  return {
    z99a1: cell(ctx, 0x99a1, 0),
    k84d1: cell(ctx, 0x84d1, 0),
    p88b2: cell(ctx, 0x88b2, 0),
    s5962: [0, 1, 2, 3, 4, 5].map((i) => cell(ctx, 0x5962, i)),
    step: [cell(ctx, 0x5871, 0), cell(ctx, 0x5871, 1)],
    c2c: cell(ctx, 0x2c, 0),
    c3b69: cell(ctx, 0x3b69, 0),
    offer5: cell(ctx, 0x5a11, 5),
    size: [0, 1].map((i) => cell(ctx, 0x1dd1, i)),
  };
}
function consumer(ctx) {
  return safe(() => Array.from(ctx.l.sim.read(CONSUMER, 10)), null);
}
function ownerOf(ctx) {
  return safe(() => ctx.l.sim.read(OWNER, 1)[0], null);
}
function prop1947(ctx) {
  const got = {};
  got.sget = safe(() => ctx.s.get(1947), null);
  got.descriptor = safe(() => {
    const d = ctx.s.lab.descriptor(1947);
    if (!d) return null;
    return { id: d.id, key: d.key, type: d.type, keys: d.keys, values: d.values };
  }, null);
  got.getter1947 = cell(ctx, 1947, 0);
  got.getter4671 = cell(ctx, 0x4671, 0);
  return got;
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
  let screen = ctx.s.screen();
  let n = 0;
  while (n < 8 && screen !== 'shooting') {
    ctx.press('menu');
    n += 1;
    screen = ctx.s.screen();
  }
  return { n, screen };
}
function glance(ctx, name) {
  const view = ctx.screen();
  return { name, title: pageTitle(view.texts), highlight: view.highlight, texts: view.texts, error: view.error || null, gui: ctx.s.screen() };
}

const chooserLog = [];
const providerLog = [];
const setterLog = [];
const producerLog = [];
let watchSetters = false;
let watchProducer = false;

function watch(ctx, imageAddr, name, fn) {
  const disasm = ctx.native(imageAddr);
  const prev = ctx.l.hooks.get(runtime(disasm));
  if (prev) {
    ctx.l.wrap(disasm, (prevStub) => (hle, r) => {
      try { fn(r); } catch { /* read only */ }
      prevStub(hle, r);
    }, name);
  } else {
    ctx.l.observe(disasm, (_lab, r) => { try { fn(r); } catch { /* read only */ } }, 'obs-' + name);
  }
}
function installObservers(ctx) {
  watch(ctx, 0x611f7f6d, 't41-chooser', (r) => {
    const slot = ((r.a1 >>> 0) + 4) >>> 0;
    chooserLog.push({
      slot: hx(slot),
      obj: hx((slot - 0x28) >>> 0),
      a1: hx(r.a1 >>> 0),
      d0: hx(r.d0 >>> 0),
    });
  });
  watch(ctx, 0x611afaa1, 't41-provider', (r) => {
    const a0 = r.a0 >>> 0;
    providerLog.push({ a0: hx(a0), group: safe(() => hx(ctx.word(a0 + 0x40)), null) });
  });
  watch(ctx, 0x60063431, 't41-setter', (r) => {
    if (!watchSetters) return;
    setterLog.push({ kind: 'setter', key: hx(r.d0 >>> 0), index: r.d1 >>> 0, value: r.a1 >>> 0, mdr: hx(r.mdr >>> 0) });
  });
  watch(ctx, 0x6041937f, 't41-uiset', (r) => {
    if (!watchSetters) return;
    setterLog.push({ kind: 'ui-set', id: hid(r.d0), value: r.d1 & 0xffff, mdr: hx(r.mdr >>> 0) });
  });
  const propSet = runtime(modelMod.A(0x503ee412));
  watch(ctx, propSet, 't41-propset', (r) => {
    if (!watchSetters) return;
    setterLog.push({ kind: 'prop-set', id: r.d0 >>> 0, value: r.d1 >>> 0, mdr: hx(r.mdr >>> 0) });
  });
  watch(ctx, FUN_PRODUCER, 't41-61086a44', (r) => {
    if (!watchProducer) return;
    producerLog.push({ fn: '61086a44', mdr: hx(r.mdr >>> 0), d0: hx(r.d0 >>> 0) });
  });
  watch(ctx, FUN_MODE, 't41-610b43f9', (r) => {
    if (!watchProducer) return;
    producerLog.push({ fn: '610b43f9', mdr: hx(r.mdr >>> 0), d0: hx(r.d0 >>> 0) });
  });
  watch(ctx, MODE_CALL, 't41-modecall', (r) => {
    if (!watchProducer) return;
    producerLog.push({ fn: 'call-610a2553', mdr: hx(r.mdr >>> 0), d0: hx(r.d0 >>> 0) });
  });
}
function objBytes(ctx, obj) {
  try { return Buffer.from(ctx.l.sim.read(obj, 0xe20)); } catch { return null; }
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
    changes.push({
      off: hx(i),
      from: before.subarray(i, j).toString('hex'),
      to: after.subarray(i, j).toString('hex'),
    });
    i = j;
  }
  return changes;
}

function chooserAddr() {
  const row = chooserLog[chooserLog.length - 1];
  return row ? Number(row.obj) : 0;
}
function lastChooser(ctx) {
  const addr = chooserAddr();
  if (!addr) return readChooser(ctx, 0);
  return readChooser(ctx, addr);
}
let selField = null;
function guessSel(diff) {
  const hits = [];
  for (const c of diff) {
    const off = Number(c.off);
    const from = Buffer.from(c.from, 'hex');
    const to = Buffer.from(c.to, 'hex');
    if (from.length === 1 && to.length === 1 && from[0] <= 4 && to[0] <= 4 && from[0] !== to[0]) hits.push({ off, width: 1, from: from[0], to: to[0] });
    if (from.length === 2 && to.length === 2) {
      const a = from[0] | (from[1] << 8);
      const b = to[0] | (to[1] << 8);
      if (a <= 4 && b <= 4 && a !== b) hits.push({ off, width: 2, from: a, to: b });
    }
  }
  return hits;
}
function selectedNow(ctx) {
  if (!selField) return null;
  const buf = objBytes(ctx, chooserAddr());
  if (!buf || selField.off + selField.width > buf.length) return null;
  if (selField.width === 1) return buf[selField.off];
  return buf[selField.off] | (buf[selField.off + 1] << 8);
}
function afterRight(ctx, tag, beforeBuf) {
  const afterBuf = objBytes(ctx, chooserAddr());
  const diff = diffBytes(beforeBuf, afterBuf);
  const hits = guessSel(diff);
  if (!selField && hits.length) selField = hits[0];
  const read = lastChooser(ctx);
  note(tag, { read, diff, selHits: hits, titleLog: safe(() => ctx.titleLog(), null) });
  return read;
}
function providerNow(ctx) {
  const rows = [];
  for (const p of providerLog) {
    if (p.group !== '0x115') continue;
    const a0 = Number(p.a0);
    const count = safe(() => ctx.half(a0 + 0x48), null);
    const ptr = safe(() => ctx.word(a0 + 0x54), null);
    const ids = [];
    if (typeof count === 'number' && typeof ptr === 'number') {
      for (let i = 0; i < count && i < 8; i++) {
        try { ids.push(hid(ctx.half(ptr + i * 2))); } catch { ids.push(null); }
      }
    }
    rows.push({ a0: p.a0, count, ptr: hx(ptr), ids });
  }
  return rows;
}

function openAfButton(ctx) {
  ctx.press('menu');
  let view = glance(ctx, 'menu');
  const trace = [['menu', view.title, view.highlight]];
  let lefts = 0;
  while (lefts < 24 && !(view.title === '2.AF' && String(view.highlight || '').includes('Subject Detection'))) {
    ctx.press('left');
    lefts += 1;
    view = glance(ctx, 'left-' + lefts);
    trace.push(['left', view.title, view.highlight]);
  }
  let downs = 0;
  while (downs < 12 && !String(view.highlight || '').includes('AF Button')) {
    ctx.press('down');
    downs += 1;
    view = glance(ctx, 'down-' + downs);
    trace.push(['down', view.highlight]);
  }
  ctx.press('ok');
  view = glance(ctx, 'opened');
  trace.push(['ok', view.title, view.highlight, view.texts]);
  return { view, lefts, downs, trace };
}

function highlightHas(ctx, text) {
  for (let d = 0; d < 16; d++) {
    const view = glance(ctx, 'seek-' + d);
    const blob = [view.highlight, ...(view.texts || [])].join('\n');
    if (String(view.highlight || '').includes(text)) return view;
    if (blob.includes(text)) {
      ctx.press('down');
      continue;
    }
    return null;
  }
  return null;
}
function openEvf(ctx) {
  const at = home(ctx);
  ctx.press('menu');
  let view = glance(ctx, 'menu');
  const trace = [['home', at.screen], ['menu', view.title, view.highlight]];
  let found = null;
  for (let p = 0; p < 42 && !found; p++) {
    found = highlightHas(ctx, 'Eye Sensor Settings');
    if (!found) {
      view = glance(ctx, 'page-' + p);
      trace.push(['left-from', view.title, view.highlight]);
      ctx.press('left');
    }
  }
  if (!found) return { onRow: false, view: glance(ctx, 'evf-miss'), trace };
  trace.push(['eye', found.highlight, found.texts]);
  ctx.press('ok');
  view = glance(ctx, 'eye-open');
  let row = highlightHas(ctx, 'EVF Auto Switch');
  if (!row) {
    for (let d = 0; d < 8 && !row; d++) {
      ctx.press('down');
      const g = glance(ctx, 'evf-down-' + d);
      trace.push(['down', g.highlight]);
      if (String(g.highlight || '').includes('EVF Auto Switch')) row = g;
    }
  }
  if (!row) return { onRow: false, view, trace };
  ctx.press('ok');
  view = glance(ctx, 'evf-chooser');
  trace.push(['chooser', view.texts]);
  return { onRow: true, view, trace };
}

async function runUi(ctx) {
  installObservers(ctx);
  note('boot-source', readRowSource(ctx));
  note('boot-1947', prop1947(ctx));
  const af = openAfButton(ctx);
  note('af-open', { lefts: af.lefts, downs: af.downs, view: af.view, trace: af.trace.slice(-8) });
  note('af-source', readRowSource(ctx));
  note('af-provider', { rows: providerNow(ctx), seen: providerLog.length });
  try { note('af-shot', ctx.shot('af-page')); } catch (e) { note('af-shot', { error: String(e.message || e) }); }
  if (arm === 'cand') {
    let view = af.view;
    let n = 0;
    while (n < 6 && !String(view.highlight || '').includes('Position Link')) {
      ctx.press('down');
      n += 1;
      view = glance(ctx, 'link-down-' + n);
    }
    note('link-row', view);
    const before = chooserLog.length;
    ctx.press('ok');
    const opened = lastChooser(ctx);
    const snap = objBytes(ctx, chooserAddr());
    note('link-chooser', { newCaptures: chooserLog.length - before, read: opened, titleLog: safe(() => ctx.titleLog(), null) });
    try { note('link-shot', ctx.shot('link-chooser')); } catch (e) { note('link-shot', { error: String(e.message || e) }); }
    ctx.press('right');
    afterRight(ctx, 'link-right', snap);
    try { note('link-on-shot', ctx.shot('link-on')); } catch (e) { note('link-on-shot', { error: String(e.message || e) }); }
    ctx.press('menu');
  }
  home(ctx);
  const evf = openEvf(ctx);
  note('evf-open', { onRow: evf.onRow, view: evf.view, trace: evf.trace.slice(-6) });
  if (evf.onRow) {
    const opened = lastChooser(ctx);
    const snap = objBytes(ctx, chooserAddr());
    const beforeProp = prop1947(ctx);
    note('evf-chooser', { read: opened, prop: beforeProp });
    try { note('evf-shot', ctx.shot('evf-chooser')); } catch (e) { note('evf-shot', { error: String(e.message || e) }); }
    ctx.press('right');
    afterRight(ctx, 'evf-right', snap);
    note('evf-right-prop', { prop: prop1947(ctx), selField });
    try { note('evf-right-shot', ctx.shot('evf-right')); } catch (e) { note('evf-right-shot', { error: String(e.message || e) }); }
    ctx.press('menu');
    const evfShown = (ctx2) => {
      const texts = safe(() => ctx2.screen().texts, []) || [];
      const blob = texts.join('\n');
      const which = blob.includes('Disable the eye sensor') ? 'off' : blob.includes('Enable the eye sensor') ? 'on' : null;
      return { which, texts, indexByte: safe(() => ctx2.l.sim.read(chooserAddr(), 8)[4], null), drawnHelpId: safe(() => hid(ctx2.half(chooserAddr() + 0xca8)), null) };
    };
    const commits = [];
    const commit = (name, want) => {
      const again = openEvf(ctx);
      const opened = evfShown(ctx);
      const prop0 = prop1947(ctx);
      const mark = setterLog.length;
      watchSetters = true;
      let presses = 0;
      let shown = opened;
      while (shown.which !== want && presses < 3) {
        ctx.press('right');
        presses += 1;
        shown = evfShown(ctx);
      }
      const propHighlight = prop1947(ctx);
      ctx.press('ok');
      watchSetters = false;
      ctx.idle(300);
      const prop1 = prop1947(ctx);
      const left = home(ctx);
      const propHome = prop1947(ctx);
      const row = {
        name, want, presses, onRow: again.onRow, matched: shown.which === want,
        opened, highlight: shown, prop0, propHighlight, afterOk: prop1, afterHome: propHome, left,
        setters: setterLog.slice(mark),
      };
      commits.push(row);
      note('evf-commit-' + name, row);
    };
    commit('on', 'on');
    commit('off', 'off');
    commit('on2', 'on');
    note('evf-commits', { commits });
  }
}

function dat(ctx) {
  return {
    w62: safe(() => ctx.word(DAT_PRODUCER), null),
    wa2: safe(() => ctx.word(0xa2b7f9b8), null),
  };
}

function tally(calls) {
  const by = {};
  for (const c of calls) {
    const k = c.fn + '@' + c.mdr;
    by[k] = (by[k] || 0) + 1;
  }
  return {
    n86: calls.filter((c) => c.fn === '61086a44').length,
    nMode: calls.filter((c) => c.fn === '610b43f9').length,
    nCall: calls.filter((c) => c.fn === 'call-610a2553').length,
    callers: by,
  };
}
async function runProd(ctx) {
  installObservers(ctx);
  note('prod-boot', { screen: ctx.s.screen(), owner: ownerOf(ctx), dat: dat(ctx), cells: cells(ctx) });
  producerLog.length = 0;
  watchProducer = true;
  ctx.key('afon', 'down');
  ctx.idle(250);
  const afterAfon = { owner: ownerOf(ctx), dat: dat(ctx), screen: ctx.s.screen(), cells: cells(ctx), ...tally(producerLog) };
  const mark = producerLog.length;
  ctx.key('right', 'down');
  ctx.idle(200);
  ctx.key('right', 'up');
  ctx.idle(300);
  const during = producerLog.slice(mark);
  const after = { owner: ownerOf(ctx), dat: dat(ctx), screen: ctx.s.screen(), cells: cells(ctx), ...tally(during) };
  ctx.key('afon', 'up');
  ctx.idle(300);
  watchProducer = false;
  note('prod-hold', { before: afterAfon, after, calls: during });
  note('prod-up', { owner: ownerOf(ctx), dat: dat(ctx), screen: ctx.s.screen(), cells: cells(ctx), ...tally(producerLog) });
}

function dial(ctx, name) {
  ctx.s.dial_input('main', 1);
  ctx.s.camapp.pump();
  ctx.idle(280);
  return { name, ...cells(ctx), screen: ctx.s.screen() };
}
function openDirect(ctx, tag) {
  const before = { screen: ctx.s.screen(), cells: cells(ctx) };
  ctx.press('up');
  const afterUp = { screen: ctx.s.screen(), cells: cells(ctx), view: glance(ctx, tag + '-up') };
  return { before, afterUp };
}
function s1(ctx, tag) {
  const before = { cells: cells(ctx), consumer: consumer(ctx), screen: ctx.s.screen() };
  ctx.key('s1', 'down');
  ctx.idle(250);
  const down = { cells: cells(ctx), consumer: consumer(ctx), screen: ctx.s.screen() };
  ctx.key('s1', 'up');
  ctx.idle(250);
  const up = { cells: cells(ctx), consumer: consumer(ctx), screen: ctx.s.screen() };
  note('s1-' + tag, { before, down, up });
  return { before, down, up };
}

async function runSetup(ctx) {
  const pose = attachPose(ctx.l);
  note('setup-boot', { screen: ctx.s.screen(), cells: cells(ctx), consumer: consumer(ctx) });
  const point = 400;
  setKey(ctx, 0x99a1, 0, 2);
  setKey(ctx, 0x84d1, 0, 3);
  setKey(ctx, 0x88b2, 0, point);
  setKey(ctx, 0x5962, 0, point);
  const seeded = { asked: { zone: 2, kind: 3, point }, read: cells(ctx) };
  note('setkey-readback', seeded);
  s1(ctx, 'setkey');
  const direct = openDirect(ctx, 'setkey');
  note('setkey-direct-open', direct);
  ctx.press('right');
  note('setkey-direct-right', { cells: cells(ctx), screen: ctx.s.screen(), view: glance(ctx, 'setkey-right') });
  home(ctx);

  const editorOpen = openDirect(ctx, 'editor');
  note('editor-open', editorOpen);
  const dials = [];
  let reached = false;
  for (let i = 0; i < 14 && cell(ctx, 0x99a1, 0) !== 2; i++) dials.push(dial(ctx, 'to-small-' + i));
  reached = cell(ctx, 0x99a1, 0) === 2;
  note('editor-zone', { reached, dials: dials.length, cells: cells(ctx) });
  const walks = [];
  for (let i = 0; i < 30 && cell(ctx, 0x88b2, 0) !== point; i++) {
    const cur = cell(ctx, 0x88b2, 0);
    const col = cur % 39;
    const row = Math.floor(cur / 39);
    const key = col > 10 ? 'left' : col < 10 ? 'right' : row > 10 ? 'up' : 'down';
    ctx.press(key);
    walks.push({ key, pos: cell(ctx, 0x88b2, 0) });
  }
  note('editor-point', { walks: walks.length, last: walks.slice(-4), cells: cells(ctx), screen: ctx.s.screen() });
  home(ctx);
  s1(ctx, 'editor');

  home(ctx);
  setKey(ctx, 0x5a11, 5, 1);
  note('c3-offer', { offer: cell(ctx, 0x5a11, 5), cells: cells(ctx) });
  const c3open = openDirect(ctx, 'c3');
  note('c3-open', { screen: c3open.afterUp.screen, cells: c3open.afterUp.cells });
  let c3d = 0;
  const trace = [];
  for (; c3d < 16 && cell(ctx, 0x99a1, 0) !== 8; c3d++) {
    const d = dial(ctx, 'to-c3-' + c3d);
    trace.push({ z: d.z99a1, k: d.k84d1, step: d.step, size: d.size, p: d.p88b2 });
  }
  let back = null;
  if (cell(ctx, 0x99a1, 0) !== 8) {
    back = [];
    for (let i = 0; i < 12 && cell(ctx, 0x99a1, 0) !== 8; i++) {
      ctx.s.dial_input('main', -1);
      ctx.s.camapp.pump();
      ctx.idle(280);
      const c = cells(ctx);
      back.push({ z: c.z99a1, k: c.k84d1, step: c.step, size: c.size, p: c.p88b2 });
    }
  }
  note('c3-selected', { dials: c3d, trace, back, reached: cell(ctx, 0x99a1, 0) === 8, cells: cells(ctx), screen: ctx.s.screen() });
  home(ctx);
  setKey(ctx, 0x99a1, 0, 1);
  setKey(ctx, 0x84d1, 0, 0);
  note('portrait-zone', { cells: cells(ctx), screen: ctx.s.screen() });

  const poseTrial = (tag, bypass) => {
    if (bypass) {
      setKey(ctx, 0x2c, 0, 1);
      setKey(ctx, 0x3b69, 0, 1);
    } else {
      setKey(ctx, 0x2c, 0, 0);
      setKey(ctx, 0x3b69, 0, 0);
    }
    const readBack = { c2c: cell(ctx, 0x2c, 0), c3b69: cell(ctx, 0x3b69, 0) };
    for (let i = 0; i < 6; i++) setKey(ctx, 0x5962, i, 526);
    setKey(ctx, 0x88b2, 0, 526);
    const seededBanks = cells(ctx);
    pose.setPose('exif6');
    pose.deliver();
    ctx.idle(600);
    const posed = { pose: safe(() => ctx.word(POSE_WORD), null), read: pose.read(), cells: cells(ctx), screen: ctx.s.screen() };
    if (ctx.s.screen() !== 'shooting') home(ctx);
    const before = cells(ctx);
    ctx.press('right');
    const after = cells(ctx);
    const changed = [];
    for (let i = 0; i < 6; i++) if (before.s5962[i] !== after.s5962[i]) changed.push({ index: i, from: before.s5962[i], to: after.s5962[i] });
    const row = { tag, bypass, readBack, seededBanks, posed, before, after, changed, liveFrom: before.p88b2, liveTo: after.p88b2, screen: ctx.s.screen() };
    note('portrait-' + tag, row);
    home(ctx);
    return row;
  };
  poseTrial('zero', false);
  poseTrial('bypass', true);
}

const candidate = arm === 'cand';
const result = await runZone({
  checkout: 'om-emu',
  outDir,
  outPath: resolve(outDir, 'session.jsonl'),
  tag: mode + '-' + arm + '-' + id,
  candidate,
  linkRow: candidate,
  linkText: candidate ? { label: 'AF-ON Position Link', help: 'Use the AF target position for AF-ON.\r\nAF-ON keeps its own target mode.' } : undefined,
  help: candidate,
  rowLabel: candidate,
  fatalShots: false,
  overlayCsv: candidate ? T8_OVERLAY : undefined,
  explanation: 'T41 passthrough observation. EMULATOR-ONLY.',
  change: candidate ? 'EMULATOR-ONLY v29 candidate: session_v6 link row and afon_hooks_v15. Role: behaviour.' : 'Stock image. No hook. Role: observation.',
  async drive(ctx) {
    note('bring', bring(ctx));
    let afon = null;
    if (candidate) {
      afon = installCombined(ctx, modelMod, menuMod, { testHooks: true });
      ctx.bindAfon(afon);
      try { note('load', afon.load()); } catch (e) { note('load', { error: String(e.message || e) }); }
    }
    if (mode === 'ui') await runUi(ctx);
    else if (mode === 'prod') await runProd(ctx);
    else await runSetup(ctx);
    if (afon) note('qm-tail', afon.qmLog().slice(-12));
    writeFileSync(resolve(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  },
});
writeFileSync(resolve(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
if (!result.ok) {
  console.error(result.failed);
  process.exit(1);
}
console.log('PROBE DONE ' + mode + ' ' + arm + ' ' + id);
process.exit(0);
