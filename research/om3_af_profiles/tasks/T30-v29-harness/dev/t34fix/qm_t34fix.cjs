// T30 dev: the three T34 mismatches (preset ring bound, own-zone step, portrait bank refresh). Opus, scratch.
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
rep(`    const moves = qm.pending.splice(0, qm.pending.length);
    const b = bank();`,
`    const moves = qm.pending.splice(0, qm.pending.length);
    refresh(); // T34: bank() uses a cached Orientation Linked state that only refresh() updates (portrait banks 4 and 2)
    const b = bank();`);
rep(`    const sy = readGetter(ctx, 0x5871, 0) & 0xffff; // T15n: index 0 is the vertical step
    const sx = readGetter(ctx, 0x5871, 1) & 0xffff; // index 1 is the horizontal step`,
`    // T34: the step and the edge bound belong to the zone being moved. Unlinked that is AF-ON's own zone (mirror byte
    // at bank b): C1-C4 use the profile's step pair (V at 0x37+2n, H at 0x38+2n); presets and unset bytes use the live
    // step. Linked, the standard point moves: the live step and the standard zone 0x99a1[b].
    const liveV = readGetter(ctx, 0x5871, 0) & 0xffff; // T15n: index 0 is the vertical step
    const liveH = readGetter(ctx, 0x5871, 1) & 0xffff; // index 1 is the horizontal step
    const zone = linked ? (readGetter(ctx, 0x99a1, b) & 0xffff) : readByte(EXT + b);
    let sy = liveV, sx = liveH;
    if (!linked && zone >= 6 && zone <= 9) {
      const v = readByte(EXT + 0x37 + 2 * (zone - 6)), hz = readByte(EXT + 0x38 + 2 * (zone - 6));
      if (v !== 0xff && hz !== 0xff) { sy = v; sx = hz; }
    }
    const preset = !(zone >= 6 && zone <= 9);
    // stock 0x603f42e5 pulls a preset point off the outer ring (columns 1..37, rows 1..25); custom zones use the grid
    const cLo = preset ? 1 : 0, cHi = preset ? QM_COLS - 2 : QM_COLS - 1, rLo = preset ? 1 : 0, rHi = preset ? QM_ROWS - 2 : QM_ROWS - 1;`);
rep(`      if (m.bank !== b) { qm.log.push({ event: 'drop', why: 'bank-changed', from: m.bank, to: b }); continue; }
      const col = pos % QM_COLS, row = Math.floor(pos / QM_COLS);
      const nc = col + m.dir[0] * sx, nr = row + m.dir[1] * sy;
      if (nc < 0 || nc >= QM_COLS || nr < 0 || nr >= QM_ROWS) { qm.log.push({ event: 'edge', pos, dir: m.dir }); continue; }
      pos = nr * QM_COLS + nc;`,
`      const col = pos % QM_COLS, row = Math.floor(pos / QM_COLS);
      let nc = col + m.dir[0] * sx, nr = row + m.dir[1] * sy;
      if (nc < 0 || nc >= QM_COLS || nr < 0 || nr >= QM_ROWS) { qm.log.push({ event: 'edge', pos, dir: m.dir }); continue; }
      nc = Math.min(cHi, Math.max(cLo, nc)); nr = Math.min(rHi, Math.max(rLo, nr));
      pos = nr * QM_COLS + nc;`);
s = s.split("qm.log.push({ event: 'move-linked', bank: b, from: before, to: pos, step: [sx, sy], moves: moves.length });").join("qm.log.push({ event: 'move-linked', bank: b, from: before, to: pos, step: [sx, sy], zone, preset, moves: moves.length });");
s = s.split("qm.log.push({ event: 'move', bank: b, from: before, to: pos, step: [sx, sy], moves: moves.length });").join("qm.log.push({ event: 'move', bank: b, from: before, to: pos, step: [sx, sy], zone, preset, moves: moves.length });");
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
console.log('ok');
