// One emulator process, four raw files: command, stdout, stderr, exit status.
// The command names node26. This file does not start the emulator itself until it spawns that child.
import { spawn } from 'node:child_process';
import { appendFileSync, copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';

const id = process.argv[2];
const args = process.argv.slice(3);
if (!id || args.length < 1 || args[0] !== 'node26') {
  process.stderr.write('usage: log-run.mjs ID node26 SCRIPT\n');
  process.exit(2);
}
const dir = 'work/out/cmd';
const kept = join('work/scripts/kept', id);
mkdirSync(dir, { recursive: true });
mkdirSync(kept, { recursive: true });
const startsPath = join(dir, 'starts.log');
const prior = existsSync(startsPath) ? readFileSync(startsPath, 'utf8').split(/\r?\n/).filter(Boolean).length : 0;
const cmd = args.join(' ');
writeFileSync(join(dir, id + '-command.txt'), cmd + '\n');
if (prior >= 5) {
  writeFileSync(join(dir, id + '-stdout.txt'), '');
  writeFileSync(join(dir, id + '-stderr.txt'), 'start cap 5 already reached\n');
  writeFileSync(join(dir, id + '-exit.txt'), 'LASTEXITCODE=2\n');
  process.exit(2);
}
for (const file of ['work/scripts/host.mjs', 'work/scripts/t21-reenable.mjs', 'work/scripts/t21-tail.mjs', 'work/scripts/t21-rest.mjs', args[1]]) {
  if (file && existsSync(file)) copyFileSync(file, join(kept, basename(file)));
}
appendFileSync(startsPath, id + ' ' + cmd + '\n');
const child = spawn('node26', args.slice(1), { shell: true, windowsHide: true });
const out = [];
const err = [];
child.stdout.on('data', (d) => out.push(d));
child.stderr.on('data', (d) => err.push(d));
function finish(code, signal, extra) {
  writeFileSync(join(dir, id + '-stdout.txt'), Buffer.concat(out));
  const errBuf = Buffer.concat(extra ? [...err, Buffer.from(extra)] : err);
  writeFileSync(join(dir, id + '-stderr.txt'), errBuf);
  const status = code === null || code === undefined ? 'SIGNAL=' + signal : 'LASTEXITCODE=' + code;
  writeFileSync(join(dir, id + '-exit.txt'), status + '\n');
  process.exit(code ?? 1);
}
child.on('error', (e) => finish(127, null, String(e.stack || e.message) + '\n'));
child.on('close', (code, signal) => finish(code, signal, null));
