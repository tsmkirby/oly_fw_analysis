import { createHash } from 'node:crypto';
import { createReadStream, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
function rel(p) { return relative(root, p).replaceAll('\\', '/'); }

function hashFile(p) {
  return new Promise((resolve, reject) => {
    const h = createHash('sha256');
    const s = createReadStream(p);
    s.on('error', reject);
    s.on('data', (b) => h.update(b));
    s.on('end', () => resolve(h.digest('hex')));
  });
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
const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'tools/bin/run-ghidra.cmd',
  'tools/bin/node26.cmd',
  'om-emu/emu/src/lab/play.mjs',
  'om-emu/emu/src/lab/playui.mjs',
  'om-emu/emu/src/lab/player.mjs',
  'om-emu/emu/src/fw/models.mjs',
  'ref/tasks/OWNER-2026-12-01/decision-owner.md',
  'ref/analysis/button-af/FEATURE-SPEC.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
  'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
  'ref/tasks/T27-e147-touch-gate/decision.md',
  'ref/tasks/T17-custom-zones-and-step/decision.md',
  'ref/tasks/T7-orientation-producer/decision.md',
  'ref/tasks/T8c-afon-bank-and-init-reconcile/decision.md',
  'ref/tasks/T25-quick-move-and-link-mechanisms/run-20261201-235800-review/review.md',
  'ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/README.md',
  'ref/analysis/button-af/readiness/t6-afon-target-size-position/README.md',
  'ref/analysis/button-af/AFON-MENU-RESEARCH.md',
  'ref/analysis/decompiled-main/functions/603f3fee.c',
  'ref/analysis/decompiled-main/functions/603f42e5.c',
  'ref/analysis/decompiled-main/functions/603f46cb.c',
  'ref/analysis/decompiled-main/functions/603f1f9d.c',
  'ref/analysis/decompiled-main/functions/603fc320.c',
  'ref/analysis/decompiled-main/functions/6119bed3.c',
  'ref/analysis/decompiled-main/functions/6119bf12.c',
  'ref/analysis/decompiled-main/functions/6119c0c0.c',
  'ref/analysis/decompiled-main/calls.tsv',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
  'work/scripts/scan.mjs',
  'work/scripts/t25.mjs',
  'work/scripts/T25Disasm.java',
  'work/scripts/t25r2.mjs',
  'work/scripts/T25R2.java',
  'work/scripts/r2static.py',
  'work/scripts/hash-manifest.mjs',
];

const outputs = [];
walk(join(root, 'work'), outputs);

const manifest = {
  task: 'T25',
  brief_sha256: await hashFile(join(root, 'brief.md')),
  inputs: [],
  sources: [],
  outputs: [],
  commands: [
    { id: 'scan', command: 'node26 work/scripts/scan.mjs', counted: false, exit: 0 },
    { id: 'ghidra', command: 'tools\\bin\\run-ghidra.cmd -postScript T25Disasm.java C:\\Dev\\OM3-tasks\\T25-quick-move-and-link-mechanisms\\ws\\work\\out\\disasm.txt -log work\\out\\ghidra-disasm.log', counted: false, exit: 0 },
    { id: '00a', command: 'node26 work/scripts/t25.mjs --dry 00', counted: false, exit: null, note: 'first dry omitted call; stdout overwritten; exit file not written' },
    { id: '00b', command: 'node26 work/scripts/t25.mjs --dry 00', counted: false, exit: 0, note: 'surviving work/out/cmd/00-* quartet; runZone not called' },
    { id: '01', command: 'node26 work/scripts/t25.mjs stock 01', counted: true, exit: 1 },
    { id: '02', command: 'node26 work/scripts/t25.mjs stock 02', counted: true, exit: 0 },
    { id: '03', command: 'node26 work/scripts/t25.mjs ring 03', counted: true, exit: 0 },
    { id: '04', command: 'node26 work/scripts/t25.mjs cand 04', counted: true, exit: 0 },
    { id: 'r2-static', command: 'python -I work/scripts/r2static.py', counted: false, exit: 0 },
    { id: 'r2-ghidra', command: 'tools\\bin\\run-ghidra.cmd -readOnly -noanalysis -postScript T25R2.java C:\\Dev\\OM3-tasks\\T25-quick-move-and-link-mechanisms\\ws\\work\\out\\r2\\disasm.txt -log work\\out\\r2\\ghidra.log', counted: false, exit: 0 },
    { id: 'r2-05-dry', command: 'node26 work/scripts/t25r2.mjs --dry 05', counted: false, exit: 0, note: 'dry import, runZone not called' },
    { id: 'r2-05', command: 'node26 work/scripts/t25r2.mjs stock 05', counted: true, exit: 0 },
    { id: 'r2-06', command: 'node26 work/scripts/t25r2.mjs cand 06', counted: true, exit: 0 },
  ],
  tool_versions: {
    node26: 'v26.12.1',
    java: 'openjdk 25.0.5+8 Temurin',
    ghidra: '12.2 PUBLIC',
  },
};

for (const p of inputs) {
  manifest.inputs.push({ path: p, sha256: await hashFile(join(root, p)) });
}
for (const p of sources) {
  manifest.sources.push({ path: p, sha256: await hashFile(join(root, p)) });
}
outputs.sort();
for (const p of outputs) {
  const r = rel(p);
  if (r === 'work/evidence-manifest.json') continue;
  const st = statSync(p);
  manifest.outputs.push({ path: r, sha256: await hashFile(p), bytes: st.size });
}
writeFileSync(join(root, 'work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('outputs ' + manifest.outputs.length + ' brief ' + manifest.brief_sha256.slice(0, 12));
