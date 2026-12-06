// DEV ONLY (Opus, scratch): run the dev identity plan (one v29 session) through exec_v23 and real_v25. Not acceptance.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';
const here = path.resolve('work/harness');
const local = (f) => pathToFileURL(path.join(here, f)).href;
const outDir = path.resolve(process.argv[2]);
fs.mkdirSync(outDir, { recursive: true });
const real = await import(local('real_v25.mjs'));
const { runPlan } = await import(local('exec_v23.mjs'));
const REF = 'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/';
const k1eA = JSON.parse(fs.readFileSync(REF + 'ref-k1e-a.json', 'utf8'));
const k1eB = JSON.parse(fs.readFileSync(REF + 'ref-k1e-b.json', 'utf8'));
const k2 = JSON.parse(fs.readFileSync(REF + 'ref-k2.json', 'utf8'));
const { CENTRE } = await import(pathToFileURL(path.resolve('ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs')).href);
const refs = { display: { k1eFrame: { a: real.asFrame(k1eA.frame), b: real.asFrame(k1eB.frame) }, k2Edges: k2.edges.map((e) => real.asFrame(e)), k1Frame: real.asFrame({ marks: CENTRE, pixels: 444, n31: 444 }), idlePeriodMs: k1eA.idlePeriodMs, boundMs: k1eA.boundMs } };
let c;
try { c = await runPlan({ planName: 'identity', mode: 'real', planSha: 'dev', freezeSha: null, adapter: real.createRealAdapter(), refs, outDir, identity: null, run4: null }); }
catch (e) { c = { ok: false, error: String(e && e.stack || e).split('\n').slice(0, 6).join(' | ') }; }
fs.writeFileSync(path.join(outDir, 'complete.json'), JSON.stringify(c, null, 2));
console.log('DONE ' + JSON.stringify({ ok: c.ok, error: c.error, relations: c.relations }));
