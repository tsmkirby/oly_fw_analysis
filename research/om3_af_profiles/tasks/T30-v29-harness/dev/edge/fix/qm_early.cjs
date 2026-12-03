// T30 dev (T33 option 1): skip FUN_610b43f9 at its arrow call site 0x610a2553 while AF-ON is held, so the press stays
// in drop mode (*A1 = 1) and the open-editor state is never committed. Opus, scratch.
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const a = "  const applyQuickMoves = () => {";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, `  // T33 option 1: the open-editor state is committed by FUN_610b43f9 before the wrapper claim. For a held arrow press
  // (owner 2, MODE not 1) the call at 0x610a2553 (mode id 0x3b) is skipped, so the press stays in drop mode.
  const QM_FULL = 0x600460ff;          // UI_IN full-key forwarder: D0 is the key code (0x02000008 = Right down)
  const QM_MODE_CALL = 0x610a2553;     // the arrow call site of FUN_610b43f9 (return 0x610a255a), T33
  const QM_ARROW_DOWN = new Set([0x02000005, 0x02000006, 0x02000007, 0x02000008]);
  let qmLastKey = 0;
  l.observe(ctx.native(QM_FULL), (_lab, r) => { qmLastKey = r.d0 >>> 0; }, 'EMULATOR-ONLY QM: latest UI_IN full key code');
  l.hook(ctx.native(QM_MODE_CALL), (h, r) => {
    if (readByte(OWNER) !== 2 || readByte(MODE) === 1 || !QM_ARROW_DOWN.has(qmLastKey)) { l.passthrough(r); return; }
    const row = { event: 'mode-skip', key: qmLastKey, d0: r.d0 >>> 0 };
    qm.log.push(row);
    ctx.emit('behaviour', { step: 'qm-mode-skip', label: 'EMULATOR-ONLY QM: FUN_610b43f9 skipped for a held arrow press (T33 option 1). Role: behaviour.', ...row });
    r.d0 = 0;
    h.skip_call(r);
  }, 'EMULATOR-ONLY QM: skip the open-editor mode function for a held arrow press. Role: behaviour.');
  const applyQuickMoves = () => {`);
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
// the dev driver must not observe 0x600460ff itself (one observer per address)
let d = fs.readFileSync(Q + 'qm_v1.mjs', 'utf8');
const w = "  watch(FULL, 'fullcode', (r) => ({ w: u8at(ctx, WBYTE) }));\n";
if (d.split(w).length !== 2) throw new Error('driver anchor');
d = d.replace(w, "  // watch(FULL, 'fullcode') removed: the QM hook observes 0x600460ff (T30 dev)\n");
fs.writeFileSync(Q + 'qm_v1.mjs', d);
console.log('ok');
