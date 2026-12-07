// Recompute the input pins this run depends on. Writes work/out/pins-check.txt.
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

function shaFile(p) {
  const b = fs.readFileSync(p);
  return { bytes: b.length, sha256: createHash('sha256').update(b).digest('hex') };
}
const lines = [];
const files = [
  ['brief.md', null],
  ['TASK.md', null],
  ['templates/result.md', null],
  ['inputs/00_0100_50000020.decoded.bin', '5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59'],
  ['inputs/02_0106_458c0020.decoded.bin', '3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059'],
];
for (const [p, want] of files) {
  const h = shaFile(p);
  lines.push((want === null || h.sha256 === want ? 'OK  ' : 'FAIL ') + p + ' ' + h.sha256 + ' bytes ' + h.bytes);
}
const node = JSON.parse(fs.readFileSync('work/out/node.json', 'utf8'));
lines.push('NODE ' + node.version + ' ' + node.sha256 + ' bytes ' + node.bytes);
lines.push('HEAD ' + node.omEmuRevision + ' refJunction ' + node.refIsJunction + ' omEmuLink ' + node.omEmuIsLink + ' inputsLink ' + node.inputsIsLink);

const rev = spawnSync('git', ['-c', 'core.safecrlf=false', 'rev-parse', 'HEAD'], { cwd: 'om-emu', encoding: 'utf8' });
const diff = spawnSync('git', ['-c', 'core.safecrlf=false', 'diff'], { cwd: 'om-emu', encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
if (rev.status !== 0 || diff.status !== 0) {
  lines.push('GIT FAIL rev ' + rev.status + ' ' + (rev.stderr || rev.error) + ' diff ' + diff.status + ' ' + (diff.stderr || diff.error));
} else {
  const text = (diff.stdout || '').replaceAll('\r', '');
  const dh = createHash('sha256').update(Buffer.from(text.endsWith('\n') ? text : text + '\n')).digest('hex');
  const wantRev = '4e4ec4ef084542a7e30eecce56970c7e09c123c9';
  const wantDiff = '61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702';
  lines.push((rev.stdout.trim() === wantRev ? 'OK  ' : 'FAIL ') + 'om-emu HEAD ' + rev.stdout.trim());
  lines.push((dh === wantDiff ? 'OK  ' : 'FAIL ') + 'om-emu local diff ' + dh + ' bytes ' + Buffer.byteLength(text.endsWith('\n') ? text : text + '\n'));
}

const plan = await import(new URL('../harness/plan_v16.mjs', import.meta.url).href);
const nine = ['k1e', 'k2', 'candidate', 'zk1e', 'zcand', 'disp-seed-a', 'disp-seed-b', 'disp-k2', 'disp-k1'];
let ops = 0;
for (const id of nine) ops += plan.PLAN.sessions[id].ops.length;
lines.push('run4 session ops ' + ops);

const textOut = lines.join('\n') + '\n';
fs.writeFileSync('work/out/pins-check.txt', textOut);
process.stdout.write(textOut);
