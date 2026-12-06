// Hash inputs, sources, and every file written under work/ except this manifest.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const WS = process.cwd();
const PAD = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad';

function walk(dir) {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (st.isFile()) out.push(p);
  }
  return out;
}
function show(p) {
  if (p.startsWith(WS)) return path.relative(WS, p).split(path.sep).join('/');
  return p.split(path.sep).join('/');
}
function hash(p) {
  const b = fs.readFileSync(p);
  return { path: show(p), sha256: crypto.createHash('sha256').update(b).digest('hex'), bytes: b.length };
}
function list(paths) {
  return paths.filter((p) => fs.existsSync(p)).map(hash).sort((a, b) => (a.path < b.path ? -1 : 1));
}

const sealed = path.join(WS, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const build = path.join(WS, 'ref/tasks/T30-v29-harness/v29/build');
const inputs = list([
  path.join(WS, 'brief.md'),
  path.join(WS, 'ref/tasks/T30-v29-harness/dev/fake_smoke.mjs'),
  ...walk(sealed),
  ...walk(build),
]).map(({ path: p, sha256 }) => ({ path: p, sha256 }));

const devHooks = [
  'ref/tasks/T30-v29-harness/dev/a1/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/t34fix/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/row/r2/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/edge/fix/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/edge/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/row/session_v6dev.mjs',
  'ref/tasks/T30-v29-harness/dev/row/r2/session_v6dev.mjs',
].map((p) => path.join(WS, p));
const sums = fs.readFileSync(path.join(build, 'SHA256SUMS'), 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split(' *')[1]);
const scratch = [
  ...['afon_hooks_qm.mjs', 'session_v6dev.mjs', 'codec_v4.mjs', 'codec_v4.test.mjs'].map((n) => path.join(PAD, 'qm/work/scripts', n)),
  ...['afon_hooks_v15.mjs', 'session_v6.mjs', 'codec_v4.mjs', 'codec_v4.test.mjs'].map((n) => path.join(PAD, 'v29', n)),
  ...sums.map((n) => path.join(PAD, 'w29/work/harness', n)),
];
const sources = list([
  path.join(WS, 'TASK.md'),
  path.join(WS, 'templates/result.md'),
  path.join(WS, 'ref/tasks/T30-v29-harness/v29/PLAN.md'),
  path.join(WS, 'ref/tasks/T30-v29-harness/dev/mk_codec_v4.cjs'),
  path.join(WS, 'ref/tasks/T30-v29-harness/v29/mk_v29_modules.cjs'),
  path.join(WS, 'ref/tasks/T30-v29-harness/v29/codec_v4.test.mjs'),
  path.join(WS, 'om-emu/emu/src/lab/menu.mjs'),
  path.join(WS, 'om-emu/.git/HEAD'),
  path.join(WS, 'om-emu/.git/refs/heads/main'),
  path.join(WS, 'ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs'),
  ...devHooks,
  ...scratch,
]).map(({ path: p, sha256 }) => ({ path: p, sha256 }));

const outputs = list(walk(path.join(WS, 'work')).filter((p) => path.basename(p) !== 'evidence-manifest.json'));

const brief = inputs.find((x) => x.path === 'brief.md');
const manifest = {
  task: 'T43-v29-code-check',
  brief_sha256: brief.sha256,
  inputs,
  sources,
  outputs,
  commands: [
    { cmd: 'node26 -v', exit: 0, note: 'v26.12.1; ref is a junction to C:\\Dev\\OM3-research; om-emu is a real directory' },
    { cmd: 'node26 work/scripts/assemble.mjs', exit: 0, output: 'work/out/assemble.txt' },
    { cmd: 'node26 work/scripts/repro.mjs', exit: 0, output: 'work/out/repro-log.txt' },
    { cmd: 'node26 work/scripts/repro-scratchpad.mjs', exit: 0, output: 'work/out/repro-scratchpad.txt' },
    { cmd: 'node26 work/scripts/run-checks.mjs', exit: 0, output: 'work/out/test_v30.txt' },
    { cmd: 'node26 work/harness/test_v30.mjs', exit: 0, output: 'work/out/test_v30.txt' },
    { cmd: 'node26 work/fake_smoke.mjs work/out/fake-identity', exit: 0, output: 'work/out/fake_smoke.txt' },
    { cmd: 'node26 work/scripts/static-checks.mjs', exit: 0, output: 'work/out/static-checks.txt' },
  ],
  tool_versions: {
    node: 'v26.12.1',
    node_path: process.execPath,
  },
};
fs.writeFileSync(path.join(WS, 'work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log('inputs ' + inputs.length + ' sources ' + sources.length + ' outputs ' + outputs.length);
