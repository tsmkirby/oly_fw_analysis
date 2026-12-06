// Assemble work/harness from the sealed T15 harness plus the 17 replayed modules.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const sealed = path.resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const replay = path.resolve('work/replay');
const dest = path.resolve('work/harness');

function walk(dir, rel = '') {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? rel + '/' + ent.name : ent.name;
    const p = path.join(dir, ent.name);
    const st = fs.lstatSync(p);
    if (st.isSymbolicLink()) throw new Error('link in tree: ' + r);
    if (st.isDirectory()) out.push(...walk(p, r));
    else if (st.isFile()) out.push(r);
    else throw new Error('not a regular file: ' + r);
  }
  return out.sort();
}

const sha = (p) => createHash('sha256').update(fs.readFileSync(p)).digest('hex');

if (fs.existsSync(dest)) fs.rmSync(dest, { recursive: true, force: true });
fs.cpSync(sealed, dest, { recursive: true });
const modules = fs.readdirSync(replay).filter((f) => f.endsWith('.mjs')).sort();
for (const m of modules) fs.copyFileSync(path.join(replay, m), path.join(dest, m));

const a = walk(sealed);
const b = walk(dest);
const aSet = new Set(a);
const bSet = new Set(b);
const added = b.filter((x) => !aSet.has(x));
const removed = a.filter((x) => !bSet.has(x));
const changed = [];
let unchanged = 0;
for (const f of a) {
  if (!bSet.has(f)) continue;
  const hs = sha(path.join(sealed, f));
  const hd = sha(path.join(dest, f));
  if (hs !== hd) changed.push({ file: f, sealed: hs, harness: hd });
  else unchanged += 1;
}
const lines = [];
lines.push('sealed files ' + a.length);
lines.push('harness files ' + b.length);
lines.push('added ' + added.length);
for (const f of added) lines.push('ADDED ' + f + ' ' + sha(path.join(dest, f)));
lines.push('changed ' + changed.length);
for (const c of changed) lines.push('CHANGED ' + c.file + ' sealed ' + c.sealed + ' harness ' + c.harness);
lines.push('removed ' + removed.length);
for (const f of removed) lines.push('REMOVED ' + f);
lines.push('unchanged ' + unchanged);
const text = lines.join('\n') + '\n';
fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/assemble.txt', text);
fs.writeFileSync('work/out/assemble.json', JSON.stringify({ sealed: a.length, harness: b.length, added, removed, changed, unchanged }, null, 2) + '\n');
process.stdout.write(text);
