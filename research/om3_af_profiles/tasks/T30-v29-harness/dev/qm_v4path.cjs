// T30 dev step: the link through the shared profile path (codec v4) in afon_hooks_qm.mjs (Opus, scratch).
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'afon_hooks_qm.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
rep("import { decode, encode } from 'file:///C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs';",
    "// T30: codec v4 (the position-link bit; v3 records decode with link false). T31 correction 3.\nimport { decode, encode } from './codec_v4.mjs';");
// load: the link comes from the record (Off without a profile, and for a v3 record)
rep("    const profile = decode(rec);\n    writeMirror71(mirrorOf(profile));\n    if (!profile) st.inited = false;",
    "    const profile = decode(rec);\n    writeMirror71(mirrorOf(profile));\n    if (!profile) st.inited = false;\n    qm.link = profile ? profile.link : false;\n    qm.cache = null;");
rep("    const row = { step: 'afon-load', why, cells, decoded: !!profile };",
    "    const row = { step: 'afon-load', why, cells, decoded: !!profile, version: profile ? profile.version : null, link: qm.link };");
// store: encode the current link with the profile
rep("    const profile = profileOf(Array.from(readBytes(EXT, 71)));\n    const bytes = encode(profile);",
    "    const profile = { ...profileOf(Array.from(readBytes(EXT, 71))), link: !!qm.link };\n    const bytes = encode(profile);");
rep("    const row = { step: 'afon-store', why, before, after };",
    "    const row = { step: 'afon-store', why, before, after, link: !!qm.link, version: 4 };");
// API: setLink for the future row setter (UI 0x3D70), and getLink for its getter
rep("    refresh, counts, enter, readByte, reads, bank, applyWriter, pressLog, qmLog: () => qm.log.slice(),",
    "    refresh, counts, enter, readByte, reads, bank, applyWriter, pressLog, qmLog: () => qm.log.slice(),\n" +
    "    // T30: the Position Link value (UI 0x3D70 row). setLink queues a store when persistence is armed.\n" +
    "    getLink: () => !!qm.link,\n" +
    "    setLink: (v) => { depthGuard('setLink'); const nv = !!v; const changed = nv !== !!qm.link; qm.link = nv; qm.cache = null; if (changed && persist.armed) persist.storeOwed = true; qm.log.push({ event: 'set-link', link: nv, changed }); return { link: nv, changed, storeOwed: persist.storeOwed }; },");
fs.writeFileSync(Q + 'afon_hooks_qm.mjs', s);
console.log('ok');
