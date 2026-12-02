import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const hashFile = (p) => {
  const b = readFileSync(p);
  return { path: p.replaceAll('\\', '/'), sha256: createHash('sha256').update(b).digest('hex'), bytes: b.length };
};

const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin',
].map(hashFile);

const sources = [
  'brief.md',
  'work/scripts/afon_hooks_qm.mjs',
  'work/scripts/qm_v1.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/plan_v15.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/session_v5.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/real_v24.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/afon_hooks_v14.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/predicates_v3.mjs',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs',
  'ref/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs',
  'om-emu/emu/src/fw/model.mjs',
  'om-emu/emu/src/fw/board.mjs',
  'om-emu/emu/src/lab/menu.mjs',
  'om-emu/emu/src/lab/display.mjs',
  'om-emu/emu/checks/lib/png.mjs',
  'om-emu/emu/src/dev/vsc.mjs',
  'om-emu/emu/src/dev/vsccompose.mjs',
  'om-emu/emu/src/dev/vsccompose2.mjs',
].map(hashFile);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const outputs = walk('work')
  .map((p) => p.replaceAll('\\', '/'))
  .filter((p) => p !== 'work/evidence-manifest.json')
  .sort()
  .map(hashFile);

const doc = {
  task: 'T29-quick-move-link-prototype',
  brief_sha256: sources.find((s) => s.path === 'brief.md').sha256,
  inputs,
  sources,
  outputs,
  commands: [
    {
      id: 'q11',
      command: 'node26 work/scripts/qm_v1.mjs cand q11',
      env: { QM_LINK: null },
      exit: 0,
      command_file: 'work/out/cmd/q11-command.txt',
      stdout: 'work/out/cmd/q11-stdout.txt',
      stderr: 'work/out/cmd/q11-stderr.txt',
      exit_file: 'work/out/cmd/q11-exit.txt',
    },
    {
      id: 'q12',
      command: 'node26 work/scripts/qm_v1.mjs cand q12',
      env: { QM_LINK: '1' },
      exit: 0,
      command_file: 'work/out/cmd/q12-command.txt',
      stdout: 'work/out/cmd/q12-stdout.txt',
      stderr: 'work/out/cmd/q12-stderr.txt',
      exit_file: 'work/out/cmd/q12-exit.txt',
    },
    {
      id: 'q13',
      command: 'node26 work/scripts/qm_v1.mjs stock q13',
      env: { QM_LINK: null },
      exit: 0,
      command_file: 'work/out/cmd/q13-command.txt',
      stdout: 'work/out/cmd/q13-stdout.txt',
      stderr: 'work/out/cmd/q13-stderr.txt',
      exit_file: 'work/out/cmd/q13-exit.txt',
    },
  ],
  tool_versions: { node: process.version },
};

writeFileSync('work/evidence-manifest.json', JSON.stringify(doc, null, 2) + '\n');
console.log('outputs', outputs.length, 'brief', doc.brief_sha256, 'node', process.version);
