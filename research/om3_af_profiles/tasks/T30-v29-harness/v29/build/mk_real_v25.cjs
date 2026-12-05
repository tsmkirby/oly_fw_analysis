// real_v25 from the sealed real_v24 (Opus, v29 build; PLAN v2 "Construction" and "Wiring").
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'real_v24.mjs', 'utf8').split('\r\n').join('\n');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, b); };
s = '// real_v25 (v29, Opus 2026-12-05; tasks/T38-v29-plan-check/decision.md, T30 v29/PLAN.md v2): afon_hooks_v15 and\n'
  + '// session_v6, imported relatively. A v29 session (spec.v29) passes its validated row options to runZone, binds the\n'
  + '// combined hook API with ctx.bindAfon right after installCombined, and exposes observe.qmMark/qmRec: the hook\'s\n'
  + '// qm.log entries since the mark and the named cells 0x5871[0..1], 0x8b54[1338], 0x2c[0], 0x3b69[0]. A session\n'
  + '// without spec.v29 gets no qmRec and no extra getter calls, so the T15 sessions run exactly as under real_v24.\n'
  + '// The test-only hook API (opts.testHooks) is never passed here. Otherwise real_v24.\n' + s;
rep("import { installCombined, readGetter, setKey, writeMirrorBytes, writeMode } from './afon_hooks_v14.mjs';",
    "import { installCombined, readGetter, setKey, writeMirrorBytes, writeMode } from './afon_hooks_v15.mjs';");
rep("import { GETTER } from './afon_hooks_v14.mjs';", "import { GETTER } from './afon_hooks_v15.mjs';");
rep("import { runZone } from './session_v5.mjs';", "import { runZone } from './session_v6.mjs';");
// validated row options
rep("export const CONSTRUCTION = { attachPose, installCombined, installRefresh, captureState };",
    "export const CONSTRUCTION = { attachPose, installCombined, installRefresh, captureState };\n"
  + "// v25: the v29 row options. Only these keys, with these types; anything else refuses the session.\n"
  + "export const LINK_TEXT_KEYS = ['label', 'help'];\n"
  + "export function rowOptions(spec) {\n"
  + "  if (!spec.v29) return {};\n"
  + "  const out = { linkRow: spec.linkRow === true };\n"
  + "  if (spec.linkRow !== undefined && typeof spec.linkRow !== 'boolean') throw new Error(spec.id + ': linkRow must be boolean');\n"
  + "  if (spec.linkText !== undefined) {\n"
  + "    const t = spec.linkText;\n"
  + "    if (!t || typeof t !== 'object' || Object.keys(t).some((k) => !LINK_TEXT_KEYS.includes(k)) || LINK_TEXT_KEYS.some((k) => typeof t[k] !== 'string' || !t[k].length)) throw new Error(spec.id + ': linkText must be { label, help } strings');\n"
  + "    out.linkText = { label: t.label, help: t.help };\n"
  + "  }\n"
  + "  if (spec.linkMap !== undefined) {\n"
  + "    if (!Number.isInteger(spec.linkMap) || spec.linkMap < 0 || spec.linkMap > 0xffff) throw new Error(spec.id + ': linkMap must be an integer 0..0xffff');\n"
  + "    out.linkMap = spec.linkMap;\n"
  + "  }\n"
  + "  if (out.linkText && !out.linkRow) throw new Error(spec.id + ': linkText without linkRow');\n"
  + "  return out;\n"
  + "}");
rep("        saveWitness: !!spec.persist,\n",
    "        saveWitness: !!spec.persist,\n        ...rowOptions(spec),\n");
rep("    hooks = plan.hook ? deps.installCombined(ctx, modelMod, menuMod, hookOpts) : null;\n  };",
    "    hooks = plan.hook ? deps.installCombined(ctx, modelMod, menuMod, hookOpts) : null;\n"
  + "    // v25: the late-bound API for the Position Link row (session_v6), bound before the body runs\n"
  + "    if (hooks && spec.v29 && typeof ctx.bindAfon === 'function') ctx.bindAfon(hooks);\n"
  + "  };");
rep("    shot: (name) => ctx.shot(name),\n",
    "    shot: (name) => ctx.shot(name),\n"
  + "    // v25: v29 evidence (exec_v23 writes it to qmrec.jsonl). Defined only for a v29 session.\n"
  + "    ...(spec.v29 ? {\n"
  + "      qmMark: () => { qmMark = hooks && hooks.qmLog ? hooks.qmLog().length : 0; },\n"
  + "      qmRec: () => assertRead(() => ({\n"
  + "        qm: hooks && hooks.qmLog ? hooks.qmLog().slice(qmMark) : null,\n"
  + "        cells: {\n"
  + "          live5871: [readGetter(ctx, 0x5871, 0), readGetter(ctx, 0x5871, 1)],\n"
  + "          work1338: readGetterWord(ctx, 0x8b54, 1338),\n"
  + "          c2c: readGetter(ctx, 0x2c, 0),\n"
  + "          c3b69: readGetter(ctx, 0x3b69, 0),\n"
  + "        },\n"
  + "      })),\n"
  + "    } : {}),\n");
rep("  const observe = {\n", "  let qmMark = 0;\n  const observe = {\n");
fs.writeFileSync(B + 'real_v25.mjs', s);
console.log('ok');
