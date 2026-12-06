// launch_v29 (v29, Opus 2026-12-06): run_v29, plan_v16, exitcheck_v29; the v29 plans. Otherwise launch_v28.
// launch_v28 (T15 v28): run_v28, exitcheck_v28. Otherwise launch_v27.
// launch_v27 (T15 v27): run_v27, exitcheck_v27. Otherwise launch_v26.
// launch_v26 (T15 v26): run_v26, plan_v15, exitcheck_v26. Otherwise launch_v25.
// launch_v25 (T15 v25): run_v25, plan_v14, exitcheck_v25. Otherwise launch_v24.
// launch_v24 (T15 v24): run_v24, plan_v13, exitcheck_v24. Otherwise launch_v23.
// launch_v23 (T15 v23): run_v23, plan_v12, exitcheck_v23. Otherwise launch_v22.
// launch_v22 (T15 v22): run_v22, plan_v11, exitcheck_v22. Otherwise launch_v21.
// launch_v21 (T15 v21): run_v21, plan_v10, exitcheck_v21. Otherwise launch_v20.
// launch_v20 (T15 v20): run_v20, plan_v9, exitcheck_v20. Otherwise launch_v19.
// launch_v19 (T15 v19): run_v19 and exitcheck_v19. Otherwise launch_v18.
// launch_v18 (T15 v18): run_v18, plan_v8, exitcheck_v18. Otherwise launch_v17.
// launch_v17 (T15 v17): run_v17, plan_v7, exitcheck_v17. Otherwise launch_v16.
// launch_v16 (T15 v16): run_v16, plan_v6, exitcheck_v16. Otherwise launch_v15.
// launch_v15 (T15 v15): run_v15, plan_v5, exitcheck_v15. Otherwise launch_v14.
// launch_v14 (T15 v14): run_v14, plan_v4, exitcheck_v14. Otherwise launch_v13.
// The only entry (design_v2 §2; design review corrections 3 and 4), v13 (T15: run_v13 with real_v10, plan_v3 and the persist plan). EMULATOR-ONLY harness.
//   node26 work/harness/launch_v29.mjs <plan> <tag> --freeze-sha <hex> [--identity <tag>] [--fake]
//   node26 work/harness/launch_v29.mjs <plan> <tag> --capture [--identity <tag>]      (fake-only freeze bootstrap)
// v4: runs run_v4 with plan_v2 (display preparation before instrumentation; run-results review run-20261120-231437-review).
// v3 (code review run-20261120-223058-review correction 2): the refusal directory work/out/_refusals is checked like
// work/out before a refusal record is written; if it is not a plain directory at its canonical place, the refusal
// goes to stderr only.
// v2 (code review run-20261120-221318-review): the canonical output root is verified before anything is written
// (correction 6); the freeze itself is a per-run extension input the child must consume (correction 2); the exit check
// requires the selected adapter's modules, every extension input consumed, and complete refresh records (correction 3).
// A run is valid only if work/out/<tag>.launch/exit.json has ok:true; a real proof needs mode "real" throughout.
// Capture mode runs the fake under broad bootstrap grants, records reads for make_freeze_v29.mjs, and always
// writes ok:false (it can never be a proof or an identity reference for a real or fake run).
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { NODE_VERSION, PLANS as PLANS_V1, RUNTIME_LOGICAL, outPaths, pathKey, sha256, slash, validateTag } from './common_v1.mjs';
const V29_REAL_ONLY = ['v29-holds', 'v29-edges', 'v29-steps', 'v29-pose', 'v29-link', 'v29-persist', 'v29-row', 'v29-caf', 'v29-reg'];
const PLANS = [...PLANS_V1, 'persist', ...['v29-holds', 'v29-edges', 'v29-steps', 'v29-pose', 'v29-link', 'v29-persist', 'v29-row', 'v29-caf', 'v29-reg']]; // T15, v29
import { checkCompletion, checkEntries, readInventory } from './exitcheck_v29.mjs';
import { allowedReads, loadFreeze, physicalOf, readGrants, reverify, verifyFreeze } from './freeze_v1.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WS = path.resolve(HERE, '..', '..');
const RESEARCH = 'C:/Dev/OM3-research';

let exitWritten = false;
let launchDir = null;
const record = { ok: false, valid: false, problems: [], start: new Date().toISOString() };

function writeExit() {
  if (exitWritten || !launchDir) return;
  exitWritten = true;
  record.end = new Date().toISOString();
  if (record.problems.length) record.ok = false;
  record.valid = record.ok === true && record.mode === 'real';
  fs.writeFileSync(path.join(launchDir, 'exit.json'), JSON.stringify(record, null, 2) + '\n');
}
process.on('exit', () => { if (!exitWritten && launchDir) { record.problems.push('launcher exited before completion'); writeExit(); } });
process.on('uncaughtException', (e) => { record.problems.push('launcher error: ' + String(e && e.stack ? e.stack : e)); writeExit(); process.exit(1); });

function parse(argv) {
  const pos = [];
  const opt = { fake: false, capture: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--fake') opt.fake = true;
    else if (a === '--capture') opt.capture = true;
    else if (a === '--freeze-sha' || a === '--identity' || a === '--workspace') opt[a.slice(2)] = argv[++i];
    else if (a.startsWith('--')) throw new Error('unknown option ' + a);
    else pos.push(a);
  }
  if (pos.length !== 2) throw new Error('usage: launch_v29.mjs <plan> <tag> --freeze-sha <hex> [--identity <tag>] [--fake] | --capture');
  return { plan: pos[0], tag: pos[1], ...opt };
}

function refuseExisting(paths, tag, why) {
  // Preserves the existing tag's evidence: nothing under <tag>/ or <tag>.launch/ is touched.
  if (!fs.existsSync(paths.refusals)) fs.mkdirSync(paths.refusals);
  const st = fs.lstatSync(paths.refusals);
  const want = path.join(fs.realpathSync.native(WS), 'work', 'out', '_refusals');
  if (st.isSymbolicLink() || !st.isDirectory() || pathKey(fs.realpathSync.native(paths.refusals)) !== pathKey(want)) {
    process.stderr.write('refused: ' + why + ' (work/out/_refusals is not a plain directory in the workspace; no record written)\n');
    process.exit(2);
  }
  const f = path.join(paths.refusals, tag + '-' + Date.now() + '.json');
  fs.writeFileSync(f, JSON.stringify({ tag, refused: why, at: new Date().toISOString() }, null, 2) + '\n');
  process.stderr.write('refused: ' + why + ' (' + slash(f) + ')\n');
  process.exit(2);
}

function hashFile(p) {
  const b = fs.readFileSync(p);
  return { bytes: b.length, sha256: sha256(b) };
}

function listOutputs(dir) {
  const out = [];
  const walk = (d, rel) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      const r = rel ? rel + '/' + e.name : e.name;
      if (e.isDirectory()) walk(p, r);
      else out.push({ path: r, ...hashFile(p) });
    }
  };
  walk(dir, '');
  return out.sort((a, b) => (a.path < b.path ? -1 : 1));
}

// work and work/out must be real directories at their canonical place: a junction there would redirect both the
// evidence and the child's write grant.
export function checkOutputRoot(ws) {
  const wsCanon = fs.realpathSync.native(ws);
  for (const rel of ['work', path.join('work', 'out')]) {
    const p = path.join(ws, rel);
    if (!fs.existsSync(p)) {
      if (rel === 'work') throw new Error('no work directory');
      fs.mkdirSync(p);
    }
    const st = fs.lstatSync(p);
    if (st.isSymbolicLink() || !st.isDirectory()) throw new Error(rel + ' is not a plain directory');
    if (pathKey(fs.realpathSync.native(p)) !== pathKey(path.join(wsCanon, rel))) throw new Error(rel + ' resolves outside the workspace: ' + fs.realpathSync.native(p));
  }
}

async function main() {
  const opt = parse(process.argv.slice(2));
  if (!PLANS.includes(opt.plan)) throw new Error('unknown plan ' + opt.plan);
  // v29 (T43 W1): a plan of v29 sessions only is real-only; fake and capture are refused before the child starts
  if ((opt.capture || opt.fake) && V29_REAL_ONLY.includes(opt.plan)) { process.stderr.write('refused: plan ' + opt.plan + ' is real-only (v29 sessions need the emulator records)\n'); process.exit(2); }
  validateTag(opt.tag);
  const paths = outPaths(WS, opt.tag);
  try { checkOutputRoot(WS); } catch (e) { process.stderr.write('refused: ' + e.message + '\n'); process.exit(2); }
  if (fs.existsSync(paths.child) || fs.existsSync(paths.launch)) refuseExisting(paths, opt.tag, 'tag exists');
  fs.mkdirSync(paths.outRoot, { recursive: true });
  try { fs.mkdirSync(paths.launch); } catch (e) { refuseExisting(paths, opt.tag, 'launch directory ' + e.code); }
  launchDir = paths.launch;
  fs.mkdirSync(paths.child);
  const wsCanon = fs.realpathSync.native(WS);
  for (const d of [paths.child, paths.launch]) {
    if (pathKey(fs.realpathSync.native(d)) !== pathKey(path.join(wsCanon, path.relative(WS, d)))) throw new Error('output directory resolves elsewhere: ' + d);
  }
  const mode = opt.capture ? 'capture' : (opt.fake ? 'fake' : 'real');
  Object.assign(record, { mode, plan: opt.plan, tag: opt.tag, identityTag: opt.identity || null });
  if (opt.capture && (opt.fake || opt['freeze-sha'])) throw new Error('--capture takes neither --fake nor --freeze-sha');

  // Runtime.
  if (process.version !== NODE_VERSION) record.problems.push('runtime version ' + process.version);
  const runtimeCanon = fs.realpathSync.native(physicalOf(WS, RUNTIME_LOGICAL));
  if (pathKey(fs.realpathSync.native(process.execPath)) !== pathKey(runtimeCanon)) record.problems.push('runtime path ' + process.execPath);
  const runtimeHash = hashFile(process.execPath);
  record.runtime = { path: slash(process.execPath), version: process.version, ...runtimeHash };

  // Freeze (real, fake) or bootstrap grants (capture).
  let freeze = null;
  let freezePhysical = null;
  let check = null;
  let reads;
  if (mode !== 'capture') {
    const loaded = loadFreeze(WS, opt['freeze-sha']);
    freeze = loaded.freeze;
    freezePhysical = loaded.physical;
    record.freezeSha = loaded.sha256;
    check = verifyFreeze(WS, freeze);
    record.problems.push(...check.problems.map((p) => 'freeze: ' + p));
    const rt = check.facts.get(freeze.runtime.path);
    if (!rt || rt.sha256 !== runtimeHash.sha256) record.problems.push('runtime sha256 not the frozen one');
  } else {
    record.freezeSha = null;
  }
  if (record.problems.length) return;

  const planFile = path.join(HERE, 'plan_v16.mjs');
  const planSha = sha256(fs.readFileSync(planFile));
  if (check && (!check.facts.get('work/harness/plan_v16.mjs') || check.facts.get('work/harness/plan_v16.mjs').sha256 !== planSha)) record.problems.push('plan module not frozen');
  record.planSha = planSha;

  // Per-run input extension: nonce and, for proof/display plans, the sealed identity files.
  const extension = [];
  const nonce = randomBytes(32).toString('hex');
  const noncePath = path.join(paths.launch, 'nonce');
  fs.writeFileSync(noncePath, nonce + '\n');
  const ext = (p, reason) => {
    const h = hashFile(p);
    extension.push({ logical: slash(path.relative(WS, p)), physical: p, canonical: fs.realpathSync.native(p), reason, ...h });
  };
  ext(noncePath, 'nonce');
  if (freezePhysical) ext(freezePhysical, 'freeze');
  let identityPaths = null;
  if (opt.plan !== 'identity') {
    if (!opt.identity) { record.problems.push('plan ' + opt.plan + ' needs --identity <tag>'); return; }
    const idPaths = outPaths(WS, opt.identity);
    const exitFile = path.join(idPaths.launch, 'exit.json');
    if (!fs.existsSync(exitFile)) { record.problems.push('identity exit record missing'); return; }
    const idExit = JSON.parse(fs.readFileSync(exitFile, 'utf8'));
    const want = mode === 'capture' ? idExit.captureComplete === true : idExit.ok === true;
    if (!want) record.problems.push('identity run ' + opt.identity + ' is not ok');
    if (idExit.mode !== mode) record.problems.push('identity mode ' + idExit.mode + ' != ' + mode);
    if (idExit.plan !== 'identity') record.problems.push('identity tag ran plan ' + idExit.plan);
    if (idExit.freezeSha !== record.freezeSha) record.problems.push('identity freeze differs');
    if (idExit.planSha !== planSha) record.problems.push('identity plan module differs');
    for (const name of ['identity.json', 'identity.seal.json']) {
      const listed = (idExit.outputs || []).find((o) => o.path === name);
      const p = path.join(idPaths.child, name);
      if (!listed || !fs.existsSync(p)) { record.problems.push('identity output ' + name + ' missing'); continue; }
      const h = hashFile(p);
      if (h.sha256 !== listed.sha256 || h.bytes !== listed.bytes) record.problems.push('identity output ' + name + ' changed since its run');
      ext(p, 'identity');
    }
    if (record.problems.length) return;
    const seal = JSON.parse(fs.readFileSync(path.join(idPaths.child, 'identity.seal.json'), 'utf8'));
    if (seal.sha256 !== hashFile(path.join(idPaths.child, 'identity.json')).sha256) record.problems.push('identity seal does not verify');
    identityPaths = { json: path.join(idPaths.child, 'identity.json'), seal: path.join(idPaths.child, 'identity.seal.json') };
  }
  if (record.problems.length) return;
  fs.writeFileSync(path.join(paths.launch, 'inputs.json'), JSON.stringify(extension.map(({ physical, canonical, ...e }) => ({ ...e, canonical: slash(canonical) })), null, 2) + '\n');
  record.extensionSha = hashFile(path.join(paths.launch, 'inputs.json')).sha256;

  if (mode === 'capture') {
    reads = [path.join(WS, 'work', 'harness') + path.sep, path.join(WS, 'om-emu') + path.sep, path.join(WS, 'ref') + path.sep,
      path.resolve(RESEARCH) + path.sep, ...extension.flatMap((e) => [e.physical, e.canonical])];
  } else reads = readGrants(check, extension);
  const sentinel = path.join(WS, 'work', 'freeze', 'sentinel-not-granted.txt');
  const flags = ['--permission', ...[...new Set(reads)].map((r) => '--allow-fs-read=' + r), '--allow-fs-write=' + paths.child + path.sep];
  const entry = path.join(HERE, 'run_v29.mjs');
  const childArgs = ['--plan', opt.plan, '--tag', opt.tag, '--mode', mode, '--out', paths.child, '--nonce', noncePath,
    '--freeze-sha', record.freezeSha || 'none', '--plan-sha', planSha, '--execargv-sha', sha256(JSON.stringify(flags)), '--sentinel', sentinel];
  if (freezePhysical) childArgs.push('--freeze', freezePhysical);
  if (identityPaths) childArgs.push('--identity-json', identityPaths.json, '--identity-seal', identityPaths.seal);
  const mount = freeze ? freeze.mounts.find((m) => m.logical === 'ref') : { logical: 'ref', target: fs.realpathSync.native(path.join(WS, 'ref')) };
  if (mount) childArgs.push('--mount-from', path.join(WS, 'ref'), '--mount-to', path.resolve(mount.target));
  const env = { OM_EMU_MODEL: 'E147', OM_EMU_NVRAM: 'off', SystemRoot: process.env.SystemRoot || 'C:\\Windows', PATH: path.dirname(process.execPath) };
  fs.writeFileSync(path.join(paths.launch, 'cmd.json'), JSON.stringify({ execPath: process.execPath, flags, entry, childArgs, env, cwd: WS, start: record.start, freezeSha: record.freezeSha, extensionSha: record.extensionSha }, null, 2) + '\n');
  const stdoutFile = path.join(paths.launch, 'stdout.txt');
  const stderrFile = path.join(paths.launch, 'stderr.txt');
  const code = await new Promise((resolve) => {
    const child = spawn(process.execPath, [...flags, entry, ...childArgs], { cwd: WS, env, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    const so = fs.createWriteStream(stdoutFile);
    const se = fs.createWriteStream(stderrFile);
    child.stdout.pipe(so);
    child.stderr.pipe(se);
    child.on('error', (e) => { record.problems.push('spawn ' + e.message); });
    child.on('close', (c, sig) => { let n = 2; const done = () => { if (--n === 0) resolve(sig ? 'signal ' + sig : c); }; so.end(done); se.end(done); });
  });
  record.childExit = code;
  if (code !== 0) record.problems.push('child exit ' + code);

  // After exit.
  const first = fs.readFileSync(stdoutFile, 'utf8').split('\n')[0];
  let echo = null;
  try { echo = JSON.parse(first); } catch { /* reported below */ }
  if (!echo || echo.nonce !== nonce) record.problems.push('child did not echo the nonce first');
  if (!echo || echo.execArgvSha !== sha256(JSON.stringify(flags))) record.problems.push('child flag digest differs');
  if (check) record.problems.push(...reverify(WS, freeze, check.facts));
  for (const e of extension) {
    const h = hashFile(e.physical);
    if (h.sha256 !== e.sha256) record.problems.push('extension input changed: ' + e.logical);
  }
  const inv = readInventory(path.join(paths.child, 'inventory.jsonl'));
  record.problems.push(...inv.problems);
  record.inventory = { count: inv.count, chain: inv.chain };
  const allowed = check ? allowedReads(check, extension) : null;
  const entryCheck = checkEntries(inv.entries, allowed, [WS, path.resolve(RESEARCH)], { mode, extension });
  record.problems.push(...entryCheck.problems);
  if (mode === 'capture') record.reads = entryCheck.reads;

  // Affirmative completion.
  const { expectedOpsFor, sessionsFor, V29_BOUNDARIES, realOnlyPlan, PLAN: PLAN_V16 } = await import(pathToFileURL(planFile).href);
  // v29 (T44 W6): the pre-run refusal list must be exactly the plan's real-only plans
  const fromPlan = Object.keys(PLAN_V16.plans).filter((p) => realOnlyPlan(p)).sort();
  if (JSON.stringify(fromPlan) !== JSON.stringify([...V29_REAL_ONLY].sort())) record.problems.push('launcher real-only list differs from plan_v16.realOnlyPlan');
  record.outputs = listOutputs(paths.child);
  const recorderSessions = sessionsFor(opt.plan, mode).filter((s) => s.recorder).map((s) => s.id);
  const persistSessions = sessionsFor(opt.plan, mode).filter((s) => s.persist).map((s) => s.id);
  const comp = checkCompletion(path.join(paths.child, 'complete.json'), { plan: opt.plan, planSha, mode, expected: expectedOpsFor(opt.plan, mode), recorderSessions, persistSessions, boundaries: sessionsFor(opt.plan, mode).some((s) => s.v29) ? [...V29_BOUNDARIES] : [], run4Required: opt.plan === 'identity' && mode === 'real' }, paths.child, record.outputs);
  record.problems.push(...comp.problems);
  record.completion = comp.summary;
  if (comp.summary && comp.summary.identity) {
    const listed = record.outputs.find((o) => o.path === 'identity.json');
    if (!listed || listed.sha256 !== comp.summary.identity.sha256) record.problems.push('identity.json does not match the child seal');
  }
  if (mode === 'capture') {
    record.captureComplete = record.problems.length === 0;
    record.problems.push('capture mode: fake-only freeze bootstrap, never a valid run');
    record.ok = false;
  } else record.ok = record.problems.length === 0;
}

main().then(() => { writeExit(); process.exit(record.ok ? 0 : 1); }, (e) => {
  record.problems.push(String(e && e.message ? e.message : e));
  writeExit();
  process.exit(1);
});
