// W7d: V29_SEALED_PAGE_TITLE is declared before the session table that uses it (with V29_LINK_TEXT).
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/plan_v16.mjs';
let s = fs.readFileSync(f, 'utf8');
const line = "export const V29_SEALED_PAGE_TITLE = 'cee2a35356892d69c0289d920e509c80eaae9e98d1a3203300cdcecd1e012f9a';\n";
if (s.split(line).length !== 2) throw new Error('decl');
s = s.replace(line, () => '');
const a = 'export const V29_LINK_TEXT = ';
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "// the sealed T15 run-11 title band of the AF Button page (identity log, p-k2-save pk2-sv-ok2-up ident.title)\n" + line + a);
fs.writeFileSync(f, s);
console.log('ok');
