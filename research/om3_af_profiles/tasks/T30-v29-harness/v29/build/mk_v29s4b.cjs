// Twelfth step: OM-Emu's menu walk does not model the added row, so the row is reached by keys: on the AF Button page
// (cursor on row 1) three Down pairs reach row 4, checked by a bounded seek for the row text, then OK opens it.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const a = "    { id: p + '-row', action: 'walk', pattern: '^AF-ON Position Link$', idleMs: 300 },\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "    { id: p + '-row-text', action: 'seek', key: 'down', pattern: '^AF-ON Position Link$', max: 0, idleMs: 0 },\n"
  + "    ...pair(p + '-down1', 'down'), ...pair(p + '-down2', 'down'), ...pair(p + '-down3', 'down'),\n"
  + "    ...pair(p + '-open', 'ok'),\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
