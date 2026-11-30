// T16b storage watch. Dry mode imports and exits without open_session.
// q3: absent NVRAM, watch, Pin Hole / Vintage / Partial Color route, save, second session.
// q4: labelled seed of profile A unnamed words, save, reopen, the same route, further session.
import { readFileSync, appendFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const mode = process.argv[2];
const checkout = process.argv[3];
const tag = process.argv[4] || mode;
if (!mode || !checkout) {
  console.error('usage: node26 work/scripts/watch_v1.mjs <dry|q3|q4> om-emu [tag]');
  process.exit(2);
}
process.env.OM_EMU_NVRAM = 'off';
process.env.OM_EMU_MODEL = 'E147';

const ROOT = resolve(checkout, '..');
const IDENTITY = resolve(ROOT, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/identity.json');
const CODEC = resolve(ROOT, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs');
const ROW = 'c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816:p-a-save:pas-presave';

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
const native = (address) => (0x50000000 + (address - IMAGE_BASE)) >>> 0;
const SET = native(0x60063431);
const COMMIT = native(0x600634ee);
const u16 = (v) => (v >>> 0) & 0xffff;

function loadProfile() {
  const doc = JSON.parse(readFileSync(IDENTITY, 'utf8'));
  const row = doc.rows[ROW];
  if (!row) throw new Error('pas-presave row missing');
  const cells = row.before.cells5b82;
  if (!Array.isArray(cells) || cells.length !== 16) throw new Error('pas-presave cells missing');
  return { cells, row: ROW };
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
  catch (e) { return { error: String(e.message || e).slice(0, 240) }; }
}

const profile = loadProfile();
const profileDecoded = decodeCells(profile.cells);

if (mode === 'dry') {
  console.log(JSON.stringify({
    mode: 'dry',
    open_session: false,
    playerConstructed: false,
    imageBase: IMAGE_BASE >>> 0,
    set: SET >>> 0,
    commit: COMMIT >>> 0,
    profileRow: profile.row,
    unnamed: UNNAMED.map((i) => profile.cells[i]),
    named: NAMED.map((i) => profile.cells[i]),
    decoded: profileDecoded,
  }));
  process.exit(0);
}
if (mode !== 'q3' && mode !== 'q4') {
  console.error('mode must be dry, q3 or q4');
  process.exit(2);
}

const outDir = resolve(ROOT, 'work/out');
const screenDir = resolve(outDir, 'screens');
const nvramFile = resolve(outDir, 'nvram', tag + '.json');
const logPath = resolve(outDir, tag + '.jsonl');
mkdirSync(screenDir, { recursive: true });
mkdirSync(resolve(outDir, 'nvram'), { recursive: true });
mkdirSync(resolve(outDir, 'player-out', tag), { recursive: true });

const emit = (x) => {
  const line = JSON.stringify({ mode, ...x });
  appendFileSync(logPath, line + '\n');
  console.log(line);
};

const fw = { rom: loadImage(), resBlock: loadBlock() };
let sessionsOpened = 0;

function openPlayer() {
  sessionsOpened += 1;
  const absent = !existsSync(nvramFile);
  emit({ step: 'open-session', n: sessionsOpened, nvram: nvramFile, nvramAbsent: absent, env: process.env.OM_EMU_NVRAM });
  const pl = new Player(
    { ...PLAYER_PARSER, debug_api: true, no_browser: true, idle: 'off', a15: 'on', out: resolve(outDir, 'player-out', tag), no_wait_on_error: true },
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

function aliasOf(ram) {
  const a = ram >>> 0;
  if ((a & 0x40000000) !== 0x40000000) return a;
  const inRange = (a >= 0x40000000 && a <= 0x47ffffff) || (a >= 0x60000000 && a <= 0x7fffffff);
  if (!inRange) return a;
  return (a & 0x3fffffff) | 0x80000000;
}

function locate(sim) {
  const readU = (addr) => {
    try { return { addr, value: sim.u32(addr) >>> 0, error: null }; }
    catch (e) { return { addr, value: null, error: String(e.message || e).slice(0, 180) }; }
  };
  const gate = readU(0xA32A9908);
  const ptrA = readU(0xA32B46D0);
  const ptrB = readU(0xA32AC6D0);
  const useA = gate.value !== null && gate.value !== 0 && ptrA.value;
  const ram = (useA ? ptrA.value : ptrB.value) >>> 0;
  return { gate, ptrA, ptrB, useA: !!useA, ram, alias: aliasOf(ram) };
}

function readCells(sim, ram) {
  const b = sim.read(ram >>> 0, 32);
  const cells = [];
  for (let i = 0; i < 16; i++) cells.push(b[i * 2] | (b[i * 2 + 1] << 8));
  return cells;
}

function debugCall(pl, body) {
  try {
    const seq = pl.submit({ type: 'debug', ...body });
    pl.tick();
    return pl.pop_result(seq);
  } catch (e) {
    return { error: String(e && e.stack ? e.stack : e).slice(0, 600) };
  }
}

function attach(pl) {
  const s = pl.session;
  const l = s.lab;
  const sim = l.sim;
  const loc = locate(sim);
  let cellsAtArm = null;
  let armReadError = null;
  try { cellsAtArm = readCells(sim, loc.ram); }
  catch (e) { armReadError = String(e.message || e).slice(0, 240); }
  const ranges = [];
  if (loc.ram) ranges.push({ addr: loc.ram >>> 0, len: 32, kind: 'w' });
  if (loc.alias && (loc.alias >>> 0) !== (loc.ram >>> 0)) ranges.push({ addr: loc.alias >>> 0, len: 32, kind: 'w' });
  const probeRes = ranges.length ? debugCall(pl, { op: 'probe', mem: ranges }) : { error: 'storage pointer is 0; range watch not armed' };
  const commits = [];
  let commitOther = 0;
  let hookError = null;
  try {
    l.observe(COMMIT, (_lab, r) => {
      const key = u16(r.d0);
      if (key !== KEY) { commitOther += 1; return; }
      commits.push({
        key, index: u16(r.d1), value: u16(r.a1), base: r.a0 >>> 0,
        mdr: r.mdr >>> 0, cpu: cpuOf(r.mdr),
      });
    }, 'obs-t16b-commit');
  } catch (e) { hookError = String(e.message || e).slice(0, 240); }
  emit({
    step: 'arm',
    loc, cellsAtArm, armReadError, ranges,
    probeError: probeRes && probeRes.error ? probeRes.error : null,
    probe: probeRes && probeRes.debug ? probeRes.debug : null,
    hookError, commit: COMMIT >>> 0,
    unwatched: 'boot, store init and camapp start run inside open_session before this arm',
  });

  const idle = (ms) => {
    const to = l.lab_time() + ms * 1e6;
    while (l.lab_time() < to) s.idle_slice(Math.min(to, l.lab_time() + 50e6));
  };
  const takeCommits = () => {
    const rows = commits.splice(0, commits.length);
    const other = commitOther;
    commitOther = 0;
    return { rows, other };
  };
  const takeHits = () => {
    const res = debugCall(pl, { op: 'hits' });
    if (!res || res.error) return { error: res ? res.error : 'no result', hits: [], dropped: null };
    const d = res.debug || {};
    const hits = (d.hits || []).map((h) => ({
      kind: h.kind, pc: h.pc, addr: h.addr, size: h.size, dir: h.dir, value: h.value,
      mdr: h.regs ? h.regs.mdr : null, caller: h.regs && h.regs.mdr ? cpuOf(parseInt(h.regs.mdr, 16)) : null,
      lab_ns: h.lab_ns,
    }));
    return { hits, dropped: d.dropped ?? 0, counts: d.counts || null, error: null };
  };
  let shotN = 0;
  const fallbackTexts = () => l.draw_log.filter((d) => d.op === 'text' && d.text).slice(-24).map((d) => d.text);
  const snap = (step, extra = {}) => {
    let cells = null;
    let readError = null;
    try { cells = readCells(sim, loc.ram); }
    catch (e) { readError = String(e.message || e).slice(0, 180); }
    const writes = takeHits();
    const commit = takeCommits();
    let texts = [];
    let textError = null;
    let shot = null;
    let shotError = null;
    let frame = null;
    const drawn = fallbackTexts();
    try { frame = s.frame('boundary'); }
    catch (e) { shotError = String(e.message || e).slice(0, 400); }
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
        write_png(resolve(screenDir, name), frame[0], frame[1], words_to_rgb(frame[2]));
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
    const sideHits = takeHits();
    const sideCommit = takeCommits();
    const unnamed = cells ? UNNAMED.map((i) => cells[i]) : null;
    emit({
      step, t: Date.now(), cells, unnamed, named: cells ? NAMED.map((i) => cells[i]) : null,
      readError, writes, sideHits, commit, sideCommit, texts, drawn, textError, shot, shotError, screen, gui, ...extra,
    });
    return { cells, texts, drawn, screen, shotError };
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
  const sw = (id, value) => guard({ type: 'switch', id, value }, () => {
    pl.run_input({ type: 'switch', id, value });
    idle(700);
  });
  const posted = () => (l.store_log?.nvram?.saves ?? []).filter((x) => x.posted).length;
  const savesOf = () => (l.store_log?.nvram?.saves ?? []).map((x) => ({ store: x.store, from: x.from, posted: !!x.posted }));
  return { pl, s, l, sim, loc, idle, snap, press, dial, sw, posted, savesOf, readCells: () => readCells(sim, loc.ram) };
}

function blob(rec) { return ((rec && rec.texts) || []).concat((rec && rec.drawn) || []).join('\n'); }
function has(rec, s) { return blob(rec).includes(s); }

function boot(ctx) {
  ctx.idle(1500);
  ctx.snap('after-arm-idle');
  ctx.sw('still_movie', 2);
  ctx.snap('still-movie');
  ctx.sw('mode_dial', 2);
  ctx.snap('mode-dial');
  ctx.sw('creative_dial', 3);
  return ctx.snap('art-open');
}

function dialTo(ctx, n, name) {
  for (let i = 1; i <= n; i++) {
    ctx.dial('main', 1);
    ctx.snap(name + '-dial-' + i);
  }
  return ctx.snap(name + '-landed');
}

function pair(ctx, label, fnFwd, fnBack) {
  fnFwd();
  ctx.snap(label + '-a');
  fnBack();
  ctx.snap(label + '-b');
}

function exercise(ctx, label) {
  pair(ctx, label + '-left', () => ctx.press('left'), () => ctx.press('right'));
  pair(ctx, label + '-right', () => ctx.press('right'), () => ctx.press('left'));
  pair(ctx, label + '-down', () => ctx.press('down'), () => ctx.press('up'));
  pair(ctx, label + '-up', () => ctx.press('up'), () => ctx.press('down'));
  pair(ctx, label + '-sub', () => ctx.dial('sub', 1), () => ctx.dial('sub', -1));
  pair(ctx, label + '-main', () => ctx.dial('main', 1), () => ctx.dial('main', -1));
  ctx.press('ok');
  const ok = ctx.snap(label + '-ok');
  if (ok.screen === 'shooting') {
    ctx.snap(label + '-back', { note: 'OK already returned to shooting; menu is not pressed here because it opens the settings menu' });
    return;
  }
  ctx.press('menu');
  ctx.snap(label + '-back');
}

function ensureArt(ctx, tag) {
  if (ctx.s.screen() === 'direct') return;
  for (let i = 0; i < 6 && ctx.s.screen() !== 'shooting'; i++) {
    ctx.press('menu');
    ctx.snap(tag + '-leave-' + i);
  }
  ctx.sw('creative_dial', 1);
  ctx.snap(tag + '-color');
  ctx.sw('creative_dial', 3);
  ctx.snap(tag + '-art');
}

function seek(ctx, token, tag) {
  ensureArt(ctx, tag);
  let rec = ctx.snap(tag + '-here');
  if (has(rec, token)) return rec;
  for (let i = 1; i <= 45; i++) {
    if (ctx.s.screen() !== 'direct') break;
    ctx.dial('main', 1);
    rec = ctx.snap(tag + '-dial-' + i);
    if (has(rec, token)) return rec;
  }
  emit({ step: 'seek-miss', tag, token, screen: rec.screen, texts: (rec.texts || []).slice(0, 8) });
  return rec;
}

function saveStock(ctx, label) {
  const before = ctx.posted();
  if (ctx.s.screen() === 'shooting') {
    ctx.press('menu');
    ctx.snap(label + '-menu-open', { posted: ctx.posted(), saves: ctx.savesOf() });
  }
  for (let n = 0; n < 8; n++) {
    ctx.press('menu');
    ctx.snap(label + '-menu-' + n, { posted: ctx.posted(), screen: ctx.s.screen(), saves: ctx.savesOf() });
    if (ctx.s.screen() === 'shooting' && ctx.posted() > before) break;
  }
  ctx.snap(label + '-save-done', { posted: ctx.posted(), before, saves: ctx.savesOf(), fileExists: existsSync(nvramFile) });
  return ctx.posted() > before;
}

function addEffects(ctx, tag) {
  ctx.press('up');
  const up = ctx.snap(tag + '-up');
  emit({ step: 'surface', target: tag, which: 'add-effects', texts: (up.texts || []).slice(0, 12), screen: up.screen, shotError: up.shotError });
  exercise(ctx, tag + '-effects');
}

function route(ctx) {
  const art = boot(ctx);
  emit({ step: 'art-screen', screen: art.screen, texts: (art.texts || []).slice(0, 8) });
  const pin = seek(ctx, 'Pin Hole@A02B@', 'pinhole');
  emit({ step: 'land-check', target: 'pinhole-iii', ok: has(pin, 'Pin Hole@A02B@'), texts: (pin.texts || []).slice(0, 8) });
  addEffects(ctx, 'pinhole');
  const vin = seek(ctx, 'Vintage@A02B@', 'vintage');
  emit({ step: 'land-check', target: 'vintage-iii', ok: has(vin, 'Vintage@A02B@'), texts: (vin.texts || []).slice(0, 8) });
  addEffects(ctx, 'vintage');
  const par = seek(ctx, 'Partial Color@A02B@', 'partial');
  emit({ step: 'land-check', target: 'partial-iii', ok: has(par, 'Partial Color@A02B@'), texts: (par.texts || []).slice(0, 8) });
  ctx.press('up');
  const parUp = ctx.snap('partial-up');
  emit({ step: 'surface', target: 'partial-iii', which: 'up', texts: (parUp.texts || []).slice(0, 12), screen: parUp.screen, shotError: parUp.shotError });
  pair(ctx, 'partial-up-left', () => ctx.press('left'), () => ctx.press('right'));
  pair(ctx, 'partial-up-right', () => ctx.press('right'), () => ctx.press('left'));
  pair(ctx, 'partial-up-down', () => ctx.press('down'), () => ctx.press('up'));
  pair(ctx, 'partial-up-up', () => ctx.press('up'), () => ctx.press('down'));
  pair(ctx, 'partial-up-sub', () => ctx.dial('sub', 1), () => ctx.dial('sub', -1));
  pair(ctx, 'partial-up-main', () => ctx.dial('main', 1), () => ctx.dial('main', -1));
  ctx.press('ok');
  const partialOk = ctx.snap('partial-ok');
  emit({ step: 'surface', target: 'partial-iii', which: 'partial-ok', screen: partialOk.screen, texts: (partialOk.texts || []).slice(0, 8), shotError: partialOk.shotError });
  ctx.press('ok');
  const scpOpen = ctx.snap('scp-open');
  emit({ step: 'surface', target: 'partial-iii', which: 'scp-open', screen: scpOpen.screen, texts: (scpOpen.texts || []).slice(0, 12), shotError: scpOpen.shotError });
  pair(ctx, 'scp-left', () => ctx.press('left'), () => ctx.press('right'));
  pair(ctx, 'scp-right', () => ctx.press('right'), () => ctx.press('left'));
  pair(ctx, 'scp-down', () => ctx.press('down'), () => ctx.press('up'));
  pair(ctx, 'scp-up', () => ctx.press('up'), () => ctx.press('down'));
  pair(ctx, 'scp-sub', () => ctx.dial('sub', 1), () => ctx.dial('sub', -1));
  pair(ctx, 'scp-main', () => ctx.dial('main', 1), () => ctx.dial('main', -1));
  ctx.press('ok');
  const scpOk = ctx.snap('scp-ok');
  emit({ step: 'surface', target: 'partial-iii', which: 'scp-ok', screen: scpOk.screen, texts: (scpOk.texts || []).slice(0, 12), shotError: scpOk.shotError });
  ctx.press('up');
  const scpUp = ctx.snap('scp-route-up');
  emit({ step: 'surface', target: 'partial-iii', which: 'scp-up', screen: scpUp.screen, texts: (scpUp.texts || []).slice(0, 12), shotError: scpUp.shotError });
  exercise(ctx, 'scp-effects');
}

let pl = null;
try {
  if (mode === 'q4') {
    pl = openPlayer();
    let ctx = attach(pl);
    boot(ctx);
    const fresh = ctx.snap('seed-before', { note: 'before the labelled seed' });
    const wrote = [];
    for (const i of UNNAMED) {
      const value = profile.cells[i] & 0xffff;
      const ret = ctx.l.call(SET, { d0: KEY, d1: i, a0: 0, a1: value }, null, null, 2000000);
      wrote.push({ i, value, ret: ret.d0 >>> 0 });
    }
    const seeded = ctx.snap('seed-profile-a', {
      note: 'labelled seed write of pas-presave unnamed cells only; indices 5, 12 and 13 not written',
      wrote, decoded: decodeCells(ctx.readCells()),
    });
    emit({
      step: 'seed-check',
      unnamedOk: !!seeded.cells && UNNAMED.every((i) => seeded.cells[i] === (profile.cells[i] & 0xffff)),
      namedOk: !!seeded.cells && NAMED.every((i) => seeded.cells[i] === 3200),
    });
    saveStock(ctx, 'seed');
    emit({ step: 'seed-session-end', saves: ctx.savesOf(), posted: ctx.posted(), fileExists: existsSync(nvramFile) });
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl);
    ctx.idle(1500);
    ctx.snap('q4-session-2-boot', { decoded: decodeCells(ctx.readCells()), loaded: ctx.l.store_log?.nvram?.loaded ?? null, want: profileDecoded });
    route(ctx);
    saveStock(ctx, 'q4-final');
    emit({ step: 'q4-session-2-end', saves: ctx.savesOf(), posted: ctx.posted() });
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl);
    ctx.idle(1500);
    ctx.snap('q4-session-3', { decoded: decodeCells(ctx.readCells()), loaded: ctx.l.store_log?.nvram?.loaded ?? null, want: profileDecoded });
    pl.close_session();
    pl = null;
  } else {
    const absent = !existsSync(nvramFile);
    emit({ step: 'nvram-absent', file: nvramFile, absent, env: process.env.OM_EMU_NVRAM });
    pl = openPlayer();
    let ctx = attach(pl);
    route(ctx);
    saveStock(ctx, 'q3-final');
    emit({ step: 'q3-session-1-end', saves: ctx.savesOf(), posted: ctx.posted(), fileExists: existsSync(nvramFile) });
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl);
    ctx.idle(1500);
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
