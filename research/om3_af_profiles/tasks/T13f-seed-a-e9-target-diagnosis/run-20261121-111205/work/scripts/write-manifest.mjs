// Hash the files this diagnosis read and the work products, then write the manifest.
import { createHash } from 'node:crypto';
import { readFileSync, statSync, writeFileSync } from 'node:fs';

const inputs = [
  'ref/tasks/T13d-display-proof/decision-run2.md',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/out/t13d2-identity/log.jsonl',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/out/t13d2-identity/session-disp-seed-a.jsonl',
  'ref/tasks/T9d-afon-display-size-inputs/decision.md',
  'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/obs-seed-a.jsonl',
  'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/display.md',
  'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs',
  'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/obs_seed_t9d.mjs',
];
const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/afon_hooks_v7.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/relations_v2.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/plan_v2.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/predicates_v3.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/exec_v3.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/real_v7.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/gate_v3.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/state_v1.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/refresh_v4.mjs',
  'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness/session_v2.mjs',
  'ref/analysis/button-af/readiness/t14-stock-afon-vs-halfpress/out/zone-table.md',
  'ref/analysis/button-af/readiness/t14-stock-afon-vs-halfpress/out/call-graph.md',
  'ref/tasks/T14-stock-afon-vs-halfpress/run-20261120-193408/work/out/listings/record-copy.txt',
  'ref/tasks/T14-stock-afon-vs-halfpress/run-20261120-193408/work/out/listings/priority-side.txt',
  'ref/tasks/T14-stock-afon-vs-halfpress/run-20261120-193408/work/out/scan-t14.json',
  'ref/analysis/button-af/readiness/t12-afon-harness-completion/harness/display_v5.mjs',
  'ref/tasks/T9-afon-target-display/run-20261119-122049/work/out/display.md',
];
const outputs = [
  'work/result.md',
  'work/out/e8-e9-trace.md',
  'work/scripts/extract-e8-e9.mjs',
  'work/out/extract-e8-e9.json',
  'work/scripts/write-manifest.mjs',
];

function row(path, withBytes) {
  const buf = readFileSync(path);
  const sha256 = createHash('sha256').update(buf).digest('hex');
  return withBytes ? { path, sha256, bytes: buf.length } : { path, sha256 };
}

const brief = row('brief.md', false);
const manifest = {
  task: 'T13f-seed-a-e9-target-diagnosis',
  brief_sha256: brief.sha256,
  inputs: inputs.map((p) => row(p, false)),
  sources: sources.map((p) => row(p, false)),
  outputs: outputs.map((p) => row(p, true)),
  commands: [
    'node26 work/scripts/extract-e8-e9.mjs > work/out/extract-e8-e9.json',
    'node26 work/scripts/write-manifest.mjs',
  ],
  tool_versions: { node: process.version },
};
writeFileSync('work/evidence-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
const st = statSync('work/evidence-manifest.json');
process.stdout.write('manifest bytes ' + st.size + ' node ' + process.version + '\n');
