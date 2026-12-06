// The brief's two real-only refusals. Exits 0 only when both children exit 2.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

const cases = [
  ['work/harness/launch_v29.mjs', 'v29-row', 't47-refuse-row', '--fake'],
  ['work/harness/launch_v29.mjs', 'v29-caf', 't47-refuse-caf', '--capture'],
];
const out = [];
for (const args of cases) {
  const r = spawnSync(process.execPath, args, { encoding: 'utf8', cwd: process.cwd() });
  out.push({
    cmd: 'node26 ' + args.join(' '),
    exit: r.status,
    stderr: r.stderr || '',
    stdout: r.stdout || '',
  });
  process.stdout.write(args.slice(1).join(' ') + ' exit ' + r.status + '\n' + (r.stderr || '') + (r.stdout || ''));
}
fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/refusals.json', JSON.stringify(out, null, 2) + '\n');
process.exit(out.every((x) => x.exit === 2) ? 0 : 1);
