// Hashes the T15f records into work/evidence-manifest.json. Starts no emulator session.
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
  'ref/tasks/T15e-reset-5b82-trace/decision.md',
  'ref/tasks/T15e-reset-5b82-trace/run-20261128-113402/work/result.md',
  'ref/tasks/T15e-reset-5b82-trace/run-20261128-113402/work/scripts/trace.mjs',
  'ref/tasks/T15d-c1-witness-trace/decision.md',
  'ref/tasks/T8c-afon-bank-and-init-reconcile/run-20261119-163743/work/result.md',
  'ref/tasks/T8c-afon-bank-and-init-reconcile/run-20261119-163743/work/out/q2.jsonl',
  'ref/tasks/T10-afon-profile-storage-5b82/run-20261119-163743/work/result.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/plan_v9.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/real_v17.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/session_v4.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/afon_hooks_v13.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/state_v1.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-103646/work/harness/gate_v10.mjs',
  'ref/analysis/decompiled-main/functions/618cfda1.c',
  'ref/analysis/decompiled-main/functions/618bb95d.c',
  'ref/analysis/decompiled-main/functions/618bb0b8.c',
  'ref/analysis/decompiled-main/functions/618d7d3f.c',
  'ref/analysis/decompiled-main/functions/604193ca.c',
  'ref/analysis/decompiled-main/functions/60419446.c',
  'ref/analysis/decompiled-main/functions/60063962.c',
  'ref/analysis/decompiled-main/functions/6006398b.c',
  'ref/analysis/decompiled-main/functions/600630a3.c',
  'ref/analysis/decompiled-main/functions/60063116.c',
  'ref/analysis/decompiled-main/functions/60063431.c',
  'ref/analysis/decompiled-main/functions/600634ee.c',
  'ref/analysis/decompiled-main/all-functions.asm',
  'ref/analysis/review/setting-name-candidates.json',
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
  task: 'T15f-reset-effect-control',
  brief_sha256: brief,
  inputs: inputRows,
  sources: sourceRows,
  outputs,
  commands: [
    { id: '00', command: 'node26 work/scripts/effect.mjs --dry --cap 00', exit: 0, counted: false, note: 'dry import, no runZone' },
    { id: 'ghidra', command: 'tools\\bin\\run-ghidra.cmd -postScript YesHandler.java C:\\Dev\\OM3-tasks\\T15f-reset-effect-control\\ws\\work\\out\\static\\ghidra-yes.txt -log work\\out\\ghidra-yes.log', exit: 0, counted: false, note: 'read-only Ghidra' },
    { id: '00b', command: 'node26 work/scripts/effect.mjs --dry --cap 00b', exit: 1, counted: false, note: 'dry import EBUSY on the redirected stdout file; no runZone' },
    { id: '00c', command: 'node26 work/scripts/effect.mjs --dry --cap 00c', exit: 0, counted: false, note: 'dry import, no runZone' },
    { id: '01', command: 'node26 work/scripts/effect.mjs reset --cap 01', exit: 0, counted: true, note: 'stock reset boot' },
    { id: '02', command: 'node26 work/scripts/effect.mjs reboot --cap 02', exit: 0, counted: true, note: 'reboot from the reset NVRAM document' },
    { id: '03', command: 'node26 work/scripts/effect.mjs control --cap 03', exit: 0, counted: true, note: 'plants, no reset' },
    { id: '04', command: 'node26 work/scripts/effect.mjs creboot --cap 04', exit: 0, counted: true, note: 'reboot from the control NVRAM document' },
  ],
  tool_versions: {
    node: 'v26.12.1',
    java: 'openjdk 25.0.5+8',
    ghidra: '12.2 PUBLIC',
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
if (brief !== sourceRows[0].sha256) throw new Error('brief mismatch');
process.stdout.write('manifest outputs ' + outputs.length + ' brief ' + brief.slice(0, 12) + '\n');
