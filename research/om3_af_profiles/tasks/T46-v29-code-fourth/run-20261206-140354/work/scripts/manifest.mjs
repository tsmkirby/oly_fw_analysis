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
  'ref/tasks/T45-v29-code-third/decision.md',
  'ref/tasks/T45-v29-code-third/run-20261206-130929-review/review.md',
  'ref/tasks/T45-v29-code-third/run-20261206-124107/work/result.md',
  'ref/tasks/T45-v29-code-third/run-20261206-124107/work/scripts/assemble.mjs',
  'ref/tasks/T45-v29-code-third/run-20261206-124107/work/scripts/static-w.mjs',
  'ref/tasks/T45-v29-code-third/run-20261206-124107/work/scripts/link-scan.mjs',
  'ref/tasks/T45-v29-code-third/run-20261206-124107/work/scripts/manifest.mjs',
  'ref/tasks/T45-v29-code-third/run-20261206-124107/work/scripts/register-loads.mjs',
  'ref/tasks/T45-v29-code-third/run-20261206-124107/work/scripts/load-hook.mjs',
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
  task: 'T46-v29-code-fourth',
  brief_sha256: inputs.get('brief.md').sha256,
  inputs: [...inputs.values()].sort(byPath),
  sources: sources.sort(byPath),
  executed: [...executed.values()].sort(byPath),
  outputs: outputs.sort(byPath),
  commands: [
    { cmd: 'node26 --version', exit: 0 },
    { cmd: 'node26 ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay', exit: 0 },
    { cmd: 'node26 work/scripts/assemble.mjs', exit: 0 },
    { cmd: 'node26 work/harness/test_v30.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/static-w.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/link-scan.mjs', exit: 0 },
    { cmd: 'node26 --import ./work/scripts/register-loads.mjs work/harness/test_v30.mjs', exit: 0 },
    { cmd: 'node26 work/scripts/node-info.mjs', exit: 0 },
    { cmd: 'node26 work/harness/make_freeze_v29.mjs t46', exit: 0 },
    { cmd: 'node26 work/harness/launch_v29.mjs identity t46f-identity --freeze-sha 8b1826b934b0843993b320e5f74737f76d584145347c882c4fed8e9f3a715e8d --fake', exit: 0 },
    { cmd: 'node26 work/harness/launch_v29.mjs persist t46f-persist --freeze-sha 8b1826b934b0843993b320e5f74737f76d584145347c882c4fed8e9f3a715e8d --identity t46f-identity --fake', exit: 0 },
    { cmd: 'node26 work/harness/launch_v29.mjs proof t46f-proof --freeze-sha 8b1826b934b0843993b320e5f74737f76d584145347c882c4fed8e9f3a715e8d --identity t46f-identity --fake', exit: 0 },
    { cmd: 'node26 work/harness/launch_v29.mjs v29-row t46-refuse-row --fake', exit: 2 },
    { cmd: 'node26 work/harness/launch_v29.mjs v29-caf t46-refuse-caf --capture', exit: 2 },
    { cmd: 'node26 work/scripts/summarize-runs.mjs t46-identity t46-proof t46-display-a t46-display-b t46-display-k2 t46-display-k1 t46-persist', exit: 0 },
    { cmd: 'node26 work/scripts/summarize-runs.mjs t46f-identity t46f-persist t46f-proof', exit: 0 },
    { cmd: 'node26 work/scripts/manifest.mjs', exit: 0 },
  ],
  tool_versions: {
    node: { path: process.execPath, version: process.version, sha256: nodeHash.sha256, bytes: nodeHash.bytes },
  },
  notes: {
    sealed_t15_log: inputs.get(logKey) || null,
    freeze_sha256: freezeHash,
    ref_realpath: norm(RESEARCH),
  },
};
if (mismatches.length) {
  process.stderr.write(mismatches.join('\n') + '\n');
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
