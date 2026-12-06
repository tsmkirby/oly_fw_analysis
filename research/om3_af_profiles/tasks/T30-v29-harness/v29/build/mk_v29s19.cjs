// Thirty-first step: R12 split (Opus decision, recorded in PLAN). With Subject Detect Human, the candidate (dev run d11)
// and the K2 control (dev run d12) both stop at the first AF-ON release in OM-Emu with the S-CPU3 ring error (the T5
// CPU3 boundary): an emulator BOUNDARY, matched in both arms. R12 runs in acceptance with C-AF and Subject Detect Off:
// v-p-caf (candidate) and v-k-caf (K2), the full T30 edge route with the active T33 skip and S1, each op checking the
// C-AF cells. The sessions key afSetup enables the AF-mode reads and the confirm budget; subjectFrom implies it.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["          ...(spec.subjectFrom ? { c021:", "          ...(spec.subjectFrom || spec.afSetup ? { c021:"],
  ["      if (budget !== 'caf-confirm' || !spec.subjectFrom) throw new Error('budget ' + budget + ' refused');",
   "      if (budget !== 'caf-confirm' || !(spec.subjectFrom || spec.afSetup)) throw new Error('budget ' + budget + ' refused');"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("  v29: 'boolean', linkRow: 'boolean', linkText: 'object', linkMap: 'number', subjectFrom: 'string',\n};",
    "  v29: 'boolean', linkRow: 'boolean', linkText: 'object', linkMap: 'number', subjectFrom: 'string', afSetup: 'boolean',\n};");
rep("op.key !== 'ok' || !s.subjectFrom || op.idleMs !== 0)) problems.push('op ' + op.id + ' budget only caf-confirm on an ok key in a subjectFrom session, with idleMs 0 (the delivery idles inside the override)');",
    "op.key !== 'ok' || !(s.subjectFrom || s.afSetup) || op.idleMs !== 0)) problems.push('op ' + op.id + ' budget only caf-confirm on an ok key in a subjectFrom or afSetup session, with idleMs 0 (the delivery idles inside the override)');");
rep("function sdcafSetup(p) {\n  return [", "function sdcafSetup(p, subject = true) {\n  const caf = [");
rep("    { id: p + '-caf-home', action: 'home', max: 6, idleMs: 300 },\n",
    "    { id: p + '-caf-home', action: 'home', max: 6, idleMs: 300 },\n  ];\n  if (!subject) return [...caf, { id: p + '-caf-check', action: 'check', idleMs: 0, v29Check: { kind: 'cells', want: { c021: [2], pub: { 25: 1 } } } }];\n  return [...caf,\n");
rep("const SESSIONS = {\n",
`// R12 in acceptance: C-AF with Subject Detect Off (the Human arm is the OM-Emu CPU3 BOUNDARY, dev runs d11/d12)
const CAF = Object.freeze({ kind: 'cells', want: { c021: [2], pub: { 25: 1 } } });
function cafRoute(p, candidate) {
  const mv = (from) => ({ kind: 'move', dir: 'right', bank: 0, from, step: HOLD_STEP, zone: SINGLE, preset: true });
  const steps = [
    ['a-afon-down', 'afon', 'down', 200, []], ['a-right-down', 'right', 'down', 120, candidate ? [mv(400)] : []],
    ['a-afon-up', 'afon', 'up', 300, []], ['a-right-up', 'right', 'up', 300, []],
    ['b-right-down', 'right', 'down', 80, []], ['b-right-up', 'right', 'up', 450, []],
    ['b-afon-down', 'afon', 'down', 200, []], ['b-orphan-up', 'right', 'up', 300, []], ['b-afon-up', 'afon', 'up', 300, []],
    ['c-afon-down', 'afon', 'down', 200, []], ['c-right-down', 'right', 'down', 120, candidate ? [{ kind: 'skip', dir: 'right' }, mv(403)] : []],
    ['c-right-up', 'right', 'up', 450, []], ['c-afon-up', 'afon', 'up', 300, []],
    ['s1-down', 's1', 'down', 80, []], ['s1-up', 's1', 'up', 400, []],
  ];
  return steps.map(([tag, key, dir, idle, extra]) => k2(p + '-' + tag, key, dir, idle, { v29Check: [CAF, ...extra] }));
}
function cafSession() {
  const p = 'vpc';
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }, ...sdcafSetup(p, false)];
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(SINGLE, 400), idleMs: 0 }, ...cafRoute(p, true));
  return v29Persist('v-p-caf', 'v29 R12: C-AF through the stock menu, then the T30 edge route with the active T33 skip and S1; C-AF stays set.', ops, { afSetup: true });
}
function cafControlSession() {
  const p = 'vkc';
  const ops = [...bootFor(p, false), ...sdcafSetup(p, false), ...cafRoute(p, false)];
  return v29K2Persist('v-k-caf', 'v29 R12 control arm (K2: overlay, no hooks): C-AF through the stock menu, then the same keys.', ops, { afSetup: true });
}

const SESSIONS = {
`);
rep("  'v-p-sd': sdSession(),\n  'v-k-sd': sdStockSession(),\n", "  'v-k-caf': cafControlSession(),\n  'v-p-caf': cafSession(),\n");
rep("  'v29-sd': ['v-p-sd'],\n", "  'v29-caf': ['v-k-caf', 'v-p-caf'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
