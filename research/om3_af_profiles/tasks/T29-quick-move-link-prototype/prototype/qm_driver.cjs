// Builds qm_v1.mjs (the quick-move prototype driver) from the T28 r2 driver copy. Opus, scratch only.
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let s = fs.readFileSync(Q + 'qm_v1.mjs', 'utf8').split('\r\n').join('\n');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 70)); s = s.replace(a, b); };
rep("// T28 correction round. Passthrough observers only. Does not modify OM-Emu, the harness, or ref.",
  "// QM prototype driver (Opus, scratch): the T28 r2 driver with afon_hooks_v14 redirected to afon_hooks_qm.mjs.");
rep("        const rewritten = rewriteRef(url);",
  "        if (url.toLowerCase().endsWith('/afon_hooks_v14.mjs')) return nextResolve(QM_HOOK, context);\n        const rewritten = rewriteRef(url);");
rep("registerHooks({", "const QM_HOOK = pathToFileURL(resolve('work/scripts/afon_hooks_qm.mjs')).href;\nregisterHooks({");
rep("if (!KINDS.has(which) || !/^\\d\\d$/.test(capId || '')) {", "if (!KINDS.has(which) || !/^q\\d\\d$/.test(capId || '')) {");
rep("const OUT = resolve('work/out/r2');", "const OUT = resolve('work/out/qm');");
// new candidate body
const a = s.indexOf('async function candBody(ctx, outDir) {');
const b = s.indexOf('\nconst boot = bootOf();');
if (a < 0 || b < 0) throw new Error('body anchors');
const body = `async function candBody(ctx, outDir) {
  const mirror = new Array(71).fill(0xff);
  const put = (bank, pos) => { const o = 0x0a + 2 * bank; mirror[o] = pos & 0xff; mirror[o + 1] = (pos >> 8) & 0xff; };
  mirror[0] = 1; mirror[2] = 1; mirror[4] = 1;
  put(0, 400); put(2, 400); put(4, 400);
  mirror[0x08] = 0; mirror[0x20] = 0;
  mirror[0x22] = 400 & 0xff; mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({ op: 'mirror-seed', address: '0xa031eeb0 (+alias)', bytes: 71, value: 'Single, position 400 at banks 0, 2, 4 and 0x22', reason: 'QM prototype: AF-ON point to move.' });
  const pos = (row) => row.consumer[0] | (row.consumer[1] << 8);
  const mpos = () => { const m = ctx.l.sim.read(MIRROR, 71); return m[0x0a] | (m[0x0b] << 8); };
  const steps = [];
  const note = (id, row) => { const e = { id, consumer: pos(row), mirror0: mpos(), live: row.live, owner: row.owner, screen: row.gui && row.gui.screen }; steps.push(e); stdout('QM ' + JSON.stringify(e) + '\\n'); return e; };
  await home(ctx, 'pre-afon');
  note('boot', sample(ctx, 'boot'));
  await ctx.gate.perform({ id: 'afon-down', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  note('afon-down', sample(ctx, 'afon-held'));
  shot(ctx, 'afon-held');
  for (const key of ['right', 'right', 'down', 'up', 'left', 'left', 'left', 'left', 'left', 'left', 'left']) {
    const row = await press(ctx, 'held-' + key + '-' + steps.length, key);
    note('held-' + key, row.after);
  }
  shot(ctx, 'after-moves');
  await ctx.gate.perform({ id: 'afon-up', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  note('afon-up', sample(ctx, 'afon-up'));
  await home(ctx, 'pre-afon2');
  await ctx.gate.perform({ id: 'afon-down2', action: 'key', key: 'afon', dir: 'down', idleMs: 200 });
  note('afon-down2', sample(ctx, 'afon-held2'));
  shot(ctx, 'afon-held2');
  await ctx.gate.perform({ id: 'afon-up2', action: 'key', key: 'afon', dir: 'up', idleMs: 300 });
  note('afon-up2', sample(ctx, 'afon-up2'));
  await home(ctx, 'pre-free');
  const free = await press(ctx, 'free-right', 'right');
  note('free-right', free.after);
  shot(ctx, 'free-right');
  writeFileSync(join(outDir, 'qm-steps.json'), JSON.stringify(steps, null, 2) + '\\n');
}
`;
s = s.slice(0, a) + body + s.slice(b);
fs.writeFileSync(Q + 'qm_v1.mjs', s);
console.log('ok');
