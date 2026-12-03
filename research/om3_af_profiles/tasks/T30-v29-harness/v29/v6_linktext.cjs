// session_v6: the owner's Position Link text by runtime substitution at GetString (T36 route), opts.linkText. Opus.
const fs = require('fs');
const F = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/v29/session_v6.mjs';
let s = fs.readFileSync(F, 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
// 1. the strings, the private ids, and the label/help ids on the row
rep("r3.writeUInt16LE((opts.linkLabel ?? 0x122b) & 0xffff, 6);",
    "r3.writeUInt16LE((opts.linkText ? TEXT_LABEL : (opts.linkLabel ?? 0x122b)) & 0xffff, 6);");
rep("        l.sim.write(LR.HELP, opts.linkHelp ? Buffer.from(opts.linkHelp) : rd(0x61575c50, 24));",
`        if (opts.linkText) {
          // T36 route: UTF-16LE strings (16-bit NUL) in the section-10 tail gap, answered by the GetString hook for two
          // private ids above the table's last id 0x12ef. Help records: the donor's, with the text id replaced.
          const enc = (t) => Buffer.concat([Buffer.from(String(t), 'utf16le'), Buffer.alloc(2)]);
          const lab = enc(opts.linkText.label), hlp = enc(opts.linkText.help);
          l.sim.write(TEXT_AT, lab); l.sim.write(TEXT_AT + lab.length, hlp);
          textPtr.set(TEXT_LABEL, TEXT_AT); textPtr.set(TEXT_HELP, TEXT_AT + lab.length);
          const help = rd(0x61575c50, 24); help.writeUInt16LE(TEXT_HELP, 6); help.writeUInt16LE(TEXT_HELP, 18);
          l.sim.write(LR.HELP, help);
        } else {
          l.sim.write(LR.HELP, opts.linkHelp ? Buffer.from(opts.linkHelp) : rd(0x61575c50, 24));
        }`);
// 2. constants and the GetString hook, declared with the late holder
rep("    const late = { api: null, log: [] }; // T35 A3: the combined hook API, bound by the driver with ctx.bindAfon",
`    const late = { api: null, log: [] }; // T35 A3: the combined hook API, bound by the driver with ctx.bindAfon
    // T36: GetString FUN_610f56a6 returns (&DAT_603794a0)[slot][id]; private ids above 0x12ef are answered here.
    const GET_STRING = 0x610f56a6, TEXT_AT = 0x61aa4800, TEXT_LABEL = 0x12f0, TEXT_HELP = 0x12f1;
    const textPtr = new Map(); const stringLog = [];
    if (candidate && opts.linkRow && opts.linkText) {
      l.hook(native(GET_STRING), (h, r) => {
        const id = r.d0 & 0xffff;
        if (stringLog.length < 400) stringLog.push(id);
        const p = textPtr.get(id);
        if (p !== undefined) { h.finish(r, { d0: p }); return; }
        l.passthrough(r);
      }, 'EMULATOR-ONLY T36: GetString answers the two private Position Link text ids from the section-10 gap');
    }`);
rep("      bindAfon: (api) => { late.api = api; }, linkRowLog: () => late.log.slice(),",
    "      bindAfon: (api) => { late.api = api; }, linkRowLog: () => late.log.slice(), stringLog: () => stringLog.slice(),");
fs.writeFileSync(F, s);
// driver: pass the owner's text
const D = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/qm_row_v2.mjs';
let d = fs.readFileSync(D, 'utf8');
if (d.split("  linkRow: true,\n").length !== 2) throw new Error('driver anchor');
d = d.replace("  linkRow: true,\n", "  linkRow: true,\n  linkText: process.env.QM_TEXT === '0' ? undefined : { label: 'AF-ON Position Link', help: 'Use the AF target position for AF-ON. AF-ON keeps its own target mode.' },\n");
d = d.replace("    console.log('ROW ' + JSON.stringify({", "    console.log('STRINGS ' + JSON.stringify([...new Set(ctx.stringLog().map((x) => x.toString(16)))]));\n    console.log('ROW ' + JSON.stringify({");
fs.writeFileSync(D, d);
console.log('ok');
