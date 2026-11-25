// Hash inputs, cited sources, and work outputs. Writes the evidence manifest.
// Does not compose command 01 or 02. Those files stay as reconstructed prior-round records.
// stdout, stderr, and the exit code are captured by the caller.
import { createHash } from 'node:crypto';
import { createReadStream, readFileSync, writeFileSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const ROOT = process.cwd();
const seal = process.argv[2] === 'seal';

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

function readExit(rel) {
  const t = readFileSync(join(ROOT, rel), 'utf8').trim();
  if (!/^-?\d+$/.test(t)) throw new Error(rel + ' is not an integer exit: ' + JSON.stringify(t));
  return Number(t);
}

function parseCsv(text) {
  const rows = [];
  for (const line of text.split(/\n/)) {
    if (!line) continue;
    const fields = [];
    let cur = '';
    let q = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (q) {
        if (c === '"') {
          if (line[i + 1] === '"') { cur += '"'; i += 1; }
          else q = false;
        } else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',') { fields.push(cur); cur = ''; }
      else cur += c;
    }
    fields.push(cur);
    rows.push(fields);
  }
  return rows;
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
  'ref/tasks/T15a-afon-mirror-field-audit/run-20261124-211033-review/review.md',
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
  'ref/analysis/button-af/readiness/t9d-afon-display-size/out/disasm-thunk-t9d.txt',
  'ref/analysis/button-af/readiness/t9d-afon-display-size/out/disasm-getfn-t9d.txt',
  'ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/out/profile-layout.md',
  'ref/PROJECT-STATE.md',
];
const outputs = [
  'work/result.md',
  'work/scripts/audit-mirror.mjs',
  'work/scripts/capture.mjs',
  'work/scripts/write-manifest.mjs',
  'work/out/mirror-bytes.csv',
  'work/out/gap.md',
  'work/out/edit-projections.json',
  'work/out/audit-summary.json',
  'work/out/cmd/reconstructed.txt',
  'work/out/cmd/01.cmd.txt',
  'work/out/cmd/01.out',
  'work/out/cmd/01.err',
  'work/out/cmd/01.exit',
  'work/out/cmd/02.cmd.txt',
  'work/out/cmd/02.out',
  'work/out/cmd/02.err',
  'work/out/cmd/02.exit',
  'work/out/cmd/03.cmd.txt',
  'work/out/cmd/03.out',
  'work/out/cmd/03.err',
  'work/out/cmd/03.exit',
  'work/out/cmd/03.wrapper.txt',
];
if (seal) {
  outputs.push(
    'work/out/cmd/04.cmd.txt',
    'work/out/cmd/04.out',
    'work/out/cmd/04.err',
    'work/out/cmd/04.exit',
    'work/out/cmd/04.wrapper.txt',
  );
}

const problems = [];
const exit03 = readExit('work/out/cmd/03.exit');
const out03 = readFileSync(join(ROOT, 'work/out/cmd/03.out'));
if (out03[0] !== 0x7b) problems.push('03.out first byte ' + out03[0]);
if (!out03.includes(Buffer.from('"match": true'))) problems.push('03.out missing match true');
let exit04 = null;
if (seal) exit04 = readExit('work/out/cmd/04.exit');

const csv = parseCsv(readFileSync(join(ROOT, 'work/out/mirror-bytes.csv'), 'utf8'));
const header = csv[0];
const col = (name) => {
  const i = header.indexOf(name);
  if (i < 0) throw new Error('csv column ' + name);
  return i;
};
const iKey = col('key');
const iFactory = col('factory_byte');
const iBaseC = col('baseline_candidate');
const iBaseZ = col('baseline_zcand');
const iOff = col('offset');
let keyed = 0;
for (const row of csv.slice(1)) {
  if (row[iOff] === '0x21') {
    if (row[iKey] !== '' || row[iBaseC] !== '255' || row[iBaseZ] !== '255') problems.push('offset 0x21');
    continue;
  }
  if (!row[iKey]) problems.push('missing key ' + row[iOff]);
  keyed += 1;
  if (row[iFactory] !== row[iBaseC] || row[iFactory] !== row[iBaseZ]) {
    problems.push('baseline ' + row[iOff] + ' ' + row[iFactory] + ' ' + row[iBaseC] + ' ' + row[iBaseZ]);
  }
}
if (keyed !== 70) problems.push('keyed rows ' + keyed);
if (csv.length !== 72) problems.push('csv lines ' + csv.length);

const rev = spawnSync('git', ['-C', 'om-emu', 'rev-parse', 'HEAD'], { encoding: 'utf8' });
const diff = spawnSync('git', ['-C', 'om-emu', 'diff', '--binary', 'HEAD'], {
  encoding: 'utf8',
  maxBuffer: 64 * 1024 * 1024,
});
const omHead = rev.status === 0 ? rev.stdout.trim() : null;
const omDiff = diff.status === 0
  ? createHash('sha256').update(diff.stdout.replaceAll('\r\n', '\n')).digest('hex')
  : null;
const pinHead = '4e4ec4ef084542a7e30eecce56970c7e09c123c9';
const pinDiff = '61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702';

const inputEntries = [];
for (const p of inputs) inputEntries.push(await entry(p));
const sourceEntries = [];
for (const p of sources) sourceEntries.push(await entry(p));
const brief = sourceEntries.find((s) => s.path === 'brief.md');
const outputEntries = [];
for (const p of outputs) outputEntries.push(await entry(p));

for (const e of inputEntries) {
  if (EXPECT[e.path] && EXPECT[e.path] !== e.sha256) problems.push(e.path + ' ' + e.sha256);
}

const commands = [
  {
    id: '01',
    record: 'reconstructed',
    captured_execution: false,
    command: 'node26 work/scripts/audit-mirror.mjs',
    files: ['work/out/cmd/01.cmd.txt', 'work/out/cmd/01.out', 'work/out/cmd/01.err', 'work/out/cmd/01.exit'],
    note: 'Composed by the prior round write-manifest.mjs. Not captured stdout, stderr, or an exit status. Historical execution is unverified.',
  },
  {
    id: '02',
    record: 'reconstructed',
    captured_execution: false,
    command: 'node26 work/scripts/write-manifest.mjs',
    files: ['work/out/cmd/02.cmd.txt', 'work/out/cmd/02.out', 'work/out/cmd/02.err', 'work/out/cmd/02.exit'],
    note: 'Composed by the prior round write-manifest.mjs before that process completed. Not captured stdout, stderr, or an exit status. Historical execution is unverified.',
  },
  {
    id: '03',
    record: 'captured',
    captured_execution: true,
    command: 'node26 work/scripts/audit-mirror.mjs',
    exit: exit03,
    stdout: 'work/out/cmd/03.out',
    stderr: 'work/out/cmd/03.err',
    spawn: 'node26 work/scripts/capture.mjs 03 work/scripts/audit-mirror.mjs',
    note: '03.out and 03.err are the child process stdout and stderr. capture.mjs attached those streams to the files. 03.exit is the child status. 03.wrapper.txt is the spawner status line. Earlier console and shell-redirect copies were not kept.',
  },
];
if (seal) {
  commands.push({
    id: '04',
    record: 'captured',
    captured_execution: true,
    command: 'node26 work/scripts/write-manifest.mjs',
    exit: exit04,
    stdout: 'work/out/cmd/04.out',
    stderr: 'work/out/cmd/04.err',
    spawn: 'node26 work/scripts/capture.mjs 04 work/scripts/write-manifest.mjs',
    note: '04.out and 04.err are the child process stdout and stderr of the pre-seal manifest process. 04.exit is the child status. 04.wrapper.txt is the spawner status line. This seal process is command 05. Command 05 is not an outputs entry.',
  });
}

const manifest = {
  task: 'T15a-afon-mirror-field-audit',
  brief_sha256: brief.sha256,
  inputs: inputEntries,
  sources: sourceEntries,
  outputs: outputEntries,
  commands,
  tool_versions: { node: process.version },
  om_emu: {
    head: omHead,
    rev_parse_exit: rev.status,
    rev_parse_stderr: rev.stderr || '',
    local_diff_sha256_crlf_normalized: omDiff,
    diff_exit: diff.status,
    diff_stderr: diff.stderr || '',
    pin_head: pinHead,
    pin_local_diff_sha256: pinDiff,
    head_matches_pin: omHead === pinHead,
    diff_matches_pin: omDiff === pinDiff,
  },
  self_listing: 'work/evidence-manifest.json is not an outputs entry. A file cannot record a hash of the bytes that contain that hash. Command 05, node26 work/scripts/write-manifest.mjs seal, is the process that adds command 04 to outputs. Command 05 capture files are not outputs entries.',
  prior_reviewed_brief_sha256: 'a4217bed0e3eeade62b14d327ac92e8e8df2780e6d657c024d467246f3ef50d0',
  notes: 'No observation process and no emulator process. identity.json sha256 3d82b5026600fd0443b0bf07b3782ff0db5b01d4076243b8bb6f649d217dc748. Container freeze 28226bd5dce5a281ce0481bb5c78620e932b6c15a44e392c2cb18106bbc0d6cb was not re-hashed. Sol matched the prior round brief hash a4217bed0e3eeade62b14d327ac92e8e8df2780e6d657c024d467246f3ef50d0. This round hashes the current brief.md into brief_sha256. manifest-in.json brief_sha256 f048dad9ba9e9d5fa429c4bb7b6a7339930e0279e812060086aa50b6979c6166 is the workspace pin. Commands 01 and 02 are reconstructed. Command 03 is the filed audit execution. Keyed mirror rows checked here: ' + keyed + '.',
  problems,
};
writeFileSync(join(ROOT, 'work/evidence-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

const lines = [
  'write-manifest ok',
  'seal ' + seal,
  'brief ' + brief.sha256,
  'brief_bytes ' + brief.bytes,
  'prior_reviewed_brief a4217bed0e3eeade62b14d327ac92e8e8df2780e6d657c024d467246f3ef50d0',
  'outputs ' + outputEntries.length,
  'exit03 ' + exit03,
  'exit04 ' + (exit04 === null ? 'pending' : String(exit04)),
  'keyed ' + keyed,
  'om-emu rev-parse exit ' + rev.status + ' head ' + (omHead || ''),
  'om-emu diff exit ' + diff.status + ' sha256 ' + (omDiff || ''),
  'pin head match ' + (omHead === pinHead),
  'pin diff match ' + (omDiff === pinDiff),
  'problems ' + problems.length,
];
if (problems.length) lines.push(problems.join('\n'));
process.stdout.write(lines.join('\n') + '\n');
if (problems.length) process.exitCode = 1;
