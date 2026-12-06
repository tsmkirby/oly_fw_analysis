// W10 (T46 decision).
// real_v25: q.ui.rowLabels: for the candidate's AF Button page (rows include 0x3D70), each row record in session_v6's
//   table (0x60322738, stride 36: UI id at +0, label id at +6) with its GetString text.
// relations_v29_v1:
// - mirrorByte { offset, value }: the AF-ON mirror byte readback (the selected AF-ON zone on edge arms).
// - closed: no two-box chooser is drawn (q.ui.pick null) and the screen is the menu.
// - rowLabel also asserts the returned text of 0x3D70's label (q.ui.rowLabels).
// - pair stockSubset with bindRows: the extra texts must equal [label text of each added row, in row order] + the
//   literal value texts (check.values), using q.ui.rowLabels, instead of a free literal list.
// - uiMatch requires a chooser drawn on both arms.
// - producer: the equality branch requires integer counts on both arms.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["    let linkRowLabel = null;\n",
   "    let linkRowLabel = null;\n"
   + "    // W10: each candidate row record's label id and its GetString text\n"
   + "    const getText = (id) => { try { const saved = ctx.l.sim.registers(); let p; try { const rr = ctx.l.call(ctx.native(0x610f56a6), { d0: id }, null, null, 200000); p = (rr.a0 >>> 0) || (rr.d0 >>> 0); } finally { ctx.l.sim.reset(saved); } let t = ''; for (let i = 0; i < 200; i++) { const v = u16(p + 2 * i); if (!v) break; t += String.fromCharCode(v); } return t; } catch { return null; } };\n"
   + "    let rowLabels = null;\n"
   + "    if (rows && rows.includes(0x3d70)) { rowLabels = []; for (let i = 0; i < rows.length; i++) { const o = 0x60322738 + 36 * i; const id = u32(o), label = u16(o + 6); rowLabels.push({ id, label, text: getText(label) }); } }\n"],
  ["texts, frame, pick, titleBand: titleBandHash, linkRowLabel,", "texts, frame, pick, titleBand: titleBandHash, linkRowLabel, rowLabels,"],
]);
edit('relations_v29_v1.mjs', [
  ["'live', 'writeOrder', 'freeDelta', 'rowLabel']);", "'live', 'writeOrder', 'freeDelta', 'rowLabel', 'mirrorByte', 'closed']);"],
  ["  rowLabel: { req: { label: 'int', text: 'str' }, opt: {} },\n",
   "  rowLabel: { req: { label: 'int', text: 'str' }, opt: {} },\n  mirrorByte: { req: { offset: 'int', value: 'int' }, opt: {} },\n  closed: { req: {}, opt: {} },\n"],
  ["  pair: { req: { ref: 'ref' }, opt: { fields: 'strArr', texts: 'texts', extra: 'strArr', added: 'intArr' } },",
   "  pair: { req: { ref: 'ref' }, opt: { fields: 'strArr', texts: 'texts', extra: 'strArr', added: 'intArr', bindRows: 'bool', values: 'strArr' } },"],
  ["  if (c.kind === 'pair' && c.texts === 'stockSubset' && !c.extra) p.push('pair: stockSubset needs extra');",
   "  if (c.kind === 'pair' && c.texts === 'stockSubset' && !c.extra && !c.bindRows) p.push('pair: stockSubset needs extra or bindRows');"],
  ["          ok('v29', 'literal: the extra texts are exactly ' + JSON.stringify(check.extra) + ', in this order', !!extra && same(extra, check.extra), { extra });",
   "          let wantExtra = check.extra || null;\n"
   + "          if (check.bindRows) { const rl = q && q.ui && Array.isArray(q.ui.rowLabels) ? q.ui.rowLabels : null; const add = check.added || []; wantExtra = rl && add.every((id) => rl.some((x) => x.id === id && typeof x.text === 'string' && x.text.length)) ? [...add.map((id) => rl.find((x) => x.id === id).text), ...(check.values || [])] : null; }\n"
   + "          ok('v29', 'the extra texts are exactly ' + (check.bindRows ? 'the added rows\\' label texts (row records) and the values ' + JSON.stringify(check.values || []) : JSON.stringify(check.extra)) + ', in this order', !!extra && !!wantExtra && same(extra, wantExtra), { extra, want: wantExtra });"],
  ["      ok('v29', 'the screen shows that label text (GetString of the row label)', !!after && Array.isArray(after.texts) && after.texts.includes(check.text), { texts: after && after.texts });",
   "      const rl = q && q.ui && Array.isArray(q.ui.rowLabels) ? q.ui.rowLabels.find((x) => x.id === 0x3d70) : null;\n"
   + "      ok('v29', 'GetString of the 0x3D70 row label returns ' + JSON.stringify(check.text), !!rl && rl.label === check.label && rl.text === check.text, { row: rl });\n"
   + "      ok('v29', 'the screen shows that label text', !!after && Array.isArray(after.texts) && after.texts.includes(check.text), { texts: after && after.texts });"],
  ["      ok('v29', 'evidence: both string reads succeeded on each arm',",
   "      ok('v29', 'evidence: a chooser is drawn on both arms', !!a && !!b && ['on', 'off'].includes(a.pick) && ['on', 'off'].includes(b.pick), { pick: a && a.pick, control: b && b.pick });\n"
   + "      ok('v29', 'evidence: both string reads succeeded on each arm',"],
  ["      if (check.count) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':FUN_61086a44 entries', !!a && !!b && a.calls61086a44 === b.calls61086a44,",
   "      if (check.count) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':FUN_61086a44 entries', !!a && !!b && Number.isInteger(a.calls61086a44) && Number.isInteger(b.calls61086a44) && a.calls61086a44 === b.calls61086a44,"],
  ["    case 'titleBand': {",
   "    case 'mirrorByte': {\n"
   + "      const v = after && Array.isArray(after.mirror71) ? after.mirror71[check.offset] : undefined;\n"
   + "      ok('v29', 'readback: AF-ON mirror byte 0x' + check.offset.toString(16) + ' = ' + check.value, v === check.value, { got: v });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'closed': {\n"
   + "      ok('v29', 'evidence: the chooser closed (no two-box chooser drawn), the menu shown', !!q && !!q.ui && q.ui.pick === null && !!after && after.screen === 'menu', { pick: q && q.ui && q.ui.pick, screen: after && after.screen });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'titleBand': {"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('plan anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
// Small edge start on both arms
rep("  ops.push(k2(p + '-afon-down', 'afon', 'down', 200));\n  const ctl = edgeWalk('vke');",
    "  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: [{ kind: 'mirrorByte', offset: 0, value: 2 }, { kind: 'edgeMatch', ref: { session: 'v-k-edges', op: 'vke-start' } }] }));\n  const ctl = edgeWalk('vke');");
// arm candidates: the mirror zone byte with the start
rep("  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'edgeMatch', ref: { session: 'v-k-edge-' + name, op: 'vka' + name + '-start' } } }));",
    "  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: [{ kind: 'mirrorByte', offset: 0, value: zone }, { kind: 'edgeMatch', ref: { session: 'v-k-edge-' + name, op: 'vka' + name + '-start' } }] }));");
// R13: row-bound extras
rep("{ kind: 'pair', ref: { session: 'v-k2-reg', op: 'vkk-afbutton' }, fields: ['screen'], texts: 'stockSubset', extra: ['AF-ON Position Link', 'Off'], added: [0x3d70] }",
    "{ kind: 'pair', ref: { session: 'v-k2-reg', op: 'vkk-afbutton' }, fields: ['screen'], texts: 'stockSubset', bindRows: true, values: ['Off'], added: [0x3d70] }");
rep("...refT('afbutton', 'stockSubset', ['@A040@AF Target Mode', 'AF-ON Position Link', 'Off'])",
    "...refTRows('afbutton', [0x3d6f, 0x3d70], ['Off'])");
rep("  const refT = (tag, texts, extra) => (stockId ? { v29Check: [",
    "  const refTRows = (tag, added, values) => (stockId ? { v29Check: [{ kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag }, fields: ['screen'], texts: 'stockSubset', bindRows: true, added, values },\n"
  + "    ...(k2Id ? [{ kind: 'pair', ref: { session: k2Id, op: 'vkk-' + tag }, fields: ['target', 'halfTarget'] }] : [])] } : {});\n"
  + "  const refT = (tag, texts, extra) => (stockId ? { v29Check: [");
// EVF confirms: closure and the committed value (closure joins the existing cells checks)
rep("  ops.push(k2(p + '-evf-ok-down', 'ok', 'down', 80), k2(p + '-evf-ok-up', 'ok', 'up', 450, { v29Check: { kind: 'cells', want: { c4671: 0 } } }));",
    "  ops.push(k2(p + '-evf-ok-down', 'ok', 'down', 80), k2(p + '-evf-ok-up', 'ok', 'up', 450, { v29Check: [{ kind: 'cells', want: { c4671: 0 } }, { kind: 'closed' }] }));");
rep("  ops.push(k2(p + '-evf-ok2-down', 'ok', 'down', 80), k2(p + '-evf-ok2-up', 'ok', 'up', 450, { v29Check: { kind: 'cells', want: { c4671: 1 } } }));",
    "  ops.push(k2(p + '-evf-ok2-down', 'ok', 'down', 80), k2(p + '-evf-ok2-up', 'ok', 'up', 450, { v29Check: [{ kind: 'cells', want: { c4671: 1 } }, { kind: 'closed' }] }));");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
