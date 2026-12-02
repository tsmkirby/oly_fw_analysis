// Static scan of the decoded E147 main block against the touch fact patterns.
// Reads inputs/ and om-emu/ only. Writes work/out/touch-facts.txt.
import fs from 'node:fs';
import { touchI2c, touchOpen, touchIntWait, touchDriver, callAt, imageBase } from '../../om-emu/emu/src/fw/facts.mjs';
import { insnLength } from '../../om-emu/emu/src/core/cpu.mjs';
import { FACTS, PORTS } from '../../om-emu/emu/src/fw/ports.mjs';

const img = fs.readFileSync('inputs/00_0100_50000020.decoded.bin');
const lines = [];
const log = (s) => { lines.push(s); console.log(s); };
const h8 = (v) => '0x' + (v >>> 0).toString(16).padStart(8, '0');
const u32 = (b, o) => (b[o] | b[o + 1] << 8 | b[o + 2] << 16 | b[o + 3] << 24) >>> 0;
const u16 = (b, o) => b[o] | b[o + 1] << 8;

log(`file bytes ${img.length} sha-later`);
log(`imageBase ${JSON.stringify(imageBase(img))}`);
// reset jump
for (let o = 0; o < 0x100; o++) {
  if (img[o] === 0xfc && img[o + 1] === 0xdc && img[o + 6] === 0xf0 && img[o + 7] === 0xf4) {
    log(`reset jump file+${h8(o)} -> ${h8(u32(img, o + 2))}`);
  }
}

const base = imageBase(img);
// Disassembly address of file offset o. The flash body is addressed at 0x50000000 in disassembly
// notation (models.mjs image comment). Confirm by the reset jump's file offset: E147's is at 0x50000082.
const origin = 0x50000082 - base.at;
log(`file origin (disasm of offset 0) ${h8(origin)} jump-at ${h8(base.at)}`);

const off = (addr) => addr - origin;
const addrOf = (o) => (origin + o) >>> 0;

function findString(str) {
  const s = Buffer.from(str);
  const at = [];
  let o = img.indexOf(s);
  while (o >= 0) { at.push(o); o = img.indexOf(s, o + 1); }
  return at;
}

log('--- exported facts on this file ---');
for (const [name, fn] of [['touchDriver', () => touchDriver(img)], ['touchI2c', () => touchI2c(img)], ['touchOpen', () => touchOpen(img)], ['touchIntWait', () => touchIntWait(img)]]) {
  try { log(`${name} ${JSON.stringify(fn())}`); }
  catch (e) { log(`${name} THROW ${e.message}`); }
}

const touchKeys = (facts) => {
  const out = {};
  for (const [k, v] of Object.entries(facts)) if (/touch|iic/i.test(k)) out[k] = v;
  return out;
};
log('--- FACTS touch/iic E147 ---');
log(JSON.stringify(touchKeys(FACTS.E147), null, 2));
log('--- FACTS touch/iic E146 ---');
log(JSON.stringify(touchKeys(FACTS.E146), null, 2));

const STRS = [
  '[TP]open', '[TP]OPEN', '[TP_I2C] write start', '[TP_I2C] read start',
  '--- tp_drv_dbg_callback ---', 'TP INT TIME OUT', 'TOUCHPANEL', 'tp_drv',
  'TP Err', 'startTouchPanel', '[GuiTouch]', 'Set_Touch_Panel', 'Touch IC',
  'TP BOOTLOAD', 'TP CALIB',
];
log('--- strings ---');
for (const s of STRS) {
  const at = findString(s);
  log(`${JSON.stringify(s)} ${at.length} ${at.slice(0, 6).map((o) => h8(addrOf(o))).join(' ')}`);
}

// loads of a string's runtime address. The string's disasm address is not what code loads:
// code loads the runtime copy. Also search the disasm address and the file-relative forms.
function loadsOf(v) {
  const b = Buffer.from([v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]);
  const at = [];
  let o = 0;
  while (o + 6 <= img.length) {
    o = img.indexOf(b, o);
    if (o < 0) break;
    if (o >= 2 && img[o - 2] === 0xfc && (img[o - 1] & 0xec) === 0xcc) at.push(o - 2);
    o += 1;
  }
  return at;
}

log('--- string load sites (disasm address of the string bytes) ---');
for (const s of ['[TP]open', '[TP]OPEN \n', '[TP_I2C] write start', '[TP_I2C] read start', '--- tp_drv_dbg_callback ---', 'TP INT TIME OUT\n', 'TOUCHPANEL']) {
  const at = findString(s + (s.endsWith('\n') ? '' : '\0'));
  for (const o of at) {
    const a = addrOf(o);
    const loads = loadsOf(a);
    log(`  ${JSON.stringify(s)} at ${h8(a)} loads ${loads.length} ${loads.slice(0, 8).map((p) => h8(addrOf(p))).join(' ')}`);
  }
}

function walk(start, n, label) {
  log(`--- walk ${label} ${h8(start)} ---`);
  let p = off(start);
  if (p < 0 || p >= img.length) { log('  OUT OF IMAGE'); return; }
  for (let i = 0; i < n; i++) {
    const c = callAt(img, p);
    const op = img[p], o2 = img[p + 1];
    const len = c?.len ?? insnLength(op, o2);
    const bytes = [...img.subarray(p, p + len)].map((b) => b.toString(16).padStart(2, '0')).join('');
    let note = '';
    if (c) note = ` call ${h8(addrOf(c.to))}`;
    else if (op === 0xfc && (o2 & 0xec) === 0xcc) note = ` mov ${h8(u32(img, p + 2))}`;
    else if (op === 0xfc && (o2 & 0xf0) === 0xa0) note = ` movabs ${h8(u32(img, p + 2))} r${o2 & 0xf}`;
    else if (op === 0xde || op === 0xdf) note = op === 0xdf ? ' ret' : ' retf';
    log(`  ${h8(addrOf(p))} ${bytes}${note}`);
    if ((op === 0xde || op === 0xdf) && i > 4) break;
    p += len;
  }
}

const sites = {
  boot: 0x50024cf2,
  init: 0x501f1f31,
  task: 0x501f2021,
  open: 0x501f22c8,
  mask: 0x501f23df,
  i2cWrite: 0x501f3072,
  i2cRead: 0x501f319f,
  report: 0x501f324f,
  hfwInit: 0x50b8f025,
  hfwCb: 0x50b8f13e,
  iicWait: 0x5004e424,
};
for (const [k, a] of Object.entries(sites)) walk(a, k === 'task' || k === 'init' || k === 'i2cRead' || k === 'i2cWrite' ? 80 : 40, k);

// slave immediates: mov 0x70,d0 (80 70) near the read/write, and every mov imm8 0x70 / 0x48 in those functions
log('--- imm8 0x70 and 0x48 in touch driver span 0x501f1f00..0x501f4000 ---');
{
  const a0 = off(0x501f1f00), a1 = off(0x501f4000);
  let n70 = 0, n48 = 0;
  for (let p = a0; p < a1; p++) {
    if (img[p] === 0x80 && (img[p + 1] === 0x70 || img[p + 1] === 0x48)) {
      const which = img[p + 1] === 0x70 ? '70' : '48';
      if (which === '70') n70++; else n48++;
      if ((which === '70' ? n70 : n48) <= 30) log(`  mov ${which},d0 at ${h8(addrOf(p))}`);
    }
  }
  log(`  counts mov-d0 0x70=${n70} 0x48=${n48}`);
}

// callers of iic wait and of i2c write/read
function callers(target, limit = 40) {
  const to = off(target);
  const out = [];
  for (let p = 0; p + 7 < img.length; p++) {
    const c = callAt(img, p);
    if (c && c.to === to) out.push(addrOf(p));
  }
  return out;
}
log('--- callers ---');
for (const [k, a] of [['iicWait', 0x5004e424], ['i2cWrite', 0x501f3072], ['i2cRead', 0x501f319f], ['open', 0x501f22c8], ['init', 0x501f1f31], ['task', 0x501f2021], ['olyTaSt', PORTS.E147[0x5002c546]]]) {
  const cs = callers(a);
  log(`  ${k} ${h8(a)} callers ${cs.length} ${cs.slice(0, 25).map(h8).join(' ')}`);
}

// touchStart pattern around the boot site: call; movhu; exth; call
log('--- boot window bytes 0x50024cc0.. ---');
walk(0x50024cc0, 30, 'boot-window');

// event map: port place of E143 0x614b5a14
const ev = PORTS.E147[0x614b5a14];
log(`EV_MAP port ${h8(ev)} in file? ${off(ev) >= 0 && off(ev) < img.length}`);

// search message 0x9100 as u16 inside 8-byte records is done on the resource separately
log('--- port touch addresses E147 vs E146 ---');
const keys = [0x50024ca6, 0x501e3dca, 0x501e3eac, 0x501e40da, 0x501e41d1, 0x501e44c0, 0x501e4dfd, 0x501e4f2a, 0x501e4fd9, 0x501e5233, 0x50b76d47, 0x50b76e60, 0x60042dcc, 0x6004306c, 0x62a3ebc0, 0x5002c546, 0x5002bdd8];
for (const k of keys) {
  log(`  E143 ${h8(k)}  E147 ${PORTS.E147[k] == null ? String(PORTS.E147[k]) : h8(PORTS.E147[k])}  E146 ${PORTS.E146[k] == null ? String(PORTS.E146[k]) : h8(PORTS.E146[k])}`);
}

fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/touch-facts.txt', lines.join('\n') + '\n');
