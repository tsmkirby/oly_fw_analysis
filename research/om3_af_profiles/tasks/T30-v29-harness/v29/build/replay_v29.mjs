// replay_v29 (v29, Opus 2026-12-06; T43 decision W4): one ordered clean replay of the v29 build from archived inputs.
// Inputs: the sealed T15 harness (read-only), build/diffs/*.diff (each derived module against its sealed parent) and
// build/sources/ (the new modules, which have no sealed parent). Output: a directory holding the 17 modules, each hashed
// and compared with build/SHA256SUMS. Never writes outside the output directory.
// Usage (workspace root): node <build>/replay_v29.mjs <sealed-harness-dir> <build-dir> <out-dir>
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const [sealed, build, out] = process.argv.slice(2).map((p) => path.resolve(p));
if (!sealed || !build || !out) { console.error('usage: replay_v29.mjs <sealed-harness-dir> <build-dir> <out-dir>'); process.exit(2); }
if (fs.existsSync(out) && fs.readdirSync(out).length) { console.error('refusing a non-empty output directory'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const sha = (b) => createHash('sha256').update(b).digest('hex');
const lf = (s) => s.split('\r\n').join('\n');

// The derived modules, in order, with their sealed parents (BUILD.md table).
const DERIVED = [
  ['codec_v4', 'codec_v3'], ['afon_hooks_v15', 'afon_hooks_v14'], ['session_v6', 'session_v5'], ['relations_t29_v1', 'relations_t15_v10'],
  ['plan_v16', 'plan_v15'], ['gate_v17', 'gate_v16'], ['exec_v23', 'exec_v22'], ['real_v25', 'real_v24'], ['fake_v19', 'fake_v18'],
  ['run_v29', 'run_v28'], ['launch_v29', 'launch_v28'], ['exitcheck_v29', 'exitcheck_v28'], ['make_freeze_v29', 'make_freeze_v28'],
];
const NEW = ['grid_v29', 'relations_v29_v1', 'v29_fixtures', 'test_v30'];

// A strict unified-diff applier: every context and removed line must match the parent exactly (after CRLF -> LF).
function applyDiff(parentText, diffText, name) {
  const src = lf(parentText).split('\n');
  const lines = lf(diffText).split('\n');
  const res = [];
  let at = 0; // next unread parent line (0-based)
  let i = 0;
  while (i < lines.length && !lines[i].startsWith('@@')) i += 1;
  while (i < lines.length) {
    const m = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(lines[i]);
    if (!m) { if (lines[i] === '') { i += 1; continue; } throw new Error(name + ': bad hunk header at diff line ' + (i + 1)); }
    const start = Number(m[1]) - (Number(m[2] ?? 1) === 0 ? 0 : 1);
    while (at < start) res.push(src[at++]);
    i += 1;
    while (i < lines.length && !lines[i].startsWith('@@')) {
      const l = lines[i];
      if (l.startsWith('\\')) { i += 1; continue; } // "\ No newline at end of file"
      const tag = l[0], body = l.slice(1);
      if (tag === ' ' || tag === '-') {
        if (src[at] !== body) throw new Error(name + ': context mismatch at parent line ' + (at + 1));
        if (tag === ' ') res.push(body);
        at += 1;
      } else if (tag === '+') res.push(body);
      else if (l === '' && i === lines.length - 1) { /* trailing newline of the diff file */ }
      else throw new Error(name + ': bad diff line ' + (i + 1));
      i += 1;
    }
  }
  while (at < src.length) res.push(src[at++]);
  return res.join('\n');
}

const want = new Map(fs.readFileSync(path.join(build, 'SHA256SUMS'), 'utf8').trim().split('\n').map((l) => { const [h, f] = l.trim().split(/\s+\*?/); return [f.replace(/^\*/, ''), h]; }));
const report = [];
for (const [name, parent] of DERIVED) {
  const text = applyDiff(fs.readFileSync(path.join(sealed, parent + '.mjs'), 'utf8'), fs.readFileSync(path.join(build, 'diffs', name + '.diff'), 'utf8'), name);
  fs.writeFileSync(path.join(out, name + '.mjs'), text);
}
for (const name of NEW) fs.copyFileSync(path.join(build, 'sources', name + '.mjs'), path.join(out, name + '.mjs'));
let bad = 0;
for (const name of [...DERIVED.map((d) => d[0]), ...NEW]) {
  const got = sha(fs.readFileSync(path.join(out, name + '.mjs')));
  const ok = got === want.get(name + '.mjs');
  if (!ok) bad += 1;
  report.push((ok ? 'MATCH ' : 'DIFFER ') + name + '.mjs ' + got);
}
if (want.size !== DERIVED.length + NEW.length) { bad += 1; report.push('SHA256SUMS lists ' + want.size + ' modules, the replay produces ' + (DERIVED.length + NEW.length)); }
console.log(report.join('\n'));
console.log((DERIVED.length + NEW.length - bad) + '/' + (DERIVED.length + NEW.length) + ' match');
process.exitCode = bad ? 1 : 0;
