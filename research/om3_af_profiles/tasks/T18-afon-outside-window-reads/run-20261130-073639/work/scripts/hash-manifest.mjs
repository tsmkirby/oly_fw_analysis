import { createHash } from 'node:crypto';
import { createReadStream, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = resolve('.');
function rel(p) { return relative(root, p).replaceAll('\\', '/'); }
function sha(p) {
  return new Promise((done, reject) => {
    const h = createHash('sha256');
    const s = createReadStream(p);
    s.on('data', (b) => h.update(b));
    s.on('error', reject);
    s.on('end', () => done(h.digest('hex')));
  });
}
async function entry(p) {
  const st = statSync(p);
  return { path: rel(p), sha256: await sha(p), bytes: st.size };
}
function walk(dir, acc) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

const inputPaths = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
];
const sourcePaths = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/refresh_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/predicates_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs',
  'ref/tasks/T13d-display-proof/decision-run4.md',
  'ref/tasks/T8d-afon-target-record-reconcile/decision.md',
  'ref/tasks/T17-custom-zones-and-step/decision.md',
  'ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-writer-t8d2.txt',
  'ref/analysis/button-af/readiness/t14-stock-afon-vs-halfpress/out/call-graph.md',
  'ref/analysis/button-af/readiness/live-access-audit1/live-access-audit.txt',
  'ref/analysis/button-af/readiness/t5-afon-button-handoff/out/disasm-home-k1.txt',
  'ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv',
  'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
  'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/ref-k1e-a.json',
];
const outputs = walk(resolve('work'), []).filter((p) => !p.endsWith('evidence-manifest.json'));
outputs.sort();
const [inputs, sources, outs] = await Promise.all([
  Promise.all(inputPaths.map((p) => entry(resolve(p)))),
  Promise.all(sourcePaths.map(async (p) => {
    const e = await entry(resolve(p));
    return { path: e.path, sha256: e.sha256 };
  })),
  Promise.all(outputs.map((p) => entry(p))),
]);
const brief = sources.find((s) => s.path === 'brief.md');
let node = '';
try { node = execFileSync('cmd', ['/c', 'node26', '-v'], { encoding: 'utf8' }).trim(); } catch { node = 'unknown'; }
const manifest = {
  task: 'T18',
  brief_sha256: brief.sha256,
  inputs,
  sources,
  outputs: outs,
  commands: [
    'node26 work/scripts/t18.mjs --dry 00',
    'node26 work/scripts/t18.mjs --dry 00b',
    'node26 work/scripts/t18.mjs disp 01',
    'node26 work/scripts/t18.mjs trial 02',
    'node26 work/scripts/t18.mjs trial 03 resume',
    'node26 work/scripts/callscan.mjs',
    'node26 work/scripts/caller2.mjs',
  ],
  tool_versions: { node26: node, ghidra: 'not used' },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write('outputs ' + outs.length + ' brief ' + brief.sha256.slice(0, 12) + '\n');
