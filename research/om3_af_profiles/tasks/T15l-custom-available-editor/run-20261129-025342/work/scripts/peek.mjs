import { readFileSync } from 'node:fs';

const o = JSON.parse(readFileSync('work/out/compare.json', 'utf8'));
const bad = [...o.cEdges, ...o.dEdges].filter((e) => !e.aliases).map((e) => e.op);
const rows = readFileSync('work/out/trial-d/diverts.jsonl', 'utf8').trim().split(/\n/).map((l) => JSON.parse(l));
const mism = rows.filter((r) => r.value !== r.divertedFrom);
const sess = readFileSync('work/out/trial-c/session.jsonl', 'utf8').trim().split(/\n/);
const stores = [];
sess.forEach((l, i) => { if (l.includes('afon-store')) stores.push(i + 1); });
const last = JSON.parse(sess[stores.at(-1) - 1]);
const pres = readFileSync('work/out/trial-c/samples.jsonl', 'utf8').trim().split(/\n/).map((l) => JSON.parse(l)).find((r) => r.op === 'pbs-presave');
const model = JSON.parse(sess[0]).helpers.find((h) => h.path.endsWith('model.mjs')).sha256;
const sh = readFileSync('work/out/cmd/01-shell.txt');
const ktr = readFileSync('work/out/control/traffic.jsonl', 'utf8').trim().split(/\n/).map((l) => JSON.parse(l));
const dp = ktr.filter((r) => r.op === 'edit-down-down' && r.kind === 'setter' && r.caller === 'firmware' && ((r.key === 0x5962 && r.index === 0) || (r.key === 0x88b2 && r.index === 0)));
const pos19 = ktr.filter((r) => r.kind === 'setter' && r.key === 0x5962 && r.index === 0 && r.value === 19);
console.log(JSON.stringify({
  aliasMismatch: bad,
  mism: mism.length,
  mismOk: mism.every((r) => r.index === 5 && r.window && r.value === 1 && r.divertedFrom === 0),
  stores: stores.length,
  lastStoreLine: stores.at(-1),
  storeAfterEqualsCells: JSON.stringify(last.after) === JSON.stringify(pres.view.cells),
  model,
  shellTail: sh.subarray(sh.length - 20).toString('utf8'),
  ctrlDown: dp.map((r) => ({ n: r.n, key: '0x' + r.key.toString(16), v: r.value, back: '0x' + (r.back >>> 0).toString(16) })),
  pos19: pos19.length,
}, null, 2));
