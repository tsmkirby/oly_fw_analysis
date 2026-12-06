// Twenty-fourth step: OM-Emu's idle_slice resets lab.step_storm itself (play.mjs:1721), so the begin override does not
// reach the idle after the C-AF OK (dev run d10, storm in "step idle"). For the caf-confirm key only, step_storm is
// pinned to 30000 for the key and its idle (a property on the lab object), and the original property is restored after.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'real_v25.mjs', 'utf8');
const a = "      try { const r = rawCtx.key(k, d); ctx.idle(d === 'down' ? 80 : 450); return r; } finally { ctx.s.begin = prevBegin; ctx.s.settle_hooks = prevHooks; }\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "      const lab = ctx.l;\n"
  + "      const stormDesc = Object.getOwnPropertyDescriptor(lab, 'step_storm');\n"
  + "      Object.defineProperty(lab, 'step_storm', { configurable: true, enumerable: true, get: () => 30000, set: () => {} });\n"
  + "      try { const r = rawCtx.key(k, d); ctx.idle(d === 'down' ? 80 : 450); return r; }\n"
  + "      finally {\n"
  + "        ctx.s.begin = prevBegin; ctx.s.settle_hooks = prevHooks;\n"
  + "        if (stormDesc) Object.defineProperty(lab, 'step_storm', stormDesc); else delete lab.step_storm;\n"
  + "      }\n");
fs.writeFileSync(B + 'real_v25.mjs', s);
console.log('ok');
