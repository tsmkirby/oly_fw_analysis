// W3c: the chooser opens (Position Link open1-3, the EVF row walk and its reopen) require a chooser object created in
// that op (fresh), so a stale object from an earlier chooser cannot satisfy them.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/plan_v16.mjs';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("{ v29Check: [{ kind: 'chooser', ...LINK_CHOOSER }, { kind: 'pick', want }] }", "{ v29Check: [{ kind: 'chooser', ...LINK_CHOOSER, fresh: true }, { kind: 'pick', want }] }");
rep("v29Check: [{ kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.on }, { kind: 'pick', want: 'on' },", "v29Check: [{ kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.on, fresh: true }, { kind: 'pick', want: 'on' },");
rep("{ v29Check: { kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.off } }", "{ v29Check: { kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.off, fresh: true } }");
fs.writeFileSync(f, s);
console.log('ok');
