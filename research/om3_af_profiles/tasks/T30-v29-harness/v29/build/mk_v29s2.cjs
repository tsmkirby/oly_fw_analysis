// Ninth step: v-q-steps (R1 four directions, R3 per-zone step pairs). AF-ON zone C1-C4 (zone bytes 6-9) with distinct
// unequal profile pairs (V at mirror 0x37+2n, H at 0x38+2n), then the preset Mid (zone 5) on the live pair 3,3 (T42:
// the preset step). Each direction starts from a fresh seed at 400 (column 10, row 10). Expected: grid_v29 on the
// literal pair; the event's step is [H, V].
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
rep("function v29Mirror(zone, pos) {\n  const m = new Array(71).fill(0xff);",
    "function v29Mirror(zone, pos, steps = null) {\n  const m = new Array(71).fill(0xff);\n  // steps: [[V, H] x 4] for C1-C4 at 0x37 + 2n (V) and 0x38 + 2n (H)\n  if (steps) steps.forEach(([v, h], n) => { m[0x37 + 2 * n] = v; m[0x38 + 2 * n] = h; });");
rep("const SESSIONS = {\n",
`// C1-C4 profile pairs [V, H], distinct and unequal; the preset pair is the live 3,3
export const V29_STEPS = Object.freeze([[1, 2], [2, 4], [4, 1], [5, 3]]);
function stepsSession() {
  const p = 'vqs';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push({ id: p + '-live-step', action: 'check', idleMs: 0, v29Check: { kind: 'cells', want: { live5871: [3, 3] } } });
  const zones = [[6, 'c1', V29_STEPS[0]], [7, 'c2', V29_STEPS[1]], [8, 'c3', V29_STEPS[2]], [9, 'c4', V29_STEPS[3]], [5, 'mid', null]];
  for (const [zone, tag, pair] of zones) {
    for (const dir of ['up', 'down', 'left', 'right']) {
      const q = p + '-' + tag + '-' + dir;
      const step = pair ? [pair[1], pair[0]] : [3, 3];
      ops.push({ id: q + '-seed', action: 'mirror', bytes: v29Mirror(zone, 400, V29_STEPS), idleMs: 0 });
      ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
      ops.push(k2(q + '-arrow-down', dir, 'down', 120, { v29Check: { kind: 'move', dir, bank: 0, from: 400, step, zone, preset: !pair } }));
      ops.push(k2(q + '-arrow-up', dir, 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));
      ops.push(k2(q + '-afon-up', 'afon', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'afonUp' } }));
    }
  }
  return v29Candidate('v-q-steps', 'v29 R1/R3: a held arrow in each direction for AF-ON zones C1-C4 (distinct unequal profile pairs) and the preset Mid (live pair).', ops);
}

const SESSIONS = {
`);
rep("  'v-q-holds': holdsSession(),\n", "  'v-q-holds': holdsSession(),\n  'v-q-steps': stepsSession(),\n");
rep("  'v29-holds': ['v-q-holds'],\n", "  'v29-holds': ['v-q-holds'],\n  'v29-steps': ['v-q-steps'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
