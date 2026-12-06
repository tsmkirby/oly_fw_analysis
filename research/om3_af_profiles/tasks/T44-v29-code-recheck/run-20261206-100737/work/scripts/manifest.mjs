// Build work/evidence-manifest.json after result.md exists. Hashes files this run read and wrote.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const research = fs.realpathSync.native(path.join(root, 'ref'));
const slash = (p) => p.split(path.sep).join('/');

function shaFile(p) {
  const b = fs.readFileSync(p);
  return { sha256: createHash('sha256').update(b).digest('hex'), bytes: b.length };
}
function logical(abs) {
  const c = path.resolve(abs);
  const ws = fs.realpathSync.native(root);
  const key = (s) => s.replace(/\\/g, '/').toLowerCase();
  if (key(c).startsWith(key(research) + '/')) return 'ref/' + slash(path.relative(research, c));
  if (key(c).startsWith(key(ws) + '/')) return slash(path.relative(ws, c));
  return slash(c);
}

const resultPath = path.join(root, 'work', 'result.md');
const brief = shaFile(path.join(root, 'brief.md'));
let result = fs.readFileSync(resultPath, 'utf8');
if (!result.includes('BRIEF_SHA256')) throw new Error('result.md has no brief placeholder');
result = result.split('BRIEF_SHA256').join(brief.sha256);
fs.writeFileSync(resultPath, result);

const inputs = new Map();
function add(p, rec) {
  const prev = inputs.get(p);
  if (prev && (prev.sha256 !== rec.sha256 || prev.bytes !== rec.bytes)) {
    throw new Error('hash conflict ' + p + ' ' + prev.sha256 + ' vs ' + rec.sha256);
  }
  inputs.set(p, { path: p, sha256: rec.sha256, bytes: rec.bytes });
}
function addAbs(abs) {
  const rec = shaFile(abs);
  add(logical(abs), rec);
}

const named = [
  'brief.md', 'TASK.md', 'review-brief.md', 'templates/result.md',
  'ref/tasks/T43-v29-code-check/decision.md',
  'ref/tasks/T30-v29-harness/v29/PLAN.md',
  'ref/tasks/T30-v29-harness/v29/build/BUILD.md',
  'ref/tasks/T30-v29-harness/v29/build/SHA256SUMS',
  'ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs',
  'ref/tasks/T30-v29-harness/dev/w1-launch/README.txt',
  'ref/tasks/T30-v29-harness/dev/w2-launch/README.txt',
  'tools/bin/node26.cmd',
  'om-emu/.git/HEAD',
  'om-emu/.git/refs/heads/main',
];
for (const rel of named) addAbs(path.join(root, rel));

const build = path.join(root, 'ref/tasks/T30-v29-harness/v29/build');
const sealed = path.join(root, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const derived = [
  ['codec_v4', 'codec_v3'], ['afon_hooks_v15', 'afon_hooks_v14'], ['session_v6', 'session_v5'],
  ['relations_t29_v1', 'relations_t15_v10'], ['plan_v16', 'plan_v15'], ['gate_v17', 'gate_v16'],
  ['exec_v23', 'exec_v22'], ['real_v25', 'real_v24'], ['fake_v19', 'fake_v18'],
  ['run_v29', 'run_v28'], ['launch_v29', 'launch_v28'], ['exitcheck_v29', 'exitcheck_v28'],
  ['make_freeze_v29', 'make_freeze_v28'],
];
for (const [name, parent] of derived) {
  addAbs(path.join(build, 'diffs', name + '.diff'));
  addAbs(path.join(sealed, parent + '.mjs'));
  addAbs(path.join(build, name + '.mjs'));
}
for (const name of ['grid_v29', 'relations_v29_v1', 'v29_fixtures', 'test_v30']) {
  addAbs(path.join(build, 'sources', name + '.mjs'));
  addAbs(path.join(build, name + '.mjs'));
}
addAbs(path.join(build, 'sources', 'SHA256SUMS'));
addAbs(path.join(build, 'diffs', 'SHA256SUMS'));

const freeze = JSON.parse(fs.readFileSync(path.join(root, 'work/freeze/freeze_v1.json'), 'utf8'));
for (const f of freeze.files) add(f.path, { sha256: f.sha256, bytes: f.bytes });

const executed = new Map();
function addExec(abs, rec) {
  const p = logical(abs);
  const prev = executed.get(p);
  if (prev && prev.sha256 !== rec.sha256) throw new Error('exec hash conflict ' + p);
  executed.set(p, { path: p, sha256: rec.sha256, bytes: rec.bytes });
}
const loadLog = path.join(root, 'work/out/loads-test.jsonl');
for (const line of fs.readFileSync(loadLog, 'utf8').trim().split(/\n/)) {
  const r = JSON.parse(line);
  if (r.error) throw new Error('load error ' + r.url);
  addExec(r.path, r);
  add(logical(r.path), { sha256: r.sha256, bytes: r.bytes });
}
const invTags = ['t44f-identity', 't44f-persist', 't44f-proof', 't44-identity', 't44-persist', 't44-proof'];
for (const tag of invTags) {
  const inv = path.join(root, 'work/out', tag, 'inventory.jsonl');
  for (const line of fs.readFileSync(inv, 'utf8').trim().split(/\n/)) {
    const r = JSON.parse(line);
    if (!r.sha256 || !r.path) continue;
    if (r.kind === 'load' || r.kind === 'read' || r.kind === 'preread') {
      add(logical(r.path), { sha256: r.sha256, bytes: r.bytes });
      if (r.kind === 'load') addExec(r.path, r);
    }
  }
}

const runtime = shaFile(process.execPath);
add(logical(process.execPath), runtime);

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isSymbolicLink()) throw new Error('link in work: ' + p);
    if (e.isDirectory()) walk(p, out);
    else if (e.isFile()) out.push(p);
    else throw new Error('not a file ' + p);
  }
}
const files = [];
walk(path.join(root, 'work'), files);
const outputs = [];
for (const p of files) {
  const rel = slash(path.relative(root, p));
  if (rel === 'work/evidence-manifest.json') continue;
  const rec = shaFile(p);
  outputs.push({ path: rel, sha256: rec.sha256, bytes: rec.bytes });
}
outputs.sort((a, b) => (a.path < b.path ? -1 : 1));

const manifest = {
  task: 'T44-v29-code-recheck',
  brief_sha256: brief.sha256,
  inputs: [...inputs.values()].sort((a, b) => (a.path < b.path ? -1 : 1)),
  sources: [
    'work/harness/plan_v16.mjs',
    'work/harness/relations_v29_v1.mjs',
    'work/harness/exec_v23.mjs',
    'work/harness/run_v29.mjs',
    'work/harness/launch_v29.mjs',
    'work/harness/exitcheck_v29.mjs',
    'work/harness/make_freeze_v29.mjs',
    'work/harness/test_v30.mjs',
    'work/scripts/static-w.mjs',
    'work/scripts/assemble.mjs',
    'work/scripts/register-loads.mjs',
    'work/scripts/load-hook.mjs',
  ].map((rel) => ({ path: rel, ...shaFile(path.join(root, rel)) })),
  executed: [...executed.values()].sort((a, b) => (a.path < b.path ? -1 : 1)),
  outputs,
  commands: [
    { cmd: 'node26 ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay', exit: 0, output: 'work/out/replay.txt' },
    { cmd: 'node26 work/scripts/assemble.mjs', exit: 0, output: 'work/out/assemble.txt' },
    { cmd: 'node26 work/harness/test_v30.mjs', exit: 0, output: 'work/out/test_v30.txt' },
    { cmd: 'node26 --import ./work/scripts/register-loads.mjs work/harness/test_v30.mjs', exit: 0, output: 'work/out/test_v30-traced.txt' },
    { cmd: 'node26 work/scripts/static-w.mjs', exit: 0, output: 'work/out/static.txt' },
    { cmd: 'node26 work/harness/make_freeze_v29.mjs t44', exit: 0, output: 'work/out/make_freeze.txt' },
    { cmd: 'node26 work/harness/launch_v29.mjs identity t44f-identity --freeze-sha a84132fdebb4687c7876e987a78b143c888a1bdb2ef999e9793d2371c400ccf9 --fake', exit: 0, output: 'work/out/t44f-identity.launch/exit.json' },
    { cmd: 'node26 work/harness/launch_v29.mjs persist t44f-persist --freeze-sha a84132fdebb4687c7876e987a78b143c888a1bdb2ef999e9793d2371c400ccf9 --identity t44f-identity --fake', exit: 0, output: 'work/out/t44f-persist.launch/exit.json' },
    { cmd: 'node26 work/harness/launch_v29.mjs proof t44f-proof --freeze-sha a84132fdebb4687c7876e987a78b143c888a1bdb2ef999e9793d2371c400ccf9 --identity t44f-identity --fake', exit: 0, output: 'work/out/t44f-proof.launch/exit.json' },
    { cmd: 'node26 work/harness/launch_v29.mjs v29-row t44-refuse-row --fake', exit: 2, output: 'work/out/refusals.json' },
    { cmd: 'node26 work/harness/launch_v29.mjs v29-caf t44-refuse-caf --capture', exit: 2, output: 'work/out/refusals.json' },
  ],
  tool_versions: {
    node: process.version,
    node_path: process.execPath,
    node_sha256: runtime.sha256,
    node_bytes: runtime.bytes,
  },
};
const out = path.join(root, 'work/evidence-manifest.json');
fs.writeFileSync(out, JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write('brief ' + brief.sha256 + '\ninputs ' + manifest.inputs.length + '\nexecuted ' + manifest.executed.length + '\noutputs ' + outputs.length + '\n');
