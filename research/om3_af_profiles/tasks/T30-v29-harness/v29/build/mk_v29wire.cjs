// Fifth step (after mk_r12b): the v29Check op key.
// - plan_v16: v29Check (plain object, kind in V29_KINDS) only in v29 sessions; its ref, when given, must name an earlier
//   session of the identity order or an earlier op of the same session.
// - exec_v23: judgeV29 runs before the relations are collected (as sdcaf), reading the op's qmrec row; every v29 op's
//   after-state is kept in v29States for later refs.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, b); }
  fs.writeFileSync(B + file, s);
};
edit('plan_v16.mjs', [
  ["  fixture: 'string', cells: 'array', budget: 'string', sdcafCheck: 'boolean',\n};",
   "  fixture: 'string', cells: 'array', budget: 'string', sdcafCheck: 'boolean', v29Check: 'object',\n};"],
  ["      if (op.sdcafCheck !== undefined && (!s.v29 || !s.subjectFrom)) problems.push('op ' + op.id + ' sdcafCheck outside a v29 subjectFrom session');",
   "      if (op.sdcafCheck !== undefined && (!s.v29 || !s.subjectFrom)) problems.push('op ' + op.id + ' sdcafCheck outside a v29 subjectFrom session');\n"
   + "      if (op.v29Check !== undefined) for (const x of v29CheckProblems(op, s, plan)) problems.push('op ' + op.id + ' v29Check ' + x);"],
  ["export function plantProblems(op) {",
   "// v16: a v29Check names a known kind; only in v29 sessions; a ref names an earlier identity session or an earlier op here\n"
   + "export function v29CheckProblems(op, s, plan) {\n"
   + "  const c = op.v29Check, p = [];\n"
   + "  if (!c || typeof c !== 'object' || Object.getPrototypeOf(c) !== Object.prototype) return ['not a plain object'];\n"
   + "  if (!s.v29) p.push('outside a v29 session');\n"
   + "  if (!V29_KINDS.includes(c.kind)) p.push('kind ' + c.kind);\n"
   + "  if (c.ref !== undefined) {\n"
   + "    const ids = plan && plan.plans ? plan.plans.identity : null;\n"
   + "    const here = s.ops.findIndex((o) => o.id === op.id);\n"
   + "    const sameEarlier = c.ref.session === s.id && s.ops.slice(0, here).some((o) => o.id === c.ref.op);\n"
   + "    const otherEarlier = ids && ids.indexOf(c.ref.session) >= 0 && ids.indexOf(c.ref.session) < ids.indexOf(s.id) && plan.sessions[c.ref.session] && plan.sessions[c.ref.session].ops.some((o) => o.id === c.ref.op);\n"
   + "    if (!sameEarlier && !otherEarlier) p.push('ref ' + JSON.stringify(c.ref) + ' is not an earlier recorded op');\n"
   + "  }\n"
   + "  return p;\n"
   + "}\n"
   + "export function plantProblems(op) {"],
]);
// plan_v16 imports V29_KINDS from the relations module (the list of kinds lives with their judgements)
edit('plan_v16.mjs', [
  ["// Session keys v29 (boolean), linkRow (boolean), linkText ({ label, help }), linkMap (number). Otherwise plan_v15.\n",
   "// Session keys v29 (boolean), linkRow (boolean), linkText ({ label, help }), linkMap (number). Otherwise plan_v15.\n"
   + "import { V29_KINDS } from './relations_v29_v1.mjs';\n"],
]);
edit('exec_v23.mjs', [
  ["from './relations_t29_v1.mjs';", "from './relations_t29_v1.mjs';\nimport { judgeV29 } from './relations_v29_v1.mjs';"],
  ["  const qmrec = (row) => { fs.appendFileSync(qmrecPath, JSON.stringify(row) + '\\n'); qmrecRows.push(row); };",
   "  const qmrec = (row) => { fs.appendFileSync(qmrecPath, JSON.stringify(row) + '\\n'); qmrecRows.push(row); };\n"
   + "  // v29: after-states of v29 ops, for v29Check refs (an earlier identity session, or an earlier op of this one)\n"
   + "  const v29States = {};\n"
   + "  const refState = (sid, opId) => (v29States[sid] && v29States[sid][opId]) || null;"],
  ["          qmrec({ id: op.id, session: s.id, ...q });\n",
   "          if (op.v29Check) judgeV29(judge, op.id, op.v29Check, r.before, r.after, q, refState);\n"
   + "          qmrec({ id: op.id, session: s.id, ...q });\n"],
  ["        const rels = judge.out.slice(mark);",
   "        if (s.v29) (v29States[s.id] ||= {})[op.id] = r.after;\n"
   + "        if (op.v29Check && !observe.qmRec) judge.fail(op.id, 'v29', 'qmrec', 'v29Check on an adapter without v29 records');\n"
   + "        const rels = judge.out.slice(mark);"],
]);
console.log('ok');
