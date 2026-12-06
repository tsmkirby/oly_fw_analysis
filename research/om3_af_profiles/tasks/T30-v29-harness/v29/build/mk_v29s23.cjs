// Thirty-fifth step: R2 edges (v-q-edges). Expected stops are grid_v29 arithmetic on literal starts and steps; they equal
// the stock stops recorded in T34 (presets at step 3,3 stop at columns 1/37 and rows 1/25; C1 at step 1,1 reaches the
// full grid) and T42 finding 7 (the editor walk reaches the same stops). Cases: for each preset (Single 1, Small 2,
// Cross 3, Mid 5, Large 10) the step onto each edge and the press at the edge; Small's four ring rewrites and Large's
// two row rewrites (T34 correction 1); C1's four full-grid moves and presses at the grid edge.
// Kind edge { dir, bank, from }: an edge event at from in that direction, no move, the mirror and the consumer position
// unchanged.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["'stored', 'rowIds', 'chooser', 'pick', 'producer']);", "'stored', 'rowIds', 'chooser', 'pick', 'producer', 'edge']);"],
  ["    case 'pick': {",
   "    case 'edge': {\n"
   + "      const { stopped } = grid(check.from, check.dir, check.step, check.preset);\n"
   + "      ok('v29', 'grid_v29: the literal start is a stop in this direction', stopped, null);\n"
   + "      const ed = events(q, 'edge') || [];\n"
   + "      const want = ({ up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] })[check.dir];\n"
   + "      ok('v29', 'evidence: one edge event at from, this direction', ed.length === 1 && ed[0].pos === check.from && same(ed[0].dir, want), { edges: ed });\n"
   + "      ok('v29', 'evidence: no move event', ((events(q, 'move') || []).length + (events(q, 'move-linked') || []).length) === 0, null);\n"
   + "      ok('v29', 'mirror unchanged', before && after && same(after.mirror71, before.mirror71), null);\n"
   + "      const tg = after && after.target, tb = before && before.target;\n"
   + "      ok('v29', 'layout(T42): consumer unchanged', tg && tb && same(tg, tb), null);\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'pick': {"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`const at = (col, row) => row * 39 + col;
// [zone, preset, step, cases: [startCol, startRow, dir, stop?]]
export const V29_EDGES = Object.freeze([
  ...[[1, 'single'], [2, 'small'], [3, 'cross'], [5, 'mid'], [10, 'large']].map(([zone, name]) => [zone, name, true, [3, 3], [
    [4, 13, 'left', false], [1, 13, 'left', true], [34, 13, 'right', false], [37, 13, 'right', true],
    [19, 4, 'up', false], [19, 1, 'up', true], [19, 22, 'down', false], [19, 25, 'down', true]]]),
  // ring rewrites (T34 correction 1): Small four, Large two rows
  [2, 'small-ring', true, [3, 3], [[3, 13, 'left', false], [35, 13, 'right', false], [19, 3, 'up', false], [19, 23, 'down', false]]],
  [10, 'large-ring', true, [3, 3], [[19, 3, 'up', false], [19, 23, 'down', false]]],
  // C1 (zone 6) at step 1,1: the full grid
  [6, 'c1', false, [1, 1], [[1, 13, 'left', false], [0, 13, 'left', true], [37, 13, 'right', false], [38, 13, 'right', true],
    [19, 1, 'up', false], [19, 0, 'up', true], [19, 25, 'down', false], [19, 26, 'down', true]]],
]);
function edgesSession() {
  const p = 'vqe';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  const c1Steps = [[1, 1], [2, 4], [4, 1], [5, 3]];
  for (const [zone, name, preset, step, cases] of V29_EDGES) {
    cases.forEach(([col, row, dir, stop], i) => {
      const q = p + '-' + name + '-' + i;
      const from = at(col, row);
      ops.push({ id: q + '-seed', action: 'mirror', bytes: v29Mirror(zone, from, c1Steps), idleMs: 0 });
      ops.push(k2(q + '-afon-down', 'afon', 'down', 200));
      ops.push(k2(q + '-arrow-down', dir, 'down', 120, { v29Check: stop
        ? { kind: 'edge', dir, bank: 0, from, step, preset }
        : { kind: 'move', dir, bank: 0, from, step, zone, preset } }));
      ops.push(k2(q + '-arrow-up', dir, 'up', 300));
      ops.push(k2(q + '-afon-up', 'afon', 'up', 300));
    });
  }
  return v29Candidate('v-q-edges', 'v29 R2: quick-move edges for each preset (step 3,3), the observed ring rewrites, and C1 on the full grid (step 1,1).', ops);
}

const SESSIONS = {
`);
rep("  'v-q-holds': holdsSession(),\n", "  'v-q-holds': holdsSession(),\n  'v-q-edges': edgesSession(),\n");
rep("export const V29_ORDER = ['v-k-caf', 'v-q-holds',", "export const V29_ORDER = ['v-k-caf', 'v-q-holds', 'v-q-edges',");
rep("  'v29-holds': ['v-q-holds'],\n", "  'v29-holds': ['v-q-holds'],\n  'v29-edges': ['v-q-edges'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
