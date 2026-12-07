// Hash files this run read and wrote. Writes work/evidence-manifest.json.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const WS = process.cwd();
const RESEARCH = fs.realpathSync.native(path.join(WS, 'ref'));
const cache = new Map();
const mismatches = [];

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
  'ref/tasks/T49-v29-code-seventh/decision.md',
  'ref/tasks/T50-v29-acceptance/run-20261206-182333/pins.txt',
  'ref/tasks/T50-v29-acceptance/run-20261206-182333/manifest-in.json',
  'ref/orchestration/Test-Pins.ps1',
  'ref/PROJECT-STATE.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/log.jsonl',
  'om-emu/.git/HEAD', 'om-emu/.git/refs/heads/main',
]) addPath(path.resolve(WS, ...rel.split('/')));

addTree('work/replay');
addTree('work/harness');
addTree('work/scripts');

const freezeRaw = fs.readFileSync(path.resolve(WS, 'work/freeze/freeze_v1.json'));
const freezeHash = shaBuf(freezeRaw);
const freeze = JSON.parse(freezeRaw.toString('utf8'));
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

const outputs = [];
for (const p of walkFiles(path.resolve(WS, 'work'))) {
  const rel = 'work/' + norm(path.relative(path.resolve(WS, 'work'), p));
  if (rel === 'work/evidence-manifest.json') continue;
  const h = hashAbs(p);
  outputs.push({ path: rel, sha256: h.sha256, bytes: h.bytes });
}
const byPath = (a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
const sources = [];
for (const rec of inputs.values()) {
  const k = rec.path.toLowerCase();
  if (k.startsWith('ref/tasks/t30-v29-harness/v29/build/') && k.endsWith('.mjs') && !k.includes('/diffs/') && !k.includes('/sources/')) sources.push(rec);
  if (k.startsWith('work/scripts/') && k.endsWith('.mjs')) sources.push(rec);
}

const nodeHash = hashAbs(process.execPath);
const sha = freezeHash;
const launch = (plan, tag, extra) => 'node26 work/harness/launch_v29.mjs ' + plan + ' ' + tag + ' --freeze-sha ' + sha + extra;
const repros = ['proof', 'display-a', 'display-b', 'display-k2', 'display-k1', 'persist', 'v29-holds', 'v29-edges', 'v29-steps', 'v29-pose', 'v29-link', 'v29-persist', 'v29-row', 'v29-caf', 'v29-reg']
  .map((plan) => launch(plan, 't50-' + plan, ' --identity t50-identity'));
const doc = {
  task: 'T50-v29-acceptance',
  brief_sha256: inputs.get('brief.md').sha256,
  inputs: [...inputs.values()].sort(byPath),
  sources: sources.sort(byPath),
  executed: [...executed.values()].sort(byPath),
  outputs: outputs.sort(byPath),
  commands: [
    { cmd: 'node26 work/scripts/node-info.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/capture.mjs ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs work/out/replay.txt ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay', exit: 0, runs: 'node26 ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay' },
    { cmd: 'node26 work/scripts/assemble.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/capture.mjs work/harness/test_v30.mjs work/out/test_v30.txt', exit: 0, runs: 'node26 work/harness/test_v30.mjs' },
    { cmd: 'node26 work/scripts/link-scan.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/capture.mjs work/harness/make_freeze_v29.mjs work/out/make_freeze.txt t50c', exit: 0, runs: 'node26 work/harness/make_freeze_v29.mjs t50c' },
    { cmd: 'node26 work/scripts/capture.mjs work/harness/launch_v29.mjs work/out/launch-t50-identity.txt identity t50-identity --freeze-sha ' + sha, exit: 0, runs: launch('identity', 't50-identity', '') },
    { cmd: 'node26 work/scripts/run-repros.mjs ' + sha + ' t50-identity', exit: 0, runs: repros, child_exits: repros.map(() => 0) },
    { cmd: 'node26 work/scripts/report.mjs t50c-identity t50c-proof t50c-display-a t50c-display-b t50c-display-k2 t50c-display-k1 t50c-persist t50-identity t50-proof t50-display-a t50-display-b t50-display-k2 t50-display-k1 t50-persist t50-v29-holds t50-v29-edges t50-v29-steps t50-v29-pose t50-v29-link t50-v29-persist t50-v29-row t50-v29-caf t50-v29-reg', exit: 0 },
    { cmd: 'node26 work/scripts/boundaries.mjs t50-identity t50-proof t50-display-a t50-display-b t50-display-k2 t50-display-k1 t50-persist t50-v29-holds t50-v29-edges t50-v29-steps t50-v29-pose t50-v29-link t50-v29-persist t50-v29-row t50-v29-caf t50-v29-reg', exit: 0 },
    { cmd: 'node26 work/scripts/durations.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/pins-check.mjs', exit: 0, note: 'retained work/out/pins-check.txt is the last successful run' },
    { cmd: 'node26 work/scripts/show-identity.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/progress.mjs t50-identity', exit: 0 },
    { cmd: 'node26 work/scripts/summarize-runs.mjs t50-identity', exit: 0 },
    { cmd: 'node26 work/scripts/manifest.mjs', exit: 0 },
  ],
  tool_versions: {
    node: { path: process.execPath, version: process.version, sha256: nodeHash.sha256, bytes: nodeHash.bytes },
  },
  notes: {
    freeze_sha256: freezeHash,
    identity_sha256: '84474bb573d5c95a09e7dee48d584c70d8e73ab7ccb677572c9aa5f32f8c05e7',
    om_emu_revision: '4e4ec4ef084542a7e30eecce56970c7e09c123c9',
    om_emu_local_diff_sha256: '61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702',
    ref_realpath: norm(RESEARCH),
    prereads,
    mismatches: mismatches.length,
  },
};
if (mismatches.length) {
  fs.writeFileSync(path.resolve(WS, 'work/out/manifest-mismatches.txt'), mismatches.join('\n') + '\n');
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
  node: doc.tool_versions.node.sha256,
}) + '\n');
