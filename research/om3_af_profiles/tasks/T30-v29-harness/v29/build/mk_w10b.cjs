// W10b: uiMatch on a confirm op (closed: true) compares the closure on both arms and the committed 0x4671[0]; the open
// chooser identity and strings are compared on the ops where the chooser is open (dev run d35: the confirm ops had no
// chooser drawn on either arm, as expected).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["  uiMatch: { req: { ref: 'ref' }, opt: {} },", "  uiMatch: { req: { ref: 'ref' }, opt: { closed: 'bool' } },"],
  ["      ok('v29', 'evidence: a chooser is drawn on both arms',",
   "      if (check.closed) {\n"
   + "        ok('v29', 'evidence: the chooser closed on both arms', !!a && !!b && a.pick === null && b.pick === null, { pick: a && a.pick, control: b && b.pick });\n"
   + "        ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': the committed 0x4671[0]', !!q && !!r && Number.isInteger(q.cells && q.cells.c4671) && q.cells.c4671 === (r.cells && r.cells.c4671), { got: q && q.cells && q.cells.c4671, want: r && r.cells && r.cells.c4671 });\n"
   + "        break;\n"
   + "      }\n"
   + "      ok('v29', 'evidence: a chooser is drawn on both arms',"],
]);
edit('plan_v16.mjs', [
  ["    return { ...o, v29Check: [...prev, { kind: 'uiMatch', ref: { session: 'v-k-evf', op: 'vkv' + tail } }] };",
   "    return { ...o, v29Check: [...prev, { kind: 'uiMatch', ref: { session: 'v-k-evf', op: 'vkv' + tail }, ...(tail === '-evf-ok-up' || tail === '-evf-ok2-up' ? { closed: true } : {}) }] };"],
]);
console.log('ok');
