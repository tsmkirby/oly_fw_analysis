// W9 (T45 decision).
// real_v25 (v29 sessions; observe-only probes at addresses no hook uses):
// - q.wrapper: the D0 codes entering the sendEvent wrapper 0x610c7fa9 in the op (the native handling of a passed key).
// - q.writes: the setter writes of 0x88b2[*], 0x5962[*] and 0x8b54[1338] in the op, in order, observed at 0x60063432
//   (the setter's second instruction; afon_hooks_v15 hooks the entry 0x60063431, and 0x60063431 is a one-byte mov).
// - q.ui.linkRowLabel: the label id in the row record of 0x3D70 (session_v6's row table at 0x60322738, stride 36,
//   label at +6).
// relations_v29_v1:
// - noMove releaseClaimless needs the wrapper entered with the release code of the op's key (press code + 1).
// - free needs no move event of either type.
// - bankMatch refuses a zero delta (the event's to differs from from).
// - uiMatch needs both string reads to have succeeded.
// - live { key, index, value }: a live cell readback; writeOrder { want }: q.writes equals the literal order;
//   freeDelta { refBefore, refAfter }: the standard point moves by the same delta as the control's between its two ops,
//   with no claim; rowLabel { label, text }: the 0x3D70 row record names label, and GetString(label) is text.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["  let v29Prod = false;\n", "  let v29Prod = false;\n  let v29Probe2 = false;\n  const v29Wrapper = [];\n  const v29Writes = [];\n  let v29WrapMark = 0;\n  let v29WriteMark = 0;\n"],
  ["    if (spec.v29 && !v29Probe) { v29Probe = true;",
   "    if (spec.v29 && !v29Probe2) {\n"
   + "      v29Probe2 = true;\n"
   + "      ctx.l.observe(ctx.native(0x610c7fa9), (_l, r) => { v29Wrapper.push(r.d0 >>> 0); }, 'EMULATOR-ONLY v29 observation: sendEvent wrapper entries (T45 W9). Role: observe.');\n"
   + "      ctx.l.observe(ctx.native(0x60063432), (_l, r) => { const k = r.d0 & 0xffff, i = r.d1 & 0xffff; if (k === 0x88b2 || k === 0x5962 || (k === 0x8b54 && i === 1338)) v29Writes.push([k, i]); }, 'EMULATOR-ONLY v29 observation: setter writes of 0x88b2, 0x5962, 0x8b54[1338] (T45 W9). Role: observe.');\n"
   + "    }\n"
   + "    if (spec.v29 && !v29Probe) { v29Probe = true;"],
  ["v29ProdMark = v29ProdCount; v29ChooserMark = v29ChooserSeq;", "v29ProdMark = v29ProdCount; v29ChooserMark = v29ChooserSeq; v29WrapMark = v29Wrapper.length; v29WriteMark = v29Writes.length;"],
  ["        ui: v29Ui(),\n", "        ui: v29Ui(),\n        wrapper: v29Wrapper.slice(v29WrapMark),\n        writes: v29Writes.slice(v29WriteMark),\n"],
  ["    const titleBandHash = view && view.frame ? titleBand(view.frame) : null;\n",
   "    const titleBandHash = view && view.frame ? titleBand(view.frame) : null;\n"
   + "    let linkRowLabel = null;\n"
   + "    for (let i = 0; i < 8 && rows && rows.includes(0x3d70); i++) { const o = 0x60322738 + 36 * i; if (u32(o) === 0x3d70) { linkRowLabel = u16(o + 6); break; } }\n"],
  ["texts, frame, pick, titleBand: titleBandHash,", "texts, frame, pick, titleBand: titleBandHash, linkRowLabel,"],
]);
edit('relations_v29_v1.mjs', [
  ["'liveMatch', 'titleBand']);", "'liveMatch', 'titleBand', 'live', 'writeOrder', 'freeDelta', 'rowLabel']);"],
  ["  titleBand: { req: { want: 'str' }, opt: {} },\n",
   "  titleBand: { req: { want: 'str' }, opt: {} },\n"
   + "  live: { req: { key: 'str', index: 'int', value: 'int' }, opt: {} },\n"
   + "  writeOrder: { req: { want: 'writes' }, opt: {} },\n"
   + "  freeDelta: { req: { refBefore: 'ref', refAfter: 'ref', screen: 'str' }, opt: {} },\n"
   + "  rowLabel: { req: { label: 'int', text: 'str' }, opt: {} },\n"],
  ["  intPair: (v) =>", "  writes: (v) => Array.isArray(v) && v.length > 0 && v.every((x) => Array.isArray(x) && x.length === 2 && x.every(isInt)),\n  intPair: (v) =>"],
  ["      if (check.trigger === 'releaseClaimless') ok('v29', 'op: an arrow key up edge (the release delivered to stock)',",
   "      if (check.trigger === 'releaseClaimless') { const code = op ? ({ up: 0x100000a, down: 0x100000e, left: 0x1000012, right: 0x1000016 })[op.key] : null; ok('v29', 'evidence: the native sendEvent wrapper handled the release code', !!code && !!q && Array.isArray(q.wrapper) && q.wrapper.includes(code + 1), { wrapper: q && q.wrapper }); }\n"
   + "      if (check.trigger === 'releaseClaimless') ok('v29', 'op: an arrow key up edge (the release delivered to stock)',"],
  ["      ok('v29', 'evidence: no claim and no mode-skip', claims && ms && claims.length === 0 && ms.length === 0, { claims: claims && claims.length, modeSkips: ms && ms.length });",
   "      ok('v29', 'evidence: no claim and no mode-skip', claims && ms && claims.length === 0 && ms.length === 0, { claims: claims && claims.length, modeSkips: ms && ms.length });\n"
   + "      ok('v29', 'evidence: no move event of either type', !!events(q, 'move') && events(q, 'move').length === 0 && events(q, 'move-linked').length === 0, null);"],
  ["      ok('v29', 'the candidate mirror bank changed to the event point, and the consumer published it', !!e0 &&",
   "      ok('v29', 'the candidate mirror bank changed to the event point, and the consumer published it', !!e0 && e0.to !== e0.from &&"],
  ["      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': chooser title, help, parent and rendered pick',",
   "      ok('v29', 'evidence: both string reads succeeded on each arm', [a, b].every((u) => u && Array.isArray(u.texts) && u.texts.length === 2 && u.texts.every((x) => typeof x.text === 'string' && x.text.length > 0 && !x.error)), null);\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': chooser title, help, parent and rendered pick',"],
  ["    case 'titleBand': {",
   "    case 'live': {\n"
   + "      const v = after && after.half && Array.isArray(after.half[check.key]) ? after.half[check.key][check.index] : undefined;\n"
   + "      ok('v29', 'readback: live ' + check.key + '[' + check.index + '] = ' + check.value, v === check.value, { got: v });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'writeOrder': {\n"
   + "      const w = q && Array.isArray(q.writes) ? q.writes : null;\n"
   + "      ok('v29', 'literal: the setter write order ' + JSON.stringify(check.want), !!w && same(w, check.want), { got: w });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'freeDelta': {\n"
   + "      const rb = refState(check.refBefore.session, check.refBefore.op), ra = refState(check.refAfter.session, check.refAfter.op);\n"
   + "      const dC = rb && ra && rb.half && ra.half ? ra.half.k88b2[0] - rb.half.k88b2[0] : null;\n"
   + "      const dQ = before && after && before.half && after.half ? after.half.k88b2[0] - before.half.k88b2[0] : null;\n"
   + "      ok('v29', 'ref: the standard point moves by the control delta (non-zero)', Number.isInteger(dC) && dC !== 0 && dQ === dC, { candidate: dQ, control: dC });\n"
   + "      const cl = events(q, 'claim');\n"
   + "      ok('v29', 'evidence: no claim; screen ' + check.screen, !!cl && cl.length === 0 && !!after && after.screen === check.screen && !!ra && ra.screen === check.screen, { screen: after && after.screen, control: ra && ra.screen });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'rowLabel': {\n"
   + "      const lab = q && q.ui ? q.ui.linkRowLabel : null;\n"
   + "      ok('v29', 'the 0x3D70 row record names label 0x' + check.label.toString(16), lab === check.label, { got: lab });\n"
   + "      ok('v29', 'the screen shows that label text (GetString of the row label)', !!after && Array.isArray(after.texts) && after.texts.includes(check.text), { texts: after && after.texts });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'titleBand': {"],
]);
console.log('ok');
