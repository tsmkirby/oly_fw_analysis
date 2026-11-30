import { readFileSync } from 'node:fs';
const rows = JSON.parse(readFileSync('work/out/effect-b/reads.json', 'utf8'));
const hit = rows.find((r) => r.back === '0x609b3f7e' && r.op === 'af-down');
console.log(JSON.stringify({ op: hit.op, key: hit.key, index: hit.index, ret: hit.ret, answer: hit.answer, callValue: hit.callValue, stack: hit.stack, live: hit.live, mirror: hit.mirror, mode: hit.mode }, null, 2));
const img = readFileSync('inputs/00_0100_50000020.decoded.bin');
const base = 0x60021020;
function dump(addr, n) {
  const o = addr - base;
  const b = [...img.subarray(o, o + n)].map((x) => x.toString(16).padStart(2, '0')).join(' ');
  console.log('0x' + addr.toString(16) + ' ' + b);
}
dump(0x609b3f60, 48);
const avail = JSON.parse(readFileSync('work/out/avail/reads.json', 'utf8'));
const want = avail.filter((r) => r.outside && !r.substituted && (r.op === 'off-af-down' || r.op === 'on-af-down') && r.key === '0x1dd1');
const g = new Map();
for (const r of want) {
  const k = [r.op, r.index, r.back, r.answer, r.ret, r.live, r.mirror].join(' ');
  g.set(k, (g.get(k) || 0) + 1);
}
for (const [k, n] of g) console.log(n + ' ' + k);
