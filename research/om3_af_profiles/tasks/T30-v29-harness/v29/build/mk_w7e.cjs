// W7e: the candidate arm's start is AF-ON's own seeded point, so it is compared with the control's start at the AF-ON
// publication (edgeMatch on the AF-ON down op: the consumer position equals the control's live 0x88b2[0] at its start),
// not the candidate's live standard point (dev run d31).
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/plan_v16.mjs';
let s = fs.readFileSync(f, 'utf8');
const a = "  ops.push({ id: p + '-start', action: 'check', idleMs: 0, v29Check: { kind: 'liveMatch', ref: { session: 'v-k-edge-' + name, op: 'vka' + name + '-start' }, keys: ['k88b2'] } });\n  ops.push(k2(p + '-afon-down', 'afon', 'down', 200));\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "  ops.push(k2(p + '-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'edgeMatch', ref: { session: 'v-k-edge-' + name, op: 'vka' + name + '-start' } } }));\n");
fs.writeFileSync(f, s);
console.log('ok');
