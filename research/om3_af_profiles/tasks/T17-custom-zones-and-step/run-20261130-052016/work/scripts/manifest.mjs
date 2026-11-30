import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve('.');
function sha(path) {
  const b = readFileSync(path);
  return { sha256: createHash('sha256').update(b).digest('hex'), bytes: b.length };
}
function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
}
const files = [];
walk(resolve('work'), files);
const outputs = files
  .filter((p) => !p.endsWith('evidence-manifest.json'))
  .sort()
  .map((p) => {
    const h = sha(p);
    return { path: relative(root, p).replaceAll('\\', '/'), sha256: h.sha256, bytes: h.bytes };
  });
const listed = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'ref/tasks/T15n-editor-5871-source/decision.md',
  'ref/tasks/T15m-custom-editor-move/decision.md',
  'ref/tasks/T15-afon-persistence-stage/decision-close.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/gate_v16.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs',
  'ref/analysis/button-af/FEATURE-SPEC.md',
  'ref/analysis/review/setting-name-candidates.json',
  'ref/tasks/T8-afon-integrated-acceptance/run-20261119-132229/work/out/overlay-combined-t8.csv',
  'ref/tasks/T8d-afon-target-record-reconcile/decision.md',
  'ref/tasks/T15c-afon-editor-cursor-cells/decision.md',
  'ref/tasks/T15n-editor-5871-source/run-20261129-051350/work/out/source.md',
  'ref/tasks/T15n-editor-5871-source/run-20261129-051350/work/scripts/static.mjs',
  'ref/tasks/T15n-editor-5871-source/run-20261129-051350/work/scripts/trace.mjs',
  'ref/tasks/T3m-afon-editor-state-leak/run-20261119-112342/work/out/design.md',
  'ref/tasks/T17-custom-zones-and-step/run-20261130-050549-review/review.md',
];
const hashed = listed.map((p) => ({ path: p, ...sha(resolve(p)) }));
const inputs = hashed.filter((h) => h.path.startsWith('inputs/'));
const sources = hashed.filter((h) => !h.path.startsWith('inputs/'));
const brief = sha(resolve('brief.md'));
let nodeVer = '';
try { nodeVer = execFileSync('cmd', ['/c', 'node26 -v'], { encoding: 'utf8' }).trim(); } catch (e) { nodeVer = String(e.message || e); }
const manifest = {
  task: 'T17-custom-zones-and-step',
  brief_sha256: brief.sha256,
  inputs,
  sources,
  outputs,
  commands: [
    'cmd /c work\\out\\cmd\\run-00.cmd',
    'cmd /c work\\out\\cmd\\run-01.cmd',
    'cmd /c work\\out\\cmd\\run-02.cmd',
    'cmd /c work\\out\\cmd\\run-03.cmd',
    'cmd /c work\\out\\cmd\\run-04.cmd',
    'cmd /c work\\out\\r2\\cmd\\run-00.cmd',
    'cmd /c work\\out\\r2\\cmd\\run-01.cmd',
    'cmd /c work\\out\\r2\\cmd\\run-05.cmd',
    'cmd /c work\\out\\r2\\cmd\\run-02.cmd',
    'cmd /c work\\out\\r2\\cmd\\run-06.cmd',
    'cmd /c work\\out\\r2\\cmd\\run-03.cmd',
    'cmd /c work\\out\\r2\\cmd\\run-04.cmd',
    'node26 work/scripts/digest.mjs',
    'node26 work/scripts/manifest.mjs',
  ],
  tool_versions: { node26: nodeVer },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('outputs ' + outputs.length + ' brief ' + brief.sha256.slice(0, 16) + ' node ' + nodeVer);
