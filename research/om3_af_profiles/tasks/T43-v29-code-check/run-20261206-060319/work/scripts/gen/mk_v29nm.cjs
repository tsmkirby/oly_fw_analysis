// Eighth step: noMove afonUp. AF-ON up restores the standard publication (dev run d1: the consumer returns to the live
// standard point), so the consumer is not "unchanged" there. For afonUp the consumer position must equal the live
// standard point 0x88b2[0] after the op (T42 layout); for the other triggers it is unchanged.
const fs = require('fs');
for (const B of ['C:/Dev/OM3-tasks/T43-v29-code-check/ws/work/out/repro/harness/',
                 'C:/Dev/OM3-tasks/T43-v29-code-check/ws/work/out/repro-w29dev/harness/']) {
  let s = fs.readFileSync(B + 'relations_v29_v1.mjs', 'utf8');
  const a = "      ok('v29', 'target unchanged', before && after && same(after.target, before.target), null);\n";
  if (s.split(a).length !== 2) throw new Error('anchor ' + B);
  s = s.replace(a,
    "      if (check.trigger === 'afonUp') {\n"
    + "        // AF-ON up restores the standard publication: consumer position = the live standard point (T42 layout)\n"
    + "        const tg = after && after.target, sp = live(after, '88b2');\n"
    + "        ok('v29', 'layout(T42): consumer position = live 0x88b2[0] (standard publication)', tg && sp && (tg[0] | (tg[1] << 8)) === sp[0], { got: tg && (tg[0] | (tg[1] << 8)), want: sp && sp[0] });\n"
    + "      } else ok('v29', 'target unchanged', before && after && same(after.target, before.target), null);\n");
  fs.writeFileSync(B + 'relations_v29_v1.mjs', s);
}
console.log('ok');
