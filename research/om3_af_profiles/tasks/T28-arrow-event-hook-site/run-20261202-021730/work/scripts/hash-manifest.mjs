import { createHash } from 'node:crypto';
import { createReadStream, openSync, readSync, closeSync, readdirSync, statSync, writeFileSync } from 'node:fs';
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

function hashPrefix(p, n) {
  const fd = openSync(p, 'r');
  try {
    const buf = Buffer.alloc(n);
    const got = readSync(fd, buf, 0, n, 0);
    if (got !== n) throw new Error('short read ' + p);
    return createHash('sha256').update(buf).digest('hex');
  } finally { closeSync(fd); }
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
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
];
const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'om-emu/docs/om1-input-spec.md',
  'om-emu/docs/hle-gaps.md',
  'om-emu/emu/src/lab/play.mjs',
  'om-emu/emu/src/lab/playui.mjs',
  'om-emu/emu/src/lab/player.mjs',
  'om-emu/emu/src/lab/menu.mjs',
  'om-emu/emu/src/lab/nav.mjs',
  'om-emu/emu/src/fw/facts.mjs',
  'om-emu/emu/src/fw/model.mjs',
  'om-emu/emu/src/fw/models.mjs',
  'om-emu/emu/src/fw/ports.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/gate_v15.mjs',
  'ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs',
  'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
  'ref/tasks/T8c-afon-bank-and-init-reconcile/decision.md',
  'ref/tasks/T24-e147-touch-scope/decision.md',
  'ref/tasks/T25-quick-move-and-link-mechanisms/decision.md',
  'ref/tasks/T25-quick-move-and-link-mechanisms/run-20261202-002024/work/out/r2/arrow-path.md',
  'ref/tasks/T26-image-tail-past-section-10/decision.md',
  'ref/analysis/decompiled-main/all-functions.c',
  'ref/analysis/decompiled-main/calls.tsv',
  'ref/analysis/decompiled-main/functions/6108166e.c',
  'ref/analysis/decompiled-main/functions/610c7fa9.c',
  'ref/analysis/decompiled-main/functions/6119c01d.c',
  'ref/analysis/decompiled-main/functions/6119bf12.c',
];

const block = 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin';
const prefixSha = hashPrefix(join(root, block), 10197472);

const manifest = {
  task: 'T28',
  brief_sha256: await hashFile(join(root, 'brief.md')),
  inputs: [],
  sources: [],
  outputs: [],
  commands: [
    { id: '00', command: 'node26 work/scripts/t28.mjs --dry 00', kind: 'dry-import', counted: true, exit: 0 },
    { id: 'static-image', command: 'node26 work/scripts/static-image.mjs', kind: 'static', counted: false, exit: 0 },
    { id: 'r2static', command: 'node26 work/scripts/r2static.mjs', kind: 'static', counted: false, exit: 0 },
    { id: 'ghidra-disasm', command: 'tools\\bin\\run-ghidra.cmd -postScript T28Disasm.java work\\out\\static-listing.txt -log work\\out\\ghidra-static.log', kind: 'static', counted: false, exit: 0 },
    { id: 'ghidra-gate', command: 'tools\\bin\\run-ghidra.cmd -postScript T28Gate.java work\\out\\gate-listing.txt -log work\\out\\ghidra-gate.log', kind: 'static', counted: false, exit: 0 },
    { id: 'ghidra-r2', command: 'tools\\bin\\run-ghidra.cmd -postScript T28R2.java work\\out\\r2\\ghidra-r2.txt -log work\\out\\r2\\ghidra-r2.log', kind: 'static', counted: false, exit: 0 },
    { id: 'ghidra-r2b', command: 'tools\\bin\\run-ghidra.cmd -postScript T28R2b.java work\\out\\r2\\ghidra-r2b.txt -log work\\out\\r2\\ghidra-r2b.log', kind: 'static', counted: false, exit: 0 },
    { id: '01', command: 'node26 work/scripts/t28.mjs stock 01', kind: 'session', counted: true, exit: 0 },
    { id: '02', command: 'node26 work/scripts/t28.mjs k1e 02', kind: 'session', counted: true, exit: 0 },
    { id: '03', command: 'node26 work/scripts/t28.mjs cand 03', kind: 'session', counted: true, exit: 0 },
    { id: '04', command: 'node26 work/scripts/t28-r2.mjs stock 04', kind: 'session', counted: true, exit: 0 },
    { id: '05', command: 'node26 work/scripts/t28-r2.mjs cand 05', kind: 'session', counted: true, exit: 0 },
  ],
  tool_versions: {
    node26: process.version,
    java: 'openjdk 25.0.5+8 Temurin',
    ghidra: '12.2 PUBLIC',
    resource_0101: 'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
    resource_0101_prefix_len: 10197472,
    resource_0101_prefix_sha256: prefixSha,
  },
};

for (const p of inputs) manifest.inputs.push({ path: p, sha256: await hashFile(join(root, p)) });
for (const p of sources) manifest.sources.push({ path: p, sha256: await hashFile(join(root, p)) });
const outputs = [];
walk(join(root, 'work'), outputs);
outputs.sort();
for (const p of outputs) {
  const r = rel(p);
  if (r === 'work/evidence-manifest.json') continue;
  const st = statSync(p);
  manifest.outputs.push({ path: r, sha256: await hashFile(p), bytes: st.size });
}
writeFileSync(join(root, 'work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write('outputs ' + manifest.outputs.length + ' brief ' + manifest.brief_sha256 + ' prefix ' + prefixSha + '\n');
