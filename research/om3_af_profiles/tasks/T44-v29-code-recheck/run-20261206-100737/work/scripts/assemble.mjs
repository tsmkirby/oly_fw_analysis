// Assemble work/harness from the sealed T15 harness plus the 17 replayed modules.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sealed = path.resolve(root, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const replay = path.resolve(root, 'work/replay');
const dest = path.resolve(root, 'work/harness');
const slash = (p) => p.split(path.sep).join('/');

function sha(p) {
  const b = fs.readFileSync(p);
  return { sha256: createHash('sha256').update(b).digest('hex'), bytes: b.length };
}
function listFiles(dir) {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isSymbolicLink()) throw new Error('link in tree: ' + p);
      if (e.isDirectory()) walk(p);
      else if (e.isFile()) out.push(slash(path.relative(dir, p)));
      else throw new Error('not a file: ' + p);
    }
  };
  walk(dir);
  return out.sort();
}

if (fs.existsSync(dest)) throw new Error('work/harness already exists');
fs.cpSync(sealed, dest, { recursive: true });
const modules = fs.readdirSync(replay).filter((f) => f.endsWith('.mjs')).sort();
for (const m of modules) fs.copyFileSync(path.join(replay, m), path.join(dest, m));

const sealedFiles = listFiles(sealed);
const harnessFiles = listFiles(dest);
const sealedSet = new Set(sealedFiles);
const harnessSet = new Set(harnessFiles);
const removed = sealedFiles.filter((f) => !harnessSet.has(f));
const added = [];
const changed = [];
let unchanged = 0;
for (const f of harnessFiles) {
  if (!sealedSet.has(f)) added.push({ path: f, ...sha(path.join(dest, f)) });
  else {
    const a = sha(path.join(sealed, f));
    const b = sha(path.join(dest, f));
    if (a.sha256 !== b.sha256 || a.bytes !== b.bytes) changed.push({ path: f, sealed: a, harness: b });
    else unchanged += 1;
  }
}

const report = {
  sealedFiles: sealedFiles.length,
  harnessFiles: harnessFiles.length,
  unchanged,
  added,
  changed,
  removed,
  replayModules: modules,
};
const text = [
  'sealed ' + sealedFiles.length,
  'harness ' + harnessFiles.length,
  'unchanged ' + unchanged,
  'added ' + added.length,
  'changed ' + changed.length,
  'removed ' + removed.length,
  ...added.map((a) => 'ADD ' + a.path + ' ' + a.sha256 + ' ' + a.bytes),
  ...changed.map((c) => 'CHG ' + c.path + ' sealed ' + c.sealed.sha256 + ' harness ' + c.harness.sha256),
  ...removed.map((r) => 'DEL ' + r),
].join('\n') + '\n';
fs.mkdirSync(path.join(root, 'work/out'), { recursive: true });
fs.writeFileSync(path.join(root, 'work/out/assemble.txt'), text);
fs.writeFileSync(path.join(root, 'work/out/assemble.json'), JSON.stringify(report, null, 2) + '\n');
process.stdout.write(text);
