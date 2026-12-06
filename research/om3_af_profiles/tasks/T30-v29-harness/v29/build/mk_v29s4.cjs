// Eleventh step: the link checks (linkPub, linkAll) and v-p-link (R6, R7), a persistence session so the row can be walked.
// The link is set On only through the Position Link row (T40 decision 1). The standard zone and point are set with
// the live cells the hook reads (0x99a1[0] zone, 0x84d1[0] kind, 0x88b2[0] and 0x5962[0] point); T41: those read back.
// Zone ids and kinds (T42 dial): Single 1 kind 0, Small 2 kind 3, All 0 kind 2.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
if (!fs.readFileSync(B + 'relations_v29_v1.mjs', 'utf8').includes("case 'linkPub':")) edit('relations_v29_v1.mjs', [
  ["export const V29_KINDS = Object.freeze(['move', 'moveLinked', 'noMove', 'skip', 'cells', 'free']);",
   "export const V29_KINDS = Object.freeze(['move', 'moveLinked', 'noMove', 'skip', 'cells', 'free', 'linkPub', 'linkAll']);"],
  ["    case 'cells': {",
   "    case 'linkPub':\n"
   + "    case 'linkAll': {\n"
   + "      // standard { kind, pos } and own { pos } are literals with different points; the setup is read back from the\n"
   + "      // live cells before the op; the consumer position is the standard point (linkPub) or the own point (linkAll,\n"
   + "      // and linkPub with negate: link Off); the zone fields equal those of zoneRef, an AF-ON publication of the\n"
   + "      // same AF-ON zone (T42 layout)\n"
   + "      const all = check.kind === 'linkAll';\n"
   + "      ok('v29', 'literal: standard point differs from the own point', check.standard.pos !== check.own.pos, null);\n"
   + "      ok('v29', 'literal: standard kind ' + check.standard.kind + (all ? ' (All)' : ''), live(before, '84d1') && live(before, '84d1')[0] === check.standard.kind && (all ? check.standard.kind === 2 : check.standard.kind !== 2), { got: live(before, '84d1') });\n"
   + "      ok('v29', 'literal: standard point ' + check.standard.pos, live(before, '88b2') && live(before, '88b2')[0] === check.standard.pos, { got: live(before, '88b2') });\n"
   + "      ok('v29', 'literal: own point (mirror bank 0) ' + check.own.pos, posOf(before, 0) === check.own.pos, { got: posOf(before, 0) });\n"
   + "      const want = all || check.negate ? check.own.pos : check.standard.pos;\n"
   + "      const tg = after && after.target;\n"
   + "      ok('v29', 'layout(T42): consumer position = ' + (all || check.negate ? 'own' : 'standard') + ' point ' + want, tg && (tg[0] | (tg[1] << 8)) === want, { got: tg && (tg[0] | (tg[1] << 8)) });\n"
   + "      if (check.zoneRef) { const z = refState(check.zoneRef.session, check.zoneRef.op); ok('v29', 'ref:' + check.zoneRef.session + ':' + check.zoneRef.op + ':target zone fields (+2..+9)', z && tg && same(tg.slice(2), z.target.slice(2)), { got: tg && tg.slice(2), want: z && z.target.slice(2) }); }\n"
   + "      const lc = events(q, 'link-cache') || [];\n"
   + "      if (!check.negate) ok('v29', 'evidence: link-cache carries the standard point', lc.length >= 1 && lc[lc.length - 1].pos === check.standard.pos && lc[lc.length - 1].kind === check.standard.kind, { cache: lc[lc.length - 1] || null });\n"
   + "      else ok('v29', 'evidence: no link-cache (link Off)', lc.length === 0, { n: lc.length });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'cells': {"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`function v29Persist(id, explanation, ops, extra = {}) {
  return { ...v29Candidate(id, explanation, ops, extra), kind: 'persist', persist: true, clock: T15_CLOCK };
}
// The Position Link row walk from the shooting screen: menu, the 2.AF page, the AF Button page, the row (walk enters
// its chooser), then Right (On) or Left (Off) and OK, and back to shooting.
function rowSet(p, value) {
  return [
    ...pair(p + '-menu', 'menu'),
    { id: p + '-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 },
    { id: p + '-afbutton', action: 'walk', pattern: 'AF Button$', idleMs: 300 },
    { id: p + '-row', action: 'walk', pattern: '^AF-ON Position Link$', idleMs: 300 },
    ...pair(p + '-pick', value ? 'right' : 'left'),
    ...pair(p + '-commit', 'ok'),
    { id: p + '-home', action: 'home', max: 6, idleMs: 300 },
  ];
}
const setStd = (p, zone, kind, pos) => [
  { id: p + '-zone', action: 'set', setterKey: 0x99a1, index: 0, value: zone, idleMs: 0 },
  { id: p + '-kind', action: 'set', setterKey: 0x84d1, index: 0, value: kind, idleMs: 0 },
  ...(pos === undefined ? [] : [
    { id: p + '-pos', action: 'set', setterKey: 0x88b2, index: 0, value: pos, idleMs: 0 },
    { id: p + '-bank', action: 'set', setterKey: 0x5962, index: 0, value: pos, idleMs: 0 }]),
];
export const V29_LINK = Object.freeze({ own: 400, p1: 330, p2: 333 });
function linkSession() {
  const p = 'vpl';
  const C2 = 7, step = [V29_STEPS[1][1], V29_STEPS[1][0]];
  const { own, p1, p2 } = V29_LINK;
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0 }];
  ops.push(...rowSet(p + '-on', true));
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(C2, own, V29_STEPS), idleMs: 0 });
  // standard All first: AF-ON publishes its own point; this op is the zone-field reference for AF-ON's zone
  ops.push(...setStd(p + '-all', 0, 2, p1));
  ops.push(k2(p + '-all-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkAll', standard: { kind: 2, pos: p1 }, own: { pos: own } } }));
  ops.push(k2(p + '-all-afon-up', 'afon', 'up', 300));
  const zoneRef = { session: 'v-p-link', op: p + '-all-afon-down' };
  // standard Small at P1: AF-ON publishes P1 with its own zone
  ops.push(...setStd(p + '-small', 2, 3));
  ops.push(k2(p + '-small-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: own }, zoneRef } }));
  ops.push(k2(p + '-small-afon-up', 'afon', 'up', 300));
  // a linked-All hold in four directions moves only the own point (standard point unchanged)
  ops.push(...setStd(p + '-all2', 0, 2));
  let at = own;
  for (const dir of ['right', 'down', 'left', 'up']) {
    const q = p + '-allmove-' + dir;
    ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
    ops.push(k2(q + '-arrow-down', dir, 'down', 120, { v29Check: { kind: 'move', dir, bank: 0, from: at, step, zone: C2, preset: false } }));
    ops.push(k2(q + '-arrow-up', dir, 'up', 300));
    ops.push(k2(q + '-afon-up', 'afon', 'up', 300));
    at = { right: at + step[0], down: at + 39 * step[1], left: at - step[0], up: at - 39 * step[1] }[dir];
  }
  // back to a point zone: the retained standard point P1
  ops.push(...setStd(p + '-small2', 2, 3));
  ops.push(k2(p + '-back-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: at }, zoneRef } }));
  ops.push(k2(p + '-back-afon-up', 'afon', 'up', 300));
  // the standard point changes to P2: the first publication after it uses P2
  ops.push(...setStd(p + '-p2', 2, 3, p2));
  ops.push(k2(p + '-p2-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p2 }, own: { pos: at }, zoneRef } }));
  ops.push(k2(p + '-p2-afon-up', 'afon', 'up', 300));
  // R7: standard Single; a linked held Right moves the shared standard point by the live step 3,3 (preset bound)
  ops.push(...setStd(p + '-single', 1, 0));
  ops.push(k2(p + '-r7-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-r7-right-down', 'right', 'down', 120, { v29Check: { kind: 'moveLinked', dir: 'right', bank: 0, from: p2, step: [3, 3], zone: 1, preset: true } }));
  ops.push(k2(p + '-r7-right-up', 'right', 'up', 300));
  ops.push(k2(p + '-r7-afon-up', 'afon', 'up', 300));
  return v29Persist('v-p-link', 'v29 R6/R7: link On through the row; standard All and point zones; linked-All own-point moves; the retained and changed standard point; a linked held move of the shared point.', ops);
}

const SESSIONS = {
`);
rep("  'v-q-pose': poseSession(),\n", "  'v-q-pose': poseSession(),\n  'v-p-link': linkSession(),\n");
rep("  'v29-pose': ['v-q-pose'],\n", "  'v29-pose': ['v-q-pose'],\n  'v29-link': ['v-p-link'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
