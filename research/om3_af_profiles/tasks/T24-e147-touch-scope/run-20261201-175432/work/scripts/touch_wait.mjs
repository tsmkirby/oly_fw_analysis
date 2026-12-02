// Completion-wait body, init call tree, task-table check, event-map word, widget fields.
import fs from 'node:fs';
import { callAt, imageBase } from '../../om-emu/emu/src/fw/facts.mjs';
import { insnLength } from '../../om-emu/emu/src/core/cpu.mjs';
import { PORTS } from '../../om-emu/emu/src/fw/ports.mjs';

const img = fs.readFileSync('inputs/00_0100_50000020.decoded.bin');
const lines = [];
const log = (s) => { lines.push(s); console.log(s); };
const h8 = (v) => '0x' + (v >>> 0).toString(16).padStart(8, '0');
const u32 = (o) => (img[o] | img[o + 1] << 8 | img[o + 2] << 16 | img[o + 3] << 24) >>> 0;
const u16 = (o) => img[o] | (img[o + 1] << 8);
const s16 = (o) => { const v = u16(o); return v & 0x8000 ? v - 0x10000 : v; };
const { base } = imageBase(img);
const ORIGIN = 0x50000000;
const off = (a) => a - ORIGIN;
const hex = (a, n) => [...img.subarray(off(a), off(a) + n)].map((b) => b.toString(16).padStart(2, '0')).join('');

const RTOS = new Map([
  [0x5002bd01, 'OlyEvSt'], [0x5002bd77, 'iOlyEvSt'], [0x5002bdd8, 'OlyEvWt'], [0x5002c067, 'OlyQeRd'],
  [0x5002c151, 'OlyQeWr'], [0x5002c33e, 'OlySmWt'], [0x5002c41f, 'OlySmSi'], [0x5002c546, 'OlyTaSt'],
  [0x5002c5da, 'OlyTaSp'], [0x5002c6a7, 'OlyTaWu'], [0x5004e424, 'iicWait'], [0x50047a34, 'errlog'],
]);

function walk(start, span) {
  let p = off(start), n = 0;
  const end = p + span;
  while (p < end && p + 1 < img.length && n < 60) {
    if (img[p] === 0xdf || img[p] === 0xde) { log(`  ${h8(ORIGIN + p)} ret`); break; }
    const c = callAt(img, p);
    const len = c ? c.len : insnLength(img[p], img[p + 1]);
    const b = hex(ORIGIN + p, Math.min(len, 8));
    let note = '';
    if (c) note = ' call ' + (RTOS.get(ORIGIN + c.to) ?? h8(ORIGIN + c.to));
    else if (img[p] === 0xfc && (img[p + 1] & 0xec) === 0xcc) note = ' mov ' + h8(u32(p + 2));
    else if (img[p] === 0xfc && (img[p + 1] & 0xfc) === 0xac) note = ' movhu (' + h8(u32(p + 2)) + ')';
    log(`  ${h8(ORIGIN + p)} ${b}${note}`);
    p += len; n++;
  }
}

log('--- wait 0x501f35fb ---');
walk(0x501f35fb, 0x120);
log('--- starter 0x501f352f ---');
walk(0x501f352f, 0x80);
log('--- init tail callee 0x501f36b4 ---');
walk(0x501f36b4, 0x100);
log('--- 0x501f2a65 ---');
walk(0x501f2a65, 0x40);
log('--- 0x501f3225 ---');
walk(0x501f3225, 0x20);

// task table via kcb if the port leaves it
const kcbE = 0x6004381c;
const kcb = PORTS.E147[kcbE] === undefined ? kcbE : PORTS.E147[kcbE];
log(`kcb ${h8(kcb)} ported ${0x6004381c in PORTS.E147}`);
if (kcb !== null && kcb >= base && kcb + 132 < base + img.length) {
  const ko = kcb - base;
  const table = u32(ko + 124), end = u32(ko + 128);
  log(`task table ${h8(table)} end ${h8(end)}`);
  if (table >= base && end > table && end - table < 0x20000 && end < base + img.length) {
    for (let p = table; p + 16 <= end; p += 32) {
      const id = u32(p - base), entry = u32(p - base + 12);
      if (id === 0) break;
      if (id === 84 || entry === (0x501f2021 - ORIGIN + base) >>> 0) {
        log(`  row id ${id} entry-runtime ${h8(entry)} disasm ${h8((entry - base + ORIGIN) >>> 0)}`);
      }
    }
  }
}

// event map index 109
const mapRt = 0x6150088c, mapOff = mapRt - base;
log(`EV_MAP file ${h8(mapOff)} u16 at +8*109+4 = 0x${u16(mapOff + 8 * 109 + 4).toString(16)} neighbours 107=${u16(mapOff + 8 * 107 + 4).toString(16)} 108=${u16(mapOff + 8 * 108 + 4).toString(16)} 110=${u16(mapOff + 8 * 110 + 4).toString(16)}`);

// raw refs
function refs(word) {
  const b = Buffer.from([word & 255, (word >>> 8) & 255, (word >>> 16) & 255, (word >>> 24) & 255]);
  const at = [];
  let p = img.indexOf(b);
  while (p >= 0) { at.push(ORIGIN + p - 2); p = img.indexOf(b, p + 1); }
  return at;
}
log('refs 0x60042f0a ' + refs(0x60042f0a).map(h8).join(' '));
log('refs 0x60043016 ' + refs(0x60043016).map(h8).join(' '));
log('refs 0x60042e68 ' + refs(0x60042e68).map(h8).join(' '));

// BFS from init, depth 4, within driver, looking for the wait and act_tsk
const GOAL = new Set([0x501f35fb, 0x501f3072, 0x501f319f, 0x5002c546, 0x5002bdd8, 0x5002c33e]);
function callsOf(a) {
  const out = [];
  let p = off(a);
  for (let n = 0; n < 40 && p + 1 < img.length; n++) {
    if (img[p] === 0xdf || img[p] === 0xde) break;
    const c = callAt(img, p);
    if (c) { out.push(ORIGIN + c.to); p += c.len; }
    else p += insnLength(img[p], img[p + 1]);
  }
  return out;
}
const seen = new Set([0x501f1f31]);
let layer = [0x501f1f31];
for (let d = 0; d < 4; d++) {
  const next = [];
  for (const f of layer) {
    for (const t of callsOf(f)) {
      if (GOAL.has(t)) log(`depth ${d + 1} ${h8(f)} reaches ${RTOS.get(t) ?? h8(t)}`);
      if (t >= 0x501f0000 && t < 0x501f5000 && !seen.has(t)) { seen.add(t); next.push(t); }
    }
  }
  layer = next;
}
log('driver fns reached from init: ' + [...seen].map(h8).join(' '));

// widget kind and text id
for (const [name, rt] of [['2017', 0x6144147c], ['2031', 0x61440780], ['2034', 0x61444104]]) {
  const o = rt - base;
  log(`UI ${name} kind ${img[o + 52]} nstates ${img[o + 53]} text ${u16(o + 20)} font ${u16(o + 48)}`);
}

// report parser: look for 599 (0x257) or 719 near 0x501f323d
log('--- immediates in report 0x501f323d ---');
{
  let p = off(0x501f323d);
  for (let n = 0; n < 80 && p + 1 < img.length; n++) {
    if (img[p] === 0xdf || img[p] === 0xde) break;
    if (img[p] === 0xfc && (img[p + 1] & 0xec) === 0xcc) {
      const v = u32(p + 2);
      if (v < 0x10000) log(`  ${h8(ORIGIN + p)} imm ${v}`);
    }
    const c = callAt(img, p);
    p += c ? c.len : insnLength(img[p], img[p + 1]);
  }
}

fs.writeFileSync('work/out/touch-wait.txt', lines.join('\n') + '\n');
