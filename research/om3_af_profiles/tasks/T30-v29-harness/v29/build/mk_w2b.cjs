// W2b (T43 decision): a matched edge control. v-k-edges (K2) walks the bring-up standard point (Small, 526) with free
// arrows on the direct screen: Right x7 (to column 37 and a stop), Left x13 (to column 1 and a stop), Up x5 (to row 1
// and a stop), Down x9 (to row 25 and a stop). v-q-edgem (candidate) seeds AF-ON Small at 526 and makes the same key
// sequence as held arrows in one AF-ON hold. Kind edgeMatch { ref }: the candidate's consumer position after each
// arrow-down equals the control's live 0x88b2[0] after the matched arrow-down (the same start and the same keys).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["'producer', 'edge', 'pair', 'bankMatch']);", "'producer', 'edge', 'pair', 'bankMatch', 'edgeMatch']);"],
  ["  bankMatch: { req: { refBefore: 'ref', refAfter: 'ref' }, opt: {} },\n", "  bankMatch: { req: { refBefore: 'ref', refAfter: 'ref' }, opt: {} },\n  edgeMatch: { req: { ref: 'ref' }, opt: {} },\n"],
  ["    case 'bankMatch': {",
   "    case 'edgeMatch': {\n"
   + "      const r = refState(check.ref.session, check.ref.op);\n"
   + "      const sp = r && r.half && Array.isArray(r.half.k88b2) ? r.half.k88b2[0] : null;\n"
   + "      const tg = after && after.target;\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': consumer position = control live 0x88b2[0]', Number.isInteger(sp) && !!tg && (tg[0] | (tg[1] << 8)) === sp, { got: tg && (tg[0] | (tg[1] << 8)), control: sp });\n"
   + "      ok('v29', 'evidence: no claim was refused and the move was a held one (owner 2)', after && after.owner === 2, { owner: after && after.owner });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'bankMatch': {"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`// R2 matched control (T43 W2b): the same start (526, Small) and the same key sequence on both arms
export const V29_EDGE_WALK = Object.freeze([['right', 7], ['left', 13], ['up', 5], ['down', 9]]);
function edgeWalk(p) { const out = []; let n = 0; for (const [dir, count] of V29_EDGE_WALK) for (let i = 0; i < count; i++) out.push([dir, p + '-' + dir + (n++)]); return out; }
function edgeControl() {
  const p = 'vke';
  const ops = [...bootFor(p, false)];
  for (const [dir, id] of edgeWalk(p)) ops.push(k2(id + '-down', dir, 'down', 120), k2(id + '-up', dir, 'up', 450));
  ops.push(k2(p + '-close-down', 'ok', 'down', 80), k2(p + '-close-up', 'ok', 'up', 450));
  return v29K2Persist('v-k-edges', 'v29 R2 control (K2): free arrows from the bring-up standard point (Small, 526) to each edge and one press past it.', ops);
}
function edgeMatched() {
  const p = 'vqm';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(2, 526), idleMs: 0 });
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200));
  const ctl = edgeWalk('vke');
  edgeWalk(p).forEach(([dir, id], i) => ops.push(k2(id + '-down', dir, 'down', 120, { v29Check: { kind: 'edgeMatch', ref: { session: 'v-k-edges', op: ctl[i][1] + '-down' } } }), k2(id + '-up', dir, 'up', 300)));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
  return v29Candidate('v-q-edgem', 'v29 R2: held arrows on AF-ON Small from 526, the same key sequence as the K2 control; every stop equals the control.', ops);
}

const SESSIONS = {
`);
rep("  'v-q-edges': edgesSession(),\n", "  'v-q-edges': edgesSession(),\n  'v-k-edges': edgeControl(),\n  'v-q-edgem': edgeMatched(),\n");
rep("export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass', 'v-k-r7',", "export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass', 'v-k-r7', 'v-k-edges',");
rep("'v-q-holds', 'v-q-edges',", "'v-q-holds', 'v-q-edges', 'v-q-edgem',");
rep("  'v29-edges': ['v-q-edges'],\n", "  'v29-edges': ['v-q-edges', 'v-k-edges', 'v-q-edgem'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
