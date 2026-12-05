const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/relations_t29_v1.mjs';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 70)); s = s.replace(a, b); };
rep("import { decode } from './codec_v4.mjs';",
  "import { decode, encode as encodeV4 } from './codec_v4.mjs';\n// v29: the expected cells for a fixture profile (no link field): its v4 encoding, link false unless the plan gives one\nconst encode = (p, link = false) => encodeV4({ ...p, link: p && typeof p.link === 'boolean' ? p.link : link });");
rep("ok('cells', 'codec v3: encode(A\\')', want && same(unnamedRecord(after), Array.from(encode(want))), { got: unnamedRecord(after) });",
  "ok('cells', 'codec v4: encode(A\\', link ' + (check.link ?? false) + ')', want && same(unnamedRecord(after), Array.from(encode(want, check.link ?? false))), { got: unnamedRecord(after) });");
rep("ok('cells', 'codec v3: encode(fixture ' + check.profile + ')', f && same(unnamedRecord(after), Array.from(encode(f.profile))), { got: unnamedRecord(after) });",
  "ok('cells', 'codec v4: encode(fixture ' + check.profile + ', link ' + (check.link ?? false) + ')', f && same(unnamedRecord(after), Array.from(encode(f.profile, check.link ?? false))), { got: unnamedRecord(after) });");
s = s.split("'codec v3: mirrorOf(decode(cells))'").join("'codec v4: mirrorOf(decode(cells))'");
s = s.split("'codec v3: decode(cells) is null'").join("'codec v4: decode(cells) is null'");
s = s.split("'codec v3: the flipped record decodes as null'").join("'codec v4: the flipped record decodes as null'");
fs.writeFileSync(f, s);
console.log('ok', (s.match(/codec v3/g) || []).length);
