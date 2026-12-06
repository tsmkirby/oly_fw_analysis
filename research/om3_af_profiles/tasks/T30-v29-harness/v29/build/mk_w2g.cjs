// W2g: R12's S1 against the K2 control. Dev run d28: the candidate's S1 publishes standard point 529, the control's 532.
// The difference is the intended quick move: on the control the held Right of route (c) acts as a free arrow and moves
// the standard point 529 -> 532; on the candidate it moves the AF-ON point instead. Kind s1Std { ref, delta }:
// the candidate's consumer is the standard publication from its own live cells (consumerOfLive, T42 layout); its live
// 0x88b2[0] plus delta equals the control's; every other live cell equals the control's, except 0x5962[0], which
// carries the same point.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["'linkSet', 'mirror', 'planted']);", "'linkSet', 'mirror', 'planted', 's1Std']);"],
  ["  planted: { req: { words: 'words13' }, opt: {} },\n", "  planted: { req: { words: 'words13' }, opt: {} },\n  s1Std: { req: { ref: 'ref', delta: 'int' }, opt: {} },\n"],
  ["    case 'edgeMatch': {",
   "    case 's1Std': {\n"
   + "      const r = refState(check.ref.session, check.ref.op);\n"
   + "      const tg = after && after.target, tb0 = before && before.target;\n"
   + "      const want = after && after.half && tb0 ? consumerOfLive(after.half, tb0[9]) : null;\n"
   + "      ok('v29', 'layout(T42): S1 publishes the standard cells (consumerOf(live))', !!want && !!tg && same(tg, want) && !!after.halfTarget && same(after.halfTarget, want), { got: tg, half: after && after.halfTarget, want });\n"
   + "      const a = after && after.half, b = r && r.half;\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': standard point + ' + check.delta + ' = control', !!a && !!b && a.k88b2[0] + check.delta === b.k88b2[0], { got: a && a.k88b2, control: b && b.k88b2 });\n"
   + "      const strip = (h) => { if (!h) return null; const c = JSON.parse(JSON.stringify(h)); delete c.k88b2; c.k5962 = c.k5962.slice(1); return c; };\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': every other live cell equals the control', !!a && !!b && same(strip(a), strip(b)) && a.k5962[0] === a.k88b2[0], { got: strip(a), control: strip(b) });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'edgeMatch': {"],
]);
edit('plan_v16.mjs', [
  ["candidate ? [{ kind: 'pair', ref: { session: 'v-k-caf', op: 'vkc-s1-down' } }] : []], ['s1-up', 's1', 'up', 400, candidate ? [{ kind: 'pair', ref: { session: 'v-k-caf', op: 'vkc-s1-up' } }] : []],",
   "candidate ? [{ kind: 's1Std', ref: { session: 'v-k-caf', op: 'vkc-s1-down' }, delta: 3 }] : []], ['s1-up', 's1', 'up', 400, candidate ? [{ kind: 's1Std', ref: { session: 'v-k-caf', op: 'vkc-s1-up' }, delta: 3 }] : []],"],
]);
console.log('ok');
