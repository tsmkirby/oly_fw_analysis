// Run the brief's non-emulator commands and keep their output under work/out.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const WS = process.cwd();
const node = process.execPath;
fs.copyFileSync(path.join(WS, 'ref/tasks/T30-v29-harness/dev/fake_smoke.mjs'), path.join(WS, 'work/fake_smoke.mjs'));

function run(args, outFile, timeout) {
  const r = spawnSync(node, args, { encoding: 'utf8', cwd: WS, timeout });
  const body = ['command: ' + [node, ...args].join(' '), 'exit: ' + r.status, 'error: ' + (r.error ? String(r.error.message || r.error) : ''), '', r.stdout || '', r.stderr || ''].join('\n');
  fs.writeFileSync(path.join(WS, outFile), body);
  console.log(outFile + ' exit ' + r.status + ' stdout-bytes ' + (r.stdout || '').length);
  return r.status;
}

const t = run(['work/harness/test_v30.mjs'], 'work/out/test_v30.txt', 120000);
const s = run(['work/scripts/static-checks.mjs'], 'work/out/static-checks.txt', 120000);
const present = fs.existsSync(path.join(WS, 'work/harness/codec_v4.test.mjs'));
fs.writeFileSync(path.join(WS, 'work/out/codec-test-presence.txt'), 'work/harness/codec_v4.test.mjs present ' + present + '\n');
console.log('codec test present ' + present);
const f = run(['work/fake_smoke.mjs', 'work/out/fake-identity'], 'work/out/fake_smoke.txt', 180000);
if (t !== 0 || s !== 0 || f !== 0) process.exitCode = 1;
