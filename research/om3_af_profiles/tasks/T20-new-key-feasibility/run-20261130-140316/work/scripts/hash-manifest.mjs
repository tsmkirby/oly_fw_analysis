// Builds work/evidence-manifest.json. Hashes the brief, the inputs, the compared sources, and every file under work except the manifest.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function sha256(path) {
  const h = createHash('sha256');
  h.update(readFileSync(path));
  return { sha256: h.digest('hex'), bytes: statSync(path).size };
}

const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/PROJECT-STATE.md',
  'ref/analysis/button-af/FEATURE-SPEC.md',
  'ref/analysis/button-af/AFON-MENU-RESEARCH.md',
  'ref/analysis/button-af/readiness/bank7-boot1/outcome.txt',
  'ref/analysis/button-af/readiness/t4-afon-packaging/README.md',
  'ref/tasks/T2-cell-ownership/decision.md',
  'ref/tasks/T2b-cell-ownership-gaps/decision.md',
  'ref/tasks/T10-afon-profile-storage-5b82/decision.md',
  'ref/tasks/T15e-reset-5b82-trace/decision.md',
  'ref/tasks/T15f-reset-effect-control/decision.md',
  'ref/tasks/T16b-cursor-widget-write-set/decision.md',
  'ref/tasks/T19-settings-export-import/decision.md',
  'ref/tasks/T4-afon-packaging/decision.md',
  'ref/tasks/T4b-afon-boot-order/decision.md',
  'ref/tasks/T15f-reset-effect-control/run-20261128-124433/work/out/reset/ops.jsonl',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-133813/work/harness/codec_v3.mjs',
  'ref/analysis/decompiled-main/all-functions.asm',
  'ref/analysis/decompiled-main/functions/6006137a.c',
  'ref/analysis/decompiled-main/functions/60061148.c',
  'ref/analysis/decompiled-main/functions/6006126c.c',
  'ref/analysis/decompiled-main/functions/6006148f.c',
  'ref/analysis/decompiled-main/functions/60060f21.c',
  'ref/analysis/decompiled-main/functions/60060f29.c',
  'ref/analysis/decompiled-main/functions/6006266e.c',
  'ref/analysis/decompiled-main/functions/60062d93.c',
  'ref/analysis/decompiled-main/functions/600625d4.c',
  'ref/analysis/decompiled-main/functions/6006291e.c',
  'om-emu/emu/src/lab/menu.mjs',
];

const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
];

const brief = sha256('brief.md');
const outputs = walk('work')
  .map((p) => relative('.', p).replaceAll('\\', '/'))
  .filter((p) => p !== 'work/evidence-manifest.json')
  .sort();

const manifest = {
  task: 'T20',
  brief_version: '2026-11-30',
  brief_sha256: brief.sha256,
  inputs: inputs.map((path) => ({ path, ...sha256(path) })),
  sources: sources.map((path) => ({ path, sha256: sha256(path).sha256 })),
  outputs: outputs.map((path) => ({ path, ...sha256(path) })),
  commands: [
    'node26 work/scripts/registry.mjs',
    'node26 om-emu/emu/bin/session.mjs --model E147 --nvram work/out/trial/nvram.json --no-card --osd-errors report --settle 200 --out work/out/trial --script work/scripts/trial-session.txt',
    'node26 work/scripts/log-run.mjs 02 node26 om-emu/emu/bin/session.mjs --model E147 --nvram work/out/trial/nvram-run2.json --no-card --osd-errors report --settle 200 --out work/out/trial --script work/scripts/trial-session.txt',
    'node26 work/scripts/log-run.mjs 03 node26 om-emu/emu/bin/session.mjs --model E147 --nvram work/out/trial/nvram-run2.json --no-card --osd-errors report --settle 200 --out work/out/trial --script work/scripts/trial-session.txt',
  ],
  tool_versions: { node26: 'v26.12.1', ghidra: 'not used' },
};

writeFileSync('work/evidence-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('outputs', outputs.length, 'brief', brief.sha256.slice(0, 16));
