// T16 stock cursor-editor probe. Native inputs only, except the labelled
// question-4 seed. Setter hooks are passthrough observers.
// Usage: node26 work/scripts/probe_v1.mjs <dry|discover|trial> om-emu
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const mode = process.argv[2];
const checkout = process.argv[3];
if (!['dry', 'discover', 'effect', 'color', 'commit', 'trial'].includes(mode) || !checkout) {
  console.error('usage: node26 work/scripts/probe_v1.mjs <dry|discover|trial> om-emu');
  process.exit(2);
}

const ROOT = resolve(checkout, '..');
const IDENTITY = resolve(ROOT, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/identity.json');
const CODEC = resolve(ROOT, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs');
const PROFILE_JSON = resolve(ROOT, 'work/out/profile-a-cells.json');

process.env.OM_EMU_MODEL = 'E147';
const use = (p) => import(pathToFileURL(resolve(checkout, 'emu', p)).href);
const { IMAGE_BASE } = await use('src/fw/model.mjs');
const { Player } = await use('src/lab/player.mjs');
const { fileNvram } = await use('host/nvram.mjs');
const { screenTexts } = await use('src/lab/menuwalk.mjs');
const { loadImage, loadBlock, loadNand, createHash } = await use('checks/lib/env.mjs');
const { PLAYER_PARSER } = await use('scenarios/session_replay.mjs');
const { words_to_rgb } = await use('src/lab/display.mjs');
const { write_png } = await use('checks/lib/png.mjs');
const { decode } = await import(pathToFileURL(CODEC).href);

const KEY = 0x5b82;
const NAMED = [5, 12, 13];
const UNNAMED = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15];
const UI = { 5: 2017, 12: 2031, 13: 2034 };
const TYPE_IDS = [362, 363, 364, 365, 366, 367, 368, 657, 659, 897];
const native = (address) => 0x50000000 + address - IMAGE_BASE;
const GET = native(0x60063380);
const SET = native(0x60063431);
const MAPPED_GET = native(0x6041931e);
const MAPPED_SET = native(0x6041937f);
const MAPPED_WHOLE = native(0x604193ca);
const WHOLE_COPY = native(0x6006398b);
const WHOLE_WRAP = native(0x60063962);
const SPAN = native(0x60063567);
const SPAN2 = native(0x60063684);
const u16 = (v) => (v >>> 0) & 0xffff;

function loadProfile() {
  const saved = JSON.parse(readFileSync(PROFILE_JSON, 'utf8'));
  const cells = saved.found.cells5b82;
  if (!Array.isArray(cells) || cells.length !== 16) throw new Error('profile A cells missing');
  return { cells, row: saved.found.row, where: saved.found.where };
}
function recordOfCells(cells) {
  const out = new Uint8Array(26);
  let o = 0;
  for (const i of UNNAMED) {
    out[o] = cells[i] & 0xff;
    out[o + 1] = (cells[i] >> 8) & 0xff;
    o += 2;
  }
  return out;
}
function decodeCells(cells) {
  try { return decode(recordOfCells(cells)); }
  catch (e) { return { error: String(e.message || e).slice(0, 200) }; }
}

const profile = loadProfile();
const profileDecoded = decodeCells(profile.cells);

if (mode === 'dry') {
  console.log(JSON.stringify({
    mode: 'dry',
    session: false,
    imageBase: IMAGE_BASE >>> 0,
    mappedSet: MAPPED_SET >>> 0,
    set: SET >>> 0,
    profileRow: profile.row,
    profileWhere: profile.where,
    named: NAMED.map((i) => profile.cells[i]),
    decoded: profileDecoded !== null,
    decodeKeys: profileDecoded && typeof profileDecoded === 'object' ? Object.keys(profileDecoded) : null,
  }));
  process.exit(0);
}

const tag = mode === 'discover' ? 'q3' : mode === 'effect' ? 'q3b' : mode === 'color' ? 'q3c' : mode === 'commit' ? 'q3d' : 'q4';
const outDir = resolve(ROOT, 'work/out');
const screenDir = resolve(outDir, 'screens');
const nvramFile = resolve(outDir, 'nvram', tag + '.json');
const logPath = resolve(outDir, tag + '.jsonl');
mkdirSync(screenDir, { recursive: true });
mkdirSync(dirname(nvramFile), { recursive: true });
writeFileSync(logPath, '');

const emit = (x) => {
  const line = JSON.stringify({ mode, ...x });
  appendFileSync(logPath, line + '\n');
  console.log(line);
};

process.env.OM_EMU_NVRAM = nvramFile;
const fw = { rom: loadImage(), resBlock: loadBlock() };
let sessionsOpened = 0;

function openPlayer() {
  sessionsOpened += 1;
  emit({ step: 'open-session', n: sessionsOpened, nvram: nvramFile });
  const pl = new Player(
    { ...PLAYER_PARSER, no_browser: true, idle: 'off', a15: 'on', out: '<out>', no_wait_on_error: true },
    { ...fw, nand: loadNand(), createHash, wallClock: () => performance.now() / 1000,
      machine: { coverage: { mark() {}, stub() {} } }, nvram: fileNvram(nvramFile) },
  );
  pl.camapp_components = true;
  pl.camapp_native_tra = true;
  pl.open_session();
  return pl;
}

function cpuOf(mdr) {
  const a = mdr >>> 0;
  if (a >= (IMAGE_BASE >>> 0) && a < ((IMAGE_BASE + 0x2000000) >>> 0)) return a;
  if (a >= 0x50000000 && a < 0x52000000) return (a - 0x50000000 + IMAGE_BASE) >>> 0;
  return a;
}

function attach(pl) {
  const s = pl.session;
  const l = s.lab;
  const raw = [];
  const watch = (op, address) => {
    try {
      l.observe(address, (_lab, r) => {
        raw.push({
          op, d0: r.d0 >>> 0, d1: r.d1 >>> 0, a0: r.a0 >>> 0, a1: r.a1 >>> 0, mdr: r.mdr >>> 0,
        });
      }, 'obs-t16-' + op);
      return null;
    } catch (e) { return String(e.message || e).slice(0, 240); }
  };
  const hooks = {
    set: watch('set', SET),
    mappedSet: watch('mapped-set', MAPPED_SET),
    mappedWhole: watch('mapped-whole', MAPPED_WHOLE),
    wholeCopy: watch('whole-copy', WHOLE_COPY),
    wholeWrap: watch('whole-wrap', WHOLE_WRAP),
    span: watch('span', SPAN),
    span2: watch('span2', SPAN2),
  };
  const idle = (ms) => {
    const to = l.lab_time() + ms * 1e6;
    while (l.lab_time() < to) s.idle_slice(Math.min(to, l.lab_time() + 50e6));
  };
  const readOne = (index) => u16(l.call(GET, { d0: KEY, d1: index, a0: 0 }, null, null, 2000000).d0);
  const readAll = () => Array.from({ length: 16 }, (_, i) => readOne(i));
  const readUi = (id) => {
    try { return u16(l.call(MAPPED_GET, { d0: id }, null, null, 2000000).d0); }
    catch (e) { return 'err:' + String(e.message || e).slice(0, 80); }
  };
  const readWatch = () => {
    const out = {};
    for (const id of TYPE_IDS) out[id] = readUi(id);
    for (const id of [2017, 2031, 2034]) out[id] = readUi(id);
    return out;
  };
  const take = () => raw.splice(0, raw.length);
  const classify = (rows) => {
    const key5 = [];
    const mapped = [];
    const bulk = [];
    const other = [];
    for (const w of rows) {
      const rec = {
        op: w.op, d0: u16(w.d0), d1: u16(w.d1), a1: u16(w.a1),
        mdr: w.mdr >>> 0, cpu: cpuOf(w.mdr),
      };
      if (w.op === 'set' && rec.d0 === KEY) key5.push({ index: rec.d1, value: rec.a1, mdr: rec.mdr, cpu: rec.cpu, op: 'set' });
      else if (w.op === 'mapped-set' || w.op === 'mapped-whole') mapped.push(rec);
      else if (w.op !== 'set') bulk.push(rec);
      else other.push(rec);
    }
    const callers = new Set(key5.map((r) => r.mdr));
    for (const r of mapped) if (r.d0 === 2017 || r.d0 === 2031 || r.d0 === 2034) callers.add(r.mdr);
    const sameCaller = other.filter((r) => callers.has(r.mdr));
    const tally = {};
    for (const r of other) tally[r.d0] = (tally[r.d0] || 0) + 1;
    return {
      key5b82: key5,
      mapped,
      bulk,
      sameCaller,
      otherCount: other.length,
      otherKeys: tally,
      otherSample: other.slice(0, 30),
    };
  };
  let shotN = 0;
  const fallbackTexts = () => l.draw_log.filter((d) => d.op === 'text' && d.text).slice(-24).map((d) => d.text);
  const snap = (step, extra = {}) => {
    const cells = readAll();
    const writes = classify(take());
    let texts = [];
    let textError = null;
    let shot = null;
    let shotError = null;
    let frame = null;
    const drawn = fallbackTexts();
    try { frame = s.frame('boundary'); }
    catch (e) { shotError = String(e.message || e).slice(0, 300); }
    const size = frame ? [frame[0], frame[1]] : [900, 600];
    try { texts = screenTexts(l.draw_log, size).map((t) => t.text); }
    catch (e) {
      textError = String(e.message || e).slice(0, 180);
      texts = drawn;
    }
    if (frame) {
      try {
        shotN += 1;
        const name = tag + '-' + String(shotN).padStart(4, '0') + '-' + step.replace(/[^a-zA-Z0-9_-]/g, '_') + '.png';
        const file = resolve(screenDir, name);
        write_png(file, frame[0], frame[1], words_to_rgb(frame[2]));
        shot = 'work/out/screens/' + name;
      } catch (e) { shotError = String(e.message || e).slice(0, 300); }
    }
    let screen = null;
    let gui = null;
    try {
      const st = s.status();
      screen = st.screen;
      gui = st.gui_name;
    } catch (e) { screen = String(e.message || e).slice(0, 120); }
    const side = classify(take());
    const unnamed = UNNAMED.map((i) => cells[i]);
    emit({
      step, t: Date.now(), cells, unnamed, named: NAMED.map((i) => cells[i]),
      writes, side, texts, drawn, textError, shot, shotError, screen, gui, ...extra,
    });
    return { cells, texts, drawn, screen, writes, shotError };
  };
  const guard = (input, fn) => {
    try { fn(); return null; }
    catch (e) {
      emit({ step: 'input-error', input, boundary: String(e.message || e).slice(0, 400) });
      return String(e.message || e);
    }
  };
  const press = (id) => guard({ type: 'key', id }, () => {
    pl.run_input({ type: 'key', id, action: 'down' });
    idle(80);
    pl.run_input({ type: 'key', id, action: 'up' });
    idle(450);
  });
  const dial = (id, detents) => guard({ type: 'dial', id, detents }, () => {
    pl.run_input({ type: 'dial', id, detents });
    idle(400);
  });
  const touch = (x, y) => guard({ type: 'touch', x, y }, () => {
    pl.run_input({ type: 'touch', action: 'down', x, y });
    idle(200);
    pl.run_input({ type: 'touch', action: 'up', x, y });
    idle(500);
  });
  const sw = (id, value) => guard({ type: 'switch', id, value }, () => {
    pl.run_input({ type: 'switch', id, value });
    idle(700);
  });
  const posted = () => (l.store_log?.nvram?.saves ?? []).filter((x) => x.posted).length;
  return { pl, s, l, idle, readAll, readWatch, snap, press, dial, sw, touch, posted, hooks, take };
}

function delta(before, after) {
  const out = [];
  for (let i = 0; i < 16; i++) if (before[i] !== after[i]) out.push({ i, was: before[i], now: after[i] });
  return out;
}
function interesting(texts, watch) {
  const blob = (texts || []).join('\n');
  if (/toy\s*photo|vintage|partial\s*color|pin\s*hole|\bIII\b/i.test(blob)) return true;
  if (!watch) return false;
  return watch[364] === 3 || watch[657] === 3 || watch[659] === 3;
}
function savesOf(ctx) {
  const saves = ctx.l.store_log?.nvram?.saves ?? [];
  return saves.map((x) => ({ name: x.name, posted: !!x.posted, bytes: x.data ? x.data.length : (x.bytes ?? null) }));
}

async function boot(ctx) {
  ctx.idle(1500);
  ctx.sw('still_movie', 2);
  ctx.snap('still-movie');
  ctx.sw('mode_dial', 2);
  ctx.snap('mode-dial');
  const watch = ctx.readWatch();
  ctx.snap('after-mode', { watch });
  return watch;
}

function saveStock(ctx, label) {
  const before = ctx.posted();
  if (ctx.s.screen() === 'shooting') {
    ctx.press('menu');
    ctx.snap(label + '-menu-open', { posted: ctx.posted(), saves: savesOf(ctx) });
  }
  for (let n = 0; n < 6; n++) {
    ctx.press('menu');
    ctx.snap(label + '-menu-' + n, { posted: ctx.posted(), screen: ctx.s.screen(), saves: savesOf(ctx) });
    if (ctx.s.screen() === 'shooting' && ctx.posted() > before) break;
  }
  ctx.snap(label + '-save-done', { posted: ctx.posted(), before, saves: savesOf(ctx) });
  return ctx.posted() > before;
}

function exercise(ctx, label, entryKey) {
  const dirs = ['up', 'down', 'left', 'right'];
  for (const key of dirs) {
    if (key === entryKey) continue;
    ctx.press(key);
    ctx.snap(label + '-move-' + key);
  }
  ctx.press('ok');
  const confirmed = ctx.snap(label + '-confirm');
  const saved = saveStock(ctx, label + '-after-confirm');
  ctx.sw('creative_dial', 1);
  ctx.snap(label + '-leave-art');
  ctx.sw('creative_dial', 3);
  ctx.snap(label + '-reopen-art');
  ctx.press('ok');
  ctx.snap(label + '-reopen-ok');
  ctx.press('right');
  const moved = ctx.snap(label + '-reopen-move');
  const blob = (moved.texts || []).join('\n');
  if (/cancel/i.test(blob)) {
    ctx.press('menu');
    ctx.snap(label + '-cancel-menu');
  } else {
    ctx.press('menu');
    ctx.snap(label + '-cancel-menu');
  }
  const afterCancel = ctx.snap(label + '-after-cancel');
  const resetBlob = (afterCancel.texts || []).concat(confirmed.texts || []).join('\n');
  let reset = false;
  if (/reset/i.test(resetBlob)) {
    reset = true;
    ctx.press('info');
    ctx.snap(label + '-reset-info');
  }
  return { saved, reset, confirmedTexts: confirmed.texts };
}

function gotoArt(ctx, index, artScreen) {
  ctx.sw('creative_dial', 1);
  ctx.snap('via-color-' + index);
  ctx.sw('creative_dial', 3);
  const rec = ctx.snap('via-art-' + index, { watch: ctx.readWatch() });
  for (let k = 0; k < index; k++) ctx.dial('main', 1);
  if (index > 0) ctx.snap('via-at-' + index, { watch: ctx.readWatch(), artScreen, screenNow: ctx.s.screen() });
  return rec;
}

function navigate(ctx) {
  const found = [];
  const seen = [];
  const deadline = Date.now() + 16 * 60 * 1000;
  const budget = () => Date.now() > deadline;
  ctx.sw('creative_dial', 3);
  const opened = ctx.snap('art-open', { watch: ctx.readWatch() });
  const artScreen = opened.screen;
  for (let i = 0; i < 40 && !budget(); i++) {
    if (i > 0) ctx.dial('main', 1);
    const watch = ctx.readWatch();
    const rec = ctx.snap('main-' + i, { watch, artScreen });
    const sig = (rec.texts || []).join('|');
    if (i > 0 && seen.some((row) => row.sig === sig)) {
      emit({ step: 'main-cycle', at: i });
      break;
    }
    seen.push({ sig, watch, texts: rec.texts, hit: interesting(rec.texts, watch) });
    if (ctx.s.screen() !== artScreen) {
      emit({ step: 'left-art-during-main', at: i, screen: ctx.s.screen() });
      break;
    }
  }
  let targets = seen.map((row, i) => i).filter((i) => seen[i].hit);
  if (!targets.length) targets = seen.map((_, i) => i).slice(0, 8);
  emit({
    step: 'probe-plan', artScreen, steps: seen.length, targets,
    samples: seen.map((row) => ({ text: (row.texts || []).slice(0, 8), hit: row.hit, watch: row.watch })),
  });
  for (const index of targets) {
    if (budget() || found.length >= 3) break;
    gotoArt(ctx, index, artScreen);
    const before = ctx.readAll();
    let hit = null;
    for (let sub = 0; sub < 4 && !budget() && !hit; sub++) {
      if (sub > 0) ctx.dial('sub', 1);
      const rec = ctx.snap('idx-' + index + '-sub-' + sub, { watch: ctx.readWatch() });
      const changed = delta(before, rec.cells);
      if (changed.some((d) => NAMED.includes(d.i))) hit = { via: 'sub-' + sub, changed };
      else if (changed.length) emit({ step: 'unnamed-delta', at: 'idx-' + index + '-sub-' + sub, changed });
    }
    for (const key of ['right', 'left', 'up', 'down', 'info', 'ok']) {
      if (budget() || hit) break;
      const mark = ctx.readAll();
      ctx.press(key);
      const rec = ctx.snap('idx-' + index + '-' + key, { watch: ctx.readWatch() });
      const changed = delta(mark, rec.cells);
      if (changed.some((d) => NAMED.includes(d.i))) hit = { via: key, changed };
      else if (changed.length) emit({ step: 'unnamed-delta', at: 'idx-' + index + '-' + key, changed });
      if (!hit && key === 'ok' && ctx.s.screen() !== artScreen) break;
    }
    if (hit) {
      const which = hit.changed.filter((d) => NAMED.includes(d.i)).map((d) => ({ index: d.i, ui: UI[d.i], was: d.was, now: d.now }));
      emit({ step: 'editor-hit', index, via: hit.via, which, changed: hit.changed });
      const ex = exercise(ctx, 'ed-' + index + '-' + String(hit.via).replace(/[^a-z0-9_-]/gi, ''), hit.via);
      found.push({ index, via: hit.via, which, ex });
    }
  }
  emit({ step: 'navigate-done', found: found.length, budget: budget() });
  return found;
}

function namedHit(before, after) {
  return delta(before, after).filter((d) => NAMED.includes(d.i));
}

function effectRoute(ctx) {
  const found = [];
  const targets = [
    { dials: 10, name: 'pinhole-iii', expect: 'Pin Hole@A02B@' },
    { dials: 14, name: 'vintage-iii', expect: 'Vintage@A02B@' },
    { dials: 3, name: 'partial-iii', expect: 'Partial Color@A02B@' },
  ];
  ctx.sw('creative_dial', 3);
  ctx.snap('art-open', { watch: ctx.readWatch() });
  const points = [[840, 440], [450, 450], [450, 250], [80, 150], [486, 200], [636, 170]];
  for (const target of targets) {
    if (found.length >= 3) break;
    for (let i = 1; i <= target.dials; i++) {
      ctx.dial('main', 1);
      ctx.snap(target.name + '-dial-' + i);
    }
    const landed = ctx.snap(target.name + '-landed', { watch: ctx.readWatch() });
    const blob = (landed.texts || []).join('\n');
    if (!blob.includes(target.expect)) {
      emit({ step: 'land-mismatch', target: target.name, expect: target.expect, texts: landed.texts, screen: landed.screen });
    }
    const before = landed.cells;
    const consider = (via, rec) => {
      const hit = namedHit(before, rec.cells);
      if (!hit.length) {
        const extra = delta(before, rec.cells);
        if (extra.length) emit({ step: 'unnamed-delta', at: target.name + '-' + via, extra });
        return false;
      }
      emit({ step: 'editor-hit', target: target.name, via, which: hit.map((d) => ({ index: d.i, ui: UI[d.i], was: d.was, now: d.now })), changed: delta(before, rec.cells) });
      const ex = exercise(ctx, target.name + '-' + via, via);
      found.push({ name: target.name, via, which: hit, ex });
      return true;
    };
    ctx.press('up');
    let rec = ctx.snap(target.name + '-effect', { watch: ctx.readWatch() });
    if (consider('up', rec)) continue;
    for (let i = 1; i <= 4; i++) {
      ctx.dial('main', 1);
      rec = ctx.snap(target.name + '-effect-dial-' + i, { watch: ctx.readWatch() });
      if (consider('effect-dial-' + i, rec)) break;
    }
    if (found.some((f) => f.name === target.name)) continue;
    for (let i = 1; i <= 4; i++) ctx.dial('main', -1);
    ctx.snap(target.name + '-effect-rewound');
    ctx.press('ok');
    rec = ctx.snap(target.name + '-effect-ok', { watch: ctx.readWatch() });
    if (consider('effect-ok', rec)) continue;
    ctx.press('down');
    rec = ctx.snap(target.name + '-mode-again');
    if (consider('down', rec)) continue;
    for (const [x, y] of points) {
      ctx.touch(x, y);
      rec = ctx.snap(target.name + '-touch-' + x + '-' + y, { watch: ctx.readWatch() });
      if (consider('touch-' + x + '-' + y, rec)) break;
    }
    if (found.some((f) => f.name === target.name)) continue;
    for (const key of ['info', 'ok', 'js_press', 'js_right', 'js_up']) {
      ctx.press(key);
      rec = ctx.snap(target.name + '-' + key, { watch: ctx.readWatch() });
      if (consider(key, rec)) break;
      if (rec.screen === 'menu' || (rec.texts || []).join(' ').includes('Super Control')) {
        ctx.press('menu');
        ctx.snap(target.name + '-leave-' + key);
      }
    }
    if (!found.some((f) => f.name === target.name) && ctx.s.screen() !== 'direct') {
      ctx.sw('creative_dial', 1);
      ctx.snap(target.name + '-via-color');
      ctx.sw('creative_dial', 3);
      ctx.snap(target.name + '-reopen', { watch: ctx.readWatch() });
    }
  }
  emit({ step: 'effect-done', found: found.length });
  return found;
}

function colorRoute(ctx) {
  const found = [];
  const stops = [
    { dials: 10, name: 'pinhole-iii', expect: 'Pin Hole@A02B@' },
    { dials: 14, name: 'vintage-iii', expect: 'Vintage@A02B@' },
    { dials: 3, name: 'partial-iii', expect: 'Partial Color@A02B@' },
  ];
  ctx.sw('creative_dial', 3);
  ctx.snap('art-open', { watch: ctx.readWatch() });
  const arms = (label, before) => {
    const keys = ['right', 'left', 'down', 'ok'];
    for (const key of keys) {
      if (found.some((f) => f.name === label)) return;
      ctx.press(key);
      const rec = ctx.snap(label + '-' + key, { watch: ctx.readWatch() });
      const hit = namedHit(before, rec.cells);
      if (hit.length) {
        emit({ step: 'editor-hit', target: label, via: key, which: hit.map((d) => ({ index: d.i, ui: UI[d.i], was: d.was, now: d.now })), changed: delta(before, rec.cells), texts: rec.texts, drawn: rec.drawn });
        const ex = exercise(ctx, label + '-' + key, key);
        found.push({ name: label, via: key, which: hit, ex });
      } else {
        const extra = delta(before, rec.cells);
        if (extra.length) emit({ step: 'unnamed-delta', at: label + '-' + key, extra });
      }
    }
  };
  for (const stop of stops) {
    for (let i = 1; i <= stop.dials; i++) {
      ctx.dial('main', 1);
      if (i === stop.dials) ctx.snap(stop.name + '-landed', { watch: ctx.readWatch() });
      else ctx.snap(stop.name + '-dial-' + i);
    }
    const landed = ctx.readAll();
    ctx.press('up');
    const up1 = ctx.snap(stop.name + '-up1', { watch: ctx.readWatch() });
    emit({ step: 'surface', target: stop.name, which: 'up1', texts: up1.texts, drawn: up1.drawn, shotError: up1.shotError, screen: up1.screen });
    arms(stop.name + '-up1', landed);
    if (!found.some((f) => f.name.startsWith(stop.name))) {
      ctx.press('up');
      const up2 = ctx.snap(stop.name + '-up2', { watch: ctx.readWatch() });
      emit({ step: 'surface', target: stop.name, which: 'up2', texts: up2.texts, drawn: up2.drawn, shotError: up2.shotError, screen: up2.screen });
      arms(stop.name + '-up2', landed);
    }
    if (!found.some((f) => f.name.startsWith(stop.name))) {
      ctx.press('ok');
      const applied = ctx.snap(stop.name + '-applied', { watch: ctx.readWatch() });
      emit({ step: 'surface', target: stop.name, which: 'applied', texts: applied.texts, drawn: applied.drawn, screen: applied.screen });
      if (applied.screen === 'shooting') {
        ctx.press('info');
        const info = ctx.snap(stop.name + '-shoot-info', { watch: ctx.readWatch() });
        const hit = namedHit(landed, info.cells);
        if (hit.length) {
          emit({ step: 'editor-hit', target: stop.name, via: 'shoot-info', which: hit });
          found.push({ name: stop.name, via: 'shoot-info', which: hit, ex: exercise(ctx, stop.name + '-shoot-info', 'info') });
        } else {
          for (const key of ['up', 'down', 'left', 'right']) {
            ctx.press(key);
            const rec = ctx.snap(stop.name + '-shoot-' + key);
            const moved = namedHit(landed, rec.cells);
            if (moved.length) {
              emit({ step: 'editor-hit', target: stop.name, via: 'shoot-' + key, which: moved, changed: delta(landed, rec.cells) });
              found.push({ name: stop.name, via: 'shoot-' + key, which: moved, ex: exercise(ctx, stop.name + '-shoot-' + key, key) });
              break;
            }
          }
        }
      }
    }
    if (ctx.s.screen() !== 'direct') {
      ctx.sw('creative_dial', 1);
      ctx.snap(stop.name + '-via-color');
      ctx.sw('creative_dial', 3);
      ctx.snap(stop.name + '-reopen');
    }
  }
  emit({ step: 'color-done', found: found.length });
  return found;
}

function commitRoute(ctx) {
  const found = [];
  ctx.sw('creative_dial', 3);
  ctx.snap('art-open');
  for (let i = 1; i <= 27; i++) {
    ctx.dial('main', 1);
    if (i === 27 || i === 10 || i === 24) ctx.snap('dial-' + i);
  }
  const before = ctx.readAll();
  const note = (step, rec) => {
    const hit = namedHit(before, rec.cells);
    emit({ step: 'commit-check', at: step, hit, changed: delta(before, rec.cells), texts: rec.texts, drawn: (rec.drawn || []).slice(-8), screen: rec.screen, shotError: rec.shotError, key5: rec.writes.key5b82 });
    if (hit.length && !found.length) {
      const ex = exercise(ctx, 'commit-' + step, 'ok');
      found.push({ via: step, hit, ex });
    }
  };
  ctx.press('up');
  note('partial-up', ctx.snap('partial-up', { watch: ctx.readWatch() }));
  if (!found.length) {
    ctx.dial('main', 1);
    note('partial-dial', ctx.snap('partial-dial'));
  }
  if (!found.length) {
    ctx.press('right');
    note('partial-right', ctx.snap('partial-right'));
  }
  if (!found.length) {
    ctx.press('ok');
    note('partial-ok', ctx.snap('partial-ok'));
  }
  if (!found.length && ctx.s.screen() === 'shooting') {
    ctx.press('ok');
    note('scp-open', ctx.snap('scp-open'));
  }
  if (!found.length && ctx.s.screen() === 'scp') {
    ctx.press('ok');
    note('scp-ok', ctx.snap('scp-ok'));
    for (const key of ['right', 'left', 'up', 'down']) {
      if (found.length) break;
      ctx.press(key);
      note('scp-' + key, ctx.snap('scp-' + key));
    }
  }
  emit({ step: 'commit-done', found: found.length, screen: ctx.s.screen() });
  return found;
}

let pl = null;
try {
  if (mode === 'trial') {
    pl = openPlayer();
    let ctx = attach(pl);
    emit({ step: 'hooks', hooks: ctx.hooks, seed: 'not yet' });
    await boot(ctx);
    const fresh = ctx.snap('trial-fresh', { watch: ctx.readWatch() });
    const wrote = [];
    for (const i of UNNAMED) {
      const value = profile.cells[i] & 0xffff;
      const ret = ctx.l.call(SET, { d0: KEY, d1: i, a0: 0, a1: value }, null, null, 2000000);
      wrote.push({ i, value, ret: ret.d0 >>> 0 });
    }
    const seeded = ctx.snap('seed-profile-a', {
      note: 'labelled seed write of profile A unnamed cells only; indices 5, 12 and 13 not written',
      wrote, decoded: decodeCells(ctx.readAll()),
    });
    const unnamedOk = UNNAMED.every((i) => seeded.cells[i] === (profile.cells[i] & 0xffff));
    const namedOk = NAMED.every((i) => seeded.cells[i] === 3200);
    emit({ step: 'seed-check', unnamedOk, namedOk });
    saveStock(ctx, 'seed');
    emit({ step: 'seed-session-end', saves: savesOf(ctx), posted: ctx.posted() });
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl);
    ctx.idle(2000);
    const booted = ctx.snap('trial-session-2-boot', {
      decoded: decodeCells(ctx.readAll()),
      loaded: ctx.l.store_log?.nvram?.loaded ?? null,
      wantDecoded: profileDecoded,
    });
    emit({
      step: 'trial-boot-compare',
      unnamedMatch: UNNAMED.every((i) => booted.cells[i] === (profile.cells[i] & 0xffff)),
      named: NAMED.map((i) => booted.cells[i]),
    });
    const found = navigate(ctx);
    saveStock(ctx, 'trial-final');
    emit({ step: 'trial-session-2-end', found: found.length, saves: savesOf(ctx) });
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl);
    ctx.idle(2000);
    ctx.snap('trial-session-3', {
      decoded: decodeCells(ctx.readAll()),
      wantDecoded: profileDecoded,
      loaded: ctx.l.store_log?.nvram?.loaded ?? null,
    });
    pl.close_session();
    pl = null;
  } else if (mode === 'commit') {
    pl = openPlayer();
    let ctx = attach(pl);
    emit({ step: 'hooks', hooks: ctx.hooks });
    await boot(ctx);
    const found = commitRoute(ctx);
    if (found.length) {
      saveStock(ctx, 'q3d-final');
      emit({ step: 'q3d-session-1-end', found: found.length, posted: ctx.posted() });
      pl.close_session();
      pl = null;
      pl = openPlayer();
      ctx = attach(pl);
      ctx.idle(2000);
      ctx.snap('q3d-session-2', { loaded: ctx.l.store_log?.nvram?.loaded ?? null });
    } else emit({ step: 'q3d-session-1-end', found: 0, note: 'no editor opened; second session not started' });
    if (pl) pl.close_session();
    pl = null;
  } else if (mode === 'color') {
    pl = openPlayer();
    let ctx = attach(pl);
    emit({ step: 'hooks', hooks: ctx.hooks });
    await boot(ctx);
    const found = colorRoute(ctx);
    if (found.length) {
      saveStock(ctx, 'q3c-final');
      emit({ step: 'q3c-session-1-end', found: found.length, saves: savesOf(ctx), posted: ctx.posted() });
      pl.close_session();
      pl = null;
      pl = openPlayer();
      ctx = attach(pl);
      ctx.idle(2000);
      ctx.snap('q3c-session-2', { loaded: ctx.l.store_log?.nvram?.loaded ?? null });
    } else {
      emit({ step: 'q3c-session-1-end', found: 0, note: 'no editor opened; second session not started' });
    }
    if (pl) pl.close_session();
    pl = null;
  } else if (mode === 'effect') {
    pl = openPlayer();
    let ctx = attach(pl);
    emit({ step: 'hooks', hooks: ctx.hooks });
    await boot(ctx);
    const found = effectRoute(ctx);
    if (found.length) {
      saveStock(ctx, 'q3b-final');
      emit({ step: 'q3b-session-1-end', found: found.length, saves: savesOf(ctx), posted: ctx.posted() });
      pl.close_session();
      pl = null;
      pl = openPlayer();
      ctx = attach(pl);
      ctx.idle(2000);
      ctx.snap('q3b-session-2', { loaded: ctx.l.store_log?.nvram?.loaded ?? null });
    } else {
      emit({ step: 'q3b-session-1-end', found: 0, note: 'no editor opened; second session not started' });
    }
    if (pl) pl.close_session();
    pl = null;
  } else {
    pl = openPlayer();
    let ctx = attach(pl);
    emit({ step: 'hooks', hooks: ctx.hooks });
    await boot(ctx);
    ctx.snap('stock-boot-cells', { watch: ctx.readWatch() });
    const found = navigate(ctx);
    saveStock(ctx, 'q3-final');
    emit({ step: 'q3-session-1-end', found: found.length, saves: savesOf(ctx), posted: ctx.posted() });
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl);
    ctx.idle(2000);
    ctx.snap('q3-session-2', { loaded: ctx.l.store_log?.nvram?.loaded ?? null });
    pl.close_session();
    pl = null;
  }
  emit({ step: 'done', sessionsOpened });
} catch (e) {
  emit({ step: 'fatal', boundary: String(e && e.stack ? e.stack : e).slice(0, 2500), sessionsOpened });
  process.exitCode = 1;
} finally {
  if (pl && pl.session) {
    try { pl.close_session(); } catch { /* already closed */ }
  }
}
