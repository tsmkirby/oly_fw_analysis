// Compare each completion's boundaries with plan_v16 V29_BOUNDARIES.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const plan = await import(pathToFileURL(path.resolve('work/harness/plan_v16.mjs')).href);
const tags = process.argv.slice(2);
const lines = [];
let bad = 0;
for (const tag of tags) {
  const completePath = path.resolve('work/out', tag, 'complete.json');
  if (!fs.existsSync(completePath)) { lines.push(tag + ' MISSING complete.json'); bad += 1; continue; }
  const comp = JSON.parse(fs.readFileSync(completePath, 'utf8'));
  const runsV29 = Array.isArray(comp.realOnlySkipped)
    ? (comp.boundaries && comp.boundaries.length > 0) || (comp.executed || []).some((id) => id.startsWith('v-'))
    : false;
  const sessions = plan.sessionsFor(comp.plan, comp.mode);
  const want = sessions.some((s) => s.v29) ? [...plan.V29_BOUNDARIES] : [];
  const got = comp.boundaries || [];
  const same = JSON.stringify(got) === JSON.stringify(want);
  if (!same) bad += 1;
  lines.push(tag + ' plan=' + comp.plan + ' mode=' + comp.mode + ' v29Sessions=' + sessions.filter((s) => s.v29).length + ' same=' + same + ' got=' + got.length + ' want=' + want.length);
  if (!same) {
    lines.push('  WANT ' + JSON.stringify(want));
    lines.push('  GOT  ' + JSON.stringify(got));
  }
  void runsV29;
}
lines.push('boundaries ' + (tags.length - bad) + '/' + tags.length + ' match');
const text = lines.join('\n') + '\n';
fs.writeFileSync('work/out/boundaries.txt', text);
process.stdout.write(text);
process.exitCode = bad ? 1 : 0;
