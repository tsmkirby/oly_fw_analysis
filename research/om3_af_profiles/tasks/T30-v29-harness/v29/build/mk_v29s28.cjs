// Fortieth step: R4 bypass (v-k-bypass, K2 control; v-q-bypass, candidate). T41: 0x2c does not take a setter write
// (R4's 0x2c cases are OPEN); 0x3b69 does (0 -> 1, read back). For 0x3b69 = 0 and = 1, under EXIF 6, the control's free
// Right changes one 0x5962 index; the candidate's held Right must move that same bank. Kind bankMatch { refBefore,
// refAfter }: the index whose live 0x5962 changed between the control's two ops equals the bank of the candidate's
// single move event.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["'producer', 'edge', 'pair']);", "'producer', 'edge', 'pair', 'bankMatch']);"],
  ["    case 'pick': {",
   "    case 'bankMatch': {\n"
   + "      const a = refState(check.refBefore.session, check.refBefore.op), b = refState(check.refAfter.session, check.refAfter.op);\n"
   + "      const ka = a && a.half ? a.half.k5962 : null, kb = b && b.half ? b.half.k5962 : null;\n"
   + "      const changed = ka && kb ? ka.map((v, i) => (v !== kb[i] ? i : -1)).filter((i) => i >= 0) : null;\n"
   + "      ok('v29', 'ref: the control changed exactly one 0x5962 index', !!changed && changed.length === 1, { changed, before: ka, after: kb });\n"
   + "      const mv = events(q, 'move') || [];\n"
   + "      ok('v29', 'evidence: one move event', mv.length === 1, { n: mv.length });\n"
   + "      ok('v29', 'the candidate moved the control bank', !!changed && changed.length === 1 && mv.length === 1 && mv[0].bank === changed[0], { candidate: mv[0] ? mv[0].bank : null, control: changed });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'pick': {"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`// R4 bypass: 0x3b69 at 0 and at 1 under EXIF 6 (0x2c does not take a write, T41: OPEN)
function bypassOps(p, candidate) {
  const ops = [];
  for (const v of [0, 1]) {
    const q = p + '-b' + v;
    ops.push({ id: q + '-set', action: 'set', setterKey: 0x3b69, index: 0, value: v, idleMs: 0, v29Check: { kind: 'cells', want: { c3b69: v } } });
    if (candidate) ops.push({ id: q + '-seed', action: 'mirror', bytes: v29MirrorBanks(7, V29_POSE_BANKS, V29_STEPS), idleMs: 0 });
    ops.push({ id: q + '-pose', action: 'pose', poseName: 'exif6', idleMs: 600 });
    if (candidate) {
      ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
      ops.push(k2(q + '-right-down', 'right', 'down', 120, { v29Check: { kind: 'bankMatch', refBefore: { session: 'v-k-bypass', op: 'vkb-b' + v + '-pose' }, refAfter: { session: 'v-k-bypass', op: 'vkb-b' + v + '-right-down' } } }));
      ops.push(k2(q + '-right-up', 'right', 'up', 300), k2(q + '-afon-up', 'afon', 'up', 300));
    } else {
      ops.push(k2(q + '-right-down', 'right', 'down', 120), k2(q + '-right-up', 'right', 'up', 450));
      ops.push(k2(q + '-close-down', 'ok', 'down', 80), k2(q + '-close-up', 'ok', 'up', 450));
    }
    ops.push({ id: q + '-back', action: 'pose', poseName: 'landscape', idleMs: 600 });
  }
  return ops;
}
function bypassControlSession() {
  const p = 'vkb';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape'), ...bypassOps(p, false)];
  return { id: 'v-k-bypass', kind: 'v29', role: 'k2', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true, writerCalls: null, v29: true,
    explanation: 'v29 R4 control (K2: overlay, no hooks): 0x3b69 at 0 and 1, EXIF 6, a free Right; the changed 0x5962 index is the reference bank. EMULATOR-ONLY. Role: behaviour.', change: 'none', ops };
}
function bypassSession() {
  const p = 'vqb';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push(...bypassOps(p, true));
  return v29Candidate('v-q-bypass', 'v29 R4: with 0x3b69 at 0 and at 1 under EXIF 6, the held move uses the bank the control moves.', ops);
}

const SESSIONS = {
`);
rep("  'v-q-pose': poseSession(),\n", "  'v-q-pose': poseSession(),\n  'v-k-bypass': bypassControlSession(),\n  'v-q-bypass': bypassSession(),\n");
rep("export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg',", "export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass',");
rep("'v-q-pose', 'v-p-link',", "'v-q-pose', 'v-q-bypass', 'v-p-link',");
rep("  'v29-pose': ['v-q-pose'],\n", "  'v29-pose': ['v-q-pose', 'v-k-bypass', 'v-q-bypass'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
