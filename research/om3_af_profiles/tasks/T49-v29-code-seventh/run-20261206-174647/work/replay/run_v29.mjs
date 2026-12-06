// run_v29 (v29, Opus 2026-12-06): plan_v16, exec_v23, real_v25, fake_v19. Otherwise run_v28.
// run_v28 (T15 v28): exec_v22. Otherwise run_v27.
// run_v27 (T15 v27): exec_v21, real_v24. Otherwise run_v26.
// run_v26 (T15 v26): plan_v15, exec_v20, real_v23, fake_v18. Otherwise run_v25.
// run_v25 (T15 v25): plan_v14, exec_v19, real_v22, fake_v17. Otherwise run_v24.
// run_v24 (T15 v24): plan_v13, exec_v18, real_v21, fake_v16. Otherwise run_v23.
// run_v23 (T15 v23): plan_v12, exec_v17, real_v20, fake_v15. Otherwise run_v22.
// run_v22 (T15 v22): plan_v11, exec_v16, real_v19, fake_v14. Otherwise run_v21.
// run_v21 (T15 v21): plan_v10, exec_v15, real_v18, fake_v13. Otherwise run_v20.
// run_v20 (T15 v20): plan_v9, exec_v14, real_v17, fake_v12. Otherwise run_v19.
// run_v19 (T15 v19): exec_v13 and real_v16. Otherwise run_v18.
// run_v18 (T15 v18): plan_v8, exec_v12, real_v15, fake_v11. Otherwise run_v17.
// run_v17 (T15 v17): plan_v7, exec_v11, real_v14, fake_v10. Otherwise run_v16.
// run_v16 (T15 v16): plan_v6, exec_v10, real_v13, fake_v9. Otherwise run_v15.
// run_v15 (T15 v15): plan_v5, exec_v9, real_v12, fake_v8. Otherwise run_v14.
// run_v14 (T15 v14): plan_v4, exec_v8, real_v11, fake_v7, fixtures/references_v2.json. Otherwise run_v13.
// Restricted child (design_v2 §2), v13 (T15 persistence stage: plan_v3, exec_v7, real_v10, fake_v6; the identity plan
// in real mode compares the accepted sessions with the run-4 identity, whose files are authenticated here against the
// pinned run-4 evidence manifest, fixtures/references.json); v12 (T13d: real_v9, exec_v6); v11 (T13d: exec_v5, fake_v5, real_v7 unchanged; v10 withdrawn; v9: real_v7; v8: real_v6; v7: real_v5; v6: real_v4; v4: plan_v2, exec_v3, fake_v3; v3: inventory_v3). EMULATOR-ONLY harness.
// v2 (code review run-20261120-221318-review correction 2): the nonce and, in real and fake modes, the freeze are
// read before the inventory is installed and are recorded as 'preread' entries with the SHA-256 of the consumed
// bytes; the child also checks the freeze bytes against --freeze-sha itself.
// Static imports are Node built-ins only. Before any other module loads, it checks that it runs under the
// permission model with exactly the launcher's flags, that a path outside its grants is refused, that no NODE_*
// variable is set, and that the launcher's nonce is readable; it echoes the nonce and its flag digest first.
// It then installs the read/load inventory, runs the plan, and writes complete.json. Its output alone is never
// valid: only the launcher's <tag>.launch/exit.json can make a run valid.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

function fail(msg) {
  process.stderr.write('run_v29: ' + msg + '\n');
  process.exit(3);
}

function args() {
  const a = process.argv.slice(2);
  const out = {};
  for (let i = 0; i < a.length; i += 2) {
    if (!a[i].startsWith('--') || a[i + 1] === undefined) fail('argument ' + a[i]);
    out[a[i].slice(2)] = a[i + 1];
  }
  for (const k of ['plan', 'tag', 'mode', 'out', 'nonce', 'freeze-sha', 'plan-sha', 'execargv-sha', 'sentinel']) if (!out[k]) fail('missing --' + k);
  return out;
}

const A = args();
// 1. Permission model active, with exactly the launcher's flags.
if (!process.permission) fail('not started under --permission');
const flags = process.execArgv;
if (flags[0] !== '--permission' || flags.filter((f) => f === '--permission').length !== 1) fail('execArgv must start with one --permission');
const writes = flags.filter((f) => f.startsWith('--allow-fs-write='));
if (writes.length !== 1 || path.resolve(writes[0].slice('--allow-fs-write='.length)) !== path.resolve(A.out)) fail('execArgv write grant');
for (const f of flags.slice(1)) if (!f.startsWith('--allow-fs-read=') && !f.startsWith('--allow-fs-write=')) fail('unexpected flag ' + f);
const argvSha = createHash('sha256').update(JSON.stringify(flags)).digest('hex');
if (argvSha !== A['execargv-sha']) fail('execArgv digest differs from the launcher record');
// 2. No inherited Node options.
for (const k of Object.keys(process.env)) if (/^NODE_/i.test(k)) fail('environment ' + k + ' is set');
// 3. A path outside the grants is refused.
let refused = false;
try { fs.readFileSync(A.sentinel); } catch (e) { refused = e.code === 'ERR_ACCESS_DENIED'; }
if (!refused) fail('sentinel read was not refused');
if (process.permission.has('fs.write', path.resolve(A.out, '..'))) fail('parent output directory is writable');
// 4. Nonce.
let nonceBytes;
try { nonceBytes = fs.readFileSync(A.nonce); } catch (e) { fail('nonce unreadable ' + e.code); }
const nonce = nonceBytes.toString('utf8').trim();
let freezeBytes = null;
if (A['freeze-sha'] !== 'none') {
  if (!A.freeze) fail('missing --freeze');
  try { freezeBytes = fs.readFileSync(A.freeze); } catch (e) { fail('freeze unreadable ' + e.code); }
  if (createHash('sha256').update(freezeBytes).digest('hex') !== A['freeze-sha']) fail('freeze bytes differ from --freeze-sha');
}
process.stdout.write(JSON.stringify({ nonce, execArgvSha: argvSha, pid: process.pid }) + '\n');

// 5. Declared mount (freeze "mounts", verified by the launcher). Module resolution follows a relative import into
// the 'ref' junction with a realpath walk that needs read access to the junction itself; the permission model
// grants per path string, so a per-file grant does not cover it (probe: denied with file grants, allowed only with
// the whole junction granted). Instead of widening the grant, imports under the mount are resolved to the mount
// target's canonical path, which is granted file by file.
if (A['mount-from'] && A['mount-to']) {
  const fromUrl = pathToFileURL(path.resolve(A['mount-from'])).href.replace(/\/?$/, '/');
  const toUrl = pathToFileURL(path.resolve(A['mount-to'])).href.replace(/\/?$/, '/');
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
        let url = null;
        try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
        if (url && url.toLowerCase().startsWith(fromUrl.toLowerCase())) return nextResolve(toUrl + url.slice(fromUrl.length), context);
      }
      return nextResolve(specifier, context);
    },
  });
}

const here = path.dirname(fileURLToPath(import.meta.url));
const local = (f) => pathToFileURL(path.join(here, f)).href;
const outDir = path.resolve(A.out);
const inv = await import(local('inventory_v3.mjs'));
const recorder = inv.installInventory({
  outFile: path.join(outDir, 'inventory.jsonl'),
  preloaded: [import.meta.url, local('common_v1.mjs'), local('inventory_v3.mjs')],
  prereads: [{ path: A.nonce, bytes: nonceBytes, api: 'nonce' }, ...(freezeBytes ? [{ path: A.freeze, bytes: freezeBytes, api: 'freeze' }] : [])],
});

const completionPath = path.join(outDir, 'complete.json');
let code = 1;
try {
  const { sha256 } = await import(local('common_v1.mjs'));
  const planBytes = fs.readFileSync(path.join(here, 'plan_v16.mjs'));
  const planSha = sha256(planBytes);
  if (planSha !== A['plan-sha']) throw new Error('plan module digest ' + planSha + ' differs from the launcher record');
  const { validatePlans } = await import(local('plan_v16.mjs'));
  const planProblems = validatePlans();
  if (planProblems.length) throw new Error('plan validation: ' + planProblems.slice(0, 5).join('; '));
  const { runPlan } = await import(local('exec_v23.mjs'));
  const freezeSha = A['freeze-sha'] === 'none' ? null : A['freeze-sha'];
  let adapter;
  let refs;
  if (A.mode === 'real') {
    const real = await import(local('real_v25.mjs'));
    adapter = real.createRealAdapter();
    const REF = 'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/';
    const k1eA = JSON.parse(fs.readFileSync(REF + 'ref-k1e-a.json', 'utf8'));
    const k1eB = JSON.parse(fs.readFileSync(REF + 'ref-k1e-b.json', 'utf8'));
    const k2 = JSON.parse(fs.readFileSync(REF + 'ref-k2.json', 'utf8'));
    const { CENTRE } = await import(pathToFileURL(path.resolve('ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs')).href);
    refs = {
      display: {
        k1eFrame: { a: real.asFrame(k1eA.frame), b: real.asFrame(k1eB.frame) },
        k2Edges: k2.edges.map((e) => real.asFrame(e)),
        k1Frame: real.asFrame({ marks: CENTRE, pixels: 444, n31: 444 }),
        idlePeriodMs: k1eA.idlePeriodMs,
        boundMs: k1eA.boundMs,
      },
    };
  } else if (A.mode === 'fake' || A.mode === 'capture') {
    const fake = await import(local('fake_v19.mjs'));
    adapter = fake.createFakeAdapter();
    refs = fake.fakeRefs();
  } else throw new Error('mode ' + A.mode);
  let identity = null;
  if (A.plan !== 'identity') {
    if (!A['identity-json'] || !A['identity-seal']) throw new Error('identity inputs missing');
    const { readIdentity } = await import(local('seal_v1.mjs'));
    identity = readIdentity(A['identity-json'], A['identity-seal'], { planSha, freezeSha, mode: A.mode }).body;
  }
  // T15: the run-4 regression inputs (identity plan, real mode), authenticated against the pinned manifest.
  let run4 = null;
  if (A.plan === 'identity' && A.mode === 'real') {
    const { authenticateRun4 } = await import(local('run4_v1.mjs'));
    run4 = authenticateRun4(JSON.parse(fs.readFileSync(path.join(here, 'fixtures', 'references_v2.json'), 'utf8')).run4, '.');
  }
  const completion = await runPlan({ planName: A.plan, mode: A.mode, planSha, freezeSha, adapter, refs, outDir, identity, run4 });
  completion.inventoryProblems = recorder.problems.slice();
  if (recorder.problems.length) completion.ok = false;
  fs.writeFileSync(completionPath, JSON.stringify(completion, null, 2) + '\n');
  code = completion.ok ? 0 : 1;
} catch (error) {
  const body = { ok: false, plan: A.plan, mode: A.mode, error: String(error && error.stack ? error.stack : error), inventoryProblems: recorder.problems.slice() };
  try { fs.writeFileSync(completionPath, JSON.stringify(body, null, 2) + '\n'); } catch { /* reported by the parent */ }
  process.stderr.write(body.error + '\n');
  code = 1;
} finally {
  recorder.end({ exitCode: code });
}
process.exitCode = code;
