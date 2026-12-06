// Twenty-first step: the rendered highlight witness is which of the two chooser boxes is drawn in a highlight colour.
// The whole-frame equality was too strict (dev run d8: the reopened On frame differs from the post-Right frame). In
// every recorded two-box chooser frame (900x600) the unselected box is grey (52,52,52) at (0.2w, 0.235h) for Off and
// (0.58w, 0.235h) for On, clear of the label text; the selected box is green (Position Link) or magenta (EVF).
// q.ui.pick: 'off' | 'on' | null (neither or both highlighted). Kind pick { want }.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["    return { rows, chooser, frame, screen: ctx.s.screen() };\n",
   "    let pick = null;\n"
   + "    if (view && view.frame) {\n"
   + "      const w = view.frame[0], h = view.frame[1], rgb = wordsToRgb(view.frame[2]);\n"
   + "      const px = (fx, fy) => { const o = (Math.round(fy * h) * w + Math.round(fx * w)) * 3; return [rgb[o], rgb[o + 1], rgb[o + 2]]; };\n"
   + "      const grey = (c) => c[0] === 52 && c[1] === 52 && c[2] === 52;\n"
   + "      const off = px(0.2, 0.235), on = px(0.58, 0.235);\n"
   + "      pick = grey(on) && !grey(off) ? 'off' : (grey(off) && !grey(on) ? 'on' : null);\n"
   + "    }\n"
   + "    return { rows, chooser, frame, pick, screen: ctx.s.screen() };\n"],
]);
edit('relations_v29_v1.mjs', [
  ["'stored', 'rowIds', 'chooser', 'frameSame']);", "'stored', 'rowIds', 'chooser', 'pick']);"],
  ["    case 'frameSame': {\n      const a = q && q.ui ? q.ui.frame : null, r = refQ(check.ref.session, check.ref.op), b = r && r.ui ? r.ui.frame : null;\n      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':frame ' + (check.same ? 'equal' : 'different'), !!a && !!b && (a === b) === check.same, { got: a, ref: b });\n      break;\n    }\n",
   "    case 'pick': {\n      const got = q && q.ui ? q.ui.pick : null;\n      ok('v29', 'literal: rendered highlight ' + check.want, got === check.want, { got });\n      break;\n    }\n"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("  const open = (tag, frame) => [\n    k2(p + '-' + tag + '-down', 'ok', 'down', 80),\n    k2(p + '-' + tag + '-up', 'ok', 'up', 450, { v29Check: [{ kind: 'chooser', ...LINK_CHOOSER }, ...(frame ? [{ kind: 'frameSame', ref: { session: S, op: frame }, same: true }] : [])] }),\n  ];",
    "  const open = (tag, want) => [\n    k2(p + '-' + tag + '-down', 'ok', 'down', 80),\n    k2(p + '-' + tag + '-up', 'ok', 'up', 450, { v29Check: [{ kind: 'chooser', ...LINK_CHOOSER }, { kind: 'pick', want }] }),\n  ];");
rep("  ops.push(...open('open1', null));\n  ops.push(k2(p + '-right1-down', 'right', 'down', 80), k2(p + '-right1-up', 'right', 'up', 450, { v29Check: { kind: 'frameSame', ref: { session: S, op: p + '-open1-up' }, same: false } }));",
    "  ops.push(...open('open1', 'off'));\n  ops.push(k2(p + '-right1-down', 'right', 'down', 80), k2(p + '-right1-up', 'right', 'up', 450, { v29Check: { kind: 'pick', want: 'on' } }));");
rep("  ops.push(...open('open2', p + '-right1-up'));\n  ops.push(...pair(p + '-left2', 'left'));",
    "  ops.push(...open('open2', 'on'));\n  ops.push(k2(p + '-left2-down', 'left', 'down', 80), k2(p + '-left2-up', 'left', 'up', 450, { v29Check: { kind: 'pick', want: 'off' } }));");
rep("  ops.push(...open('open3', p + '-open1-up'));", "  ops.push(...open('open3', 'off'));");
rep("v29Check: [{ kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.on }, { kind: 'cells', want: { c4671: 1 } }] });",
    "v29Check: [{ kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.on }, { kind: 'pick', want: 'on' }, { kind: 'cells', want: { c4671: 1 } }] });");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
