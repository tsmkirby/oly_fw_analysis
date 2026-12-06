// W8 (T44 decision): evidence rules.
// - cells.want is validated by name and shape (live5871 [int, int], work1338, c2c, c3b69, c4671, c1e71 int; c021 [int,
//   int]; pub { int: int }).
// - linkPub/linkAll: exactly one link-cache event in the op (the publication's), carrying the standard point; the negated
//   form needs the event array present and empty.
// - bankMatch: no move-linked event; the candidate's mirror bank changed to the event's to and the consumer published it.
// - stored: exactly one completed afon-store record of the hook in the op (q.stores, from the hook's persistence log),
//   with the literal link and version 4, and its after cells equal to the captured cells.
// - chooser and pick: the chooser is on screen now: two boxes are drawn (q.ui.pick is 'on' or 'off').
// real_v25: q.stores, the hook's afon-store rows of the op.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["  cells: { req: { want: 'obj' }, opt: {} },", "  cells: { req: { want: 'cellsWant' }, opt: {} },"],
  ["  texts2: (v) =>",
   "  cellsWant: (v) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0 && Object.entries(v).every(([k, x]) => (\n"
   + "    ['work1338', 'c2c', 'c3b69', 'c4671', 'c1e71'].includes(k) ? isInt(x)\n"
   + "      : ['live5871', 'c021'].includes(k) ? Array.isArray(x) && x.length === 2 && x.every(isInt)\n"
   + "        : k === 'pub' ? x && typeof x === 'object' && !Array.isArray(x) && Object.keys(x).length > 0 && Object.entries(x).every(([id, y]) => /^\\d+$/.test(id) && isInt(y)) : false)),\n"
   + "  texts2: (v) =>"],
  ["      const lc = events(q, 'link-cache') || [];\n      if (!check.negate) ok('v29', 'evidence: link-cache carries the standard point', lc.length >= 1 && lc[lc.length - 1].pos === check.standard.pos && lc[lc.length - 1].kind === check.standard.kind, { cache: lc[lc.length - 1] || null });\n      else ok('v29', 'evidence: no link-cache (link Off)', lc.length === 0, { n: lc.length });",
   "      const lc = events(q, 'link-cache');\n      if (!check.negate) ok('v29', 'evidence: exactly one link-cache, carrying the standard point', !!lc && lc.length === 1 && lc[0].pos === check.standard.pos && lc[0].kind === check.standard.kind, { cache: lc });\n      else ok('v29', 'evidence: no link-cache (link Off), the event array present', !!lc && lc.length === 0, { n: lc ? lc.length : null });"],
  ["      const mv = events(q, 'move') || [];\n      ok('v29', 'evidence: one move event', mv.length === 1, { n: mv.length });\n      ok('v29', 'the candidate moved the control bank', !!changed && changed.length === 1 && mv.length === 1 && mv[0].bank === changed[0], { candidate: mv[0] ? mv[0].bank : null, control: changed });",
   "      const mv = events(q, 'move'), ml = events(q, 'move-linked');\n      ok('v29', 'evidence: one move event and no move-linked event', !!mv && !!ml && mv.length === 1 && ml.length === 0, { n: mv ? mv.length : null, linked: ml ? ml.length : null });\n      ok('v29', 'the candidate moved the control bank', !!changed && changed.length === 1 && !!mv && mv.length === 1 && mv[0].bank === changed[0], { candidate: mv && mv[0] ? mv[0].bank : null, control: changed });\n      const e0 = mv && mv[0];\n      ok('v29', 'the candidate mirror bank changed to the event point, and the consumer published it', !!e0 && posOf(before, e0.bank) === e0.from && posOf(after, e0.bank) === e0.to && !!after && !!after.target && (after.target[0] | (after.target[1] << 8)) === e0.to, { event: e0 });"],
  ["      ok('v29', \"the hook's stored record equals the cells\", !!cells && !!after.persist && same(after.persist.lastRecord, Array.from(recordOfCells(cells))), null);",
   "      ok('v29', \"the hook's stored record equals the cells\", !!cells && !!after.persist && same(after.persist.lastRecord, Array.from(recordOfCells(cells))), null);\n"
   + "      const st = q && Array.isArray(q.stores) ? q.stores : null;\n"
   + "      ok('v29', \"evidence: exactly one completed afon-store record of the hook, link \" + check.link + ', version 4, cells as captured', !!st && st.length === 1 && st[0].link === check.link && st[0].version === 4 && !!cells && same(st[0].after, cells), { stores: st });"],
  ["      if (check.fresh) ok('v29', 'evidence: the chooser object was created in this op', !!q && !!q.ui && q.ui.chooserSeen === true, null);",
   "      if (check.fresh) ok('v29', 'evidence: the chooser object was created in this op', !!q && !!q.ui && q.ui.chooserSeen === true, null);\n"
   + "      ok('v29', 'evidence: a chooser is on screen (two boxes drawn)', !!q && !!q.ui && (q.ui.pick === 'on' || q.ui.pick === 'off'), { pick: q && q.ui ? q.ui.pick : null });"],
]);
edit('real_v25.mjs', [
  ["      qmMark: () => { qmMark = hooks && hooks.qmLog ? hooks.qmLog().length : 0;", "      qmMark: () => { storeMark = hooks && hooks.persistLog ? hooks.persistLog().length : 0; qmMark = hooks && hooks.qmLog ? hooks.qmLog().length : 0;"],
  ["  let qmMark = 0;\n", "  let qmMark = 0;\n  let storeMark = 0;\n"],
  ["        qm: hooks && hooks.qmLog ? hooks.qmLog().slice(qmMark) : null,\n",
   "        qm: hooks && hooks.qmLog ? hooks.qmLog().slice(qmMark) : null,\n"
   + "        stores: hooks && hooks.persistLog ? hooks.persistLog().slice(storeMark).filter((r) => r.step === 'afon-store').map((r) => ({ why: r.why, link: r.link, version: r.version, after: Array.from(r.after) })) : null,\n"],
]);
console.log('ok');
