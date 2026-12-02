// QM prototype r2 (Opus, scratch): Sol T29 part-A corrections 1-3.
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
// (2) writer unset check uses the effective AF-ON position
rep("    const savedPos = readU16(EXT + 0x0a + bank() * 2);", "    const savedPos = afonPos(bank());");
// (2) settle: drop queued moves and the link cache when the hold has ended; refresh the link before moving
rep("    if (qm.pending.length) applyQuickMoves();\n    if (owed) qmRefreshLink();\n",
    "    if (readByte(OWNER) !== 2 || readByte(MODE) === 1) { if (qm.pending.length) qm.log.push({ event: 'drop', n: qm.pending.length, why: 'hold-ended' }); qm.pending.length = 0; qm.cache = null; }\n    if (qm.pending.length) { qmRefreshLink(); applyQuickMoves(); }\n    if (owed) qmRefreshLink();\n");
// (1) step axes: 0x5871[0] vertical, [1] horizontal (T15n)
rep("    const sx = readGetter(ctx, 0x5871, 0) & 0xffff;\n    const sy = readGetter(ctx, 0x5871, 1) & 0xffff;",
    "    const sy = readGetter(ctx, 0x5871, 0) & 0xffff; // T15n: index 0 is the vertical step\n    const sx = readGetter(ctx, 0x5871, 1) & 0xffff; // index 1 is the horizontal step");
// (2) moves carry their bank; a move queued for another bank is dropped
rep("      if (first && QM_DIR[d0]) qm.pending.push({ d0, dir: QM_DIR[d0], word, t: l.lab_time() });\n      qm.log.push({ event: 'claim', d0, site, word });",
    "      const bq = bank();\n      if (first && QM_DIR[d0]) qm.pending.push({ d0, dir: QM_DIR[d0], word, bank: bq, t: l.lab_time() });\n      const claim = { event: 'claim', site, d0, word, owner: 2, mode: readByte(MODE), bank: bq, queued: !!(first && QM_DIR[d0]) };\n      qm.log.push(claim);\n      ctx.emit('behaviour', { step: 'qm-claim', label: 'EMULATOR-ONLY QM: a held arrow call to the sendEvent wrapper was claimed (skipped). Role: behaviour.', ...claim });");
rep("    for (const m of moves) {\n", "    for (const m of moves) {\n      if (m.bank !== b) { qm.log.push({ event: 'drop', why: 'bank-changed', from: m.bank, to: b }); continue; }\n");
// (3) event fields: keep the event name, record bank and step pair for both kinds of move
rep("    ctx.emit('behaviour', { step: 'qm-move', label: 'EMULATOR-ONLY QM: the AF-ON point moved by the held arrows; republished by the stock writer. Role: behaviour.', bank: b, from: before, to: pos, step: [sx, sy] });",
    "    ctx.emit('behaviour', { step: 'qm-move', label: 'EMULATOR-ONLY QM: the AF-ON point moved by the held arrows; republished by the stock writer. Role: behaviour.', bank: b, from: before, to: pos, stepXY: [sx, sy] });");
rep("      ctx.emit('behaviour', { step: 'qm-move-linked', label: 'EMULATOR-ONLY QM: linked, the held arrows moved the shared standard point. Role: behaviour.', from: before, to: pos });",
    "      ctx.emit('behaviour', { step: 'qm-move-linked', label: 'EMULATOR-ONLY QM: linked, the held arrows moved the shared standard point. Role: behaviour.', bank: b, from: before, to: pos, stepXY: [sx, sy] });");
rep("  const QM_SITE = 0x61081e48;\n", "");
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
// (3) driver metadata
let d = fs.readFileSync(Q + 'qm_v1.mjs', 'utf8');
d = d.split("explanation: 'T28 r2 candidate. afon_hooks_v14 unchanged. EMULATOR-ONLY. Role: behaviour.',").join("explanation: 'QM prototype r2: afon_hooks_v14 replaced by the resolver with afon_hooks_qm.mjs (quick move and position link). EMULATOR-ONLY. Role: behaviour.',");
d = d.split("change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.',").join("change: 'EMULATOR-ONLY combined AF-ON hook: the QM prototype (afon_hooks_qm.mjs), substituted for afon_hooks_v14 by the module resolver. Role: behaviour.',");
fs.writeFileSync(Q + 'qm_v1.mjs', d);
console.log('ok');
