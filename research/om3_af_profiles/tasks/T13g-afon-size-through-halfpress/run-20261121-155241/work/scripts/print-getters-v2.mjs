import fs from 'node:fs';
const b = JSON.parse(fs.readFileSync('work/out/v2/getters.json', 'utf8'));
const lines = [];
for (const r of b.rows) {
  if (r.ev !== 'return') continue;
  if (r.op !== 'seed-a-e8' && r.op !== 'seed-a-e9' && r.op !== 'seed-a-e10') continue;
  lines.push([r.op, r.when, 'k' + r.key.toString(16), 'i' + r.index, r.back, 'ret' + r.ret, r.via, 'insns' + r.insns, 'entry' + r.entryInsns, r.entryOp, r.entryWhen].join(' '));
}
fs.writeFileSync('work/out/v2/getter-rows.txt', lines.join('\n') + '\n');
process.stdout.write('returns ' + lines.length + '\n');
