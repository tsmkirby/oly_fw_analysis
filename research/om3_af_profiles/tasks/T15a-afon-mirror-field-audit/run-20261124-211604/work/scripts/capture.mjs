// Spawn one node26 script and attach its stdout and stderr to work/out/cmd files.
// The shell redirect transcodes those streams; these files are the child process bytes.
import { spawnSync } from 'node:child_process';
import { closeSync, openSync, readFileSync, writeFileSync } from 'node:fs';

const id = process.argv[2];
const script = process.argv[3];
const extra = process.argv.slice(4);
if (!id || !script) {
  process.stderr.write('usage: capture.mjs <id> <script> [args]\n');
  process.exit(2);
}
const args = [script, ...extra];
const command = 'node26 ' + args.join(' ');
const outPath = 'work/out/cmd/' + id + '.out';
const errPath = 'work/out/cmd/' + id + '.err';
const outFd = openSync(outPath, 'w');
const errFd = openSync(errPath, 'w');
const r = spawnSync('node26', args, {
  cwd: process.cwd(),
  shell: true,
  stdio: ['ignore', outFd, errFd],
  windowsHide: true,
});
closeSync(outFd);
closeSync(errFd);
const exit = r.status === null ? 1 : r.status;
writeFileSync('work/out/cmd/' + id + '.exit', String(exit) + '\n');
writeFileSync('work/out/cmd/' + id + '.cmd.txt', command + '\n');
const head = readFileSync(outPath).subarray(0, 8);
const msg = [
  'spawn node26 ' + args.join(' '),
  'child_exit ' + exit,
  'error ' + (r.error ? r.error.message : ''),
  'stdout_first_bytes ' + [...head].join(','),
].join('\n') + '\n';
writeFileSync('work/out/cmd/' + id + '.wrapper.txt', msg);
process.stdout.write(msg);
if (r.error) process.exit(1);
process.exit(exit === 0 ? 0 : exit);
