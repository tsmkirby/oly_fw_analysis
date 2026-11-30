import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
}
function sha(p) {
  const b = readFileSync(p);
  return { sha256: createHash('sha256').update(b).digest('hex'), bytes: b.length };
}
function rel(p) { return p.replaceAll('\\', '/'); }

const sources = [
  'brief.md',
  'tools/bin/node26.cmd',
  'om-emu/emu/bin/session.mjs',
  'om-emu/emu/host/session.mjs',
  'om-emu/emu/src/lab/player.mjs',
  'om-emu/emu/src/fw/model.mjs',
  'om-emu/emu/src/lab/nvramdoc.mjs',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/gate_v16.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs',
  'ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs',
  'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
  'ref/tasks/T15e-reset-5b82-trace/decision.md',
  'ref/tasks/T15f-reset-effect-control/decision.md',
  'ref/tasks/T18-afon-outside-window-reads/decision.md',
];
const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
];
const files = [];
walk('work', files);
const outputs = files
  .map((p) => rel(relative('.', p)))
  .filter((p) => p !== 'work/evidence-manifest.json' && p !== 'work/scripts/peek.mjs')
  .sort();
for (const id of ['01', '02', '03', '04', '05']) {
  const text = readFileSync('work/out/cmd/' + id + '-exit.txt', 'utf8');
  const lines = text.split(/\r?\n/).filter((l) => l.length);
  if (lines.length !== 1 || !/^LASTEXITCODE=\d+$/.test(lines[0])) {
    console.error('bad exit file ' + id + ' ' + JSON.stringify(text));
    process.exit(1);
  }
}
const manifest = {
  task: 'T21',
  brief_sha256: sha('brief.md').sha256,
  inputs: inputs.map((p) => ({ path: p, ...sha(p) })),
  sources: sources.map((p) => ({ path: p, ...sha(p) })),
  outputs: outputs.map((p) => ({ path: p, ...sha(p) })),
  commands: [
    'node26 work/scripts/log-run.mjs 01 node26 work/scripts/t21-reenable.mjs',
    'node26 work/scripts/log-run.mjs 02 node26 work/scripts/t21-reenable.mjs',
    'node26 work/scripts/log-run.mjs 03 node26 work/scripts/t21-rest.mjs',
    'node26 work/scripts/log-run.mjs 04 node26 work/scripts/t21-q1b.mjs',
    'node26 work/scripts/log-run.mjs 05 node26 work/scripts/t21-q1b.mjs',
  ],
  tool_versions: { node: process.version, launcher: 'tools/bin/node26.cmd' },
};
writeFileSync('work/evidence-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('outputs ' + outputs.length + ' node ' + process.version);
