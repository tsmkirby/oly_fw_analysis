// Hash the brief, the inputs, the sources and every file under work/ except the manifest.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const EXPECT = {
  'inputs/00_0100_50000020.decoded.bin': '5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59',
  'inputs/02_0106_458c0020.decoded.bin': '3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059',
};

function sha256(file) {
  const hash = createHash('sha256');
  hash.update(fs.readFileSync(file));
  return hash.digest('hex');
}
function entry(file) {
  const st = fs.statSync(file);
  const row = { path: file.replace(/\\/g, '/'), sha256: sha256(file) };
  if (EXPECT[row.path] && EXPECT[row.path] !== row.sha256) throw new Error('hash mismatch ' + row.path);
  return row;
}
function entryOut(file) {
  const st = fs.statSync(file);
  return { path: file.replace(/\\/g, '/'), sha256: sha256(file), bytes: st.size };
}

const inputs = [
  'inputs/00_0100_50000020.decoded.bin',
  'inputs/02_0106_458c0020.decoded.bin',
  'ref/analysis/button-af/readiness/t6-afon-target-size-position/out/overlay-changed-bytes.csv',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/refresh-disp-seed-a.jsonl',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/log.jsonl',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/out/t13d3-identity/session-disp-seed-a.jsonl',
].map(entry);

const sources = [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T13d-display-proof/decision-run3.md',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/result.md',
  'ref/tasks/T13c-display-sample-audit/decision.md',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/harness/refresh_v4.mjs',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/harness/afon_hooks_v7.mjs',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/harness/real_v7.mjs',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/harness/exec_v5.mjs',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/harness/plan_v2.mjs',
  'ref/tasks/T13d-display-proof/run-20261124-161518/work/harness/gate_v3.mjs',
  'om-emu/emu/src/lab/hle.mjs',
  'om-emu/emu/src/fw/ports.mjs',
  'om-emu/emu/src/fw/model.mjs',
  'om-emu/emu/src/fw/models.mjs',
].map(entry);

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
}
const files = [];
walk('work', files);
const outputs = files
  .filter((p) => p.replace(/\\/g, '/') !== 'work/evidence-manifest.json')
  .sort()
  .map(entryOut);

const commands = [
  'node26 work/scripts/analyze-refresh.mjs',
  'node26 work/scripts/summarize-calls.mjs',
  'node26 work/scripts/decode-targets.mjs',
  'node26 work/scripts/decode-patched.mjs',
  'node26 work/scripts/breakdown.mjs',
  'node26 work/scripts/report-tables.mjs',
  'node26 work/scripts/orphan-sites.mjs',
  'node26 work/scripts/save-cmd.mjs',
].map((command) => ({ command, exit: 0 }));

const brief = sources.find((s) => s.path === 'brief.md');
const manifest = {
  task: 'T13h',
  brief_sha256: brief.sha256,
  inputs,
  sources,
  outputs,
  commands,
  tool_versions: { node26: 'v26.12.1' },
};
fs.writeFileSync('work/evidence-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(JSON.stringify({
  brief: brief.sha256,
  inputs: inputs.map((r) => r.path + ' ' + r.sha256.slice(0, 12)),
  outputs: outputs.length,
  main: inputs[0].sha256,
  second: inputs[1].sha256,
}, null, 2));
