// T30 dev: pair claimed releases with claimed presses (Opus, scratch). A release is claimed only when its press was
// claimed (at that call site), whatever the owner byte is at release time; otherwise it passes to stock.
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const a = "      const d0 = r.d0 >>> 0;\n      if (readByte(OWNER) !== 2 || readByte(MODE) === 1 || !QM_CODES.has(d0)) { l.passthrough(r); return; }\n";
if (s.split(a).length !== 2) throw new Error('anchor');
s = s.replace(a, `      const d0 = r.d0 >>> 0;
      if (!QM_CODES.has(d0)) { l.passthrough(r); return; }
      const isPress = !!QM_DIR[d0];
      const key = site + ':' + (isPress ? d0 : d0 - 1);
      if (isPress) {
        if (readByte(OWNER) !== 2 || readByte(MODE) === 1) { l.passthrough(r); return; }
        qm.claimedDown.add(key);
      } else {
        // a release is ours only if its press was ours (T30: a claimed orphan release left stock's key held)
        if (!qm.claimedDown.has(key)) { l.passthrough(r); return; }
        qm.claimedDown.delete(key);
      }
`);
const b = "      const claim = { event: 'claim', site, d0, word, owner: 2, mode: readByte(MODE), bank: bq, queued: !!(first && QM_DIR[d0]) };";
if (s.split(b).length !== 2) throw new Error('anchor b');
s = s.replace(b, "      const claim = { event: 'claim', site, d0, word, owner: readByte(OWNER), mode: readByte(MODE), bank: bq, queued: !!(first && QM_DIR[d0]), kind: isPress ? 'press' : 'release' };");
const c = "  const qm = { pending: [], log: [], link:";
if (s.split(c).length !== 2) throw new Error('anchor c');
s = s.replace(c, "  const qm = { pending: [], claimedDown: new Set(), log: [], link:");
s = s.replace("'EMULATOR-ONLY QM: while the owner byte is 2, a held arrow is claimed at the sendEvent wrapper call (skipped). Role: behaviour.'",
  "'EMULATOR-ONLY QM: a held arrow press (owner 2) and its own release are claimed at the sendEvent wrapper call (skipped). Role: behaviour.'");
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
console.log('ok');
