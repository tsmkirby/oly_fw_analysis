// W2f: in this unlinked case the owed store completes within the arrow-down op (the key's delivery settles more than
// once; dev run d27: one store already before the release). The stored check moves to the down op with the move.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/plan_v16.mjs';
let s = fs.readFileSync(f, 'utf8');
const a = "  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: { kind: 'move', dir: 'right', bank: 0, from: 400, step, zone: C2, preset: false } }));\n  ops.push(k2(p + '-right-up', 'right', 'up', 300, { v29Check: { kind: 'stored', link: false, legacy: { mirror: seed }, position: { bank: 0, value: 404 } } }));\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "  ops.push(k2(p + '-right-down', 'right', 'down', 120, { v29Check: [{ kind: 'move', dir: 'right', bank: 0, from: 400, step, zone: C2, preset: false }, { kind: 'stored', link: false, legacy: { mirror: seed }, position: { bank: 0, value: 404 } }] }));\n  ops.push(k2(p + '-right-up', 'right', 'up', 300, { v29Check: { kind: 'noMove', trigger: 'releaseClaimless' } }));\n");
fs.writeFileSync(f, s);
console.log('ok');
