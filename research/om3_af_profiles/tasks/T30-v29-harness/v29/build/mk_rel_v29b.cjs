// relations_v29_v1: the consumer expectation from the T42 record layout (+0 position u16; +2..+9 the zone fields), so a
// move is judged exactly without a stock reference: position = to, the other eight bytes unchanged from before (the
// move does not change AF-ON's zone). A ref, when given, is also judged.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/relations_v29_v1.mjs';
let s = fs.readFileSync(f, 'utf8');
const a = "      const ref = check.ref ? refState(check.ref.session, check.ref.op) : null;\n      ok('v29', 'ref:' + (check.ref ? check.ref.session + ':' + check.ref.op : '(none)') + ':target', ref && after && same(after.target, ref.target), { got: after && after.target, want: ref && ref.target });\n";
if (!s.includes(a)) throw new Error('anchor');
s = s.replace(a,
  "      // T42 layout: consumer +0 is the position (u16); +2..+9 are the zone fields, which a move does not change\n"
  + "      const tg = after && after.target, tb = before && before.target;\n"
  + "      ok('v29', 'layout(T42): consumer position = to', tg && (tg[0] | (tg[1] << 8)) === to, { got: tg && (tg[0] | (tg[1] << 8)), want: to });\n"
  + "      ok('v29', 'layout(T42): consumer zone fields (+2..+9) unchanged', tg && tb && same(tg.slice(2), tb.slice(2)), { got: tg && tg.slice(2), want: tb && tb.slice(2) });\n"
  + "      if (check.ref) { const ref = refState(check.ref.session, check.ref.op); ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':target', ref && tg && same(tg, ref.target), { got: tg, want: ref && ref.target }); }\n");
fs.writeFileSync(f, s);
console.log('ok');
