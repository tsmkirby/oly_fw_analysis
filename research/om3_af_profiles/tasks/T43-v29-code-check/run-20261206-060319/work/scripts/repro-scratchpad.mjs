// The declared scratchpad is still on this machine. Read it; write only under work/.
// 1. Run mk_v29_modules.cjs with its Q path unchanged and OUT redirected here.
// 2. Compare the scratchpad w29 harness files named in SHA256SUMS with the build.
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const WS = process.cwd();
const BUILD = path.join(WS, 'ref/tasks/T30-v29-harness/v29/build');
const PAD = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad';
const Q = PAD + '/qm/work/scripts/';
const OUT = path.join(WS, 'work/out/scratchpad-v29');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const lines = [];
const say = (s) => { lines.push(s); console.log(s); };

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const src = fs.readFileSync(path.join(WS, 'ref/tasks/T30-v29-harness/v29/mk_v29_modules.cjs'), 'utf8');
const dest = path.join(WS, 'work/scripts/gen/mk_v29_modules_scratchpad.cjs');
const replaced = src.split(PAD + '/v29/').join(OUT.split(path.sep).join('/') + '/');
if (replaced === src) say('OUT path was not replaced');
if (!replaced.includes(Q)) say('Q path missing after edit');
fs.writeFileSync(dest, replaced);
const r = spawnSync(process.execPath, [dest], { encoding: 'utf8' });
say('mk_v29_modules scratchpad Q exit ' + r.status);
if (r.stdout) say('stdout ' + r.stdout.trim());
if (r.stderr) say('stderr ' + r.stderr.trim().split('\n').slice(0, 12).join(' | '));
for (const name of ['afon_hooks_v15.mjs', 'session_v6.mjs', 'codec_v4.mjs', 'codec_v4.test.mjs']) {
  const produced = path.join(OUT, name);
  const buildName = name === 'codec_v4.test.mjs' ? null : name;
  if (!fs.existsSync(produced)) { say('absent ' + name); continue; }
  const got = fs.readFileSync(produced);
  say('produced ' + name + ' ' + sha(got) + ' ' + got.length);
  if (buildName && fs.existsSync(path.join(BUILD, buildName))) {
    const want = fs.readFileSync(path.join(BUILD, buildName));
    say('vs build ' + name + ' equal ' + got.equals(want));
  }
  const published = path.join(PAD, 'v29', name);
  if (fs.existsSync(published)) {
    const old = fs.readFileSync(published);
    say('vs scratchpad v29/' + name + ' equal ' + got.equals(old) + ' old ' + sha(old));
  }
}

const sums = fs.readFileSync(path.join(BUILD, 'SHA256SUMS'), 'utf8').split(/\r?\n/).filter(Boolean);
const harness = path.join(PAD, 'w29/work/harness');
say('scratchpad harness ' + harness + ' exists ' + fs.existsSync(harness));
for (const line of sums) {
  const m = line.match(/^([0-9a-f]{64}) \*(.+)$/);
  if (!m) continue;
  const file = path.join(harness, m[2]);
  if (!fs.existsSync(file)) { say('scratch-harness MISSING ' + m[2]); continue; }
  const buf = fs.readFileSync(file);
  say((sha(buf) === m[1] ? 'scratch-harness MATCH ' : 'scratch-harness DIFFER ') + m[2] + ' ' + sha(buf) + ' ' + buf.length);
}
fs.writeFileSync(path.join(WS, 'work/out/repro-scratchpad.txt'), lines.join('\n') + '\n');
