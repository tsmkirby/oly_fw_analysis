// Hashes the T15l records into work/evidence-manifest.json. Starts no emulator session.
import { createHash } from 'node:crypto';
import { createReadStream, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';

const root = resolve('.');
function sha256(path) {
  return new Promise((res, rej) => {
    const h = createHash('sha256');
    const s = createReadStream(path);
    s.on('data', (b) => h.update(b));
    s.on('error', rej);
    s.on('end', () => res(h.digest('hex')));
  });
}
function rel(path) {
  return relative(root, path).replaceAll('\\', '/');
}
function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
}

const inputs = [
  ['inputs/00_0100_50000020.decoded.bin', '5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59'],
  ['inputs/02_0106_458c0020.decoded.bin', '3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059'],
];
const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T15k-custom-availability-trial/decision.md',
  'ref/tasks/T15k-custom-availability-trial/run-20261129-024458-review/review.md',
  'ref/tasks/T15k-custom-availability-trial/run-20261129-014538/work/scripts/trace.mjs',
  'ref/tasks/T15j-editor-area-type-read/decision.md',
  'ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/scripts/trace.mjs',
  'ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/cand/cells.json',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/plan_v13.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/afon_hooks_v13.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/real_v21.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/codec_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/session_v4.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/state_v1.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness/fixtures/profile_b.json',
  'ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs',
];

const exits = {
  '00': Number(readFileSync(resolve('work/out/cmd/00-script-exit.txt'), 'utf8').trim()),
  '04': Number(readFileSync(resolve('work/out/cmd/04-script-exit.txt'), 'utf8').trim()),
  '05': Number(readFileSync(resolve('work/out/cmd/05-script-exit.txt'), 'utf8').trim()),
  '01': Number(readFileSync(resolve('work/out/cmd/01-script-exit.txt'), 'utf8').trim()),
  '02': Number(readFileSync(resolve('work/out/cmd/02-script-exit.txt'), 'utf8').trim()),
  '03': Number(readFileSync(resolve('work/out/cmd/03-script-exit.txt'), 'utf8').trim()),
};

const brief = await sha256(resolve('brief.md'));
const inputRows = [];
for (const [p, expect] of inputs) {
  const got = await sha256(resolve(p));
  if (got !== expect) throw new Error('input hash ' + p + ' ' + got);
  inputRows.push({ path: p, sha256: got });
}
const sourceRows = [];
for (const p of sources) sourceRows.push({ path: p, sha256: await sha256(resolve(p)) });

const workFiles = [];
walk(resolve('work'), workFiles);
const outputs = [];
for (const p of workFiles) {
  const path = rel(p);
  if (path === 'work/evidence-manifest.json') continue;
  outputs.push({ path, sha256: await sha256(p), bytes: statSync(p).size });
}
outputs.sort((a, b) => a.path.localeCompare(b.path));

const manifest = {
  task: 'T15l-custom-available-editor',
  brief_sha256: brief,
  inputs: inputRows,
  sources: sourceRows,
  outputs,
  commands: [
    { id: '00', command: 'node26 work/scripts/trace.mjs --dry 00', exit: exits['00'], counted: false, note: 'Dry import. Does not call runZone. PowerShell redirection was rejected, so there is no 00-shell.txt.' },
    { id: '04', command: 'cmd /c work/out/cmd/run-04.cmd', exit: exits['04'], counted: false, note: 'Dry import. Does not call runZone. 04-shell.txt has no LASTEXITCODE line because node26.cmd was not called.' },
    { id: '05', command: 'cmd /c work/out/cmd/run-05.cmd', exit: exits['05'], counted: false, note: 'Dry import. Does not call runZone. The append was parsed as a handle redirect. The launching cmd printed LASTEXITCODE=0.' },
    { id: '01', command: 'node26 work/scripts/trace.mjs trial-c 01', exit: exits['01'], counted: true, note: 'Trial C, available with the mirror at 1, through pbs-presave. 39968 ms. Launched by cmd /c work/out/cmd/run-01.cmd.' },
    { id: '02', command: 'node26 work/scripts/trace.mjs trial-d 02', exit: exits['02'], counted: true, note: 'Trial D, available with 0x5a11 passthrough, through pbs-presave. 40417 ms. Launched by cmd /c work/out/cmd/run-02.cmd.' },
    { id: '03', command: 'node26 work/scripts/trace.mjs control 03', exit: exits['03'], counted: true, note: 'Unavailable candidate control, through OK. 42315 ms. Launched by cmd /c work/out/cmd/run-03.cmd.' },
  ],
  tool_versions: {
    node: process.version,
  },
};
writeFileSync(resolve('work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
if (brief !== sourceRows[0].sha256) throw new Error('brief mismatch');
process.stdout.write('manifest outputs ' + outputs.length + ' brief ' + brief + ' node ' + process.version + '\n');
