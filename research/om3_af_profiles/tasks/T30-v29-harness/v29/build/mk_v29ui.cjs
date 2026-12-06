// Seventeenth step: the v29 UI observations (T41 decision, adopted reads), v29 sessions only.
// - q.ui.rows: the AF Button page's row ids from the firmware source table entry at 0x61529ce8 (pointer word at +4,
//   count halfword at +8, ids halfwords). Not a hook variable.
// - q.ui.chooser: the last chooser object seen at 0x611f7f6d (object = A1 + 4 - 0x28; an observe-only probe), its
//   parent UI (+0x998 -> +0x54), title id (+0x28 -> +2) and drawn help id (+0xca8).
// - q.ui.frame: the sha256 of the current frame words (the rendered highlight witness, compared with frames of the
//   same session; T41/T42 Sol: the rendered highlight is the Position Link witness).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'real_v25.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("    if (hooks && spec.v29 && typeof ctx.bindAfon === 'function') ctx.bindAfon(hooks);\n",
    "    if (hooks && spec.v29 && typeof ctx.bindAfon === 'function') ctx.bindAfon(hooks);\n"
  + "    // v25 (T41): the chooser object, observe-only, for the v29 UI reads\n"
  + "    if (spec.v29 && !v29Probe) { v29Probe = true; ctx.l.observe(ctx.native(0x611f7f6d), (_l, r) => { v29Chooser = (((r.a1 >>> 0) + 4) - 0x28) >>> 0; }, 'EMULATOR-ONLY v29 observation: the chooser object (T41). Role: observe.'); }\n");
rep("  let qmMark = 0;\n", "  let qmMark = 0;\n  let v29Chooser = 0;\n  let v29Probe = false;\n"
  + "  const u16 = (a) => { const b = ctx.l.sim.read(a >>> 0, 2); return b[0] | (b[1] << 8); };\n"
  + "  const u32 = (a) => ctx.l.sim.u32(a >>> 0) >>> 0;\n"
  + "  const v29Ui = () => {\n"
  + "    const ptr = u32(0x61529ce8 + 4), count = u16(0x61529ce8 + 8);\n"
  + "    const rows = count >= 1 && count <= 12 ? Array.from({ length: count }, (_, i) => u16(ptr + 2 * i)) : null;\n"
  + "    let chooser = null;\n"
  + "    if (v29Chooser) { try { const o = v29Chooser; chooser = { parentUi: u16(u32(o + 0x998) + 0x54), title: u16(u32(o + 0x28) + 2), help: u16(o + 0xca8) }; } catch { chooser = null; } }\n"
  + "    const view = ctx.screen();\n"
  + "    const frame = view && view.frame ? createHash('sha256').update(Buffer.from(Uint32Array.from(view.frame[2]).buffer)).digest('hex') : null;\n"
  + "    return { rows, chooser, frame, screen: ctx.s.screen() };\n"
  + "  };\n");
rep("          ...(spec.subjectFrom ? { c021:",
    "          ...(spec.subjectFrom ? { c021:");
rep("        },\n      })),\n    } : {}),\n",
    "        },\n        ui: v29Ui(),\n      })),\n    } : {}),\n");
fs.writeFileSync(B + 'real_v25.mjs', s);
console.log('ok');
