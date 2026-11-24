// One row per orphan return site, classed on the T6-patched image.
import { createReadStream } from 'node:fs';
import fs from 'node:fs';
import readline from 'node:readline';
import { resolve } from 'node:path';

const IMAGE_BASE = 0x60021020;
const GETTER = 0x60063380;
const hex = (n) => '0x' + (n >>> 0).toString(16);
const rom = Buffer.from(fs.readFileSync('inputs/00_0100_50000020.decoded.bin'));
for (const row of fs.readFileSync('ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv', 'utf8').trim().split(/\r?\n/).slice(1)) {
  const [o, , old, next] = row.split(',');
  const off = parseInt(o, 16);
  if (rom[off] !== parseInt(old, 16)) throw new Error('overlay mismatch at ' + o);
  rom[off] = parseInt(next, 16);
}
const LIB = new Map([
  [0x50002909, 'memcpy'], [0x50002a15, 'memset'], [0x60023fe6, 'malloc'],
  [0x60024018, 'free'], [0x50002900, 'core-id'],
]);
function classify(ra) {
  const o7 = (ra - 7) - IMAGE_BASE;
  if (o7 >= 0 && o7 + 7 <= rom.length && rom[o7] === 0xdd) {
    const target = (ra - 7 + rom.readInt32LE(o7 + 1)) >>> 0;
    return { form: 'CALL d32', target, name: target === GETTER ? 'getter' : (LIB.get(target) || 'other') };
  }
  const o5 = (ra - 5) - IMAGE_BASE;
  if (o5 >= 0 && o5 + 5 <= rom.length && rom[o5] === 0xcd) {
    const target = (ra - 5 + rom.readInt16LE(o5 + 1)) >>> 0;
    return { form: 'CALL d16', target, name: target === GETTER ? 'getter' : (LIB.get(target) || 'other') };
  }
  return { form: 'none', target: null, name: 'other' };
}
const sites = new Map();
const rl = readline.createInterface({ input: createReadStream(resolve('ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/refresh-disp-seed-a.jsonl')), crlfDelay: Infinity });
for await (const line of rl) {
  if (!line) continue;
  const row = JSON.parse(line);
  if (row.kind !== 'orphan') continue;
  const dec = classify(row.back >>> 0);
  const id = hex(row.back >>> 0);
  const g = sites.get(id) || { form: dec.form, name: dec.name, target: dec.target == null ? '' : hex(dec.target), n: 0, nulls: 0, tMin: row.t, tMax: row.t };
  g.n += 1;
  if (row.ret == null) g.nulls += 1;
  if (row.t < g.tMin) g.tMin = row.t;
  if (row.t > g.tMax) g.tMax = row.t;
  sites.set(id, g);
}
const rows = [...sites.entries()].sort((a, b) => b[1].n - a[1].n || a[0].localeCompare(b[0]));
const lines = ['back,class,form,target,n,nulls,tMin,tMax'];
const roll = {};
for (const [back, g] of rows) {
  lines.push([back, g.name, g.form, g.target, g.n, g.nulls, g.tMin, g.tMax].join(','));
  const r = roll[g.name] || { sites: 0, n: 0, nulls: 0 };
  r.sites += 1; r.n += g.n; r.nulls += g.nulls;
  roll[g.name] = r;
}
fs.writeFileSync('work/out/orphan-by-site.csv', lines.join('\n') + '\n');
console.log(JSON.stringify({ sites: rows.length, records: rows.reduce((n, [, g]) => n + g.n, 0), roll }, null, 2));
