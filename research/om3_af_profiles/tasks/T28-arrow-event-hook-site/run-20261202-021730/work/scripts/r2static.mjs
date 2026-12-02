// T28 correction: image bytes, transfer spans, event-map rows, call-graph rows.
// Does not open a session and does not import the harness.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

process.env.OM_EMU_MODEL = 'E147';
const emu = (p) => pathToFileURL(resolve('om-emu/emu', p)).href;
const { insnLength } = await import(emu('src/core/cpu.mjs'));
const { A, IMAGE_BASE } = await import(emu('src/fw/model.mjs'));

const BASE = IMAGE_BASE >>> 0;
const img = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const out = [];
const say = (s) => out.push(s);

function off(rt) { return (rt - BASE) >>> 0; }
function u8(rt) { return img[off(rt)]; }
function u16(rt) { return img[off(rt)] | (img[off(rt) + 1] << 8); }
function u32(rt) {
  const o = off(rt);
  return (img[o] | (img[o + 1] << 8) | (img[o + 2] << 16) | (img[o + 3] << 24)) >>> 0;
}
function hex(n, w = 8) { return '0x' + (n >>> 0).toString(16).padStart(w, '0'); }
function bytes(rt, n) {
  const o = off(rt);
  return Array.from(img.subarray(o, o + n));
}
function hexBytes(rt, n) { return bytes(rt, n).map((b) => b.toString(16).padStart(2, '0')).join(''); }

function walk(rt, nBytes) {
  const rows = [];
  let pc = rt;
  const end = rt + nBytes;
  while (pc < end && rows.length < 400) {
    const op = u8(pc);
    const p = u8(pc + 1);
    const len = insnLength(op, p);
    rows.push({ pc, len, op, raw: hexBytes(pc, len) });
    pc += len;
  }
  return rows;
}

function span(rt, need) {
  const rows = [];
  let pc = rt;
  let n = 0;
  while (n < need && rows.length < 12) {
    const op = u8(pc);
    const len = insnLength(op, u8(pc + 1));
    rows.push({ pc, len, raw: hexBytes(pc, len) });
    n += len;
    pc += len;
  }
  return { need, covered: n, rows, raw: hexBytes(rt, n) };
}

const TAIL = 0x61aa4800;
function rel32(site) {
  const d = (TAIL - site) | 0;
  return { site: hex(site), disp: d, hex: hex(d >>> 0), fits: d === (d | 0) };
}

say('BASE ' + hex(BASE) + ' image ' + img.length);
say('');
say('## ports (A() is disasm notation; runtime = disasm - 0x50000000 + BASE)');
const ports = [
  ['state_log', 0x5124ba59],
  ['dispatch', 0x510c2a2e],
  ['geset', 0x510ba2c2],
  ['send_event_e143', 0x5115b286],
  ['state_table', 0x61596fb8],
  ['evmap', 0x614b5a14],
];
for (const [name, e143] of ports) {
  const dis = A(e143) >>> 0;
  const rt = (dis - 0x50000000 + BASE) >>> 0;
  say(name + ' E143 ' + hex(e143) + ' disasm ' + hex(dis) + ' runtime ' + hex(rt));
}

say('');
say('## event map 0x6150088c message halfword at +8*index+4');
const EV = 0x6150088c;
for (const index of [8, 10, 11, 13, 14, 16, 17, 19, 0x9f, 0xaf, 0xb0, 0x13]) {
  const msg = u16(EV + 8 * index + 4);
  say('index ' + hex(index, 2) + ' msg ' + hex(msg, 4) + ' entry ' + hexBytes(EV + 8 * index, 8));
}

say('');
say('## ranges');
const ranges = [
  ['fullcode', 0x600460ff, 0x80],
  ['ringcopy', 0x60047156, 0x40],
  ['module', 0x6002551e, 0x90],
  ['table', 0x601777a4, 0x40],
  ['forward', 0x601785a4, 0x40],
  ['wrap', 0x610c7fa9, 0x90],
  ['lookup-caller', 0x61083040, 0x50],
  ['lookup', 0x610831e6, 0x30],
  ['handler9713', 0x61257424, 0x40],
  ['actuator', 0x6119bed3, 0x30],
  ['actuator-caller', 0x6119c01d, 0x30],
];
for (const [name, rt, n] of ranges) {
  say('### ' + name + ' ' + hex(rt));
  for (const row of walk(rt, n)) say(hex(row.pc) + '  ' + row.len + '  ' + row.raw);
  say('');
}

say('## gate byte and mode byte immediates');
say('a31f1cca file bytes around the full-code function are in the listing above');
say('mode byte address 0xa340bf0c is the movbu immediate in module entry: ' + hexBytes(0x6002551e, 6));

say('');
say('## displaced spans');
const sites = [
  ['translate', 0x60178ac3],
  ['post', 0x60178b0c],
  ['forward', 0x601785a4],
  ['table', 0x601777a4],
  ['module', 0x6002551e],
  ['lookup', 0x610831e6],
];
const forms = [
  ['jmp-d32', 5, 'dc + s32'],
  ['calls-d32', 6, 'fc ff + s32'],
  ['call-d32', 7, 'dd + s32'],
];
for (const [name, rt] of sites) {
  const r = rel32(rt);
  say('### ' + name + ' ' + hex(rt) + ' rel32 ' + r.hex + ' (' + r.disp + ') fits ' + r.fits);
  for (const [form, need, enc] of forms) {
    const s = span(rt, need);
    say(form + ' ' + enc + ' need ' + need + ' covered ' + s.covered + ' raw ' + s.raw);
    for (const row of s.rows) say('  ' + hex(row.pc) + ' len ' + row.len + ' ' + row.raw);
  }
}

say('');
say('## calls.tsv rows whose callee is one of the named functions');
const want = new Set(['600460ff', '60047195', '60047156', '6002551e', '601777a4', '601785a4', '610c7fa9', '6108166e', '6119bed3', '6119c01d', '6119bf12', '61257424', '610fd05c', '6124f6c7']);
const calls = readFileSync(resolve('ref/analysis/decompiled-main/calls.tsv'), 'utf8').split(/\r?\n/);
const hits = [];
for (const line of calls) {
  const parts = line.split('\t');
  if (parts.length < 3) continue;
  if (want.has(parts[2]) || want.has(parts[0])) hits.push(line);
}
const callersOf = {};
for (const line of hits) {
  const [fn, site, callee] = line.split('\t');
  if (!want.has(callee)) continue;
  (callersOf[callee] ||= []).push(fn + ' at ' + site);
}
for (const k of [...want].sort()) {
  const rows = callersOf[k] || [];
  say('callers of ' + k + ' (' + rows.length + '): ' + rows.slice(0, 24).join('; '));
}

mkdirSync(resolve('work/out/r2'), { recursive: true });
writeFileSync(resolve('work/out/r2/static-bytes.txt'), out.join('\n') + '\n');
process.stdout.write('wrote ' + out.length + ' lines\n');
