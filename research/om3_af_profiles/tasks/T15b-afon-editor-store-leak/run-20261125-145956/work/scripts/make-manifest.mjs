// Record command logs and write work/evidence-manifest.json. Does not run the emulator.
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve('.');
const termDir = 'C:/Dev/OM3-tasks/T15b-afon-editor-store-leak/agent-home/.cursor/projects/C-Dev-OM3-tasks-T15b-afon-editor-store-leak-ws/terminals';
const cmdDir = resolve('work/out/cmd');
mkdirSync(cmdDir, { recursive: true });

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex');
}
function fileInfo(path) {
  const buf = readFileSync(path);
  return { path: relative(root, path).replaceAll('\\', '/'), sha256: sha256(buf), bytes: buf.length };
}

const layout = spawnSync(process.execPath, ['work/scripts/layout_retained.mjs'], { cwd: root, encoding: 'utf8' });
writeFileSync(join(cmdDir, '00-command.txt'), 'node26 work/scripts/layout_retained.mjs\n');
writeFileSync(join(cmdDir, '00-stdout.txt'), layout.stdout || '');
writeFileSync(join(cmdDir, '00-stderr.txt'), layout.stderr || (layout.error ? String(layout.error) : ''));
writeFileSync(join(cmdDir, '00-exit.txt'), String(layout.status ?? 1) + '\n');
const layoutExit = layout.status ?? 1;

const runs = [
  ['01', '154940.txt', 'node26 work/scripts/observe.mjs p-a-save', 'import failed before a session'],
  ['02', '154941.txt', 'node26 work/scripts/observe.mjs p-a-save', 'p-a-save without op.value'],
  ['03', '154942.txt', 'node26 work/scripts/observe.mjs p-a-save', 'p-a-save without op.value, pose sampled'],
  ['04', '154943.txt', 'node26 work/scripts/observe.mjs p-a-save', 'p-a-save without op.value, layered notes'],
  ['05', '154944.txt', 'node26 work/scripts/observe.mjs p-a-save', 'faithful p-a-save'],
  ['06', '154945.txt', 'node26 work/scripts/observe.mjs p-k2-save', 'p-k2-save'],
];
const commands = [{
  command: 'node26 work/scripts/layout_retained.mjs',
  exit: layoutExit,
  note: 'static layout, not an observation process',
  stdout: 'work/out/cmd/00-stdout.txt',
  stderr: 'work/out/cmd/00-stderr.txt',
}];
for (const [n, file, command, note] of runs) {
  const text = readFileSync(join(termDir, file), 'utf8');
  const m = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n([\s\S]*?)\r?\n---\r?\nexit_code: (\d+)/);
  if (!m) throw new Error('no exit in ' + file);
  const body = m[1];
  const exit = Number(m[2]);
  const failed = n === '01';
  writeFileSync(join(cmdDir, n + '-command.txt'), command + '\n');
  writeFileSync(join(cmdDir, n + '-stdout.txt'), failed ? '' : body);
  writeFileSync(join(cmdDir, n + '-stderr.txt'), failed ? body : '');
  writeFileSync(join(cmdDir, n + '-exit.txt'), String(exit) + '\n');
  commands.push({ command, exit, note, stdout: 'work/out/cmd/' + n + '-stdout.txt', stderr: 'work/out/cmd/' + n + '-stderr.txt' });
}

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) walk(path, out);
    else out.push(path);
  }
}
const workFiles = [];
walk(resolve('work'), workFiles);
const outputs = workFiles
  .filter((p) => relative(root, p).replaceAll('\\', '/') !== 'work/evidence-manifest.json')
  .sort()
  .map(fileInfo);

const inputs = [
  'brief.md',
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/out/t15r1-identity/nvram-p-a-save.json',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/out/t15r1-identity/nvram-p-k2-save.json',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/out/t15r1-identity/session-p-a-save.jsonl',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/out/t15r1-identity/session-p-k2-save.jsonl',
].map((p) => fileInfo(resolve(p)));

const sources = [
  'ref/tasks/T15-afon-persistence-stage/decision-run1.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness/afon_hooks_v10.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness/plan_v4.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness/real_v11.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness/session_v4.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness/state_v1.mjs',
  'ref/analysis/button-af/AFON-MENU-RESEARCH.md',
  'ref/tasks/T9b-afon-display-coordinate-path/run-20261119-153249/work/out/disasm-setter-b1.txt',
  'ref/tasks/T3b-afon-target-editor/run-20261119-063452/work/out/stock-target-screen.md',
  'work/scripts/layout_retained.mjs',
  'work/scripts/observe.mjs',
  'work/scripts/make-manifest.mjs',
].map((p) => fileInfo(resolve(p)));

const exe = readFileSync(process.execPath);
const manifest = {
  task: 'T15b-afon-editor-store-leak',
  brief_sha256: sha256(readFileSync(resolve('brief.md'))),
  inputs,
  sources,
  outputs,
  commands,
  tool_versions: {
    node: process.version,
    node_exe: process.execPath.replaceAll('\\', '/'),
    node_exe_sha256: sha256(exe),
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write('layout-exit ' + layoutExit + '\n');
process.stdout.write('outputs ' + outputs.length + '\n');
process.stdout.write('commands ' + commands.map((c) => c.exit).join(',') + '\n');
