// T39 stock E147 session. Direct setKey is the body of afon_hooks_v14.mjs setKey/readGetter
// (getter 0x60063380, setter 0x60063431, value in a1). No AF-ON overlay.
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const mode = process.argv[2] || 'direct';
if (mode !== 'direct' && mode !== 'menu' && mode !== 'follow' && mode !== 'both') throw new Error('mode direct|menu|follow|both');
process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const checkout = resolve('om-emu');
const outDir = resolve('work/out');
mkdirSync(outDir, { recursive: true });
const logPath = resolve(outDir, 'session-' + mode + '.jsonl');
writeFileSync(logPath, '');

const use = (p) => import(pathToFileURL(resolve(checkout, 'emu', p)).href);
const { loadImage, loadBlock, loadNand, createHash } = await use('checks/lib/env.mjs');
const { IMAGE_BASE, A } = await use('src/fw/model.mjs');
const { Player } = await use('src/lab/player.mjs');
const { PLAYER_PARSER } = await use('scenarios/session_replay.mjs');
const { MenuWalk, screenTexts } = await use('src/lab/menuwalk.mjs');
const { write_png } = await use('checks/lib/png.mjs');
const { words_to_rgb } = await use('src/lab/display.mjs');

const GETTER = 0x60063380;
const SETTER = 0x60063431;
const CONV = 0x604050e5;
const native = (address) => (0x50000000 + address - IMAGE_BASE) >>> 0;

function callSaved(l, fn) {
  const saved = l.sim.registers();
  try { return fn(); }
  finally { l.sim.reset(saved); }
}
function readGetter(l, key, index) {
  return callSaved(l, () => l.call(native(GETTER), { d0: key, d1: index, a0: 0 }, null, null, 200000).d0 & 0xffff);
}
// afon_hooks_v14.mjs lines 158-160
function setKey(l, key, index, value) {
  callSaved(l, () => l.call(native(SETTER), { d0: key, d1: index, a1: value }, null, null, 200000));
}
function convert(l, id, value) {
  return callSaved(l, () => l.call(native(CONV), { d0: id, d1: value }, null, null, 200000).d0 >>> 0);
}

const lines = [];
function emit(row) {
  const line = JSON.stringify({ mode, t: Date.now(), ...row });
  lines.push(line);
  console.log(line);
  appendFileSync(logPath, line + '\n');
}

const CELLS = [[0xc021, 6], [0x1e71, 1], [0x90a1, 2], [0x8de1, 6]];
const PROPS = [25, 289, 290, 536, 78, 1835, 1840, 1328, 1865, 1712, 2154, 2155, 535];

const pl = new Player({ ...PLAYER_PARSER, no_browser: true, idle: 'off', a15: 'on', out: outDir, no_wait_on_error: true },
  { rom: loadImage(), resBlock: loadBlock(), nand: loadNand(), createHash, wallClock: () => performance.now() / 1000 });
pl.camapp_components = true;
pl.camapp_native_tra = true;

function shot(s, name) {
  const frame = s.frame('boundary');
  const png = resolve(outDir, name + '.png');
  write_png(png, frame[0], frame[1], words_to_rgb(frame[2]));
  let texts = null;
  let textError = null;
  try { texts = screenTexts(s.lab.draw_log, frame).map((t) => t.text); }
  catch (e) { textError = String(e.message || e).split('\n')[0]; }
  const tail = [];
  const draws = s.lab.draw_log;
  for (let i = draws.length - 1; i >= 0 && tail.length < 80; i--) {
    if (draws[i].op === 'text' && draws[i].text) tail.push(draws[i].text);
  }
  return { png: png.replaceAll('\\', '/'), w: frame[0], h: frame[1], texts, textError, tail: [...new Set(tail)].slice(0, 40) };
}

function snap(s, l, label, extra = {}) {
  const cells = {};
  for (const [key, n] of CELLS) {
    const vals = [];
    for (let i = 0; i < n; i++) vals.push(readGetter(l, key, i));
    cells['0x' + key.toString(16)] = vals;
  }
  const props = {};
  for (const id of PROPS) {
    try { props[id] = s.get(id); }
    catch (e) { props[id] = 'ERR ' + String(e.message || e).split('\n')[0]; }
  }
  const st = s.status();
  const row = {
    step: label,
    screen: s.screen(),
    gui: st.gui,
    gui_name: st.gui_name,
    mode_dial: st.mode_dial,
    still_movie: st.still_movie ?? null,
    lever: st.bits ? st.bits.lever : null,
    cells, props, ...extra,
  };
  emit(row);
  return row;
}

try {
  emit({ step: 'open', imageBase: '0x' + IMAGE_BASE.toString(16) });
  pl.open_session();
  const s = pl.session;
  const l = s.lab;
  const idle = (ms) => {
    const to = l.lab_time() + ms * 1e6;
    while (l.lab_time() < to) s.idle_slice(Math.min(to, l.lab_time() + 50e6));
  };
  const key = (k, d) => { const rec = s.key(k, d); s.camapp.pump(); return rec; };
  const press = (k) => { key(k, 'down'); idle(120); key(k, 'up'); idle(500); };
  idle(2000);
  let homes = 0;
  while (s.screen() !== 'shooting' && homes < 6) { press('menu'); homes += 1; }
  // Blank NVRAM shows the date clock over the shooting GUI. It leaves after a few seconds of lab time.
  let clockWaits = 0;
  while (clockWaits < 16) {
    const recent = [];
    const draws = l.draw_log;
    for (let i = draws.length - 1; i >= 0 && recent.length < 30; i--) {
      if (draws[i].op === 'text' && draws[i].text) recent.push(draws[i].text);
    }
    if (!recent.includes('Y/M/D')) break;
    idle(500);
    clockWaits += 1;
  }
  emit({ step: 'booted', screen: s.screen(), homes, clockWaits });

  const convRows = [];
  for (const id of [25, 289]) {
    for (const value of [0, 1, 2, 3, 5]) {
      const ptr = convert(l, id, value);
      let word0 = null;
      try { if (ptr > 0x60000000 && ptr < 0x62000000) word0 = l.sim.u32(ptr); } catch (e) { word0 = String(e.message || e); }
      convRows.push({ id, value, ret: '0x' + ptr.toString(16), word0 });
    }
  }
  emit({ step: 'converter', rows: convRows });

  function picture(label) {
    const pic = shot(s, mode + '-' + label);
    snap(s, l, label, { pic });
  }

  // Confirming C-AF queues more GESetEvent calls than the lab's default step budget (810).
  // Raise that budget for this one key, and if settle still aborts, keep the cell and screen reads.
  function confirmChoice(label) {
    const from = l.writes.length;
    const prevBegin = s.begin.bind(s);
    s.begin = (tag) => {
      const ret = prevBegin(tag);
      l.step_storm = 30000;
      return ret;
    };
    const prevHooks = s.settle_hooks;
    s.settle_hooks = 2000000;
    let ok = true;
    let error = null;
    try { press('ok'); }
    catch (e) {
      ok = false;
      error = String(e && e.stack ? e.stack : e).split('\n').slice(0, 4).join(' | ');
    } finally {
      s.begin = prevBegin;
      s.settle_hooks = prevHooks;
    }
    const writes = l.writes.slice(from).slice(-24).map((w) => ({
      step: w.step, id: w.id, d1: w.d1 >>> 0, a1: w.a1 >>> 0,
    }));
    emit({ step: label, ok, error, writes });
    try { picture(label); } catch (e) { emit({ step: label + '-pic-fail', error: String(e.message || e).split('\n')[0] }); }
  }

  picture('fresh');

  if (mode === 'direct') {
    const trials = [
      ['c021-0-is-1', () => setKey(l, 0xc021, 0, 1)],
      ['c021-0-back-0', () => setKey(l, 0xc021, 0, 0)],
      ['c021-0-is-2', () => setKey(l, 0xc021, 0, 2)],
      ['c021-0-back-0b', () => setKey(l, 0xc021, 0, 0)],
      ['c021-1-is-1', () => setKey(l, 0xc021, 1, 1)],
      ['c021-1-back-0', () => setKey(l, 0xc021, 1, 0)],
      ['1e71-is-6', () => setKey(l, 0x1e71, 0, 6)],
      ['1e71-back-0', () => setKey(l, 0x1e71, 0, 0)],
      ['1e71-is-1', () => setKey(l, 0x1e71, 0, 1)],
    ];
    for (const [label, fn] of trials) {
      fn();
      idle(800);
      picture(label);
    }
  } else if (mode === 'follow') {
    // The menu's C-AF OK changed 0xc021 index 0 and index 2. Try those bytes after the shooting screen is up.
    setKey(l, 0xc021, 2, 2);
    idle(800);
    picture('set-idx2');
    setKey(l, 0xc021, 0, 2);
    idle(800);
    picture('set-idx0-and-2');
    const walk = new MenuWalk({ press, frame: () => s.frame('boundary'), draws: () => l.draw_log }, { limit: 48 });
    press('menu');
    idle(400);
    let subRow = null;
    for (let n = 0; n < 40 && !subRow; n++) {
      let texts = [];
      try { texts = walk.read().texts.map((t) => t.text); }
      catch (e) { emit({ step: 'sub-read-fail', error: String(e.message || e).split('\n')[0] }); break; }
      subRow = texts.find((t) => t.endsWith('Subject Detection') && !t.includes('Off')) || null;
      if (!subRow) press('right');
    }
    emit({ step: 'menu-seek-subject', found: subRow });
    if (subRow) {
      walk.to([{ row: [subRow] }]);
      idle(400);
      picture('subject-opened');
      // The class grid is four across. Off is the first cell; Human is the next cell, one Right.
      press('right');
      picture('subject-right');
      confirmChoice('subject-human-ok');
    }
    let homes2 = 0;
    while (s.screen() !== 'shooting' && homes2 < 8) { press('menu'); homes2 += 1; }
    picture('after-human-menu');
  } else {
    const walk = new MenuWalk({
      press,
      frame: () => s.frame('boundary'),
      draws: () => l.draw_log,
    }, { limit: 48 });
    press('menu');
    idle(400);
    const seen = [];
    let afRow = null;
    for (let n = 0; n < 40 && !afRow; n++) {
      let texts = [];
      try { texts = walk.read().texts.map((t) => t.text); }
      catch (e) { emit({ step: 'menu-read-fail', n, error: String(e.message || e).split('\n')[0] }); break; }
      seen.push(texts);
      afRow = texts.find((t) => t.endsWith('AF Mode') && !t.includes('@A027@')) || null;
      if (!afRow) press('left');
    }
    emit({ step: 'menu-seek-af', found: afRow, pages: seen.length, last: seen.at(-1) || null });
    if (afRow) {
      walk.to([{ row: [afRow] }]);
      idle(400);
      let opened = [];
      try { opened = walk.read().texts.map((t) => t.text); }
      catch (e) { opened = ['ERR ' + String(e.message || e).split('\n')[0]]; }
      emit({ step: 'af-opened', texts: opened, keys: walk.log.slice(-12) });
      picture('af-opened');
      // The popup highlights the current mode (MF on a blank camera). MenuWalk cannot read that cursor:
      // both sampled rows share one band. One Up from MF is C-AF, then OK.
      press('up');
      picture('af-up');
      confirmChoice('af-ok');
    }
    let homes2 = 0;
    while (s.screen() !== 'shooting' && homes2 < 8) { press('menu'); homes2 += 1; }
    picture('after-caf');

    press('menu');
    idle(300);
    let subRow = null;
    const subSeen = [];
    for (let n = 0; n < 40 && !subRow; n++) {
      let texts = [];
      try { texts = walk.read().texts.map((t) => t.text); }
      catch (e) { emit({ step: 'sub-read-fail', error: String(e.message || e).split('\n')[0] }); break; }
      subSeen.push(texts);
      subRow = texts.find((t) => t.endsWith('Subject Detection') && !t.includes('Off')) || null;
      if (!subRow) press('right');
    }
    emit({ step: 'menu-seek-subject', found: subRow, pages: subSeen.length, last: subSeen.at(-1) || null });
    if (subRow) {
      walk.to([{ row: [subRow] }]);
      idle(400);
      let opened = [];
      try { opened = walk.read().texts.map((t) => t.text); }
      catch (e) { opened = ['ERR ' + e.message]; }
      emit({ step: 'subject-opened', texts: opened });
      picture('subject-opened');
      // The class grid is four across. Down from Off lands on Trains. Right from Off lands on Human.
      const subjectKey = mode === 'both' ? 'right' : 'down';
      press(subjectKey);
      picture('subject-' + subjectKey);
      confirmChoice('subject-ok');
    }
    let homes3 = 0;
    while (s.screen() !== 'shooting' && homes3 < 8) { press('menu'); homes3 += 1; }
    picture('after-human');
  }
  emit({ step: 'done', ok: true });
} catch (e) {
  emit({ step: 'fail', error: String(e && e.stack ? e.stack : e).split('\n').slice(0, 8).join(' | ') });
  process.exitCode = 1;
} finally {
  try { if (pl.session) pl.close_session(); } catch (e) { emit({ step: 'close-fail', error: String(e.message || e) }); }
}
