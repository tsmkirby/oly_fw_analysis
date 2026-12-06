// Assemble work/harness: sealed T15 harness, then every .mjs from v29/build.
// Verify SHA256SUMS. List files that differ from the sealed copy, and new files.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const WS = process.cwd();
const SEALED = path.join(WS, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const BUILD = path.join(WS, 'ref/tasks/T30-v29-harness/v29/build');
const HARNESS = path.join(WS, 'work/harness');
const OUT = path.join(WS, 'work/out');
fs.mkdirSync(OUT, { recursive: true });

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const rel = (root, file) => path.relative(root, file).split(path.sep).join('/');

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

const lines = [];
const log = (s) => { lines.push(s); console.log(s); };

log('assemble');
log('sealed ' + SEALED);
log('build ' + BUILD);
log('dest ' + HARNESS);

if (fs.existsSync(HARNESS)) fs.rmSync(HARNESS, { recursive: true, force: true });
fs.cpSync(SEALED, HARNESS, { recursive: true });
log('copied sealed file count ' + walk(HARNESS).length);

const sumsText = fs.readFileSync(path.join(BUILD, 'SHA256SUMS'), 'utf8').replace(/^\uFEFF/, '');
const listed = [];
const sumProblems = [];
for (const line of sumsText.split(/\r?\n/)) {
  if (!line.trim()) continue;
  const m = line.match(/^([0-9a-f]{64}) \*(.+)$/);
  if (!m) { sumProblems.push('unparsed: ' + line); continue; }
  const name = m[2];
  const file = path.join(BUILD, name);
  if (!fs.existsSync(file)) { sumProblems.push('missing ' + name); continue; }
  const buf = fs.readFileSync(file);
  const got = sha256(buf);
  const ok = got === m[1];
  listed.push({ name, expect: m[1], got, bytes: buf.length, ok });
  if (!ok) sumProblems.push('mismatch ' + name + ' ' + got);
}
log('SHA256SUMS entries ' + listed.length + ' problems ' + sumProblems.length);
for (const p of sumProblems) log('SUM ' + p);
for (const row of listed) log((row.ok ? 'SUM-OK ' : 'SUM-BAD ') + row.got + ' ' + row.bytes + ' ' + row.name);

const buildFiles = fs.readdirSync(BUILD);
const buildMjs = buildFiles.filter((n) => n.endsWith('.mjs'));
const notInSums = buildMjs.filter((n) => !listed.some((r) => r.name === n));
const sumsNotMjs = listed.filter((r) => !r.name.endsWith('.mjs')).map((r) => r.name);
log('build directory entries ' + buildFiles.length);
log('build mjs ' + buildMjs.length + ' not in SHA256SUMS: ' + (notInSums.join(', ') || '(none)'));
log('SHA256SUMS names that are not .mjs: ' + (sumsNotMjs.join(', ') || '(none)'));
log('build non-mjs: ' + buildFiles.filter((n) => !n.endsWith('.mjs')).join(', '));

for (const name of buildMjs) {
  fs.copyFileSync(path.join(BUILD, name), path.join(HARNESS, name));
}
log('overlaid mjs ' + buildMjs.length);

const sealedSet = new Map(walk(SEALED).map((p) => [rel(SEALED, p), p]));
const harnessSet = new Map(walk(HARNESS).map((p) => [rel(HARNESS, p), p]));
const changed = [];
const added = [];
const removed = [];
for (const [name, file] of harnessSet) {
  const prior = sealedSet.get(name);
  if (!prior) { added.push(name); continue; }
  const a = fs.readFileSync(prior);
  const b = fs.readFileSync(file);
  if (!a.equals(b)) changed.push({ name, sealed: sha256(a), harness: sha256(b), sealedBytes: a.length, harnessBytes: b.length });
}
for (const name of sealedSet.keys()) if (!harnessSet.has(name)) removed.push(name);
changed.sort((a, b) => (a.name < b.name ? -1 : 1));
added.sort();
removed.sort();
log('changed ' + changed.length);
for (const c of changed) log('CHANGED ' + c.name + ' sealed ' + c.sealed + ' ' + c.sealedBytes + ' harness ' + c.harness + ' ' + c.harnessBytes);
log('new ' + added.length);
for (const n of added) {
  const b = fs.readFileSync(harnessSet.get(n));
  log('NEW ' + n + ' ' + sha256(b) + ' ' + b.length);
}
log('removed ' + removed.length);
for (const n of removed) log('REMOVED ' + n);

function describe(p) {
  const st = fs.lstatSync(p);
  let real = '';
  try { real = fs.realpathSync.native(p); } catch (e) { real = 'realpath failed ' + e.message; }
  return {
    path: p,
    directory: st.isDirectory(),
    symlink: st.isSymbolicLink(),
    real,
  };
}
const refPath = path.resolve(WS, 'ref');
const emuPath = path.resolve(WS, 'om-emu');
const refInfo = describe(refPath);
const emuInfo = describe(emuPath);
const menu = path.join(emuPath, 'emu/src/lab/menu.mjs');
const lib = path.join(refPath, 'tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs');
log('MOUNT ref ' + JSON.stringify(refInfo));
log('MOUNT om-emu ' + JSON.stringify(emuInfo));
log('MOUNT menu.mjs ' + fs.existsSync(menu) + ' ' + menu);
log('MOUNT lib_valid_t9d.mjs ' + fs.existsSync(lib) + ' ' + lib);
log('MOUNT harness resolves WS to ' + path.resolve(HARNESS, '..', '..'));
log('codec_v4.test.mjs in build ' + fs.existsSync(path.join(BUILD, 'codec_v4.test.mjs')));
log('codec_v4.test.mjs in harness ' + fs.existsSync(path.join(HARNESS, 'codec_v4.test.mjs')));
log('codec_v4.test.mjs in v29 ' + fs.existsSync(path.join(WS, 'ref/tasks/T30-v29-harness/v29/codec_v4.test.mjs')));

fs.writeFileSync(path.join(OUT, 'assemble.txt'), lines.join('\n') + '\n');
