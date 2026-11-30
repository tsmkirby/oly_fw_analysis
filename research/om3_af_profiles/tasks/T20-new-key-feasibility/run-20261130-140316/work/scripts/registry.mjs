// T20 static walk of the settings registration tables in the decoded main image.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const BASE = 0x60021020;
const main = readFileSync('inputs/00_0100_50000020.decoded.bin');
const lines = [];
const w = (s = '') => lines.push(s);
const hex = (n, d = 8) => '0x' + (n >>> 0).toString(16).padStart(d, '0');
const off = (a) => a - BASE;
const u16 = (a) => main.readUInt16LE(off(a));
const u32 = (a) => main.readUInt32LE(off(a));
const bytes = (a, n) => main.subarray(off(a), off(a) + n);

function align2(a) { return (a & 1) ? (a & ~1) + 2 : a; }
function align4(a) { return (a & 3) ? (a & ~3) + 4 : a; }

function walkEmbedded(start, cap = 8000) {
  const records = [];
  let a = start;
  for (let i = 0; i < cap; i++) {
    const key = u16(a);
    if (key === 0) return { records, end: a, truncated: false };
    const count = u16(a + 2);
    const width = (key & 3) || 4;
    if (![1, 2, 4].includes(width) || count === 0) {
      return { records, end: a, truncated: true, bad: { key, count, width, at: a } };
    }
    const romNext = (a + 4 + count * width + 3) & ~3;
    let nonzero = 0;
    const payload = bytes(a + 4, count * width);
    for (const b of payload) if (b) nonzero++;
    records.push({ key, count, width, at: a, romNext, nonzero, nbytes: count * width });
    a = romNext;
  }
  return { records, end: a, truncated: true, bad: { reason: 'cap' } };
}

function walkPacked(start, cap = 8000) {
  const records = [];
  let a = start;
  for (let i = 0; i < cap; i++) {
    const key = u16(a);
    if (key === 0) return { records, end: a, truncated: false };
    const count = u16(a + 2);
    const width = (key & 3) || 4;
    if (![1, 2, 4].includes(width) || count === 0) {
      return { records, end: a, truncated: true, bad: { key, count, width, at: a } };
    }
    records.push({ key, count, width, at: a, romNext: a + 4, nonzero: 0, nbytes: count * width });
    a += 4;
  }
  return { records, end: a, truncated: true, bad: { reason: 'cap' } };
}

function place(records, liveBase) {
  let cursor = liveBase + 8;
  const placed = [];
  const gaps = [];
  for (const r of records) {
    const before = cursor;
    let at = cursor;
    if (r.width === 2) at = align2(cursor);
    else if (r.width === 4) at = align4(cursor);
    if (at !== before) gaps.push({ at: before, n: at - before, before: r.key });
    placed.push({ ...r, live: at });
    cursor = at + r.nbytes;
  }
  return { placed, end: cursor, gaps, gapBytes: gaps.reduce((s, g) => s + g.n, 0) };
}

const MAPS = [
  ['0-2255', 0x6062555c, 0, 2256],
  ['3000-3046', 0x606249bc, 3000, 47],
  ['10000-10070', 0x6061dd72, 10000, 71],
  ['15000-15455', 0x6061906e, 15000, 456],
];

const uiByKey = new Map();
let uiRecords = 0;
let uiZero = 0;
for (const [name, base, first, count] of MAPS) {
  for (let i = 0; i < count; i++) {
    const a = base + 4 * i;
    const key = u16(a);
    const index = u16(a + 2);
    uiRecords++;
    if (key === 0) { uiZero++; continue; }
    if (!uiByKey.has(key)) uiByKey.set(key, []);
    uiByKey.get(key).push({ id: first + i, index, at: a, map: name });
  }
}

const specs = [
  { name: 'direct-a32bb90c', kind: 'embedded', start: 0x60095584, note: 'pointer stored at 0xa32bb90c by FUN_60062691 before the descriptor pool is filled' },
  { name: 'direct-a32bb910', kind: 'embedded', start: 0x600b8f54, note: 'pointer stored at 0xa32bb910 by FUN_60062691' },
  { name: 'desc-0x38', kind: 'embedded', header: 0x60095508, start: 0x60095510, size: 0x38, live: 0x62960700, dispatch: 3, note: 'FUN_60062cf7 size 0x38 writes the id halfword at 0x62960700; FUN_60062691 passes DAT_60095508 and size 0x38' },
  { name: 'f-0x20000', kind: 'embedded', header: 0x600bb5e4, start: 0x600bb5ec, size: 0x20000, live: 0x628d0700, dispatch: 4, note: 'FUN_600629f2 validates 0x20000 then FUN_60062ad9 merges; debug printer FUN_6006303b returns end-0x628d0700 against 0x20000. Not the raw-copy path.' },
  { name: 'E-0x30000', kind: 'embedded', header: 0x600bda70, start: 0x600bda78, size: 0x30000, live: 0x628f0700, dispatch: 6, note: 'FUN_60062cc2; load flag at request+6 in FUN_60063dc0; mirror 0xa377d280 size 0x30000 (om-emu STORE_MIRRORS.E)' },
  { name: 'M-bank7', kind: 'embedded', header: 0x600e4be4, start: 0x600e4bec, size: 0x40000, live: 0x62920700, dispatch: 7, note: 'FUN_60062d28; load flag at request+8; mirror 0xa36fd280 size 0x40000 (STORE_MIRRORS.M)' },
  { name: 'fd1-plus8', kind: 'packed', header: 0x6011fe24, start: 0x6011fe2c, size: 0x80000, note: 'FUN_6006291e ROM base DAT_6011fe24, size 0x80000, mirror 0xa351d280; FUN_600625d4 advances 4 bytes per record (no ROM payload)' },
  { name: 'fd1-at-header', kind: 'packed', header: 0x6011fe24, start: 0x6011fe24, size: 0x80000, note: 'same table if the walk starts on the header halfword' },
];

w('# Registration walk');
w('');
w(`main bytes ${main.length} sha256 ${createHash('sha256').update(main).digest('hex')}`);
w(`image base ${hex(BASE)}`);
w('');

const banks = [];
for (const spec of specs) {
  if (spec.header !== undefined) {
    const head = bytes(spec.header, 16);
    w(`## ${spec.name}`);
    w(`header ${hex(spec.header)} bytes ${[...head].map((b) => b.toString(16).padStart(2, '0')).join(' ')}`);
    w(`id halfword ${hex(u16(spec.header), 4)} next half ${hex(u16(spec.header + 2), 4)} dword+4 ${hex(u32(spec.header + 4))}`);
  } else {
    w(`## ${spec.name}`);
  }
  w(spec.note);
  const walked = spec.kind === 'packed' ? walkPacked(spec.start) : walkEmbedded(spec.start);
  w(`start ${hex(spec.start)} records ${walked.records.length} terminator ${hex(walked.end)} truncated ${walked.truncated}`);
  if (walked.bad) w(`stop ${JSON.stringify(walked.bad, (_, v) => typeof v === 'number' ? hex(v) : v)}`);
  const after = bytes(walked.end, 16);
  w(`bytes at terminator ${[...after].map((b) => b.toString(16).padStart(2, '0')).join(' ')}`);
  const widths = { 1: 0, 2: 0, 4: 0 };
  let payload = 0;
  let nonzeroRec = 0;
  for (const r of walked.records) {
    widths[r.width]++;
    payload += r.nbytes;
    if (r.nonzero) nonzeroRec++;
  }
  w(`widths u8 ${widths[1]} u16 ${widths[2]} u32 ${widths[4]} payload ${payload} records-with-nonzero-default ${nonzeroRec}`);
  let layout = null;
  if (spec.live !== undefined && !walked.truncated) {
    layout = place(walked.records, spec.live);
    const areaEnd = spec.live + spec.size;
    const slack = areaEnd - layout.end;
    w(`live base ${hex(spec.live)} values from ${hex(spec.live + 8)} end ${hex(layout.end)} offset ${hex(layout.end - spec.live)}`);
    w(`area ${hex(spec.size)} slack after last value ${slack} (0x${slack.toString(16)}) alignment-gap bytes ${layout.gapBytes} gaps ${layout.gaps.length}`);
    const bigGaps = layout.gaps.filter((g) => g.n >= 4);
    if (bigGaps.length) w(`gaps >= 4 bytes ${bigGaps.length} first ${JSON.stringify(bigGaps.slice(0, 8))}`);
  }
  banks.push({ spec, walked, layout });
  w('');
}

const embedded = banks.filter((b) => b.spec.kind === 'embedded' && !b.walked.truncated);
const slotOwners = new Map();
for (const b of embedded) {
  for (const r of b.walked.records) {
    const slot = r.key >>> 4;
    if (!slotOwners.has(slot)) slotOwners.set(slot, []);
    slotOwners.get(slot).push({ bank: b.spec.name, key: r.key, at: r.at });
  }
}
const collisions = [...slotOwners.entries()].filter(([, v]) => v.length > 1);
w(`# Registry slots`);
w(`embedded tables ${embedded.map((b) => b.spec.name + ':' + b.walked.records.length).join(', ')}`);
w(`distinct slots ${slotOwners.size} collisions ${collisions.length}`);
for (const [slot, owners] of collisions.slice(0, 20)) {
  w(`  slot ${hex(slot, 4)} ${owners.map((o) => `${o.bank} key ${hex(o.key, 4)} at ${hex(o.at)}`).join(' | ')}`);
}
let free = 0;
const freeSamples = [];
for (let slot = 1; slot < 4096; slot++) {
  if (!slotOwners.has(slot)) {
    free++;
    if (freeSamples.length < 8) freeSamples.push(slot);
  }
}
w(`free slots in 1..4095: ${free} examples ${freeSamples.map((s) => hex(s, 3)).join(', ')}`);
w('');

w('# UI maps');
w(`records walked ${uiRecords} zero-key entries ${uiZero} distinct keys named ${uiByKey.size}`);
w('');

function coverage(records) {
  let noUi = [];
  let partial = [];
  let full = 0;
  for (const r of records) {
    const hits = uiByKey.get(r.key) || [];
    const idxs = new Set(hits.map((h) => h.index));
    if (hits.length === 0) noUi.push(r);
    else if ([...idxs].some((i) => i >= r.count) || idxs.size < r.count) {
      const named = [...idxs].filter((i) => i < r.count).length;
      partial.push({ r, named, hits: hits.length, outOfRange: [...idxs].filter((i) => i >= r.count) });
    } else full++;
  }
  return { noUi, partial, full };
}

const m = banks.find((b) => b.spec.name === 'M-bank7');
const cov = coverage(m.walked.records);
w(`# Bank 7 UI coverage`);
w(`records ${m.walked.records.length} fully named ${cov.full} partial ${cov.partial.length} no UI id ${cov.noUi.length}`);
const key5b82 = m.layout.placed.find((r) => r.key === 0x5b82);
w(`0x5b82 at ${hex(key5b82.at)} count ${key5b82.count} width ${key5b82.width} live ${hex(key5b82.live)} offset-from-base ${hex(key5b82.live - 0x62920700)} nonzero-default-bytes ${key5b82.nonzero}`);
w(`UI ids ${ (uiByKey.get(0x5b82) || []).map((h) => h.id + '@' + h.index).join(', ') }`);
w('');

w('# Bank 7 keys with no UI id, by size');
const noUiSorted = [...cov.noUi].sort((a, b) => b.nbytes - a.nbytes || a.key - b.key);
w(`count ${noUiSorted.length} total bytes ${noUiSorted.reduce((s, r) => s + r.nbytes, 0)}`);
for (const r of noUiSorted) {
  const p = m.layout.placed.find((x) => x.key === r.key);
  w(`  key ${hex(r.key, 4)} count ${r.count} width ${r.width} bytes ${r.nbytes} rom ${hex(r.at)} live ${hex(p.live)} off ${hex(p.live - 0x62920700)} default-nonzero ${r.nonzero}`);
}
w('');

w('# Bank 7 partial keys with at least 20 unnamed bytes');
for (const item of cov.partial) {
  const unnamed = item.r.count - item.named;
  const freeBytes = unnamed * item.r.width;
  if (freeBytes < 20) continue;
  const p = m.layout.placed.find((x) => x.key === item.r.key);
  w(`  key ${hex(item.r.key, 4)} count ${item.r.count} width ${item.r.width} named-indices ${item.named} unnamed-bytes ${freeBytes} live ${hex(p.live)} ui-hits ${item.hits} out-of-range ${item.outOfRange.join(',')}`);
}
w('');

w('# Other embedded banks, keys with no UI id and >= 20 bytes');
for (const b of embedded) {
  if (b.spec.name === 'M-bank7') continue;
  const c = coverage(b.walked.records);
  const big = c.noUi.filter((r) => r.nbytes >= 20);
  w(`## ${b.spec.name} records ${b.walked.records.length} no-ui ${c.noUi.length} no-ui>=20B ${big.length} partial ${c.partial.length}`);
  for (const r of big.sort((a, b2) => b2.nbytes - a.nbytes).slice(0, 30)) {
    w(`  key ${hex(r.key, 4)} count ${r.count} width ${r.width} bytes ${r.nbytes} rom ${hex(r.at)} default-nonzero ${r.nonzero}`);
  }
}
w('');

// Halfword occurrences for bank-7 no-UI keys of at least 20 bytes, and for every no-UI key of exactly the sizes we might use.
function findHalf(key) {
  const needle = Buffer.from([key & 0xff, key >> 8]);
  const hits = [];
  let from = 0;
  for (;;) {
    const i = main.indexOf(needle, from);
    if (i < 0) break;
    hits.push(BASE + i);
    from = i + 1;
    if (hits.length > 400) break;
  }
  return hits;
}

const romRanges = [];
for (const b of embedded) {
  if (!b.walked.records.length) continue;
  romRanges.push({ name: b.spec.name, lo: b.walked.records[0].at, hi: b.walked.end });
}

function inRom(addr) {
  return romRanges.find((r) => addr >= r.lo && addr < r.hi);
}

w('# Halfword hits for bank-7 no-UI keys of >= 20 bytes');
const candidates = noUiSorted.filter((r) => r.nbytes >= 20);
const hitReport = [];
for (const r of candidates) {
  const hits = findHalf(r.key);
  let header = 0, inTable = 0, elsewhere = 0;
  const elseAddrs = [];
  for (const a of hits) {
    if (a === r.at) header++;
    else if (inRom(a)) inTable++;
    else {
      elsewhere++;
      if (elseAddrs.length < 12) elseAddrs.push(hex(a));
    }
  }
  const capped = hits.length > 400;
  hitReport.push({ key: r.key, nbytes: r.nbytes, hits: hits.length, capped, header, inTable, elsewhere, elseAddrs });
  w(`  key ${hex(r.key, 4)} bytes ${r.nbytes} halfword-hits ${hits.length}${capped ? '+' : ''} header ${header} inside-a-walked-table ${inTable} elsewhere ${elsewhere} sample ${elseAddrs.join(' ')}`);
}
w('');

// Append fit: a 13 x u16 record (26 bytes) and a 7 x u32 record (28 bytes) after the bank-7 terminator.
w('# Append fit on bank 7, record inserted before the terminator');
const mEnd = m.layout.end;
const areaEnd = 0x62920700 + 0x40000;
for (const [count, width, label] of [[13, 2, '13xu16'], [16, 2, '16xu16'], [26, 1, '26xu8'], [7, 4, '7xu32']]) {
  let at = mEnd;
  if (width === 2) at = align2(mEnd);
  else if (width === 4) at = align4(mEnd);
  const nbytes = count * width;
  const liveEnd = at + nbytes;
  const romBytes = (4 + nbytes + 3) & ~3;
  const term = m.walked.end;
  const romNewEnd = term + romBytes;
  w(`  ${label}: live ${hex(at)}..${hex(liveEnd)} still-inside-area ${liveEnd <= areaEnd} slack-after ${areaEnd - liveEnd} rom-record ${romBytes} bytes at ${hex(term)} new-terminator ${hex(romNewEnd)}`);
  w(`    bytes currently at that ROM span: ${[...bytes(term, Math.min(romBytes, 32))].map((b) => b.toString(16).padStart(2, '0')).join(' ')}`);
}
w('');

w('# fd1 choice');
for (const name of ['fd1-plus8', 'fd1-at-header']) {
  const b = banks.find((x) => x.spec.name === name);
  w(`  ${name} records ${b.walked.records.length} truncated ${b.walked.truncated} end ${hex(b.walked.end)}`);
}
w('');

const outPath = 'work/out/registry-data.txt';
mkdirSync('work/out', { recursive: true });
writeFileSync(outPath, lines.join('\n') + '\n');
writeFileSync('work/out/registry-hits.json', JSON.stringify(hitReport, null, 2));
console.log('wrote ' + outPath + ' lines ' + lines.length);
