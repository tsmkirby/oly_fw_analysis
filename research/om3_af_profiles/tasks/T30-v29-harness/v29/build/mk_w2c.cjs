// W2c (T43 decision), relations and observations:
// - linkPub/linkAll: the full consumer equals consumerOfMirror(AF-ON mirror, the expected point) (T42 layout), not only
//   the position; zoneRef stays an optional extra.
// - strings { want: [{ id, text }] }: q.ui.texts (GetString of the open chooser's title and help ids, read by the
//   adapter through the firmware's own GetString 0x610f56a6) contain each literal text in full.
// - uiMatch { ref }: the open chooser's title, help, rendered pick and 0x4671[0] equal the paired stock op's.
// - linkSet { link, created }: exactly one set-link event in the op, with those literals.
// - mirror { want: [71] }: the AF-ON mirror equals the literal.
// - planted { words: [13] }: the unnamed 0x5b82 cells equal the planted literal words.
// - producer: also the DAT word before the op (datBefore) against the control's.
// - pair { added }: the rows the candidate adds over the reference page, in order (default the two T15+v29 rows).
// real_v25: q.ui.texts for an open chooser; q.producer.datBefore.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["'pair', 'bankMatch', 'edgeMatch']);", "'pair', 'bankMatch', 'edgeMatch', 'strings', 'uiMatch', 'linkSet', 'mirror', 'planted']);"],
  ["  edgeMatch: { req: { ref: 'ref' }, opt: {} },\n",
   "  edgeMatch: { req: { ref: 'ref' }, opt: {} },\n"
   + "  strings: { req: { want: 'texts2' }, opt: {} },\n"
   + "  uiMatch: { req: { ref: 'ref' }, opt: {} },\n"
   + "  linkSet: { req: { link: 'bool', created: 'bool' }, opt: {} },\n"
   + "  mirror: { req: { want: 'mirror71' }, opt: {} },\n"
   + "  planted: { req: { words: 'words13' }, opt: {} },\n"],
  ["  pair: { req: { ref: 'ref' }, opt: { fields: 'strArr', texts: 'texts', extra: 'strArr' } },",
   "  pair: { req: { ref: 'ref' }, opt: { fields: 'strArr', texts: 'texts', extra: 'strArr', added: 'intArr' } },"],
  ["  position: (v) => v && [0, 2, 4].includes(v.bank) && isInt(v.value) && Object.keys(v).length === 2,\n",
   "  position: (v) => v && [0, 2, 4].includes(v.bank) && isInt(v.value) && Object.keys(v).length === 2,\n"
   + "  texts2: (v) => Array.isArray(v) && v.length > 0 && v.every((x) => x && isInt(x.id) && typeof x.text === 'string' && x.text.length > 0 && Object.keys(x).length === 2),\n"
   + "  mirror71: (v) => Array.isArray(v) && v.length === 71 && v.every((x) => isInt(x) && x >= 0 && x <= 255),\n"
   + "  words13: (v) => Array.isArray(v) && v.length === 13 && v.every((x) => isInt(x) && x >= 0 && x <= 0xffff),\n"],
  ["      if (check.zoneRef) { const z = refState(",
   "      const wantC = before && before.mirror71 && before.target ? consumerOfMirror(before.mirror71, want, before.target[9]) : null;\n"
   + "      ok('v29', 'layout(T42): the full consumer = consumerOf(AF-ON mirror, point ' + want + ')', !!wantC && !!tg && same(tg, wantC), { got: tg, want: wantC });\n"
   + "      if (check.zoneRef) { const z = refState("],
  ["    case 'edgeMatch': {",
   "    case 'strings': {\n"
   + "      const got = q && q.ui && Array.isArray(q.ui.texts) ? q.ui.texts : null;\n"
   + "      for (const w of check.want) ok('v29', 'literal: string 0x' + w.id.toString(16) + ' is the full text', !!got && got.some((x) => x.id === w.id && x.text === w.text), { got });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'uiMatch': {\n"
   + "      const r = refQ(check.ref.session, check.ref.op);\n"
   + "      const a = q && q.ui, b = r && r.ui;\n"
   + "      const pick = (u) => u && u.chooser ? { title: u.chooser.title, help: u.chooser.help, parentUi: u.chooser.parentUi, pick: u.pick } : null;\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': chooser title, help, parent and rendered pick', !!pick(a) && !!pick(b) && same(pick(a), pick(b)), { got: pick(a), want: pick(b) });\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': 0x4671[0]', !!q && !!r && Number.isInteger(q.cells && q.cells.c4671) && q.cells.c4671 === (r.cells && r.cells.c4671), { got: q && q.cells && q.cells.c4671, want: r && r.cells && r.cells.c4671 });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'linkSet': {\n"
   + "      const ev = events(q, 'set-link') || [];\n"
   + "      ok('v29', 'evidence: exactly one set-link, link ' + check.link + ', created ' + check.created, ev.length === 1 && ev[0].link === check.link && ev[0].created === check.created, { events: ev });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'mirror': {\n"
   + "      ok('v29', 'literal: the AF-ON mirror', !!after && same(after.mirror71, check.want), { got: after && after.mirror71 });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'planted': {\n"
   + "      const c = after && Array.isArray(after.cells5b82) ? after.cells5b82 : null;\n"
   + "      const UNNAMED = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15];\n"
   + "      ok('v29', 'literal: the planted unnamed 0x5b82 cells', !!c && same(UNNAMED.map((i) => c[i]), check.words), { got: c && UNNAMED.map((i) => c[i]) });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'edgeMatch': {"],
  ["      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8', !!a && !!b && Number.isInteger(a.dat) && a.dat === b.dat, { got: a && a.dat, want: b && b.dat });",
   "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8 before', !!a && !!b && Number.isInteger(a.datBefore) && a.datBefore === b.datBefore, { got: a && a.datBefore, want: b && b.datBefore });\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8 after', !!a && !!b && Number.isInteger(a.dat) && a.dat === b.dat, { got: a && a.dat, want: b && b.dat });"],
  ["          ok('v29', 'rows: candidate = stock rows + 0x3D6F, 0x3D70', !!rows && !!rrows && !!rrows.ui && same(rows, [...rrows.ui.rows, 0x3d6f, 0x3d70]), { rows, stock: rrows && rrows.ui && rrows.ui.rows });",
   "          const added = check.added || [0x3d6f, 0x3d70];\n"
   + "          ok('v29', 'rows: candidate = reference rows + ' + added.map((x) => '0x' + x.toString(16)).join(', '), !!rows && !!rrows && !!rrows.ui && same(rows, [...rrows.ui.rows, ...added]), { rows, reference: rrows && rrows.ui && rrows.ui.rows });"],
]);
edit('real_v25.mjs', [
  ["    return { rows, chooser, chooserSeen: v29ChooserSeq > v29ChooserMark, frame, pick, screen: ctx.s.screen() };\n",
   "    // W2c: the open chooser's title and help texts through the firmware's GetString (0x610f56a6; pointer in A0)\n"
   + "    let texts = null;\n"
   + "    if (chooser) {\n"
   + "      texts = [];\n"
   + "      for (const id of [chooser.title, chooser.help]) {\n"
   + "        try {\n"
   + "          const saved = ctx.l.sim.registers();\n"
   + "          let p;\n"
   + "          try { const rr = ctx.l.call(ctx.native(0x610f56a6), { d0: id }, null, null, 200000); p = (rr.a0 >>> 0) || (rr.d0 >>> 0); } finally { ctx.l.sim.reset(saved); }\n"
   + "          let t = '';\n"
   + "          for (let i = 0; i < 200; i++) { const v = u16(p + 2 * i); if (!v) break; t += String.fromCharCode(v); }\n"
   + "          texts.push({ id, text: t });\n"
   + "        } catch (e) { texts.push({ id, text: null, error: String(e && e.message || e).slice(0, 80) }); }\n"
   + "      }\n"
   + "    }\n"
   + "    return { rows, chooser, chooserSeen: v29ChooserSeq > v29ChooserMark, texts, frame, pick, screen: ctx.s.screen() };\n"],
  ["      qmMark: () => { qmMark = hooks && hooks.qmLog ? hooks.qmLog().length : 0; v29ProdMark = v29ProdCount; v29ChooserMark = v29ChooserSeq; },",
   "      qmMark: () => { qmMark = hooks && hooks.qmLog ? hooks.qmLog().length : 0; v29ProdMark = v29ProdCount; v29ChooserMark = v29ChooserSeq; v29DatBefore = spec.afSetup || spec.subjectFrom ? u32(0x62b7f9b8) : null; },"],
  ["  let v29ProdMark = 0;\n", "  let v29ProdMark = 0;\n  let v29DatBefore = null;\n"],
  ["producer: { dat: u32(0x62b7f9b8), calls61086a44: v29ProdCount - v29ProdMark }", "producer: { datBefore: v29DatBefore, dat: u32(0x62b7f9b8), calls61086a44: v29ProdCount - v29ProdMark }"],
]);
console.log('ok');
