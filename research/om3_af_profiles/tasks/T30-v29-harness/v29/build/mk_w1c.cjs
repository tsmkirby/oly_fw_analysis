// W1c: the real-only refusal happens before the output paths exist, so it reports on stderr and exits 2, as the
// launcher's other pre-run refusals do (checkOutputRoot).
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/launch_v29.mjs';
let s = fs.readFileSync(f, 'utf8');
const a = "  if ((opt.capture || opt.fake) && V29_REAL_ONLY.includes(opt.plan)) throw new Error('plan ' + opt.plan + ' is real-only (v29 sessions need the emulator records)');";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "  if ((opt.capture || opt.fake) && V29_REAL_ONLY.includes(opt.plan)) { process.stderr.write('refused: plan ' + opt.plan + ' is real-only (v29 sessions need the emulator records)\n'); process.exit(2); }");
fs.writeFileSync(f, s);
console.log('ok');
