// W3b: the confirm budget is an exported function, withConfirmBudget(ctx, run), so test_v30 can show that every
// override (begin, settle_hooks, step_storm) is restored when the key throws.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/real_v25.mjs';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("      // T39: confirming C-AF queues more GESetEvent calls than the default budget (810); raised for this key only\n"
  + "      const prevBeginRaw = ctx.s.begin;\n      const prevBegin = prevBeginRaw.bind(ctx.s);\n      const prevHooks = ctx.s.settle_hooks;\n",
  "      // T39: confirming C-AF queues more GESetEvent calls than the default budget (810); raised for this key only\n");
rep("      const lab = ctx.l;\n      const stormDesc = Object.getOwnPropertyDescriptor(lab, 'step_storm');\n      try {\n        ctx.s.begin = (tag) => { const ret = prevBegin(tag); ctx.l.step_storm = 30000; return ret; };\n        ctx.s.settle_hooks = 2000000;\n        Object.defineProperty(lab, 'step_storm', { configurable: true, enumerable: true, get: () => 30000, set: () => {} });\n        const r = rawCtx.key(k, d); ctx.idle(d === 'down' ? 80 : 450); return r;\n      } finally {\n        ctx.s.begin = prevBeginRaw; ctx.s.settle_hooks = prevHooks;\n        if (stormDesc) Object.defineProperty(lab, 'step_storm', stormDesc); else delete lab.step_storm;\n      }\n",
  "      return withConfirmBudget(ctx, () => { const r = rawCtx.key(k, d); ctx.idle(d === 'down' ? 80 : 450); return r; });\n");
rep("export const CONSTRUCTION = {",
  "// v25 (T39, T43 W3): the confirm budget for one key and its idle. Every override is set inside the protected scope\n"
  + "// and restored in finally, whether the key returns or throws.\n"
  + "export function withConfirmBudget(ctx, run) {\n"
  + "  const lab = ctx.l;\n"
  + "  const prevBeginRaw = ctx.s.begin;\n"
  + "  const hadHooks = Object.prototype.hasOwnProperty.call(ctx.s, 'settle_hooks');\n"
  + "  const prevHooks = ctx.s.settle_hooks;\n"
  + "  const stormDesc = Object.getOwnPropertyDescriptor(lab, 'step_storm');\n"
  + "  try {\n"
  + "    const prevBegin = prevBeginRaw.bind(ctx.s);\n"
  + "    ctx.s.begin = (tag) => { const ret = prevBegin(tag); return ret; };\n"
  + "    ctx.s.settle_hooks = 2000000;\n"
  + "    Object.defineProperty(lab, 'step_storm', { configurable: true, enumerable: true, get: () => 30000, set: () => {} });\n"
  + "    return run();\n"
  + "  } finally {\n"
  + "    ctx.s.begin = prevBeginRaw;\n"
  + "    if (hadHooks) ctx.s.settle_hooks = prevHooks; else delete ctx.s.settle_hooks;\n"
  + "    if (stormDesc) Object.defineProperty(lab, 'step_storm', stormDesc); else delete lab.step_storm;\n"
  + "  }\n"
  + "}\n"
  + "export const CONSTRUCTION = {");
fs.writeFileSync(f, s);
console.log('ok');
