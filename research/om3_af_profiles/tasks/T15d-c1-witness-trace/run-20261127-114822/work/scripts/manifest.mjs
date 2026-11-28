// Hashes the T15d records into work/evidence-manifest.json. Starts no emulator session.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve('.');
function sha256(path) {
  const h = createHash('sha256');
  h.update(readFileSync(path));
  return h.digest('hex');
}
function rel(path) {
  return relative(root, path).replaceAll('\\', '/');
}
function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
}

const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
];
const expectInputs = {
  'inputs/00_0100_50000020.decoded.bin': '5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59',
  'inputs/02_0106_458c0020.decoded.bin': '3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059',
};
const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T15-afon-persistence-stage/decision-run3.md',
  'ref/tasks/T15-afon-persistence-stage/decision-design-v5.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/design_v5.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/harness/plan_v7.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/harness/afon_hooks_v13.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/harness/real_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/harness/exec_v11.mjs',
  'ref/tasks/T15b-afon-editor-store-leak/run-20261125-145956/work/out/layout-ui.json',
  'ref/tasks/T15b-afon-editor-store-leak/run-20261125-145956/work/out/leak-trace.md',
  'ref/tasks/T15c-afon-editor-cursor-cells/run-20261125-175153/work/result.md',
  'ref/tasks/T15c-afon-editor-cursor-cells/run-20261125-175153/work/out/readers.md',
  'ref/tasks/T9b-afon-display-coordinate-path/run-20261119-153249/work/out/disasm-setter-b1.txt',
  'ref/tasks/T3b-afon-target-editor/run-20261119-063452/work/out/stock-target-screen.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/out/t15r3-identity/nvram-p-a-save.json',
  'ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/out/t15r3-identity/session-p-a-open.jsonl',
  'audit/previous-review.md',
];

const brief = sha256(resolve('brief.md'));
const expectBrief = 'ef6b76da8e05fdfa4341abc965aeae1a0611b4df9fde60992b09812a34c7c0bf';
if (brief !== expectBrief) throw new Error('brief hash ' + brief);

const inputRows = inputs.map((p) => {
  const got = sha256(resolve(p));
  if (got !== expectInputs[p]) throw new Error('input hash ' + p + ' ' + got);
  return { path: p, sha256: got };
});

const workFiles = [];
walk(resolve('work'), workFiles);
const outputs = workFiles
  .map((p) => ({ path: rel(p), sha256: sha256(p), bytes: statSync(p).size }))
  .filter((row) => row.path !== 'work/evidence-manifest.json')
  .sort((a, b) => a.path.localeCompare(b.path));

const manifest = {
  task: 'T15d-c1-witness-trace',
  brief_sha256: brief,
  inputs: inputRows,
  sources: sources.map((p) => ({ path: p, sha256: sha256(resolve(p)) })),
  outputs,
  commands: [
    { id: '00a', command: 'node26 work/scripts/trace.mjs --dry', exit: 1, counted: false, note: 'c1Ops id filter, no session' },
    { id: '00b', command: 'node26 work/scripts/trace.mjs --dry', exit: 1, counted: false, note: 'model env before import, no session' },
    { id: '00', command: 'node26 work/scripts/trace.mjs --dry', exit: 0, counted: false, note: 'dry import, no session' },
    { id: '01', command: 'node26 work/scripts/trace.mjs hooked', exit: 0, counted: true, note: 'set value omitted; work/out/hooked-unset' },
    { id: '03', command: 'node26 work/scripts/trace.mjs hooked', exit: 0, counted: true },
    { id: '04', command: 'node26 work/scripts/trace.mjs stock', exit: 0, counted: true },
    { id: '05', command: 'node26 work/scripts/trace.mjs locate', exit: 0, counted: true, note: 'plants 0x8b54[163]=7 to locate the slot' },
    { id: '00c', command: 'node26 work/scripts/correct.mjs --dry', exit: 1, counted: false, note: 'nav filter, no session; host exit transcribed from the launcher' },
    { id: '00d', command: 'node26 work/scripts/correct.mjs --dry', exit: 0, counted: false, note: 'dry import, no session; host exit 0' },
    { id: '06', command: 'node26 work/scripts/correct.mjs stock-witness', exit: 0, counted: true, note: 'stock working-copy witness; host LASTEXITCODE 0, script-exit 0' },
    { id: '07', command: 'node26 work/scripts/correct.mjs loaded', exit: 0, counted: true, note: 'loaded profile plus working-copy witness; host LASTEXITCODE 0, script-exit 0' },
  ],
  tool_versions: { node: process.version },
  om_emu: {
    path: 'om-emu',
    head: '4e4ec4ef084542a7e30eecce56970c7e09c123c9',
    local_diff_sha256: '61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702',
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write('outputs ' + outputs.length + ' node ' + process.version + '\n');
