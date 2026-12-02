// QM prototype r3: claim (skip) the wrapper call for held arrows while the owner byte is 2 (Opus, scratch only).
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const a = s.indexOf('  l.observe(ctx.native(QM_WRAP), (_lab, r) => {');
const b = s.indexOf("  }, 'EMULATOR-ONLY QM: record a held arrow at the sendEvent wrapper while the owner byte is 2. Role: behaviour.');");
if (a < 0 || b < 0) throw new Error('anchors');
const end = b + "  }, 'EMULATOR-ONLY QM: record a held arrow at the sendEvent wrapper while the owner byte is 2. Role: behaviour.');".length;
const hook = `  // r3: in a point zone stock drops a held arrow at this wrapper (*A1 == 1); with the standard zone All it sends it
  // (*A1 = 0x9f/0xaf) and opens the direct editor. So while the owner byte is 2 the wrapper call is skipped for every
  // arrow code (press and release) at both call sites, and the press is recorded once, at the first site.
  const QM_SITES = new Set([0x61081e48, 0x61081e60]);
  const QM_CODES = new Set(Object.keys(QM_DIR).flatMap((k) => [Number(k), Number(k) + 1]));
  l.hook(ctx.native(QM_WRAP), (h, r) => {
    const mdr = r.mdr >>> 0;
    const d0 = r.d0 >>> 0;
    const owner = readByte(OWNER);
    if (owner !== 2 || readByte(MODE) === 1 || !QM_SITES.has(mdr) || !QM_CODES.has(d0)) { l.passthrough(r); return; }
    const word = l.sim.u32(r.a1 >>> 0) >>> 0;
    if (mdr === QM_SITE && QM_DIR[d0]) qm.pending.push({ d0, dir: QM_DIR[d0], word, t: l.lab_time() });
    qm.log.push({ event: 'claim', d0, mdr, word });
    h.skip_call(r);
  }, 'EMULATOR-ONLY QM: while the owner byte is 2, a held arrow is claimed at the sendEvent wrapper (call skipped). Role: behaviour.');`;
s = s.slice(0, a) + hook + s.slice(end);
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
console.log('ok');
