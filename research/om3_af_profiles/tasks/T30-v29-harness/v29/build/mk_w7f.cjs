// W7f: the sealed page baseline is the AF Button page as T15 run 11 recorded it with the cursor on row 1
// (identity log, p-k2-save pk2-sv-nav2-up and nav4-up: ident.title 3e9cb96c..., highlight '@A066@ Priority'), the state
// in which v29 reaches the page. The earlier literal (nav7-up / ok2-up, cee2a353...) is a later screen of the save path.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/plan_v16.mjs';
let s = fs.readFileSync(f, 'utf8');
const a = "// the sealed T15 run-11 title band of the AF Button page (identity log, p-k2-save pk2-sv-ok2-up ident.title)\nexport const V29_SEALED_PAGE_TITLE = 'cee2a35356892d69c0289d920e509c80eaae9e98d1a3203300cdcecd1e012f9a';";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "// the sealed T15 run-11 title band of the AF Button page with the cursor on row 1 (identity log, p-k2-save\n// pk2-sv-nav2-up and pk2-sv-nav4-up ident.title; highlight '@A066@ Priority')\nexport const V29_SEALED_PAGE_TITLE = '3e9cb96c380a04105dcc8c2502e9340b2e40b92bd2ce31aa45305a2a24bc8d54';");
fs.writeFileSync(f, s);
console.log('ok');
