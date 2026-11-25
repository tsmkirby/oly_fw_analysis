// Static bank-7 layout and retained T15 run-1 records. No emulator. Read-only inputs.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const IMAGE_BASE = 0x60021020;
const LIVE = 0x62920700;
const START = 0x600e4bec;
const END = 0x6011fe20;
const TARGETS = [210188, 211428];
const KNOWN = {
  0x1dd1: 0x62920982,
  0x1de1: 0x6292098c,
  0x1df1: 0x62920994,
  0x5962: 0x62920bf0,
  0x5a11: 0x62920c18,
  0x84d1: 0x62920fa5,
  0x88b2: 0x629526c0,
  0x90d1: 0x62959355,
  0x99a1: 0x6295946c,
  0x9a41: 0x62959484,
};
const UI_MAPS = [
  { name: 'below-2256', base: 0x6062555c, first: 0, count: 2256 },
  { name: '3000-3046', base: 0x606249bc, first: 3000, count: 47 },
  { name: '10000-10070', base: 0x6061dd72, first: 10000, count: 71 },
  { name: '15000-15455', base: 0x6061906e, first: 15000, count: 456 },
];
const RUN = 'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/out/t15r1-identity';

const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const u16 = (a) => image.readUInt16LE(a - IMAGE_BASE);
const u32 = (a) => image.readUInt32LE(a - IMAGE_BASE);

function walk(alignLive) {
  const records = [];
  let rom = START;
  let live = 8;
  for (let i = 0; i < 4096; i++) {
    const key = u16(rom);
    if (!key) return { records, endRom: rom, endLive: live };
    const count = u16(rom + 2);
    const width = (key & 3) || 4;
    if (![1, 2, 4].includes(width) || count <= 0) throw new Error('bad descriptor ' + rom.toString(16));
    if (alignLive) live = (live + width - 1) & ~(width - 1);
    records.push({ key, count, width, rom, payload: rom + 4, live, addr: (LIVE + live) >>> 0 });
    rom = (rom + 4 + count * width + 3) & ~3;
    live += count * width;
  }
  throw new Error('unbounded');
}

const aligned = walk(true);
const plain = walk(false);
function knownHits(w) {
  const byKey = new Map(w.records.map((r) => [r.key, r]));
  const rows = [];
  for (const [key, addr] of Object.entries(KNOWN)) {
    const rec = byKey.get(Number(key));
    rows.push({ key: '0x' + Number(key).toString(16), want: '0x' + addr.toString(16), got: rec ? '0x' + rec.addr.toString(16) : null, match: !!rec && rec.addr === addr });
  }
  return { matched: rows.filter((r) => r.match).length, rows };
}

const names = JSON.parse(readFileSync(resolve('ref/analysis/review/setting-name-candidates.json'), 'utf8'));
const nameOf = new Map(names.names.map((n) => [n.id, n.name]));
const uiByKey = new Map();
for (const map of UI_MAPS) {
  for (let i = 0; i < map.count; i++) {
    const at = map.base + i * 4;
    const key = u16(at);
    const index = u16(at + 2);
    const id = map.first + i;
    if (!uiByKey.has(key)) uiByKey.set(key, []);
    uiByKey.get(key).push({ id, index, name: nameOf.get(id) || null, map: map.name });
  }
}

function covering(w, off) {
  return w.records.find((r) => off >= r.live && off < r.live + r.count * r.width) || null;
}

const chosen = knownHits(aligned).matched >= knownHits(plain).matched ? aligned : plain;
const chosenName = chosen === aligned ? 'align-live-to-width' : 'no-live-align';

function describe(off) {
  const rec = covering(chosen, off);
  if (!rec) return { off, rec: null };
  const index = Math.floor((off - rec.live) / rec.width);
  const within = (off - rec.live) % rec.width;
  const uis = (uiByKey.get(rec.key) || []).filter((u) => u.index === index);
  return {
    off,
    addr: '0x' + (LIVE + off).toString(16),
    key: '0x' + rec.key.toString(16),
    index,
    byteWithinCell: within,
    count: rec.count,
    width: rec.width,
    cellAddr: '0x' + (rec.addr + index * rec.width).toString(16),
    keyAddr: '0x' + rec.addr.toString(16),
    rom: '0x' + rec.rom.toString(16),
    names: uis.map((u) => ({ id: u.id, name: u.name })),
    inLive63: [0x99a1, 0x9a41, 0x5962, 0x1dd1, 0x84d1, 0x88b2, 0x90d1, 0x5a11, 0x1de1, 0x1df1].includes(rec.key),
  };
}

const interest = [0, 2, 4, 210188, 210190, 210192, 211428, 211430, 211464];
const layout = {
  algorithm: chosenName,
  records: chosen.records.length,
  endRom: '0x' + chosen.endRom.toString(16),
  endRomExpected: '0x' + END.toString(16),
  endLive: chosen.endLive,
  endAddr: '0x' + (LIVE + chosen.endLive).toString(16),
  publishedEnd: '0x62959b65',
  knownAligned: knownHits(aligned),
  knownPlain: knownHits(plain),
  targets: TARGETS.map(describe),
  interest: interest.map(describe),
};

// Generation increment site bytes (AFON-MENU-RESEARCH: 0x6006144c increments the +4 word).
const genAt = 0x6006144c;
const genBytes = Buffer.from(image.subarray(genAt - IMAGE_BASE, genAt - IMAGE_BASE + 16)).toString('hex');
const sumAt = 0x60061422;
const sumBytes = Buffer.from(image.subarray(sumAt - IMAGE_BASE, sumAt - IMAGE_BASE + 16)).toString('hex');

function loadM(file) {
  const j = JSON.parse(readFileSync(resolve(file), 'utf8'));
  const raw = Buffer.from(j.M, 'base64');
  return { version: j.version, model: j.model, mBytes: raw.length, eBytes: Buffer.from(j.E, 'base64').length, M: raw };
}
const a = loadM(RUN + '/nvram-p-a-save.json');
const k = loadM(RUN + '/nvram-p-k2-save.json');
function word(buf, off, n) {
  let v = 0;
  for (let i = 0; i < n; i++) v |= buf[off + i] << (8 * i);
  return v >>> 0;
}
const windows = [0, 2, 4, 210188, 211428, 1446];
const nvram = {
  a: { version: a.version, model: a.model, m: a.mBytes, e: a.eBytes },
  k: { version: k.version, model: k.model, m: k.mBytes, e: k.eBytes },
  eEqual: Buffer.from(a.M).length && Buffer.from(JSON.parse(readFileSync(resolve(RUN + '/nvram-p-a-save.json'), 'utf8')).E, 'base64').equals(Buffer.from(JSON.parse(readFileSync(resolve(RUN + '/nvram-p-k2-save.json'), 'utf8')).E, 'base64')),
  words: Object.fromEntries(windows.map((off) => [off, {
    a16: word(a.M, off, 2), a32: word(a.M, off, 4),
    k16: word(k.M, off, 2), k32: word(k.M, off, 4),
    bytesA: [...a.M.subarray(off, off + 8)],
    bytesK: [...k.M.subarray(off, off + 8)],
  }])),
};

function scanSession(file) {
  const text = readFileSync(resolve(file), 'utf8').split('\n').filter(Boolean);
  const steps = {};
  const saves = [];
  for (const line of text) {
    const row = JSON.parse(line);
    const step = row.step || '';
    steps[step] = (steps[step] || 0) + 1;
    if (step === 'nvram-save') saves.push({ kind: row.kind, name: row.name || null, bytes: row.bytes || null });
  }
  return { lines: text.length, steps, saves, mSaves: saves.filter((s) => s.name === 'M').length };
}

const sessions = {
  a: scanSession(RUN + '/session-p-a-save.jsonl'),
  k: scanSession(RUN + '/session-p-k2-save.jsonl'),
};

const out = { layout, genBytes, sumBytes, nvram, sessions };
mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/layout-retained.json'), JSON.stringify(out, null, 2) + '\n');
const base8b54 = chosen.records.find((r) => r.key === 0x8b54);
const cellOff = (index) => base8b54.live + index * base8b54.width;
const uiDump = [];
for (const id of [85, 1338, 1339, 1642, 1643, 1644, 1645, 1646, 1647, 1648, 1649]) {
  const at = 0x6062555c + id * 4;
  uiDump.push({
    id, name: nameOf.get(id) || null,
    key: '0x' + u16(at).toString(16), index: u16(at + 2),
    workOff: cellOff(id), workAddr: '0x' + (LIVE + cellOff(id)).toString(16),
    a32: word(a.M, cellOff(id), 4), k32: word(k.M, cellOff(id), 4),
  });
}
const diffs = [];
for (let i = 0; i < base8b54.count; i++) {
  const off = cellOff(i);
  const av = word(a.M, off, 4);
  const kv = word(k.M, off, 4);
  if (av !== kv) diffs.push({ index: i, name: nameOf.get(i) || null, off, a: av, k: kv });
}
function sequence(file) {
  return readFileSync(resolve(file), 'utf8').split('\n').filter(Boolean).map((line) => {
    const row = JSON.parse(line);
    if (!['nvram-save', 'afon-store', 'afon-load', 'writer', 'pose-copy-restore', 'done'].includes(row.step)) return null;
    return { step: row.step, name: row.name || null, why: row.why || null, kind: row.kind || null };
  }).filter(Boolean);
}
const sibling = chosen.records.filter((r) => r.key === 0x8b64 || r.key === 0x85d4).map((r) => ({
  key: '0x' + r.key.toString(16), count: r.count, width: r.width, addr: '0x' + r.addr.toString(16), live: r.live,
}));
const summary = {
  uiDump, workDiffs: diffs, sibling,
  seqA: sequence(RUN + '/session-p-a-save.jsonl'),
  seqK: sequence(RUN + '/session-p-k2-save.jsonl'),
  algorithm: chosenName,
  records: chosen.records.length,
  endMatch: chosen.endRom === END,
  endAddr: layout.endAddr,
  knownMatch: layout[chosen === aligned ? 'knownAligned' : 'knownPlain'].matched,
  targets: layout.targets,
  gen32: { a: nvram.words[4].a32, k: nvram.words[4].k32 },
  w210188: { a: nvram.words[210188].a32, k: nvram.words[210188].k32 },
  w211428: { a: nvram.words[211428].a32, k: nvram.words[211428].k32 },
  mSaves: { a: sessions.a.mSaves, k: sessions.k.mSaves },
  stepsA: sessions.a.steps,
  stepsK: sessions.k.steps,
};
writeFileSync(resolve('work/out/layout-ui.json'), JSON.stringify({ uiDump, workDiffs: diffs, sibling, seqA: summary.seqA, seqK: summary.seqK }, null, 2) + '\n');
console.log(JSON.stringify(summary, null, 2));
