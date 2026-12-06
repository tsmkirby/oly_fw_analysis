// Hash the T42 inputs, sources, and outputs. Writes work/evidence-manifest.json.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve('.');
const research = 'C:/Dev/OM3-research/';
const refRoot = resolve('ref');

function sha256(path) {
  const buf = readFileSync(path);
  return { sha256: createHash('sha256').update(buf).digest('hex'), bytes: buf.length };
}
function rel(path) {
  const r = relative(root, path);
  return r.split('\\').join('/');
}
function fromFileUrl(url) {
  if (!url.startsWith('file:')) return null;
  let p = fileURLToPath(url);
  if (p.startsWith(research) || p.toLowerCase().startsWith(research.toLowerCase())) {
    const alt = resolve(refRoot, p.slice(research.length));
    if (existsSync(alt)) p = alt;
  }
  return existsSync(p) ? p : null;
}

const inputPaths = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
  'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
  'ref/tasks/T3a-afon-zone-row/run-20261118-053855/work/out/overlay-changed-bytes.csv',
];
const docPaths = [
  'TASK.md',
  'brief.md',
  'review-brief.md',
  'templates/result.md',
  'ref/external-research/README.md',
  'ref/external-research/RESEARCH-GAPS.md',
  'ref/external-research/DISCOVERY-REGISTER.md',
  'ref/external-research/TRANSFER-MATRIX.md',
  'ref/external-research/EVIDENCE-MATRIX.md',
  'ref/tasks/T30-v29-harness/v29/session_v6.mjs',
  'ref/tasks/T30-v29-harness/v29/afon_hooks_v15.mjs',
  'ref/tasks/T33-arrow-mode-producer/decision.md',
  'ref/tasks/T33-arrow-mode-producer/run-20261202-220838/work/scripts/qm_v1.mjs',
  'work/scripts/probe.mjs',
  'work/scripts/digest.mjs',
  'work/scripts/OM3ConsumerRefs.java',
  'work/scripts/hash-manifest.mjs',
];

const sourceSet = new Map();
function addSource(path) {
  const abs = resolve(path);
  if (!existsSync(abs) || !statSync(abs).isFile()) return;
  sourceSet.set(rel(abs), abs);
}
for (const p of docPaths) addSource(p);

const loadedDir = resolve('work/out');
function walkJson(dir) {
  for (const name of readdirSync(dir)) {
    const abs = resolve(dir, name);
    if (statSync(abs).isDirectory()) { walkJson(abs); continue; }
    if (!name.startsWith('loaded-') || !name.endsWith('.json')) continue;
    const urls = JSON.parse(readFileSync(abs, 'utf8'));
    if (!Array.isArray(urls)) continue;
    for (const url of urls) {
      const p = fromFileUrl(url);
      if (p) addSource(p);
    }
  }
}
walkJson(loadedDir);

const sources = [...sourceSet.keys()].sort().map((path) => ({ path, ...sha256(sourceSet.get(path)) }));
const inputs = inputPaths.filter((p) => existsSync(resolve(p))).map((p) => ({ path: p, ...sha256(resolve(p)) }));

const outputs = [];
function walkOut(dir) {
  for (const name of readdirSync(dir)) {
    const abs = resolve(dir, name);
    if (statSync(abs).isDirectory()) { walkOut(abs); continue; }
    const path = rel(abs);
    if (path === 'work/evidence-manifest.json') continue;
    if (path.startsWith('work/scripts/')) continue;
    outputs.push({ path, ...sha256(abs) });
  }
}
walkOut(resolve('work'));
const result = resolve('work/result.md');
if (!outputs.some((o) => o.path === 'work/result.md')) outputs.push({ path: 'work/result.md', ...sha256(result) });
outputs.sort((a, b) => a.path.localeCompare(b.path));

const brief = sha256(resolve('brief.md'));
const manifest = {
  task: 'T42',
  brief_sha256: brief.sha256,
  inputs,
  sources,
  outputs,
  commands: [
    'tools\\bin\\run-ghidra.cmd -postScript OM3ConsumerRefs.java work\\out\\ghidra-consumer.txt -log work\\out\\ghidra-consumer.log',
    'node26 work/scripts/probe.mjs stock b1',
    'node26 work/scripts/probe.mjs stock b2',
    'node26 work/scripts/digest.mjs b1',
    'node26 work/scripts/digest.mjs b2',
    'node26 work/scripts/probe.mjs skip cand b1',
    'node26 work/scripts/probe.mjs skip cand b2',
    'node26 work/scripts/probe.mjs skip stock b1',
    'node26 work/scripts/probe.mjs skip stock b2',
    'node26 work/scripts/probe.mjs link b1',
    'node26 work/scripts/probe.mjs link b2',
    'node26 work/scripts/probe.mjs cedge b1',
    'node26 work/scripts/hash-manifest.mjs',
  ],
  tool_versions: {
    node26: 'v26.12.1',
    ghidra: '12.2 PUBLIC',
    java: 'JDK used by tools/bin/run-ghidra.cmd (log: ghidra_12.2_PUBLIC)',
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('sources', sources.length, 'inputs', inputs.length, 'outputs', outputs.length);
