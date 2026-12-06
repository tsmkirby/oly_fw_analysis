// test_v30 (v29, Opus 2026-12-06): unit and boundary tests for the v29 additions. NOT EMULATOR EVIDENCE.
// Run from the workspace root: node work/harness/test_v30.mjs
// - The three quick-move drop paths (hold-ended, earlier-hold, record-reloaded), which key delivery cannot produce
//   (T40 decision 2), through the production settle wrapper of afon_hooks_v15 in a controlled lab.
// - grid_v29 arithmetic; the v29 fixtures (v3 seed, factory mirror) recomputed from independent sources.
// - Every v29Check kind on a positive case and on negative cases (missing event, wrong axis, wrong bank, title leakage,
//   no store, wrong highlight, wrong rows).
// - plan_v16 validation of the v29 vocabulary (malformed ops refused).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const WS = process.cwd();
const H = (f) => pathToFileURL(path.join(WS, 'work', 'harness', f)).href;
const tests = [];
const t = (name, fn) => tests.push({ name, fn });
const assert = (c, m) => { if (!c) throw new Error(m); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- a controlled lab for afon_hooks_v15 (as test_v29's persistLab, on the v15 module) ----
async function qmLab() {
  const hooksMod = await import(H('afon_hooks_v15.mjs'));
  const menu = await import(pathToFileURL(path.join(WS, 'om-emu', 'emu', 'src', 'lab', 'menu.mjs')).href);
  const mem = new Map();
  const read = (a, n) => { const b = Buffer.alloc(n); for (let i = 0; i < n; i++) { const v = mem.get((a + i) >>> 0); b[i] = v === undefined ? 0 : v; } return b; };
  const write = (a, buf) => { for (let i = 0; i < buf.length; i++) mem.set((a + i) >>> 0, buf[i]); };
  const cells = Array.from({ length: 16 }, (_, i) => ([5, 12, 13].includes(i) ? 0x0c80 : 0));
  const HH = { cur: null, finish(_rr, val = {}) { this.cur.result = val.d0 == null ? 0 : val.d0; }, skip_call(rr) { this.cur.result = rr.d0; } };
  const l = {
    hooks: new Map(),
    lab_time: () => 0,
    sim: { read, write, u32: (a) => read(a, 4).readUInt32LE(0), registers: () => ({}), reset() {}, m: { setWatchpoints() {} } },
    hook(addr, stub, name = null, pass = false) { this.hooks.set(addr >>> 0, [stub, name, pass]); },
    hook_rt(addr, stub, name, pass = false) { this.hooks.set(addr >>> 0, [stub, name, pass]); },
    wrap(addr, make) { const prev = this.hooks.get(addr >>> 0); this.hooks.set(addr >>> 0, [make(prev ? prev[0] : () => {}), 'wrapped', false]); },
    observe: menu.MenuLab.prototype.observe,
    passthrough() {},
    state: () => 0,
    call(addr, regs) {
      const e = this.hooks.get(addr >>> 0);
      const frame = { result: null };
      const prev = HH.cur; HH.cur = frame;
      if (e) e[0](HH, { mdr: 0xa2100007, ...regs });
      HH.cur = prev;
      if (frame.result !== null) return { d0: frame.result };
      if ((addr >>> 0) === 0x60063380) return { d0: (regs.d0 & 0xffff) === 0x5b82 ? cells[regs.d1 & 0xffff] : 0 };
      if ((addr >>> 0) === 0x60063431) { if ((regs.d0 & 0xffff) === 0x5b82) cells[regs.d1 & 0xffff] = regs.a1 & 0xffff; return { d0: 0 }; }
      return { d0: 0 };
    },
  };
  const s = { key() {}, dial_input() {}, settle() {}, camapp: { pump() {} } };
  const ctx = { l, s, native: (x) => x, emit() {}, readOwn: () => Array(48).fill(0), cbDepth: 0 };
  const hooks = hooksMod.installCombined(ctx, { fact: (_k, d) => (d === undefined ? null : d) }, { STATE_LOG: 0x60aa0000 }, {});
  const OWNER = 0xa031ed04, MODE = 0xa031eef7;
  const setOwner = (v) => write(OWNER, Buffer.from([v]));
  const setMirror = (bytes) => { write(0xa031eeb0, Buffer.from(bytes)); write(0x6031eeb0, Buffer.from(bytes)); };
  const mirror = () => Array.from(read(0xa031eeb0, 71));
  const A1 = 0x62f00000; write(A1, Buffer.from([1, 0, 0, 0])); // the held-arrow argument word (*A1 == 1)
  const call = (addr, regs) => { const frame = { result: null }; HH.cur = frame; l.hooks.get(addr >>> 0)[0](HH, regs); HH.cur = null; return frame.result; };
  const claim = (code) => { call(0x61081e41, { d0: code, a1: A1 }); call(0x61081e59, { d0: code, a1: A1 }); };
  // the AF-ON press path observers: entry with the owner at 2, then the return with the owner left 2 (the hold ended)
  const holdEnds = () => { call(0x60a8f2be, { d0: 0 }); setOwner(0); call(0x60a8f647, {}); };
  write(MODE, Buffer.from([0]));
  return { hooksMod, hooks, ctx, cells, setOwner, setMirror, mirror, claim, holdEnds, settle: () => ctx.s.settle('t'), write, read };
}
const RIGHT = 0x1000016, LEFT = 0x1000012;
const qmEvents = (L, kind) => L.hooks.qmLog().filter((e) => e.event === kind);

t('drop: a press queued while held and the hold ended before its settle is dropped (hold-ended), no move', async () => {
  const P = await import(H('plan_v16.mjs'));
  const L = await qmLab();
  const seed = P.v29Mirror(7, 400, P.V29_STEPS);
  L.setMirror(seed); L.setOwner(2);
  L.claim(RIGHT);
  L.setOwner(0);
  L.settle();
  const drops = qmEvents(L, 'drop');
  assert(drops.length === 1 && drops[0].why === 'hold-ended' && drops[0].n === 1, 'drop ' + JSON.stringify(drops));
  assert(qmEvents(L, 'move').length === 0 && same(L.mirror(), seed), 'moved after the hold ended');
  return drops[0];
});

t('drop: a press from an earlier hold queued with a press of the new hold in one settle: the epoch advances and only the new move applies (earlier-hold)', async () => {
  const P = await import(H('plan_v16.mjs'));
  const L = await qmLab();
  const seed = P.v29Mirror(7, 400, P.V29_STEPS);
  L.setMirror(seed); L.setOwner(2);
  L.claim(RIGHT);              // hold 1 (epoch 0)
  L.holdEnds();                 // the press path sees the owner leave 2: epoch 1
  L.setOwner(2);                // hold 2
  L.claim(LEFT);                // epoch 1
  L.settle();
  const drops = qmEvents(L, 'drop'), moves = qmEvents(L, 'move');
  assert(drops.length === 1 && drops[0].why === 'earlier-hold' && drops[0].n === 1, 'drop ' + JSON.stringify(drops));
  assert(moves.length === 1 && moves[0].from === 400 && moves[0].to === 396 && moves[0].moves === 1, 'move ' + JSON.stringify(moves));
  return { drops, moves };
});

t('drop: a stored record that changes while a press is queued drops the press (record-reloaded); the mirror is the reloaded profile, not the move', async () => {
  const P = await import(H('plan_v16.mjs'));
  const codec = await import(H('codec_v4.mjs'));
  const L = await qmLab();
  const seedA = P.v29Mirror(7, 400, P.V29_STEPS);
  const putRecord = (m, link) => { const rec = codec.encode({ ...L.hooksMod.profileOf(m), link }); L.hooksMod.T15_UNNAMED.forEach((c, i) => { L.cells[c] = rec[2 * i] | (rec[2 * i + 1] << 8); }); };
  putRecord(seedA, false);
  L.hooks.load();               // arms persistence, mirror = A
  assert(same(L.mirror(), L.hooksMod.mirrorOf(L.hooksMod.profileOf(seedA))), 'load');
  L.setOwner(2);
  L.claim(RIGHT);
  const seedB = P.v29Mirror(7, 205, P.V29_STEPS);
  putRecord(seedB, false);      // the stored record changes before the settle
  L.settle();
  const drops = qmEvents(L, 'drop');
  assert(drops.length === 1 && drops[0].why === 'record-reloaded', 'drop ' + JSON.stringify(drops));
  assert(qmEvents(L, 'move').length === 0, 'the dropped press moved');
  assert(same(L.mirror(), L.hooksMod.mirrorOf(L.hooksMod.profileOf(seedB))), 'mirror is not the reloaded profile');
  return drops[0];
});

t('positive control: a press queued while held moves in its own settle (no drop)', async () => {
  const P = await import(H('plan_v16.mjs'));
  const L = await qmLab();
  L.setMirror(P.v29Mirror(7, 400, P.V29_STEPS)); L.setOwner(2);
  L.claim(RIGHT); L.settle();
  const moves = qmEvents(L, 'move');
  assert(qmEvents(L, 'drop').length === 0 && moves.length === 1 && moves[0].to === 404 && same(moves[0].step, [4, 2]), JSON.stringify(L.hooks.qmLog()));
  return moves[0];
});

// ---- grid_v29 ----
t('grid_v29: steps by axis, the T25 stop, the T34 preset ring, the full grid for custom zones', async () => {
  const { grid, at } = await import(H('grid_v29.mjs'));
  assert(grid(at(19, 13), 'right', [5, 3], false).to === at(24, 13), 'right uses H');
  assert(grid(at(19, 13), 'up', [5, 3], false).to === at(19, 10), 'up uses V');
  assert(grid(at(36, 13), 'right', [5, 3], false).stopped, 'stop off the grid');
  assert(grid(at(37, 13), 'right', [1, 1], false).to === at(38, 13), 'custom reaches column 38');
  assert(grid(at(3, 13), 'left', [3, 3], true).to === at(1, 13), 'preset ring rewrite onto column 1');
  assert(grid(at(19, 23), 'down', [3, 3], true).to === at(19, 25), 'preset ring rewrite onto row 25');
  let threw = false; try { grid(at(1, 1), 'diag', [1, 1], false); } catch { threw = true; }
  assert(threw, 'bad direction accepted');
});

// ---- fixtures ----
t('v29 fixtures: the frozen v3 seed is codec_v3 encode of the seed profile; the factory mirror is T8b FACTORY_HALF in the mirror layout', async () => {
  const P = await import(H('plan_v16.mjs'));
  const F = await import(H('v29_fixtures.mjs'));
  assert(same(F.v3SeedWords(P.v29Mirror(7, 400, P.V29_STEPS)), [...P.V29_V3SEED]), 'v3 seed');
  const lib = await import(pathToFileURL(path.join(WS, 'ref', 'tasks', 'T8b-afon-integrated-acceptance-generated', 'run-20261119-153249', 'work', 'scripts', 'lib_map_c1.mjs')).href);
  const h = await import(H('afon_hooks_v15.mjs'));
  const m = new Array(71).fill(0xff);
  for (const row of lib.LAYOUT) {
    const lay = h.LAYOUT[row.key];
    const vals = lib.FACTORY_HALF[row.half];
    vals.forEach((v, i) => { const o = lay.off + i * lay.width; if (lay.width === 2) { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; } else m[o] = v; });
  }
  assert(same(m, P.v29FactoryMirror()), 'factory mirror differs from the T8b layout: ' + JSON.stringify(m.map((v, i) => (v !== P.v29FactoryMirror()[i] ? i : -1)).filter((i) => i >= 0)));
});

// ---- relations_v29_v1: positive and negative ----
function judgeOf() { const out = []; return { out, result: (op, f, s, ok, d) => out.push({ ok, s, d }), fail: (op, f, s, d) => out.push({ ok: false, s, d }) }; }
// a consistent state: the AF-ON mirror (kind 7, size 0, 3 x 3, priority 0) and its T42 consumer record
const mir = (pos, bank = 0) => { const m = Array(71).fill(0); m[0x0a + 2 * bank] = pos & 255; m[0x0b + 2 * bank] = pos >> 8; if (bank === 0) { m[0x22] = pos & 255; m[0x23] = pos >> 8; } m[0x20] = 7; m[0x16] = 3; m[0x17] = 3; return m; };
const st = (pos, tpos, extra = {}) => ({ mirror71: mir(pos), half: { k88b2: [526], k5962: [526, 526, 526, 526, 526, 526], k84d1: [3] }, target: [tpos & 255, tpos >> 8, 7, 0, 3, 0, 3, 0, 0, 0], screen: 'shooting', owner: 2, ...extra });
async function judge(check, before, after, q, refs = {}, op = null) {
  const R = await import(H('relations_v29_v1.mjs'));
  const j = judgeOf();
  R.judgeV29(j, 'op', check, before, after, q, (s, o) => refs[s + ':' + o] || null, (s, o) => refs['q:' + s + ':' + o] || null, op);
  return j.out.filter((x) => !x.ok).map((x) => x.s);
}
t('move: passes on the exact event and state; fails on a missing event, a wrong axis, a wrong bank, a wrong consumer', async () => {
  const check = { kind: 'move', dir: 'right', bank: 0, from: 400, step: [4, 2], zone: 7, preset: false };
  const ev = { event: 'move', bank: 0, from: 400, to: 404, step: [4, 2], zone: 7, preset: false, moves: 1 };
  assert((await judge(check, st(400, 400), st(404, 404), { qm: [ev], cells: { c1e01: 0 } })).length === 0, 'positive failed');
  assert((await judge(check, st(400, 400), st(404, 404), { qm: [] })).length > 0, 'missing event passed');
  assert((await judge(check, st(400, 400), st(478, 478), { qm: [{ ...ev, to: 478 }] })).length > 0, 'wrong axis passed');
  assert((await judge({ ...check, bank: 4 }, st(400, 400), st(404, 404), { qm: [ev] })).length > 0, 'wrong bank passed');
  assert((await judge(check, st(400, 400), st(404, 400), { qm: [ev] })).length > 0, 'wrong consumer passed');
  assert((await judge(check, st(400, 400), st(404, 404), { qm: [ev, { event: 'move-linked', bank: 0, from: 526, to: 529 }] })).length > 0, 'a conflicting move-linked event passed');
  assert((await judge(check, st(400, 400), st(404, 404), { qm: [{ ...ev, moves: 2 }] })).length > 0, 'two queued moves passed');
  assert((await judge(check, st(400, 400), st(404, 404), { qm: [{ ...ev, preset: true }] })).length > 0, 'a wrong preset flag passed');
});
t('stored: fails without a store in the op, with the wrong link, or with a changed legacy field', async () => {
  const P = await import(H('plan_v16.mjs'));
  const codec = await import(H('codec_v4.mjs'));
  const h = await import(H('afon_hooks_v15.mjs'));
  const seed = P.v29Mirror(7, 400, P.V29_STEPS);
  const cellsOf = (m, link) => { const rec = codec.encode({ ...h.profileOf(m), link }); const c = Array(16).fill(0x0c80); h.T15_UNNAMED.forEach((x, i) => { c[x] = rec[2 * i] | (rec[2 * i + 1] << 8); }); return c; };
  const b = { persist: { stores: 1 } }, a = (m, link, stores = 2, lastOk = true) => { const c = cellsOf(m, link); return { persist: { stores, lastRecord: lastOk ? h.T15_UNNAMED.flatMap((x) => [c[x] & 255, c[x] >> 8]) : null }, cells5b82: c }; };
  const check = { kind: 'stored', link: true, legacy: { mirror: seed } };
  const rec = (m, link) => ({ stores: [{ why: 't', link, version: 4, after: a(m, link).cells5b82 }] });
  assert((await judge(check, b, a(seed, true), rec(seed, true))).length === 0, 'positive failed: ' + (await judge(check, b, a(seed, true), rec(seed, true))).join('; '));
  assert((await judge(check, b, a(seed, true), {})).length > 0, 'a store without the hook store record passed');
  assert((await judge(check, b, a(seed, true), { stores: [...rec(seed, true).stores, ...rec(seed, true).stores] })).length > 0, 'two store records passed');
  assert((await judge(check, b, a(seed, true), rec(seed, false))).length > 0, 'a store record with the wrong link passed');
  assert((await judge(check, b, a(seed, true, 1), {})).length > 0, 'no store passed');
  assert((await judge(check, b, a(seed, false), {})).length > 0, 'wrong link passed');
  assert((await judge(check, b, a(P.v29Mirror(7, 401, P.V29_STEPS), true), {})).length > 0, 'changed legacy field passed');
  assert((await judge(check, b, a(seed, true, 3), {})).length > 0, 'two stores in one op passed');
  assert((await judge(check, b, a(seed, true, 2, false), {})).length > 0, 'a store whose hook record differs from the cells passed');
});
t('chooser / pick / rowIds: title leakage, a wrong highlight and a wrong row list fail', async () => {
  const q = { ui: { chooser: { parentUi: 0x3d70, title: 0x12f0, help: 0x12f1 }, pick: 'on', rows: [0x086a, 0x086b, 0x3d6f, 0x3d70] } };
  assert((await judge({ kind: 'chooser', parentUi: 0x3d70, title: 0x12f0, help: 0x12f1 }, {}, {}, q)).length === 0, 'chooser positive');
  assert((await judge({ kind: 'chooser', parentUi: 0x3d70, title: 0x12f0 }, {}, {}, { ui: { chooser: { parentUi: 0x3d70, title: 0x0cac } } })).length > 0, 'EVF title on the Position Link chooser passed');
  assert((await judge({ kind: 'chooser', title: 0x0cac }, {}, {}, q)).length > 0, 'Position Link title on EVF passed');
  assert((await judge({ kind: 'pick', want: 'off' }, {}, {}, q)).length > 0, 'wrong highlight passed');
  assert((await judge({ kind: 'pick', want: 'on' }, {}, {}, { ui: { pick: null } })).length > 0, 'no highlight passed');
  assert((await judge({ kind: 'rowIds', want: [0x086a, 0x086b, 0x3d6f] }, {}, {}, q)).length > 0, 'wrong rows passed');
  const pq = { ui: { rows: [0x086a, 0x086b, 0x3d6f, 0x3d70], rowLabels: [{ id: 0x086a, text: 'a' }, { id: 0x3d6f, text: 'x' }, { id: 0x086b, text: 'b' }, { id: 0x3d70, text: 'y' }] } };
  const pr2 = { kind: 'pair', ref: { session: 's', op: 'o' }, fields: ['screen'], texts: 'stockSubset', bindRows: true, added: [0x3d6f, 0x3d70], values: ['Off'] };
  assert((await judge(pr2, {}, { screen: 'menu', texts: ['a', 'b', 'x', 'y', 'Off'] }, pq, { 's:o': { screen: 'menu', texts: ['a', 'b'] }, 'q:s:o': { ui: { rows: [0x086a, 0x086b] } } })).length > 0, 'row records with the same ids in the wrong order passed');
  assert((await judge({ kind: 'chooser', title: 0x12f0, fresh: true }, {}, {}, { ui: { ...q.ui, chooserSeen: false } })).length > 0, 'a stale chooser object passed as fresh');
  assert((await judge({ kind: 'chooser', title: 0x12f0, fresh: true }, {}, {}, { ui: { ...q.ui, chooserSeen: true } })).length === 0, 'fresh chooser positive');
});
t('skip and noMove: a missing mode-skip, a missing second claim, and a move under noMove fail', async () => {
  const claims = [{ event: 'claim', kind: 'press', d0: RIGHT, site: 0x61081e41, queued: true }, { event: 'claim', kind: 'press', d0: RIGHT, site: 0x61081e59, queued: false }];
  const ms = { event: 'mode-skip', key: 0x02000008, d0: 0x3b };
  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [ms, ...claims] })).length === 0, 'skip positive');
  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: claims })).length > 0, 'missing mode-skip passed');
  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [ms, claims[0]] })).length > 0, 'missing second claim passed');
  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [{ ...ms, key: 0x02000005 }, ...claims] })).length > 0, 'a mode-skip of another key passed');
  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [ms, ...claims, claims[0]] })).length > 0, 'a duplicate claim passed');
  assert((await judge({ kind: 'skip', dir: 'right' }, {}, {}, { qm: [ms, ms, ...claims] })).length > 0, 'two mode-skips passed');
  const up = { action: 'key', key: 'right', dir: 'up' };
  assert((await judge({ kind: 'noMove', trigger: 'releaseClaimless' }, st(400, 400), st(400, 400), { qm: [], wrapper: [RIGHT + 1] }, {}, up)).length === 0, 'release positive');
  assert((await judge({ kind: 'noMove', trigger: 'releaseClaimless' }, st(400, 400), st(400, 400), { qm: [], wrapper: [] }, {}, up)).length > 0, 'a release the native wrapper never handled passed');
  assert((await judge({ kind: 'noMove', trigger: 'releaseClaimless' }, st(400, 400), st(400, 400), { qm: [] }, {}, { action: 'check' })).length > 0, 'a release witness on a non-key op passed');
  assert((await judge({ kind: 'noMove', trigger: 'releaseClaimless' }, st(400, 400), st(400, 400), { qm: [] }, {}, { action: 'key', key: 'right', dir: 'down' })).length > 0, 'a release witness on a down edge passed');
  assert((await judge({ kind: 'noMove', trigger: 'releaseClaimless' }, st(400, 400), st(400, 400), { qm: [{ event: 'move' }] })).length > 0, 'a move under noMove passed');
});

// ---- plan_v16 validation ----
t('plan_v16: the v29 vocabulary is validated (malformed plantRecord, budget, v29Check placement and refs)', async () => {
  const P = await import(H('plan_v16.mjs'));
  assert(P.validatePlans().length === 0, 'the plan itself is invalid: ' + P.validatePlans().slice(0, 3).join('; '));
  const clone = JSON.parse(JSON.stringify(P.PLAN));
  const s = clone.sessions['v-q-holds'];
  const bad = (mut, want) => { const c = JSON.parse(JSON.stringify(clone)); mut(c); const pr = P.validatePlans(c); assert(pr.some((x) => x.includes(want)), 'not refused: ' + want + ' got ' + pr.slice(0, 2).join('; ')); };
  bad((c) => { c.sessions['v-p-v3'].ops.find((o) => o.action === 'plantRecord').cells = [1, 2, 3]; }, 'plantRecord');
  bad((c) => { c.sessions['v-q-holds'].ops.push({ id: 'x-budget', action: 'key', key: 'ok', dir: 'down', idleMs: 0, budget: 'caf-confirm' }); }, 'budget');
  bad((c) => { c.sessions['k2'].ops[0].v29Check = { kind: 'cells', want: {} }; }, 'outside a v29 session');
  bad((c) => { c.sessions['v-q-holds'].ops[0].v29Check = { kind: 'move', ref: { session: 'v-q-reg', op: 'vqr-home' } }; }, 'not an earlier recorded op');
  bad((c) => { c.sessions['v-q-holds'].ops[0].v29Check = { kind: 'nonsense' }; }, 'kind');
  return { sessions: Object.keys(clone.sessions).length, v29: Object.values(clone.sessions).filter((x) => x.v29).length, holdsOps: s.ops.length };
});

t('W1: one mode-aware source: fake and capture drop exactly the v29 sessions; the launcher refuses exactly the plans plan_v16 calls real-only', async () => {
  const P = await import(H('plan_v16.mjs'));
  const realOnly = Object.keys(P.PLAN.plans).filter((p) => P.realOnlyPlan(p));
  for (const p of Object.keys(P.PLAN.plans)) {
    const fake = P.expectedOpsFor(p, 'fake'), real = P.expectedOpsFor(p, 'real');
    assert(same(real, P.expectedOps(p)), 'real mode drops operations in ' + p);
    assert(fake.every((k) => !P.PLAN.sessions[k.split(':')[0]].v29), 'fake mode keeps a v29 operation in ' + p);
    assert(same(fake, real.filter((k) => !P.PLAN.sessions[k.split(':')[0]].v29)), 'fake mode drops a T15 operation in ' + p);
    if (!P.realOnlyPlan(p)) assert(fake.length > 0, 'plan ' + p + ' has no fake operations but is not real-only');
  }
  return { realOnly, identityFake: P.expectedOpsFor('identity', 'fake').length, identityReal: P.expectedOpsFor('identity', 'real').length };
});

t('W3 schema: empty, unknown, mistyped and misreferenced checks are refused', async () => {
  const R = await import(H('relations_v29_v1.mjs'));
  const bad = [
    [{ kind: 'cells', want: {} }, 'want'], [{ kind: 'pair', ref: { session: 'a', op: 'b' }, fields: [] }, 'fields'],
    [{ kind: 'move', dir: 'right', bank: 0, from: 400, step: [4, 2], zone: 7 }, 'preset'], [{ kind: 'move', dir: 'diag', bank: 0, from: 1, step: [1, 1], zone: 1, preset: true }, 'dir'],
    [{ kind: 'chooser' }, 'title'], [{ kind: 'stored', link: true }, 'legacy'], [{ kind: 'skip', dir: 'left' }, 'dir'],
    [{ kind: 'move', dir: 'up', bank: 0, from: 1, step: [1, 1], zone: 1, preset: true, extra: 1 }, 'unknown field'],
    [{ kind: 'producer', ref: { session: 'a' }, count: true }, 'ref'], [{ kind: 'pair', ref: { session: 'a', op: 'b' }, texts: 'stockSubset' }, 'extra'],
  ];
  for (const [c, want] of bad) { const p = R.v29Schema(c); assert(p.some((x) => x.includes(want)), 'not refused: ' + JSON.stringify(c) + ' -> ' + JSON.stringify(p)); }
  const P = await import(H('plan_v16.mjs'));
  const c = JSON.parse(JSON.stringify(P.PLAN));
  c.sessions['v-q-holds'].ops[0].v29Check = { kind: 'linkPub', standard: { kind: 3, pos: 330 }, own: { pos: 400 }, zoneRef: { session: 'v-q-reg', op: 'vqr-home' } };
  assert(P.validatePlans(c).some((x) => x.includes('not an earlier recorded op')), 'a later zoneRef was accepted');
  return bad.length;
});

t('W3 relations_t29_v1: a store in a session without the row must be link false; load link and version literals are judged', async () => {
  const T = await import(H('relations_t29_v1.mjs'));
  const P = await import(H('plan_v16.mjs'));
  const codec = await import(H('codec_v4.mjs'));
  const h = await import(H('afon_hooks_v15.mjs'));
  const m = h.mirrorOf(h.profileOf(P.v29Mirror(7, 400, P.V29_STEPS)));
  const cellsOf = (link) => { const rec = codec.encode({ ...h.profileOf(m), link }); const c = Array(16).fill(0x0c80); h.T15_UNNAMED.forEach((x, i) => { c[x] = rec[2 * i] | (rec[2 * i + 1] << 8); }); return { c, rec: Array.from(rec) }; };
  const run = (link, want) => { const j = judgeOf(); const { c, rec } = cellsOf(link); T.judgeStoreIfAny(j, 'op', { persist: { stores: 0 }, cells5b82: c }, { persist: { stores: 1, lastRecord: rec }, cells5b82: c, mirror71: m }, want); return j.out.filter((x) => !x.ok).map((x) => x.s); };
  assert(run(false, false).length === 0, 'link false store failed: ' + run(false, false));
  assert(run(true, false).some((x) => x.includes('literal link false')), 'a link true store in a row-less session passed');
  assert(run(true, undefined).length === 0, 'a v29 session store judged by the T15 rule');
});

t('W3 confirm budget: every override is restored when the key throws, and while it runs step_storm reads 30000', async () => {
  const R = await import(H('real_v25.mjs'));
  const begin = function (tag) { return tag; };
  const ctx = { l: { step_storm: 810 }, s: { begin } };
  let seen = null;
  let threw = false;
  try { R.withConfirmBudget(ctx, () => { ctx.l.step_storm = 5; seen = [ctx.l.step_storm, ctx.s.settle_hooks]; throw new Error('key failed'); }); } catch { threw = true; }
  assert(threw && seen[0] === 30000 && seen[1] === 2000000, 'override not active: ' + JSON.stringify(seen));
  assert(ctx.l.step_storm === 810 && Object.getOwnPropertyDescriptor(ctx.l, 'step_storm').writable === true, 'step_storm not restored');
  assert(ctx.s.begin === begin && !Object.prototype.hasOwnProperty.call(ctx.s, 'settle_hooks'), 'begin or settle_hooks not restored');
});

t('W2 kinds: strings, uiMatch, linkSet, mirror, planted, edgeMatch and s1Std fail on wrong or absent evidence', async () => {
  const neg = async (c, b, a, q, refs) => (await judge(c, b, a, q, refs)).length > 0;
  const pos = async (c, b, a, q, refs) => (await judge(c, b, a, q, refs)).length === 0;
  const ui = { texts: [{ id: 0x12f1, text: 'Use the AF target position for AF-ON.\r\nAF-ON keeps its own target mode.' }] };
  assert(await pos({ kind: 'strings', want: [{ id: 0x12f1, text: ui.texts[0].text }] }, {}, {}, { ui }), 'strings positive');
  assert(await neg({ kind: 'strings', want: [{ id: 0x12f1, text: ui.texts[0].text + 'x' }] }, {}, {}, { ui }), 'a truncated or different text passed');
  const qa = { ui: { chooser: { title: 0x0cac, help: 0x063d, parentUi: 0x7b7 }, pick: 'on', texts: [{ id: 0x0cac, text: 'EVF Auto Switch' }, { id: 0x063d, text: 'Enable the eye sensor.' }] }, cells: { c4671: 1 } };
  const qbad = { ...qa, ui: { ...qa.ui, texts: [{ id: 0x0cac, text: null, error: 'x' }, { id: 0x063d, text: 'Enable the eye sensor.' }] } };
  assert(await pos({ kind: 'uiMatch', ref: { session: 's', op: 'o' } }, {}, {}, qa, { 'q:s:o': qa }), 'uiMatch positive');
  assert(await neg({ kind: 'uiMatch', ref: { session: 's', op: 'o' } }, {}, {}, qa, { 'q:s:o': { ...qa, cells: { c4671: 0 } } }), 'a different EVF value passed');
  assert(await neg({ kind: 'uiMatch', ref: { session: 's', op: 'o' } }, {}, {}, qa, {}), 'an absent stock reference passed');
  assert(await neg({ kind: 'uiMatch', ref: { session: 's', op: 'o' } }, {}, {}, qbad, { 'q:s:o': qbad }), 'a failed string read passed');
  assert(await pos({ kind: 'linkSet', link: true, created: true }, {}, {}, { qm: [{ event: 'set-link', link: true, created: true }] }), 'linkSet positive');
  assert(await neg({ kind: 'linkSet', link: true, created: true }, {}, {}, { qm: [{ event: 'set-link', link: true, created: false }] }), 'created false passed');
  assert(await neg({ kind: 'linkSet', link: true, created: true }, {}, {}, { qm: [] }), 'no set-link passed');
  const m = Array(71).fill(1);
  assert(await neg({ kind: 'mirror', want: m }, {}, { mirror71: [...m.slice(0, 70), 2] }, {}), 'a different mirror passed');
  const cells = Array(16).fill(7);
  assert(await neg({ kind: 'planted', words: Array(13).fill(8) }, {}, { cells5b82: cells }, {}), 'different planted words passed');
  assert(await neg({ kind: 'edgeMatch', ref: { session: 's', op: 'o' } }, {}, { target: [10, 2, 0, 0, 0, 0, 0, 0, 0, 0], owner: 2 }, {}, { 's:o': { half: { k88b2: [529] } } }), 'a different stop passed');
  const half = { k88b2: [529], k5962: [529, 526, 526, 526, 526, 526], k84d1: [3], k9a41: [0], k1dd1: [3, 3], k1df1: [1] };
  const tgt = (await import(H('relations_v29_v1.mjs'))).consumerOfLive(half, 0);
  const ctlHalf = { ...half, k88b2: [532], k5962: [532, 526, 526, 526, 526, 526] };
  const ctl = { half: ctlHalf, target: (await import(H('relations_v29_v1.mjs'))).consumerOfLive(ctlHalf, 0) };
  const sq = { cells: { c1e01: 0 } };
  assert(await pos({ kind: 's1Std', ref: { session: 's', op: 'o' }, delta: 3 }, { target: tgt }, { target: tgt, halfTarget: tgt, half }, sq, { 's:o': ctl, 'q:s:o': sq }), 's1Std positive');
  assert(await neg({ kind: 's1Std', ref: { session: 's', op: 'o' }, delta: 3 }, { target: tgt }, { target: tgt, halfTarget: tgt, half: { ...half, k84d1: [2] } }, sq, { 's:o': ctl, 'q:s:o': sq }), 'another changed live cell passed');
  assert(await neg({ kind: 's1Std', ref: { session: 's', op: 'o' }, delta: 6 }, { target: tgt }, { target: tgt, halfTarget: tgt, half }, sq, { 's:o': ctl, 'q:s:o': sq }), 'a wrong delta passed');
});

t('W6: every plan contains the sessions it reads from; v29-persist without its K2 control is refused', async () => {
  const P = await import(H('plan_v16.mjs'));
  const c = JSON.parse(JSON.stringify(P.PLAN));
  c.plans['v29-persist'] = c.plans['v29-persist'].filter((x) => x !== 'p-k2-save');
  assert(P.validatePlans(c).some((x) => x.includes('v29-persist') && x.includes('p-k2-save')), 'the missing control document was not refused');
  const d = JSON.parse(JSON.stringify(P.PLAN));
  d.plans['v29-caf'] = ['v-p-caf', 'v-k-caf'];
  assert(P.validatePlans(d).some((x) => x.includes('v29-caf')), 'a control after its candidate was not refused');
  for (const p of Object.keys(P.PLAN.plans)) for (const m of ['real', 'fake']) assert(P.commitOpsFor(p, m).every((k) => P.expectedOpsFor(p, m).includes(k)), 'commit coverage outside the mode operations: ' + p + ' ' + m);
});

t('W8: chooser on screen, exact cache sequence, bankMatch publication, cells shapes, and a commit refused through gate_v17', async () => {
  const qa = { ui: { chooser: { parentUi: 0x3d70, title: 0x12f0, help: 0x12f1 }, pick: null } };
  assert((await judge({ kind: 'chooser', title: 0x12f0 }, {}, {}, qa)).length > 0, 'a chooser check with no chooser on screen passed');
  const half = { k88b2: [330], k5962: [330, 526, 526, 526, 526, 526], k84d1: [3] };
  const m = mir(400);
  const R = await import(H('relations_v29_v1.mjs'));
  const tgt = R.consumerOfMirror(m, 330, 0);
  const before = { half, mirror71: m, target: tgt }, after = { half, mirror71: m, target: tgt };
  const lp = { kind: 'linkPub', standard: { kind: 3, pos: 330 }, own: { pos: 400 } };
  assert((await judge(lp, before, after, { qm: [{ event: 'link-cache', kind: 3, pos: 330 }], cells: { c1e01: 0 } })).length === 0, 'linkPub positive: ' + (await judge(lp, before, after, { qm: [{ event: 'link-cache', kind: 3, pos: 330 }], cells: { c1e01: 0 } })).join('; '));
  const only = (fails, word) => fails.length > 0 && fails.every((x) => x.includes(word));
  assert(only(await judge(lp, before, after, { qm: [{ event: 'link-cache', kind: 3, pos: 330 }, { event: 'link-cache', kind: 3, pos: 330 }], cells: { c1e01: 0 } }), 'link-cache'), 'two cache events did not fail on the cache relation alone');
  const negAfter = { ...after, target: R.consumerOfMirror(m, 400, 0) };
  assert(only(await judge({ ...lp, negate: true }, before, negAfter, { cells: { c1e01: 0 } }), 'link-cache'), 'a missing event array did not fail on the cache relation alone');
  assert((await judge({ ...lp, negate: true }, before, negAfter, { qm: [], cells: { c1e01: 0 } })).length === 0, 'negated positive');
  const kb = { half: { k5962: [526, 526, 526, 526, 526, 526] } }, ka = { half: { k5962: [526, 526, 526, 526, 529, 526] } };
  const ev = { event: 'move', bank: 4, from: 595, to: 599 };
  const b4 = { mirror71: mir(595, 4) }, a4 = { mirror71: mir(599, 4), target: [599 & 255, 599 >> 8, 0, 0, 0, 0, 0, 0, 0, 0] };
  const bm = { kind: 'bankMatch', refBefore: { session: 's', op: 'b' }, refAfter: { session: 's', op: 'a' } };
  assert((await judge(bm, b4, a4, { qm: [ev] }, { 's:b': kb, 's:a': ka })).length === 0, 'bankMatch positive');
  assert((await judge(bm, b4, a4, { qm: [ev, { event: 'move-linked' }] }, { 's:b': kb, 's:a': ka })).length > 0, 'a concurrent linked move passed');
  assert((await judge(bm, b4, { ...a4, target: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }, { qm: [ev] }, { 's:b': kb, 's:a': ka })).length > 0, 'an unpublished candidate bank passed');
  assert((await judge(bm, b4, { mirror71: mir(595, 4), target: [595 & 255, 595 >> 8, 0, 0, 0, 0, 0, 0, 0, 0] }, { qm: [{ ...ev, to: 595 }] }, { 's:b': kb, 's:a': ka })).length > 0, 'a zero-delta bankMatch passed');
  const fb = { half: { k88b2: [526] }, mirror71: m }, fa = { half: { k88b2: [529] }, mirror71: m, screen: 'direct' };
  assert((await judge({ kind: 'free', from: 526, to: 529, screen: 'direct' }, fb, fa, { qm: [] })).length === 0, 'free positive');
  assert((await judge({ kind: 'free', from: 526, to: 529, screen: 'direct' }, fb, fa, { qm: [{ event: 'move' }] })).length > 0, 'a free op with a move event passed');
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

t('W7: the sealed page baseline literal is the T15 run-11 AF Button page title band (p-k2-save pk2-sv-nav2-up, cursor on row 1)', async () => {
  const P = await import(H('plan_v16.mjs'));
  const log = path.join(WS, 'ref', 'tasks', 'T15-afon-persistence-stage', 'run-20261129-113702', 'work', 'out', 't15r11-identity', 'log.jsonl');
  const rows = fs.readFileSync(log, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  const r = rows.find((x) => x.session === 'p-k2-save' && x.id === 'pk2-sv-nav2-up');
  assert(r && r.ident && r.ident.highlight === '@A066@ Priority' && r.ident.title === P.V29_SEALED_PAGE_TITLE, 'sealed baseline differs: ' + JSON.stringify(r && r.ident));
});

t('W9: the launcher refuses v29-persist --fake, v29-persist --capture and v29-row --fake (exit 2, from plan_v16.realOnlyPlan); no literal list remains', async () => {
  const { spawnSync } = await import('node:child_process');
  const P = await import(H('plan_v16.mjs'));
  assert(P.realOnlyPlan('v29-persist') && P.PLAN.plans['v29-persist'].includes('p-k2-save'), 'v29-persist is not real-only with its control');
  const launch = path.join(WS, 'work', 'harness', 'launch_v29.mjs');
  for (const [plan, flag] of [['v29-persist', '--fake'], ['v29-persist', '--capture'], ['v29-row', '--fake']]) {
    const r = spawnSync(process.execPath, [launch, plan, 'w9refuse', flag, ...(flag === '--fake' ? ['--freeze-sha', '0'.repeat(64)] : [])], { cwd: WS, encoding: 'utf8' });
    assert(r.status === 2 && /refused: plan .* is real-only/.test(r.stderr), plan + ' ' + flag + ': exit ' + r.status + ' ' + String(r.stderr).slice(0, 200));
  }
  assert(!/V29_REAL_ONLY/.test(fs.readFileSync(launch, 'utf8')), 'the launcher still carries a literal real-only list');
});

t('W11: closed needs a frame, no chooser, the menu and the row visible; producer needs both counts', async () => {
  const c = { kind: 'closed', row: 'EVF Auto Switch', sibling: 'Behavior when switched' };
  const good = { ui: { frame: 'a'.repeat(64), pick: null } }, after = { screen: 'menu', highlight: 'EVF Auto Switch', texts: ['EVF Auto Switch', 'Behavior when switched'] };
  assert((await judge(c, {}, after, good)).length === 0, 'closed positive');
  assert((await judge(c, {}, after, { ui: { frame: null, pick: null } })).length > 0, 'closure without a frame passed');
  assert((await judge(c, {}, { ...after, texts: ['EVF Auto Switch'] }, good)).length > 0, 'closure without the sibling row passed');
  assert((await judge(c, {}, { screen: 'menu', highlight: null, texts: ['EVF Auto Switch', 'Off', 'On'] }, good)).length > 0, 'a drawn chooser with an ambiguous pick (no list highlight) passed');
  assert((await judge(c, {}, after, { ui: { frame: 'a'.repeat(64), pick: 'on' } })).length > 0, 'closure with a chooser drawn passed');
  const pr = { kind: 'producer', ref: { session: 's', op: 'o' }, count: true };
  const qa = { producer: { datBefore: 0, dat: 0, calls61086a44: 1 } };
  assert((await judge(pr, {}, {}, qa, { 'q:s:o': qa })).length === 0, 'producer positive');
  assert((await judge(pr, {}, {}, qa, { 'q:s:o': { producer: { datBefore: 0, dat: 0 } } })).length > 0, 'a missing control count passed');
});

let failed = 0;
for (const { name, fn } of tests) {
  try { const r = await fn(); console.log('PASS ' + name + (r !== undefined ? ' ' + JSON.stringify(r).slice(0, 160) : '')); }
  catch (e) { failed += 1; console.log('FAIL ' + name + ': ' + String(e && e.message || e).slice(0, 400)); }
}
console.log((tests.length - failed) + '/' + tests.length + ' passed');
process.exitCode = failed ? 1 : 0;
