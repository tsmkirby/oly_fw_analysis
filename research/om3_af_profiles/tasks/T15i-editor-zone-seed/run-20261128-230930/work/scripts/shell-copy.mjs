// Copies each start's console lines out of the script stdout log and appends the echoed exit code.
import { readFileSync, writeFileSync } from 'node:fs';

const rows = readFileSync('work/out/nohook/samples.jsonl', 'utf8').trim().split(/\n/).map((l) => JSON.parse(l));
const ids = ['zk1e-z0-up-down', 'zk1e-z0-s1-down', 'zk1e-z1-dial', 'zk1e-z1-s1-down', 'zk1e-z2-dial', 'zk1e-z2-s1-down', 'zk1e-z3-dial', 'zk1e-z4-dial', 'zk1e-z5-dial', 'seek-3-dial', 'custom-s1-down', 'edit-open-down'];
let bad = 0;
for (const id of ids) {
  const v = rows.find((r) => r.op === id).view;
  const z = v.live.k99a1[0];
  const s = v.live.k90d1[0];
  const a = v.work[163].value;
  const b = v.work[240].value;
  const ok = a === z && b === s && a === v.getter[163] && b === v.getter[240];
  if (!ok) bad += 1;
  console.log(id, '163', a, 'zone', z, '240', b, 'k90', s, ok ? 'ok' : 'BAD');
}
console.log('bad', bad);
const exits = { '02': 0, '03': 0, '04': 0 };
for (const id of Object.keys(exits)) {
  const text = readFileSync('work/out/cmd/' + id + '-stdout.txt', 'utf8');
  const lines = text.split(/\r?\n/).filter((l) => l.length && !l.startsWith('{"hook":'));
  writeFileSync('work/out/cmd/' + id + '-shell.txt', lines.join('\n') + '\nLASTEXITCODE=' + exits[id] + '\n');
  console.log(id, 'shell lines', lines.length + 1, 'first', lines[0].slice(0, 40), 'last', lines.at(-1).slice(0, 60));
}
