import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const r = spawnSync(process.execPath, ['--import', './work/scripts/register-loads.mjs', 'work/harness/test_v30.mjs'], {
  encoding: 'utf8', cwd: process.cwd(), maxBuffer: 16 * 1024 * 1024,
});
fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/test_v30-traced.txt', (r.stdout || '') + (r.stderr || ''));
if (r.stdout) process.stdout.write(r.stdout);
if (r.stderr) process.stderr.write(r.stderr);
process.exit(r.status === null ? 1 : r.status);
