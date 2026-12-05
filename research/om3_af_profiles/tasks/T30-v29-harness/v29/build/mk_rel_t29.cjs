// relations_t29_v1 from the sealed relations_t15_v10 (Opus, v29 build; PLAN v2 "v4 cascade").
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'relations_t15_v10.mjs', 'utf8').split('\r\n').join('\n');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
s = '// relations_t29_v1 (v29, Opus 2026-12-05; tasks/T38-v29-plan-check/decision.md, T30 v29/PLAN.md v2): codec v4 and\n'
  + '// afon_hooks_v15. Every store decodes as version 4 and its non-link fields equal profileOf(mirror71); the link bit is\n'
  + '// judged only against a literal from the plan (check.link), never against a value the hook reports. Otherwise\n'
  + '// relations_t15_v10.\n' + s;
rep("import { decode, encode } from './codec_v3.mjs';", "import { decode } from './codec_v4.mjs';");
rep("import { T15_NAMED, T15_UNNAMED, mirrorOf, profileOf, recordOfCells } from './afon_hooks_v14.mjs';",
    "import { T15_NAMED, T15_UNNAMED, mirrorOf, profileOf, recordOfCells } from './afon_hooks_v15.mjs';\n"
  + "// v29: a decoded v4 profile without the link bit and the version, for comparison with profileOf(mirror71)\n"
  + "const legacy = (p) => { if (!p) return null; const { link, version, ...rest } = p; return rest; };");
// decodesTo: non-link fields against the mirror; link against the plan literal when given
rep("      ok('decode', 'ref:' + check.session + ':' + check.op + ':profileOf(mirror71)', r && got && same(got, profileOf(r.mirror71)), { got });",
    "      ok('decode', 'ref:' + check.session + ':' + check.op + ':profileOf(mirror71) (non-link fields)', r && got && same(legacy(got), profileOf(r.mirror71)), { got });\n"
  + "      if (check.link !== undefined) ok('decode', 'literal link ' + check.link, !!got && got.link === check.link, { link: got ? got.link : null });\n"
  + "      if (check.version !== undefined) ok('decode', 'literal version ' + check.version, !!got && got.version === check.version, { version: got ? got.version : null });");
// every store
rep("  judge.result(opId, 'store', 'codec v3: cells = encode(profileOf(mirror71))', same(rec, Array.from(encode(profileOf(after.mirror71)))), { cells: rec });",
    "  const dec = rec ? decode(Uint8Array.from(rec)) : null;\n"
  + "  judge.result(opId, 'store', 'codec v4: cells decode as version 4', !!dec && dec.version === 4, { cells: rec });\n"
  + "  judge.result(opId, 'store', 'codec v4: non-link fields = profileOf(mirror71)', !!dec && same(legacy(dec), profileOf(after.mirror71)), { cells: rec });");
fs.writeFileSync(B + 'relations_t29_v1.mjs', s);
console.log('ok');
