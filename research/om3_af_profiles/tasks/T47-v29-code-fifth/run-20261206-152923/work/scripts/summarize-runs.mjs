// Summarize capture and fake-launch exit records under work/out.
import fs from 'node:fs';
import path from 'node:path';

const tags = process.argv.slice(2);
const lines = [];
for (const tag of tags) {
  const launch = path.resolve('work/out', tag + '.launch', 'exit.json');
  const complete = path.resolve('work/out', tag, 'complete.json');
  if (!fs.existsSync(launch)) { lines.push(tag + ' MISSING exit'); continue; }
  const exit = JSON.parse(fs.readFileSync(launch, 'utf8'));
  const comp = fs.existsSync(complete) ? JSON.parse(fs.readFileSync(complete, 'utf8')) : null;
  const c = exit.completion || {};
  lines.push([
    tag,
    'exitOk', exit.ok,
    'valid', exit.valid,
    'mode', exit.mode,
    'captureComplete', exit.captureComplete ?? null,
    'problems', (exit.problems || []).length,
    'problem0', JSON.stringify((exit.problems || [])[0] ?? null),
    'executed', c.executed,
    'expected', c.expected,
    'relationsEval', c.relations && c.relations.evaluated,
    'relationsFailed', c.relations && c.relations.failed,
    'reproduction', c.reproduction && c.reproduction.evaluated,
    'boundaries', comp ? JSON.stringify(comp.boundaries) : null,
    'skipped', comp ? (comp.realOnlySkipped || []).length : null,
    'run4Rows', comp ? comp.run4Rows : null,
  ].join(' '));
}
const text = lines.join('\n') + '\n';
fs.mkdirSync('work/out', { recursive: true });
const name = 'work/out/summary-' + tags[0] + '.txt';
fs.writeFileSync(name, text);
process.stdout.write(text);
