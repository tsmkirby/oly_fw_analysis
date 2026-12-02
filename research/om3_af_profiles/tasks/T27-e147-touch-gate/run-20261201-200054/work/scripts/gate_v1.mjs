// T27 cursor-editor gate. Passthrough instrumentation only.
// The labelled profile-A seed is the only write this script makes to key 0x5b82.
// Usage:
//   node26 work/scripts/gate_v1.mjs dry
//   node26 work/scripts/gate_v1.mjs q1
//   node26 work/scripts/gate_v1.mjs q2 <checkout> <tag>
//   node26 work/scripts/gate_v1.mjs q3 <checkout> <tag>
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const mode = process.argv[2];
const checkout = process.argv[3];
const tag = process.argv[4] || mode;
if (!['dry', 'q1', 'q2', 'q3'].includes(mode)) {
  console.error('usage: node26 work/scripts/gate_v1.mjs <dry|q1|q2|q3> [checkout] [tag]');
  process.exit(2);
}
process.env.OM_EMU_NVRAM = 'off';
process.env.OM_EMU_MODEL = 'E147';

const ROOT = resolve('.');
const IDENTITY = resolve(ROOT, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/identity.json');
const CODEC = resolve(ROOT, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs');
const TOUCH_TEST = resolve(ROOT, 'om-emu-touch/emu/test/test_touch.mjs');
const ROW = 'c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816:p-a-save:pas-presave';
const KEY = 0x5b82;
const NAMED = [5, 12, 13];
const UNNAMED = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15];
const WIDGETS = {
  2017: { index: 5, rect: [586, 525, 8, 62], point: [590, 556] },
  2031: { index: 12, rect: [586, 461, 306, 62], point: [739, 492] },
  2034: { index: 13, rect: [586, 141, 306, 62], point: [739, 172] },
};
const FRAME_MASK = [[760, 550, 120, 45]];
const CHECKS = [
  'touch is on in the session',
  "the shooting screen's frame holds for 500 ms without a tap",
  "the driver read the controller's report",
  'HFW saw the press at',
  "HFW saw the tap's end at",
  'the GUI stays in its shooting state',
  'the tap on the touch mode icon changed the frame',
];

const { decode, crc16, USED_BYTES } = await import(pathToFileURL(CODEC).href);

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
function crcOf(cells) {
  try { return crc16(recordOfCells(cells).subarray(0, USED_BYTES - 2)); }
  catch (e) { return { error: String(e.message || e).slice(0, 180) }; }
}
function decodeCells(cells) {
  try { return decode(recordOfCells(cells)); }
  catch (e) { return { error: String(e.message || e).slice(0, 240) }; }
}
const profile = loadProfile();
const profileCrc = crcOf(profile.cells);
const profileDecoded = decodeCells(profile.cells);

if (mode === 'dry') {
  const touch = await import(pathToFileURL(TOUCH_TEST).href);
  const readTouch = async (tree) => {
    const models = await import(pathToFileURL(resolve(ROOT, tree, 'emu/src/fw/models.mjs')).href);
    const e147 = models.MODELS.E147;
    return { tree, touch: Object.hasOwn(e147, 'touch') ? e147.touch : null, hasTouchKey: Object.hasOwn(e147, 'touch') };
  };
  const stock = await readTouch('om-emu');
  const variant = await readTouch('om-emu-touch');
  console.log(JSON.stringify({
    mode: 'dry',
    open_session: false,
    playerConstructed: false,
    modelEnv: process.env.OM_EMU_MODEL,
    nvramEnv: process.env.OM_EMU_NVRAM,
    stock,
    variant,
    touchIcon: touch.TOUCH_ICON.E147,
    startSwitches: touch.START_SWITCHES.E147,
    frameMask: touch.FRAME_MASK.E147,
    scpCell: Object.hasOwn(touch.SCP_CELL, 'E147'),
    profileRow: profile.row,
    profileCrc,
    profileDecodedNull: profileDecoded === null,
    unnamed: UNNAMED.map((i) => profile.cells[i]),
    named: NAMED.map((i) => profile.cells[i]),
  }));
  process.exit(0);
}

if (mode === 'q1') {
  const { touchSession } = await import(pathToFileURL(TOUCH_TEST).href);
  let result;
  try { result = await touchSession(); }
  catch (e) {
    console.log(JSON.stringify({ mode: 'q1', threw: String(e && e.stack ? e.stack : e).slice(0, 2500) }));
    process.exit(1);
  }
  const bad = result.bad || [];
  const checks = CHECKS.map((name, i) => {
    const hit = bad.find((b) => String(b).includes(name));
    return { n: i + 1, name, pass: !hit, detail: hit || null };
  });
  const unmatched = bad.filter((b) => !CHECKS.some((name) => String(b).includes(name)));
  console.log(JSON.stringify({
    mode: 'q1',
    open_session: true,
    sessionsOpened: 1,
    checks: result.checks,
    badCount: bad.length,
    named: checks,
    unmatched,
    pass: bad.length === 0 && result.checks === CHECKS.length,
  }));
  process.exit(0);
}

if (!checkout) {
  console.error('q2 and q3 need a checkout');
  process.exit(2);
}

const use = (p) => import(pathToFileURL(resolve(checkout, 'emu', p)).href);
const { IMAGE_BASE } = await use('src/fw/model.mjs');
const { Player } = await use('src/lab/player.mjs');
const { fileNvram } = await use('host/nvram.mjs');
const { screenTexts } = await use('src/lab/menuwalk.mjs');
const { loadImage, loadBlock, loadNand } = await use('checks/lib/env.mjs');
const { PLAYER_PARSER } = await use('scenarios/session_replay.mjs');
const { words_to_rgb } = await use('src/lab/display.mjs');
const { write_png } = await use('checks/lib/png.mjs');

const native = (address) => (0x50000000 + (address - IMAGE_BASE)) >>> 0;
const SET = native(0x60063431);
const MAPPED_SET = native(0x6041937f);
const COMMIT = native(0x600634ee);
const u16 = (v) => (v >>> 0) & 0xffff;

const outDir = resolve(ROOT, 'work/out');
const screenDir = resolve(outDir, 'screens');
const nvramFile = resolve(outDir, 'nvram', tag + '.json');
const logPath = resolve(outDir, tag + '.jsonl');
mkdirSync(screenDir, { recursive: true });
mkdirSync(resolve(outDir, 'nvram'), { recursive: true });
mkdirSync(resolve(outDir, 'player-out', tag), { recursive: true });

const emit = (x) => {
  const line = JSON.stringify({ mode, tag, ...x });
  appendFileSync(logPath, line + '\n');
  console.log(line);
  console.error(x.step || x.mode || 'log');
};

const fw = { rom: loadImage(), resBlock: loadBlock() };
let sessionsOpened = 0;
let shotN = 0;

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
function maskRgb(rgb, w) {
  const out = Uint8Array.from(rgb);
  for (const [x0, y0, rw, rh] of FRAME_MASK) {
    for (let y = y0; y < y0 + rh && y * w < out.length / 3; y++) out.fill(0, (y * w + x0) * 3, (y * w + x0 + rw) * 3);
  }
  return out;
}
function intersects(a, b) {
  return a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
}
function widgetDraws(drawLog, size) {
  const width = size[0], height = size[1];
  let from = 0;
  for (let i = drawLog.length - 1; i >= 0; i--) {
    const e = drawLog[i];
    if (e.op === 'rect' && e.layer === 1 && e.colour === 255 && e.x <= 0 && e.y <= 0 && e.x + e.w >= width && e.y + e.h >= height) {
      from = i;
      break;
    }
  }
  const boxes = [];
  for (const e of drawLog.slice(from)) {
    if (e.op === 'rect' && Number.isFinite(e.w) && Number.isFinite(e.h)) boxes.push([e.x, e.y, e.w, e.h, e.op]);
    else if (e.op === 'text' && e.box) boxes.push([e.box[0], e.box[1], e.box[2] - e.box[0], e.box[3] - e.box[1], e.op]);
  }
  const hit = {};
  for (const [id, w] of Object.entries(WIDGETS)) {
    const matches = boxes.filter((b) => intersects(b, w.rect));
    const exact = matches.some((b) => b[0] === w.rect[0] && b[1] === w.rect[1] && b[2] === w.rect[2] && b[3] === w.rect[3]);
    hit[id] = { n: matches.length, exact, sample: matches.slice(0, 4).map((b) => b.slice(0, 5)) };
  }
  const right = [];
  const seen = new Set();
  for (const b of boxes) {
    if (b[0] < 480 || b[4] !== 'rect') continue;
    const k = b.slice(0, 4).join(',');
    if (seen.has(k)) continue;
    seen.add(k);
    right.push(b.slice(0, 4));
    if (right.length >= 12) break;
  }
  return { from, hit, right };
}

function openPlayer() {
  sessionsOpened += 1;
  const absent = !existsSync(nvramFile);
  emit({ step: 'open-session', n: sessionsOpened, nvram: nvramFile, nvramAbsent: absent, env: process.env.OM_EMU_NVRAM, checkout });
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

function attach(pl, withWatch) {
  const s = pl.session;
  const l = s.lab;
  const sim = l.sim;
  const loc = locate(sim);
  let cellsAtArm = null;
  let armReadError = null;
  try { cellsAtArm = readCells(sim, loc.ram); }
  catch (e) { armReadError = String(e.message || e).slice(0, 240); }
  const commits = [];
  const sets = [];
  const mapped = [];
  let commitOther = 0;
  let setOther = 0;
  let hookError = null;
  let probe = null;
  if (withWatch) {
    const ranges = [];
    if (loc.ram) ranges.push({ addr: loc.ram >>> 0, len: 32, kind: 'w' });
    if (loc.alias && (loc.alias >>> 0) !== (loc.ram >>> 0)) ranges.push({ addr: loc.alias >>> 0, len: 32, kind: 'w' });
    probe = ranges.length ? debugCall(pl, { op: 'probe', mem: ranges }) : { error: 'storage pointer is 0' };
    const watch = (op, address, bucket, other) => {
      try {
        l.observe(address, (_lab, r) => {
          const rec = {
            op, d0: u16(r.d0), d1: u16(r.d1), a0: r.a0 >>> 0, a1: u16(r.a1),
            mdr: r.mdr >>> 0, cpu: cpuOf(r.mdr),
          };
          if (op === 'commit' && rec.d0 !== KEY) { other.n += 1; return; }
          if (op === 'set' && rec.d0 !== KEY) { other.n += 1; return; }
          bucket.push(rec);
        }, 'obs-t27-' + op);
        return null;
      } catch (e) { return String(e.message || e).slice(0, 240); }
    };
    const otherC = { n: 0 };
    const otherS = { n: 0 };
    hookError = watch('commit', COMMIT, commits, otherC)
      || watch('set', SET, sets, otherS)
      || watch('mapped-set', MAPPED_SET, mapped, { n: 0 });
    commitOther = otherC;
    setOther = otherS;
  }
  emit({
    step: 'arm',
    withWatch: !!withWatch,
    loc, cellsAtArm, armReadError,
    touch_on: !!s.touch_on,
    app_touch: !!s.app_touch,
    probeError: probe && probe.error ? probe.error : null,
    probe: probe && probe.debug ? probe.debug : null,
    hookError,
    addresses: { set: SET >>> 0, mappedSet: MAPPED_SET >>> 0, commit: COMMIT >>> 0, imageBase: IMAGE_BASE >>> 0 },
    unwatched: 'boot, store init and camapp start run inside open_session before this arm',
  });
  const idle = (ms) => {
    const to = l.lab_time() + ms * 1e6;
    while (l.lab_time() < to) s.idle_slice(Math.min(to, l.lab_time() + 50e6));
  };
  const takeFn = (bucket, other) => {
    const rows = bucket.splice(0, bucket.length);
    const n = other ? other.n : 0;
    if (other) other.n = 0;
    return { rows, other: n };
  };
  const takeHits = () => {
    if (!withWatch) return { hits: [], dropped: 0, error: null };
    const res = debugCall(pl, { op: 'hits' });
    if (!res || res.error) return { error: res ? res.error : 'no result', hits: [], dropped: null };
    const d = res.debug || {};
    const hits = (d.hits || []).map((h) => {
      const regs = h.regs || {};
      const mdr = regs.mdr ? parseInt(regs.mdr, 16) : null;
      return {
        kind: h.kind, pc: h.pc, addr: h.addr, size: h.size, dir: h.dir, value: h.value,
        mdr: regs.mdr || null, caller: mdr ? cpuOf(mdr) : null,
        d0: regs.d0 || null, d1: regs.d1 || null, a0: regs.a0 || null, a1: regs.a1 || null,
        lab_ns: h.lab_ns,
      };
    });
    return { hits, dropped: d.dropped ?? 0, counts: d.counts || null, error: null };
  };
  const observe = (step, extra = {}, png = false) => {
    let cells = null;
    let readError = null;
    try { cells = readCells(sim, loc.ram); }
    catch (e) { readError = String(e.message || e).slice(0, 180); }
    const writes = takeHits();
    const commit = withWatch ? takeFn(commits, commitOther) : { rows: [], other: 0 };
    const setters = withWatch ? { indexed: takeFn(sets, setOther), mapped: takeFn(mapped, null) } : { indexed: { rows: [], other: 0 }, mapped: { rows: [], other: 0 } };
    let texts = [];
    let textBoxes = [];
    let textError = null;
    let shot = null;
    let shotError = null;
    let digest = null;
    let frameSize = [900, 600];
    const drawn = l.draw_log.filter((d) => d.op === 'text' && d.text).slice(-24).map((d) => d.text);
    let frame = null;
    try { frame = s.frame('boundary'); }
    catch (e) { shotError = String(e.message || e).slice(0, 500); }
    if (frame) {
      frameSize = [frame[0], frame[1]];
      try {
        const rgb = words_to_rgb(frame[2]);
        digest = createHash('sha256').update(maskRgb(rgb, frame[0])).digest('hex');
        if (png) {
          shotN += 1;
          const name = tag + '-' + String(shotN).padStart(4, '0') + '-' + step.replace(/[^a-zA-Z0-9_-]/g, '_') + '.png';
          write_png(resolve(screenDir, name), frame[0], frame[1], rgb);
          shot = 'work/out/screens/' + name;
        }
      } catch (e) { shotError = shotError || String(e.message || e).slice(0, 300); }
    }
    try {
      const rows = screenTexts(l.draw_log, frameSize);
      texts = rows.map((t) => t.text);
      textBoxes = rows.map((t) => ({ text: t.text, box: t.box }));
    } catch (e) {
      textError = String(e.message || e).slice(0, 180);
      texts = drawn;
    }
    let gui = null;
    let screen = null;
    let menu = null;
    let statusError = null;
    try {
      const st = s.status();
      gui = { id: st.gui, name: st.gui_name };
      screen = st.screen;
      menu = st.menu;
    } catch (e) { statusError = String(e.message || e).slice(0, 180); }
    let draws = null;
    try { draws = widgetDraws(l.draw_log, frameSize); }
    catch (e) { draws = { error: String(e.message || e).slice(0, 180) }; }
    const unnamed = cells ? UNNAMED.map((i) => cells[i]) : null;
    const crc = cells ? crcOf(cells) : null;
    emit({
      step, cells, unnamed, named: cells ? NAMED.map((i) => cells[i]) : null,
      crc, readError, writes, commit, setters, texts, textError, shot, shotError, digest,
      screen, gui, menu, draws, statusError, touch_on: !!s.touch_on, ...extra,
    });
    return { cells, texts, textBoxes, screen, gui, shotError, digest, draws };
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
  const tap = (x, y) => {
    const g0 = l.gestures.length;
    const r0 = l.tp_reads.length;
    const err = guard({ type: 'touch', x, y }, () => {
      pl.run_input({ type: 'touch', action: 'down', x, y });
      pl.run_input({ type: 'touch', action: 'up', x, y });
    });
    idle(500);
    let steps = 0;
    while (s.pending_touch() && steps < 8) { s.touch_gui_step(); steps += 1; }
    const gestures = l.gestures.slice(g0).map((g) => [g.name, g.x, g.y]);
    const reads = l.tp_reads.slice(r0).slice(0, 6).map((row) => {
      try { return JSON.stringify(row).slice(0, 220); }
      catch { return 'unprintable'; }
    });
    return { gestures, reads, pendingSteps: steps, error: err };
  };
  const drag = (x0, y0, x1, y1) => {
    const g0 = l.gestures.length;
    const err = guard({ type: 'touch', drag: [x0, y0, x1, y1] }, () => {
      pl.run_input({ type: 'touch', action: 'down', x: x0, y: y0 });
      pl.run_input({ type: 'touch', action: 'move', x: x1, y: y1 });
      pl.run_input({ type: 'touch', action: 'up', x: x1, y: y1 });
    });
    idle(500);
    let steps = 0;
    while (s.pending_touch() && steps < 8) { s.touch_gui_step(); steps += 1; }
    return { gestures: l.gestures.slice(g0).map((g) => [g.name, g.x, g.y]), error: err };
  };
  const posted = () => (l.store_log?.nvram?.saves ?? []).filter((x) => x.posted).length;
  const savesOf = () => (l.store_log?.nvram?.saves ?? []).map((x) => ({ store: x.store, from: x.from, posted: !!x.posted }));
  return { pl, s, l, sim, loc, idle, observe, press, dial, sw, tap, drag, posted, savesOf, readCells: () => readCells(sim, loc.ram) };
}

function blob(rec) { return ((rec && rec.texts) || []).join('\n'); }
function has(rec, s) { return blob(rec).includes(s); }
function bootStill(ctx) {
  ctx.idle(1500);
  ctx.observe('after-arm-idle', {}, true);
  ctx.sw('still_movie', 2);
  ctx.observe('still', {}, true);
  ctx.sw('mode_dial', 2);
  return ctx.observe('mode-p', {}, true);
}
function seek(ctx, token, name, limit = 40) {
  let rec = ctx.observe(name + '-here', {}, true);
  if (has(rec, token)) return rec;
  for (let i = 1; i <= limit; i++) {
    if (ctx.s.screen() !== 'direct' && ctx.s.screen() !== 'shooting') break;
    ctx.dial('main', 1);
    rec = ctx.observe(name + '-dial-' + i, { detent: i }, false);
    if (has(rec, token)) return ctx.observe(name + '-landed', { detent: i }, true);
  }
  emit({ step: 'seek-miss', name, token, screen: rec.screen, texts: (rec.texts || []).slice(0, 12) });
  return rec;
}
function backToArt(ctx, label) {
  for (let i = 0; i < 4; i++) {
    const screen = ctx.s.screen();
    if (screen === 'direct' || screen === 'shooting') break;
    ctx.press('menu');
    ctx.observe(label + '-leave-' + i, {}, false);
  }
  if (ctx.s.screen() !== 'direct') {
    ctx.sw('creative_dial', 1);
    ctx.observe(label + '-color', {}, false);
    ctx.sw('creative_dial', 3);
    ctx.observe(label + '-art', {}, true);
  }
}
function saveStock(ctx, label) {
  const before = ctx.posted();
  if (ctx.s.screen() === 'shooting' || ctx.s.screen() === 'direct') {
    ctx.press('menu');
    ctx.observe(label + '-menu-open', { posted: ctx.posted() }, true);
  }
  for (let n = 0; n < 8; n++) {
    ctx.press('menu');
    ctx.observe(label + '-menu-' + n, { posted: ctx.posted(), screen: ctx.s.screen() }, false);
    if ((ctx.s.screen() === 'shooting' || ctx.s.screen() === 'direct') && ctx.posted() > before) break;
  }
  ctx.observe(label + '-save-done', { posted: ctx.posted(), before, saves: ctx.savesOf(), fileExists: existsSync(nvramFile) }, true);
  return ctx.posted() > before;
}
function filterPoint(rec) {
  const rows = rec.textBoxes || [];
  const hit = rows.find((t) => /Pin Hole|Vintage|Partial Color|Pop Art|@A02|Art Filter|Effect/.test(t.text || ''));
  if (!hit || !hit.box) return null;
  const [x0, y0, x1, y1] = hit.box;
  return { x: Math.round((x0 + x1) / 2), y: Math.round((y0 + y1) / 2), text: hit.text };
}
function rowPoints(rec) {
  const out = [];
  for (const t of rec.textBoxes || []) {
    if (!t.box || !t.text) continue;
    const [x0, y0, x1, y1] = t.box;
    if (y0 < 80 || y0 > 540) continue;
    out.push({ x: Math.round((x0 + x1) / 2), y: Math.round((y0 + y1) / 2), text: t.text });
    if (out.length >= 6) break;
  }
  return out;
}
function cellChanged(a, b) {
  if (!a || !b || !a.cells || !b.cells) return false;
  return a.cells.join(',') !== b.cells.join(',');
}
function doTap(ctx, x, y, label, why) {
  const touch = ctx.tap(x, y);
  const after = ctx.observe(label, { tap: [x, y], why, gestures: touch.gestures, reads: touch.reads, touchError: touch.error }, true);
  return { touch, after };
}
function exercise(ctx, label, origin) {
  emit({ step: 'editor-entered', label, origin });
  for (const key of ['left', 'right', 'up', 'down']) {
    ctx.press(key);
    ctx.observe(label + '-' + key, { action: key }, true);
  }
  ctx.dial('main', 1);
  ctx.observe(label + '-main', { action: 'main+1' }, true);
  ctx.dial('sub', 1);
  ctx.observe(label + '-sub', { action: 'sub+1' }, true);
  const drag = ctx.drag(origin[0], origin[1], Math.min(899, origin[0] + 40), origin[1]);
  ctx.observe(label + '-drag', { action: 'drag', gestures: drag.gestures, touchError: drag.error }, true);
  ctx.press('ok');
  const ok = ctx.observe(label + '-ok', { action: 'ok' }, true);
  const reset = (ok.textBoxes || []).find((t) => /reset/i.test(t.text || ''));
  if (reset && reset.box) {
    const [x0, y0, x1, y1] = reset.box;
    doTap(ctx, Math.round((x0 + x1) / 2), Math.round((y0 + y1) / 2), label + '-reset', 'reset text ' + reset.text);
  } else {
    emit({ step: 'reset-not-offered', label, texts: (ok.texts || []).slice(0, 16) });
  }
  ctx.press('menu');
  ctx.observe(label + '-cancel', { action: 'menu' }, true);
}
function tapsOn(ctx, label, points) {
  for (const p of points) {
    let beforeCells = null;
    let beforeGui = null;
    try { beforeCells = ctx.readCells(); } catch { /* the observe records the read error */ }
    try { beforeGui = ctx.s.status().gui_name; } catch { beforeGui = null; }
    const done = doTap(ctx, p.x, p.y, label + '-' + p.name, p.why || p.name);
    const afterGui = done.after.gui ? done.after.gui.name : null;
    const guiChanged = !!beforeGui && !!afterGui && beforeGui !== afterGui;
    const changed = cellChanged({ cells: beforeCells }, done.after) || guiChanged;
    const texts = done.after.texts || [];
    const addEffects = texts.some((t) => String(t).includes('Add Effects'));
    if (changed && !addEffects && done.after.screen !== 'menu' && done.after.screen !== 'scp') {
      exercise(ctx, label + '-' + p.name + '-edit', [p.x, p.y]);
      backToArt(ctx, label + '-after-edit');
    }
  }
}

function routeQ2(ctx) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  const art = ctx.observe('art', {}, true);
  emit({ step: 'art-screen', screen: art.screen, gui: art.gui, texts: (art.texts || []).slice(0, 12) });
  const pin = seek(ctx, 'Pin Hole@A02B@', 'pinhole');
  emit({ step: 'land-check', target: 'pinhole-iii', ok: has(pin, 'Pin Hole@A02B@'), texts: (pin.texts || []).slice(0, 12), gui: pin.gui, screen: pin.screen });
  ctx.press('up');
  const up = ctx.observe('add-effects', {}, true);
  emit({ step: 'surface', which: 'add-effects', texts: (up.texts || []).slice(0, 16), screen: up.screen, gui: up.gui, shotError: up.shotError });
  ctx.press('menu');
  const back = ctx.observe('back', {}, true);
  emit({ step: 'surface', which: 'back', texts: (back.texts || []).slice(0, 16), screen: back.screen, gui: back.gui, shotError: back.shotError });
  if (ctx.s.screen() !== 'menu') {
    if (ctx.s.screen() !== 'shooting' && ctx.s.screen() !== 'direct') {
      ctx.press('menu');
      ctx.observe('back-2', {}, true);
    }
    if (ctx.s.screen() === 'shooting' || ctx.s.screen() === 'direct') ctx.press('menu');
  }
  let af = ctx.observe('menu-for-af', {}, true);
  let found = false;
  for (let i = 0; i <= 40; i++) {
    const joined = (af.texts || []).join('\n');
    const title = (af.texts || []).some((t) => t === '2.AF' || t.includes('2.AF'));
    emit({ step: 'af-seek', i, title, screen: af.screen, gui: af.gui, menu: af.menu, texts: (af.texts || []).slice(0, 16) });
    if (title || joined.includes('2.AF')) { found = true; break; }
    if (ctx.s.screen() !== 'menu') break;
    ctx.press('left');
    af = ctx.observe('af-left-' + (i + 1), {}, false);
  }
  ctx.observe('af-page', { found }, true);
  emit({ step: 'af-result', found, screen: af.screen, gui: af.gui, menu: af.menu, texts: (af.texts || []).slice(0, 20) });
}

function routeQ3(ctx) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  const art = ctx.observe('art', {}, true);
  emit({ step: 'art-screen', screen: art.screen, gui: art.gui, texts: (art.texts || []).slice(0, 16), draws: art.draws });
  const name = filterPoint(art);
  const points = [
    { name: 'effect-tile', x: 55, y: 185, why: 'ART left column Effect tile' },
    { name: 'filter-icon', x: 865, y: 478, why: 'art-filter icon bottom right' },
  ];
  if (name) points.push({ name: 'filter-name', x: name.x, y: name.y, why: 'filter name ' + name.text });
  for (const [id, w] of Object.entries(WIDGETS)) {
    const drawn = art.draws && art.draws.hit && art.draws.hit[id] && art.draws.hit[id].n > 0;
    points.push({ name: 't24-' + id, x: w.point[0], y: w.point[1], why: (drawn ? 'drawn ' : 'not-drawn ') + id });
  }
  tapsOn(ctx, 'art', points);
  backToArt(ctx, 'art');
  const filters = [
    ['pinhole', 'Pin Hole@A02B@', '2017'],
    ['vintage', 'Vintage@A02B@', '2031'],
    ['partial', 'Partial Color@A02B@', '2034'],
  ];
  for (const [name, token, id] of filters) {
    backToArt(ctx, name);
    const land = seek(ctx, token, name);
    emit({ step: 'land-check', target: name, ok: has(land, token), texts: (land.texts || []).slice(0, 12), gui: land.gui, screen: land.screen, draws: land.draws });
    const fp = filterPoint(land);
    const pts = [];
    if (fp) pts.push({ name: 'filter-name', x: fp.x, y: fp.y, why: fp.text });
    const w = WIDGETS[id];
    pts.push({ name: 't24-' + id, x: w.point[0], y: w.point[1], why: 'T24 point for ' + id });
    for (const [oid, ow] of Object.entries(WIDGETS)) {
      if (oid === id) continue;
      const drawn = land.draws && land.draws.hit && land.draws.hit[oid] && land.draws.hit[oid].n > 0;
      if (drawn) pts.push({ name: 't24-' + oid, x: ow.point[0], y: ow.point[1], why: 'drawn on ' + name });
    }
    tapsOn(ctx, name, pts);
    backToArt(ctx, name + '-retap');
    seek(ctx, token, name + '-re');
    ctx.press('up');
    const up = ctx.observe(name + '-up', {}, true);
    emit({ step: 'surface', target: name, which: 'up', texts: (up.texts || []).slice(0, 16), screen: up.screen, gui: up.gui, shotError: up.shotError, draws: up.draws });
    const rows = rowPoints(up);
    tapsOn(ctx, name + '-row', rows.map((r, i) => ({ name: 'r' + i, x: r.x, y: r.y, why: r.text })));
    if (name === 'partial') {
      ctx.press('left');
      ctx.observe('partial-up-left', {}, true);
      ctx.press('right');
      ctx.observe('partial-up-right', {}, true);
      for (const [oid, ow] of Object.entries(WIDGETS)) {
        doTap(ctx, ow.point[0], ow.point[1], 'partial-up-t24-' + oid, 'T24 point on Partial Color Up surface');
      }
      ctx.press('ok');
      const ok = ctx.observe('partial-ok', {}, true);
      emit({ step: 'surface', target: name, which: 'partial-ok', screen: ok.screen, gui: ok.gui, shotError: ok.shotError, texts: (ok.texts || []).slice(0, 12) });
      ctx.press('ok');
      const scp = ctx.observe('scp-open', {}, true);
      emit({ step: 'surface', target: name, which: 'scp-open', screen: scp.screen, gui: scp.gui, shotError: scp.shotError, texts: (scp.texts || []).slice(0, 16) });
      ctx.press('ok');
      const scpOk = ctx.observe('scp-ok', {}, true);
      emit({ step: 'surface', target: name, which: 'scp-ok', screen: scpOk.screen, gui: scpOk.gui, shotError: scpOk.shotError, texts: (scpOk.texts || []).slice(0, 16), draws: scpOk.draws });
      for (const [oid, ow] of Object.entries(WIDGETS)) {
        doTap(ctx, ow.point[0], ow.point[1], 'scp-ok-t24-' + oid, 'T24 point on SCP OK surface');
      }
      ctx.press('up');
      const scpUp = ctx.observe('scp-up', {}, true);
      emit({ step: 'surface', target: name, which: 'scp-up', screen: scpUp.screen, gui: scpUp.gui, shotError: scpUp.shotError, texts: (scpUp.texts || []).slice(0, 16) });
    }
    ctx.press('menu');
    ctx.observe(name + '-back', {}, true);
  }
}

let pl = null;
try {
  if (mode === 'q2') {
    pl = openPlayer();
    const ctx = attach(pl, false);
    routeQ2(ctx);
    emit({ step: 'done', sessionsOpened, touch_on: !!pl.session.touch_on });
    pl.close_session();
    pl = null;
  } else if (mode === 'q3') {
    pl = openPlayer();
    let ctx = attach(pl, true);
    bootStill(ctx);
    const fresh = ctx.observe('seed-before', { note: 'before the labelled seed' }, true);
    const wrote = [];
    for (const i of UNNAMED) {
      const value = profile.cells[i] & 0xffff;
      const ret = ctx.l.call(SET, { d0: KEY, d1: i, a0: 0, a1: value }, null, null, 2000000);
      wrote.push({ i, value, address: '0x60063431', ret: ret.d0 >>> 0, reason: 'T16b profile A unnamed word, pas-presave' });
    }
    const seeded = ctx.observe('seed-profile-a', {
      note: 'labelled seed write of pas-presave unnamed cells only; indices 5, 12 and 13 not written',
      wrote, decoded: decodeCells(ctx.readCells()), crc: crcOf(ctx.readCells()),
    }, true);
    emit({
      step: 'seed-check',
      unnamedOk: !!seeded.cells && UNNAMED.every((i) => seeded.cells[i] === (profile.cells[i] & 0xffff)),
      namedOk: !!seeded.cells && NAMED.every((i) => seeded.cells[i] === (fresh.cells ? fresh.cells[i] : 3200)),
      crc: seeded.crc, wantCrc: 0xa237,
    });
    const saved = saveStock(ctx, 'seed');
    emit({ step: 'seed-session-end', saved, saves: ctx.savesOf(), posted: ctx.posted(), fileExists: existsSync(nvramFile) });
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl, true);
    ctx.idle(1500);
    const boot = ctx.observe('q3-session-2-boot', { decoded: decodeCells(ctx.readCells()), crc: crcOf(ctx.readCells()), loaded: ctx.l.store_log?.nvram?.loaded ?? null, wantCrc: profileCrc }, true);
    emit({ step: 'reopen-check', crc: boot.crc, decoded: decodeCells(ctx.readCells()), unnamedOk: !!boot.cells && UNNAMED.every((i) => boot.cells[i] === (profile.cells[i] & 0xffff)) });
    routeQ3(ctx);
    saveStock(ctx, 'q3-final');
    emit({ step: 'q3-session-2-end', saves: ctx.savesOf(), posted: ctx.posted(), crc: crcOf(ctx.readCells()), decoded: decodeCells(ctx.readCells()) });
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl, true);
    ctx.idle(1500);
    ctx.observe('q3-session-3', { decoded: decodeCells(ctx.readCells()), crc: crcOf(ctx.readCells()), loaded: ctx.l.store_log?.nvram?.loaded ?? null, want: profileDecoded, wantCrc: profileCrc }, true);
    pl.close_session();
    pl = null;
    emit({ step: 'done', sessionsOpened });
  }
} catch (e) {
  emit({ step: 'fatal', boundary: String(e && e.stack ? e.stack : e).slice(0, 2500), sessionsOpened });
  process.exitCode = 1;
} finally {
  if (pl && pl.session) {
    try { pl.close_session(); } catch { /* already closed */ }
  }
}
