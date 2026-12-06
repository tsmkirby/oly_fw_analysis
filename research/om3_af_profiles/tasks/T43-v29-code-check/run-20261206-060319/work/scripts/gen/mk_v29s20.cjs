// Thirty-second step: the AF-mode read is [0xc021[0], 0xc021[2]]; after the C-AF commit in the harness bring-up it is
// [2, 1] (index 2 keeps its bring-up value 1; dev run d13). Both are literals.
const fs = require('fs');
const B = 'C:/Dev/OM3-tasks/T43-v29-code-check/ws/work/out/repro/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const n = s.split("want: { c021: [2], pub: { 25: 1 } }").length - 1;
if (n !== 2) throw new Error('count ' + n);
s = s.split("want: { c021: [2], pub: { 25: 1 } }").join("want: { c021: [2, 1], pub: { 25: 1 } }");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
