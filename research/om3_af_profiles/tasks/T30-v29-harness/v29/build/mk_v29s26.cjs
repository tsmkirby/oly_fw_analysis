// Thirty-eighth step: pair { fields } (default target, halfTarget, screen). After S1 the accepted T8 overlay's
// publication persists (dev run d16: the menu pages carry the S1 record), so each menu-page op pairs its screen and
// texts with genuine stock and its target and halfTarget with the K2 control.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["      for (const f of ['target', 'halfTarget', 'screen']) ok('v29', 'ref:'",
   "      for (const f of (check.fields || ['target', 'halfTarget', 'screen'])) ok('v29', 'ref:'"],
]);
edit('plan_v16.mjs', [
  ["  const refT = (tag, texts, extra) => (stockId ? { v29Check: { kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag }, texts, ...(extra ? { extra } : {}) } } : {});",
   "  const refT = (tag, texts, extra) => (stockId ? { v29Check: [\n"
   + "    { kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag }, fields: ['screen'], texts, ...(extra ? { extra } : {}) },\n"
   + "    ...(k2Id ? [{ kind: 'pair', ref: { session: k2Id, op: 'vkk-' + tag }, fields: ['target', 'halfTarget'] }] : [])] } : {});"],
]);
console.log('ok');
