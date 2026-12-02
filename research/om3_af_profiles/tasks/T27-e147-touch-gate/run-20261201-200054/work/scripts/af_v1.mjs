// T27 follow-up: stop on the menu page whose texts begin "2." "AF" (pageTitle "2.AF"),
// then try Down and OK. No watch and no write to 0x5b82.
// Usage: node26 work/scripts/af_v1.mjs <checkout> <tag>
import { appendFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const checkout = process.argv[2];
const tag = process.argv[3];
if (!checkout || !tag) {
  console.error('usage: node26 work/scripts/af_v1.mjs <checkout> <tag>');
  process.exit(2);
}
process.env.OM_EMU_NVRAM = 'off';
process.env.OM_EMU_MODEL = 'E147';

const ROOT = resolve('.');
const use = (p) => import(pathToFileURL(resolve(checkout, 'emu', p)).href);
const { Player } = await use('src/lab/player.mjs');
const { fileNvram } = await use('host/nvram.mjs');
const { screenTexts } = await use('src/lab/menuwalk.mjs');
const { loadImage, loadBlock, loadNand } = await use('checks/lib/env.mjs');
const { PLAYER_PARSER } = await use('scenarios/session_replay.mjs');
const { words_to_rgb } = await use('src/lab/display.mjs');
const { write_png } = await use('checks/lib/png.mjs');

const outDir = resolve(ROOT, 'work/out');
const screenDir = resolve(outDir, 'screens');
const logPath = resolve(outDir, tag + '.jsonl');
const nvramFile = resolve(outDir, 'nvram', tag + '.json');
mkdirSync(screenDir, { recursive: true });
mkdirSync(resolve(outDir, 'nvram'), { recursive: true });
let shotN = 0;
const emit = (x) => {
  const line = JSON.stringify({ mode: 'af', tag, ...x });
  appendFileSync(logPath, line + '\n');
  console.log(line);
  console.error(x.step || 'log');
};

const fw = { rom: loadImage(), resBlock: loadBlock() };
let sessionsOpened = 0;
let pl = null;
function readCells(sim) {
  const ptr = sim.u32(0xA32AC6D0) >>> 0;
  const b = sim.read(ptr, 32);
  const cells = [];
  for (let i = 0; i < 16; i++) cells.push(b[i * 2] | (b[i * 2 + 1] << 8));
  return cells;
}
try {
  sessionsOpened += 1;
  emit({ step: 'open-session', n: sessionsOpened, checkout });
  pl = new Player(
    { ...PLAYER_PARSER, debug_api: true, no_browser: true, idle: 'off', a15: 'on', out: resolve(outDir, 'player-out', tag), no_wait_on_error: true },
    { ...fw, nand: loadNand(), createHash, wallClock: () => performance.now() / 1000,
      machine: { coverage: { mark() {}, stub() {} } }, nvram: fileNvram(nvramFile) },
  );
  pl.camapp_components = true;
  pl.camapp_native_tra = true;
  pl.open_session();
  const s = pl.session;
  const l = s.lab;
  const idle = (ms) => {
    const to = l.lab_time() + ms * 1e6;
    while (l.lab_time() < to) s.idle_slice(Math.min(to, l.lab_time() + 50e6));
  };
  const press = (id) => {
    pl.run_input({ type: 'key', id, action: 'down' });
    idle(80);
    pl.run_input({ type: 'key', id, action: 'up' });
    idle(450);
  };
  const sw = (id, value) => {
    pl.run_input({ type: 'switch', id, value });
    idle(700);
  };
  let n = 0;
  const snap = (step) => {
    let shot = null, shotError = null, texts = [], textError = null, cells = null, gui = null, screen = null;
    let frame = null;
    try { frame = s.frame('boundary'); }
    catch (e) { shotError = String(e.message || e).slice(0, 300); }
    const size = frame ? [frame[0], frame[1]] : [900, 600];
    try { texts = screenTexts(l.draw_log, size).map((t) => t.text); }
    catch (e) { textError = String(e.message || e).slice(0, 160); }
    try { cells = readCells(l.sim); } catch (e) { cells = String(e.message || e).slice(0, 120); }
    try { const st = s.status(); gui = { id: st.gui, name: st.gui_name }; screen = st.screen; } catch (e) { gui = String(e.message || e).slice(0, 120); }
    if (frame) {
      n += 1;
      const name = tag + '-' + String(n).padStart(4, '0') + '-' + step.replace(/[^a-zA-Z0-9_-]/g, '_') + '.png';
      write_png(resolve(screenDir, name), frame[0], frame[1], words_to_rgb(frame[2]));
      shot = 'work/out/screens/' + name;
    }
    const title = Array.isArray(texts) && texts[0] === '2.' && texts[1] === 'AF';
    emit({ step, texts, textError, cells, gui, screen, shot, shotError, title, touch_on: !!s.touch_on });
    return { texts, title, screen };
  };
  idle(1200);
  sw('still_movie', 2);
  sw('mode_dial', 2);
  snap('still-p');
  press('menu');
  let rec = snap('menu');
  let found = rec.title;
  for (let i = 1; i <= 40 && !found && s.screen() === 'menu'; i++) {
    press('left');
    rec = snap('left-' + i);
    found = rec.title;
  }
  emit({ step: 'af-land', found, screen: s.screen() });
  if (found) {
    for (let i = 1; i <= 4; i++) {
      press('down');
      const d = snap('down-' + i);
      if (!(d.texts && d.texts[0] === '2.' && d.texts[1] === 'AF')) break;
    }
    press('ok');
    snap('ok');
  }
  emit({ step: 'done', sessionsOpened });
  pl.close_session();
  pl = null;
} catch (e) {
  emit({ step: 'fatal', boundary: String(e && e.stack ? e.stack : e).slice(0, 2000), sessionsOpened });
  process.exitCode = 1;
} finally {
  if (pl && pl.session) {
    try { pl.close_session(); } catch { /* closed */ }
  }
}
