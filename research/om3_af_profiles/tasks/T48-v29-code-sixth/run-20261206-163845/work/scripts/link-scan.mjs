// Report reparse points under the trees make_freeze_v29 enumerates, plus inputs.
import fs from 'node:fs';
import path from 'node:path';

function scan(logical) {
  const root = path.resolve(logical);
  const st0 = fs.lstatSync(root);
  const problems = [];
  let files = 0;
  let dirs = 0;
  let links = 0;
  let other = 0;
  if (st0.isSymbolicLink()) {
    links += 1;
    problems.push(logical + ' (the root is a link)');
    return { logical, files, dirs, links, other, problems };
  }
  const walk = (dir, rel) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      const lg = rel + '/' + ent.name;
      const st = fs.lstatSync(p);
      if (st.isSymbolicLink()) { links += 1; problems.push(lg); continue; }
      if (st.isDirectory()) { dirs += 1; walk(p, lg); }
      else if (st.isFile()) files += 1;
      else { other += 1; problems.push('other ' + lg); }
    }
  };
  walk(root, logical);
  return { logical, files, dirs, links, other, problems };
}

const roots = ['om-emu/emu', 'om-emu/unpacked', 'om-emu/artifacts', 'inputs', 'work/harness'];
const report = [];
for (const r of roots) {
  if (!fs.existsSync(r)) { report.push({ logical: r, missing: true }); continue; }
  report.push(scan(r));
}
const text = JSON.stringify(report, null, 2) + '\n';
fs.mkdirSync('work/out', { recursive: true });
fs.writeFileSync('work/out/link-scan.txt', text);
process.stdout.write(text);
