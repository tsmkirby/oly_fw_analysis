// Owner decision 2026-12-03 item 2 (Opus): turning the link On with no valid profile creates one (the editor's factory
// fill, as initMirror does on entry), so the setting is stored.
const fs = require('fs');
const F = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/v29/afon_hooks_v15.mjs';
let s = fs.readFileSync(F, 'utf8');
const a = `      let valid = true;
      try { encode({ ...profileOf(Array.from(readBytes(EXT, 71))), link: nv }); } catch { valid = false; }`;
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, `      const validNow = () => { try { encode({ ...profileOf(Array.from(readBytes(EXT, 71))), link: nv }); return true; } catch { return false; } };
      let valid = validNow();
      let created = false;
      if (!valid && nv) {
        // owner decision 2026-12-03: create the profile now, with the factory fill the AF-ON editor applies on entry
        for (const slot of FACTORY) {
          const addr = slotAddr(slot.key, slot.index);
          if (addr === null) continue;
          if (slot.width === 2) { if (readU16(addr) === 0xffff) writeU16(addr, slot.value); }
          else if (readByte(addr) === 0xff) writeByte(addr, slot.value);
        }
        writeMirror71(Array.from(readBytes(EXT, 71)));
        valid = validNow();
        created = valid;
      }`);
const b = "      qm.log.push({ event: 'set-link', link: nv, changed, profileValid: valid });\n      return { link: nv, changed, profileValid: valid, storeOwed: persist.storeOwed };";
if (s.split(b).length !== 2) throw new Error('anchor b');
s = s.replace(b, "      if (created && persist.armed) persist.storeOwed = true;\n      qm.log.push({ event: 'set-link', link: nv, changed, profileValid: valid, created });\n      return { link: nv, changed, profileValid: valid, created, storeOwed: persist.storeOwed };");
fs.writeFileSync(F, s);
console.log('ok');
