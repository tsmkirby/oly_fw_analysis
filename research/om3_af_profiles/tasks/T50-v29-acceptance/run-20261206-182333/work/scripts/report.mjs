// Compact records for the real runs and the capture runs that built the freeze.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const plan = await import(pathToFileURL(path.resolve('work/harness/plan_v16.mjs')).href);
const tags = process.argv.slice(2);
const wantBoundaries = [...plan.V29_BOUNDARIES];
const rows = [];
for (const tag of tags) {
  const launchPath = path.resolve('work/out', tag + '.launch', 'exit.json');
  const completePath = path.resolve('work/out', tag, 'complete.json');
  const exit = JSON.parse(fs.readFileSync(launchPath, 'utf8'));
  const comp = fs.existsSync(completePath) ? JSON.parse(fs.readFileSync(completePath, 'utf8')) : null;
  let v29Sessions = null;
  let boundaryWant = null;
  let boundarySame = null;
  if (comp && comp.plan && comp.mode && plan.PLAN.plans[comp.plan]) {
    const sessions = plan.sessionsFor(comp.plan, comp.mode);
    v29Sessions = sessions.filter((s) => s.v29).map((s) => s.id);
    boundaryWant = v29Sessions.length ? wantBoundaries : [];
    boundarySame = JSON.stringify(comp.boundaries || []) === JSON.stringify(boundaryWant);
  }
  const c = exit.completion || {};
  rows.push({
    tag,
    plan: exit.plan,
    mode: exit.mode,
    ok: exit.ok,
    valid: exit.valid,
    captureComplete: exit.captureComplete ?? null,
    childExit: exit.childExit ?? null,
    start: exit.start,
    end: exit.end,
    freezeSha: exit.freezeSha,
    problems: exit.problems || [],
    executed: c.executed ?? null,
    expected: c.expected ?? null,
    relations: c.relations ?? null,
    reproduction: c.reproduction ?? null,
    run4Rows: comp ? comp.run4Rows : null,
    completionOk: comp ? comp.ok : null,
    identity: comp && comp.identity ? comp.identity : null,
    boundaries: comp ? comp.boundaries : null,
    v29SessionCount: v29Sessions ? v29Sessions.length : null,
    boundarySame,
  });
}
const identityLog = path.resolve('work/out/t50-identity/log.jsonl');
let run4 = null;
let identityFail = 0;
let identityLines = 0;
if (fs.existsSync(identityLog)) {
  for (const line of fs.readFileSync(identityLog, 'utf8').trim().split('\n')) {
    identityLines += 1;
    if (line.includes('"pass":false')) identityFail += 1;
    if (line.includes('"id":"run4-regression"')) {
      const o = JSON.parse(line);
      run4 = { id: o.id, pass: o.pass, rows: o.rows, problems: o.problems };
    }
  }
}
const doc = { rows, identityLog: { lines: identityLines, failLines: identityFail, run4 } };
fs.writeFileSync('work/out/real-report.json', JSON.stringify(doc, null, 2) + '\n');
const lines = [];
for (const r of rows) {
  lines.push([
    r.tag, r.mode, 'ok=' + r.ok, 'valid=' + r.valid, 'child=' + r.childExit,
    'exec=' + r.executed + '/' + r.expected,
    'relFail=' + (r.relations && r.relations.failed),
    'relEval=' + (r.relations && r.relations.evaluated),
    'repro=' + (r.reproduction && r.reproduction.evaluated),
    'run4=' + r.run4Rows,
    'v29=' + r.v29SessionCount,
    'bounds=' + (r.boundaries ? r.boundaries.length : null),
    'boundsSame=' + r.boundarySame,
    'problems=' + r.problems.length,
  ].join(' '));
}
lines.push('identityLog lines ' + identityLines + ' failLines ' + identityFail + ' run4 ' + JSON.stringify(run4));
const text = lines.join('\n') + '\n';
fs.writeFileSync('work/out/real-report.txt', text);
process.stdout.write(text);
