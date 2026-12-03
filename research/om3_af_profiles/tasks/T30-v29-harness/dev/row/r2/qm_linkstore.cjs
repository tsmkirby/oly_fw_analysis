// T30 dev: setLink queues a store only when the mirror holds a valid profile (Opus, scratch).
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
rep("    setLink: (v) => { depthGuard('setLink'); const nv = !!v; const changed = nv !== !!qm.link; qm.link = nv; qm.cache = null; if (changed && persist.armed) persist.storeOwed = true; qm.log.push({ event: 'set-link', link: nv, changed }); return { link: nv, changed, storeOwed: persist.storeOwed }; },",
`    setLink: (v) => {
      depthGuard('setLink');
      const nv = !!v; const changed = nv !== !!qm.link; qm.link = nv; qm.cache = null;
      // Without a valid stored profile (mirror unset) there is no record to carry the bit: the link stays in RAM and
      // is written with the profile at its next store (editor exit or quick move).
      let valid = true;
      try { encode({ ...profileOf(Array.from(readBytes(EXT, 71))), link: nv }); } catch { valid = false; }
      if (changed && persist.armed && valid) persist.storeOwed = true;
      qm.log.push({ event: 'set-link', link: nv, changed, profileValid: valid });
      return { link: nv, changed, profileValid: valid, storeOwed: persist.storeOwed };
    },`);
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
let d = fs.readFileSync(Q + 'qm_row_v1.mjs', 'utf8');
const rd = (a, b) => { if (d.split(a).length !== 2) throw new Error('driver anchor: ' + a.slice(0, 80)); d = d.replace(a, b); };
rd("    note('persist-armed',",
`    if (process.env.QM_SEED === '1') {
      const m = new Array(71).fill(0xff); const put = (o, v) => { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; };
      m[0] = 1; m[2] = 1; m[4] = 1; put(0x0a, 400); put(0x0e, 400); put(0x12, 400); m[0x08] = 0; m[0x20] = 0; put(0x22, 400);
      for (let i = 0; i < 10; i++) m[0x16 + i] = [1, 1, 5, 7, 1, 3, 9, 11, 15, 33][i];
      for (let i = 0; i < 8; i++) m[0x37 + i] = [5, 8, 1, 2, 3, 4, 4, 1][i];
      m[0x3f] = 1; m[0x24] = 2;
      writeMirrorBytes(ctx, m);
      note('seed', { label: 'EMULATOR-ONLY T30 trial write: a valid AF-ON profile in the mirror (Single 400; T10 profile A dims and steps), so the link has a record to ride on. Role: test setup.' });
    }
    note('persist-armed',`);
rd("const { installCombined } = await import(pathToFileURL(resolve(harness, 'afon_hooks_v14.mjs')).href);",
   "const { installCombined, writeMirrorBytes } = await import(pathToFileURL(resolve(harness, 'afon_hooks_v14.mjs')).href);");
fs.writeFileSync(Q + 'qm_row_v1.mjs', d);
console.log('ok');
