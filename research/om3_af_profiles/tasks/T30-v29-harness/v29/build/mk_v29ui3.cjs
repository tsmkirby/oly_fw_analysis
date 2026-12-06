// Twentieth step: the chooser probe moves to 0x611f7f70 (clr D0; A1 unchanged since 0x611f7f6a). An observer on
// 0x611f7f6d displaced session_v6's T37 title hook on the same address (dev run d8: the Position Link title read 0x0cac).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'real_v25.mjs', 'utf8');
const a = "ctx.l.observe(ctx.native(0x611f7f6d), (_l, r) => { v29Chooser = (((r.a1 >>> 0) + 4) - 0x28) >>> 0; }, 'EMULATOR-ONLY v29 observation: the chooser object (T41). Role: observe.');";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "ctx.l.observe(ctx.native(0x611f7f70), (_l, r) => { v29Chooser = (((r.a1 >>> 0) + 4) - 0x28) >>> 0; }, 'EMULATOR-ONLY v29 observation: the chooser object (T41 read; at 0x611f7f70 so the T37 title hook at 0x611f7f6d keeps its address). Role: observe.');");
fs.writeFileSync(B + 'real_v25.mjs', s);
console.log('ok');
