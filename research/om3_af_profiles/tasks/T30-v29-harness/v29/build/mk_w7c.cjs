// W7c (T44 decision): matched edge arms for Cross, Mid, Large, Single and C1. The K2 control opens the direct screen
// with a free Right (526 -> 529), turns the main dial to the zone (T42 dial order from Small: Cross 1, Mid 2, Large 3,
// All 4, Single 5; with 0x5a11[5..8] = 1, C1 is 4 turns), reads the start back, and walks to each edge and one press
// past it. The candidate seeds AF-ON with that zone at the control's start and makes the same presses as held arrows;
// edgeMatch compares every stop. The C1 arm sets 0x5a11[5..8] = 1 on both arms and uses the custom step 1,1 (T42).
// R8: the AF Button page's title band hash (titleBand of the frame, as the sealed identity records it) equals the
// sealed T15 run-11 value cee2a353... recorded at p-k2-save pk2-sv-ok2-up with highlight '@A040@AF Target Mode'
// (test_v30 checks the literal against the sealed log).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["    return { rows, chooser, chooserSeen: v29ChooserSeq > v29ChooserMark, texts, frame, pick, screen: ctx.s.screen() };\n",
   "    const titleBandHash = view && view.frame ? titleBand(view.frame) : null;\n"
   + "    return { rows, chooser, chooserSeen: v29ChooserSeq > v29ChooserMark, texts, frame, pick, titleBand: titleBandHash, screen: ctx.s.screen() };\n"],
]);
edit('relations_v29_v1.mjs', [
  ["'s1Std', 'liveMatch']);", "'s1Std', 'liveMatch', 'titleBand']);"],
  ["  liveMatch: { req: { ref: 'ref', keys: 'strArr' }, opt: {} },\n", "  liveMatch: { req: { ref: 'ref', keys: 'strArr' }, opt: {} },\n  titleBand: { req: { want: 'str' }, opt: {} },\n"],
  ["    case 'liveMatch': {",
   "    case 'titleBand': {\n"
   + "      const got = q && q.ui ? q.ui.titleBand : null;\n"
   + "      ok('v29', 'sealed: the page title band hash', got === check.want, { got });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'liveMatch': {"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`// W7c: matched edge arms per zone (name, zone id, dial turns from Small, custom?)
export const V29_EDGE_ARMS = Object.freeze([['cross', 3, 1, false], ['mid', 5, 2, false], ['large', 10, 3, false], ['single', 1, 5, false], ['c1', 6, 4, true]]);
const C1_UNIT_STEPS = [[1, 1], [1, 1], [1, 1], [1, 1]];
function armWalk(custom) { return custom ? [['right', 19], ['left', 39], ['up', 14], ['down', 27]] : [['right', 7], ['left', 13], ['up', 5], ['down', 9]]; }
function armIds(p, custom) { const out = []; let n = 0; for (const [dir, count] of armWalk(custom)) for (let i = 0; i < count; i++) out.push([dir, p + '-' + dir + (n++)]); return out; }
const enableCustom = (p) => [5, 6, 7, 8].map((i) => ({ id: p + '-c' + i, action: 'set', setterKey: 0x5a11, index: i, value: 1, idleMs: 0 }));
function edgeArmControl([name, zone, dials, custom]) {
  const p = 'vka' + name;
  const ops = [...bootFor(p, false), ...(custom ? enableCustom(p) : [])];
  ops.push(k2(p + '-open-down', 'right', 'down', 120), k2(p + '-open-up', 'right', 'up', 450));
  for (let i = 0; i < dials; i++) ops.push({ id: p + '-dial' + i, action: 'dial', idleMs: 400 });
  ops.push({ id: p + '-start', action: 'check', idleMs: 0, v29Check: { kind: 'cells', want: { live5871: custom ? [1, 1] : [3, 3] } } });
  for (const [dir, id] of armIds(p, custom)) ops.push(k2(id + '-down', dir, 'down', 120), k2(id + '-up', dir, 'up', 450));
  ops.push(k2(p + '-close-down', 'ok', 'down', 80), k2(p + '-close-up', 'ok', 'up', 450));
  return v29K2Persist('v-k-edge-' + name, 'v29 R2 control (K2): the ' + name + ' zone by the main dial on the direct screen, then free arrows to each edge and one press past it.', ops);
}
function edgeArmCandidate([name, zone, dials, custom]) {
  const p = 'vqa' + name;
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0 }, ...(custom ? enableCustom(p) : [])];
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(zone, 529, custom ? C1_UNIT_STEPS : null), idleMs: 0 });
  ops.push({ id: p + '-start', action: 'check', idleMs: 0, v29Check: { kind: 'liveMatch', ref: { session: 'v-k-edge-' + name, op: 'vka' + name + '-start' }, keys: ['k88b2'] } });
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200));
  const ctl = armIds('vka' + name, custom);
  armIds(p, custom).forEach(([dir, id], i) => ops.push(k2(id + '-down', dir, 'down', 120, { v29Check: { kind: 'edgeMatch', ref: { session: 'v-k-edge-' + name, op: ctl[i][1] + '-down' } } }), k2(id + '-up', dir, 'up', 300)));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  return v29Persist('v-q-edge-' + name, 'v29 R2: held arrows on AF-ON ' + name + ' from the control start, the same key sequence; every stop equals the control.', ops);
}

const SESSIONS = {
`);
rep("  'v-k-edges': edgeControl(),\n", "  'v-k-edges': edgeControl(),\n  ...Object.fromEntries(V29_EDGE_ARMS.flatMap((a) => [['v-k-edge-' + a[0], edgeArmControl(a)], ['v-q-edge-' + a[0], edgeArmCandidate(a)]])),\n");
rep("export const V29_ORDER = ['v-k-caf',", "export const V29_ORDER = [...V29_EDGE_ARMS.map((a) => 'v-k-edge-' + a[0]), 'v-k-caf',");
rep("'v-q-reg', 'v-q-orphan'];", "'v-q-reg', 'v-q-orphan', ...V29_EDGE_ARMS.map((a) => 'v-q-edge-' + a[0])];");
rep("  'v29-edges': ['v-q-edges', 'v-k-edges', 'v-q-edgem'],\n", "  'v29-edges': ['v-q-edges', 'v-k-edges', 'v-q-edgem', ...V29_EDGE_ARMS.flatMap((a) => ['v-k-edge-' + a[0], 'v-q-edge-' + a[0]])],\n");
rep("  return { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqr-afbutton' ? o : { ...o, v29Check: [...o.v29Check, { kind: 'pair', ref: { session: 'v-k2-reg', op: 'vkk-afbutton' }, fields: ['screen'], texts: 'stockSubset', extra: ['AF-ON Position Link', 'Off'], added: [0x3d70] }] })) };",
    "  // the sealed T15 run-11 title band of the AF Button page (p-k2-save pk2-sv-ok2-up ident.title)\n  return { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqr-afbutton' ? o : { ...o, v29Check: [...o.v29Check, { kind: 'pair', ref: { session: 'v-k2-reg', op: 'vkk-afbutton' }, fields: ['screen'], texts: 'stockSubset', extra: ['AF-ON Position Link', 'Off'], added: [0x3d70] }, { kind: 'titleBand', want: V29_SEALED_PAGE_TITLE }] })) };");
rep("export const V29_BOUNDARIES = Object.freeze([", "export const V29_SEALED_PAGE_TITLE = 'cee2a35356892d69c0289d920e509c80eaae9e98d1a3203300cdcecd1e012f9a';\nexport const V29_BOUNDARIES = Object.freeze([");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
