import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
function abs(p) { return join(root, p); }
function sha(p) {
  const b = readFileSync(abs(p));
  return { sha256: createHash('sha256').update(b).digest('hex'), bytes: b.length };
}
function walk(dir, out) {
  for (const name of readdirSync(abs(dir))) {
    const p = join(dir, name);
    const st = statSync(abs(p));
    if (st.isDirectory()) walk(p, out);
    else out.push(p.split('\\').join('/'));
  }
}

const brief = 'brief.md';
const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
  'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
];
const sources = [
  'work/scripts/afon_hooks_qm.mjs',
  'work/scripts/qm_v1.mjs',
  'work/scripts/codec_v4.mjs',
  'work/scripts/t34.mjs',
  'work/scripts/hash-manifest.mjs',
  'ref/tasks/T30-v29-harness/dev/edge/fix/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/edge/fix/qm_v1.mjs',
  'ref/tasks/T30-v29-harness/dev/codec_v4.mjs',
  'ref/analysis/decompiled-main/functions/603f42e5.c',
  'ref/analysis/decompiled-main/functions/603f4223.c',
  'ref/analysis/decompiled-main/functions/603f3fee.c',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/gate_v16.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
];
const outputs = [];
walk('work/out', outputs);
outputs.push('work/result.md');
outputs.sort();

function ver(cmd, args) {
  try { return execFileSync(cmd, args, { encoding: 'utf8' }).trim(); }
  catch (e) { return String((e && e.stderr) || (e && e.message) || e).trim(); }
}

const manifest = {
  task: 'T34',
  brief_sha256: sha(brief).sha256,
  inputs: inputs.map((path) => ({ path, sha256: sha(path).sha256 })),
  sources: sources.map((path) => ({ path, sha256: sha(path).sha256 })),
  outputs: outputs.map((path) => {
    const h = sha(path);
    return { path, sha256: h.sha256, bytes: h.bytes };
  }),
  commands: [
    'node26 work\\scripts\\t34.mjs stock q01 edges  (first process: import failed before runZone; not a start)',
    'node26 work\\scripts\\t34.mjs stock q01 edges',
    'node26 work\\scripts\\t34.mjs stock q02 rest',
    'node26 work\\scripts\\t34.mjs cand q03 edges',
    'node26 work\\scripts\\t34.mjs cand q04 rest',
    'node26 work\\scripts\\t34.mjs stock q05 step',
    'node26 work\\scripts\\t34.mjs stock q06 more',
    'node26 work\\scripts\\t34.mjs cand q07 more',
  ],
  tool_versions: {
    node26: ver('node26', ['--version']),
  },
};
writeFileSync(abs('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('outputs ' + manifest.outputs.length + ' sources ' + manifest.sources.length + ' node ' + manifest.tool_versions.node26);
