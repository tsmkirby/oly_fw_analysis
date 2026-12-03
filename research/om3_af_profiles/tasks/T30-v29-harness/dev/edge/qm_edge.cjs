// T30 dev: hold-boundary release cases for quick move (edgeBody in qm_v1.mjs, selected by QM_EDGE=1). Opus, scratch.
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
let d = fs.readFileSync(Q + 'qm_v1.mjs', 'utf8');
const rd = (a, b) => { if (d.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); d = d.replace(a, b); };
rd("const LINK = process.env.QM_LINK === '1';",
`async function edgeBody(ctx, outDir) {
  const mirror = new Array(71).fill(0xff);
  const put = (bank, pos) => { const o = 0x0a + 2 * bank; mirror[o] = pos & 0xff; mirror[o + 1] = (pos >> 8) & 0xff; };
  mirror[0] = 1; mirror[2] = 1; mirror[4] = 1; put(0, 400); put(2, 400); put(4, 400);
  mirror[0x08] = 0; mirror[0x20] = 0; mirror[0x22] = 400 & 0xff; mirror[0x23] = (400 >> 8) & 0xff;
  writeMirrorBytes(ctx, mirror);
  trialWrites.push({ op: 'mirror-seed', address: '0xa031eeb0 (+alias)', bytes: 71, value: 'Single, own point 400', reason: 'QM edge-case test.' });
  const pos = (row) => row.consumer[0] | (row.consumer[1] << 8);
  const mpos = () => { const m = ctx.l.sim.read(MIRROR, 71); return m[0x0a] | (m[0x0b] << 8); };
  const steps = [];
  const note = (id) => { const row = sample(ctx, id); const e = { id, consumer: pos(row), mirror0: mpos(), live: row.live, owner: row.owner, screen: row.gui && row.gui.screen, gui: row.gui && row.gui.name }; steps.push(e); stdout('QM ' + JSON.stringify(e) + '\\n'); return e; };
  const k = async (key, dir, idleMs = 120) => { await ctx.gate.perform({ id: key + '-' + dir + '-' + steps.length, action: 'key', key, dir, idleMs }); };
  await home(ctx, 'pre'); note('boot');
  // (a) AF-ON down, Right down, AF-ON up, Right up (the release is no longer claimed)
  await k('afon', 'down', 200); note('a-afon-down');
  await k('right', 'down'); note('a-right-down');
  await k('afon', 'up', 300); note('a-afon-up');
  await k('right', 'up', 300); note('a-right-up');
  shot(ctx, 'a-end');
  await home(ctx, 'mid'); note('a-home');
  // (b) Right down free, AF-ON down, Right up (claimed without its press), AF-ON up
  await k('right', 'down'); note('b-right-down');
  await k('afon', 'down', 200); note('b-afon-down');
  await k('right', 'up', 300); note('b-right-up');
  await k('afon', 'up', 300); note('b-afon-up');
  shot(ctx, 'b-end');
  await home(ctx, 'end'); note('b-home');
  // after both: a normal held move and a free move still behave
  await k('afon', 'down', 200); await k('right', 'down'); await k('right', 'up', 300); note('c-held-right'); await k('afon', 'up', 300); note('c-afon-up');
  await home(ctx, 'pre-free'); await k('right', 'down'); await k('right', 'up', 300); note('c-free-right');
  writeFileSync(join(outDir, 'qm-steps.json'), JSON.stringify(steps, null, 2) + '\\n');
}
const LINK = process.env.QM_LINK === '1';`);
rd("body: which === 'stock' ? stockBody : (LINK ? linkBody : candBody) });",
   "body: which === 'stock' ? stockBody : (process.env.QM_EDGE === '1' ? edgeBody : (LINK ? linkBody : candBody)) });");
fs.writeFileSync(Q + 'qm_v1.mjs', d);
console.log('ok');
