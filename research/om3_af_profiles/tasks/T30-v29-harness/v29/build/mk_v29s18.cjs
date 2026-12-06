// Thirtieth step:
// - cells compares only the named keys, recursively for objects (dev run d12: public 536 was compared though unnamed).
// - The stock arms that press AF-ON are K2-style (T15: the combined overlay with no hooks), as the T15 K2 store control
//   is; genuine stock does not carry the AF-ON button handoff (dev run d12: AF-ON edge health 255). Genuine stock stays
//   for R13, which does not press AF-ON.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["        ok('v29', 'literal cells.' + name, got !== undefined && same(got, want), { got, want });",
   "        const sub = (g, w) => (w !== null && typeof w === 'object' && !Array.isArray(w) ? g !== null && typeof g === 'object' && Object.keys(w).every((k) => sub(g[k], w[k])) : same(g, w));\n"
   + "        ok('v29', 'literal cells.' + name + ' (named keys)', got !== undefined && sub(got, want), { got, want });"],
]);
edit('plan_v16.mjs', [
  ["function v29StockPersist(id, explanation, ops, extra = {}) {\n  return {\n    id, kind: 'persist', role: 'k1', hooks: false, overlay: null, image: 'stock', help: false, rowLabel: false,",
   "// K2-style control (T15): the combined overlay, no hooks; the AF-ON button is handed over as in the candidate\n"
   + "function v29K2Persist(id, explanation, ops, extra = {}) {\n  return {\n    id, kind: 'persist', role: 'k2', hooks: false, overlay: T8_OVERLAY, image: 'candidate', help: true, rowLabel: true,"],
  ["  return v29StockPersist('v-k-sd',", "  return v29K2Persist('v-k-sd',"],
  ["'v29 R12 stock arm: C-AF", "'v29 R12 control arm (K2: overlay, no hooks): C-AF"],
]);
console.log('ok');
