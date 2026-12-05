import { createHash } from 'node:crypto';
import { createReadStream, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import { execSync } from 'node:child_process';

const root = resolve('.');
const rel = (p) => relative(root, p).replaceAll('\\', '/');

function sha256(path) {
  return new Promise((done, reject) => {
    const h = createHash('sha256');
    const s = createReadStream(path);
    s.on('error', reject);
    s.on('data', (b) => h.update(b));
    s.on('end', () => done(h.digest('hex')));
  });
}
async function entry(path) {
  const abs = resolve(path);
  const st = statSync(abs);
  return { path: rel(abs), sha256: await sha256(abs), bytes: st.size };
}

const inputPaths = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
];
const sourcePaths = [
  'TASK.md',
  'brief.md',
  'templates/result.md',
  'ref/external-research/README.md',
  'ref/external-research/DISCOVERY-REGISTER.md',
  'ref/external-research/RESEARCH-GAPS.md',
  'ref/tasks/T30-v29-harness/v29/PLAN.md',
  'ref/analysis/button-af/FEATURE-SPEC.md',
  'ref/tasks/T1-page27-mapping/decision.md',
  'ref/tasks/T7-orientation-producer/decision.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/analysis/review/setting-name-candidates.json',
  'ref/scripts/om_emu_af_live_probe.mjs',
  'om-emu/emu/checks/lib/env.mjs',
  'om-emu/emu/src/lab/nav.mjs',
  'om-emu/emu/src/fw/models.mjs',
];

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = resolve(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const inputs = [];
for (const p of inputPaths) inputs.push(await entry(p));
const sources = [];
for (const p of sourcePaths) sources.push(await entry(p));
const outputs = [];
for (const p of [resolve('work/result.md'), ...walk(resolve('work/scripts')), ...walk(resolve('work/out'))]) {
  if (rel(p) === 'work/evidence-manifest.json') continue;
  outputs.push(await entry(p));
}
outputs.sort((a, b) => a.path.localeCompare(b.path));

const brief = sources.find((s) => s.path === 'brief.md');
const node = execSync('node26 -v', { encoding: 'utf8' }).trim();
const manifest = {
  task: 'T39',
  brief_sha256: brief.sha256,
  inputs,
  sources,
  outputs,
  commands: [
    'node26 work/scripts/static_cells.mjs',
    'node26 work/scripts/static_slots.mjs',
    'node26 work/scripts/static_lists.mjs',
    'node26 work/scripts/static_names.mjs',
    'node26 work/scripts/session_t39.mjs direct',
    'node26 work/scripts/session_t39.mjs menu',
    'node26 work/scripts/session_t39.mjs follow',
    'node26 work/scripts/session_t39.mjs both',
    'node26 work/scripts/diff_png.mjs',
    'node26 work/scripts/hash_manifest.mjs',
  ],
  tool_versions: { node26: node },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('brief', brief.sha256);
console.log('inputs', inputs.length, 'sources', sources.length, 'outputs', outputs.length);
console.log('node', node);
