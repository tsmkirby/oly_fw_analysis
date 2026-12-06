// W5 (T43 decision): stale names in messages, usage strings and the current-version comments of the v29 chain.
// The version-history lines ("// x_vN (T15 ...): ... Otherwise x_vN-1.") are kept as history.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('run_v29.mjs', [["process.stderr.write('run_v28: '", "process.stderr.write('run_v29: '"]]);
edit('launch_v29.mjs', [["records reads for make_freeze_v28.mjs, and always", "records reads for make_freeze_v29.mjs, and always"]]);
edit('exitcheck_v29.mjs', [["// Shared by launch_v28.mjs and test_v29.mjs. EMULATOR-ONLY harness.", "// Shared by launch_v29.mjs (test_v30 checks the launcher's real-only list against plan_v16). EMULATOR-ONLY harness."]]);
edit('make_freeze_v29.mjs', [
  ["//   node26 work/harness/make_freeze_v28.mjs <capture-prefix> [--minimal]   (v2: runs launch_v29.mjs)", "//   node26 work/harness/make_freeze_v29.mjs <capture-prefix> [--minimal]   (runs launch_v29.mjs; the v29 plans are real-only and not captured)"],
  ["  if (!prefix) throw new Error('usage: make_freeze_v28.mjs <capture-prefix>');", "  if (!prefix) throw new Error('usage: make_freeze_v29.mjs <capture-prefix>');"],
]);
console.log('ok');
