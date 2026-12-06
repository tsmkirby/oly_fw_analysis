import { createHash } from 'node:crypto';
import fs from 'node:fs';
for (const p of [
  'brief.md',
  'TASK.md',
  'templates/result.md',
  'ref/tasks/T30-v29-harness/v29/PLAN.md',
  'ref/tasks/T30-v29-harness/v29/SESSIONS.md',
  'ref/tasks/T46-v29-code-fourth/decision.md',
  'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/out/t15r11-identity/log.jsonl',
]) {
  const b = fs.readFileSync(p);
  process.stdout.write(p + ' ' + createHash('sha256').update(b).digest('hex') + ' ' + b.length + '\n');
}
