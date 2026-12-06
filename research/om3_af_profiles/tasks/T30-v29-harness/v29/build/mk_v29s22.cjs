// Thirty-fourth step: the v29 sessions join the identity order after the unchanged T15 list, controls first, so every
// v29Check ref names an earlier session (plan_v16 validation). The new plans run against the identity seal.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const a = "  identity: ['k1e', 'k2', 'candidate', 'zk1e', 'zcand', 'disp-seed-a', 'disp-seed-b', 'disp-k2', 'disp-k1', ...PERSIST_ORDER],";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, () => "  identity: ['k1e', 'k2', 'candidate', 'zk1e', 'zcand', 'disp-seed-a', 'disp-seed-b', 'disp-k2', 'disp-k1', ...PERSIST_ORDER, ...V29_ORDER],");
const b = "const PLAN_SESSIONS = {";
if (s.split(b).length !== 2) throw new Error('anchor b');
s = s.replace(b, () => "// v16: the v29 sessions, controls first (tasks/T30-v29-harness/v29/SESSIONS.md §4)\n"
  + "export const V29_ORDER = ['v-k-caf', 'v-q-holds', 'v-q-steps', 'v-q-pose', 'v-p-link', 'v-p-save', 'v-p-open', 'v-p-v3', 'v-p-v3-open', 'v-p-new', 'v-p-new-open', 'v-p-row', 'v-p-row-map', 'v-p-caf'];\n"
  + b);
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
