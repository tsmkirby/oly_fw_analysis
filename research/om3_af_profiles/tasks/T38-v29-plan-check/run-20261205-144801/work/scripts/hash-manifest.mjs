// Hash every file this task read and every output except the manifest itself.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const sources = [
  'TASK.md',
  'brief.md',
  'templates/result.md',
  'ref/PROJECT-STATE.md',
  'ref/tasks/T30-v29-harness/README.md',
  'ref/tasks/T30-v29-harness/v29/PLAN.md',
  'ref/tasks/T30-v29-harness/v29/afon_hooks_v15.mjs',
  'ref/tasks/T30-v29-harness/v29/session_v6.mjs',
  'ref/tasks/T30-v29-harness/v29/codec_v4.mjs',
  'ref/tasks/T30-v29-harness/v29/check/qm_v1_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/gate_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/gate_v16.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/exitcheck_v28.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/make_freeze_v28.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/run_v28.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/launch_v28.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/exec_v22.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/relations_t15_v10.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/refresh_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/table_v2.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/common_v1.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/test_v29.mjs',
  'ref/tasks/T15-afon-persistence-stage/decision-code.md',
  'ref/tasks/T15-afon-persistence-stage/decision-code-v21.md',
  'ref/tasks/T15-afon-persistence-stage/decision-code-v23.md',
  'ref/tasks/T15-afon-persistence-stage/decision-code-v25.md',
  'ref/tasks/T15-afon-persistence-stage/decision-code-v28.md',
  'ref/tasks/T29-quick-move-link-prototype/decision.md',
  'ref/tasks/T31-link-menu-row/decision.md',
  'ref/tasks/T32-free-chooser-editor-id/decision.md',
  'ref/tasks/T33-arrow-mode-producer/decision.md',
  'ref/tasks/T34-qm-edges-steps-portrait/decision.md',
  'ref/tasks/T35-v29-dev-consolidation/decision.md',
  'ref/tasks/T36-menu-strings/decision.md',
  'ref/tasks/T37-chooser-title/decision.md',
  'ref/tasks/OWNER-2026-12-03/decision-owner.md',
];

const outputs = [
  'work/result.md',
  'work/out/vocabulary.md',
  'work/out/mapping.md',
  'work/out/wiring.md',
  'work/out/risks.md',
  'work/scripts/hash-manifest.mjs',
];

function sha(path) {
  const bytes = readFileSync(path);
  return { path, sha256: createHash('sha256').update(bytes).digest('hex'), bytes: bytes.length };
}

const brief = sha('brief.md');
const manifest = {
  task: 'T38-v29-plan-check',
  brief_sha256: brief.sha256,
  inputs: [],
  sources: sources.map(sha),
  outputs: outputs.map(sha),
  commands: ['node26 work/scripts/hash-manifest.mjs'],
  tool_versions: { node: process.version },
};
writeFileSync('work/evidence-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write(JSON.stringify({ sources: manifest.sources.length, outputs: manifest.outputs.length, brief: brief.sha256 }) + '\n');
