// Hash the records this task wrote and the inputs it read. Does not start the emulator.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve('.');

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex');
}
function fileInfo(path) {
  const buf = readFileSync(path);
  return { path: relative(root, path).replaceAll('\\', '/'), sha256: sha256(buf), bytes: buf.length };
}
function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) walk(path, out);
    else out.push(path);
  }
}

const notes = {
  '01': 'v14 zcand, counted emulator start',
  '02': 'v14 candidate, counted emulator start',
  '03': 'v14 p-a-save, counted emulator start',
  '04': 'v15 zcand, counted emulator start',
};
const commands = ['01', '02', '03', '04'].map((n) => ({
  command: readFileSync(resolve('work/out/cmd/' + n + '-command.txt'), 'utf8').trim(),
  exit: Number(readFileSync(resolve('work/out/cmd/' + n + '-exit.txt'), 'utf8').trim()),
  note: notes[n],
  stdout: 'work/out/cmd/' + n + '-stdout.txt',
  stderr: 'work/out/cmd/' + n + '-stderr.txt',
}));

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
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/out/t15r1-identity/log.jsonl',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-172132/work/out/t15r2-identity/log.jsonl',
  'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/identity.json',
].map((p) => fileInfo(resolve(p)));

const sources = [
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T15b-afon-editor-store-leak/decision.md',
  'ref/tasks/T15-afon-persistence-stage/decision-run1.md',
  'ref/tasks/T15-afon-persistence-stage/decision-run2.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness/afon_hooks_v10.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness/plan_v4.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness/real_v11.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-172132/work/harness/afon_hooks_v11.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-172132/work/harness/plan_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261125-172132/work/harness/real_v12.mjs',
  'ref/tasks/T9b-afon-display-coordinate-path/run-20261119-153249/work/out/disasm-setter-b1.txt',
  'ref/tasks/T9b-afon-display-coordinate-path/run-20261119-153249/work/out/disasm-reader-b1.txt',
  'ref/tasks/T2-cell-ownership/run-20261117-211410/work/out/listings-5b82.txt',
  'ref/analysis/review/setting-name-candidates.json',
  'work/scripts/static.mjs',
  'work/scripts/observe.mjs',
  'work/scripts/make-manifest.mjs',
].map((p) => fileInfo(resolve(p)));

const exe = readFileSync(process.execPath);
const manifest = {
  task: 'T15c-afon-editor-cursor-cells',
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
process.stdout.write('outputs ' + outputs.length + '\n');
process.stdout.write('commands ' + commands.map((c) => c.exit).join(',') + '\n');
process.stdout.write('node ' + process.version + '\n');
