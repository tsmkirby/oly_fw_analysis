// Sixteenth step: the menu keeps its cursor rows. After a row walk the AF Button page cursor is on row 4 and the 2.AF
// cursor on AF Button (row 3), which broke the T15 save path (dev run d7: vps-sv-cp2 highlight "C-AF Setting"). rowSet
// now restores them before going home: three Up pairs (page cursor to row 1), Menu (back to 2.AF), two Up pairs (2.AF
// cursor to row 1). The save path's own checkpoints (saveTitle, saveRow) still judge the route.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const a = "    ...pair(p + '-commit', 'ok'),\n    { id: p + '-home', action: 'home', max: 6, idleMs: 300 },\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "    ...pair(p + '-commit', 'ok'),\n"
  + "    ...pair(p + '-up1', 'up'), ...pair(p + '-up2', 'up'), ...pair(p + '-up3', 'up'),\n"
  + "    ...pair(p + '-back', 'menu'),\n"
  + "    ...pair(p + '-up4', 'up'), ...pair(p + '-up5', 'up'),\n"
  + "    { id: p + '-home', action: 'home', max: 6, idleMs: 300 },\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
