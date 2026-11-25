// Retained-record analysis. No emulator session.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const IMAGE_BASE = 0x60021020;
const LIVE = 0x62920700;
const WORK_KEY = 0x8b54;
const START = 0x600e4bec;
const UI_MAPS = [
  { name: 'below-2256', base: 0x6062555c, first: 0, count: 2256 },
  { name: '3000-3046', base: 0x606249bc, first: 3000, count: 47 },
  { name: '10000-10070', base: 0x6061dd72, first: 10000, count: 71 },
  { name: '15000-15455', base: 0x6061906e, first: 15000, count: 456 },
];
const IDS = [163, 240, 1338, 1339, 1646, 1648];
const HALF_NAME = {
  0x99a1: 'k99a1', 0x9a41: 'k9a41', 0x5962: 'k5962', 0x1dd1: 'k1dd1', 0x84d1: 'k84d1',
  0x88b2: 'k88b2', 0x90d1: 'k90d1', 0x5a11: 'k5a11', 0x1de1: 'k1de1', 0x1df1: 'k1df1',
};
const V14 = 'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/out/t15r1-identity';
const V15 = 'ref/tasks/T15-afon-persistence-stage/run-20261125-172132/work/out/t15r2-identity';
const IDENTITY = 'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/identity.json';

const image = readFileSync(resolve('inputs/00_0100_50000020.decoded.bin'));
const u16 = (a) => image.readUInt16LE(a - IMAGE_BASE);
const u32 = (a) => image.readUInt32LE(a - IMAGE_BASE);
const names = JSON.parse(readFileSync(resolve('ref/analysis/review/setting-name-candidates.json'), 'utf8'));
const nameOf = new Map(names.names.map((n) => [n.id, n.name]));

function walk(alignLive) {
  const records = [];
  let rom = START;
  let live = 8;
  for (let i = 0; i < 4096; i++) {
    const key = u16(rom);
    if (!key) return records;
    const count = u16(rom + 2);
    const width = (key & 3) || 4;
    if (alignLive) live = (live + width - 1) & ~(width - 1);
    records.push({ key, count, width, live, addr: (LIVE + live) >>> 0, rom });
    rom = (rom + 4 + count * width + 3) & ~3;
    live += count * width;
  }
  throw new Error('unbounded');
}
const bank = walk(true);
const work = bank.find((r) => r.key === WORK_KEY);
if (!work) throw new Error('0x8b54 missing');

function registration(id) {
  const rows = [];
  for (const map of UI_MAPS) {
    if (id < map.first || id >= map.first + map.count) continue;
    const at = map.base + (id - map.first) * 4;
    rows.push({
      id, map: map.name, at: '0x' + at.toString(16),
      key: '0x' + u16(at).toString(16), index: u16(at + 2),
      name: nameOf.get(id) || null,
      bytes: image.subarray(at - IMAGE_BASE, at - IMAGE_BASE + 4).toString('hex'),
    });
  }
  return rows;
}

const registered = Object.fromEntries(IDS.map((id) => [id, registration(id)]));

function loadM(file) {
  const j = JSON.parse(readFileSync(resolve(file), 'utf8'));
  return Buffer.from(j.M, 'base64');
}
const mA = loadM(V14 + '/nvram-p-a-save.json');
const mK = loadM(V14 + '/nvram-p-k2-save.json');
function dword(buf, off) {
  return buf.readUInt32LE(off);
}
const cells = IDS.map((id) => {
  const off = work.live + id * work.width;
  return {
    id, name: nameOf.get(id) || null,
    workAddr: '0x' + (work.addr + id * work.width).toString(16),
    mOffset: off,
    a: dword(mA, off), k: dword(mK, off), equal: dword(mA, off) === dword(mK, off),
  };
});
const workDiffs = [];
for (let i = 0; i < work.count; i++) {
  const off = work.live + i * work.width;
  const a = dword(mA, off);
  const k = dword(mK, off);
  if (a !== k) workDiffs.push({ index: i, name: nameOf.get(i) || null, off, a, k });
}

function zcandTargets(file) {
  const out = [];
  for (const line of readFileSync(resolve(file), 'utf8').split('\n')) {
    if (!line) continue;
    const row = JSON.parse(line);
    if (row.session !== 'zcand') continue;
    out.push({
      id: row.id, pass: row.pass,
      before: row.before && row.before.target, after: row.after && row.after.target,
      beforeFlag: row.before && row.before.flag, afterFlag: row.after && row.after.flag,
      problems: row.problems || [],
    });
  }
  return out;
}
const t14 = zcandTargets(V14 + '/log.jsonl');
const t15 = zcandTargets(V15 + '/log.jsonl');
const by15 = new Map(t15.map((r) => [r.id, r]));
let firstDiff = null;
const compared = [];
for (const a of t14) {
  const b = by15.get(a.id);
  if (!b) {
    compared.push({ id: a.id, status: 'absent-in-v15' });
    if (!firstDiff) firstDiff = { id: a.id, why: 'absent-in-v15' };
    continue;
  }
  const same = JSON.stringify(a.after) === JSON.stringify(b.after) && a.beforeFlag === b.beforeFlag && a.afterFlag === b.afterFlag;
  compared.push({ id: a.id, same, v14pass: a.pass, v15pass: b.pass, v14after: a.after, v15after: b.after });
  if (!same && !firstDiff) firstDiff = { id: a.id, v14: a, v15: b };
}

const identity = JSON.parse(readFileSync(resolve(IDENTITY), 'utf8'));
const zk1e = new Map();
for (const [key, row] of Object.entries(identity.rows)) {
  const parts = key.split(':');
  if (parts[1] !== 'zk1e') continue;
  const id = parts.slice(2).join(':');
  const slots = row.after && row.after.slots;
  if (!slots) continue;
  const half = {};
  for (const s of slots) {
    const name = HALF_NAME[s.key];
    if (!name) continue;
    (half[name] ||= [])[s.index] = s.value;
  }
  zk1e.set(id, { target: row.after.target, half });
}
const v14zk = new Map();
for (const line of readFileSync(resolve(V14 + '/log.jsonl'), 'utf8').split('\n')) {
  if (!line) continue;
  const row = JSON.parse(line);
  if (row.session === 'zk1e') v14zk.set(row.id, row.after && row.after.target);
}
const needed = [];
for (const id of zk1e.keys()) {
  if (!id.endsWith('-s1-down') && id !== 'custom-s1-down') continue;
}
const wantIds = ['zk1e-z0-s1-down', 'zk1e-z1-s1-down', 'zk1e-z2-s1-down', 'zk1e-z3-s1-down', 'zk1e-z4-s1-down', 'zk1e-z5-s1-down', 'custom-s1-down'];
const valueFrom = {};
const targetCheck = [];
for (const id of wantIds) {
  const row = zk1e.get(id);
  const logged = v14zk.get(id);
  if (!row) throw new Error('identity missing ' + id);
  const match = JSON.stringify(row.target) === JSON.stringify(logged);
  targetCheck.push({ id, match, identity: row.target, t15log: logged });
  valueFrom[id] = row.half;
}
if (targetCheck.some((r) => !r.match)) {
  writeFileSync(resolve('work/out/value-from-mismatch.json'), JSON.stringify(targetCheck, null, 2) + '\n');
  throw new Error('T13d zk1e targets do not match the T15 v14 log');
}

mkdirSync(resolve('work/out'), { recursive: true });
writeFileSync(resolve('work/out/value-from.json'), JSON.stringify(valueFrom) + '\n');
const out = {
  work: { key: '0x8b54', addr: '0x' + work.addr.toString(16), count: work.count, width: work.width, live: work.live, rom: '0x' + work.rom.toString(16) },
  registered, cells, workDiffs, firstDiff,
  sameOps: compared.filter((r) => r.same).length,
  diffOps: compared.filter((r) => r.same === false).map((r) => r.id),
  absent: compared.filter((r) => r.status === 'absent-in-v15').map((r) => r.id),
  targetCheck,
  v14ops: t14.length, v15ops: t15.length,
};
writeFileSync(resolve('work/out/static.json'), JSON.stringify(out, null, 2) + '\n');
process.stdout.write(JSON.stringify({
  workDiffs, cells, firstDiff: firstDiff && firstDiff.id, sameOps: out.sameOps, v14ops: t14.length, v15ops: t15.length,
  names: Object.fromEntries(IDS.map((id) => [id, registered[id]])),
}, null, 2) + '\n');
