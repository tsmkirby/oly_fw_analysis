// W11 (T47 decision).
// - Dialled K2 control starts: live 0x88b2[0] = 529 (the free Right 526 -> 529 that opened the direct screen) after the
//   dial turns, before the first walk arrow.
// - closed { row }: a valid frame (q.ui.frame), no two-box chooser, the menu shown, and the literal row text visible in
//   the drawn texts (the confirm ops capture screenText).
// - bindRows: the row records' ids equal the displayed row ids, in order.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["  closed: { req: {}, opt: {} },", "  closed: { req: { row: 'str' }, opt: {} },"],
  ["      ok('v29', 'evidence: the chooser closed (no two-box chooser drawn), the menu shown', !!q && !!q.ui && q.ui.pick === null && !!after && after.screen === 'menu', { pick: q && q.ui && q.ui.pick, screen: after && after.screen });",
   "      ok('v29', 'evidence: a valid frame was rendered', !!q && !!q.ui && typeof q.ui.frame === 'string' && q.ui.frame.length === 64, null);\n"
   + "      ok('v29', 'evidence: the chooser closed (no two-box chooser drawn), the menu shown', !!q && !!q.ui && q.ui.pick === null && !!after && after.screen === 'menu', { pick: q && q.ui && q.ui.pick, screen: after && after.screen });\n"
   + "      ok('v29', 'evidence: the row ' + JSON.stringify(check.row) + ' is visible again', !!after && Array.isArray(after.texts) && after.texts.includes(check.row), { texts: after && after.texts });"],
  ["          if (check.bindRows) { const rl = q && q.ui && Array.isArray(q.ui.rowLabels) ? q.ui.rowLabels : null;",
   "          if (check.bindRows) ok('v29', 'the row records are the displayed rows, in order', !!q && !!q.ui && Array.isArray(q.ui.rowLabels) && same(q.ui.rowLabels.map((x) => x.id), q.ui.rows), { records: q && q.ui && q.ui.rowLabels && q.ui.rowLabels.map((x) => x.id), rows: q && q.ui && q.ui.rows });\n"
   + "          if (check.bindRows) { const rl = q && q.ui && Array.isArray(q.ui.rowLabels) ? q.ui.rowLabels : null;"],
]);
edit('plan_v16.mjs', [
  ["{ kind: 'cells', want: { live5871: custom ? [1, 1] : [3, 3] } }, { kind: 'live', key: 'k99a1', index: 0, value: zone }] });",
   "{ kind: 'cells', want: { live5871: custom ? [1, 1] : [3, 3] } }, { kind: 'live', key: 'k99a1', index: 0, value: zone }, { kind: 'live', key: 'k88b2', index: 0, value: 529 }] });"],
  ["  ops.push(k2(p + '-evf-ok-down', 'ok', 'down', 80), k2(p + '-evf-ok-up', 'ok', 'up', 450, { v29Check: [{ kind: 'cells', want: { c4671: 0 } }, { kind: 'closed' }] }));",
   "  ops.push(k2(p + '-evf-ok-down', 'ok', 'down', 80), k2(p + '-evf-ok-up', 'ok', 'up', 450, { screenText: true, v29Check: [{ kind: 'cells', want: { c4671: 0 } }, { kind: 'closed', row: 'EVF Auto Switch' }] }));"],
  ["  ops.push(k2(p + '-evf-ok2-down', 'ok', 'down', 80), k2(p + '-evf-ok2-up', 'ok', 'up', 450, { v29Check: [{ kind: 'cells', want: { c4671: 1 } }, { kind: 'closed' }] }));",
   "  ops.push(k2(p + '-evf-ok2-down', 'ok', 'down', 80), k2(p + '-evf-ok2-up', 'ok', 'up', 450, { screenText: true, v29Check: [{ kind: 'cells', want: { c4671: 1 } }, { kind: 'closed', row: 'EVF Auto Switch' }] }));"],
]);
// test_v30: closure negatives and a missing producer count
{
  let s = fs.readFileSync(B + 'test_v30.mjs', 'utf8');
  const a = "let failed = 0;";
  if (s.split(a).length !== 2) throw new Error('test anchor');
  s = s.replace(a, () => `t('W11: closed needs a frame, no chooser, the menu and the row visible; producer needs both counts', async () => {
  const c = { kind: 'closed', row: 'EVF Auto Switch' };
  const good = { ui: { frame: 'a'.repeat(64), pick: null } }, after = { screen: 'menu', texts: ['EVF Auto Switch', 'Behavior when switched'] };
  assert((await judge(c, {}, after, good)).length === 0, 'closed positive');
  assert((await judge(c, {}, after, { ui: { frame: null, pick: null } })).length > 0, 'closure without a frame passed');
  assert((await judge(c, {}, { ...after, texts: ['Behavior when switched'] }, good)).length > 0, 'closure without the row visible passed');
  assert((await judge(c, {}, after, { ui: { frame: 'a'.repeat(64), pick: 'on' } })).length > 0, 'closure with a chooser drawn passed');
  const pr = { kind: 'producer', ref: { session: 's', op: 'o' }, count: true };
  const qa = { producer: { datBefore: 0, dat: 0, calls61086a44: 1 } };
  assert((await judge(pr, {}, {}, qa, { 'q:s:o': qa })).length === 0, 'producer positive');
  assert((await judge(pr, {}, {}, qa, { 'q:s:o': { producer: { datBefore: 0, dat: 0 } } })).length > 0, 'a missing control count passed');
});

let failed = 0;`);
  fs.writeFileSync(B + 'test_v30.mjs', s);
}
console.log('ok');
