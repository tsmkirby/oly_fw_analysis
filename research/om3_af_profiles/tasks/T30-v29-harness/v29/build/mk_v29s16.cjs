// Twenty-eighth step: OM-Emu's menu walk does not model the AF Mode popup (dev run d10: "rows off the bar colour"). The
// harness bring-up leaves S-AF highlighted (setup focus-1712), and the popup order is S-AF, C-AF, MF, ... (T39), so one
// Down pair reaches C-AF, then the OK pair with the documented budget. sdcafCheck judges the result.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const a = "    { id: p + '-caf-pick', action: 'walk', pattern: '^C-AF$', idleMs: 0 },\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "    ...pair(p + '-caf-down', 'down'),\n"
  + "    k2(p + '-caf-ok-down', 'ok', 'down', 0, { budget: 'caf-confirm' }),\n"
  + "    k2(p + '-caf-ok-up', 'ok', 'up', 0, { budget: 'caf-confirm' }),\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
