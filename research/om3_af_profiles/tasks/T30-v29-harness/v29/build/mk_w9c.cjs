// W9c: the orphan release is not producible in OM-Emu. PlaySession.key skips an edge whose key is already in that state
// (emu/src/lab/play.mjs line 1625: `if ((act === 'down') === this.pressed.has(kid)) continue;`), so a Right up with Right
// not pressed posts nothing (dev run d33: no release code reached the sendEvent wrapper at vqh-b-orphan-up). The
// noMove trigger 'orphan' records exactly that: no claim, no move, and no release code at the wrapper; and the case is a
// BOUNDARY in the completion.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["  trigger: (v) => ['releaseClaimless', 'afonUp', 'free'].includes(v),", "  trigger: (v) => ['releaseClaimless', 'afonUp', 'free', 'orphan'].includes(v),"],
  ["      if (check.trigger === 'releaseClaimless' || check.trigger === 'free') ok('v29', 'evidence: no claim (' + check.trigger + ')',",
   "      if (check.trigger === 'orphan') { const code = op ? ({ up: 0x100000a, down: 0x100000e, left: 0x1000012, right: 0x1000016 })[op.key] : null; ok('v29', 'OM-Emu: an up edge of an unpressed key posts nothing; no release code reached the wrapper', !!code && !!q && Array.isArray(q.wrapper) && !q.wrapper.includes(code + 1) && !!op && op.action === 'key' && op.dir === 'up', { wrapper: q && q.wrapper }); }\n"
   + "      if (check.trigger === 'releaseClaimless' || check.trigger === 'free' || check.trigger === 'orphan') ok('v29', 'evidence: no claim (' + check.trigger + ')',"],
  ["      if (!['releaseClaimless', 'free', 'afonUp'].includes(check.trigger)) ok('v29', 'trigger', false, { trigger: check.trigger });",
   "      if (!['releaseClaimless', 'free', 'afonUp', 'orphan'].includes(check.trigger)) ok('v29', 'trigger', false, { trigger: check.trigger });"],
]);
edit('plan_v16.mjs', [
  ["  ops.push(k2(p + '-b-orphan-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));", "  ops.push(k2(p + '-b-orphan-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'orphan' } }));"],
  ["    k2(p + '-orphan-up', 'right', 'up', 300, candidate ? { v29Check: [{ kind: 'noMove', trigger: 'releaseClaimless' }, ...m('orphan-up')] } : {}),",
   "    k2(p + '-orphan-up', 'right', 'up', 300, candidate ? { v29Check: [{ kind: 'noMove', trigger: 'orphan' }, ...m('orphan-up')] } : {}),"],
  ["  'OPEN R4: 0x2c takes no setter write; its cases and the change-bank selection are not measured',",
   "  'BOUNDARY R5: an orphan release (an arrow up with the arrow not pressed) is not producible: OM-Emu posts nothing for an edge already in that state (play.mjs PlaySession.key); the check records that nothing reached the sendEvent wrapper',\n  'OPEN R4: 0x2c takes no setter write; its cases and the change-bank selection are not measured',"],
]);
console.log('ok');
