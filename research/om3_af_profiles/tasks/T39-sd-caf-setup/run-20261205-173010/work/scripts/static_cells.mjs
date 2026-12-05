// T39 static dump: AF-mode and Subject Detect cells, descriptors, menu options, English strings.
// Reads the decoded main image, resource 0101, and the setting-name table. Starts no emulator.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = 0x60021020;
const LIVE = 0x62920700;
const DESC = 0x6061912c;
const NDESC = 0x6b0;
const STRIDE = 20;
const UI_MAPS = [
  { name: 'below-2256', base: 0x6062555c, first: 0, count: 2256 },
  { name: '3000-3046', base: 0x606249bc, first: 3000, count: 47 },
  { name: '10000-10070', base: 0x6061dd72, first: 10000, count: 71 },
  { name: '15000-15455', base: 0x6061906e, first: 15000, count: 456 },
];
const ROWT = 0x6158cee8;
const NROW = 225;
const KEYS = [0xc021, 0x1e71, 0x90a1, 0x8de1];
const WATCH_IDS = new Set([25, 66, 67, 289, 290, 1712, 1835, 1840, 1328, 1865, 2154, 2155]);

const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const block = readFileSync(resolve('om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin'));
const names = JSON.parse(readFileSync(resolve('ref/analysis/review/setting-name-candidates.json'), 'utf8'));
const nameOf = new Map(names.names.map((n) => [n.id, n.name]));

const u8 = (a) => image[a - BASE];
const u16 = (a) => image.readUInt16LE(a - BASE);
const u32 = (a) => image.readUInt32LE(a - BASE);
const bu16 = (b, o) => b.readUInt16LE(o);
const bu32 = (b, o) => b.readUInt32LE(o);

function walkBank(start, endKey) {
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
    const defaults = Buffer.from(image.subarray(rom + 4 - BASE, rom + 4 - BASE + payload));
    records.push({ key, count, width, rom, addr: (LIVE + live) >>> 0, defaults });
    rom = (rom + 4 + payload + 3) & ~3;
    live += payload;
    if (endKey && rom > endKey) break;
  }
  throw new Error('unbounded ' + start.toString(16));
}

const bank7 = walkBank(0x600e4bec, 0x6011fe20);
const regs = {};
for (const key of KEYS) {
  regs['0x' + key.toString(16)] = bank7.records.filter((r) => r.key === key).map((r) => ({
    rom: '0x' + r.rom.toString(16),
    count: r.count,
    width: r.width,
    typeNibble: key & 0xf,
    live: '0x' + r.addr.toString(16),
    defaultsHex: r.defaults.toString('hex'),
    defaults: [...r.defaults],
  }));
}

const uiById = new Map();
const uiByKey = {};
for (const key of KEYS) uiByKey['0x' + key.toString(16)] = [];
for (const map of UI_MAPS) {
  for (let i = 0; i < map.count; i++) {
    const at = map.base + i * 4;
    const key = u16(at);
    const index = u16(at + 2);
    const id = map.first + i;
    const row = { id, name: nameOf.get(id) || null, key, index, map: map.name, at: '0x' + at.toString(16) };
    if (WATCH_IDS.has(id) || KEYS.includes(key)) {
      if (!uiById.has(id)) uiById.set(id, []);
      uiById.get(id).push(row);
    }
    if (KEYS.includes(key)) uiByKey['0x' + key.toString(16)].push(row);
  }
}

function readValues(ptr, bytes, stride) {
  if (!ptr || !bytes || !stride || stride > 4) return null;
  const n = Math.floor(bytes / stride);
  if (n <= 0 || n > 64) return null;
  if (ptr < BASE || ptr + bytes > BASE + image.length) return null;
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = ptr + i * stride;
    out.push(stride === 1 ? u8(a) : stride === 2 ? u16(a) : u32(a));
  }
  return out;
}

const descriptors = [];
for (let i = 0; i < NDESC; i++) {
  const at = DESC + i * STRIDE;
  const id = u16(at);
  if (!WATCH_IDS.has(id) && !uiById.has(id)) continue;
  const flags = u16(at + 2);
  const valuesPtr = u32(at + 4);
  const second = u32(at + 8);
  const bytes = u16(at + 0x0c);
  const stride = u16(at + 0x0e);
  const tail = u32(at + 0x10);
  const type = u8(at + 0x11);
  descriptors.push({
    id, name: nameOf.get(id) || null, at: '0x' + at.toString(16), index: i,
    flags: '0x' + flags.toString(16),
    valuesPtr: '0x' + valuesPtr.toString(16),
    second: '0x' + second.toString(16),
    bytes, stride, tail: '0x' + tail.toString(16), type,
    values: readValues(valuesPtr, bytes, stride),
    raw: image.subarray(at - BASE, at - BASE + 20).toString('hex'),
  });
}

// English string table (T31 strtable method).
const INDEX_AREA = 0x800 - 0x20;
const LINK = 0xA5125600;
const FONT_RECORD_SIZE = 74;
const entries = [];
for (let i = 0; i < INDEX_AREA / 16; i++) {
  const address = bu32(block, 16 * i);
  const size = bu32(block, 16 * i + 4);
  const z1 = bu32(block, 16 * i + 8);
  const z2 = bu32(block, 16 * i + 12);
  if (!address || z1 || z2) break;
  entries.push([address, size]);
}
const origin = entries[0][0] - INDEX_AREA;
function rawRecord(entry) {
  const [address, size] = entries[entry];
  const off = address - origin;
  return block.subarray(off, off + size);
}
function amap(addr) {
  const out = [];
  let o = addr - BASE;
  while (out.length < 80) {
    const key = image.readUInt32LE(o);
    if (key === 0xffff0000) return out;
    out.push([key, image.readUInt16LE(o + 4), image.readUInt16LE(o + 6)]);
    o += 8;
  }
  throw new Error('string map did not terminate');
}
const mapRows = amap(0x61600e54);
let enu = null;
const tags = [];
for (const [key, rec] of mapRows) {
  const data = rawRecord(rec);
  const first = bu32(data, 0);
  const end = bu32(data, 4);
  const count = (end - first) / 4;
  const poff = first - LINK;
  let ptrs = null;
  let tag = '';
  if (poff >= 0 && poff < data.length - 4 && Number.isInteger(count) && count > 0 && count < 20000) {
    ptrs = [];
    for (let i = 0; i < count; i++) ptrs.push(bu32(data, poff + 4 * i));
    const nameOff = end - LINK + FONT_RECORD_SIZE;
    const name = data.subarray(nameOff, nameOff + 66);
    let j = 0;
    while (j + 1 < name.length && !(name[j] === 0 && name[j + 1] === 0)) j += 2;
    tag = name.subarray(0, j).toString('utf16le');
  }
  tags.push({ key: '0x' + key.toString(16), rec, count, tag });
  if (ptrs && tag.includes('enu')) enu = { data, ptrs, tag, count };
}
if (!enu) throw new Error('no enu string table');
function textOf(sid) {
  if (sid < 0 || sid >= enu.count) return null;
  const o = enu.ptrs[sid] - LINK;
  if (o < 0 || o >= enu.data.length) return null;
  let end = o;
  while (end + 1 < enu.data.length && !(enu.data[end] === 0 && enu.data[end + 1] === 0)) {
    end += 2;
    if (end - o > 4000) break;
  }
  return enu.data.subarray(o, end).toString('utf16le').replace(/\r/g, '\\r').replace(/\n/g, '\\n');
}

const needles = ['S-AF', 'C-AF', 'C-AF+TR', 'MF', 'Human', 'Subject', 'Off', 'Motorsport', 'Airplane', 'Train', 'Bird', 'Dog', 'Cat', 'Face', 'Eye'];
const stringHits = [];
for (let sid = 0; sid < enu.count; sid++) {
  const t = textOf(sid);
  if (!t) continue;
  const hit = needles.some((n) => t === n || t.includes(n));
  if (!hit) continue;
  if (t.length > 80) continue;
  stringHits.push({ sid, text: t });
}

function optRecords(ptr, n) {
  if (!n || n > 32 || ptr < BASE || ptr + 12 * n > BASE + image.length) return null;
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = ptr + i * 12;
    const value = u32(a);
    const kind = u16(a + 4);
    const sid = u16(a + 6);
    const extra = u32(a + 8);
    out.push({ value, kind, sid, text: textOf(sid), extra: '0x' + extra.toString(16) });
  }
  return out;
}

const rows = [];
for (let i = 0; i < NROW; i++) {
  const a = ROWT + i * 36;
  const id = u32(a);
  if (!WATCH_IDS.has(id) && !uiById.has(id)) continue;
  const kind = u16(a + 4);
  const label = u16(a + 6);
  const options = u32(a + 12);
  const count = u32(a + 16);
  const alt = u32(a + 28);
  const altCount = u32(a + 32);
  rows.push({
    at: '0x' + a.toString(16), id, name: nameOf.get(id) || null, kind,
    label, labelText: textOf(label),
    options: '0x' + options.toString(16), count, opts: optRecords(options, count),
    alt: '0x' + alt.toString(16), altCount, altOpts: optRecords(alt, altCount),
  });
}

// Any 12-byte option record whose string id is one of the short AF / subject labels.
const wantedSids = new Set(stringHits.filter((h) => (
  ['S-AF', 'C-AF', 'C-AF+TR', 'MF', 'S-AF+MF', 'C-AF+MF', 'Human', 'Off'].includes(h.text)
  || h.text.startsWith('Subject')
  || h.text.includes('Motorsport')
  || h.text.includes('Airplane')
  || h.text.includes('Train')
  || h.text.includes('Bird')
  || h.text.includes('Dog')
  || h.text.includes('Cat')
  || h.text.includes('Animal')
)).map((h) => h.sid));
const optionSites = [];
for (const sid of wantedSids) {
  const pat = Buffer.from([sid & 0xff, sid >> 8]);
  let from = 0;
  while (optionSites.length < 400) {
    const i = image.indexOf(pat, from);
    if (i < 0) break;
    from = i + 1;
    if ((i - 6) < 0 || (i % 2) !== 0) continue;
    const a = BASE + i - 6;
    if ((a & 3) !== 0) continue;
    const value = u32(a);
    const kind = u16(a + 4);
    const extra = u32(a + 8);
    if (value > 64 || kind > 20) continue;
    if (extra !== 0 && (extra < 0x60000000 || extra >= 0x62000000)) continue;
    optionSites.push({
      at: '0x' + a.toString(16), value, kind, sid, text: textOf(sid), extra: '0x' + extra.toString(16),
    });
  }
}

const out = {
  bank7Records: bank7.records.length,
  bank7Zero: '0x' + bank7.zero.toString(16),
  registrations: regs,
  uiByKey,
  uiWatched: [...uiById.entries()].map(([id, rows]) => ({ id, rows })),
  descriptors,
  stringTable: { tag: enu.tag, count: enu.count, tags },
  stringHits,
  menuRows: rows,
  optionSites,
};
mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/static-cells.json'), JSON.stringify(out, null, 2) + '\n');

const lines = [];
const P = (s = '') => { lines.push(s); console.log(s); };
P('bank7 ' + bank7.records.length + ' zero 0x' + bank7.zero.toString(16));
for (const [k, recs] of Object.entries(regs)) {
  for (const r of recs) P('reg ' + k + ' rom ' + r.rom + ' count ' + r.count + ' width ' + r.width + ' live ' + r.live + ' defaults ' + r.defaultsHex);
}
for (const [k, recs] of Object.entries(uiByKey)) {
  for (const r of recs) P('ui-key ' + k + ' id ' + r.id + ' ' + (r.name || '-') + ' index ' + r.index + ' at ' + r.at);
}
for (const d of descriptors) {
  P('desc id ' + d.id + ' ' + (d.name || '-') + ' at ' + d.at + ' type ' + d.type + ' n ' + (d.values ? d.values.length : 0) + ' values ' + JSON.stringify(d.values) + ' second ' + d.second + ' tail ' + d.tail);
}
for (const r of rows) {
  P('row ' + r.at + ' id ' + r.id + ' ' + (r.name || '-') + ' kind ' + r.kind + ' label ' + r.label.toString(16) + ' ' + JSON.stringify(r.labelText));
  for (const o of r.opts || []) P('  opt ' + o.value + ' kind ' + o.kind + ' sid 0x' + o.sid.toString(16) + ' ' + JSON.stringify(o.text));
  for (const o of r.altOpts || []) P('  alt ' + o.value + ' kind ' + o.kind + ' sid 0x' + o.sid.toString(16) + ' ' + JSON.stringify(o.text));
}
P('string hits ' + stringHits.length + ' option sites ' + optionSites.length);
const focusish = stringHits.filter((h) => /^(S-AF|C-AF|MF|C-AF\+TR|S-AF\+MF)/.test(h.text) || h.text.includes('Subject'));
for (const h of focusish) P('str 0x' + h.sid.toString(16) + ' ' + JSON.stringify(h.text));
writeFileSync(resolve('work/out/static-cells.txt'), lines.join('\n') + '\n');
