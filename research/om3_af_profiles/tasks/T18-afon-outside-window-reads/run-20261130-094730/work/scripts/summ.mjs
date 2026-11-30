import { readFileSync } from 'node:fs';
const press = JSON.parse(readFileSync('work/out/effect-b/press.json', 'utf8'));
const avail = JSON.parse(readFileSync('work/out/avail/avail.json', 'utf8'));
function dump(label, rows) {
  const g = new Map();
  for (const r of rows) {
    const k = [r.op, r.key, r.index, r.back, r.answer, r.ret, r.which || ''].join(' ');
    g.set(k, (g.get(k) || 0) + 1);
  }
  console.log('## ' + label + ' ' + rows.length);
  for (const [k, n] of g) console.log(n + ' ' + k);
}
const afOps = new Set(['af-down', 'af-up', 'af-settle', 'af-rel-down', 'af-rel-up', 'af-rel-settle', 's1-down', 's1-up', 's1-settle']);
dump('effect-af', press.outside.filter((r) => afOps.has(r.op)));
dump('effect-size-keys', press.outside.filter((r) => String(r.op).startsWith('sz-')));
console.log('before target', JSON.stringify(press.beforePress && press.beforePress.target));
console.log('afterAf', JSON.stringify(press.presses.afterAfDown && press.presses.afterAfDown.target));
console.log('afterUp', JSON.stringify(press.presses.afterAfUp && press.presses.afterAfUp.target));
console.log('afterS1', JSON.stringify(press.presses.afterS1 && press.presses.afterS1.target));
console.log('zone before', press.beforePress && press.beforePress.zoneLive, 'flag', press.beforePress && press.beforePress.flag, 'mir', press.beforePress && press.beforePress.mirrorZone);
function side(name, snap) {
  if (!snap) return;
  console.log(name, 'zone', snap.zoneLive, 'flag', snap.flag, 'kind', snap.kind, 'target', (snap.target || []).join(','), 'mir', snap.mirrorZone);
}
side('off-af', avail.pressOff && avail.pressOff.afterAf);
side('off-up', avail.pressOff && avail.pressOff.afterUp);
side('off-s1', avail.pressOff && avail.pressOff.afterS1);
side('on-af', avail.pressOn && avail.pressOn.afterAf);
side('on-up', avail.pressOn && avail.pressOn.afterUp);
console.log('decodedOff', JSON.stringify(avail.decodedOff && avail.decodedOff.decoded && avail.decodedOff.decoded.zone));
console.log('decodedOn', JSON.stringify(avail.decodedOn && avail.decodedOn.decoded && avail.decodedOn.decoded.zone));
console.log('re', JSON.stringify(avail.reAttempts));
