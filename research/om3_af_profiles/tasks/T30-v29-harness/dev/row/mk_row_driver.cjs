// Builds qm_row_v1.mjs from T31's t31.mjs: the Position Link row test (Opus, T30 dev, scratch).
const fs = require('fs');
const T31 = 'C:/Dev/OM3-research/tasks/T31-link-menu-row/run-20261202-172509/work/scripts/t31.mjs';
const OUT = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/qm_row_v1.mjs';
let s = fs.readFileSync(T31, 'utf8').split('\r\n').join('\n');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
rep('// T31 candidate page 27. One emulator session.', '// T30 dev (Opus): the Position Link row on page 27, with the QM hook and session_v6dev. EMULATOR-ONLY.');
rep("process.env.OM_EMU_NVRAM = 'off';", "process.env.OM_EMU_NVRAM = 'off';\nprocess.env.QM_LINKROW = '1';");
rep("      if (url && url.toLowerCase().startsWith(fromUrl.toLowerCase())) return nextResolve(toUrl + url.slice(fromUrl.length), context);",
    "      if (url && url.toLowerCase().endsWith('/afon_hooks_v14.mjs')) return nextResolve(pathToFileURL(resolve('work/scripts/afon_hooks_qm.mjs')).href, context);\n      if (url && url.toLowerCase().startsWith(fromUrl.toLowerCase())) return nextResolve(toUrl + url.slice(fromUrl.length), context);");
rep("const { runZone } = await import(pathToFileURL(resolve(harness, 'session_v5.mjs')).href);",
    "const { runZone } = await import(pathToFileURL(resolve('work/scripts/session_v6dev.mjs')).href);\nconst codec4 = await import(pathToFileURL(resolve('work/scripts/codec_v4.mjs')).href);");
rep("const outDir = resolve('work/out/screens');", "const outDir = resolve('work/out/row/' + id);");
rep("const cmdDir = resolve('work/out/cmd');", "const cmdDir = resolve('work/out/row/cmd');");
rep("    installCombined(ctx, modelMod, menuMod, {});\n", "    const afon = installCombined(ctx, modelMod, menuMod, {});\n    globalThis.__afonApi = afon;\n");
// arm persistence after the bring-up
rep("    const brought = ctx.bringUp();\n", "    const brought = ctx.bringUp();\n    let armed = null; try { armed = afon.load(); } catch (e) { armed = { error: String(e && e.message || e) }; }\n    note('persist-armed', { label: 'EMULATOR-ONLY T30: persistence armed (load). Role: test setup.', armed, link: afon.getLink(), persist: afon.persistState() });\n");
// replace the T31 downs/probes tail with the row test
const a = s.indexOf("    const highlights = [];");
const b = s.indexOf("    writeFileSync(resolve('work/out/page27-obs.json')");
if (a < 0 || b < 0) throw new Error('tail anchors');
const tail = `    const look = (tag) => { const v = ctx.screen(); const r = { tag, highlight: v.highlight, texts: v.texts, link: afon.getLink(), log: (globalThis.__linkRowLog || []).slice(-4) }; note('row-' + tag, r); return r; };
    const steps = [];
    for (let i = 0; i < 3; i++) { ctx.press('down'); steps.push(look('down-' + (i + 1))); }
    ctx.shot('row-on-link');
    ctx.press('ok'); steps.push(look('ok-open')); ctx.shot('chooser');
    ctx.press('down'); steps.push(look('chooser-down'));
    ctx.press('ok'); steps.push(look('ok-confirm')); ctx.shot('after-confirm');
    ctx.idle(400);
    const ps = afon.persistState();
    const rec = ps.lastRecord ? Uint8Array.from(ps.lastRecord) : null;
    const dec = rec ? codec4.decode(rec) : null;
    note('row-result', { label: 'EMULATOR-ONLY T30 Position Link row result. Role: behaviour.', link: afon.getLink(), persist: ps,
      decoded: dec ? { version: dec.version, link: dec.link } : null, linkLog: globalThis.__linkRowLog || [], qmLog: afon.qmLog() });
    console.log('ROW ' + JSON.stringify({ steps: steps.map((x) => [x.tag, x.highlight, x.link]), link: afon.getLink(), stores: ps.stores, storeOwed: ps.storeOwed, decoded: dec ? { version: dec.version, link: dec.link } : null, linkLog: (globalThis.__linkRowLog || []).length }));
    return;
`;
s = s.slice(0, a) + tail + s.slice(b).replace(/^[\s\S]*?\n  \},?\n/, (m) => m);
fs.writeFileSync(OUT, s);
console.log('ok');
