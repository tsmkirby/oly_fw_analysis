import fs from 'node:fs';

const tag = process.argv[2] || 't50-identity';
const p = 'work/out/' + tag + '/log.jsonl';
if (!fs.existsSync(p)) {
  process.stdout.write(tag + ' no log\n');
  process.exit(0);
}
const st = fs.statSync(p);
const t = fs.readFileSync(p, 'utf8').trim().split('\n');
const last = JSON.parse(t[t.length - 1]);
let fails = 0;
for (const line of t) if (line.includes('"pass":false')) fails += 1;
const errPath = 'work/out/' + tag + '.launch/stderr.txt';
const err = fs.existsSync(errPath) ? fs.statSync(errPath) : null;
process.stdout.write(JSON.stringify({
  tag, lines: t.length, bytes: st.size, mtime: st.mtime.toISOString(),
  session: last.session, id: last.id, pass: last.pass, failLines: fails,
  stderrBytes: err && err.size, stderrMtime: err && err.mtime.toISOString(),
}) + '\n');
