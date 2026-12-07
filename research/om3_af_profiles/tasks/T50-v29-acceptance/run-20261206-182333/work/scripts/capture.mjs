// Run a node26 script and write its combined output to a file. Exit with the child's status.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [script, out, ...args] = process.argv.slice(2);
if (!script || !out) {
  process.stderr.write('usage: capture.mjs <script> <out-file> [args...]\n');
  process.exit(2);
}
const r = spawnSync(process.execPath, [script, ...args], { encoding: 'utf8', cwd: process.cwd(), maxBuffer: 64 * 1024 * 1024 });
fs.mkdirSync(path.dirname(out), { recursive: true });
const body = (r.stdout || '') + (r.stderr ? r.stderr : '');
fs.writeFileSync(out, body);
if (r.stdout) process.stdout.write(r.stdout);
if (r.stderr) process.stderr.write(r.stderr);
if (r.error) {
  process.stderr.write(String(r.error) + '\n');
  process.exit(1);
}
process.exit(r.status === null ? 1 : r.status);
