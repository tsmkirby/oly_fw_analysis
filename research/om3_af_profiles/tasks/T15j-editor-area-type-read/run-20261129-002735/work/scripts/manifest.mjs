// Hashes the T15j records into work/evidence-manifest.json. Starts no emulator session.
import { createHash } from 'node:crypto';
import { createReadStream, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve('.');
function sha256(path) {
  return new Promise((res, rej) => {
    const h = createHash('sha256');
    const s = createReadStream(path);
    s.on('data', (b) => h.update(b));
    s.on('error', rej);
    s.on('end', () => res(h.digest('hex')));
  });
}
function rel(path) {
  return relative(root, path).replaceAll('\\', '/');
}
function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
}

const inputs = [
  ['inputs/00_0100_50000020.decoded.bin', '5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59'],
  ['inputs/02_0106_458c0020.decoded.bin', '3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059'],
];
const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T15i-editor-zone-seed/decision.md',
  'ref/tasks/T15i-editor-zone-seed/run-20261129-001827-review/review.md',
  'ref/tasks/T15h-profile-b-editor-exit/decision.md',
  'ref/tasks/T15i-editor-zone-seed/run-20261128-230930/work/scripts/trace.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/plan_v13.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/afon_hooks_v13.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/real_v21.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/codec_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/session_v4.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/fixtures/profile_b.json',
  'ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs',
];

const brief = await sha256(resolve('brief.md'));
const inputRows = [];
for (const [p, expect] of inputs) {
  const got = await sha256(resolve(p));
  if (got !== expect) throw new Error('input hash ' + p + ' ' + got);
  inputRows.push({ path: p, sha256: got });
}
const sourceRows = [];
for (const p of sources) sourceRows.push({ path: p, sha256: await sha256(resolve(p)) });

const workFiles = [];
walk(resolve('work'), workFiles);
const outputs = [];
for (const p of workFiles) {
  const path = rel(p);
  if (path === 'work/evidence-manifest.json') continue;
  outputs.push({ path, sha256: await sha256(p), bytes: statSync(p).size });
}
outputs.sort((a, b) => a.path.localeCompare(b.path));

const manifest = {
  task: 'T15j-editor-area-type-read',
  brief_sha256: brief,
  inputs: inputRows,
  sources: sourceRows,
  outputs,
  commands: [
    { id: '00', command: 'node26 work/scripts/trace.mjs --dry', exit: 0, counted: false, note: 'Dry import, run twice. Neither calls runZone. 00-stdout.txt and 00-shell.txt are the redirected second run.' },
    { id: '01', command: 'node26 work/scripts/trace.mjs cand 01', exit: 0, counted: true, note: 'Candidate-image control without the combined hook, through edit-open-down. 40471 ms. Shell file is stdout redirection.' },
    { id: '02', command: 'node26 work/scripts/trace.mjs hooked 02', exit: 0, counted: true, note: 'Hooked p-b-save through pbs-exit-open-down. 37571 ms.' },
    { id: '03', command: 'node26 work/scripts/trace.mjs trial 03', exit: 0, counted: true, note: 'Labelled trial, 0x90d1[0]=6 before pbs-exit-enter, through pbs-presave. 40236 ms.' },
  ],
  tool_versions: {
    node: process.version,
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
if (brief !== sourceRows[0].sha256) throw new Error('brief mismatch');
process.stdout.write('manifest outputs ' + outputs.length + ' brief ' + brief + ' node ' + process.version + '\n');
