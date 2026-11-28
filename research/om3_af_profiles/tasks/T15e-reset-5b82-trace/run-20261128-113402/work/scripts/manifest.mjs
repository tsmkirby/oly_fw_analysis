// Hashes the T15e records into work/evidence-manifest.json. Starts no emulator session.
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
  'ref/tasks/T15-afon-persistence-stage/decision-run5.md',
  'ref/tasks/T10-afon-profile-storage-5b82/run-20261119-163743/work/result.md',
  'ref/tasks/T8c-afon-bank-and-init-reconcile/run-20261119-163743/work/scripts/observe_q2b.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/plan_v9.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/real_v17.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/relations_t15_v6.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/afon_hooks_v13.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/state_v1.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/session_v4.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/out/t15r5-identity/nvram-p-a-save.json',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/out/t15r5-identity/session-p-a-open.jsonl',
  'ref/analysis/decompiled-main/all-functions.asm',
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
  task: 'T15e-reset-5b82-trace',
  brief_sha256: brief,
  inputs: inputRows,
  sources: sourceRows,
  outputs,
  commands: [
    { id: '00a', command: 'node26 work/scripts/trace.mjs --dry', exit: 1, counted: false, note: 'stockOps read .ops twice; no emulator session' },
    { id: '00', command: 'node26 work/scripts/trace.mjs --dry', exit: 0, counted: false, note: 'dry import, no emulator session' },
    { id: '01', command: 'node26 work/scripts/trace.mjs hooked', exit: 0, counted: true, note: 'hooked p-a-open through pao-rs-yes, 5000 ms, pao-rs-back' },
    { id: '02', command: 'node26 work/scripts/trace.mjs stock', exit: 0, counted: true, note: 'stock fresh boot, plant unnamed cell 0, same reset path' },
  ],
  tool_versions: {
    node: 'v26.12.1',
    java: 'openjdk 25.0.5+8',
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
if (brief !== sourceRows[0].sha256) throw new Error('brief mismatch');
process.stdout.write('manifest outputs ' + outputs.length + ' brief ' + brief.slice(0, 12) + '\n');
