// Summarize launcher exit records and completions under work/out.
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
  const id = comp && comp.identity ? comp.identity.sha256 : null;
  lines.push([
    tag,
    'exitOk', exit.ok,
    'valid', exit.valid,
    'mode', exit.mode,
    'plan', exit.plan,
    'childExit', exit.childExit,
    'start', exit.start,
    'end', exit.end,
    'freezeSha', exit.freezeSha,
    'problems', (exit.problems || []).length,
    'problem0', JSON.stringify((exit.problems || [])[0] ?? null),
    'executed', c.executed,
    'expected', c.expected,
    'relationsEval', c.relations && c.relations.evaluated,
    'relationsFailed', c.relations && c.relations.failed,
    'reproduction', c.reproduction && c.reproduction.evaluated,
    'run4Rows', comp ? comp.run4Rows : null,
    'identity', id,
    'boundaryCount', comp && Array.isArray(comp.boundaries) ? comp.boundaries.length : null,
    'skipped', comp ? (comp.realOnlySkipped || []).length : null,
    'completionOk', comp ? comp.ok : null,
  ].join(' '));
}
const text = lines.join('\n') + '\n';
fs.mkdirSync('work/out', { recursive: true });
const name = 'work/out/summary-' + (tags[0] || 'none') + '.txt';
fs.writeFileSync(name, text);
process.stdout.write(text);
