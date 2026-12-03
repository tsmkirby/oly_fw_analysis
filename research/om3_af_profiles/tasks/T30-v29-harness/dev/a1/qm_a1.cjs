// T35 Sol A1 (Opus, scratch): no quick-move side effect in a settle whose stored record changed, and no claimed press
// carried into a new hold (hold epoch advanced on every reconcile that sees the owner leave 2).
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
rep("    if (readByte(OWNER) !== 2 || readByte(MODE) === 1) { if (qm.pending.length) qm.log.push({ event: 'drop', n: qm.pending.length, why: 'hold-ended' }); qm.pending.length = 0; qm.cache = null; }\n    if (qm.pending.length) { qmRefreshLink(); applyQuickMoves(); }",
`    if (readByte(OWNER) !== 2 || readByte(MODE) === 1) { if (qm.pending.length) qm.log.push({ event: 'drop', n: qm.pending.length, why: 'hold-ended' }); qm.pending.length = 0; qm.cache = null; }
    // T35 A1: a settle whose stored record changed replaced the profile the queued moves were made against
    if (reloaded && qm.pending.length) { qm.log.push({ event: 'drop', n: qm.pending.length, why: 'record-reloaded' }); qm.pending.length = 0; qm.cache = null; }
    // T35 A1: only moves claimed in the current hold apply
    if (qm.pending.length) { const stale = qm.pending.filter((m) => m.epoch !== qm.epoch).length; if (stale) { qm.log.push({ event: 'drop', n: stale, why: 'earlier-hold' }); qm.pending = qm.pending.filter((m) => m.epoch === qm.epoch); } }
    if (qm.pending.length && !(reloaded && owed)) { qmRefreshLink(); applyQuickMoves(); }`);
rep("    pressLog.push({ event: 'ret', entryD0, owner, ownerAtEntry, builder: builderThisEntry, fire });",
    "    pressLog.push({ event: 'ret', entryD0, owner, ownerAtEntry, builder: builderThisEntry, fire });\n    if (owner !== 2 && ownerAtEntry === 2) qm.epoch += 1; // T35 A1: the AF-ON hold ended");
rep("      if (first && QM_DIR[d0]) qm.pending.push({ d0, dir: QM_DIR[d0], word, bank: bq, t: l.lab_time() });",
    "      if (first && QM_DIR[d0]) qm.pending.push({ d0, dir: QM_DIR[d0], word, bank: bq, epoch: qm.epoch, t: l.lab_time() });");
rep("  const qm = { pending: [], claimedDown: new Set(), log: [], link:", "  const qm = { pending: [], epoch: 0, claimedDown: new Set(), log: [], link:");
// A2: stale comment text
s = s.split("// T30: releases always pass to stock.").join("// T30/T33: releases always pass to stock.");
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
console.log('ok');
