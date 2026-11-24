// Re-run the diagnosis scripts and store each command, exit code, stdout and stderr.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';

fs.mkdirSync('work/out/cmd', { recursive: true });
const scripts = [
  'analyze-refresh.mjs',
  'summarize-calls.mjs',
  'decode-targets.mjs',
  'decode-patched.mjs',
  'breakdown.mjs',
  'report-tables.mjs',
  'orphan-sites.mjs',
];
const ver = spawnSync('node26 --version', { encoding: 'utf8', shell: true });
fs.writeFileSync('work/out/cmd/node26-version.txt', [
  'command: node26 --version',
  'exit: ' + ver.status,
  'stdout:',
  ver.stdout || '',
  'stderr:',
  ver.stderr || '',
].join('\n'));
const summary = [];
for (const script of scripts) {
  const command = 'node26 work/scripts/' + script;
  const run = spawnSync(command, { encoding: 'utf8', cwd: process.cwd(), shell: true, maxBuffer: 64 * 1024 * 1024 });
  const name = script.replace(/\.mjs$/, '');
  const body = [
    'command: ' + command,
    'exit: ' + run.status,
    run.error ? ('spawn-error: ' + run.error.message) : '',
    '',
    '--- stdout ---',
    run.stdout || '',
    '--- stderr ---',
    run.stderr || '',
  ].join('\n');
  fs.writeFileSync('work/out/cmd/' + name + '.txt', body);
  summary.push({ command, exit: run.status, stdoutBytes: (run.stdout || '').length, stderrBytes: (run.stderr || '').length });
  if (run.status !== 0) {
    console.error(command, 'exit', run.status);
    process.exit(run.status || 1);
  }
}
fs.writeFileSync('work/out/cmd/index.json', JSON.stringify({ node: (ver.stdout || '').trim(), runs: summary }, null, 2));
console.log(JSON.stringify({ node: (ver.stdout || '').trim(), runs: summary }, null, 2));
