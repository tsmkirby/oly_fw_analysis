// Fifteenth step: the persistence sessions (R9 v-p-save/v-p-open, R10 v-p-v3/v-p-v3-open, R11 v-p-new/v-p-new-open).
// The owed store of a held move completes in the settle of the next key edge (the arrow release), where `stored` is
// judged. V29_V3SEED is the frozen codec v3 encoding of profileOf(v29Mirror(C2, 400, V29_STEPS)) (v29_fixtures.mjs;
// test_v30 recomputes it). V29_FACTORY_MIRROR is the T8b FACTORY_HALF layout alone (no AF-ON overrides).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`export const V29_V3SEED = Object.freeze([42767, 30467, 7, 51225, 17984, 17476, 17476, 25124, 25221, 526, 8196, 42755, 228]);
export function v29FactoryMirror() {
  const m = new Array(71).fill(0xff);
  const put = (o, v) => { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; };
  for (const [off, vals, w] of V29_FACTORY_LAYOUT) vals.forEach((v, i) => (w === 2 ? put(off + 2 * i, v) : (m[off + i] = v)));
  return m;
}
function persistSaveSession() {
  const p = 'vps';
  const C2 = 7, step = [V29_STEPS[1][1], V29_STEPS[1][0]];
  const seed = v29Mirror(C2, 400, V29_STEPS);
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  ops.push(...rowSet(p + '-on', true));
  ops.push({ id: p + '-seed', action: 'mirror', bytes: seed, idleMs: 0 });
  ops.push(...setStd(p + '-all', 0, 2, 330));
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkAll', standard: { kind: 2, pos: 330 }, own: { pos: 400 } } }));
  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: { kind: 'move', dir: 'right', bank: 0, from: 400, step, zone: C2, preset: false } }));
  ops.push(k2(p + '-right-up', 'right', 'up', 300, { v29Check: { kind: 'stored', link: true, legacy: { mirror: seed }, position: { bank: 0, value: 404 } } }));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  ops.push(...saveOps(p, null));
  return v29Persist('v-p-save', 'v29 R9: link On through the row, a held move of the own point with standard All, the owed v4 store, then the stock menu save.', ops);
}
function persistOpenSession() {
  const p = 'vpo';
  const ops = [...bootFor(p, true),
    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'v-p-save', op: 'vps-right-up', link: true, version: 4 } }];
  ops.push(...setStd(p + '-all', 0, 2, 330));
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkAll', standard: { kind: 2, pos: 330 }, own: { pos: 404 } } }));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  return v29Persist('v-p-open', 'v29 R9: a fresh session on the saved document decodes link On and the moved point, and publishes it.', ops, { nvramFrom: 'v-p-save' });
}
function v3Session() {
  const p = 'vp3';
  const seed = v29Mirror(7, 400, V29_STEPS);
  const ops = [...bootFor(p, true),
    { id: p + '-plant', action: 'plantRecord', fixture: 'v29-v3seed', cells: [...V29_V3SEED], idleMs: 0 },
    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: true } }];
  ops.push(...setStd(p + '-small', 2, 3, 330));
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', negate: true, standard: { kind: 3, pos: 330 }, own: { pos: 400 } } }));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  const on = rowSet(p + '-on', true), off = rowSet(p + '-off', false);
  on.find((o) => o.id === p + '-on-commit-down').v29Check = { kind: 'stored', link: true, legacy: { mirror: seed } };
  off.find((o) => o.id === p + '-off-commit-down').v29Check = { kind: 'stored', link: false, legacy: { mirror: seed } };
  ops.push(...on, ...off, ...saveOps(p, null));
  return v29Persist('v-p-v3', 'v29 R10: a planted codec v3 record loads with link Off; the first v4 stores (link On, then Off) keep every legacy field.', ops);
}
function v3OpenSession() {
  const p = 'vp3o';
  const ops = [...bootFor(p, true),
    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'v-p-v3', op: 'vp3-off-commit-down', link: false, version: 4 } }];
  return v29Persist('v-p-v3-open', 'v29 R10: the saved record reopens as version 4, link Off.', ops, { nvramFrom: 'v-p-v3' });
}
function newSession() {
  const p = 'vpn';
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  const on = rowSet(p + '-on', true);
  on.find((o) => o.id === p + '-on-commit-down').v29Check = { kind: 'stored', link: true, legacy: { mirror: v29FactoryMirror() } };
  ops.push(...on, ...saveOps(p, null));
  return v29Persist('v-p-new', 'v29 R11: link On with no profile creates the profile from the factory slots and stores it.', ops);
}
function newOpenSession() {
  const p = 'vpno';
  const ops = [...bootFor(p, true),
    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'v-p-new', op: 'vpn-on-commit-down', link: true, version: 4 } }];
  return v29Persist('v-p-new-open', 'v29 R11: the created profile reopens with link On.', ops, { nvramFrom: 'v-p-new' });
}

const SESSIONS = {
`);
rep("  'v-p-link': linkSession(),\n", "  'v-p-link': linkSession(),\n  'v-p-save': persistSaveSession(),\n  'v-p-open': persistOpenSession(),\n  'v-p-v3': v3Session(),\n  'v-p-v3-open': v3OpenSession(),\n  'v-p-new': newSession(),\n  'v-p-new-open': newOpenSession(),\n");
rep("  'v29-link': ['v-p-link'],\n", "  'v29-link': ['v-p-link'],\n  'v29-persist': ['v-p-save', 'v-p-open', 'v-p-v3', 'v-p-v3-open', 'v-p-new', 'v-p-new-open'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
