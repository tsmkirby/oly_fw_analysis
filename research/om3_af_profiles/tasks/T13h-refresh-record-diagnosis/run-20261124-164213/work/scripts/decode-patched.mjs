// Re-decode return sites on the T6 overlay image the disp-seed-a session ran.
import fs from 'node:fs';

const IMAGE_BASE = 0x60021020;
const GETTER = 0x60063380;
const hex = (n) => '0x' + (n >>> 0).toString(16);
const rom = Buffer.from(fs.readFileSync('inputs/00_0100_50000020.decoded.bin'));
const csv = fs.readFileSync('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv', 'utf8').trim().split(/\r?\n/).slice(1);
let patched = 0;
for (const row of csv) {
  const [o, , old, next] = row.split(',');
  const off = parseInt(o, 16);
  const oldB = parseInt(old, 16);
  const neu = parseInt(next, 16);
  if (rom[off] !== oldB) throw new Error('stock mismatch at ' + hex(off));
  rom[off] = neu;
  patched += 1;
}
console.log('patched bytes', patched);

function u8(addr) {
  const o = (addr >>> 0) - IMAGE_BASE;
  if (o < 0 || o >= rom.length) return null;
  return rom[o];
}
function bytes(addr, n) {
  const o = (addr >>> 0) - IMAGE_BASE;
  if (o < 0 || o >= rom.length) return null;
  return Buffer.from(rom.subarray(o, Math.min(rom.length, o + n)));
}

function formsAt(ra) {
  const out = [];
  const b7 = bytes(ra - 7, 7);
  if (b7 && b7[0] === 0xdd) {
    const target = (ra - 7 + b7.readInt32LE(1)) >>> 0;
    out.push({ form: 'CALL d32', target, callAt: (ra - 7) >>> 0, bytes: b7.toString('hex') });
  }
  const b5 = bytes(ra - 5, 5);
  if (b5 && b5[0] === 0xcd) {
    const target = (ra - 5 + b5.readInt16LE(1)) >>> 0;
    out.push({ form: 'CALL d16', target, callAt: (ra - 5) >>> 0, bytes: b5.toString('hex') });
  }
  const b6 = bytes(ra - 6, 6);
  if (b6 && b6[0] === 0xfc && b6[1] === 0xff) {
    const target = (ra - 6 + b6.readInt32LE(2)) >>> 0;
    out.push({ form: 'calls d32', target, callAt: (ra - 6) >>> 0, bytes: b6.toString('hex') });
  }
  const b2 = bytes(ra - 2, 2);
  if (b2 && b2[0] === 0xf0 && b2[1] >= 0xf0 && b2[1] <= 0xf3) {
    out.push({ form: 'calls (An)', target: null, callAt: (ra - 2) >>> 0, bytes: b2.toString('hex') });
  }
  return out;
}

function follow(target, n = 0, seen = new Set()) {
  if (target === GETTER) return { reached: true, hops: n };
  if (n > 8 || seen.has(target)) return { reached: false, hops: n, stop: 'limit' };
  seen.add(target);
  const b = bytes(target, 8);
  if (!b) return { reached: false, hops: n, stop: 'unmapped', at: target };
  if (b[0] === 0xcc) return follow((target + b.readInt16LE(1)) >>> 0, n + 1, seen);
  if (b[0] === 0xdc) return follow((target + b.readInt32LE(1)) >>> 0, n + 1, seen);
  if (b[0] === 0xca) return follow((target + ((b[1] << 24) >> 24)) >>> 0, n + 1, seen);
  if (b[0] === 0xdd) {
    const t = (target + b.readInt32LE(1)) >>> 0;
    if (t === GETTER) return { reached: true, hops: n + 1, via: 'inner-call' };
    return { reached: false, hops: n, stop: 'call', at: target, inner: t, bytes: b.toString('hex') };
  }
  if (b[0] === 0xcd) {
    const t = (target + b.readInt16LE(1)) >>> 0;
    if (t === GETTER) return { reached: true, hops: n + 1, via: 'inner-call' };
    return { reached: false, hops: n, stop: 'call', at: target, inner: t, bytes: b.toString('hex') };
  }
  return { reached: false, hops: n, stop: 'insn', at: target, bytes: b.toString('hex') };
}

function classify(ra) {
  const forms = formsAt(ra);
  const direct = forms.find((f) => f.target === GETTER);
  if (direct) return { ...direct, reaches: true, via: 'direct' };
  const call = forms.find((f) => f.target != null);
  if (call) {
    const via = follow(call.target);
    return { ...call, reaches: via.reached, via: via.reached ? 'thunk' : 'other', follow: via };
  }
  const ind = forms.find((f) => f.form === 'calls (An)');
  if (ind) return { ...ind, reaches: false, via: 'indirect' };
  const pre = bytes(ra - 8, 8);
  return { form: 'none', target: null, reaches: false, via: 'none', bytes: pre ? pre.toString('hex') : null };
}

const lines = fs.readFileSync('work/out/sites.csv', 'utf8').trim().split(/\n/).slice(1);
const groups = {};
const misses = [];
let orphanReachRecords = 0;
let orphanRecords = 0;
let nullReach = 0;
let nullOther = 0;
for (const line of lines) {
  const p = line.split(',');
  const back = Number(p[0]);
  const n = +p[1];
  const nulls = +p[2];
  const orphanN = +p[15];
  const dec = classify(back);
  const key = (dec.reaches ? 'reaches' : 'no') + ' ' + dec.via + ' ' + dec.form;
  if (!groups[key]) groups[key] = { sites: 0, n: 0, nulls: 0, orphanN: 0 };
  groups[key].sites += 1;
  groups[key].n += n;
  groups[key].nulls += nulls;
  groups[key].orphanN += orphanN;
  orphanRecords += orphanN;
  if (dec.reaches) orphanReachRecords += orphanN;
  if (nulls) {
    if (dec.reaches) nullReach += nulls;
    else nullOther += nulls;
  }
  if (!dec.reaches) misses.push({ back: hex(back), n, nulls, orphanN, dec });
}
console.log(JSON.stringify(groups, null, 2));
console.log('nulls on reaching sites', nullReach, 'nulls on others', nullOther);
console.log('misses', misses.length);
misses.sort((a, b) => b.n - a.n);
for (const m of misses.slice(0, 12)) {
  const f = m.dec.follow;
  console.log(m.back, 'n', m.n, 'nulls', m.nulls, m.dec.form, m.dec.via, 'target', m.dec.target == null ? '' : hex(m.dec.target), 'bytes', m.dec.bytes || '', f ? ('stop ' + f.stop + ' at ' + (f.at ? hex(f.at) : '') + ' ' + (f.bytes || '') + ' inner ' + (f.inner ? hex(f.inner) : '')) : '');
}

console.log('--- known builder site ---');
console.log(JSON.stringify(classify(0x60a8f71c), (k, v) => typeof v === 'number' ? hex(v) : v, 2));
