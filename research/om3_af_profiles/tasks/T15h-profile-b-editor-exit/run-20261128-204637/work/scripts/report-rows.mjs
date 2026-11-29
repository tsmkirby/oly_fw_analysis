import { readFileSync, writeFileSync } from 'node:fs';

const UNNAMED = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15];
const hooked = readFileSync('work/out/hooked/steps.jsonl', 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const stock = readFileSync('work/out/stock/steps.jsonl', 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const want = new Set([
  'pbs-custom-flag-clear', 'pbs-zcand-custom-af-up', 'pbs-exit-enter',
  'pbs-exit-open-down', 'pbs-exit-open-up', 'pbs-exit-back-down', 'pbs-exit-back-up',
  'pbs-exit-ok-down', 'pbs-exit-ok-up', 'pbs-presave',
]);
const rows = [];
for (const r of hooked) {
  if (!want.has(r.op) && !String(r.op).startsWith('trial-')) continue;
  const v = r.view;
  rows.push({
    op: r.op,
    screen: v.screen,
    flag: v.flag,
    owner: v.owner,
    target: v.target,
    halfTarget: v.halfTarget,
    land: v.land,
    landLeft: v.landLeft,
    fullEqualsFixture: v.fullEqualsFixture,
    unnamed: v.unnamed,
    named: v.named,
    decoded: v.decoded,
    recordEqualsEncodeB: v.recordEqualsEncodeB,
    stores: v.persist && v.persist.stores,
    loads: v.persist && v.persist.loads,
    events: r.persist,
    js: (r.jsWrites || []).map((w) => ({ addr: w.addr, bytes: w.bytes, stack: (w.stack || []).filter((s) => s.includes('afon_hooks')).slice(0, 2) })),
  });
}
const stockWant = stock.filter((r) => /custom-s1|stock-exit/.test(r.op));
const stockRows = stockWant.map((r) => {
  const v = r.view;
  const z = v.zoneCells || {};
  return {
    op: r.op, screen: v.screen, flag: v.flag, target: v.target, halfTarget: v.halfTarget,
    k99a1: z.k99a1, k84d1: z.k84d1, k1dd1: z.k1dd1, k88b2: z.k88b2, k5962: z.k5962,
  };
});
writeFileSync('work/out/hooked/report-rows.json', JSON.stringify({ hooked: rows, stock: stockRows }, null, 2) + '\n');
process.stdout.write('hooked ' + rows.length + ' stock ' + stockRows.length + '\n');
