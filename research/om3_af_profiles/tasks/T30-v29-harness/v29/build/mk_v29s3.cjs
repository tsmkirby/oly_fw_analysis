// Tenth step: v-q-pose (R4). Distinct AF-ON points per bank (0 landscape 400, 2 EXIF 8 205, 4 EXIF 6 595), AF-ON zone C2
// (pair V2 H4). The pose op has no refreshAfter and nothing sits between it and the hold, so the first move after the
// pose proves bank() was refreshed for it (T34). EXIF 6 moves bank 4; EXIF 8 moves bank 2 (T15 bank map).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
rep("const SESSIONS = {\n",
`// Per-bank points: { bank: pos } over v29Mirror (the zone is set in banks 0, 2 and 4)
function v29MirrorBanks(zone, banks, steps) {
  const m = v29Mirror(zone, banks[0], steps);
  for (const [bank, pos] of Object.entries(banks)) { const o = 0x0a + 2 * Number(bank); m[o] = pos & 0xff; m[o + 1] = (pos >> 8) & 0xff; }
  return m;
}
export const V29_POSE_BANKS = Object.freeze({ 0: 400, 2: 205, 4: 595 });
function poseSession() {
  const p = 'vqp';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  const C2 = 7, step = [V29_STEPS[1][1], V29_STEPS[1][0]];
  for (const [poseName, bank] of [['exif6', 4], ['exif8', 2]]) {
    const q = p + '-' + poseName;
    ops.push({ id: q + '-seed', action: 'mirror', bytes: v29MirrorBanks(C2, V29_POSE_BANKS, V29_STEPS), idleMs: 0 });
    ops.push({ id: q + '-pose', action: 'pose', poseName, idleMs: 600 });
    ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
    ops.push(k2(q + '-right-down', 'right', 'down', 120, { v29Check: { kind: 'move', dir: 'right', bank, from: V29_POSE_BANKS[bank], step, zone: C2, preset: false } }));
    ops.push(k2(q + '-right-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
    ops.push(k2(q + '-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
    ops.push({ id: q + '-back', action: 'pose', poseName: 'landscape', idleMs: 600 });
  }
  return v29Candidate('v-q-pose', 'v29 R4: the first held move after a portrait pose moves that pose bank (EXIF 6 bank 4, EXIF 8 bank 2).', ops);
}

const SESSIONS = {
`);
rep("  'v-q-steps': stepsSession(),\n", "  'v-q-steps': stepsSession(),\n  'v-q-pose': poseSession(),\n");
rep("  'v29-steps': ['v-q-steps'],\n", "  'v29-steps': ['v-q-steps'],\n  'v29-pose': ['v-q-pose'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
