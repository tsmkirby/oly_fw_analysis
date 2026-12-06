// Third step (after mk_cascade2): the R12 setup (tasks/T39-sd-caf-setup/decision.md correction 3).
// - plan_v16: session key subjectFrom (the op id after which Subject Detect is expected to be Human, 6); op key budget
//   ('caf-confirm' only, on an ok key, only in a session with subjectFrom); op key sdcafCheck (boolean).
// - gate_v17: the key delivery carries op.budget.
// - real_v25: budget 'caf-confirm' raises the lab step budget to 30000 and the settle hook budget to 2000000 for that
//   one key (the T39 overrides), restoring both after it; qmRec adds the AF-mode and Subject Detect reads.
// - exec_v23: the Subject Detect invariant is 0 up to and including subjectFrom and 6 after it (R12 sessions only);
//   sdcafCheck judges the six T39 literals from the adapter's reads.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, b); }
  fs.writeFileSync(B + file, s);
};
edit('plan_v16.mjs', [
  ["  v29: 'boolean', linkRow: 'boolean', linkText: 'object', linkMap: 'number',\n};",
   "  v29: 'boolean', linkRow: 'boolean', linkText: 'object', linkMap: 'number', subjectFrom: 'string',\n};"],
  ["  fixture: 'string', cells: 'array',\n};", "  fixture: 'string', cells: 'array', budget: 'string', sdcafCheck: 'boolean',\n};"],
  ["      if (op.action !== 'plantRecord' && (op.cells !== undefined || op.fixture !== undefined)) problems.push('op ' + op.id + ' cells/fixture outside plantRecord');",
   "      if (op.action !== 'plantRecord' && (op.cells !== undefined || op.fixture !== undefined)) problems.push('op ' + op.id + ' cells/fixture outside plantRecord');\n"
   + "      if (op.budget !== undefined && (op.budget !== 'caf-confirm' || op.action !== 'key' || op.key !== 'ok' || !s.subjectFrom)) problems.push('op ' + op.id + ' budget only caf-confirm on an ok key in a subjectFrom session');\n"
   + "      if (op.sdcafCheck !== undefined && (!s.v29 || !s.subjectFrom)) problems.push('op ' + op.id + ' sdcafCheck outside a v29 subjectFrom session');"],
]);
// subjectFrom must name an op of that session, and only v29 sessions may have it
edit('plan_v16.mjs', [
  ["      if (op.action === 'plantRecord') for (const x of plantProblems(op)) problems.push('op ' + op.id + ' plantRecord ' + x);",
   "      if (op.action === 'plantRecord') for (const x of plantProblems(op)) problems.push('op ' + op.id + ' plantRecord ' + x);\n"
   + "      if (s.subjectFrom !== undefined && (!s.v29 || !s.ops.some((o) => o.id === s.subjectFrom)) && op === s.ops[0]) problems.push('session ' + s.id + ' subjectFrom must name one of its ops (v29 only)');"],
]);
edit('gate_v17.mjs', [
  ["      case 'key': return deliver.key(op.key, op.dir);", "      case 'key': return deliver.key(op.key, op.dir, op.budget);"],
]);
edit('real_v25.mjs', [
  ["    key: (k, d) => rawCtx.key(k, d),",
   "    key: (k, d, budget) => {\n"
   + "      if (budget === undefined) return rawCtx.key(k, d);\n"
   + "      if (budget !== 'caf-confirm' || !spec.subjectFrom) throw new Error('budget ' + budget + ' refused');\n"
   + "      // T39: confirming C-AF queues more GESetEvent calls than the default budget (810); raised for this key only\n"
   + "      const prevBegin = ctx.s.begin.bind(ctx.s);\n"
   + "      const prevHooks = ctx.s.settle_hooks;\n"
   + "      ctx.s.begin = (tag) => { const ret = prevBegin(tag); ctx.l.step_storm = 30000; return ret; };\n"
   + "      ctx.s.settle_hooks = 2000000;\n"
   + "      ctx.emit('behaviour', { step: 'caf-confirm-budget', label: 'EMULATOR-ONLY test setup (T39): step budget 30000 and settle hook budget 2000000 for this key only. Role: test setup.' });\n"
   + "      try { return rawCtx.key(k, d); } finally { ctx.s.begin = prevBegin; ctx.s.settle_hooks = prevHooks; }\n"
   + "    },"],
  ["          c3b69: readGetter(ctx, 0x3b69, 0),\n        },\n",
   "          c3b69: readGetter(ctx, 0x3b69, 0),\n"
   + "          ...(spec.subjectFrom ? { c021: [readGetter(ctx, 0xc021, 0), readGetter(ctx, 0xc021, 2)], c1e71: readGetter(ctx, 0x1e71, 0), pub: { 25: ctx.s.get(25), 536: ctx.s.get(536), 1712: ctx.s.get(1712) } } : {}),\n"
   + "        },\n"],
]);
edit('exec_v23.mjs', [
  ["        judge.eq(op.id, 'subject', 'literal:0 (0x1e71[0])', r.after, 0);",
   "        // v23 (T39): an R12 session expects Human (6) after its subjectFrom op, 0 before and at it\n"
   + "        const sdWant = s.subjectFrom && sdOn ? 6 : 0;\n"
   + "        judge.eq(op.id, 'subject', 'literal:' + sdWant + ' (0x1e71[0])', r.after, sdWant);\n"
   + "        if (s.subjectFrom && op.id === s.subjectFrom) sdOn = true;"],
  ["        if (observe.qmRec) qmrec({ id: op.id, session: s.id, ...observe.qmRec(op) });",
   "        if (observe.qmRec) {\n"
   + "          const q = observe.qmRec(op);\n"
   + "          if (op.sdcafCheck) {\n"
   + "            const c = q.cells || {};\n"
   + "            const want = [['0xc021[0]', c.c021 && c.c021[0], 2], ['0xc021[2]', c.c021 && c.c021[1], 2], ['public 25', c.pub && c.pub[25], 1], ['public 536', c.pub && c.pub[536], 1], ['0x1e71[0]', c.c1e71, 6], ['public 1712', c.pub && c.pub[1712], 6]];\n"
   + "            for (const [name, got, lit] of want) { const ok = got === lit; judge.result(op.id, 'sdcaf', 'literal:' + lit + ' (' + name + ', T39)', ok, { got }); if (!ok) problems.push('sdcaf ' + name + ' ' + got); }\n"
   + "          }\n"
   + "          qmrec({ id: op.id, session: s.id, ...q });\n"
   + "        }"],
  ["      for (const op of s.ops) {\n        const key = rowKey(planSha, s.id, op.id);",
   "      let sdOn = false;\n      for (const op of s.ops) {\n        const key = rowKey(planSha, s.id, op.id);"],
]);
console.log('ok');
