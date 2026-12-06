// W7a (T44 decision), relations and observations:
// - consumer byte +9 from its source cell 0x1e01[0] (q.cells.c1e01, read by the adapter), not from the prior consumer.
// - move: the expected zone fields come from the pre-move mirror; moveLinked also requires every other 0x5962 bank
//   unchanged.
// - edge: the start is read back (mirror bank and consumer at from).
// - linkPub/linkAll: optional standardZone, the live 0x99a1[0] read back (Small 2 and Mid 5 share kind 3).
// - liveMatch { ref, keys }: the named live cells equal the control's after the matched op (R7's first delta).
// - uiMatch also compares the GetString texts of the chooser's title and help.
// - producer: optional calls [candidate, control], the decisive entry-count pair, required when count is false.
// - s1Std: the control's own consumer must be its standard publication (consumerOfLive of its cells).
// - pair stockSubset: the extra texts are exactly the literal list in the candidate's order (not sorted).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["          c4671: readGetter(ctx, 0x4671, 0),\n", "          c4671: readGetter(ctx, 0x4671, 0),\n          c1e01: readGetter(ctx, 0x1e01, 0),\n"],
]);
edit('relations_v29_v1.mjs', [
  ["'planted', 's1Std']);", "'planted', 's1Std', 'liveMatch']);"],
  ["  s1Std: { req: { ref: 'ref', delta: 'int' }, opt: {} },\n", "  s1Std: { req: { ref: 'ref', delta: 'int' }, opt: {} },\n  liveMatch: { req: { ref: 'ref', keys: 'strArr' }, opt: {} },\n"],
  ["  linkPub: { req: { standard: 'std', own: 'own' }, opt: { negate: 'bool', zoneRef: 'ref' } },\n  linkAll: { req: { standard: 'std', own: 'own' }, opt: { zoneRef: 'ref' } },",
   "  linkPub: { req: { standard: 'std', own: 'own' }, opt: { negate: 'bool', zoneRef: 'ref', standardZone: 'int' } },\n  linkAll: { req: { standard: 'std', own: 'own' }, opt: { zoneRef: 'ref', standardZone: 'int' } },"],
  ["  producer: { req: { ref: 'ref', count: 'bool' }, opt: {} },", "  producer: { req: { ref: 'ref', count: 'bool' }, opt: { calls: 'intPair' } },"],
  ["  cellsWant: (v) =>", "  intPair: (v) => Array.isArray(v) && v.length === 2 && v.every(isInt),\n  cellsWant: (v) =>"],
  ["    ['work1338', 'c2c', 'c3b69', 'c4671', 'c1e71'].includes(k) ? isInt(x)", "    ['work1338', 'c2c', 'c3b69', 'c4671', 'c1e71', 'c1e01'].includes(k) ? isInt(x)"],
  ["  if (c.kind === 'pair' && c.texts === 'stockSubset' && !c.extra) p.push('pair: stockSubset needs extra');",
   "  if (c.kind === 'pair' && c.texts === 'stockSubset' && !c.extra) p.push('pair: stockSubset needs extra');\n  if (c.kind === 'producer' && c.count === false && !c.calls) p.push('producer: count false needs the decisive calls pair');"],
  // byte 9 from 0x1e01 and the pre-move mirror
  ["      if (!linked) { const want = after && after.mirror71 && tb ? consumerOfMirror(after.mirror71, to, tb[9]) : null; ok('v29', 'layout(T42): the full consumer = consumerOf(mirror, to)', !!want && !!tg && same(tg, want), { got: tg, want }); }",
   "      const b9 = q && q.cells && Number.isInteger(q.cells.c1e01) ? q.cells.c1e01 : null;\n"
   + "      if (!linked) { const want = before && before.mirror71 && b9 !== null ? consumerOfMirror(before.mirror71, to, b9) : null; ok('v29', 'layout(T42): the full consumer = consumerOf(pre-move mirror, to; 0x1e01)', !!want && !!tg && same(tg, want), { got: tg, want }); }\n"
   + "      else ok('v29', 'every other 0x5962 bank unchanged', !!live(before, '5962') && !!live(after, '5962') && live(after, '5962').every((v, i) => i === check.bank || v === live(before, '5962')[i]), { before: live(before, '5962'), after: live(after, '5962') });"],
  ["        const tg = after && after.target, tb0 = before && before.target;\n        const want = after && after.half && tb0 ? consumerOfLive(after.half, tb0[9]) : null;\n        ok('v29', 'layout(T42): the full consumer = consumerOf(live cells) (the standard publication)', !!want && !!tg && same(tg, want), { got: tg, want });",
   "        const tg = after && after.target, b9 = q && q.cells && Number.isInteger(q.cells.c1e01) ? q.cells.c1e01 : null;\n        const want = after && after.half && b9 !== null ? consumerOfLive(after.half, b9) : null;\n        ok('v29', 'layout(T42): the full consumer = consumerOf(live cells; 0x1e01) (the standard publication)', !!want && !!tg && same(tg, want), { got: tg, want });"],
  ["      const wantC = before && before.mirror71 && before.target ? consumerOfMirror(before.mirror71, want, before.target[9]) : null;",
   "      if (check.standardZone !== undefined) ok('v29', 'readback: the standard zone 0x99a1[0] = ' + check.standardZone, live(before, '99a1') && live(before, '99a1')[0] === check.standardZone, { got: live(before, '99a1') });\n"
   + "      const b9l = q && q.cells && Number.isInteger(q.cells.c1e01) ? q.cells.c1e01 : null;\n"
   + "      const wantC = before && before.mirror71 && b9l !== null ? consumerOfMirror(before.mirror71, want, b9l) : null;"],
  // edge start readback
  ["      const ed = events(q, 'edge') || [];",
   "      ok('v29', 'readback: mirror bank ' + check.bank + ' and the consumer start at from', posOf(before, check.bank) === check.from && !!before.target && (before.target[0] | (before.target[1] << 8)) === check.from, { mirror: posOf(before, check.bank), consumer: before && before.target && (before.target[0] | (before.target[1] << 8)) });\n"
   + "      const ed = events(q, 'edge') || [];"],
  // s1Std: byte 9 and the control's own publication
  ["      const want = after && after.half && tb0 ? consumerOfLive(after.half, tb0[9]) : null;\n      ok('v29', 'layout(T42): S1 publishes the standard cells (consumerOf(live))',",
   "      const b9s = q && q.cells && Number.isInteger(q.cells.c1e01) ? q.cells.c1e01 : null;\n      const want = after && after.half && b9s !== null ? consumerOfLive(after.half, b9s) : null;\n"
   + "      const rq = refQ(check.ref.session, check.ref.op);\n"
   + "      const rwant = r && r.half && rq && rq.cells && Number.isInteger(rq.cells.c1e01) ? consumerOfLive(r.half, rq.cells.c1e01) : null;\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': the control consumer is its standard publication', !!rwant && !!r.target && same(r.target, rwant), { got: r && r.target, want: rwant });\n"
   + "      ok('v29', 'layout(T42): S1 publishes the standard cells (consumerOf(live))',"],
  // uiMatch texts
  ["      const pick = (u) => u && u.chooser ? { title: u.chooser.title, help: u.chooser.help, parentUi: u.chooser.parentUi, pick: u.pick } : null;",
   "      const pick = (u) => u && u.chooser ? { title: u.chooser.title, help: u.chooser.help, parentUi: u.chooser.parentUi, pick: u.pick, texts: u.texts } : null;"],
  // producer decisive pair
  ["      else ok('v29', 'recorded: FUN_61086a44 entries (the T33 skip op; not judged equal)', !!a && !!b, { got: a && a.calls61086a44, control: b && b.calls61086a44 });",
   "      else ok('v29', 'literal: the decisive FUN_61086a44 entry pair [candidate, control] = ' + JSON.stringify(check.calls), !!a && !!b && Number.isInteger(a.calls61086a44) && same([a.calls61086a44, b.calls61086a44], check.calls), { got: a && a.calls61086a44, control: b && b.calls61086a44 });"],
  // extras in order
  ["          ok('v29', 'literal: the extra texts are exactly ' + JSON.stringify(check.extra) + ' (multiset)', !!extra && same([...extra].sort(), [...check.extra].sort()), { extra });",
   "          ok('v29', 'literal: the extra texts are exactly ' + JSON.stringify(check.extra) + ', in this order', !!extra && same(extra, check.extra), { extra });"],
  // liveMatch
  ["    case 'edgeMatch': {",
   "    case 'liveMatch': {\n"
   + "      const r = refState(check.ref.session, check.ref.op);\n"
   + "      for (const k of check.keys) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': live ' + k, !!after && !!after.half && !!r && !!r.half && after.half[k] !== undefined && same(after.half[k], r.half[k]), { got: after && after.half && after.half[k], want: r && r.half && r.half[k] });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'edgeMatch': {"],
]);
console.log('ok');
