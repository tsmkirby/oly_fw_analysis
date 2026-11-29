// T15n static identity of key 0x5871. Reads the decoded main image and the name table.
// Starts no emulator session.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const LIVE = 0x62920700;
const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const u16 = (a) => image.readUInt16LE(a - BASE);
const u32 = (a) => image.readUInt32LE(a - BASE);
const TABLES = [
  { name: 'T0', start: 0x60095584 },
  { name: 'T2', start: 0x600b8f54 },
  { name: 'T3a', start: 0x600bb5ec },
  { name: 'T3b', start: 0x600bda78 },
  { name: 'bank7', start: 0x600e4bec, endKey: 0x6011fe20 },
];
const UI_MAPS = [
  { name: 'below-2256', base: 0x6062555c, first: 0, count: 2256 },
  { name: '3000-3046', base: 0x606249bc, first: 3000, count: 47 },
  { name: '10000-10070', base: 0x6061dd72, first: 10000, count: 71 },
  { name: '15000-15455', base: 0x6061906e, first: 15000, count: 456 },
];
const KEY = 0x5871;
const KNOWN = {
  0x5a11: { addr: 0x62920c18, count: 11, width: 1 },
  0x5962: { addr: 0x62920bf0, count: 6, width: 2 },
  0x99a1: { addr: 0x6295946c, count: 8, width: 1 },
  0x88b2: { addr: 0x629526c0, count: 1, width: 2 },
  0x84d1: { addr: 0x62920fa5, count: 1, width: 1 },
};

function walk(start, endKey) {
  const records = [];
  let rom = start;
  let live = 8;
  for (let n = 0; n < 5000; n++) {
    const key = u16(rom);
    if (key === 0) return { records, zero: rom };
    const count = u16(rom + 2);
    const width = (key & 3) || 4;
    live = (live + width - 1) & ~(width - 1);
    const payload = count * width;
    records.push({
      key, count, width, rom, live, addr: (LIVE + live) >>> 0,
      defaults: [...image.subarray(rom + 4 - BASE, rom + 4 - BASE + payload)],
    });
    rom = (rom + 4 + payload + 3) & ~3;
    live += payload;
    if (endKey && rom > endKey) break;
  }
  throw new Error('unbounded ' + start.toString(16));
}

const names = JSON.parse(readFileSync(resolve('ref/analysis/review/setting-name-candidates.json'), 'utf8'));
const nameOf = new Map(names.names.map((n) => [n.id, n.name]));

const registrations = [];
let bank7 = null;
for (const table of TABLES) {
  const walked = walk(table.start, table.endKey || null);
  if (table.name === 'bank7') {
    bank7 = walked;
    if (walked.zero !== table.endKey) throw new Error('bank7 end ' + walked.zero.toString(16));
  }
  for (const rec of walked.records) {
    if (rec.key === KEY) registrations.push({ table: table.name, ...rec, defaultsHex: Buffer.from(rec.defaults).toString('hex') });
  }
}
const knownCheck = {};
for (const [keyText, expect] of Object.entries(KNOWN)) {
  const key = Number(keyText);
  const hits = bank7.records.filter((r) => r.key === key);
  const rec = hits.find((r) => r.addr === expect.addr) || hits[0];
  knownCheck['0x' + key.toString(16)] = {
    hits: hits.map((r) => ({ addr: '0x' + r.addr.toString(16), count: r.count, width: r.width, rom: '0x' + r.rom.toString(16) })),
    ok: hits.some((r) => r.addr === expect.addr && r.count === expect.count && r.width === expect.width),
  };
  if (!knownCheck['0x' + key.toString(16)].ok) {
    process.stderr.write('mismatch 0x' + key.toString(16) + ' ' + JSON.stringify(knownCheck['0x' + key.toString(16)]) + '\n');
    throw new Error('known key 0x' + key.toString(16));
  }
}
process.stderr.write('first ' + bank7.records[0].key.toString(16) + ' live ' + bank7.records[0].addr.toString(16) + ' n ' + bank7.records.length + '\n');

const ui = [];
for (const map of UI_MAPS) {
  for (let i = 0; i < map.count; i++) {
    const at = map.base + i * 4;
    const key = u16(at);
    if (key !== KEY) continue;
    const id = map.first + i;
    ui.push({
      id, map: map.name, at: '0x' + at.toString(16), index: u16(at + 2),
      name: nameOf.get(id) || null,
      bytes: image.subarray(at - BASE, at - BASE + 4).toString('hex'),
    });
  }
}

const DESC = 0x6061912c;
const DESC_STRIDE = 20;
const uiIds = new Set(ui.map((row) => row.id));
const descriptors = [];
if (uiIds.size) {
  for (let i = 0; i < 4000; i++) {
    const at = DESC + i * DESC_STRIDE;
    if (at + DESC_STRIDE - BASE > image.length) break;
    const id = u16(at);
    if (!uiIds.has(id)) continue;
    const ptr = u32(at + 4);
    const count = u16(at + 0x0c);
    const stride = u16(at + 0x0e) || 1;
    let values = null;
    if (ptr >= BASE && ptr + count * stride < BASE + image.length && count > 0 && count < 64 && stride <= 4) {
      values = [];
      for (let k = 0; k < count; k++) {
        const a = ptr + k * stride;
        values.push(stride === 1 ? image[a - BASE] : (stride === 2 ? u16(a) : u32(a)));
      }
    }
    descriptors.push({
      id, name: nameOf.get(id) || null, at: '0x' + at.toString(16),
      ptr: '0x' + ptr.toString(16), count, stride, values,
    });
  }
}

const mov = [];
const imm32 = [];
for (let i = 0; i + 3 < image.length; i++) {
  const op = image[i];
  if (image[i + 1] === 0x71 && image[i + 2] === 0x58) {
    if (op >= 0x2c && op <= 0x2f) mov.push({ addr: BASE + i, form: 'mov imm16,D' + (op & 3), op });
    else if (op >= 0x24 && op <= 0x27) mov.push({ addr: BASE + i, form: 'mov imm16,A' + (op & 3), op });
  }
  if (op === 0xfc && i + 6 < image.length && image[i + 2] === 0x71 && image[i + 3] === 0x58 && image[i + 4] === 0 && image[i + 5] === 0) {
    const o2 = image[i + 1];
    if ((o2 & 0xfc) === 0xcc) imm32.push({ addr: BASE + i, form: 'mov imm32,D' + (o2 & 3) });
    else if ((o2 & 0xfc) === 0xdc) imm32.push({ addr: BASE + i, form: 'mov imm32,A' + (o2 & 3) });
  }
}

const regSpans = [];
for (const table of TABLES) {
  const walked = table.name === 'bank7' ? bank7 : walk(table.start, null);
  if (walked.records.length) regSpans.push([walked.records[0].rom, walked.zero || walked.records.at(-1).rom]);
}
function inReg(addr) {
  return regSpans.some(([a, b]) => addr >= a && addr < b);
}

const halfwords = [];
for (let i = 0; i + 1 < image.length; i++) {
  if (image[i] !== 0x71 || image[i + 1] !== 0x58) continue;
  const addr = BASE + i;
  halfwords.push(addr);
}
const movAt = new Set([...mov.map((m) => m.addr + 1), ...imm32.map((m) => m.addr + 2)]);
const otherHalf = halfwords.filter((addr) => !movAt.has(addr) && !inReg(addr));

const hit = registrations[0] || null;
const out = {
  key: '0x5871',
  slot: KEY >> 4,
  typeNibble: KEY & 0xf,
  widthRule: '(key & 3) || 4',
  registrations: registrations.map((r) => ({
    table: r.table,
    record: '0x' + r.rom.toString(16),
    count: r.count,
    width: r.width,
    live: '0x' + r.addr.toString(16),
    liveOffset: r.live,
    defaultsHex: r.defaultsHex,
  })),
  knownCheck,
  ui,
  descriptors,
  movImm16: mov.map((m) => ({ addr: '0x' + m.addr.toString(16), form: m.form, bytes: image.subarray(m.addr - BASE, m.addr - BASE + 8).toString('hex') })),
  movImm32: imm32.map((m) => ({ addr: '0x' + m.addr.toString(16), form: m.form })),
  halfwordCount: halfwords.length,
  otherHalfwordCount: otherHalf.length,
  otherHalfwordSample: otherHalf.slice(0, 40).map((a) => '0x' + a.toString(16)),
  bank7Records: bank7.records.length,
  bank7Zero: '0x' + bank7.zero.toString(16),
};
mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/static-key.json'), JSON.stringify(out, null, 2) + '\n');
process.stdout.write('key ' + (hit ? ('count ' + hit.count + ' width ' + hit.width + ' live 0x' + hit.addr.toString(16) + ' rom 0x' + hit.rom.toString(16) + ' defaults ' + hit.defaultsHex) : 'ABSENT') + '\n');
process.stdout.write('ui ' + ui.length + ' mov16 ' + mov.length + ' mov32 ' + imm32.length + ' otherHalf ' + otherHalf.length + '\n');
for (const row of ui) process.stdout.write('ui ' + row.id + ' ' + (row.name || '-') + ' index ' + row.index + ' at ' + row.at + '\n');
for (const m of out.movImm16) process.stdout.write('mov ' + m.addr + ' ' + m.form + ' ' + m.bytes + '\n');
for (const m of out.movImm32) process.stdout.write('mov32 ' + m.addr + ' ' + m.form + '\n');
