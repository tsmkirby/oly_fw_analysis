// Fourteenth step: the stored kind, and persist-check link/version literals.
// stored { link, legacy: { mirror: [71] } | { ref: { session, op } }, position?: { bank, value } }:
//   the persist store count rose over the op; the 0x5b82 cells decode (codec v4) to version 4, the literal link, and
//   legacy fields equal to profileOf(legacy mirror), with position[bank] and current = value where given.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["import { grid } from './grid_v29.mjs';",
   "import { grid } from './grid_v29.mjs';\nimport { decode } from './codec_v4.mjs';\nimport { profileOf, recordOfCells } from './afon_hooks_v15.mjs';"],
  ["export const V29_KINDS = Object.freeze(['move', 'moveLinked', 'noMove', 'skip', 'cells', 'free', 'linkPub', 'linkAll']);",
   "export const V29_KINDS = Object.freeze(['move', 'moveLinked', 'noMove', 'skip', 'cells', 'free', 'linkPub', 'linkAll', 'stored']);\n"
   + "const POSE_OF_BANK = Object.freeze({ 0: 'landscape', 4: 'exif6', 2: 'exif8' });"],
  ["    case 'cells': {",
   "    case 'stored': {\n"
   + "      const sb = before && before.persist ? before.persist.stores : undefined, sa = after && after.persist ? after.persist.stores : undefined;\n"
   + "      ok('v29', 'a completed store in this op (persist stores rose)', Number.isInteger(sb) && Number.isInteger(sa) && sa > sb, { before: sb, after: sa });\n"
   + "      const cells = after && Array.isArray(after.cells5b82) && after.cells5b82.length === 16 ? after.cells5b82 : null;\n"
   + "      const dec = cells ? decode(recordOfCells(cells)) : null;\n"
   + "      ok('v29', 'codec v4: the cells decode as version 4', !!dec && dec.version === 4, { cells });\n"
   + "      ok('v29', 'literal: link ' + check.link, !!dec && dec.link === check.link, { link: dec ? dec.link : null });\n"
   + "      const lm = check.legacy && check.legacy.mirror ? check.legacy.mirror : (check.legacy && check.legacy.ref ? (refState(check.legacy.ref.session, check.legacy.ref.op) || {}).mirror71 : null);\n"
   + "      let want = null;\n"
   + "      try { want = lm ? profileOf(lm) : null; } catch { want = null; }\n"
   + "      if (want && check.position) { want = { ...want, position: { ...want.position, [POSE_OF_BANK[check.position.bank]]: check.position.value }, current: check.position.value }; }\n"
   + "      const got = dec ? (({ link, version, ...rest }) => rest)(dec) : null;\n"
   + "      ok('v29', (check.legacy && check.legacy.ref ? 'ref:' + check.legacy.ref.session + ':' + check.legacy.ref.op : 'literal mirror') + ': every legacy field' + (check.position ? ' (position ' + check.position.value + ')' : ''), !!want && !!got && same(got, want), { got, want });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'cells': {"],
]);
edit('plan_v16.mjs', [
  ["  persistCheck: { kind: 'string', decoded: 'boolean', session: 'string', op: 'string', freshOp: 'string', witnessOp: 'string', field: 'string', literal: 'string', contains: 'string', key: 'number', index: 'number', value: 'number', profile: 'string', differs: 'array' },",
   "  persistCheck: { kind: 'string', decoded: 'boolean', session: 'string', op: 'string', freshOp: 'string', witnessOp: 'string', field: 'string', literal: 'string', contains: 'string', key: 'number', index: 'number', value: 'number', profile: 'string', differs: 'array', link: 'boolean', version: 'number' },"],
]);
console.log('ok');
