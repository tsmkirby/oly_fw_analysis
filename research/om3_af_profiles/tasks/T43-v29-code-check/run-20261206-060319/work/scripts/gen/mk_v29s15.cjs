// Twenty-seventh step: the harness bring-up sets S-AF (setup focus-1712), not T39's blank-boot MF, so "Up from MF"
// selected another mode (dev run d10: sdcafCheck failed, 0xc021 = [0, 1]). The popup row is chosen by its text
// (walk '^C-AF$'), which does not depend on the starting highlight; sdcafCheck still judges the result.
const fs = require('fs');
const B = 'C:/Dev/OM3-tasks/T43-v29-code-check/ws/work/out/repro/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const a = "    ...pair(p + '-caf-up', 'up'),\n    k2(p + '-caf-ok-down', 'ok', 'down', 0, { budget: 'caf-confirm' }),\n    k2(p + '-caf-ok-up', 'ok', 'up', 0, { budget: 'caf-confirm' }),\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "    { id: p + '-caf-pick', action: 'walk', pattern: '^C-AF$', idleMs: 0 },\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
