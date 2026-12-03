// Derives session_v6dev.mjs (the Position Link row, UI 0x3D70) from the sealed session_v5.mjs (Opus, T30 dev).
// Layout: T31 decision and run-20261202-172509 work/out/link-row.md. EMULATOR-ONLY.
const fs = require('fs');
const H = 'C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/';
const HURL = 'file:///' + H;
const OUT = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/session_v6dev.mjs';
let s = fs.readFileSync(H + 'session_v5.mjs', 'utf8').split('\r\n').join('\n');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 90)); s = s.replace(a, b); };
// relative imports -> the sealed harness directory
s = s.replace(/from '\.\/([^']+)'/g, (_m, f) => `from '${HURL}${f}'`);
s = s.replace(/import\('\.\/([^']+)'\)/g, (_m, f) => `import('${HURL}${f}')`);
s = s.replace(/from '\.\.\/\.\.\/ref\//g, "from 'file:///C:/Dev/OM3-research/");
s = '// session_v6dev (T30 dev, Opus): session_v5 plus the Position Link row (UI 0x3D70) when QM_LINKROW=1.\n' + s;

// value hooks: a 0x3D70 branch routed to the combined hook's getLink/setLink (globalThis.__afonApi, dev only)
rep("      const own = (r) => (r.d0 & 0xffff) === UI;",
`      const own = (r) => (r.d0 & 0xffff) === UI;
      const LINKROW = Reflect.get(globalThis, 'process')?.env?.QM_LINKROW === '1';
      const LINK_UI = 0x3d70;
      const linkOwn = (r) => LINKROW && (r.d0 & 0xffff) === LINK_UI;
      const linkApi = () => { const a = globalThis.__afonApi; if (!a) throw new Error('T30: link row without the combined hook API'); return a; };
      const linkLog = [];
      globalThis.__linkRowLog = linkLog;`);
rep("      l.hook(native(0x6041931e), (h, r) => { if (!own(r)) { l.passthrough(r); return; } h.finish(r, { d0: readByte(PROFILE) }); }, 'EMULATOR-ONLY afon value getter');",
`      l.hook(native(0x6041931e), (h, r) => {
        if (linkOwn(r)) { const v = linkApi().getLink() ? 1 : 0; linkLog.push({ op: 'get', v }); h.finish(r, { d0: v }); return; }
        if (!own(r)) { l.passthrough(r); return; } h.finish(r, { d0: readByte(PROFILE) });
      }, 'EMULATOR-ONLY afon value getter (+ T30 Position Link 0x3D70)');`);
rep("      l.hook(native(0x6041937f), (h, r) => {\n        if (!own(r)) { l.passthrough(r); return; }",
`      l.hook(native(0x6041937f), (h, r) => {
        if (linkOwn(r)) { const res = linkApi().setLink((r.d1 & 0xff) === 1); linkLog.push({ op: 'set', d1: r.d1 & 0xffff, res }); h.finish(r, { d0: 0 }); return; }
        if (!own(r)) { l.passthrough(r); return; }`);
// mapped getter: QM_LINKMAP selects the answer for 0x3D70 (stock 0 by default; T3a zero-key risk, T31 correction 3)
rep("      l.hook(native(0x60419446), (h, r) => { if (!own(r)) { l.passthrough(r); return; } h.finish(r, { d0: 0xA70F }); }, 'EMULATOR-ONLY afon mapped getter');",
`      const LINKMAP = Reflect.get(globalThis, 'process')?.env?.QM_LINKMAP;
      l.hook(native(0x60419446), (h, r) => {
        if (linkOwn(r) && LINKMAP) { h.finish(r, { d0: parseInt(LINKMAP, 16) & 0xffff }); return; }
        if (!own(r)) { l.passthrough(r); return; } h.finish(r, { d0: 0xA70F });
      }, 'EMULATOR-ONLY afon mapped getter (+ T30 optional 0x3D70 answer)');`);
// face hook: the private face record for 0x3D70
rep("            if ((half(parent + 0x54) & 0xffff) === UI) writeU32(r.a0 >>> 0, FACE);",
    "            const pid = half(parent + 0x54) & 0xffff;\n            if (pid === UI) writeU32(r.a0 >>> 0, FACE);\n            else if (LINKROW && pid === LINK_UI) writeU32(r.a0 >>> 0, LR.FACE);");
// the row data and runtime redirects, after the H block (replaces the 3-row page/source/action pointers)
rep("      emit('behaviour', {\n        step: 'h-installed',",
`      // T30: the Position Link row (T31 layout), runtime writes. EMULATOR-ONLY; label and help are placeholders (donor
      // eye-sensor strings 0x122b, 0x063d/0x0cb0) until the owner chooses the text.
      var LR = { SRC: 0x60322730, ROWS: 0x60322738, DESC: 0x603227c8, ACT: 0x603227dc, FACE: 0x6032283c, HELP: 0x60322860, NODE: 0x60322878, BIND: 0x60322718 };
      if (LINKROW) {
        const rd = (a, n) => Buffer.from(l.sim.read(a, n));
        const src = Buffer.alloc(8); [0x086a, 0x086b, 0x3d6f, 0x3d70].forEach((v, i) => src.writeUInt16LE(v, i * 2)); l.sim.write(LR.SRC, src);
        const rows = Buffer.concat([rd(0x6031e930, 108), Buffer.alloc(36)]);
        const r3 = rows.subarray(108); rd(0x6031e978, 36).copy(r3);
        r3.writeUInt32LE(LINK_UI, 0); r3.writeUInt16LE(4, 4); r3.writeUInt16LE(0x122b, 6); r3.writeUInt32LE(0x6158b0c8, 12); r3.writeUInt32LE(2, 16);
        l.sim.write(LR.ROWS, rows);
        const desc = rd(0x6061abd0, 20); desc.writeUInt16LE(LINK_UI, 0); l.sim.write(LR.DESC, desc);
        const act = Buffer.concat([rd(TABLE_RAM, 72), rd(TABLE_RAM + 48, 24)]);
        act.writeUInt16LE(LINK_UI, 72 + 4); act.writeUInt32LE(0x20a, 72 + 16); l.sim.write(LR.ACT, act);
        const face = rd(0x6037bedc, 36); face.writeUInt32LE(LR.HELP, 16); l.sim.write(LR.FACE, face);
        l.sim.write(LR.HELP, rd(0x61575c50, 24));
        const bind = rd(0x615c6624, 24); bind.writeUInt32LE(0x20a, 0); bind.writeUInt32LE(LINK_UI, 8); l.sim.write(LR.BIND, bind);
        writeU16(DIR + 8, BIND_COUNT + 2);
        const pg = Buffer.alloc(8); pg.writeUInt32LE(LR.ROWS, 0); pg.writeUInt16LE(4, 4); l.sim.write(PAGE27 + 4, pg);
        const sr = Buffer.alloc(8); sr.writeUInt32LE(LR.SRC, 0); sr.writeUInt16LE(4, 4); l.sim.write(SOURCE + 4, sr);
        writeU32(TABLE_PTR, LR.ACT); writeU32(TABLE_PTR + 4, 4);
        const bucket = BUCKET_BASE + (LINK_UI & 0x7f) * 4;
        const node2 = Buffer.alloc(8); node2.writeUInt32LE(LR.DESC, 0); node2.writeUInt32LE(word(bucket) >>> 0, 4); l.sim.write(LR.NODE, node2); writeU32(bucket, LR.NODE);
        emit('behaviour', { step: 'link-row', label: 'EMULATOR-ONLY T30 Position Link row 0x3D70 (T31 layout; placeholder label 0x122b and donor help). Role: behaviour.', layout: Object.fromEntries(Object.entries(LR).map(([k, v]) => [k, hex(v)])), mapped: LINKMAP || 'stock' });
      }
      emit('behaviour', {
        step: 'h-installed',`);
fs.writeFileSync(OUT, s);
console.log('ok');
