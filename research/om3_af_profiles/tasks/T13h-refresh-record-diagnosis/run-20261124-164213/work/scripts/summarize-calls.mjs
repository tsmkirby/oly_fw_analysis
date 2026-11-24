import fs from 'node:fs';

const rom = fs.readFileSync('inputs/00_0100_50000020.decoded.bin');
const IMAGE_BASE = 0x60021020;
const hex = (n) => '0x' + (n >>> 0).toString(16);

function dump(addr, n, label) {
  const tries = [
    ['flash0x50000000', addr - 0x50000000],
    ['imagebase', addr - IMAGE_BASE],
  ];
  for (const [src, o] of tries) {
    if (o >= 0 && o < rom.length) {
      console.log(label, hex(addr), src, 'off', hex(o), Buffer.from(rom.subarray(o, o + n)).toString('hex'));
    }
  }
}

for (const a of [0x50002900, 0x50002909, 0x50002a15, 0x50000000, 0x50000082, 0x60023929, 0x60419315]) {
  dump(a, 32, 'bytes');
}

const analysis = JSON.parse(fs.readFileSync('work/out/analysis.json', 'utf8'));
const targets = {};
for (const s of analysis.recordedBacksNotReaching) {
  const t = s.call.target || 'indirect-or-none';
  if (!targets[t]) targets[t] = { sites: 0, n: 0, form: s.call.form };
  targets[t].sites += 1;
  targets[t].n += s.n;
}
const top = Object.entries(targets).sort((x, y) => y[1].n - x[1].n);
console.log('TARGET COUNT', top.length);
for (const [t, row] of top.slice(0, 20)) console.log(t, row.form, 'sites', row.sites, 'calls', row.n);

const lines = fs.readFileSync('work/out/sites.csv', 'utf8').trim().split(/\n/).slice(1);
console.log('--- none form rows ---');
for (const line of lines) if (line.includes(',none,')) console.log(line);

console.log('--- seed windows ---');
for (const w of analysis.windows.filter((w) => w.phase === 'seed')) {
  console.log(w.id, 't', w.tEntry, 'n', w.n, 'nulls', w.nulls, 'subst', w.subst, 'retPresentSubst', w.substRetPresent);
}
console.log('window nulls', analysis.windows.reduce((n, w) => n + w.nulls, 0), 'of', analysis.windows.reduce((n, w) => n + w.n, 0));

console.log('--- r0 null groups ---');
const r0 = analysis.windows.find((w) => w.id === 'r0');
console.log('r0', r0.n, 'nulls', r0.nulls, 'subst', r0.subst);
for (const g of r0.nullGroups) console.log(' ', g.n, g.id);
console.log('r0 subst', r0.substGroups);

console.log('--- nulls per window ---');
for (const w of analysis.windows) console.log(w.id, w.phase, 'n', w.n, 'nulls', w.nulls, 'subst', w.subst, 't', w.tEntry);

const nullBacks = new Map();
for (const s of analysis.nullSites) {
  const t = s.call.target || s.call.form;
  if (!nullBacks.has(t)) nullBacks.set(t, { sites: 0, nulls: 0, filled: 0 });
  const row = nullBacks.get(t);
  row.sites += 1;
  row.nulls += s.nulls;
  row.filled += s.filled;
}
console.log('--- nulls by target ---');
for (const [t, row] of [...nullBacks.entries()].sort((a, b) => b[1].nulls - a[1].nulls).slice(0, 15)) {
  console.log(t, row);
}
