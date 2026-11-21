import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const WS = process.cwd();
function sha(file) {
  const h = crypto.createHash('sha256');
  h.update(fs.readFileSync(file));
  return h.digest('hex');
}
function rel(p) { return path.relative(WS, p).replace(/\\/g, '/'); }
function entry(p) {
  const st = fs.statSync(p);
  return { path: rel(p), sha256: sha(p), bytes: st.size };
}
const inputs = [
  'brief.md',
  'inputs/00_0100_50000020.decoded.bin',
  'ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv',
  'ref/tasks/T13f-seed-a-e9-target-diagnosis/decision.md',
  'ref/tasks/T13d-display-proof/decision-run2.md',
  'ref/tasks/T14-stock-afon-vs-halfpress/run-20261120-193408/work/out/listings/converter.txt',
].map((p) => ({ path: p, sha256: sha(p) }));
const sources = [
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/afon_hooks_v7.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/predicates_v3.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/plan_v2.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/exec_v3.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/gate_v3.mjs',
].map((p) => ({ path: p, sha256: sha(p) }));
const outputs = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else if (rel(p) !== 'work/evidence-manifest.json') outputs.push(entry(p));
  }
}
walk(path.join(WS, 'work'));
outputs.sort((a, b) => a.path.localeCompare(b.path));
const commands = [
  { command: 'node26 work/scripts/obs-e9.mjs', exit: 1, stdout: 'work/out/cmd/01.out', stderr: 'work/out/cmd/01.err', note: 'v1 import failed before the emulator started' },
  { command: 'node26 work/scripts/obs-e9.mjs', exit: 0, stdout: 'work/out/cmd/02.out', stderr: 'work/out/cmd/02.err', note: 'v1, gate.perform(op), not faithful' },
  { command: 'node26 work/scripts/dump-patched.mjs', exit: 0, note: 'v1 static' },
  { command: 'node26 work/scripts/static-chain.mjs', exit: 0, note: 'v1 static' },
  { command: 'node26 work/scripts/obs-source.mjs', exit: 0, stdout: 'work/out/cmd/03.out', stderr: 'work/out/cmd/03.err', note: 'v1, gate.perform(op), not faithful' },
  { command: 'node26 work/scripts/summarize-source.mjs', exit: 0, note: 'v1 static summary' },
  { command: 'node26 work/scripts/obs-fidelity-v2.mjs', exit: 0, stdout: 'work/out/v2/cmd/04.out', stderr: 'work/out/v2/cmd/04.err', note: 'v2 observation 04, faithful, stopped at e8 after' },
  { command: 'node26 work/scripts/obs-trace-v2.mjs', exit: 0, stdout: 'work/out/v2/cmd/05.out', stderr: 'work/out/v2/cmd/05.err', note: 'v2 observation 05, faithful, through e10' },
  { command: 'node26 work/scripts/summarize-v2.mjs', exit: 0, note: 'v2 static summary of trace.json' },
  { command: 'node26 work/scripts/obs-getters-v2.mjs', exit: 0, stdout: 'work/out/v2/cmd/06.out', stderr: 'work/out/v2/cmd/06.err', note: 'v2 observation 06, faithful getter returns' },
  { command: 'node26 work/scripts/print-getters-v2.mjs', exit: 0, note: 'v2 static list of getter returns' },
  { command: 'node26 work/scripts/static-table-v2.mjs', exit: 0, note: 'v2 static jump table' },
  { command: 'node26 work/scripts/write-manifest-v2.mjs', exit: 0, note: 'v2 manifest' },
];
const manifest = {
  task: 'T13g',
  brief_sha256: sha('brief.md'),
  inputs,
  sources,
  outputs,
  commands,
  tool_versions: { node26: process.version, OM_EMU_NVRAM: 'off', OM_EMU_MODEL: 'E147' },
};
fs.writeFileSync('work/evidence-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write('outputs ' + outputs.length + ' node ' + process.version + '\n');
