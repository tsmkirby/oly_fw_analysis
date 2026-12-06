// Twenty-fifth step: the Subject Detection OK also exceeds the default budget (dev run d10, step "key ok down" on
// Subject Detection); T39's confirmChoice raised the budget for both confirmations. The SD OK pair carries the same
// documented override.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const a = "    k2(p + '-sd-ok-down', 'ok', 'down', 80),\n    k2(p + '-sd-ok-up', 'ok', 'up', 450),\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "    k2(p + '-sd-ok-down', 'ok', 'down', 0, { budget: 'caf-confirm' }),\n    k2(p + '-sd-ok-up', 'ok', 'up', 0, { budget: 'caf-confirm' }),\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
