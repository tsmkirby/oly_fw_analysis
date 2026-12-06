// Twenty-second step: v-p-sd (R12, candidate). The T39 menu route sets C-AF and Subject Detect Human; sdcafCheck then
// asserts the six T39 literals; the T30 edge route (the v-q-holds keys, with the active T33 skip) and S1 follow, each op
// checking that the AF-mode and subject cells are unchanged. The stock arm and the producer comparison are added with
// the stock sessions.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`// T39: the menu route to C-AF and Subject Detect Human, and its six literals
export const V29_SDCAF = Object.freeze({ c021: [2, 2], c1e71: 6, pub: { 25: 1, 536: 1, 1712: 6 } });
function sdcafSetup(p) {
  return [
    ...pair(p + '-caf-menu', 'menu'),
    { id: p + '-caf-seek', action: 'seek', key: 'left', pattern: '^@A02C@AF Mode$', max: 40, idleMs: 0 },
    { id: p + '-caf-row', action: 'walk', pattern: '^@A02C@AF Mode$', idleMs: 300 },
    ...pair(p + '-caf-up', 'up'),
    k2(p + '-caf-ok-down', 'ok', 'down', 80, { budget: 'caf-confirm' }),
    k2(p + '-caf-ok-up', 'ok', 'up', 450, { budget: 'caf-confirm' }),
    { id: p + '-caf-home', action: 'home', max: 6, idleMs: 300 },
    ...pair(p + '-sd-menu', 'menu'),
    { id: p + '-sd-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 },
    { id: p + '-sd-row', action: 'walk', pattern: '^Subject Detection$', idleMs: 300 },
    ...pair(p + '-sd-right', 'right'),
    k2(p + '-sd-ok-down', 'ok', 'down', 80),
    k2(p + '-sd-ok-up', 'ok', 'up', 450),
    { id: p + '-sd-home', action: 'home', max: 6, idleMs: 300 },
    { id: p + '-sdcaf', action: 'check', idleMs: 0, sdcafCheck: true },
  ];
}
function sdSession() {
  const p = 'vpd';
  const same = { kind: 'cells', want: { c021: [...V29_SDCAF.c021], c1e71: V29_SDCAF.c1e71, pub: { ...V29_SDCAF.pub } } };
  const mv = (from) => ({ kind: 'move', dir: 'right', bank: 0, from, step: HOLD_STEP, zone: SINGLE, preset: true });
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  ops.push(...sdcafSetup(p));
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(SINGLE, 400), idleMs: 0 });
  const route = [
    ['a-afon-down', 'afon', 'down', 200, [same]],
    ['a-right-down', 'right', 'down', 120, [same, mv(400)]],
    ['a-afon-up', 'afon', 'up', 300, [same]],
    ['a-right-up', 'right', 'up', 300, [same]],
    ['b-right-down', 'right', 'down', 80, [same]],
    ['b-right-up', 'right', 'up', 450, [same]],
    ['b-afon-down', 'afon', 'down', 200, [same]],
    ['b-orphan-up', 'right', 'up', 300, [same]],
    ['b-afon-up', 'afon', 'up', 300, [same]],
    ['c-afon-down', 'afon', 'down', 200, [same]],
    ['c-right-down', 'right', 'down', 120, [same, { kind: 'skip', dir: 'right' }, mv(403)]],
    ['c-right-up', 'right', 'up', 450, [same]],
    ['c-afon-up', 'afon', 'up', 300, [same]],
    ['s1-down', 's1', 'down', 80, [same]],
    ['s1-up', 's1', 'up', 400, [same]],
  ];
  for (const [tag, key, dir, idle, checks] of route) ops.push(k2(p + '-' + tag, key, dir, idle, { v29Check: checks }));
  return v29Persist('v-p-sd', 'v29 R12: C-AF and Subject Detect Human through the stock menus (T39), then the T30 edge route with the active T33 skip and S1; the AF-mode and subject cells stay at their set values.', ops, { subjectFrom: p + '-sd-ok-up' });
}

const SESSIONS = {
`);
rep("  'v-p-row-map': rowSession('v-p-row-map', 'vpm', { linkMap: 1 }),\n", "  'v-p-row-map': rowSession('v-p-row-map', 'vpm', { linkMap: 1 }),\n  'v-p-sd': sdSession(),\n");
rep("  'v29-row': ['v-p-row', 'v-p-row-map'],\n", "  'v29-row': ['v-p-row', 'v-p-row-map'],\n  'v29-sd': ['v-p-sd'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
