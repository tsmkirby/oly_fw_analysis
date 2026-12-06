// Apply v29/build/mk_*.cjs in comment order to a fresh sealed harness.
// Paths in the generators are rewritten to this copy. Nothing under ref/ is written.
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const WS = process.cwd();
const SEALED = path.join(WS, 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const BUILD = path.join(WS, 'ref/tasks/T30-v29-harness/v29/build');
const REPRO = path.join(WS, 'work/out/repro/harness');
const TWIN = path.join(WS, 'work/out/repro-w29dev/harness');
const GEN = path.join(WS, 'work/scripts/gen');
const OUT = path.join(WS, 'work/out');
const W29 = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness';
const W29DEV = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29dev/work/harness';

const slash = (p) => p.split(path.sep).join('/');
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

// Order is the step number in each generator's first comment.
// Unnumbered scripts are placed by the "run after" notes in mk_cascade2 and by edit dependencies.
const ORDER = [
  ['mk_rel_t29.cjs', 'unnumbered; creates relations_t29_v1 from sealed relations_t15_v10; before mk_rel_t29b'],
  ['mk_rel_t29b.cjs', 'unnumbered; edits relations_t29_v1; after mk_rel_t29'],
  ['mk_exec_v23.cjs', 'unnumbered; mk_cascade2 says run after this'],
  ['mk_real_v25.cjs', 'unnumbered; mk_cascade2 says run after this'],
  ['mk_plan_gate.cjs', 'unnumbered vocabulary step; mk_cascade2 says run after this'],
  ['mk_cascade2.cjs', 'second step'],
  ['mk_r12.cjs', 'third step, after mk_cascade2'],
  ['mk_r12b.cjs', 'fourth step'],
  ['mk_rel_v29b.cjs', 'unnumbered; edits relations_v29_v1; placed after the fourth step and before the fifth'],
  ['mk_v29wire.cjs', 'fifth step, after mk_r12b'],
  ['mk_v29free.cjs', 'sixth step'],
  ['mk_v29s1.cjs', 'seventh step'],
  ['mk_v29nm.cjs', 'eighth step; also writes the w29dev copy'],
  ['mk_v29s2.cjs', 'ninth step'],
  ['mk_v29s3.cjs', 'tenth step'],
  ['mk_v29s4.cjs', 'eleventh step'],
  ['mk_v29s4b.cjs', 'twelfth step'],
  ['mk_v29s5.cjs', 'thirteenth step'],
  ['mk_v29s6.cjs', 'fourteenth step'],
  ['mk_v29s7.cjs', 'fifteenth step'],
  ['mk_v29s8.cjs', 'sixteenth step'],
  ['mk_v29ui.cjs', 'seventeenth step'],
  ['mk_v29s9.cjs', 'eighteenth step'],
  ['mk_v29ui2.cjs', 'nineteenth step'],
  ['mk_v29ui3.cjs', 'twentieth step'],
  ['mk_v29pick.cjs', 'twenty-first step'],
  ['mk_v29s10.cjs', 'twenty-second step'],
  ['mk_v29s11.cjs', 'twenty-third step'],
  ['mk_v29s12.cjs', 'twenty-fourth step'],
  ['mk_v29s13.cjs', 'twenty-fifth step'],
  ['mk_v29s14.cjs', 'twenty-sixth step'],
  ['mk_v29s15.cjs', 'twenty-seventh step'],
  ['mk_v29s16.cjs', 'twenty-eighth step'],
  ['mk_v29s17.cjs', 'twenty-ninth step'],
  ['mk_v29s18.cjs', 'thirtieth step'],
  ['mk_v29s19.cjs', 'thirty-first step'],
  ['mk_v29s20.cjs', 'thirty-second step'],
  ['mk_v29s21.cjs', 'thirty-third step'],
  ['mk_v29s22.cjs', 'thirty-fourth step'],
  ['mk_v29s23.cjs', 'thirty-fifth step'],
  ['mk_v29s24.cjs', 'thirty-sixth step'],
  ['mk_v29s25.cjs', 'thirty-seventh step'],
  ['mk_v29s26.cjs', 'thirty-eighth step'],
  ['mk_v29s27.cjs', 'thirty-ninth step'],
  ['mk_v29s28.cjs', 'fortieth step'],
  ['mk_chain.cjs', 'forty-first step'],
];

const log = [];
const say = (s) => { log.push(s); console.log(s); };

fs.rmSync(path.join(WS, 'work/out/repro'), { recursive: true, force: true });
fs.rmSync(path.join(WS, 'work/out/repro-w29dev'), { recursive: true, force: true });
fs.rmSync(GEN, { recursive: true, force: true });
fs.mkdirSync(REPRO, { recursive: true });
fs.cpSync(SEALED, REPRO, { recursive: true });
fs.mkdirSync(GEN, { recursive: true });
say('fresh sealed copy ' + REPRO);

const reproSlash = slash(REPRO);
const twinSlash = slash(TWIN);
const buildNames = fs.readdirSync(BUILD).filter((n) => n.startsWith('mk_') && n.endsWith('.cjs')).sort();
const orderedNames = ORDER.map((x) => x[0]);
const missingFromOrder = buildNames.filter((n) => !orderedNames.includes(n));
const extraInOrder = orderedNames.filter((n) => !buildNames.includes(n));
say('build mk_*.cjs ' + buildNames.length);
say('order entries ' + orderedNames.length);
say('in build but not in order: ' + (missingFromOrder.join(', ') || '(none)'));
say('in order but not in build: ' + (extraInOrder.join(', ') || '(none)'));

for (const name of buildNames) {
  let s = fs.readFileSync(path.join(BUILD, name), 'utf8');
  const hadDev = s.includes(W29DEV);
  const had = s.includes(W29);
  if (hadDev) s = s.split(W29DEV).join(twinSlash);
  if (had) s = s.split(W29).join(reproSlash);
  if (s.includes('scratchpad/w29')) say('STILL-SCRATCH ' + name);
  fs.writeFileSync(path.join(GEN, name), s);
  say('adjusted ' + name + ' w29=' + had + ' w29dev=' + hadDev);
}

const results = [];
for (let i = 0; i < ORDER.length; i++) {
  const [name, why] = ORDER[i];
  if (name === 'mk_v29nm.cjs') {
    fs.rmSync(path.dirname(TWIN), { recursive: true, force: true });
    fs.cpSync(REPRO, TWIN, { recursive: true });
    say('twin copied for mk_v29nm');
  }
  const script = path.join(GEN, name);
  const r = spawnSync(process.execPath, [script], { encoding: 'utf8' });
  const rec = { n: i + 1, name, why, status: r.status, stdout: (r.stdout || '').trim(), stderr: (r.stderr || '').trim(), error: r.error ? String(r.error) : '' };
  results.push(rec);
  say('STEP ' + rec.n + ' ' + name + ' exit ' + rec.status + ' ' + why);
  if (rec.stdout) say('  stdout ' + rec.stdout.split('\n').slice(0, 4).join(' | '));
  if (rec.stderr) say('  stderr ' + rec.stderr.split('\n').slice(0, 6).join(' | '));
  if (rec.error) say('  error ' + rec.error);
}

const sums = fs.readFileSync(path.join(BUILD, 'SHA256SUMS'), 'utf8').split(/\r?\n/).filter(Boolean);
const compare = [];
for (const line of sums) {
  const m = line.match(/^([0-9a-f]{64}) \*(.+)$/);
  if (!m) continue;
  const name = m[2];
  const buildFile = path.join(BUILD, name);
  const reproFile = path.join(REPRO, name);
  const buildBuf = fs.readFileSync(buildFile);
  const exists = fs.existsSync(reproFile);
  if (!exists) {
    compare.push('MISSING ' + name + ' build ' + sha256(buildBuf) + ' ' + buildBuf.length);
    continue;
  }
  const reproBuf = fs.readFileSync(reproFile);
  const same = buildBuf.equals(reproBuf);
  if (same) {
    compare.push('MATCH ' + name + ' ' + sha256(buildBuf) + ' ' + buildBuf.length);
    continue;
  }
  const buildLf = Buffer.from(buildBuf.toString('utf8').split('\r\n').join('\n'), 'utf8');
  const reproLf = Buffer.from(reproBuf.toString('utf8').split('\r\n').join('\n'), 'utf8');
  compare.push('DIFFER ' + name + ' build ' + sha256(buildBuf) + ' ' + buildBuf.length + ' repro ' + sha256(reproBuf) + ' ' + reproBuf.length + ' lf-equal ' + buildLf.equals(reproLf));
}
say('compare');
for (const c of compare) say(c);
say('steps ok ' + results.filter((r) => r.status === 0).length + '/' + results.length);
say('steps failed ' + results.filter((r) => r.status !== 0).map((r) => r.n + ':' + r.name).join(', '));

fs.writeFileSync(path.join(OUT, 'repro-log.txt'), log.join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'repro-steps.json'), JSON.stringify(results, null, 2) + '\n');

// Additional generators outside build/, paths adjusted to files that exist here.
const extra = [];
function runAdjusted(src, dest, pairs, label) {
  let s = fs.readFileSync(src, 'utf8');
  for (const [a, b] of pairs) {
    if (!s.includes(a)) extra.push(label + ' missing anchor path ' + a);
    s = s.split(a).join(b);
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, s);
  const r = spawnSync(process.execPath, [dest], { encoding: 'utf8' });
  extra.push('EXTRA ' + label + ' exit ' + r.status);
  if ((r.stdout || '').trim()) extra.push('  stdout ' + r.stdout.trim().split('\n').slice(0, 3).join(' | '));
  if ((r.stderr || '').trim()) extra.push('  stderr ' + r.stderr.trim().split('\n').slice(0, 8).join(' | '));
  return r.status === 0;
}

const codecOut = path.join(WS, 'work/out/codec-repro/codec_v4.mjs');
fs.mkdirSync(path.dirname(codecOut), { recursive: true });
const codecSrc = path.join(WS, 'ref/tasks/T30-v29-harness/dev/mk_codec_v4.cjs');
runAdjusted(codecSrc, path.join(GEN, 'mk_codec_v4.cjs'), [
  ['C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs', slash(path.join(SEALED, 'codec_v3.mjs'))],
  ['C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/codec_v4.mjs', slash(codecOut)],
], 'mk_codec_v4');
if (fs.existsSync(codecOut)) {
  const a = fs.readFileSync(codecOut);
  const b = fs.readFileSync(path.join(BUILD, 'codec_v4.mjs'));
  extra.push('codec_v4 vs build equal ' + a.equals(b) + ' repro ' + sha256(a) + ' ' + a.length + ' build ' + sha256(b) + ' ' + b.length);
} else extra.push('codec_v4 repro file absent');

// mk_v29_modules reads a scratchpad that is not in this workspace.
// Try each in-tree file of the source names the script asks for. This is not the declared scratchpad.
const hookFiles = [
  'ref/tasks/T30-v29-harness/dev/a1/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/t34fix/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/row/r2/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/edge/fix/afon_hooks_qm.mjs',
  'ref/tasks/T30-v29-harness/dev/edge/afon_hooks_qm.mjs',
];
const sessionFiles = [
  'ref/tasks/T30-v29-harness/dev/row/session_v6dev.mjs',
  'ref/tasks/T30-v29-harness/dev/row/r2/session_v6dev.mjs',
];
const QMARK = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
const OMARK = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/v29/';
let n = 0;
for (const hook of hookFiles) {
  for (const sess of sessionFiles) {
    n += 1;
    const qDir = path.join(WS, 'work/out/modtry', String(n), 'q');
    const oDir = path.join(WS, 'work/out/modtry', String(n), 'out');
    fs.mkdirSync(qDir, { recursive: true });
    fs.mkdirSync(oDir, { recursive: true });
    fs.copyFileSync(path.join(WS, hook), path.join(qDir, 'afon_hooks_qm.mjs'));
    fs.copyFileSync(path.join(WS, sess), path.join(qDir, 'session_v6dev.mjs'));
    const codecSrcFile = fs.existsSync(codecOut) ? codecOut : path.join(BUILD, 'codec_v4.mjs');
    fs.copyFileSync(codecSrcFile, path.join(qDir, 'codec_v4.mjs'));
    const testSrc = path.join(WS, 'ref/tasks/T30-v29-harness/v29/codec_v4.test.mjs');
    if (fs.existsSync(testSrc)) fs.copyFileSync(testSrc, path.join(qDir, 'codec_v4.test.mjs'));
    const dest = path.join(GEN, 'mk_v29_modules_' + n + '.cjs');
    const ok = runAdjusted(path.join(WS, 'ref/tasks/T30-v29-harness/v29/mk_v29_modules.cjs'), dest, [
      [QMARK, slash(qDir) + '/'],
      [OMARK, slash(oDir) + '/'],
    ], 'mk_v29_modules ' + n + ' hook=' + hook + ' session=' + sess);
    if (!ok) continue;
    for (const produced of ['afon_hooks_v15.mjs', 'session_v6.mjs']) {
      const got = fs.readFileSync(path.join(oDir, produced));
      const want = fs.readFileSync(path.join(BUILD, produced));
      extra.push('modtry ' + n + ' ' + produced + ' equal ' + got.equals(want) + ' ' + sha256(got) + ' build ' + sha256(want));
    }
  }
}

// Declared scratchpad for mk_v29_modules is absent.
extra.push('declared Q exists ' + fs.existsSync(QMARK));
fs.writeFileSync(path.join(OUT, 'repro-extra.txt'), extra.join('\n') + '\n');
for (const line of extra) console.log(line);
