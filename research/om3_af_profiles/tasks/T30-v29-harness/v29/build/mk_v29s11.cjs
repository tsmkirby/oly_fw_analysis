// Twenty-third step: the caf-confirm budget covers the key's settle time too. T39 raised the budget around press('ok'),
// which includes the idles; the gate idles after the delivery, outside the override (dev run d10: an event storm in the
// idle after the C-AF OK). A budget op therefore has idleMs 0 (validated), and the delivery idles inside the override
// (80 ms after down, 450 ms after up, the pair timing).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('real_v25.mjs', [
  ["      try { return rawCtx.key(k, d); } finally { ctx.s.begin = prevBegin; ctx.s.settle_hooks = prevHooks; }\n",
   "      try { const r = rawCtx.key(k, d); ctx.idle(d === 'down' ? 80 : 450); return r; } finally { ctx.s.begin = prevBegin; ctx.s.settle_hooks = prevHooks; }\n"],
]);
edit('plan_v16.mjs', [
  ["      if (op.budget !== undefined && (op.budget !== 'caf-confirm' || op.action !== 'key' || op.key !== 'ok' || !s.subjectFrom)) problems.push('op ' + op.id + ' budget only caf-confirm on an ok key in a subjectFrom session');",
   "      if (op.budget !== undefined && (op.budget !== 'caf-confirm' || op.action !== 'key' || op.key !== 'ok' || !s.subjectFrom || op.idleMs !== 0)) problems.push('op ' + op.id + ' budget only caf-confirm on an ok key in a subjectFrom session, with idleMs 0 (the delivery idles inside the override)');"],
  ["    k2(p + '-caf-ok-down', 'ok', 'down', 80, { budget: 'caf-confirm' }),\n    k2(p + '-caf-ok-up', 'ok', 'up', 450, { budget: 'caf-confirm' }),",
   "    k2(p + '-caf-ok-down', 'ok', 'down', 0, { budget: 'caf-confirm' }),\n    k2(p + '-caf-ok-up', 'ok', 'up', 0, { budget: 'caf-confirm' }),"],
]);
console.log('ok');
