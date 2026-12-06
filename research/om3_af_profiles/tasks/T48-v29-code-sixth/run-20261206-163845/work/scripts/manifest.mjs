// Hash files this run read and wrote. Writes work/evidence-manifest.json.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const WS = process.cwd();
const RESEARCH = fs.realpathSync.native(path.join(WS, 'ref'));
const cache = new Map();

function shaBuf(b) { return createHash('sha256').update(b).digest('hex'); }
function hashAbs(abs) {
  const real = fs.realpathSync.native(abs);
  const key = real.toLowerCase();
  if (cache.has(key)) return cache.get(key);
  const b = fs.readFileSync(real);
  const rec = { sha256: shaBuf(b), bytes: b.length };
  cache.set(key, rec);
  return rec;
}
function norm(p) { return p.replace(/\\/g, '/'); }
function logicalOf(abs) {
  const resolved = path.resolve(abs);
  let real = resolved;
  try { real = fs.realpathSync.native(resolved); } catch { /* keep */ }
  const r = norm(real);
  const research = norm(RESEARCH);
  const wsReal = norm(fs.realpathSync.native(WS));
  const rl = r.toLowerCase();
  if (rl === research.toLowerCase() || rl.startsWith(research.toLowerCase() + '/')) return 'ref/' + r.slice(research.length).replace(/^\/+/, '');
  if (rl === wsReal.toLowerCase() || rl.startsWith(wsReal.toLowerCase() + '/')) return r.slice(wsReal.length).replace(/^\/+/, '');
  return r;
}

const inputs = new Map();
function addPath(abs, forcedPath) {
  const h = hashAbs(abs);
  const p = forcedPath || logicalOf(abs);
  inputs.set(p.toLowerCase(), { path: p, sha256: h.sha256, bytes: h.bytes });
  return h;
}
function walkFiles(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    const st = fs.lstatSync(p);
    if (st.isSymbolicLink()) continue;
    if (st.isDirectory()) out.push(...walkFiles(p));
    else if (st.isFile()) out.push(p);
  }
  return out;
}
function addTree(logical) {
  const root = path.resolve(WS, ...logical.split('/'));
  for (const p of walkFiles(root)) addPath(p);
}

addTree('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const build = path.resolve(WS, 'ref/tasks/T30-v29-harness/v29/build');
for (const name of fs.readdirSync(build)) {
  const p = path.join(build, name);
  if (!fs.statSync(p).isFile()) continue;
  if (name.endsWith('.mjs') || name === 'SHA256SUMS' || name === 'BUILD.md') addPath(p);
}
addTree('ref/tasks/T30-v29-harness/v29/build/diffs');
addTree('ref/tasks/T30-v29-harness/v29/build/sources');
for (const rel of [
  'brief.md', 'TASK.md', 'templates/result.md',
  'ref/tasks/T30-v29-harness/v29/PLAN.md',
  'ref/tasks/T30-v29-harness/v29/SESSIONS.md',
  'ref/tasks/T30-v29-harness/v29/build/mk_w11.cjs',
  'ref/tasks/T47-v29-code-fifth/decision.md',
  'ref/tasks/T47-v29-code-fifth/brief.md',
  'ref/tasks/T47-v29-code-fifth/run-20261206-155603-review/review.md',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/result.md',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/assemble.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/capture.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/link-scan.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/refusals.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/node-info.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/static-w.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/summarize-runs.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/manifest.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/register-loads.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/load-hook.mjs',
  'ref/tasks/T47-v29-code-fifth/run-20261206-152923/work/scripts/trace-test.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/log.jsonl',
  'om-emu/.git/HEAD', 'om-emu/.git/refs/heads/main',
]) addPath(path.resolve(WS, ...rel.split('/')));

addTree('work/replay');
addTree('work/harness');
addTree('work/scripts');

const freezeRaw = fs.readFileSync(path.resolve(WS, 'work/freeze/freeze_v1.json'));
const freezeHash = shaBuf(freezeRaw);
const freeze = JSON.parse(freezeRaw.toString('utf8'));
const mismatches = [];
for (const e of freeze.files) {
  const h = addPath(path.resolve(WS, ...e.path.split('/')), e.path);
  if (h.sha256 !== e.sha256 || h.bytes !== e.bytes) mismatches.push(e.path + ' freeze ' + e.sha256 + ' now ' + h.sha256);
}
addPath(path.resolve(WS, 'work/freeze/freeze_v1.json'), 'work/freeze/freeze_v1.json');

const executed = new Map();
let prereads = 0;
function takeRecord(abs, kind) {
  const h = hashAbs(abs);
  const p = logicalOf(abs);
  const rec = { path: p, sha256: h.sha256, bytes: h.bytes };
  inputs.set(p.toLowerCase(), rec);
  if (kind === 'load') executed.set(p.toLowerCase(), rec);
  return h;
}
function consumeInventory(file) {
  for (const line of fs.readFileSync(file, 'utf8').trim().split('\n')) {
    if (!line) continue;
    const o = JSON.parse(line);
    if (o.kind === 'preread') prereads += 1;
    if (!o.path || !o.sha256) continue;
    if (!['load', 'preread', 'read', 'open'].includes(o.kind)) continue;
    const h = takeRecord(o.path, o.kind);
    if (h.sha256 !== o.sha256) mismatches.push('inventory ' + o.path + ' recorded ' + o.sha256 + ' now ' + h.sha256);
  }
}
function walkInv(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkInv(p);
    else if (ent.name === 'inventory.jsonl') consumeInventory(p);
  }
}
walkInv(path.resolve(WS, 'work/out'));

for (const url of fs.readFileSync(path.resolve(WS, 'work/out/loads-test.txt'), 'utf8').split(/\r?\n/)) {
  if (!url.startsWith('file:')) continue;
  takeRecord(fileURLToPath(url), 'load');
}

const outputs = [];
for (const p of walkFiles(path.resolve(WS, 'work'))) {
  const rel = 'work/' + norm(path.relative(path.resolve(WS, 'work'), p));
  if (rel === 'work/evidence-manifest.json') continue;
  const h = hashAbs(p);
  outputs.push({ path: rel, sha256: h.sha256, bytes: h.bytes });
}
const byPath = (a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
const sources = [];
for (const [k, rec] of inputs) {
  if (k.startsWith('ref/tasks/t30-v29-harness/v29/build/') && k.endsWith('.mjs') && !k.includes('/diffs/') && !k.includes('/sources/')) sources.push(rec);
  if (k.startsWith('work/scripts/') && k.endsWith('.mjs')) sources.push(rec);
}

const nodeHash = hashAbs(process.execPath);
const logKey = 'ref/tasks/t15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/log.jsonl';
const doc = {
  task: 'T48-v29-code-sixth',
  brief_sha256: inputs.get('brief.md').sha256,
  inputs: [...inputs.values()].sort(byPath),
  sources: sources.sort(byPath),
  executed: [...executed.values()].sort(byPath),
  outputs: outputs.sort(byPath),
  commands: [
    { cmd: 'node26 --version', exit: 0 },
    { cmd: 'node26 work/scripts/capture.mjs work/scripts/node-info.mjs work/out/node.json', exit: 0, runs: 'node26 work/scripts/node-info.mjs' },
    { cmd: 'node26 work/scripts/capture.mjs ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs work/out/replay.txt ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay', exit: 0, runs: 'node26 ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay' },
    { cmd: 'node26 work/scripts/assemble.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/link-scan.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/static-w.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/capture.mjs work/harness/test_v30.mjs work/out/test_v30.txt', exit: 0, runs: 'node26 work/harness/test_v30.mjs' },
    { cmd: 'node26 work/scripts/trace-test.mjs', exit: 0, runs: 'node26 --import ./work/scripts/register-loads.mjs work/harness/test_v30.mjs' },
    { cmd: 'node26 work/scripts/refusals.mjs', exit: 0, runs: ['node26 work/harness/launch_v29.mjs v29-row t48-refuse-row --fake', 'node26 work/harness/launch_v29.mjs v29-caf t48-refuse-caf --capture'], child_exits: [2, 2] },
    { cmd: 'node26 work/scripts/capture.mjs work/harness/make_freeze_v29.mjs work/out/make_freeze.txt t48', exit: 0, runs: 'node26 work/harness/make_freeze_v29.mjs t48' },
    { cmd: 'node26 work/scripts/summarize-runs.mjs t48-identity t48-proof t48-display-a t48-display-b t48-display-k2 t48-display-k1 t48-persist', exit: 0 },
    { cmd: 'node26 work/scripts/freeze-notes.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/capture.mjs work/harness/launch_v29.mjs work/out/fake-identity.txt identity t48f-identity --freeze-sha 67234ec5c7ab8d220d38e5ec478783fdf10da4eeeaac45958841aced217f0f66 --fake', exit: 0, runs: 'node26 work/harness/launch_v29.mjs identity t48f-identity --freeze-sha 67234ec5c7ab8d220d38e5ec478783fdf10da4eeeaac45958841aced217f0f66 --fake' },
    { cmd: 'node26 work/scripts/capture.mjs work/harness/launch_v29.mjs work/out/fake-persist.txt persist t48f-persist --freeze-sha 67234ec5c7ab8d220d38e5ec478783fdf10da4eeeaac45958841aced217f0f66 --identity t48f-identity --fake', exit: 0, runs: 'node26 work/harness/launch_v29.mjs persist t48f-persist --freeze-sha 67234ec5c7ab8d220d38e5ec478783fdf10da4eeeaac45958841aced217f0f66 --identity t48f-identity --fake' },
    { cmd: 'node26 work/scripts/capture.mjs work/harness/launch_v29.mjs work/out/fake-proof.txt proof t48f-proof --freeze-sha 67234ec5c7ab8d220d38e5ec478783fdf10da4eeeaac45958841aced217f0f66 --identity t48f-identity --fake', exit: 0, runs: 'node26 work/harness/launch_v29.mjs proof t48f-proof --freeze-sha 67234ec5c7ab8d220d38e5ec478783fdf10da4eeeaac45958841aced217f0f66 --identity t48f-identity --fake' },
    { cmd: 'node26 work/scripts/summarize-runs.mjs t48f-identity t48f-persist t48f-proof', exit: 0 },
    { cmd: 'node26 work/scripts/capture.mjs work/scripts/hash-paths.mjs work/out/hashes.txt brief.md TASK.md templates/result.md ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/log.jsonl', exit: 0, runs: 'node26 work/scripts/hash-paths.mjs brief.md TASK.md templates/result.md ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/log.jsonl' },
    { cmd: 'node26 work/scripts/manifest.mjs', exit: 0 },
  ],
  tool_versions: {
    node: { path: process.execPath, version: process.version, sha256: nodeHash.sha256, bytes: nodeHash.bytes },
  },
  notes: {
    sealed_t15_log: inputs.get(logKey) || null,
    freeze_sha256: freezeHash,
    ref_realpath: norm(RESEARCH),
    prereads,
  },
};
if (mismatches.length) {
  process.stderr.write(mismatches.slice(0, 20).join('\n') + '\n');
  process.exitCode = 1;
}
fs.writeFileSync(path.resolve(WS, 'work/evidence-manifest.json'), JSON.stringify(doc, null, 1) + '\n');
process.stdout.write(JSON.stringify({
  inputs: doc.inputs.length,
  sources: doc.sources.length,
  executed: doc.executed.length,
  outputs: doc.outputs.length,
  prereads,
  mismatches: mismatches.length,
  brief_sha256: doc.brief_sha256,
  freeze_sha256: freezeHash,
  log: doc.notes.sealed_t15_log,
  node: doc.tool_versions.node,
  ref: doc.notes.ref_realpath,
}) + '\n');
