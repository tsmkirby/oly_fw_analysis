import fs from 'node:fs';

const comp = JSON.parse(fs.readFileSync('work/out/t50-identity/complete.json', 'utf8'));
const seal = JSON.parse(fs.readFileSync('work/out/t50-identity/identity.seal.json', 'utf8'));
const exit = JSON.parse(fs.readFileSync('work/out/t50-identity.launch/exit.json', 'utf8'));
const doc = {
  ok: comp.ok,
  mode: comp.mode,
  plan: comp.plan,
  planSha: comp.planSha,
  freezeSha: comp.freezeSha,
  executed: (comp.executed || []).length,
  expected: comp.expected,
  relations: comp.relations,
  reproduction: comp.reproduction,
  run4Rows: comp.run4Rows,
  boundaries: comp.boundaries,
  identity: comp.identity,
  seal,
  exitOk: exit.ok,
  valid: exit.valid,
  problems: exit.problems,
};
fs.writeFileSync('work/out/identity-record.json', JSON.stringify(doc, null, 2) + '\n');
process.stdout.write(JSON.stringify({
  executed: doc.executed, expected: doc.expected, relations: doc.relations,
  run4Rows: doc.run4Rows, identity: doc.identity, seal, boundaries: doc.boundaries,
  exitOk: doc.exitOk, valid: doc.valid, problems: doc.problems,
}, null, 2) + '\n');
