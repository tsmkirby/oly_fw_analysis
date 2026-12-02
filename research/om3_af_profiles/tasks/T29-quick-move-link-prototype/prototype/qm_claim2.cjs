// QM prototype r4: claim at the two CALL sites of the sendEvent wrapper (Opus, scratch only).
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const a = s.indexOf('  const QM_SITES = new Set([0x61081e48, 0x61081e60]);');
const tail = "  }, 'EMULATOR-ONLY QM: while the owner byte is 2, a held arrow is claimed at the sendEvent wrapper (call skipped). Role: behaviour.');";
const b = s.indexOf(tail);
if (a < 0 || b < 0) throw new Error('anchors');
const hook = `  // r4: the claim is made at the two CALL sites 0x61081e41 and 0x61081e59 (returns 0x61081e48, 0x61081e60).
  const QM_CALLS = [[0x61081e41, true], [0x61081e59, false]];
  const QM_CODES = new Set(Object.keys(QM_DIR).flatMap((k) => [Number(k), Number(k) + 1]));
  for (const [site, first] of QM_CALLS) {
    l.hook(ctx.native(site), (h, r) => {
      const d0 = r.d0 >>> 0;
      if (readByte(OWNER) !== 2 || readByte(MODE) === 1 || !QM_CODES.has(d0)) { l.passthrough(r); return; }
      const word = l.sim.u32(r.a1 >>> 0) >>> 0;
      if (first && QM_DIR[d0]) qm.pending.push({ d0, dir: QM_DIR[d0], word, t: l.lab_time() });
      qm.log.push({ event: 'claim', d0, site, word });
      h.skip_call(r);
    }, 'EMULATOR-ONLY QM: while the owner byte is 2, a held arrow is claimed at the sendEvent wrapper call (skipped). Role: behaviour.');
  }`;
s = s.slice(0, a) + hook + s.slice(b + tail.length);
s = s.replace("  const QM_WRAP = 0x610c7fa9;\n", "");
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
console.log('ok');
