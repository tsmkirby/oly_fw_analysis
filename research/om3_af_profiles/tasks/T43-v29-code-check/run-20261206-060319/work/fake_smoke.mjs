// DEV ONLY (Opus): the identity and persist plans in fake mode through exec_v23 and fake_v19. Not acceptance.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const local = (f) => pathToFileURL(path.resolve('work/harness', f)).href;
const fake = await import(local('fake_v19.mjs'));
const { runPlan } = await import(local('exec_v23.mjs'));
for (const plan of ['identity']) {
  const outDir = path.resolve(process.argv[2], plan);
  fs.mkdirSync(outDir, { recursive: true });
  let c;
  try { c = await runPlan({ planName: plan, mode: 'fake', planSha: 'dev', freezeSha: null, adapter: fake.createFakeAdapter(), refs: fake.fakeRefs(), outDir, identity: null, run4: null }); }
  catch (e) { c = { ok: false, error: String(e && e.stack || e).split('\n').slice(0, 4).join(' | ') }; }
  console.log('FAKE ' + plan + ' ' + JSON.stringify({ ok: c.ok, error: c.error, relations: c.relations, expected: c.expected, skipped: c.realOnlySkipped && c.realOnlySkipped.length }));
}
