// Eighteenth step: the row checks and sessions (R8, R14, the EVF Auto Switch regression).
// Kinds: rowIds { want }, chooser { parentUi, title, help }, frameSame { ref, same } (q.ui.frame against an earlier op's
// q.ui.frame in this or an earlier session: the rendered highlight witness). The EVF committed value is 0x4671[0]
// (T41: s.get(1947) does not follow it); its drawn help is 0x063D On, 0x0CB0 Off.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["          c3b69: readGetter(ctx, 0x3b69, 0),\n", "          c3b69: readGetter(ctx, 0x3b69, 0),\n          c4671: readGetter(ctx, 0x4671, 0),\n"],
]);
edit('exec_v23.mjs', [
  ["  const refState = (sid, opId) => (v29States[sid] && v29States[sid][opId]) || null;",
   "  const refState = (sid, opId) => (v29States[sid] && v29States[sid][opId]) || null;\n"
   + "  const v29Q = {};\n"
   + "  const refQ = (sid, opId) => (v29Q[sid] && v29Q[sid][opId]) || null;"],
  ["          if (op.v29Check) for (const c of (Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check])) judgeV29(judge, op.id, c, r.before, r.after, q, refState);\n",
   "          (v29Q[s.id] ||= {})[op.id] = q;\n"
   + "          if (op.v29Check) for (const c of (Array.isArray(op.v29Check) ? op.v29Check : [op.v29Check])) judgeV29(judge, op.id, c, r.before, r.after, q, refState, refQ);\n"],
]);
edit('relations_v29_v1.mjs', [
  ["export function judgeV29(judge, opId, check, before, after, q, refState) {",
   "export function judgeV29(judge, opId, check, before, after, q, refState, refQ = () => null) {"],
  ["'linkPub', 'linkAll', 'stored']);", "'linkPub', 'linkAll', 'stored', 'rowIds', 'chooser', 'frameSame']);"],
  ["    case 'cells': {",
   "    case 'rowIds': {\n"
   + "      const got = q && q.ui ? q.ui.rows : null;\n"
   + "      ok('v29', 'literal: AF Button page row ids (firmware source table, T41)', !!got && same(got, check.want), { got, want: check.want });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'chooser': {\n"
   + "      const c = q && q.ui ? q.ui.chooser : null;\n"
   + "      for (const f of ['parentUi', 'title', 'help']) if (check[f] !== undefined) ok('v29', 'literal: chooser ' + f + ' 0x' + check[f].toString(16), !!c && c[f] === check[f], { got: c ? c[f] : null });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'frameSame': {\n"
   + "      const a = q && q.ui ? q.ui.frame : null, r = refQ(check.ref.session, check.ref.op), b = r && r.ui ? r.ui.frame : null;\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':frame ' + (check.same ? 'equal' : 'different'), !!a && !!b && (a === b) === check.same, { got: a, ref: b });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'cells': {"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`export const V29_ROWS = Object.freeze([0x086a, 0x086b, 0x3d6f, 0x3d70]);
const LINK_CHOOSER = Object.freeze({ parentUi: 0x3d70, title: 0x12f0, help: 0x12f1 });
const EVF = Object.freeze({ parentUi: 0x07b7, title: 0x0cac, on: 0x063d, off: 0x0cb0 });
function rowSession(id, p, extra) {
  const S = id;
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  ops.push(...pair(p + '-menu', 'menu'));
  ops.push({ id: p + '-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 });
  ops.push({ id: p + '-afbutton', action: 'walk', pattern: 'AF Button$', idleMs: 300, v29Check: { kind: 'rowIds', want: [...V29_ROWS] } });
  ops.push({ id: p + '-row-text', action: 'seek', key: 'down', pattern: '^AF-ON Position Link$', max: 0, idleMs: 0 });
  ops.push(...pair(p + '-down1', 'down'), ...pair(p + '-down2', 'down'), ...pair(p + '-down3', 'down'));
  const open = (tag, frame) => [
    k2(p + '-' + tag + '-down', 'ok', 'down', 80),
    k2(p + '-' + tag + '-up', 'ok', 'up', 450, { v29Check: [{ kind: 'chooser', ...LINK_CHOOSER }, ...(frame ? [{ kind: 'frameSame', ref: { session: S, op: frame }, same: true }] : [])] }),
  ];
  // open (Off highlighted), Right (On highlighted; a different frame), OK commits On
  ops.push(...open('open1', null));
  ops.push(k2(p + '-right1-down', 'right', 'down', 80), k2(p + '-right1-up', 'right', 'up', 450, { v29Check: { kind: 'frameSame', ref: { session: S, op: p + '-open1-up' }, same: false } }));
  ops.push(k2(p + '-commit1-down', 'ok', 'down', 80, { v29Check: { kind: 'stored', link: true, legacy: { mirror: v29FactoryMirror() } } }), k2(p + '-commit1-up', 'ok', 'up', 450));
  // reopen: On highlighted (the frame after Right); Left, OK commits Off; reopen: Off highlighted (the first open's frame)
  ops.push(...open('open2', p + '-right1-up'));
  ops.push(...pair(p + '-left2', 'left'));
  ops.push(k2(p + '-commit2-down', 'ok', 'down', 80, { v29Check: { kind: 'stored', link: false, legacy: { mirror: v29FactoryMirror() } } }), k2(p + '-commit2-up', 'ok', 'up', 450));
  ops.push(...open('open3', p + '-open1-up'));
  ops.push(...pair(p + '-cancel3', 'menu'));
  ops.push(...pair(p + '-up1', 'up'), ...pair(p + '-up2', 'up'), ...pair(p + '-up3', 'up'), ...pair(p + '-back', 'menu'), ...pair(p + '-up4', 'up'), ...pair(p + '-up5', 'up'));
  ops.push({ id: p + '-home', action: 'home', max: 6, idleMs: 300 });
  // EVF Auto Switch (setup menu, Monitor/Sound/Connection, Eye Sensor Settings): its own title and help, and its value
  ops.push(...pair(p + '-evf-menu', 'menu'));
  ops.push({ id: p + '-evf-seek', action: 'seek', key: 'left', pattern: '^Eye Sensor Settings$', max: 45, idleMs: 0 });
  ops.push({ id: p + '-evf-eye', action: 'walk', pattern: '^Eye Sensor Settings$', idleMs: 300 });
  ops.push({ id: p + '-evf-row', action: 'walk', pattern: '^EVF Auto Switch$', idleMs: 300, v29Check: [{ kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.on }, { kind: 'cells', want: { c4671: 1 } }] });
  ops.push(k2(p + '-evf-right-down', 'right', 'down', 80), k2(p + '-evf-right-up', 'right', 'up', 450, { v29Check: { kind: 'chooser', title: EVF.title, help: EVF.off } }));
  ops.push(k2(p + '-evf-ok-down', 'ok', 'down', 80), k2(p + '-evf-ok-up', 'ok', 'up', 450, { v29Check: { kind: 'cells', want: { c4671: 0 } } }));
  ops.push(k2(p + '-evf-reopen-down', 'ok', 'down', 80), k2(p + '-evf-reopen-up', 'ok', 'up', 450, { v29Check: { kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.off } }));
  ops.push(k2(p + '-evf-left-down', 'left', 'down', 80), k2(p + '-evf-left-up', 'left', 'up', 450, { v29Check: { kind: 'chooser', title: EVF.title, help: EVF.on } }));
  ops.push(k2(p + '-evf-ok2-down', 'ok', 'down', 80), k2(p + '-evf-ok2-up', 'ok', 'up', 450, { v29Check: { kind: 'cells', want: { c4671: 1 } } }));
  ops.push({ id: p + '-evf-home', action: 'home', max: 6, idleMs: 300 });
  return v29Persist(id, 'v29 R8/R14: the AF Button page row ids; the Position Link chooser title and help; On and Off commits with their reopened highlights; EVF Auto Switch keeps its own title, help and value.', ops, extra);
}

const SESSIONS = {
`);
rep("  'v-p-new-open': newOpenSession(),\n", "  'v-p-new-open': newOpenSession(),\n  'v-p-row': rowSession('v-p-row', 'vpr', {}),\n  'v-p-row-map': rowSession('v-p-row-map', 'vpm', { linkMap: 1 }),\n");
rep("  'v29-persist': [", "  'v29-row': ['v-p-row', 'v-p-row-map'],\n  'v29-persist': [");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
