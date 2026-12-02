// T27b shooting-screen editors and Add Effects tiles.
// Passthrough instrumentation only. The labelled profile-A seed is the only
// write this script makes to key 0x5b82, and only in mode `seed`.
// Usage:
// ed_v5 keeps ed_v4. This adjust route only presses the stock Fn keys, OK, and
// the taps of UI 2017 and UI 2034, each filter in its own session, starting
// from the ordinary shooting screen. It does not press Info first, and it
// does not seek after a near-black frame.
//   node26 work/scripts/ed_v5.mjs dry
//   node26 work/scripts/ed_v3.mjs seed <checkout> <tag>
//   node26 work/scripts/ed_v3.mjs confirm <checkout> <tag>
//   node26 work/scripts/ed_v3.mjs effects <checkout> <tag>
//   node26 work/scripts/ed_v3.mjs adjust <checkout> <tag>
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const mode = process.argv[2];
const checkout = process.argv[3];
const tag = process.argv[4] || mode;
const MODES = ['dry', 'seed', 'confirm', 'effects', 'adjust'];
if (!MODES.includes(mode)) {
  console.error('usage: node26 work/scripts/ed_v5.mjs <dry|seed|confirm|effects|adjust> [checkout] [tag]');
  process.exit(2);
}
process.env.OM_EMU_NVRAM = 'off';
process.env.OM_EMU_MODEL = 'E147';

const ROOT = resolve('.');
const IDENTITY = resolve(ROOT, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/identity.json');
const CODEC = resolve(ROOT, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs');
const ROW = 'c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816:p-a-save:pas-presave';
const KEY = 0x5b82;
const NAMED = [5, 12, 13];
const UNNAMED = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15];
const UI_IDS = [2017, 2031, 2034];
const WIDGETS = {
  2017: { index: 5, rect: [586, 525, 8, 62], point: [590, 556] },
  2031: { index: 12, rect: [586, 461, 306, 62], point: [739, 492] },
  2034: { index: 13, rect: [586, 141, 306, 62], point: [739, 172] },
};
const FILTERS = [
  ['pinhole', 'Pin Hole@A02B@', 10, '2017'],
  ['vintage', 'Vintage@A02B@', 24, '2031'],
  ['partial', 'Partial Color@A02B@', 27, '2034'],
];
const POP = ['Pop Art@A029@', 0];
// Stock functions copied from playui.mjs control notes. main/sub are the emulator dial ids.
const FN_KEYS = [
  ['iso', 'ISO'],
  ['exp', 'exposure compensation'],
  ['drive', 'drive/flash'],
  ['afmeter', 'AF/metering'],
  ['afon', 'AF-ON'],
  ['lvkey', 'LV state'],
  ['front1', 'front upper, one-touch WB'],
  ['front2', 'front lower, preview'],
  ['lever', 'Fn lever'],
];
const UI_GET = 0x6041931e;
const UI_GET_END = 0x60419363;
const FRAME_MASK = [[760, 550, 120, 45]];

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

function findRet(rom, imageBase, insnLength) {
  const insns = [];
  let a = UI_GET;
  while (a < UI_GET_END && insns.length < 80) {
    const i = a - imageBase;
    const op = rom[i];
    const len = insnLength(op, rom[i + 1] ?? 0);
    insns.push({ addr: a, op, len });
    a += len;
  }
  const hits = insns.filter((x) => x.op === 0xdf).map((x) => {
    const i = x.addr - imageBase;
    return { addr: x.addr, bytes: [...rom.subarray(i, i + 3)] };
  });
  return { hits, endReached: a === UI_GET_END, stopped: a, n: insns.length };
}

if (mode === 'dry') {
  const touchTree = resolve(ROOT, 'om-emu-touch');
  const stockTree = resolve(ROOT, 'om-emu');
  const env = await import(pathToFileURL(resolve(touchTree, 'emu/checks/lib/env.mjs')).href);
  const models = await import(pathToFileURL(resolve(touchTree, 'emu/src/fw/models.mjs')).href);
  const { resPrefix } = await import(pathToFileURL(resolve(touchTree, 'emu/src/fw/resprefix.mjs')).href);
  const { IMAGE_BASE } = await import(pathToFileURL(resolve(touchTree, 'emu/src/fw/model.mjs')).href);
  const block = env.loadBlock();
  const prefix = resPrefix(block);
  const fileOf = (tree) => resolve(tree, 'unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin');
  const hashFile = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');
  const rom = env.loadImage();
  const { insnLength } = await import(pathToFileURL(resolve(touchTree, 'emu/src/core/cpu.mjs')).href);
  const ret = findRet(rom, IMAGE_BASE, insnLength);
  const e147 = models.MODELS.E147;
  const doc = {
    mode: 'dry',
    open_session: false,
    playerConstructed: false,
    modelEnv: process.env.OM_EMU_MODEL,
    nvramEnv: process.env.OM_EMU_NVRAM,
    touch: Object.hasOwn(e147, 'touch') ? e147.touch : null,
    hasTouchKey: Object.hasOwn(e147, 'touch'),
    imageBase: IMAGE_BASE >>> 0,
    uiGet: UI_GET,
    uiGetEnd: UI_GET_END,
    ret,
    blockBytes: block.length,
    blockSha256: env.sha256(block),
    prefixBytes: prefix.length,
    prefixSha256: env.sha256(prefix),
    resLen: e147.res_len,
    resSha256: e147.res_sha256,
    touchFile: fileOf(touchTree),
    touchFileSha256: hashFile(fileOf(touchTree)),
    stockFileSha256: hashFile(fileOf(stockTree)),
    profileRow: profile.row,
    profileCrc,
    unnamed: UNNAMED.map((i) => profile.cells[i]),
    named: NAMED.map((i) => profile.cells[i]),
  };
  mkdirSync(resolve(ROOT, 'work/out'), { recursive: true });
  writeFileSync(resolve(ROOT, 'work/out/dry-v2.json'), JSON.stringify(doc, null, 2) + '\n');
  console.log(JSON.stringify(doc));
  process.exit(0);
}

if (!checkout) {
  console.error('live modes need a checkout');
  process.exit(2);
}

const use = (p) => import(pathToFileURL(resolve(checkout, 'emu', p)).href);
const { IMAGE_BASE } = await use('src/fw/model.mjs');
const { Player } = await use('src/lab/player.mjs');
const { fileNvram } = await use('host/nvram.mjs');
const { screenTexts } = await use('src/lab/menuwalk.mjs');
const { loadImage, loadBlock, loadNand } = await use('checks/lib/env.mjs');
const { PLAYER_PARSER } = await use('scenarios/session_replay.mjs');
const { words_to_rgb, ycc_to_rgb } = await use('src/lab/display.mjs');
const { write_png } = await use('checks/lib/png.mjs');

const native = (address) => (0x50000000 + (address - IMAGE_BASE)) >>> 0;
const SET = native(0x60063431);
const MAPPED_SET = native(0x6041937f);
const COMMIT = native(0x600634ee);
const UI_GET_RT = native(UI_GET);
const u16 = (v) => (v >>> 0) & 0xffff;

const outDir = resolve(ROOT, 'work/out');
const screenDir = resolve(outDir, 'screens');
const nvramFile = resolve(outDir, 'nvram', 'profile-a.json');
const logPath = resolve(outDir, tag + '.jsonl');
mkdirSync(screenDir, { recursive: true });
mkdirSync(resolve(outDir, 'nvram'), { recursive: true });
mkdirSync(resolve(outDir, 'player-out', tag), { recursive: true });

const fw = { rom: loadImage(), resBlock: loadBlock() };
const UI_RET = 0x60419360;
const retOff = UI_RET - IMAGE_BASE;
const retBytes = [...fw.rom.subarray(retOff, retOff + 3)];
const retInfo = { hits: [{ addr: UI_RET, bytes: retBytes }], expect: [0xdf, 0xe0, 0x14] };
if (retBytes[0] !== 0xdf || retBytes[1] !== 0xe0 || retBytes[2] !== 0x14) {
  console.log(JSON.stringify({ step: 'ret-scan', abort: true, open_session: false, playerConstructed: false, retInfo }));
  process.exit(3);
}
const UI_RET_RT = native(UI_RET);

const summary = [];
const emit = (x) => {
  const line = JSON.stringify({ mode, tag, ...x });
  appendFileSync(logPath, line + '\n');
  console.log(line);
  console.error(x.step || x.mode || 'log');
  if (x.step && x.step !== 'log') {
    summary.push({
      step: x.step,
      gui: x.gui || null,
      screen: x.screen || null,
      texts: x.texts || null,
      shot: x.shot || null,
      shotError: x.shotError || null,
      planc: x.planc || false,
      rectDigest: x.rectDigest || null,
      exact: x.exact || null,
      highlight: x.highlight || null,
      tiles: x.tiles || null,
      gestures: x.gestures || null,
      input: x.input || x.tap || x.action || null,
      named: x.named || null,
      crc: x.crc || null,
      writesN: x.writes ? (Array.isArray(x.writes.hits) ? x.writes.hits.length : (x.writes.hits && x.writes.hits.n) || x.writes.n || 0) : 0,
      commitN: x.commit ? x.commit.rows.length : 0,
      setN: x.setters ? x.setters.indexed.rows.length : 0,
      getter: x.getter || null,
      candidate: x.candidate || null,
    });
  }
};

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
function exactRects(drawLog, size) {
  const [width, height] = size;
  let from = 0;
  for (let i = drawLog.length - 1; i >= 0; i--) {
    const e = drawLog[i];
    if (e.op === 'rect' && e.layer === 1 && e.colour === 255 && e.x <= 0 && e.y <= 0 && e.x + e.w >= width && e.y + e.h >= height) {
      from = i;
      break;
    }
  }
  const exact = {};
  const near = {};
  for (const id of UI_IDS) { exact[id] = false; near[id] = []; }
  for (const e of drawLog.slice(from)) {
    if (e.op !== 'rect' || e.w >= width || e.h >= height) continue;
    for (const id of UI_IDS) {
      const r = WIDGETS[id].rect;
      if (e.x === r[0] && e.y === r[1] && e.w === r[2] && e.h === r[3]) exact[id] = true;
      else if (intersects([e.x, e.y, e.w, e.h], r) && near[id].length < 3) near[id].push([e.x, e.y, e.w, e.h]);
    }
  }
  return { exact, near };
}
function rectDigest(words, w, h, rect) {
  const [x, y, rw, rh] = rect;
  const hsh = createHash('sha256');
  const row = Buffer.alloc(rw * 4);
  const y1 = Math.min(h, y + rh);
  const x1 = Math.min(w, x + rw);
  for (let yy = Math.max(0, y); yy < y1; yy++) {
    let n = 0;
    for (let xx = Math.max(0, x); xx < x1; xx++) {
      row.writeUInt32LE(words[yy * w + xx] >>> 0, n * 4);
      n += 1;
    }
    hsh.update(row.subarray(0, n * 4));
  }
  return hsh.digest('hex').slice(0, 16);
}
function olive(r, g, b) {
  return b < 40 && g > 90 && r > 70 && g + 15 >= r;
}
function tilePixel(r, g, b) {
  return (r > 180 && g > 180 && b > 180) || olive(r, g, b);
}
function highlightBox(words, w, h) {
  const y0 = 500;
  const y1 = Math.min(h - 1, 595);
  const x0 = 100;
  const x1 = Math.min(w - 1, 870);
  let minx = 9999; let miny = 9999; let maxx = -1; let maxy = -1; let n = 0;
  const cache = new Map();
  for (let y = y0; y <= y1; y += 1) {
    for (let x = x0; x <= x1; x += 2) {
      const word = words[y * w + x];
      let rgb = cache.get(word);
      if (!rgb) { rgb = ycc_to_rgb(word); cache.set(word, rgb); }
      if (!olive(rgb[0], rgb[1], rgb[2])) continue;
      n += 1;
      if (x < minx) minx = x;
      if (y < miny) miny = y;
      if (x > maxx) maxx = x;
      if (y > maxy) maxy = y;
    }
  }
  if (n < 40) return null;
  const bw = maxx - minx;
  const bh = maxy - miny;
  if (bw < 40 || bw > 180 || bh < 30) return null;
  return { x: Math.round((minx + maxx) / 2), y: Math.round((miny + maxy) / 2), box: [minx, miny, bw, bh], n };
}
function effectTiles(words, w, h) {
  const y0 = 508;
  const y1 = Math.min(h - 1, 592);
  const x0 = 70;
  const x1 = Math.min(w - 1, 890);
  const cols = new Uint8Array(w);
  const cache = new Map();
  for (let y = y0; y <= y1; y += 2) {
    for (let x = x0; x <= x1; x++) {
      if (cols[x]) continue;
      const word = words[y * w + x];
      let rgb = cache.get(word);
      if (!rgb) { rgb = ycc_to_rgb(word); cache.set(word, rgb); }
      if (tilePixel(rgb[0], rgb[1], rgb[2])) cols[x] = 1;
    }
  }
  const runs = [];
  let s = -1;
  for (let x = x0; x <= x1; x++) {
    if (cols[x] && s < 0) s = x;
    if (!cols[x] && s >= 0) { runs.push([s, x - 1]); s = -1; }
  }
  if (s >= 0) runs.push([s, x1]);
  const merged = [];
  for (const run of runs) {
    const prev = merged[merged.length - 1];
    if (prev && run[0] - prev[1] < 14) prev[1] = run[1];
    else merged.push(run.slice());
  }
  const tiles = [];
  for (const [a, b] of merged) {
    if (b - a < 16) continue;
    tiles.push({ x: Math.round((a + b) / 2), y: Math.round((y0 + y1) / 2), box: [a, y0, b - a, y1 - y0], kind: b - a < 40 && a > 820 ? 'chevron' : 'tile' });
    if (tiles.length >= 10) break;
  }
  return { band: [y0, y1], tiles };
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

function attach(pl) {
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
  const otherC = { n: 0 };
  const otherS = { n: 0 };
  let hookError = null;
  let probe = null;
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
        if ((op === 'commit' || op === 'set') && rec.d0 !== KEY) { other.n += 1; return; }
        bucket.push(rec);
      }, 'obs-t27b-' + op);
      return null;
    } catch (e) { return String(e.message || e).slice(0, 240); }
  };
  hookError = watch('commit', COMMIT, commits, otherC)
    || watch('set', SET, sets, otherS)
    || watch('mapped-set', MAPPED_SET, mapped, { n: 0 });
  const getter = {
    calls: 0, mismatch: 0,
    byId: Object.fromEntries(UI_IDS.map((id) => [id, { n: 0, values: [] }])),
  };
  const getStack = [];
  let getterError = null;
  try {
    l.observe(UI_GET_RT, (_lab, r) => {
      getter.calls += 1;
      getStack.push({ id: u16(r.d0), mdr: r.mdr >>> 0 });
    }, 'obs-t27b-ui-get');
    l.observe(UI_RET_RT, (_lab, r) => {
      const top = getStack.pop();
      if (!top) { getter.mismatch += 1; return; }
      if (!UI_IDS.includes(top.id)) return;
      const value = u16(r.d0);
      const slot = getter.byId[top.id];
      slot.n += 1;
      const prev = slot.values.length ? slot.values[slot.values.length - 1].value : null;
      if (prev !== value) slot.values.push({ value, caller: cpuOf(top.mdr), mdr: top.mdr });
    }, 'obs-t27b-ui-get-ret');
  } catch (e) { getterError = String(e.message || e).slice(0, 240); }
  const armNs = l.lab_time();
  emit({
    step: 'arm',
    withWatch: true,
    loc, cellsAtArm, armReadError,
    touch_on: !!s.touch_on,
    app_touch: !!s.app_touch,
    probeError: probe && probe.error ? probe.error : null,
    probe: probe && probe.debug ? probe.debug : null,
    hookError, getterError,
    addresses: {
      set: SET >>> 0, mappedSet: MAPPED_SET >>> 0, commit: COMMIT >>> 0,
      uiGet: UI_GET, uiGetRet: UI_RET, uiGetRuntime: UI_GET_RT >>> 0, uiGetRetRuntime: UI_RET_RT >>> 0,
      imageBase: IMAGE_BASE >>> 0,
    },
    retBytes: retInfo.hits[0].bytes,
    armNs,
    unwatched: 'boot, store init and camapp start run inside open_session before this arm',
  });
  let getterMark = Object.fromEntries(UI_IDS.map((id) => [id, 0]));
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
  const takeMapped = () => {
    const rows = mapped.splice(0, mapped.length);
    const interesting = rows.filter((r) => UI_IDS.includes(r.d0));
    const counts = {};
    for (const r of rows) counts[r.d0] = (counts[r.d0] || 0) + 1;
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([d0, n]) => [Number(d0), n]);
    return { n: rows.length, interesting, top };
  };
  const takeHits = () => {
    const res = debugCall(pl, { op: 'hits' });
    if (!res || res.error) return { error: res ? res.error : 'no result', hits: [], dropped: null };
    const d = res.debug || {};
    let hits = (d.hits || []).map((h) => {
      const regs = h.regs || {};
      const mdr = regs.mdr ? parseInt(regs.mdr, 16) : null;
      return {
        kind: h.kind, pc: h.pc, addr: h.addr, size: h.size, dir: h.dir, value: h.value,
        mdr: regs.mdr || null, caller: mdr ? cpuOf(mdr) : null,
        d0: regs.d0 || null, d1: regs.d1 || null, a0: regs.a0 || null,
      };
    });
    const n = hits.length;
    if (n > 40) hits = { n, sample: hits.slice(0, 4), note: 'truncated' };
    return { hits, dropped: d.dropped ?? 0, counts: d.counts || null, error: null };
  };
  const takeGetter = () => {
    const out = {};
    let changed = false;
    for (const id of UI_IDS) {
      const slot = getter.byId[id];
      const from = getterMark[id];
      const fresh = slot.values.slice(from);
      getterMark[id] = slot.values.length;
      if (fresh.length) changed = true;
      out[id] = { n: slot.n, fresh };
    }
    return { calls: getter.calls, mismatch: getter.mismatch, changed, byId: out };
  };
  const observe = (step, extra = {}, png = false) => {
    let cells = null;
    let readError = null;
    try { cells = readCells(sim, loc.ram); }
    catch (e) { readError = String(e.message || e).slice(0, 180); }
    const writes = takeHits();
    const commit = takeFn(commits, otherC);
    const setters = { indexed: takeFn(sets, otherS), mapped: takeMapped() };
    const getterNow = takeGetter();
    let texts = [];
    let textBoxes = [];
    let textError = null;
    let shot = null;
    let shotError = null;
    let bright = null;
    let digest = null;
    let frameSize = [900, 600];
    let planc = false;
    let frame = null;
    try { frame = s.frame('boundary'); }
    catch (e) {
      shotError = String(e.message || e).slice(0, 500);
      planc = shotError.includes('PLANC_UNOBSERVED');
    }
    let highlight = null;
    let tiles = null;
    let digests = null;
    let exact = null;
    if (frame) {
      frameSize = [frame[0], frame[1]];
      try {
        const rgb = words_to_rgb(frame[2]);
        bright = 0;
        for (let i = 0; i < rgb.length; i += 48) if (rgb[i] + rgb[i + 1] + rgb[i + 2] > 48) bright += 1;
        digest = createHash('sha256').update(maskRgb(rgb, frame[0])).digest('hex');
        digests = {};
        for (const id of UI_IDS) digests[id] = rectDigest(frame[2], frame[0], frame[1], WIDGETS[id].rect);
        if (png) {
          highlight = highlightBox(frame[2], frame[0], frame[1]);
          tiles = effectTiles(frame[2], frame[0], frame[1]);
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
    }
    try { exact = exactRects(l.draw_log, frameSize); }
    catch (e) { exact = { error: String(e.message || e).slice(0, 180) }; }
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
    const unnamed = cells ? UNNAMED.map((i) => cells[i]) : null;
    const crc = cells ? crcOf(cells) : null;
    const named = cells ? NAMED.map((i) => cells[i]) : null;
    emit({
      step, cells, unnamed, named, crc, readError, writes, commit, setters, getter: getterNow,
      texts, textError, shot, shotError, planc, digest, rectDigest: digests, exact, highlight, tiles,
      screen, gui, menu, statusError, touch_on: !!s.touch_on, ...extra,
    });
    return { cells, texts, textBoxes, screen, gui, shot, shotError, planc, digest, rectDigest: digests, exact, highlight, tiles, getter: getterNow, named, crc, bright };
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
    const err = guard({ type: 'touch', x, y }, () => {
      pl.run_input({ type: 'touch', action: 'down', x, y });
      pl.run_input({ type: 'touch', action: 'up', x, y });
    });
    idle(500);
    let steps = 0;
    while (s.pending_touch() && steps < 8) { s.touch_gui_step(); steps += 1; }
    return { gestures: l.gestures.slice(g0).map((g) => [g.name, g.x, g.y]), error: err };
  };
  const dragLine = (x0, y, x1) => {
    const g0 = l.gestures.length;
    let err = guard({ type: 'touch', drag: [x0, y, x1, y] }, () => {
      pl.run_input({ type: 'touch', action: 'down', x: x0, y });
      const n = 5;
      for (let i = 1; i < n; i++) {
        const x = Math.round(x0 + (x1 - x0) * i / n);
        pl.run_input({ type: 'touch', action: 'move', x, y });
      }
      pl.run_input({ type: 'touch', action: 'up', x: x1, y });
    });
    let dead = false;
    try {
      idle(500);
      let steps = 0;
      while (s.pending_touch() && steps < 8) { s.touch_gui_step(); steps += 1; }
    } catch (e) {
      dead = true;
      const msg = String(e.message || e);
      err = err ? err + ' | ' + msg : msg;
    }
    return { gestures: l.gestures.slice(g0).map((g) => [g.name, g.x, g.y]), error: err, dead };
  };
  const half = () => guard({ type: 'key', id: 's1', action: 'half' }, () => {
    pl.run_input({ type: 'key', id: 's1', action: 'down' });
    idle(250);
    pl.run_input({ type: 'key', id: 's1', action: 'up' });
    idle(800);
  });
  const posted = () => (l.store_log?.nvram?.saves ?? []).filter((x) => x.posted).length;
  const savesOf = () => (l.store_log?.nvram?.saves ?? []).map((x) => ({ store: x.store, from: x.from, posted: !!x.posted }));
  const guiName = () => {
    try { return s.status().gui_name || ''; }
    catch { return ''; }
  };
  return {
    pl, s, l, sim, loc, idle, observe, press, dial, sw, tap, dragLine, half, posted, savesOf, guiName,
    readCells: () => readCells(sim, loc.ram), getter, armNs,
  };
}

function blob(rec) { return ((rec && rec.texts) || []).join('\n'); }
function has(rec, token) { return blob(rec).includes(token); }
function artGui(rec) { return !!(rec && rec.gui && String(rec.gui.name).includes('PICTUREMODE_ART')); }
function onEffects(rec) { return has(rec, 'Add Effects'); }
function knownAt(rec) {
  if (has(rec, POP[0])) return { token: POP[0], n: POP[1] };
  for (const [, token, n] of FILTERS) if (has(rec, token)) return { token, n };
  return null;
}
function bootStill(ctx) {
  ctx.idle(1500);
  ctx.observe('after-arm-idle', {}, true);
  ctx.sw('still_movie', 2);
  ctx.observe('still', {}, false);
  ctx.sw('mode_dial', 2);
  return ctx.observe('mode-p', {}, true);
}
function seek(ctx, token, name) {
  let rec = ctx.observe(name + '-here', {}, false);
  if (has(rec, token)) return ctx.observe(name + '-landed', { detent: 0, already: true }, true);
  const here = knownAt(rec);
  const want = FILTERS.find((row) => row[1] === token);
  if (here && want) {
    const d = want[2] - here.n;
    const dir = d > 0 ? 1 : -1;
    for (let i = 1; i <= Math.abs(d); i++) ctx.dial('main', dir);
    rec = ctx.observe(name + '-jumped', { from: here.token, detents: d }, false);
    if (has(rec, token)) return ctx.observe(name + '-landed', { detent: d, from: here.token }, true);
    for (let i = 1; i <= Math.abs(d) + 2; i++) {
      ctx.dial('main', -dir);
      rec = ctx.observe(name + '-recover-' + i, {}, false);
      if (has(rec, token)) return ctx.observe(name + '-landed', { detent: 'recover ' + i }, true);
    }
  }
  for (let i = 1; i <= 40; i++) {
    if (ctx.s.screen() !== 'direct' && ctx.s.screen() !== 'shooting') break;
    ctx.dial('main', 1);
    rec = ctx.observe(name + '-dial-' + i, { detent: i }, false);
    if (has(rec, token)) return ctx.observe(name + '-landed', { detent: i }, true);
  }
  emit({ step: 'seek-miss', name, token, screen: rec.screen, gui: rec.gui, texts: (rec.texts || []).slice(0, 12) });
  return rec;
}
function returnToSelector(ctx, label) {
  let rec = ctx.observe(label + '-where', {}, false);
  for (let i = 0; i < 5; i++) {
    if (onEffects(rec)) {
      ctx.press('menu');
      rec = ctx.observe(label + '-leave-effects-' + i, {}, false);
      continue;
    }
    if (artGui(rec) && (rec.screen === 'direct' || rec.screen === 'shooting')) return rec;
    if (rec.screen !== 'shooting' && rec.screen !== 'direct') {
      ctx.press('menu');
      rec = ctx.observe(label + '-menu-' + i, {}, false);
      continue;
    }
    ctx.sw('creative_dial', 1);
    ctx.observe(label + '-color', {}, false);
    ctx.sw('creative_dial', 3);
    rec = ctx.observe(label + '-art', {}, true);
    return rec;
  }
  return rec;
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
function doTap(ctx, x, y, label, why) {
  emit({ step: 'entry-attempt', label, how: 'tap', x, y, armed: true });
  const touch = ctx.tap(x, y);
  return ctx.observe(label, { tap: [x, y], why, gestures: touch.gestures, touchError: touch.error, input: { type: 'touch', x, y } }, true);
}
function candidateOf(before, after) {
  const reasons = [];
  if (before && after && before.rectDigest && after.rectDigest && before.gui && after.gui && before.gui.name === after.gui.name) {
    for (const id of UI_IDS) {
      if (before.rectDigest[id] && after.rectDigest[id] && before.rectDigest[id] !== after.rectDigest[id]) reasons.push('rect-' + id);
    }
  }
  if (after && after.getter && after.getter.changed) reasons.push('getter');
  if (after && after.exact && !after.exact.error) {
    for (const id of UI_IDS) if (after.exact.exact && after.exact.exact[id]) reasons.push('exact-' + id);
  }
  if (before && after && before.named && after.named && before.named.join() !== after.named.join()) reasons.push('named-cells');
  return reasons;
}
function backToShooting(ctx, label) {
  for (let i = 0; i < 4; i++) {
    if (ctx.s.screen() === 'shooting') return true;
    ctx.press('menu');
    ctx.observe(label + '-leave-' + i, {}, false);
  }
  if (ctx.s.screen() !== 'shooting') {
    ctx.half();
    ctx.observe(label + '-half-leave', {}, false);
  }
  return ctx.s.screen() === 'shooting';
}
function openEffects(ctx, token, label) {
  returnToSelector(ctx, label);
  const land = seek(ctx, token, label);
  emit({ step: 'entry-attempt', label, how: 'up', armed: true, landed: has(land, token) });
  ctx.press('up');
  const up = ctx.observe(label + '-up', { landed: has(land, token) }, true);
  emit({ step: 'surface', target: label, which: 'add-effects', gui: up.gui, screen: up.screen, texts: (up.texts || []).slice(0, 16), tiles: up.tiles, planc: up.planc, shot: up.shot, shotError: up.shotError });
  return up;
}

function seedSession(ctx) {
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
    wrote, decoded: decodeCells(ctx.readCells()),
  }, true);
  emit({
    step: 'seed-check',
    unnamedOk: !!seeded.cells && UNNAMED.every((i) => seeded.cells[i] === (profile.cells[i] & 0xffff)),
    namedOk: !!seeded.cells && NAMED.every((i) => seeded.cells[i] === (fresh.cells ? fresh.cells[i] : 3200)),
    crc: seeded.crc, wantCrc: 0xa237,
  });
  const saved = saveStock(ctx, 'seed');
  emit({ step: 'seed-session-end', saved, saves: ctx.savesOf(), posted: ctx.posted(), fileExists: existsSync(nvramFile) });
}

function confirmFilter(ctx, name, token) {
  returnToSelector(ctx, name + '-ok');
  const landOk = seek(ctx, token, name + '-ok');
  emit({ step: 'land-check', target: name, method: 'ok', ok: has(landOk, token), gui: landOk.gui, screen: landOk.screen, texts: (landOk.texts || []).slice(0, 12) });
  emit({ step: 'entry-attempt', label: name + '-ok', how: 'ok', armed: true });
  const okErr = ctx.press('ok');
  const ok = ctx.observe(name + '-ok', { method: 'ok', input: { type: 'key', id: 'ok' }, inputError: okErr, candidate: candidateOf(landOk, null) }, true);
  ok.candidate = candidateOf(landOk, ok);
  emit({ step: 'confirm-result', target: name, method: 'ok', gui: ok.gui, screen: ok.screen, texts: (ok.texts || []).slice(0, 16), planc: ok.planc, shot: ok.shot, shotError: ok.shotError, candidate: ok.candidate, named: ok.named, crc: ok.crc });

  returnToSelector(ctx, name + '-tap');
  const landTap = seek(ctx, token, name + '-tap');
  const h = landTap.highlight;
  emit({ step: 'land-check', target: name, method: 'tap', ok: has(landTap, token), highlight: h, gui: landTap.gui, texts: (landTap.texts || []).slice(0, 8) });
  let tap = null;
  if (h) tap = doTap(ctx, h.x, h.y, name + '-tap', 'olive highlight of the selected tile');
  else emit({ step: 'no-highlight', target: name });
  if (tap) emit({ step: 'confirm-result', target: name, method: 'tap', gui: tap.gui, screen: tap.screen, texts: (tap.texts || []).slice(0, 16), planc: tap.planc, shot: tap.shot, shotError: tap.shotError, gestures: tap.gestures || null, candidate: candidateOf(landTap, tap), named: tap.named, crc: tap.crc, highlight: h });

  returnToSelector(ctx, name + '-half');
  const landHalf = seek(ctx, token, name + '-half');
  emit({ step: 'land-check', target: name, method: 'half', ok: has(landHalf, token), gui: landHalf.gui, texts: (landHalf.texts || []).slice(0, 8) });
  emit({ step: 'entry-attempt', label: name + '-half', how: 's1', armed: true });
  const halfErr = ctx.half();
  const half = ctx.observe(name + '-half', { method: 'half', input: { type: 'key', id: 's1' }, inputError: halfErr }, true);
  emit({ step: 'confirm-result', target: name, method: 'half', gui: half.gui, screen: half.screen, texts: (half.texts || []).slice(0, 16), planc: half.planc, shot: half.shot, shotError: half.shotError, candidate: candidateOf(landHalf, half), named: half.named, crc: half.crc });
}

function routeConfirm(ctx) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  const art = ctx.observe('art', {}, true);
  emit({ step: 'art-screen', screen: art.screen, gui: art.gui, texts: (art.texts || []).slice(0, 16), highlight: art.highlight });
  for (const [name, token] of FILTERS) confirmFilter(ctx, name, token);
}

function routeEffects(ctx) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  ctx.observe('art', {}, true);
  for (const [name, token] of FILTERS) {
    if (name === 'partial') continue;
    const opened = openEffects(ctx, token, name);
    if (!onEffects(opened)) {
      emit({ step: 'effects-not-open', target: name, gui: opened.gui, texts: (opened.texts || []).slice(0, 12), planc: opened.planc });
      continue;
    }
    for (const key of ['left', 'right', 'ok']) {
      emit({ step: 'entry-attempt', label: name + '-key-' + key, how: key, armed: true });
      const err = ctx.press(key);
      const rec = ctx.observe(name + '-key-' + key, { input: { type: 'key', id: key }, inputError: err }, true);
      emit({ step: 'effects-key', target: name, key, gui: rec.gui, screen: rec.screen, texts: (rec.texts || []).slice(0, 16), planc: rec.planc, shot: rec.shot, tiles: rec.tiles, candidate: candidateOf(opened, rec), named: rec.named });
      if (!onEffects(rec)) openEffects(ctx, token, name + '-rekey-' + key);
    }
    const fresh = openEffects(ctx, token, name + '-tiles');
    const tiles = (fresh.tiles && fresh.tiles.tiles) || [];
    emit({ step: 'tile-list', target: name, n: tiles.length, tiles, band: fresh.tiles && fresh.tiles.band });
    for (let i = 0; i < tiles.length; i++) {
      const again = i === 0 ? fresh : openEffects(ctx, token, name + '-tile-' + i);
      const list = (again.tiles && again.tiles.tiles) || [];
      const tile = list[i] || tiles[i];
      if (!tile) { emit({ step: 'tile-missing', target: name, i }); continue; }
      const tapped = doTap(ctx, tile.x, tile.y, name + '-tile-' + i, tile.kind + ' ' + JSON.stringify(tile.box));
      emit({ step: 'tile-result', target: name, i, tile, gui: tapped.gui, screen: tapped.screen, texts: (tapped.texts || []).slice(0, 16), planc: tapped.planc, shot: tapped.shot, gestures: tapped.gestures, candidate: candidateOf(again, tapped), named: tapped.named });
      for (const key of ['left', 'right', 'ok']) {
        emit({ step: 'entry-attempt', label: name + '-tile-' + i + '-' + key, how: key, armed: true });
        const err = ctx.press(key);
        const rec = ctx.observe(name + '-tile-' + i + '-' + key, { input: { type: 'key', id: key }, inputError: err }, true);
        emit({ step: 'tile-key', target: name, i, key, gui: rec.gui, screen: rec.screen, texts: (rec.texts || []).slice(0, 12), planc: rec.planc, shot: rec.shot, candidate: candidateOf(tapped, rec), named: rec.named });
      }
    }
  }
}

function reachShooting(ctx, name, token) {
  returnToSelector(ctx, name + '-shoot');
  const land = seek(ctx, token, name + '-shoot');
  emit({ step: 'entry-attempt', label: name + '-shoot-ok', how: 'ok', armed: true });
  ctx.press('ok');
  let rec = ctx.observe(name + '-shoot-ok', { method: 'ok' }, true);
  if (rec.screen === 'shooting') return rec;
  returnToSelector(ctx, name + '-shoot-tap');
  const landTap = seek(ctx, token, name + '-shoot-tap');
  if (landTap.highlight) {
    rec = doTap(ctx, landTap.highlight.x, landTap.highlight.y, name + '-shoot-tap', 'selected tile');
    if (rec.screen === 'shooting') return rec;
  }
  returnToSelector(ctx, name + '-shoot-half');
  seek(ctx, token, name + '-shoot-half');
  emit({ step: 'entry-attempt', label: name + '-shoot-half', how: 's1', armed: true });
  ctx.half();
  rec = ctx.observe(name + '-shoot-half', { method: 'half' }, true);
  return rec;
}

function routeAdjust(ctx) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  ctx.observe('art', {}, true);
  for (const [name, token] of FILTERS) {
    let rec = reachShooting(ctx, name, token);
    emit({ step: 'shoot-base', target: name, gui: rec.gui, screen: rec.screen, texts: (rec.texts || []).slice(0, 20), planc: rec.planc, shot: rec.shot, shotError: rec.shotError, rectDigest: rec.rectDigest, exact: rec.exact, named: rec.named });
    const onShoot = rec.screen === 'shooting';
    const act = (label, fn, input) => {
      emit({ step: 'entry-attempt', label: name + '-' + label, how: label, armed: true });
      const result = fn();
      let err = null;
      let gestures = null;
      if (result && typeof result === 'object') {
        err = result.error || null;
        gestures = result.gestures || null;
      } else if (typeof result === 'string') err = result;
      const next = ctx.observe(name + '-' + label, { input, inputError: err, gestures }, true);
      const candidate = candidateOf(rec, next);
      emit({ step: 'adjust', target: name, label, gui: next.gui, screen: next.screen, texts: (next.texts || []).slice(0, 16), planc: next.planc, shot: next.shot, shotError: next.shotError, gestures, rectDigest: next.rectDigest, candidate, named: next.named, crc: next.crc, getter: next.getter, bright: next.bright });
      rec = next;
      if (next.screen !== 'shooting') backToShooting(ctx, name + '-' + label);
      else if (typeof next.bright === 'number' && next.bright < 400) {
        emit({ step: 'blank-frame', target: name, label, bright: next.bright, shot: next.shot });
        rec = reachShooting(ctx, name + '-restore-' + label, token);
      }
      return next;
    };
    if (!onShoot) emit({ step: 'not-on-shooting', target: name, screen: rec.screen, gui: rec.gui });
    act('main-plus', () => ctx.dial('main', 1), { type: 'dial', id: 'main', detents: 1 });
    act('main-minus', () => ctx.dial('main', -1), { type: 'dial', id: 'main', detents: -1 });
    act('sub-plus', () => ctx.dial('sub', 1), { type: 'dial', id: 'sub', detents: 1 });
    act('sub-minus', () => ctx.dial('sub', -1), { type: 'dial', id: 'sub', detents: -1 });
    for (const key of ['up', 'down', 'left', 'right', 'info']) {
      act(key, () => ctx.press(key), { type: 'key', id: key });
    }
    for (const id of UI_IDS) {
      const p = WIDGETS[id].point;
      act('tap-' + id, () => ctx.tap(p[0], p[1]), { type: 'touch', x: p[0], y: p[1], ui: id });
    }
    for (const [id, note] of FN_KEYS) {
      act('fn-' + id, () => ctx.press(id), { type: 'key', id, note });
    }
    act('ok', () => ctx.press('ok'), { type: 'key', id: 'ok' });
    if (name === 'partial') {
      returnToSelector(ctx, 'partial-up');
      seek(ctx, token, 'partial-up');
      emit({ step: 'entry-attempt', label: 'partial-art-up', how: 'up', armed: true });
      ctx.press('up');
      const up = ctx.observe('partial-art-up', { note: 'Up on the Partial Color ART page, the surface T27 saw' }, true);
      emit({ step: 'planc-check', where: 'art-up', planc: up.planc, shotError: up.shotError, gui: up.gui, screen: up.screen, texts: (up.texts || []).slice(0, 12), shot: up.shot });
    }
  }
}

function oneDrag(ctx, name, token, ui, x0, y, x1) {
  const base = reachShooting(ctx, name + '-drag' + ui, token);
  emit({ step: 'shoot-base', target: name, label: 'before-drag-' + ui, gui: base.gui, screen: base.screen, planc: base.planc, shot: base.shot, named: base.named, crc: base.crc, bright: base.bright });
  emit({ step: 'entry-attempt', label: name + '-drag-' + ui, how: 'drag', armed: true });
  const result = ctx.dragLine(x0, y, x1);
  if (result && result.dead) {
    emit({ step: 'drag-fault', target: name, ui, from: [x0, y], to: [x1, y], error: String(result.error || '').slice(0, 500), gestures: result.gestures || null });
    return true;
  }
  const next = ctx.observe(name + '-drag-' + ui, { input: { type: 'drag', ui, from: [x0, y], to: [x1, y] }, inputError: result && result.error, gestures: result && result.gestures }, true);
  emit({
    step: 'adjust', target: name, label: 'drag-' + ui, gui: next.gui, screen: next.screen,
    texts: (next.texts || []).slice(0, 16), planc: next.planc, shot: next.shot, shotError: next.shotError,
    gestures: result && result.gestures, rectDigest: next.rectDigest, candidate: candidateOf(base, next),
    named: next.named, crc: next.crc, getter: next.getter, bright: next.bright,
  });
  return false;
}

function routeClean(ctx, name, token) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  ctx.observe(name + '-art', {}, true);
  let rec = reachShooting(ctx, name, token);
  emit({ step: 'shoot-base', target: name, gui: rec.gui, screen: rec.screen, texts: (rec.texts || []).slice(0, 12), planc: rec.planc, shot: rec.shot, rectDigest: rec.rectDigest, named: rec.named, crc: rec.crc, bright: rec.bright });
  if (rec.screen !== 'shooting') {
    emit({ step: 'not-on-shooting', target: name, screen: rec.screen, gui: rec.gui });
    return;
  }
  let stopped = false;
  const act = (label, fn, input) => {
    if (stopped) return;
    emit({ step: 'entry-attempt', label: name + '-' + label, how: label, armed: true });
    const result = fn();
    let err = null;
    let gestures = null;
    if (result && typeof result === 'object') { err = result.error || null; gestures = result.gestures || null; }
    else if (typeof result === 'string') err = result;
    const next = ctx.observe(name + '-' + label, { input, inputError: err, gestures }, true);
    emit({
      step: 'adjust', target: name, label, gui: next.gui, screen: next.screen, texts: (next.texts || []).slice(0, 16),
      planc: next.planc, shot: next.shot, shotError: next.shotError, gestures, rectDigest: next.rectDigest,
      candidate: candidateOf(rec, next), named: next.named, crc: next.crc, getter: next.getter, bright: next.bright,
    });
    rec = next;
    if (next.screen !== 'shooting') {
      if (!backToShooting(ctx, name + '-' + label)) stopped = true;
    } else if (typeof next.bright === 'number' && next.bright < 400) {
      emit({ step: 'blank-frame', target: name, label, bright: next.bright, shot: next.shot });
      stopped = true;
    }
  };
  act('main-plus', () => ctx.dial('main', 1), { type: 'dial', id: 'main', detents: 1 });
  act('main-minus', () => ctx.dial('main', -1), { type: 'dial', id: 'main', detents: -1 });
  act('sub-plus', () => ctx.dial('sub', 1), { type: 'dial', id: 'sub', detents: 1 });
  act('sub-minus', () => ctx.dial('sub', -1), { type: 'dial', id: 'sub', detents: -1 });
  for (const key of ['up', 'down', 'left', 'right', 'info']) act(key, () => ctx.press(key), { type: 'key', id: key });
  for (const [id, note] of FN_KEYS) act('fn-' + id, () => ctx.press(id), { type: 'key', id, note });
  act('ok', () => ctx.press('ok'), { type: 'key', id: 'ok' });
  const narrow = WIDGETS[2017].point;
  act('tap-2017', () => ctx.tap(narrow[0], narrow[1]), { type: 'touch', x: narrow[0], y: narrow[1], ui: 2017 });
  const upper = WIDGETS[2034].point;
  act('tap-2034', () => ctx.tap(upper[0], upper[1]), { type: 'touch', x: upper[0], y: upper[1], ui: 2034 });
}

function routePlanc(ctx) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  const token = FILTERS.find((row) => row[0] === 'partial')[1];
  returnToSelector(ctx, 'partial-up');
  const land = seek(ctx, token, 'partial-up');
  emit({ step: 'entry-attempt', label: 'partial-art-up', how: 'up', armed: true, landed: has(land, token) });
  ctx.press('up');
  const up = ctx.observe('partial-art-up', { note: 'Up on the Partial Color ART page' }, true);
  emit({ step: 'planc-check', where: 'art-up', planc: up.planc, shotError: up.shotError, gui: up.gui, screen: up.screen, texts: (up.texts || []).slice(0, 12), shot: up.shot, bright: up.bright, named: up.named, crc: up.crc });
}

function routeTap2031(ctx, name, token) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  const base = reachShooting(ctx, name + '-tap2031', token);
  emit({ step: 'shoot-base', target: name, label: 'before-tap-2031', gui: base.gui, screen: base.screen, planc: base.planc, shot: base.shot, bright: base.bright, named: base.named, crc: base.crc });
  const p = WIDGETS[2031].point;
  emit({ step: 'entry-attempt', label: name + '-tap-2031', how: 'tap', armed: true });
  const touch = ctx.tap(p[0], p[1]);
  const next = ctx.observe(name + '-tap-2031', { input: { type: 'touch', x: p[0], y: p[1], ui: 2031 }, gestures: touch.gestures, inputError: touch.error }, true);
  emit({
    step: 'adjust', target: name, label: 'tap-2031', gui: next.gui, screen: next.screen, texts: (next.texts || []).slice(0, 12),
    planc: next.planc, shot: next.shot, shotError: next.shotError, gestures: touch.gestures, rectDigest: next.rectDigest,
    candidate: candidateOf(base, next), named: next.named, crc: next.crc, getter: next.getter, bright: next.bright,
  });
}

function routeKeys(ctx, name, token) {
  bootStill(ctx);
  ctx.sw('creative_dial', 3);
  ctx.observe(name + '-art', {}, true);
  let rec = reachShooting(ctx, name, token);
  emit({ step: 'shoot-base', target: name, gui: rec.gui, screen: rec.screen, texts: (rec.texts || []).slice(0, 12), planc: rec.planc, shot: rec.shot, rectDigest: rec.rectDigest, named: rec.named, crc: rec.crc, bright: rec.bright });
  if (rec.screen !== 'shooting') {
    emit({ step: 'not-on-shooting', target: name, screen: rec.screen, gui: rec.gui });
    return;
  }
  let stopped = false;
  const act = (label, fn, input) => {
    if (stopped) return;
    emit({ step: 'entry-attempt', label: name + '-' + label, how: label, armed: true });
    const result = fn();
    let err = null;
    let gestures = null;
    if (result && typeof result === 'object') { err = result.error || null; gestures = result.gestures || null; }
    else if (typeof result === 'string') err = result;
    const next = ctx.observe(name + '-' + label, { input, inputError: err, gestures }, true);
    emit({
      step: 'adjust', target: name, label, gui: next.gui, screen: next.screen, texts: (next.texts || []).slice(0, 16),
      planc: next.planc, shot: next.shot, shotError: next.shotError, gestures, rectDigest: next.rectDigest,
      candidate: candidateOf(rec, next), named: next.named, crc: next.crc, getter: next.getter, bright: next.bright,
    });
    rec = next;
    if (next.screen !== 'shooting') {
      if (!backToShooting(ctx, name + '-' + label)) stopped = true;
    } else if (typeof next.bright === 'number' && next.bright < 400) {
      emit({ step: 'blank-frame', target: name, label, bright: next.bright, shot: next.shot });
      stopped = true;
    }
  };
  for (const [id, note] of FN_KEYS) act('fn-' + id, () => ctx.press(id), { type: 'key', id, note });
  act('ok', () => ctx.press('ok'), { type: 'key', id: 'ok' });
  const narrow = WIDGETS[2017].point;
  act('tap-2017', () => ctx.tap(narrow[0], narrow[1]), { type: 'touch', x: narrow[0], y: narrow[1], ui: 2017 });
  const upper = WIDGETS[2034].point;
  act('tap-2034', () => ctx.tap(upper[0], upper[1]), { type: 'touch', x: upper[0], y: upper[1], ui: 2034 });
}

function bootCheck(ctx, label) {
  ctx.idle(1500);
  const boot = ctx.observe(label, { decoded: decodeCells(ctx.readCells()), wantCrc: profileCrc, loaded: ctx.l.store_log?.nvram?.loaded ?? null }, true);
  const unnamedOk = !!boot.cells && UNNAMED.every((i) => boot.cells[i] === (profile.cells[i] & 0xffff));
  emit({ step: 'reopen-check', label, crc: boot.crc, wantCrc: profileCrc, unnamedOk, named: boot.named, decoded: decodeCells(ctx.readCells()) });
  return boot;
}

function finishSession(ctx, label) {
  const end = ctx.observe('final-drain', { window: 'arm-to-this-drain', decoded: decodeCells(ctx.readCells()) }, true);
  emit({
    step: 'window',
    from: 'arm',
    to: 'final-drain',
    armNs: ctx.armNs,
    drainNs: ctx.l.lab_time(),
    getter: end.getter,
    getterTotals: {
      calls: ctx.getter.calls,
      mismatch: ctx.getter.mismatch,
      byId: Object.fromEntries(UI_IDS.map((id) => [id, { n: ctx.getter.byId[id].n, values: ctx.getter.byId[id].values }])),
    },
    named: end.named,
    crc: end.crc,
    label,
  });
}

let pl = null;
try {
  if (mode === 'seed') {
    if (existsSync(nvramFile)) {
      console.log(JSON.stringify({ step: 'nvram-exists', abort: true, open_session: false, file: nvramFile }));
      process.exit(2);
    }
    pl = openPlayer();
    let ctx = attach(pl);
    seedSession(ctx);
    finishSession(ctx, 'seed');
    pl.close_session();
    pl = null;
    pl = openPlayer();
    ctx = attach(pl);
    bootCheck(ctx, 'seed-reopen');
    finishSession(ctx, 'seed-reopen');
    pl.close_session();
    pl = null;
  } else if (mode === 'adjust') {
    if (!existsSync(nvramFile)) {
      console.log(JSON.stringify({ step: 'nvram-missing', abort: true, open_session: false, file: nvramFile }));
      process.exit(2);
    }
    const run = (label, fn) => {
      pl = openPlayer();
      const ctx = attach(pl);
      try {
        bootCheck(ctx, label + '-boot');
        fn(ctx);
        finishSession(ctx, label);
      } catch (e) {
        emit({ step: 'session-fatal', label, boundary: String(e && e.stack ? e.stack : e).slice(0, 800) });
      } finally {
        try { if (pl) pl.close_session(); } catch { /* session already faulted */ }
        pl = null;
      }
    };
    for (const [name, token] of FILTERS) run(name + '-keys', (ctx) => routeKeys(ctx, name, token));
  } else if (mode === 'confirm' || mode === 'effects') {
    if (!existsSync(nvramFile)) {
      console.log(JSON.stringify({ step: 'nvram-missing', abort: true, open_session: false, file: nvramFile }));
      process.exit(2);
    }
    pl = openPlayer();
    const ctx = attach(pl);
    bootCheck(ctx, mode + '-boot');
    if (mode === 'confirm') routeConfirm(ctx);
    else if (mode === 'effects') routeEffects(ctx);
    else routeAdjust(ctx);
    saveStock(ctx, mode + '-final');
    finishSession(ctx, mode);
    pl.close_session();
    pl = null;
    pl = openPlayer();
    const again = attach(pl);
    bootCheck(again, mode + '-reopen');
    finishSession(again, mode + '-reopen');
    pl.close_session();
    pl = null;
    if (mode === 'adjust') {
      const jobs = [];
      for (const [name, token] of FILTERS) {
        jobs.push([name, token, 2031, 600, 492, 860]);
        jobs.push([name, token, 2034, 600, 172, 860]);
      }
      for (const [name, token, ui, x0, y, x1] of jobs) {
        pl = openPlayer();
        const dctx = attach(pl);
        let dead = false;
        try {
          bootStill(dctx);
          dctx.sw('creative_dial', 3);
          dctx.observe('art', {}, false);
          dead = oneDrag(dctx, name, token, ui, x0, y, x1);
          if (!dead) finishSession(dctx, name + '-drag-' + ui);
        } catch (e) {
          emit({ step: 'drag-fatal', target: name, ui, boundary: String(e && e.stack ? e.stack : e).slice(0, 800) });
          dead = true;
        } finally {
          try { if (pl) pl.close_session(); } catch { /* session already faulted */ }
          pl = null;
        }
        if (dead) emit({ step: 'drag-session-ended', target: name, ui, dead: true });
      }
    }
  }
  emit({ step: 'done', sessionsOpened });
} catch (e) {
  emit({ step: 'fatal', boundary: String(e && e.stack ? e.stack : e).slice(0, 2500), sessionsOpened });
  process.exitCode = 1;
} finally {
  if (pl && pl.session) {
    try { pl.close_session(); } catch { /* already closed */ }
  }
  writeFileSync(resolve(outDir, tag + '-summary.json'), JSON.stringify({ mode, tag, sessionsOpened, steps: summary }, null, 2) + '\n');
}
