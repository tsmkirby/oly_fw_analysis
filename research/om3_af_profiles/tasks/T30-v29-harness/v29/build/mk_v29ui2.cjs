// Nineteenth step: the chooser-probe variables are declared with the hook variable (dev run d8: a TDZ error, since
// installInstrumentation runs before the observe block).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'real_v25.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("  let qmMark = 0;\n  let v29Chooser = 0;\n  let v29Probe = false;\n", "  let qmMark = 0;\n");
rep("  let hooks = null;\n", "  let hooks = null;\n  let v29Chooser = 0;\n  let v29Probe = false;\n");
fs.writeFileSync(B + 'real_v25.mjs', s);
console.log('ok');
