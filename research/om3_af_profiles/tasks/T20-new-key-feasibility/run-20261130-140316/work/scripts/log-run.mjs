// Records one child process as four raw files: command, stdout, stderr, exit status.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const id = process.argv[2];
const args = process.argv.slice(3);
if (!id || args.length < 1) {
  process.stderr.write('usage: log-run.mjs ID PROGRAM ARG...\n');
  process.exit(2);
}
const dir = 'work/out/cmd';
mkdirSync(dir, { recursive: true });
const cmd = args.join(' ');
writeFileSync(join(dir, `${id}-command.txt`), `${cmd}\n`);
// node26 is tools\bin\node26.cmd. spawn without a shell cannot launch a .cmd (ENOENT, revision r1).
const program = args[0] === 'node26' && process.platform === 'win32' ? 'tools\\bin\\node26.cmd' : args[0];
const child = spawn(program, args.slice(1), { shell: process.platform === 'win32', windowsHide: true });
const out = [];
const err = [];
child.stdout.on('data', (d) => out.push(d));
child.stderr.on('data', (d) => err.push(d));
child.on('error', (e) => {
  writeFileSync(join(dir, `${id}-stdout.txt`), Buffer.concat(out));
  writeFileSync(join(dir, `${id}-stderr.txt`), Buffer.concat([...err, Buffer.from(String(e.stack || e.message))]));
  writeFileSync(join(dir, `${id}-exit.txt`), 'LASTEXITCODE=127\n');
  process.exit(127);
});
child.on('close', (code, signal) => {
  writeFileSync(join(dir, `${id}-stdout.txt`), Buffer.concat(out));
  writeFileSync(join(dir, `${id}-stderr.txt`), Buffer.concat(err));
  const status = code === null ? `SIGNAL=${signal}` : `LASTEXITCODE=${code}`;
  writeFileSync(join(dir, `${id}-exit.txt`), `${status}\n`);
  process.exit(code ?? 1);
});
