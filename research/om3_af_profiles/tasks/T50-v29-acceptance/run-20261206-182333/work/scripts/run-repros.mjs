// Run the 15 real reproductions in order. Stop at the first non-zero exit.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const freeze = process.argv[2];
const identity = process.argv[3] || 't50-identity';
if (!freeze || !/^[0-9a-f]{64}$/.test(freeze)) {
  process.stderr.write('usage: run-repros.mjs <freeze-sha> [identity-tag]\n');
  process.exit(2);
}
const plans = [
  'proof', 'display-a', 'display-b', 'display-k2', 'display-k1', 'persist',
  'v29-holds', 'v29-edges', 'v29-steps', 'v29-pose', 'v29-link', 'v29-persist', 'v29-row', 'v29-caf', 'v29-reg',
];
fs.mkdirSync('work/out', { recursive: true });
const logPath = 'work/out/repros.jsonl';
for (const plan of plans) {
  const tag = 't50-' + plan;
  const args = ['work/harness/launch_v29.mjs', plan, tag, '--freeze-sha', freeze, '--identity', identity];
  const started = new Date().toISOString();
  process.stderr.write('START ' + tag + ' ' + started + '\n');
  const r = spawnSync(process.execPath, args, { cwd: process.cwd(), encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const rec = {
    plan, tag, exit: r.status, signal: r.signal, started, ended: new Date().toISOString(),
    error: r.error ? String(r.error) : null,
    stdoutTail: (r.stdout || '').slice(-500),
    stderrTail: (r.stderr || '').slice(-2000),
  };
  fs.appendFileSync(logPath, JSON.stringify(rec) + '\n');
  process.stderr.write('END ' + tag + ' exit ' + r.status + '\n');
  if (r.status !== 0) process.exit(r.status === null ? 1 : r.status);
}
process.stderr.write('REPROS_DONE 15\n');
