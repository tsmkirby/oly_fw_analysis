import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
function file(path) {
  const buf = readFileSync(path);
  return { path: path.replace(/\\/g, '/'), sha256: createHash('sha256').update(buf).digest('hex'), bytes: buf.length };
}
function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
  'ref/tasks/T3a-afon-zone-row/run-20261118-053855/work/out/overlay-changed-bytes.csv',
  'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
].map((p) => file(join(root, p)));

const sources = [
  'TASK.md',
  'brief.md',
  'templates/result.md',
  'ref/external-research/README.md',
  'ref/external-research/RESEARCH-GAPS.md',
  'ref/external-research/ROADMAP-IMPACT.md',
  'ref/external-research/TRANSFER-MATRIX.md',
  'ref/tasks/T30-v29-harness/v29/SESSIONS.md',
  'ref/tasks/T30-v29-harness/v29/session_v6.mjs',
  'ref/tasks/T30-v29-harness/v29/afon_hooks_v15.mjs',
  'ref/analysis/decompiled-main/functions/61086a44.c',
  'ref/analysis/decompiled-main/functions/610a5f10.c',
  'ref/analysis/decompiled-main/functions/610b43f9.c',
  'ref/tasks/T34-qm-edges-steps-portrait/run-20261203-002211/work/scripts/t34.mjs',
  'om-emu/emu/src/lab/play.mjs',
  'om-emu/emu/src/lab/menu.mjs',
  'om-emu/emu/src/lab/hle.mjs',
].map((p) => file(join(root, p)));
sources.push(file('C:/Dev/OM3-research/tasks/T30-v29-harness/v29/session_v6.mjs'));

const outputs = walk(join(root, 'work'), [])
  .filter((p) => !p.endsWith('evidence-manifest.json'))
  .map(file)
  .map(({ path, sha256, bytes }) => ({ path: path.replace(root.replace(/\\/g, '/') + '/', ''), sha256, bytes }));

const manifest = {
  task: 'T41',
  brief_sha256: sources.find((s) => s.path.endsWith('brief.md')).sha256,
  inputs: inputs.map(({ path, sha256 }) => ({ path, sha256 })),
  sources: sources.map(({ path, sha256 }) => ({ path, sha256 })),
  outputs,
  commands: [
    'node26 --check work/scripts/probe.mjs',
    'node26 work/scripts/probe.mjs ui cand b1',
    'node26 work/scripts/probe.mjs ui cand b2',
    'node26 work/scripts/probe.mjs ui stock b1',
    'node26 work/scripts/probe.mjs ui stock b2',
    'node26 work/scripts/probe.mjs prod cand b1',
    'node26 work/scripts/probe.mjs prod cand b2',
    'node26 work/scripts/probe.mjs prod stock b1',
    'node26 work/scripts/probe.mjs prod stock b2',
    'node26 work/scripts/probe.mjs setup stock b1',
    'node26 work/scripts/probe.mjs setup stock b2',
    'node26 -p process.version',
  ],
  tool_versions: { node26: 'v26.12.1', java: 'not used', python: 'not used', ghidra: 'not used' },
};
writeFileSync(join(root, 'work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('outputs', outputs.length, 'brief', manifest.brief_sha256);
