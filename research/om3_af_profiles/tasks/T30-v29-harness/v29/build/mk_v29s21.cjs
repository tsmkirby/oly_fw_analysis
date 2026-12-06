// Thirty-third step: the R12 producer comparison (T33 carried items: _DAT_62b7f9b8 and FUN_61086a44, skipped with
// FUN_610b43f9). In afSetup sessions q.producer records the DAT word after the op and the number of FUN_61086a44
// entries during the op (observe-only probe at the function entry). Kind producer { ref, count }: the DAT word equals the
// paired K2 op's; the entry count equals it too when count is true (false on the op where the candidate's T33 skip
// removes the call by design, where the difference is recorded, not judged equal).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["    if (spec.v29 && !v29Probe) { v29Probe = true;",
   "    if ((spec.afSetup || spec.subjectFrom) && !v29Prod) { v29Prod = true; ctx.l.observe(ctx.native(0x61086a44), () => { v29ProdCount += 1; }, 'EMULATOR-ONLY v29 observation: FUN_61086a44 entries (T33). Role: observe.'); }\n"
   + "    if (spec.v29 && !v29Probe) { v29Probe = true;"],
  ["  let v29Chooser = 0;\n  let v29Probe = false;\n", "  let v29Chooser = 0;\n  let v29Probe = false;\n  let v29Prod = false;\n  let v29ProdCount = 0;\n  let v29ProdMark = 0;\n"],
  ["      qmMark: () => { qmMark = hooks && hooks.qmLog ? hooks.qmLog().length : 0; },",
   "      qmMark: () => { qmMark = hooks && hooks.qmLog ? hooks.qmLog().length : 0; v29ProdMark = v29ProdCount; },"],
  ["        ui: v29Ui(),\n", "        ui: v29Ui(),\n        ...(spec.afSetup || spec.subjectFrom ? { producer: { dat: u32(0x62b7f9b8), calls61086a44: v29ProdCount - v29ProdMark } } : {}),\n"],
]);
edit('relations_v29_v1.mjs', [
  ["'stored', 'rowIds', 'chooser', 'pick']);", "'stored', 'rowIds', 'chooser', 'pick', 'producer']);"],
  ["    case 'pick': {",
   "    case 'producer': {\n"
   + "      const a = q ? q.producer : null, r = refQ(check.ref.session, check.ref.op), b = r ? r.producer : null;\n"
   + "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8', !!a && !!b && a.dat === b.dat, { got: a && a.dat, want: b && b.dat });\n"
   + "      if (check.count) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':FUN_61086a44 entries', !!a && !!b && a.calls61086a44 === b.calls61086a44, { got: a && a.calls61086a44, want: b && b.calls61086a44 });\n"
   + "      else ok('v29', 'recorded: FUN_61086a44 entries (the T33 skip op; not judged equal)', !!a && !!b, { got: a && a.calls61086a44, control: b && b.calls61086a44 });\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'pick': {"],
]);
edit('plan_v16.mjs', [
  ["  return steps.map(([tag, key, dir, idle, extra]) => k2(p + '-' + tag, key, dir, idle, { v29Check: [CAF, ...extra] }));",
   "  return steps.map(([tag, key, dir, idle, extra]) => k2(p + '-' + tag, key, dir, idle, { v29Check: [CAF, ...extra,\n"
   + "    ...(candidate ? [{ kind: 'producer', ref: { session: 'v-k-caf', op: 'vkc-' + tag }, count: tag !== 'c-right-down' }] : [])] }));"],
]);
console.log('ok');
