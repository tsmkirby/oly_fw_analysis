// Hash inputs, compared sources, and every file under work/ except the manifest.
// Not an emulator start.
import { createHash } from 'node:crypto';
import { createReadStream, readFileSync, readdirSync, statSync, writeFileSync, openSync, readSync, closeSync } from 'node:fs';
import { resolve, relative, join } from 'node:path';

function hashFile(p) {
  return new Promise((res, rej) => {
    const h = createHash('sha256');
    const s = createReadStream(p);
    s.on('data', (d) => h.update(d));
    s.on('end', () => res(h.digest('hex')));
    s.on('error', rej);
  });
}
function hashPrefix(p, n) {
  const fd = openSync(p, 'r');
  const buf = Buffer.alloc(n);
  let got = 0;
  while (got < n) {
    const k = readSync(fd, buf, got, n - got, got);
    if (k <= 0) break;
    got += k;
  }
  closeSync(fd);
  return { n: got, sha256: createHash('sha256').update(buf.subarray(0, got)).digest('hex') };
}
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
const rel = (p) => relative(resolve('.'), p).replaceAll('\\', '/');

const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
];
const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T30-v29-harness/dev/edge/README.md',
  'ref/tasks/T30-v29-harness/dev/edge/qm_v1.mjs',
  'ref/tasks/T30-v29-harness/dev/edge/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/codec_v4.mjs',
  'ref/tasks/T28-arrow-event-hook-site/decision.md',
  'ref/tasks/T25-quick-move-and-link-mechanisms/decision.md',
  'ref/tasks/T29-quick-move-link-prototype/decision.md',
  'ref/analysis/decompiled-main/functions/6108166e.c',
  'ref/analysis/decompiled-main/functions/61082377.c',
  'ref/analysis/decompiled-main/functions/610b43f9.c',
  'ref/analysis/decompiled-main/functions/610b4c00.c',
  'ref/analysis/decompiled-main/functions/610b9eb7.c',
  'ref/analysis/decompiled-main/functions/610b9fdb.c',
  'ref/analysis/decompiled-main/functions/610ba097.c',
  'ref/analysis/decompiled-main/functions/61085086.c',
  'ref/analysis/decompiled-main/functions/61091e4b.c',
  'ref/analysis/decompiled-main/functions/6109fec4.c',
  'ref/analysis/decompiled-main/functions/610c7fa9.c',
  'om-emu/emu/src/core/cpu.mjs',
  'om-emu/emu/src/fw/models.mjs',
];

const inputRows = [];
for (const p of inputs) {
  const st = statSync(p);
  inputRows.push({ path: p, sha256: await hashFile(p), bytes: st.size });
}
const pre = hashPrefix(inputs[2], 10197472);
inputRows.push({ path: inputs[2] + '#first-10197472', sha256: pre.sha256, bytes: pre.n });

const sourceRows = [];
for (const p of sources) sourceRows.push({ path: p, sha256: await hashFile(p) });

const skip = new Set(['work/evidence-manifest.json']);
const files = walk(resolve('work')).filter((p) => !skip.has(rel(p))).sort();
const outputs = [];
for (const p of files) {
  const st = statSync(p);
  outputs.push({ path: rel(p), sha256: await hashFile(p), bytes: st.size });
}

const manifest = {
  task: 'T33',
  brief_sha256: sourceRows.find((r) => r.path === 'brief.md').sha256,
  inputs: inputRows,
  sources: sourceRows,
  outputs,
  commands: [
    'cmd /c work\\out\\cmd\\run-01.cmd',
    'cmd /c work\\out\\cmd\\run-02.cmd',
    'cmd /c work\\out\\cmd\\run-03.cmd',
    'cmd /c work\\out\\cmd\\run-04.cmd',
    'node26 --check work\\scripts\\qm_v1.mjs',
    'node26 work\\scripts\\scan-imm.mjs',
    'node26 work\\scripts\\dump-sites.mjs',
    'node26 work\\scripts\\manifest.mjs',
  ],
  tool_versions: {
    node26: 'v26.12.1',
    java: 'openjdk 25.0.5+8-LTS Temurin',
    ghidra: 'not launched',
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('outputs ' + outputs.length + ' brief ' + manifest.brief_sha256);
