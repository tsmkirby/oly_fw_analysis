// exec_v23 from the sealed exec_v22 (Opus, v29 build; PLAN v2 "Evidence rules": v29-only qmrec records).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'exec_v22.mjs', 'utf8').split('\r\n').join('\n');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
s = '// exec_v23 (v29, Opus 2026-12-05; tasks/T38-v29-plan-check/decision.md, T30 v29/PLAN.md v2): relations_t29_v1. Each\n'
  + '// operation\'s v29 evidence (the hook\'s qm.log entries since the operation began, and the named cells the adapter reads)\n'
  + '// goes to qmrec.jsonl, a separate file. log.jsonl rows and the identity rows are built exactly as in exec_v22, so the\n'
  + '// run-4 comparison is over unchanged rows. An adapter without qmMark/qmRec (the T15 fake) writes no qmrec rows.\n'
  + '// Otherwise exec_v22.\n' + s;
rep("from './relations_t15_v10.mjs';", "from './relations_t29_v1.mjs';");
rep("  const log = (row) => { fs.appendFileSync(logPath, JSON.stringify(row) + '\\n'); logRows.push(row); };",
    "  const log = (row) => { fs.appendFileSync(logPath, JSON.stringify(row) + '\\n'); logRows.push(row); };\n"
  + "  // v29: per-operation evidence, kept out of log.jsonl and the identity rows\n"
  + "  const qmrecPath = path.join(outDir, 'qmrec.jsonl');\n"
  + "  const qmrecRows = [];\n"
  + "  const qmrec = (row) => { fs.appendFileSync(qmrecPath, JSON.stringify(row) + '\\n'); qmrecRows.push(row); };");
rep("        observe.markReads();\n        if (op.refreshBefore) observe.hooksRefresh();",
    "        observe.markReads();\n        if (observe.qmMark) observe.qmMark();\n        if (op.refreshBefore) observe.hooksRefresh();");
rep("        if (problems.length) throw new Error(s.id + ':' + op.id + ' ' + problems.slice(0, 4).join(' | '));",
    "        if (observe.qmRec) qmrec({ id: op.id, session: s.id, ...observe.qmRec(op) });\n"
  + "        if (problems.length) throw new Error(s.id + ':' + op.id + ' ' + problems.slice(0, 4).join(' | '));");
fs.writeFileSync(B + 'exec_v23.mjs', s);
console.log('ok');
