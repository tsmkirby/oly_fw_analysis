// Second step on exec_v23 and real_v25 (run after mk_exec_v23, mk_real_v25, mk_plan_gate): plan_v16, gate_v17, and the
// plantRecord and settle deliveries.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, b); }
  fs.writeFileSync(B + file, s);
};
edit('exec_v23.mjs', [
  ["import { expectedOps, commitOps, sessionsOf, table } from './plan_v15.mjs';", "import { expectedOps, commitOps, sessionsOf, table } from './plan_v16.mjs';"],
  ["// Otherwise exec_v22.\n", "// plan_v16. Otherwise exec_v22.\n"],
]);
edit('real_v25.mjs', [
  ["import { createGate, guardDelivery } from './gate_v16.mjs';", "import { createGate, guardDelivery } from './gate_v17.mjs';"],
  ["// The test-only hook API (opts.testHooks) is never passed here. Otherwise real_v24.\n",
   "// The test-only hook API (opts.testHooks) is never passed here. gate_v17: plantRecord writes the 13 unnamed 0x5b82\n"
   + "// cells through the same setter as set (persistence sessions with the hook, editor closed); settle runs one\n"
   + "// ctx.s.settle with no input. Otherwise real_v24.\n"],
  ["    // T15 deliveries (persistence sessions only).\n",
   "    // v25 (plan_v16): the planted record and the bare settle.\n"
   + "    plantRecord: (cells) => {\n"
   + "      if (!persist || !hooks) throw new Error('plantRecord outside a persistence session with the hook');\n"
   + "      if (hooks.readByte(0xa031eef7) === 1) throw new Error('plantRecord while the editor is open');\n"
   + "      T15_UNNAMED.forEach((cell, i) => setKey(ctx, 0x5b82, cell, cells[i]));\n"
   + "      return { planted: cells.length };\n"
   + "    },\n"
   + "    settleNow: () => { ctx.s.settle('v29-settle'); return null; },\n"
   + "    // T15 deliveries (persistence sessions only).\n"],
  ["import { installCombined, readGetter, setKey, writeMirrorBytes, writeMode } from './afon_hooks_v15.mjs';",
   "import { T15_UNNAMED, installCombined, readGetter, setKey, writeMirrorBytes, writeMode } from './afon_hooks_v15.mjs';"],
]);
console.log('ok');
