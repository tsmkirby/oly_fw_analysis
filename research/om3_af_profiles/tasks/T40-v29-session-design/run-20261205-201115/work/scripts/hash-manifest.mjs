// Static bookkeeping: sha256 of every file this task read and every file it wrote.
// The manifest lists outputs except itself. brief_sha256 is brief.md.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, statSync } from 'node:fs';

const sources = [
  'TASK.md',
  'brief.md',
  'templates/result.md',
  'ref/tasks/T30-v29-harness/v29/SESSIONS.md',
  'ref/tasks/T30-v29-harness/v29/PLAN.md',
  'ref/tasks/T30-v29-harness/v29/session_v6.mjs',
  'ref/tasks/T30-v29-harness/v29/codec_v4.mjs',
  'ref/tasks/T30-v29-harness/v29/build/plan_v16.mjs',
  'ref/tasks/T30-v29-harness/v29/build/gate_v17.mjs',
  'ref/tasks/T30-v29-harness/v29/build/real_v25.mjs',
  'ref/tasks/T30-v29-harness/v29/build/exec_v23.mjs',
  'ref/tasks/T30-v29-harness/v29/build/relations_t29_v1.mjs',
  'ref/tasks/T30-v29-harness/v29/build/afon_hooks_v15.mjs',
  'ref/tasks/T30-v29-harness/v29/build/mk_plan_gate.cjs',
  'ref/tasks/T30-v29-harness/v29/build/mk_exec_v23.cjs',
  'ref/tasks/T30-v29-harness/v29/build/mk_real_v25.cjs',
  'ref/tasks/T30-v29-harness/v29/build/mk_cascade2.cjs',
  'ref/tasks/T30-v29-harness/v29/build/mk_r12.cjs',
  'ref/tasks/T30-v29-harness/v29/build/mk_r12b.cjs',
  'ref/tasks/T30-v29-harness/v29/build/mk_rel_t29.cjs',
  'ref/tasks/T30-v29-harness/v29/build/mk_rel_t29b.cjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/relations_t15_v10.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/predicates_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/table_v2.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/fixtures/references_v2.json',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/make_freeze_v28.mjs',
  'ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs',
  'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs',
  'ref/tooling/om-emu/emu/src/lab/play.mjs',
  'ref/tooling/om-emu/emu/src/lab/nav.mjs',
  'ref/tooling/om-emu/emu/src/lab/camapp.mjs',
  'ref/tooling/om-emu/emu/src/lab/menuwalk.mjs',
  'ref/tasks/T34-qm-edges-steps-portrait/decision.md',
  'ref/tasks/T38-v29-plan-check/decision.md',
  'ref/tasks/T38-v29-plan-check/run-20261205-144801/work/result.md',
  'ref/tasks/T38-v29-plan-check/run-20261205-144801/work/evidence-manifest.json',
  'ref/tasks/T39-sd-caf-setup/decision.md',
];

const outputs = [
  'work/result.md',
  'work/out/expressibility.md',
  'work/out/checks.md',
  'work/out/refs.md',
  'work/out/settle.md',
  'work/out/run4.md',
  'work/scripts/hash-manifest.mjs',
];

function entry(path) {
  const buf = readFileSync(path);
  return { path: path.replaceAll('\\', '/'), sha256: createHash('sha256').update(buf).digest('hex'), bytes: buf.length };
}

const brief = entry('brief.md');
const manifest = {
  task: 'T40-v29-session-design',
  brief_sha256: brief.sha256,
  inputs: [],
  sources: sources.map(entry),
  outputs: outputs.map(entry),
  commands: ['node26 work/scripts/hash-manifest.mjs'],
  tool_versions: { node: process.version },
};
writeFileSync('work/evidence-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
const st = statSync('work/evidence-manifest.json');
console.log('manifest bytes ' + st.size);
console.log('sources ' + manifest.sources.length + ' outputs ' + manifest.outputs.length);
console.log('brief ' + brief.sha256);
