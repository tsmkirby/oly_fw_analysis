// Static checks on the assembled harness (work/harness).
// 1. Import specifiers of the real-chain modules named in the brief.
// 2. exitcheck_v29 required loads versus that set.
// 3. plan_v16 validatePlans().
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const WS = process.cwd();
const H = path.join(WS, 'work/harness');
const OUT = path.join(WS, 'work/out');
const CHAIN = [
  'run_v29.mjs', 'exec_v23.mjs', 'plan_v16.mjs', 'gate_v17.mjs', 'real_v25.mjs',
  'session_v6.mjs', 'afon_hooks_v15.mjs', 'relations_t29_v1.mjs', 'relations_v29_v1.mjs',
  'grid_v29.mjs', 'codec_v4.mjs',
];
const BRIEF_SET = [...CHAIN];

function classify(spec) {
  if (spec.startsWith('node:') || spec.startsWith('node:')) return 'builtin';
  if (/^[A-Za-z]:[\\/]/.test(spec) || spec.startsWith('file:///') || spec.startsWith('\\\\')) return 'machine-absolute';
  if (spec.startsWith('./') || spec.startsWith('../')) {
    if (spec.includes('/ref/') || spec.startsWith('../ref/') || spec.startsWith('../../ref/')) return 'relative-ref';
    return 'relative';
  }
  if (spec === 'ref' || spec.startsWith('ref/') || spec.includes('/ref/')) return 'ref-mounted';
  if (spec.startsWith('om-emu/') || spec === 'om-emu') return 'workspace-om-emu';
  return 'other';
}

const importLines = [];
const absoluteHits = [];
for (const name of CHAIN) {
  const file = path.join(H, name);
  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split(/\n/);
  lines.forEach((line, i) => {
    const n = i + 1;
    if (/[A-Za-z]:[\\/]|file:\/\/\//.test(line)) absoluteHits.push(name + ':' + n + ': ' + line.trim());
    for (const m of line.matchAll(/(?:path\.)?resolve\(\s*['"]([^'"]+)['"]/g)) {
      importLines.push({ name, n, spec: m[1], kind: 'resolve:' + classify(m[1]), line: line.trim() });
    }
    const specs = [];
    const keep = (spec) => {
      if (/\s/.test(spec)) return;
      if (spec.startsWith('.') || spec.startsWith('node:') || spec.startsWith('ref/') || spec.startsWith('file:')) specs.push(spec);
    };
    for (const m of line.matchAll(/from\s+['"]([^'"]+)['"]/g)) keep(m[1]);
    for (const m of line.matchAll(/^\s*import\s+['"]([^'"]+)['"]/g)) keep(m[1]);
    for (const m of line.matchAll(/import\s*\(\s*['"]([^'"]+)['"]/g)) keep(m[1]);
    for (const m of line.matchAll(/import\s*\(\s*local\(\s*['"]([^'"]+)['"]\s*\)/g)) keep('./' + m[1]);
    for (const spec of specs) importLines.push({ name, n, spec, kind: classify(spec), line: line.trim() });
  });
  // dynamic import of a computed path: record the whole line
  lines.forEach((line, i) => {
    if (!line.includes('import(')) return;
    if (/import\s*\(\s*['"]/.test(line) || /import\s*\(\s*local\(/.test(line)) return;
    importLines.push({ name, n: i + 1, spec: '(computed)', kind: 'computed', line: line.trim() });
  });
}

const byKind = {};
for (const row of importLines) (byKind[row.kind] ||= []).push(row);
const out = [];
out.push('chain modules ' + CHAIN.join(', '));
out.push('import rows ' + importLines.length);
out.push('machine-absolute source lines ' + absoluteHits.length);
for (const h of absoluteHits) out.push('ABS ' + h);
for (const kind of Object.keys(byKind).sort()) {
  out.push('KIND ' + kind + ' ' + byKind[kind].length);
  for (const row of byKind[kind]) out.push('  ' + row.name + ':' + row.n + ' [' + row.kind + '] ' + row.spec);
}
fs.writeFileSync(path.join(OUT, 'static-imports.txt'), out.join('\n') + '\n');
console.log(out.join('\n'));

const exitMod = await import(pathToFileURL(path.join(H, 'exitcheck_v29.mjs')).href);
const required = exitMod.REQUIRED_LOADS;
const real = [...required, ...exitMod.MODE_LOADS.real];
const fake = [...required, ...exitMod.MODE_LOADS.fake];
const capture = [...required, ...exitMod.MODE_LOADS.capture];
const diff = (label, got) => {
  const missing = BRIEF_SET.filter((x) => !got.includes(x));
  const extra = got.filter((x) => !BRIEF_SET.includes(x));
  return [
    label + ' count ' + got.length,
    label + ' list ' + got.join(', '),
    label + ' missing-from-this-set ' + (missing.join(', ') || '(none)'),
    label + ' extra-beyond-brief ' + (extra.join(', ') || '(none)'),
    label + ' exact ' + (missing.length === 0 && extra.length === 0),
  ];
};
const setLines = [
  'brief set ' + BRIEF_SET.join(', '),
  ...diff('REQUIRED_LOADS', required),
  ...diff('real REQUIRED+MODE', real),
  ...diff('fake REQUIRED+MODE', fake),
  ...diff('capture REQUIRED+MODE', capture),
  'MODE_LOADS.real ' + exitMod.MODE_LOADS.real.join(', '),
  'MODE_LOADS.fake ' + exitMod.MODE_LOADS.fake.join(', '),
  'MODE_LOADS.capture ' + exitMod.MODE_LOADS.capture.join(', '),
];
fs.writeFileSync(path.join(OUT, 'exitcheck-set.txt'), setLines.join('\n') + '\n');
console.log(setLines.join('\n'));

const plan = await import(pathToFileURL(path.join(H, 'plan_v16.mjs')).href);
const problems = plan.validatePlans();
const planLines = [
  'validatePlans count ' + problems.length,
  ...problems.map((p, i) => 'PROBLEM ' + (i + 1) + ' ' + p),
];
fs.writeFileSync(path.join(OUT, 'validate-plans.txt'), planLines.join('\n') + '\n');
console.log(planLines.join('\n'));
fs.writeFileSync(path.join(OUT, 'static-checks.txt'),
  'command: node26 work/scripts/static-checks.mjs\nexit: 0\n\n'
  + fs.readFileSync(path.join(OUT, 'static-imports.txt'), 'utf8') + '\n'
  + fs.readFileSync(path.join(OUT, 'exitcheck-set.txt'), 'utf8') + '\n'
  + fs.readFileSync(path.join(OUT, 'validate-plans.txt'), 'utf8'));
