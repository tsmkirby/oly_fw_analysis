// W3d: the chooser is created on the OK down edge (dev run d18: open1-up saw no new chooser), so the fresh check sits
// on the down op of each open and reopen; the up op keeps the identity and highlight checks.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/plan_v16.mjs';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("    k2(p + '-' + tag + '-down', 'ok', 'down', 80),\n    k2(p + '-' + tag + '-up', 'ok', 'up', 450, { v29Check: [{ kind: 'chooser', ...LINK_CHOOSER, fresh: true }, { kind: 'pick', want }] }),",
    "    k2(p + '-' + tag + '-down', 'ok', 'down', 80, { v29Check: { kind: 'chooser', ...LINK_CHOOSER, fresh: true } }),\n    k2(p + '-' + tag + '-up', 'ok', 'up', 450, { v29Check: [{ kind: 'chooser', ...LINK_CHOOSER }, { kind: 'pick', want }] }),");
rep("  ops.push(k2(p + '-evf-reopen-down', 'ok', 'down', 80), k2(p + '-evf-reopen-up', 'ok', 'up', 450, { v29Check: { kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.off, fresh: true } }));",
    "  ops.push(k2(p + '-evf-reopen-down', 'ok', 'down', 80, { v29Check: { kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, fresh: true } }), k2(p + '-evf-reopen-up', 'ok', 'up', 450, { v29Check: { kind: 'chooser', parentUi: EVF.parentUi, title: EVF.title, help: EVF.off } }));");
fs.writeFileSync(f, s);
console.log('ok');
