// Turns the scratch copy of afon_hooks_v14 into the quick-move prototype (Opus, 2026-12-02; scratch only).
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
const H = 'file:///C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8').split('\r\n').join('\n');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 60)); s = s.replace(a, b); };
rep("from '../../ref/tasks/T8b-afon-integrated-acceptance-generated/", "from 'file:///C:/Dev/OM3-research/tasks/T8b-afon-integrated-acceptance-generated/");
rep("from './state_v1.mjs'", `from '${H}state_v1.mjs'`);
rep("from './predicates_v3.mjs'", `from '${H}predicates_v3.mjs'`);
rep("from './codec_v3.mjs'", `from '${H}codec_v3.mjs'`);
// 1. apply pending quick moves in the settle wrapper, before the owed writer.
rep("    const reloaded = reloadIfChanged();\n",
  "    const reloaded = reloadIfChanged();\n    if (qm.pending.length) applyQuickMoves();\n");
// 2. the quick-move block, before the returned API.
const block = `
  // QM prototype (scratch, Opus 2026-12-02, T28 decision): quick move. EMULATOR-ONLY.
  // A held arrow reaches the sendEvent wrapper 0x610c7fa9 from 0x61081e41 (return 0x61081e48) with its direction in D0
  // and the argument word *A1 == 1; stock returns there. With the owner byte 2, the press is recorded here and applied
  // in the settle wrapper: the AF-ON point of bank() moves by the live step (0x5871) on the 39 x 27 grid, stopping
  // where the next step would leave the grid (as stock does, T25), and the AF-ON record is republished.
  const QM_WRAP = 0x610c7fa9;
  const QM_SITE = 0x61081e48;
  const QM_DIR = { 0x100000a: [0, -1], 0x100000e: [0, 1], 0x1000012: [-1, 0], 0x1000016: [1, 0] };
  const QM_COLS = 39, QM_ROWS = 27;
  const qm = { pending: [], log: [] };
  l.observe(ctx.native(QM_WRAP), (_lab, r) => {
    const mdr = r.mdr >>> 0;
    if (mdr !== QM_SITE && mdr !== (ctx.native(QM_SITE) >>> 0)) return;
    const dir = QM_DIR[r.d0 >>> 0];
    if (!dir) return;
    const owner = readByte(OWNER);
    const word = l.sim.u32(r.a1 >>> 0) >>> 0;
    if (owner !== 2 || word !== 1 || readByte(MODE) === 1) { qm.log.push({ event: 'pass', d0: r.d0 >>> 0, owner, word }); return; }
    qm.pending.push({ d0: r.d0 >>> 0, dir, t: l.lab_time() });
  }, 'EMULATOR-ONLY QM: record a held arrow at the sendEvent wrapper while the owner byte is 2. Role: behaviour.');
  const applyQuickMoves = () => {
    const moves = qm.pending.splice(0, qm.pending.length);
    const b = bank();
    const off = EXT + 0x0a + 2 * b;
    let pos = readU16(off);
    if (pos === 0xffff) { qm.log.push({ event: 'unset', bank: b, moves: moves.length }); return; }
    const sx = readGetter(ctx, 0x5871, 0) & 0xffff;
    const sy = readGetter(ctx, 0x5871, 1) & 0xffff;
    const before = pos;
    for (const m of moves) {
      const col = pos % QM_COLS, row = Math.floor(pos / QM_COLS);
      const nc = col + m.dir[0] * sx, nr = row + m.dir[1] * sy;
      if (nc < 0 || nc >= QM_COLS || nr < 0 || nr >= QM_ROWS) { qm.log.push({ event: 'edge', pos, dir: m.dir }); continue; }
      pos = nr * QM_COLS + nc;
    }
    if (pos === before) return;
    const m71 = Array.from(readBytes(EXT, 71));
    m71[0x0a + 2 * b] = pos & 0xff; m71[0x0b + 2 * b] = (pos >> 8) & 0xff;
    m71[0x22] = pos & 0xff; m71[0x23] = (pos >> 8) & 0xff;
    writeMirror71(m71);
    if (persist.armed) persist.storeOwed = true;
    qm.log.push({ event: 'move', bank: b, from: before, to: pos, step: [sx, sy], moves: moves.length });
    ctx.emit('behaviour', { step: 'qm-move', label: 'EMULATOR-ONLY QM: the AF-ON point moved by the held arrows; republished by the stock writer. Role: behaviour.', bank: b, from: before, to: pos, step: [sx, sy] });
    if (readByte(OWNER) === 2) owed = true;
  };
`;
const i = s.lastIndexOf('\n  return {\n    refresh, counts, enter');
if (i < 0) throw new Error('return anchor');
s = s.slice(0, i) + block + s.slice(i);
rep('    refresh, counts, enter, readByte, reads, bank, applyWriter, pressLog,', '    refresh, counts, enter, readByte, reads, bank, applyWriter, pressLog, qmLog: () => qm.log.slice(),');
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
console.log('ok');
