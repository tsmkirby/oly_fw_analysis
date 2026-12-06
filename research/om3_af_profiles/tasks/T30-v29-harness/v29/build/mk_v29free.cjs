// Sixth step: the free kind, and v29Check as one check or an ordered list of checks on the same op.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["export const V29_KINDS = Object.freeze(['move', 'moveLinked', 'noMove', 'skip', 'cells', 'stored']);",
   "export const V29_KINDS = Object.freeze(['move', 'moveLinked', 'noMove', 'skip', 'cells', 'free']);"],
  ["    case 'cells': {",
   "    case 'free': {\n"
   + "      // a stock arrow outside a hold: no claim, no mode skip; the standard point moves from -> to (stock step, T42)\n"
   + "      const claims = events(q, 'claim');\n"
   + "      const ms = events(q, 'mode-skip');\n"
   + "      ok('v29', 'evidence: no claim and no mode-skip', claims && ms && claims.length === 0 && ms.length === 0, { claims: claims && claims.length, modeSkips: ms && ms.length });\n"
   + "      ok('v29', 'literal: live 0x88b2[0] before = from', live(before, '88b2') && live(before, '88b2')[0] === check.from, { got: live(before, '88b2') });\n"
   + "      ok('v29', 'literal: live 0x88b2[0] after = to', live(after, '88b2') && live(after, '88b2')[0] === check.to, { got: live(after, '88b2') });\n"
   + "      ok('v29', 'literal: screen ' + check.screen, after && after.screen === check.screen, { got: after && after.screen });\n"
   + "      ok('v29', 'mirror unchanged', before && after && same(after.mirror71, before.mirror71), null);\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'cells': {"],
]);
edit('plan_v16.mjs', [
  ["  fixture: 'string', cells: 'array', budget: 'string', sdcafCheck: 'boolean', v29Check: 'object',\n};",
   "  fixture: 'string', cells: 'array', budget: 'string', sdcafCheck: 'boolean', v29Check: 'object|array',\n};"],
  ["  const c = op.v29Check, p = [];\n  if (!c || typeof c !== 'object' || Object.getPrototypeOf(c) !== Object.prototype) return ['not a plain object'];\n",
   "  const list = Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check];\n"
   + "  if (!list.length) return ['empty list'];\n"
   + "  const p = [];\n"
   + "  for (const c of list) {\n"
   + "  if (!c || typeof c !== 'object' || Object.getPrototypeOf(c) !== Object.prototype) { p.push('not a plain object'); continue; }\n"],
  ["    if (!sameEarlier && !otherEarlier) p.push('ref ' + JSON.stringify(c.ref) + ' is not an earlier recorded op');\n  }\n  return p;\n}",
   "    if (!sameEarlier && !otherEarlier) p.push('ref ' + JSON.stringify(c.ref) + ' is not an earlier recorded op');\n  }\n  }\n  return p;\n}"],
]);
edit('exec_v23.mjs', [
  ["          if (op.v29Check) judgeV29(judge, op.id, op.v29Check, r.before, r.after, q, refState);\n",
   "          if (op.v29Check) for (const c of (Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check])) judgeV29(judge, op.id, c, r.before, r.after, q, refState);\n"],
]);
console.log('ok');
