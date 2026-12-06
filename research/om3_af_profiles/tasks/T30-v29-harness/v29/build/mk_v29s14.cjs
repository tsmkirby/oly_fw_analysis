// Twenty-sixth step: the subjectFrom anchor is the op that sets Subject Detect (the Human OK's down edge commits it,
// dev run d10), and that op's after-state is expected Human (6) as well (Sol T41/T42: the anchor op itself was judged 0).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('exec_v23.mjs', [
  ["        // v23 (T39): an R12 session expects Human (6) after its subjectFrom op, 0 before and at it\n        const sdWant = s.subjectFrom && sdOn ? 6 : 0;",
   "        // v23 (T39): an R12 session expects Human (6) from its subjectFrom op (the op that sets it) on, 0 before it\n        const sdWant = s.subjectFrom && (sdOn || op.id === s.subjectFrom) ? 6 : 0;"],
]);
edit('plan_v16.mjs', [
  ["{ subjectFrom: p + '-sd-ok-up' });", "{ subjectFrom: p + '-sd-ok-down' });"],
]);
console.log('ok');
