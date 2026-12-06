// W12 (T48 decision): positive EVF closure. closed { row, sibling }: the settings list's own highlight is the row
// (an open chooser has no list highlight), the sibling row (never shown by the chooser) is drawn, a valid frame, no
// two-box chooser, the menu screen.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["  closed: { req: { row: 'str' }, opt: {} },", "  closed: { req: { row: 'str', sibling: 'str' }, opt: {} },"],
  ["      ok('v29', 'evidence: the row ' + JSON.stringify(check.row) + ' is visible again', !!after && Array.isArray(after.texts) && after.texts.includes(check.row), { texts: after && after.texts });",
   "      ok('v29', 'evidence: the settings list is shown with its highlight on ' + JSON.stringify(check.row) + ' (an open chooser has no list highlight)', !!after && after.highlight === check.row, { highlight: after && after.highlight });\n"
   + "      ok('v29', 'evidence: the sibling row ' + JSON.stringify(check.sibling) + ' (not part of the chooser) is drawn', !!after && Array.isArray(after.texts) && after.texts.includes(check.sibling), { texts: after && after.texts });"],
]);
{
  let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
  const a = "{ kind: 'closed', row: 'EVF Auto Switch' }";
  const n = s.split(a).length - 1;
  if (n !== 2) throw new Error('plan count ' + n);
  s = s.split(a).join("{ kind: 'closed', row: 'EVF Auto Switch', sibling: 'Behavior when switched' }");
  fs.writeFileSync(B + 'plan_v16.mjs', s);
}
{
  let s = fs.readFileSync(B + 'test_v30.mjs', 'utf8');
  const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('test anchor: ' + a.slice(0, 60)); s = s.replace(a, () => b); };
  rep("  const c = { kind: 'closed', row: 'EVF Auto Switch' };\n  const good = { ui: { frame: 'a'.repeat(64), pick: null } }, after = { screen: 'menu', texts: ['EVF Auto Switch', 'Behavior when switched'] };",
      "  const c = { kind: 'closed', row: 'EVF Auto Switch', sibling: 'Behavior when switched' };\n  const good = { ui: { frame: 'a'.repeat(64), pick: null } }, after = { screen: 'menu', highlight: 'EVF Auto Switch', texts: ['EVF Auto Switch', 'Behavior when switched'] };");
  rep("  assert((await judge(c, {}, { ...after, texts: ['Behavior when switched'] }, good)).length > 0, 'closure without the row visible passed');",
      "  assert((await judge(c, {}, { ...after, texts: ['EVF Auto Switch'] }, good)).length > 0, 'closure without the sibling row passed');\n"
    + "  assert((await judge(c, {}, { screen: 'menu', highlight: null, texts: ['EVF Auto Switch', 'Off', 'On'] }, good)).length > 0, 'a drawn chooser with an ambiguous pick (no list highlight) passed');");
  rep("  assert((await judge({ kind: 'rowIds', want: [0x086a, 0x086b, 0x3d6f] }, {}, {}, q)).length > 0, 'wrong rows passed');",
      "  assert((await judge({ kind: 'rowIds', want: [0x086a, 0x086b, 0x3d6f] }, {}, {}, q)).length > 0, 'wrong rows passed');\n"
    + "  const pq = { ui: { rows: [0x086a, 0x086b, 0x3d6f, 0x3d70], rowLabels: [{ id: 0x086a, text: 'a' }, { id: 0x3d6f, text: 'x' }, { id: 0x086b, text: 'b' }, { id: 0x3d70, text: 'y' }] } };\n"
    + "  const pr2 = { kind: 'pair', ref: { session: 's', op: 'o' }, fields: ['screen'], texts: 'stockSubset', bindRows: true, added: [0x3d6f, 0x3d70], values: ['Off'] };\n"
    + "  assert((await judge(pr2, {}, { screen: 'menu', texts: ['a', 'b', 'x', 'y', 'Off'] }, pq, { 's:o': { screen: 'menu', texts: ['a', 'b'] }, 'q:s:o': { ui: { rows: [0x086a, 0x086b] } } })).length > 0, 'row records with the same ids in the wrong order passed');");
  fs.writeFileSync(B + 'test_v30.mjs', s);
}
console.log('ok');
