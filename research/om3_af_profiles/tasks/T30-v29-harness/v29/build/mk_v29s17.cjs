// Twenty-ninth step: R12 corrections and the stock arm.
// - The T39 literals belong to T39's blank-boot bring-up (lever 0). In the harness bring-up (T8 setup: lever 1, S-AF by
//   the focus API) the stills AF Mode commit writes 0xc021[0] / public 25, not index 2 / public 536 (dev run d10; the
//   shooting screen shows C-AF and the face icon, dev run d11 shot). The harness literals are 0xc021[0] = 2,
//   public 25 = 1, 0x1e71[0] = 6, public 1712 = 6; all four differ from the bring-up values (0, 0, 0, 0).
// - v-k-sd: the stock persistence arm with the same setup and keys (no hook, no row; AF-ON is the stock button).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('exec_v23.mjs', [
  ["            const want = [['0xc021[0]', c.c021 && c.c021[0], 2], ['0xc021[2]', c.c021 && c.c021[1], 2], ['public 25', c.pub && c.pub[25], 1], ['public 536', c.pub && c.pub[536], 1], ['0x1e71[0]', c.c1e71, 6], ['public 1712', c.pub && c.pub[1712], 6]];\n",
   "            // the harness bring-up (lever 1): the stills AF Mode commit writes 0xc021[0] / public 25 (T39 used lever 0 and index 2)\n"
   + "            const want = [['0xc021[0]', c.c021 && c.c021[0], 2], ['public 25', c.pub && c.pub[25], 1], ['0x1e71[0]', c.c1e71, 6], ['public 1712', c.pub && c.pub[1712], 6]];\n"],
  ["judge.result(op.id, 'sdcaf', 'literal:' + lit + ' (' + name + ', T39)', ok, { got });", "judge.result(op.id, 'sdcaf', 'literal:' + lit + ' (' + name + ', harness bring-up)', ok, { got });"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("export const V29_SDCAF = Object.freeze({ c021: [2, 2], c1e71: 6, pub: { 25: 1, 536: 1, 1712: 6 } });",
    "export const V29_SDCAF = Object.freeze({ c1e71: 6, pub: { 25: 1, 1712: 6 } });");
rep("  const same = { kind: 'cells', want: { c021: [...V29_SDCAF.c021], c1e71: V29_SDCAF.c1e71, pub: { ...V29_SDCAF.pub } } };",
    "  const same = { kind: 'cells', want: { c1e71: V29_SDCAF.c1e71, pub: { ...V29_SDCAF.pub } } };");
rep("const SESSIONS = {\n",
`function v29StockPersist(id, explanation, ops, extra = {}) {
  return {
    id, kind: 'persist', role: 'k1', hooks: false, overlay: null, image: 'stock', help: false, rowLabel: false,
    writerCalls: null, v29: true, persist: true, clock: T15_CLOCK, ...extra,
    explanation: explanation + ' EMULATOR-ONLY. Role: behaviour.', change: 'none', ops,
  };
}
function sdStockSession() {
  const p = 'vkd';
  const same = { kind: 'cells', want: { c1e71: V29_SDCAF.c1e71, pub: { ...V29_SDCAF.pub } } };
  const ops = [...bootFor(p, false), ...sdcafSetup(p)];
  for (const [tag, key, dir, idle] of [['a-afon-down', 'afon', 'down', 200], ['a-right-down', 'right', 'down', 120], ['a-afon-up', 'afon', 'up', 300], ['a-right-up', 'right', 'up', 300],
    ['s1-down', 's1', 'down', 80], ['s1-up', 's1', 'up', 400]]) ops.push(k2(p + '-' + tag, key, dir, idle, { v29Check: [same] }));
  return v29StockPersist('v-k-sd', 'v29 R12 stock arm: C-AF and Subject Detect Human through the stock menus, then AF-ON, a held Right and S1.', ops, { subjectFrom: p + '-sd-ok-down' });
}

const SESSIONS = {
`);
rep("  'v-p-sd': sdSession(),\n", "  'v-p-sd': sdSession(),\n  'v-k-sd': sdStockSession(),\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
