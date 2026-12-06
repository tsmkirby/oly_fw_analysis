// Seventh step: the first v29 session, v-q-holds (R1 Right, R5 (a), (b), the orphan release, and the active T33 skip),
// on the key route of the T30 edge sequence (tasks/T30-v29-harness/dev/edge/, q93 in dev/t42-followup/).
// Expected values are literals and grid_v29 arithmetic: AF-ON Single (zone 1, preset) at 400, the live step 3,3
// (T42: the preset step), the standard point 526 at boot (T41/T42), the stock free step 3.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
rep('const SESSIONS = {\n',
`// ---- v29 sessions (tasks/T30-v29-harness/v29/SESSIONS.md, T40-T42 decisions) ----
export const V29_LINK_TEXT = Object.freeze({ label: 'AF-ON Position Link', help: 'Use the AF target position for AF-ON.\\r\\nAF-ON keeps its own target mode.' });
// A 71-byte AF-ON mirror: all 0xff, then the given zone in banks 0, 2 and 4, the given point in those banks and at
// 0x22, size 0, kind 0 (the T30 edge seed).
function v29Mirror(zone, pos) {
  const m = new Array(71).fill(0xff);
  const put = (o, v) => { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; };
  for (const bank of [0, 2, 4]) { m[bank] = zone; put(0x0a + 2 * bank, pos); }
  m[0x08] = 0; m[0x20] = 0; put(0x22, pos);
  return m;
}
const k2 = (id, key, dir, idleMs, extra = {}) => ({ id, action: 'key', key, dir, idleMs, ...extra });
function v29Candidate(id, explanation, ops, extra = {}) {
  return {
    id, kind: 'v29', role: 'candidate', hooks: true, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true,
    writerCalls: null, v29: true, linkRow: true, linkText: { ...V29_LINK_TEXT }, ...extra,
    explanation: explanation + ' EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v15 (quick move, position link) and the Position Link row (session_v6). Role: behaviour.',
    ops,
  };
}
const SINGLE = 1;
const HOLD_STEP = [3, 3];
function holdsSession() {
  const p = 'vqh';
  const mv = (from, dir) => ({ kind: 'move', dir, bank: 0, from, step: HOLD_STEP, zone: SINGLE, preset: true });
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(SINGLE, 400), idleMs: 0 });
  // (a) AF-ON down, Right down (the move applies here), AF-ON up before the Right release, then the release
  ops.push(k2(p + '-a-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-a-right-down', 'right', 'down', 120, { v29Check: mv(400, 'right') }));
  ops.push(k2(p + '-a-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
  ops.push(k2(p + '-a-right-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
  // (b) a free Right opens the direct screen; AF-ON down over it; a Right release with no press (orphan); AF-ON up
  ops.push(k2(p + '-b-right-down', 'right', 'down', 80, { v29Check: { kind: 'free', from: 526, to: 529, screen: 'direct' } }));
  ops.push(k2(p + '-b-right-up', 'right', 'up', 450));
  ops.push(k2(p + '-b-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-b-orphan-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
  ops.push(k2(p + '-b-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
  // (c) after (b): AF-ON down and a held Right: the T33 skip is active (mode-skip and both claims) and the AF-ON point moves
  ops.push(k2(p + '-c-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-c-right-down', 'right', 'down', 120, { v29Check: [{ kind: 'skip', dir: 'right' }, mv(403, 'right')] }));
  ops.push(k2(p + '-c-right-up', 'right', 'up', 450, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
  ops.push(k2(p + '-c-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
  // the next free Right opens the direct screen and moves the standard point (T33: it was ignored before option 1)
  ops.push(k2(p + '-c-free-down', 'right', 'down', 80, { v29Check: { kind: 'free', from: 529, to: 532, screen: 'direct' } }));
  ops.push(k2(p + '-c-free-up', 'right', 'up', 450));
  return v29Candidate('v-q-holds', 'v29 R1/R5: held Right moves, AF-ON up before the release, AF-ON over the open direct screen, an orphan release, the active T33 skip, and the following free Right.', ops);
}

const SESSIONS = {
`);
rep("  ...PERSIST,\n};", "  ...PERSIST,\n  'v-q-holds': holdsSession(),\n};");
rep("  persist: ['k1e', 'k2', 'zk1e', ...PERSIST_ORDER],\n", "  persist: ['k1e', 'k2', 'zk1e', ...PERSIST_ORDER],\n  'v29-holds': ['v-q-holds'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
