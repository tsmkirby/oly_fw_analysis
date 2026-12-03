// qm_row_v2.mjs: the row driver against afon_hooks_v15 / session_v6 with explicit wiring (Opus, T35 A3 check).
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
const V = 'file:///C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/v29/';
let d = fs.readFileSync(Q + 'qm_row_v1.mjs', 'utf8');
const rep = (a, b, all) => { const n = d.split(a).length - 1; if (all ? n < 1 : n !== 1) throw new Error('anchor x' + n + ': ' + a.slice(0, 80)); d = all ? d.split(a).join(b) : d.replace(a, b); };
rep("process.env.QM_LINKROW = '1';\n", '');
rep("      if (url && url.toLowerCase().endsWith('/afon_hooks_v14.mjs')) return nextResolve(pathToFileURL(resolve('work/scripts/afon_hooks_qm.mjs')).href, context);",
    `      if (url && url.toLowerCase().endsWith('/afon_hooks_v14.mjs')) return nextResolve('${V}afon_hooks_v15.mjs', context);`);
rep("const { runZone } = await import(pathToFileURL(resolve('work/scripts/session_v6dev.mjs')).href);",
    `const { runZone } = await import('${V}session_v6.mjs');`);
rep("const codec4 = await import(pathToFileURL(resolve('work/scripts/codec_v4.mjs')).href);", `const codec4 = await import('${V}codec_v4.mjs');`);
rep("  candidate: true,\n", "  candidate: true,\n  linkRow: true,\n");
rep("    const afon = installCombined(ctx, modelMod, menuMod, {});\n    globalThis.__afonApi = afon;\n",
    "    const afon = installCombined(ctx, modelMod, menuMod, { testHooks: true });\n    ctx.bindAfon(afon);\n");
rep("(globalThis.__linkRowLog || [])", "ctx.linkRowLog()", true);
rep("globalThis.__linkRowLog || []", "ctx.linkRowLog()", true);
fs.writeFileSync(Q + 'qm_row_v2.mjs', d);
console.log('ok');
