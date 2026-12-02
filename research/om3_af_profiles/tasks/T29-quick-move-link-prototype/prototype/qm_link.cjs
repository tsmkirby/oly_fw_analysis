// Adds the position-link prototype to afon_hooks_qm.mjs and a q02 link body to qm_v1.mjs (Opus, scratch only).
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 70)); s = s.replace(a, b); };
// writer-time 0x88b2[0] and the display position come from afonPos(b)
rep("      if (key === 0x88b2 && index === 0) {\n        const b = bank();\n        let v = readU16(EXT + 0x0a + b * 2);",
    "      if (key === 0x88b2 && index === 0) {\n        const b = bank();\n        let v = afonPos(b);");
rep("    if (key === 0x88b2) {\n      const v = readU16(EXT + 0x0a + b * 2);",
    "    if (key === 0x88b2) {\n      const v = afonPos(b);");
// refresh the link cache before the owed writer
rep("    if (qm.pending.length) applyQuickMoves();\n",
    "    if (qm.pending.length) applyQuickMoves();\n    if (owed) qmRefreshLink();\n");
// link state, afonPos, and the linked quick move
rep("  const qm = { pending: [], log: [] };",
`  const qm = { pending: [], log: [], link: Reflect.get(globalThis, 'process')?.env?.QM_LINK === '1', cache: null };
  // Position link (owner item 6): linked, and the standard zone is not All (live kind 0x84d1[0] != 2), the AF-ON
  // point is the standard live position 0x88b2[0] with AF-ON's own zone type; otherwise AF-ON's own saved point.
  const qmRefreshLink = () => {
    if (!qm.link) { qm.cache = null; return; }
    qm.cache = { kind: readGetter(ctx, 0x84d1, 0) & 0xffff, pos: readGetter(ctx, 0x88b2, 0) & 0xffff };
    qm.log.push({ event: 'link-cache', ...qm.cache });
  };
  const linkedNow = () => !!(qm.link && qm.cache && qm.cache.kind !== 2 && qm.cache.pos !== 0xffff);
  const afonPos = (b) => (linkedNow() ? qm.cache.pos : readU16(EXT + 0x0a + b * 2));`);
rep("    const b = bank();\n    const off = EXT + 0x0a + 2 * b;\n    let pos = readU16(off);",
`    const b = bank();
    const off = EXT + 0x0a + 2 * b;
    const linked = linkedNow();
    let pos = linked ? qm.cache.pos : readU16(off);`);
rep("    if (pos === before) return;\n    const m71 = Array.from(readBytes(EXT, 71));",
`    if (pos === before) return;
    if (linked) {
      // Linked: the shared point is the standard point; write it as the stock move does (0x88b2[0] and 0x5962[bank]).
      setKey(ctx, 0x88b2, 0, pos);
      setKey(ctx, 0x5962, b, pos);
      qm.cache.pos = pos;
      qm.log.push({ event: 'move-linked', bank: b, from: before, to: pos, step: [sx, sy], moves: moves.length });
      ctx.emit('behaviour', { step: 'qm-move-linked', label: 'EMULATOR-ONLY QM: linked, the held arrows moved the shared standard point. Role: behaviour.', from: before, to: pos });
      if (readByte(OWNER) === 2) owed = true;
      return;
    }
    const m71 = Array.from(readBytes(EXT, 71));`);
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);

// driver: a q02 link body selected by QM_LINK
let d = fs.readFileSync(Q + 'qm_v1.mjs', 'utf8');
const rd = (a, b) => { if (d.split(a).length !== 2) throw new Error('driver anchor: ' + a.slice(0, 70)); d = d.replace(a, b); };
rd("const summary = await openOne({ id: which, spec, body: which === 'stock' ? stockBody : candBody });",
`async function linkBody(ctx, outDir) {
  const mirror = new Array(71).fill(0xff);
  const put = (bank, pos) => { const o = 0x0a + 2 * bank; mirror[o] = pos & 0xff; mirror[o + 1] = (pos >> 8) & 0xff; };
  mirror[0] = 1; mirror[2] = 1; mirror[4] = 1;
  put(0, 400); put(2, 400); put(4, 400);
  mirror[0x08] = 0; mirror[0x20] = 0;
  mirror[0x22] = 400 & 0xff; mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({ op: 'mirror-seed', address: '0xa031eeb0 (+alias)', bytes: 71, value: 'Single, own point 400', reason: 'QM link prototype.' });
  const pos = (row) => row.consumer[0] | (row.consumer[1] << 8);
  const mpos = () => { const m = ctx.l.sim.read(MIRROR, 71); return m[0x0a] | (m[0x0b] << 8); };
  const steps = [];
  const note = (id, row) => { const e = { id, consumer: pos(row), cons: row.consumer.slice(0, 10), mirror0: mpos(), live: row.live, owner: row.owner, screen: row.gui && row.gui.screen }; steps.push(e); stdout('QM ' + JSON.stringify(e) + '\\n'); return e; };
  const afon = async (tag) => {
    await home(ctx, 'pre-' + tag);
    await ctx.gate.perform({ id: tag + '-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
    note(tag + '-down', sample(ctx, tag + '-held'));
    shot(ctx, tag + '-held');
  };
  const afonUp = async (tag) => {
    await ctx.gate.perform({ id: tag + '-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
    note(tag + '-up', sample(ctx, tag + '-up'));
  };
  await home(ctx, 'pre');
  note('boot', sample(ctx, 'boot'));
  await afon('a1');                       // linked, standard Small at 526: AF-ON should use 526 with its own zone
  for (const key of ['right']) note('a1-held-' + key, (await press(ctx, 'a1-held-' + key, key)).after);
  await afonUp('a1');
  await home(ctx, 'pre-std');
  note('free-right', (await press(ctx, 'free-right', 'right')).after);   // opens the direct screen, moves standard
  for (let i = 0; i < 4; i++) { await ctx.gate.perform({ id: 'dial-' + i, action: 'dial', idleMs: 400 }); note('dial-' + i, sample(ctx, 'dial-' + i)); }
  shot(ctx, 'std-all');
  await home(ctx, 'post-dial');
  note('std-all', sample(ctx, 'std-all'));
  await afon('a2');                       // standard All: AF-ON uses its own point 400
  for (const key of ['left']) note('a2-held-' + key, (await press(ctx, 'a2-held-' + key, key)).after);
  await afonUp('a2');
  writeFileSync(join(outDir, 'qm-steps.json'), JSON.stringify(steps, null, 2) + '\\n');
}
const LINK = process.env.QM_LINK === '1';
const summary = await openOne({ id: which, spec, body: which === 'stock' ? stockBody : (LINK ? linkBody : candBody) });`);
fs.writeFileSync(Q + 'qm_v1.mjs', d);
console.log('ok');
