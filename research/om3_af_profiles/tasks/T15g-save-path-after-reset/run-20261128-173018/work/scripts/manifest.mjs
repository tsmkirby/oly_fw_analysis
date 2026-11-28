// Hashes the T15g records into work/evidence-manifest.json. Starts no emulator session.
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
  'ref/tasks/T15-afon-persistence-stage/decision-run6.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/harness/plan_v11.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/harness/real_v19.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/harness/relations_t15_v8.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/harness/session_v4.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/harness/gate_v12.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/harness/exec_v16.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/out/t15r6-identity/nvram-p-a-save.json',
  'ref/analysis/button-af/readiness/t5-afon-button-handoff/scripts/observe_c1.mjs',
  'om-emu/emu/src/lab/menu.mjs',
  'om-emu/emu/src/fw/facts.mjs',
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
  task: 'T15g-save-path-after-reset',
  brief_sha256: brief,
  inputs: inputRows,
  sources: sourceRows,
  outputs,
  commands: [
    { id: '00', command: 'node26 work/scripts/trace.mjs --dry', exit: 0, counted: false, note: 'dry import, no emulator session' },
    { id: '01', command: 'node26 work/scripts/trace.mjs pao', exit: 0, counted: true, note: 'hooked p-a-open from the retained seed through pao-sv-cp4' },
    { id: '02', command: 'node26 work/scripts/trace.mjs pk2', exit: 0, counted: true, note: 'p-k2-save through pk2-sv-cp4, hooks false, image candidate' },
    { id: '03', command: 'node26 work/scripts/trace.mjs pas', exit: 0, counted: true, note: 'hooked p-a-save through pas-sv-cp4' },
    { id: '04', command: 'node26 work/scripts/trace.mjs trial', exit: 0, counted: true, note: 'used-menu path, Left until pageTitle 2.AF (25), then nav through cp4' },
  ],
  tool_versions: {
    node: 'v26.12.1',
    python: '3.12.7',
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
if (brief !== sourceRows[0].sha256) throw new Error('brief mismatch');
process.stdout.write('manifest outputs ' + outputs.length + ' brief ' + brief + '\n');
