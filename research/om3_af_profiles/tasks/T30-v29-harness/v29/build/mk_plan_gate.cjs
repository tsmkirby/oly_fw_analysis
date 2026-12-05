// plan_v16 (vocabulary step) and gate_v17 from the sealed plan_v15 and gate_v16 (Opus, v29 build; PLAN v2).
// The v29 sessions are added to plan_v16 in a later step; this step adds only the vocabulary and its validation.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (src, dst, header, pairs) => {
  let s = fs.readFileSync(B + src, 'utf8').split('\r\n').join('\n');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(dst + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, b); }
  fs.writeFileSync(B + dst, header + s);
};
edit('plan_v15.mjs', 'plan_v16.mjs',
  '// plan_v16 (v29, Opus 2026-12-05; tasks/T38-v29-plan-check/decision.md, T30 v29/PLAN.md v2): two actions.\n'
  + '// - plantRecord (persistence sessions only): writes the 13 unnamed 0x5b82 cells given literally in op.cells, named by\n'
  + '//   op.fixture. The cells are a frozen literal; test_v30 checks they equal codec v3 encode(fixture profile).\n'
  + '// - settle: runs one harness settle (ctx.s.settle) with no input, so owed stores and queued moves complete before a\n'
  + '//   check (PLAN v2, "No vacuous pass").\n'
  + '// Session keys v29 (boolean), linkRow (boolean), linkText ({ label, help }), linkMap (number). Otherwise plan_v15.\n',
  [
    ["const ACTIONS = new Set(['setup', 'key', 'dial', 'pose', 'set', 'mode', 'mirror', 'enter', 'check', 'prepare', 'install', 'load', 'walk', 'home', 'seek', 'switch', 'subdial', 'flip', 'seekTitle']);",
     "const ACTIONS = new Set(['setup', 'key', 'dial', 'pose', 'set', 'mode', 'mirror', 'enter', 'check', 'prepare', 'install', 'load', 'walk', 'home', 'seek', 'switch', 'subdial', 'flip', 'seekTitle', 'plantRecord', 'settle']);"],
    ["const PERSIST_ACTIONS = new Set(['load', 'walk', 'home', 'seek', 'switch', 'subdial', 'flip', 'seekTitle']);",
     "const PERSIST_ACTIONS = new Set(['load', 'walk', 'home', 'seek', 'switch', 'subdial', 'flip', 'seekTitle', 'plantRecord']);\n"
     + "// v16: the planted record is exactly the 13 unnamed cells, each a 16-bit word\n"
     + "export function plantProblems(op) {\n"
     + "  const p = [];\n"
     + "  if (typeof op.fixture !== 'string' || !op.fixture.length) p.push('fixture name');\n"
     + "  if (!Array.isArray(op.cells) || op.cells.length !== 13 || !op.cells.every((v) => Number.isInteger(v) && v >= 0 && v <= 0xffff)) p.push('cells must be 13 words');\n"
     + "  return p;\n"
     + "}"],
    ["  recorder: 'boolean', persist: 'boolean', clock: 'number', nvramFrom: 'string', after: 'array',\n};",
     "  recorder: 'boolean', persist: 'boolean', clock: 'number', nvramFrom: 'string', after: 'array',\n"
     + "  v29: 'boolean', linkRow: 'boolean', linkText: 'object', linkMap: 'number',\n};"],
    ["screenText: 'boolean', persistCheck: 'object',\n};",
     "screenText: 'boolean', persistCheck: 'object',\n  fixture: 'string', cells: 'array',\n};"],
    ["      if (op.action === 'seekTitle') for (const x of seekTitleProblems(op)) problems.push('op ' + op.id + ' seekTitle ' + x);",
     "      if (op.action === 'seekTitle') for (const x of seekTitleProblems(op)) problems.push('op ' + op.id + ' seekTitle ' + x);\n"
     + "      if (op.action === 'plantRecord') for (const x of plantProblems(op)) problems.push('op ' + op.id + ' plantRecord ' + x);\n"
     + "      if (op.action !== 'plantRecord' && (op.cells !== undefined || op.fixture !== undefined)) problems.push('op ' + op.id + ' cells/fixture outside plantRecord');"],
  ]);
edit('gate_v16.mjs', 'gate_v17.mjs',
  '// gate_v17 (v29, Opus 2026-12-05): plan_v16; the plantRecord and settle deliveries; a malformed plantRecord is refused\n'
  + '// before capture and delivery. Otherwise gate_v16.\n',
  [
    ["import { COMMIT_KEYS, seekTitleProblems } from './plan_v15.mjs';", "import { COMMIT_KEYS, plantProblems, seekTitleProblems } from './plan_v16.mjs';"],
    ["    const needsFrame = deps.requireFrame(op);",
     "    if (op.action === 'plantRecord') {\n"
     + "      const bad = plantProblems(op);\n"
     + "      if (bad.length) { refused += 1; throw new Error(op.id + ' refused before delivery: plantRecord ' + bad.join('; ')); }\n"
     + "    }\n"
     + "    const needsFrame = deps.requireFrame(op);"],
    ["      case 'seekTitle': return deliver.seekTitle(op.key, op.title, op.max, op.downIdle, op.upIdle);",
     "      case 'seekTitle': return deliver.seekTitle(op.key, op.title, op.max, op.downIdle, op.upIdle);\n"
     + "      case 'plantRecord': return deliver.plantRecord(op.cells.slice());\n"
     + "      case 'settle': return deliver.settleNow();"],
  ]);
console.log('ok');
