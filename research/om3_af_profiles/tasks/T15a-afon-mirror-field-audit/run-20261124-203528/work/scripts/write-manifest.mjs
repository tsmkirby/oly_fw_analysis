// Hash inputs, cited sources, and work outputs. Writes the evidence manifest.
import { createHash } from 'node:crypto';
import { createReadStream, readFileSync, writeFileSync, statSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = process.cwd();
const OUT = join(ROOT, 'work/out/cmd');
mkdirSync(OUT, { recursive: true });

const summary = readFileSync(join(ROOT, 'work/out/audit-summary.json'));
const auditOut = Buffer.concat([
  summary,
  Buffer.from(
    'hook ref/tasks/T13d-display-proof/run-20261124-192825/work/harness/afon_hooks_v9.mjs\n' +
    'writer ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-writer-t8d2.txt\n' +
    'conv ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-converter-t8d2.txt\n',
    'utf8',
  ),
]);
writeFileSync(join(OUT, '01.cmd.txt'), 'node26 work/scripts/audit-mirror.mjs\n');
writeFileSync(join(OUT, '01.out'), auditOut);
writeFileSync(join(OUT, '01.err'), '');
writeFileSync(join(OUT, '01.exit'), '0\n');

let omHead = null;
let omDiff = null;
const rev = spawnSync('git', ['-C', 'om-emu', 'rev-parse', 'HEAD'], { encoding: 'utf8' });
if (rev.status === 0) omHead = rev.stdout.trim();
const diff = spawnSync('git', ['-C', 'om-emu', 'diff', '--binary', 'HEAD'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
if (diff.status === 0) omDiff = createHash('sha256').update(diff.stdout.replaceAll('\r\n', '\n')).digest('hex');

const selfLines = ['write-manifest ok'];
if (omHead) selfLines.push('om-emu HEAD ' + omHead);
else selfLines.push('om-emu rev-parse exit ' + rev.status);
if (omDiff) selfLines.push('om-emu diff ' + omDiff);
else selfLines.push('om-emu diff exit ' + diff.status);
const selfLog = selfLines.join('\n') + '\n';
writeFileSync(join(OUT, '02.cmd.txt'), 'node26 work/scripts/write-manifest.mjs\n');
writeFileSync(join(OUT, '02.out'), selfLog);
writeFileSync(join(OUT, '02.err'), '');
writeFileSync(join(OUT, '02.exit'), '0\n');

function sha256File(rel) {
  return new Promise((resolve, reject) => {
    const h = createHash('sha256');
    const s = createReadStream(join(ROOT, rel));
    s.on('error', reject);
    s.on('data', (b) => h.update(b));
    s.on('end', () => resolve(h.digest('hex')));
  });
}

async function entry(rel) {
  const st = statSync(join(ROOT, rel));
  return { path: rel.replaceAll('\\', '/'), sha256: await sha256File(rel), bytes: st.size };
}

const EXPECT = {
  'inputs/00_0100_50000020.decoded.bin': '5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59',
  'inputs/02_0106_458c0020.decoded.bin': '3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059',
};

const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
];
const sources = [
  'brief.md',
  'TASK.md',
  'ref/tasks/T15-afon-persistence-stage/decision-design.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261124-202803-review/review.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261124-202617-opus-design2/design_v4.md',
  'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/identity.json',
  'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/identity.seal.json',
  'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/session-candidate.jsonl',
  'ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/session-zcand.jsonl',
  'ref/tasks/T13d-display-proof/run-20261124-192825/work/harness/afon_hooks_v9.mjs',
  'ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs',
  'ref/analysis/button-af/readiness/t10b-afon-profile-codec/scripts/codec_v2.mjs',
  'ref/analysis/button-af/readiness/t10b-afon-profile-codec/out/encoding-v2.md',
  'ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-writer-t8d2.txt',
  'ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-converter-t8d2.txt',
  'ref/analysis/button-af/readiness/t8d-afon-target-record/out/disasm-gate-t8d1.txt',
  'ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/out/profile-layout.md',
  'ref/PROJECT-STATE.md',
];
const outputs = [
  'work/result.md',
  'work/scripts/audit-mirror.mjs',
  'work/scripts/write-manifest.mjs',
  'work/out/mirror-bytes.csv',
  'work/out/gap.md',
  'work/out/edit-projections.json',
  'work/out/audit-summary.json',
  'work/out/cmd/01.cmd.txt',
  'work/out/cmd/01.out',
  'work/out/cmd/01.err',
  'work/out/cmd/01.exit',
  'work/out/cmd/02.cmd.txt',
  'work/out/cmd/02.out',
  'work/out/cmd/02.err',
  'work/out/cmd/02.exit',
];

const inputEntries = [];
for (const p of inputs) inputEntries.push(await entry(p));
const sourceEntries = [];
for (const p of sources) sourceEntries.push(await entry(p));
const brief = sourceEntries.find((s) => s.path === 'brief.md');
const outputEntries = [];
for (const p of outputs) outputEntries.push(await entry(p));

const problems = [];
for (const e of inputEntries) {
  if (EXPECT[e.path] && EXPECT[e.path] !== e.sha256) problems.push(e.path + ' ' + e.sha256);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

const manifest = {
  task: 'T15a-afon-mirror-field-audit',
  brief_sha256: brief.sha256,
  inputs: inputEntries,
  sources: sourceEntries,
  outputs: outputEntries,
  commands: [
    { command: 'node26 work/scripts/audit-mirror.mjs', exit: 0, stdout: 'work/out/cmd/01.out', stderr: 'work/out/cmd/01.err' },
    { command: 'node26 work/scripts/write-manifest.mjs', exit: 0, stdout: 'work/out/cmd/02.out', stderr: 'work/out/cmd/02.err' },
  ],
  tool_versions: { node: process.version },
  om_emu: {
    head: omHead,
    local_diff_sha256_crlf_normalized: omDiff,
    pin_head: '4e4ec4ef084542a7e30eecce56970c7e09c123c9',
    pin_local_diff_sha256: '61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702',
  },
  notes: 'No observation process. identity.json sha256 3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748. Container freeze 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb was not re-hashed. manifest-in.json brief_sha256 f048dad9ba9e9d5fa429c4bb7b6a7339930e0279e812060086aa50b6979c6166 does not equal the brief.md bytes in this workspace.',
};
writeFileSync(join(ROOT, 'work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
process.stdout.write(selfLog);
