// W1b: the launcher's real-only refusal reads the mode flags (the mode variable is computed later, launch line 139).
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/launch_v29.mjs';
let s = fs.readFileSync(f, 'utf8');
const a = "  if (opt.mode !== 'real' && V29_REAL_ONLY.includes(opt.plan))";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "  if ((opt.capture || opt.fake) && V29_REAL_ONLY.includes(opt.plan))");
fs.writeFileSync(f, s);
console.log('ok');
