// Thirty-seventh step: R13's S1 control. Genuine stock's S1 leaves the consumer at its bring-up record (kind 2, 27x39,
// T42 finding 2); the accepted T8 overlay publishes the live zone on S1 (dev run d16: the candidate's S1 record is the
// live Small zone, kind 3, 3x3). That difference is the T8 half-press feature, accepted before v29. So the candidate's S1
// ops pair with a K2 control (overlay, no hooks: v-k2-reg); the free arrows, the direct screen and the menu pages still
// pair with genuine stock (v-k-reg).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("function regOps(p, stockId) {\n  const ref = (tag) => (stockId ? { v29Check: { kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag } } } : {});",
    "function regOps(p, stockId, k2Id = null) {\n  const ref = (tag) => (stockId ? { v29Check: { kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag } } } : {});\n"
  + "  const refK2 = (tag) => (k2Id ? { v29Check: { kind: 'pair', ref: { session: k2Id, op: 'vkk-' + tag } } } : {});");
rep("  ops.push(k2(p + '-s1-down', 's1', 'down', 80, ref('s1-down')), k2(p + '-s1-up', 's1', 'up', 400, ref('s1-up')));",
    "  ops.push(k2(p + '-s1-down', 's1', 'down', 80, refK2('s1-down')), k2(p + '-s1-up', 's1', 'up', 400, refK2('s1-up')));");
rep("function regCandSession() {",
    "function regK2Session() {\n  const p = 'vkk';\n  return v29K2Persist('v-k2-reg', 'v29 R13 K2 control (overlay, no hooks): the same operations; the S1 reference.', [...bootFor(p, false), ...regOps(p, null)]);\n}\nfunction regCandSession() {");
rep("[...bootFor(p, true), ...regOps(p, 'v-k-reg')]);", "[...bootFor(p, true), ...regOps(p, 'v-k-reg', 'v-k2-reg')]);");
rep("  'v-k-reg': regStockSession(),\n", "  'v-k-reg': regStockSession(),\n  'v-k2-reg': regK2Session(),\n");
rep("export const V29_ORDER = ['v-k-caf', 'v-k-reg',", "export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg',");
rep("  'v29-reg': ['v-k-reg', 'v-q-reg'],\n", "  'v29-reg': ['v-k-reg', 'v-k2-reg', 'v-q-reg'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
