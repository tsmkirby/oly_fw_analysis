// W2 R7 (T43 decision): the matched K2 arm for the linked move. From the bring-up standard point (Small at 526, the
// editor's own point), the candidate makes one linked held Right (526 -> 529 with the live step 3,3) and then a free
// Right; the K2 control makes two free Rights. Dev run d22: the linked move writes 0x88b2[0] and 0x5962[0] but not the
// working copy 0x8b54[1338] (it stays 526, where stock's arrow writes it first, T42); the next free Right continues
// from 529 to 532 and writes 0x8b54[1338] = 532, and S1 then publishes 532, exactly as the control after two free
// Rights. PLAN R7's rule: the working-copy difference is recorded, and it is accepted only because the next native
// commit (the free Right) makes the values equal; the pair checks make that convergence the pass condition.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`// R7 (T43 W2): a linked move against a matched K2 arm, compared at the next native commit
function r7Control() {
  const p = 'vk7';
  const ops = [...bootFor(p, false)];
  ops.push(k2(p + '-free1-down', 'right', 'down', 120, { v29Check: { kind: 'cells', want: { work1338: 529 } } }), k2(p + '-free1-up', 'right', 'up', 450));
  ops.push(k2(p + '-close1-down', 'ok', 'down', 80), k2(p + '-close1-up', 'ok', 'up', 450));
  ops.push(k2(p + '-free2-down', 'right', 'down', 120, { v29Check: { kind: 'cells', want: { work1338: 532 } } }), k2(p + '-free2-up', 'right', 'up', 450));
  ops.push(k2(p + '-close2-down', 'ok', 'down', 80), k2(p + '-close2-up', 'ok', 'up', 450));
  ops.push(k2(p + '-s1-down', 's1', 'down', 80), k2(p + '-s1-up', 's1', 'up', 400));
  return v29K2Persist('v-k-r7', 'v29 R7 control (K2: overlay, no hooks): two free Rights from the bring-up standard point (Small, 526), then S1.', ops);
}
function r7Session() {
  const p = 'vq7';
  const ref = (op) => ({ session: 'v-k-r7', op: 'vk7-' + op });
  const ops = [...bootFor(p, true), { id: p + '-load', action: 'load', idleMs: 0, persistCheck: { kind: 'load', decoded: false } }, ...rowSet(p + '-on', true)];
  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(7, 400, V29_STEPS), idleMs: 0 });
  ops.push({ id: p + '-start', action: 'check', idleMs: 0, v29Check: { kind: 'cells', want: { work1338: 526, live5871: [3, 3] } } });
  ops.push(k2(p + '-afon-down', 'afon', 'down', 200));
  // the linked held Right moves the shared standard point; the working copy is not written (the recorded R7 difference)
  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: [{ kind: 'moveLinked', dir: 'right', bank: 0, from: 526, step: [3, 3], zone: 2, preset: true }, { kind: 'cells', want: { work1338: 526 } }] }));
  ops.push(k2(p + '-right-up', 'right', 'up', 300), k2(p + '-afon-up', 'afon', 'up', 300));
  // the next native commit: a free Right continues from the moved point; the working copy and the S1 publication equal the control's
  ops.push(k2(p + '-free2-down', 'right', 'down', 120, { v29Check: [{ kind: 'cells', want: { work1338: 532 } }, { kind: 'free', from: 529, to: 532, screen: 'direct' }] }), k2(p + '-free2-up', 'right', 'up', 450));
  ops.push(k2(p + '-close2-down', 'ok', 'down', 80), k2(p + '-close2-up', 'ok', 'up', 450, { v29Check: { kind: 'pair', ref: ref('close2-up'), fields: ['screen'] } }));
  ops.push(k2(p + '-s1-down', 's1', 'down', 80, { v29Check: { kind: 'pair', ref: ref('s1-down') } }), k2(p + '-s1-up', 's1', 'up', 400, { v29Check: { kind: 'pair', ref: ref('s1-up') } }));
  return v29Persist('v-q-r7', 'v29 R7: a linked held Right moves the shared standard point; the next free Right and S1 equal the K2 control after two free Rights.', ops);
}

const SESSIONS = {
`);
rep("  'v-p-link': linkSession(),\n", "  'v-p-link': linkSession(),\n  'v-k-r7': r7Control(),\n  'v-q-r7': r7Session(),\n");
rep("export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass',", "export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass', 'v-k-r7',");
rep("'v-q-bypass', 'v-p-link',", "'v-q-bypass', 'v-p-link', 'v-q-r7',");
rep("  'v29-link': ['v-p-link'],\n", "  'v29-link': ['v-p-link', 'v-k-r7', 'v-q-r7'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
