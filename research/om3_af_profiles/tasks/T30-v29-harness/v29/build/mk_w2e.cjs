// W2e: v-p-save without a standard-zone setup. Dev run d26: v-p-save's final document differed from the K2 store
// control beyond the profile cells (M offsets 1264, 1265, 2213, 204736, 204737, 232812); v-p-save had set the standard
// zone and point directly (All, 330), which the control does not. The session now leaves the standard as brought up:
// load (no profile), seed, an unlinked held Right of the own point (400 -> 404) with its owed store (link false), then
// link On through the row (stored link true, every legacy field with position 404), then the stock menu save, compared
// with the K2 control. v-p-open sets standard All itself (it does not save) to publish the own point.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/plan_v16.mjs';
let s = fs.readFileSync(f, 'utf8');
const a0 = s.indexOf('function persistSaveSession() {');
const a1 = s.indexOf('function persistOpenSession() {');
if (a0 < 0 || a1 < 0) throw new Error('anchors');
const body = `function persistSaveSession() {
  const p = 'vps';
  const C2 = 7, step = [V29_STEPS[1][1], V29_STEPS[1][0]];
  const seed = v29Mirror(C2, 400, V29_STEPS);
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }];
  ops.push({ id: p + '-seed', action: 'mirror', bytes: seed, idleMs: 0 });
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200));
  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: { kind: 'move', dir: 'right', bank: 0, from: 400, step, zone: C2, preset: false } }));
  ops.push(k2(p + '-right-up', 'right', 'up', 300, { v29Check: { kind: 'stored', link: false, legacy: { mirror: seed }, position: { bank: 0, value: 404 } } }));
  ops.push(k2(p + '-afon-up', 'afon', 'up', 300));
  const on = rowSet(p + '-on', true);
  on.find((o) => o.id === p + '-on-commit-down').v29Check = [{ kind: 'linkSet', link: true, created: false }, { kind: 'stored', link: true, legacy: { mirror: seed }, position: { bank: 0, value: 404 } }];
  ops.push(...on, ...saveOps(p, null));
  return v29Persist('v-p-save', 'v29 R9: a held move of the own point and its owed v4 store, link On through the row, then the stock menu save; the final document is compared with the K2 store control.', ops, { after: [{ kind: 'storeCompare', with: 'p-k2-save', op: 'vps-on-commit-down', control: 'pk2-presave' }] });
}
`;
s = s.slice(0, a0) + body + s.slice(a1);
const b = "    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'v-p-save', op: 'vps-right-up', link: true, version: 4 } }];";
if (s.split(b).length !== 2) throw new Error('open anchor');
s = s.replace(b, () => "    { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'decodesTo', session: 'v-p-save', op: 'vps-on-commit-down', link: true, version: 4 } }];");
fs.writeFileSync(f, s);
console.log('ok');
