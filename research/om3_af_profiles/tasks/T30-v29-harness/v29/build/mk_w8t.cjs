// W8 tests: stored with the hook's store record; the chooser-on-screen, cache-sequence, bankMatch and cells-shape
// negatives; a commit refused through gate_v17 before any delivery.
const fs = require('fs');
const f = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/test_v30.mjs';
let s = fs.readFileSync(f, 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("  const check = { kind: 'stored', link: true, legacy: { mirror: seed } };\n  assert((await judge(check, b, a(seed, true), {})).length === 0, 'positive failed');",
    "  const check = { kind: 'stored', link: true, legacy: { mirror: seed } };\n"
  + "  const rec = (m, link) => ({ stores: [{ why: 't', link, version: 4, after: a(m, link).cells5b82 }] });\n"
  + "  assert((await judge(check, b, a(seed, true), rec(seed, true))).length === 0, 'positive failed: ' + (await judge(check, b, a(seed, true), rec(seed, true))).join('; '));\n"
  + "  assert((await judge(check, b, a(seed, true), {})).length > 0, 'a store without the hook store record passed');\n"
  + "  assert((await judge(check, b, a(seed, true), { stores: [...rec(seed, true).stores, ...rec(seed, true).stores] })).length > 0, 'two store records passed');\n"
  + "  assert((await judge(check, b, a(seed, true), rec(seed, false))).length > 0, 'a store record with the wrong link passed');");
rep("let failed = 0;",
`t('W8: chooser on screen, exact cache sequence, bankMatch publication, cells shapes, and a commit refused through gate_v17', async () => {
  const qa = { ui: { chooser: { parentUi: 0x3d70, title: 0x12f0, help: 0x12f1 }, pick: null } };
  assert((await judge({ kind: 'chooser', title: 0x12f0 }, {}, {}, qa)).length > 0, 'a chooser check with no chooser on screen passed');
  const half = { k88b2: [330], k5962: [330, 526, 526, 526, 526, 526], k84d1: [3] };
  const m = mir(400);
  const R = await import(H('relations_v29_v1.mjs'));
  const tgt = R.consumerOfMirror(m, 330, 0);
  const before = { half, mirror71: m, target: tgt }, after = { half, mirror71: m, target: tgt };
  const lp = { kind: 'linkPub', standard: { kind: 3, pos: 330 }, own: { pos: 400 } };
  assert((await judge(lp, before, after, { qm: [{ event: 'link-cache', kind: 3, pos: 330 }] })).length === 0, 'linkPub positive: ' + (await judge(lp, before, after, { qm: [{ event: 'link-cache', kind: 3, pos: 330 }] })).join('; '));
  assert((await judge(lp, before, after, { qm: [{ event: 'link-cache', kind: 3, pos: 330 }, { event: 'link-cache', kind: 3, pos: 330 }] })).length > 0, 'two cache events passed');
  assert((await judge({ ...lp, negate: true }, before, after, {})).length > 0, 'a missing event array passed the negated form');
  const kb = { half: { k5962: [526, 526, 526, 526, 526, 526] } }, ka = { half: { k5962: [526, 526, 526, 526, 529, 526] } };
  const ev = { event: 'move', bank: 4, from: 595, to: 599 };
  const b4 = { mirror71: mir(595, 4) }, a4 = { mirror71: mir(599, 4), target: [599 & 255, 599 >> 8, 0, 0, 0, 0, 0, 0, 0, 0] };
  const bm = { kind: 'bankMatch', refBefore: { session: 's', op: 'b' }, refAfter: { session: 's', op: 'a' } };
  assert((await judge(bm, b4, a4, { qm: [ev] }, { 's:b': kb, 's:a': ka })).length === 0, 'bankMatch positive');
  assert((await judge(bm, b4, a4, { qm: [ev, { event: 'move-linked' }] }, { 's:b': kb, 's:a': ka })).length > 0, 'a concurrent linked move passed');
  assert((await judge(bm, b4, { ...a4, target: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }, { qm: [ev] }, { 's:b': kb, 's:a': ka })).length > 0, 'an unpublished candidate bank passed');
  for (const bad of [{ work1338: 'x' }, { live5871: [3] }, { pub: {} }, { nope: 1 }]) assert(R.v29Schema({ kind: 'cells', want: bad }).length > 0, 'cells shape accepted: ' + JSON.stringify(bad));
  const G = await import(H('gate_v17.mjs'));
  let delivered = 0;
  const deliver = new Proxy({}, { get: () => () => { delivered += 1; } });
  const deps = { presence: () => ({ ok: false, problems: ['identity row absent'] }), capture: () => ({}), frame: () => null, idle() {}, identityNow: () => null, requireFrame: () => false };
  const gate = G.createGate('s', deliver, deps);
  let refused = null;
  try { await gate.perform({ id: 'x-ok-down', action: 'key', key: 'ok', dir: 'down', idleMs: 0 }); } catch (e) { refused = String(e.message); }
  assert(refused && refused.includes('refused before delivery') && delivered === 0, 'the commit was not refused before delivery: ' + refused + ' delivered ' + delivered);
});

let failed = 0;`);
fs.writeFileSync(f, s);
console.log('ok');
