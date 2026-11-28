// Correction-round C1 witness. One session per process. Passthrough observers only.
// Does not change hook answers. --dry imports the harness and builds the plan; it does not call runZone.
import { createHash } from 'node:crypto';
import { appendFileSync, fsyncSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '/run-20261127-101437/ref/';
function rewriteRef(url) {
  const lower = url.toLowerCase();
  const i = lower.indexOf(MARKER);
  if (i < 0) return null;
  const rest = decodeURIComponent(url.slice(i + MARKER.length));
  return pathToFileURL(resolve('ref', rest)).href;
}
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
      let url = null;
      try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
      if (url) {
        const rewritten = rewriteRef(url);
        if (rewritten) return nextResolve(rewritten, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const SEED_PATH = 'ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/out/t15r3-identity/nvram-p-a-save.json';
const A = 5;
const B = 10;
const WORK = 0x62952724;
const LIVE = 0x6295946c;
const SLOT_8B64 = 0x62954dc0;
const SLOT_85D4 = 0x629258dc;
const MODE = 0xa031eef7;
const EXT = 0xa031eeb0;
const HLE = 0xa2100007;
const INDEXES = [163, 240, 1338, 1646, 1648];
const CELL = Object.fromEntries(INDEXES.map((i) => [i, (WORK + i * 4) >>> 0]));
const CALL_CAP = 100000;
const HIT_CAP = 100000;

const dry = process.argv.includes('--dry');
const which = process.argv[2];
const modes = dry ? ['--dry'] : ['stock-witness', 'loaded'];
if (!dry && !modes.includes(which)) {
  stderr('usage: node26 work/scripts/correct.mjs --dry\n       node26 work/scripts/correct.mjs stock-witness|loaded\n');
  process.exit(2);
}
const capId = dry ? '00d' : (which === 'stock-witness' ? '06' : '07');
const capCmd = dry ? 'node26 work/scripts/correct.mjs --dry' : 'node26 work/scripts/correct.mjs ' + which;

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

function stdout(s) { writeSync(1, s); }
function stderr(s) { writeSync(2, s); }
async function scriptExit(code) {
  mkdirSync(resolve('work/out/cmd'), { recursive: true });
  writeFileSync(resolve('work/out/cmd', capId + '-script-exit.txt'), String(code) + '\n');
  try { fsyncSync(1); } catch { /* a pipe may refuse fsync */ }
  try { fsyncSync(2); } catch { /* a pipe may refuse fsync */ }
  process.exit(code);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
const { PLAN, C1_WITNESS, T15_CLOCK, T8_OVERLAY, SETUP } = await import(href('plan_v7.mjs'));

function pair(id, key, upIdle = 450) {
  return [
    { id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 },
    { id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle },
  ];
}
function witnessOps(p) {
  const nav = [
    { id: p + '-a', action: 'set', setterKey: 0x8b54, index: 163, value: A, idleMs: 0, step: 1, detail: true },
    { id: p + '-a-read', action: 'check', idleMs: 0, step: 1, detail: true },
    { id: p + '-mode', action: 'switch', input: 'still_movie', value: 2, idleMs: 400 },
    ...pair(p + '-menu', 'menu'),
    { id: p + '-seek', action: 'seek', key: 'left', pattern: '@A02C@Custom Mode', max: 40, idleMs: 0 },
    { id: p + '-custom', action: 'walk', pattern: '@A02C@Custom Mode', idleMs: 0 },
    { id: p + '-c1', action: 'walk', pattern: '^C1$', idleMs: 0 },
    { id: p + '-assign', action: 'walk', pattern: '^Assign$', idleMs: 0 },
    { id: p + '-assign-ok', action: 'walk', pattern: '^(Set|Yes)$', optional: true, idleMs: 0, screenText: true, step: 2, detail: true },
    { id: p + '-after-assign', action: 'check', idleMs: 0, step: 2, detail: true },
    { id: p + '-b', action: 'set', setterKey: 0x8b54, index: 163, value: B, idleMs: 0, step: 3, detail: true },
    { id: p + '-b-read', action: 'check', idleMs: 0, step: 3, detail: true },
    { id: p + '-recall', action: 'walk', pattern: '^Recall$', idleMs: 0, step: 4, detail: true },
    { id: p + '-recall-ok', action: 'walk', pattern: '^(Set|Yes)$', optional: true, idleMs: 0, step: 4, detail: true },
    { id: p + '-final', action: 'check', idleMs: 0, step: 5, detail: true },
    { id: p + '-home', action: 'home', max: 6, idleMs: 0 },
  ];
  return nav;
}
function setupOps(prefix) {
  return SETUP.map((s) => ({ id: prefix + '-' + s.setup, action: 'setup', setup: s.setup, idleMs: s.idleMs }));
}
function bootOps(prefix, poseId) {
  return [
    { id: poseId, action: 'pose', poseName: 'landscape', idleMs: 500 },
    { id: poseId.replace('landscape', 'link-1db1'), action: 'set', setterKey: 0x1db1, index: 0, value: 1, idleMs: 0 },
    { id: poseId.replace('landscape', 'link-1dc1'), action: 'set', setterKey: 0x1dc1, index: 0, value: 1, idleMs: 0, linkCheck: true },
  ];
}

const NAV = ['mode', 'menu-down', 'menu-up', 'seek', 'custom', 'c1', 'assign', 'assign-ok', 'recall', 'recall-ok', 'home'];
function navOps(ops, marker) {
  return NAV.map((name) => {
    const id = marker + '-' + name;
    const op = ops.find((o) => o.id === id);
    if (!op) throw new Error('missing nav op ' + id);
    return op;
  });
}
const harnessNav = navOps(PLAN.sessions['p-a-open'].ops, 'pao-c1');
const builtNav = navOps(witnessOps('pao'), 'pao');
function deliveryOf(op) {
  const out = { action: op.action };
  for (const k of ['key', 'dir', 'idleMs', 'pattern', 'optional', 'max', 'input', 'value', 'screenText', 'poseName', 'setup']) {
    if (op[k] !== undefined) out[k] = op[k];
  }
  return out;
}
if (harnessNav.length !== builtNav.length) {
  stderr('nav count ' + harnessNav.length + ' vs ' + builtNav.length + '\n');
  await scriptExit(1);
}
for (let i = 0; i < harnessNav.length; i++) {
  const ha = JSON.stringify(deliveryOf(harnessNav[i]));
  const hb = JSON.stringify(deliveryOf(builtNav[i]));
  if (ha !== hb) {
    stderr('nav mismatch ' + harnessNav[i].id + '\nH ' + ha + '\nB ' + hb + '\n');
    await scriptExit(1);
  }
}
if (C1_WITNESS.v1 !== A || C1_WITNESS.v2 !== B) {
  stderr('witness constants differ from C1_WITNESS\n');
  await scriptExit(1);
}

function specFor(kind, seed) {
  const hooks = kind === 'loaded';
  const p = kind === 'loaded' ? 'ldw' : 'k2w';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  if (hooks) ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  if (hooks) ops.push({ id: p + '-load', action: 'load', idleMs: 0, detail: true });
  ops.push(...witnessOps(p));
  if (hooks) {
    return {
      id: 't15d-loaded', kind: 'persist', role: 'candidate', hooks: true, overlay: T8_OVERLAY, image: 'candidate',
      help: true, rowLabel: true, writerCalls: null, persist: true, clock: T15_CLOCK,
      explanation: 'T15d correction: hooked session, NVRAM seed from nvram-p-a-save, load, then the working-copy C1 witness. EMULATOR-ONLY. Role: behaviour.',
      change: 'EMULATOR-ONLY combined AF-ON hook installed as in p-a-open. Role: behaviour.',
      ops, seed,
    };
  }
  return {
    id: 't15d-stock-witness', kind: 'persist', role: 'k2', hooks: false, overlay: null, image: 'stock',
    help: false, rowLabel: false, writerCalls: null, persist: true, clock: T15_CLOCK, stock: true,
    explanation: 'T15d correction: stock image, no AF-ON hook and no candidate overlay, working-copy C1 witness A then Assign then B then Recall. EMULATOR-ONLY. Role: behaviour.',
    change: 'none',
    ops, seed: null,
  };
}

function loadSeed() {
  const buf = readFileSync(resolve(SEED_PATH));
  const doc = JSON.parse(buf.toString('utf8'));
  if (doc.model !== 'E147' || doc.version !== 1 || typeof doc.M !== 'string' || typeof doc.E !== 'string') {
    throw new Error('nvram seed shape');
  }
  return { doc, sha256: createHash('sha256').update(buf).digest('hex'), bytes: buf.length };
}

const seedInfo = loadSeed();
const stockSpec = specFor('stock-witness', null);
const loadedSpec = specFor('loaded', seedInfo.doc);
stdout('nav-ok harness ' + harnessNav.length + ' stock-ops ' + stockSpec.ops.length + ' loaded-ops ' + loadedSpec.ops.length + '\n');
stdout('seed ' + seedInfo.sha256 + ' bytes ' + seedInfo.bytes + '\n');
stdout('values A ' + A + ' B ' + B + ' key 0x8b54 index 163\n');

async function emuEnv(outDir) {
  const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
  const modelMod = await use('src/fw/model.mjs');
  const menuMod = await use('src/lab/menu.mjs');
  const display = await use('src/lab/display.mjs');
  const png = await use('checks/lib/png.mjs');
  const vscMod = await use('src/dev/vsc.mjs');
  const c1 = await use('src/dev/vsccompose.mjs');
  const c2 = await use('src/dev/vsccompose2.mjs');
  const board = await use('src/fw/board.mjs');
  const passive = { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D };
  return {
    modelMod, menuMod, wordsToRgb: display.words_to_rgb, writePng: png.write_png, passive,
    outDir, refs: { idlePeriodMs: 1, boundMs: 1, display: {} }, presence: () => ({ ok: true, problems: [] }),
  };
}

if (dry) {
  await import(href('real_v14.mjs'));
  await import(href('session_v4.mjs'));
  await import(href('afon_hooks_v13.mjs'));
  const env = await emuEnv(resolve('work/out'));
  if (env.modelMod.MODEL !== 'E147') {
    stderr('model ' + env.modelMod.MODEL + '\n');
    await scriptExit(1);
  }
  stdout('stock hooks ' + stockSpec.hooks + ' image ' + stockSpec.image + ' overlay ' + stockSpec.overlay + '\n');
  stdout('loaded hooks ' + loadedSpec.hooks + ' image ' + loadedSpec.image + '\n');
  stdout(stockSpec.ops.map((o) => o.id).join(',') + '\n');
  stdout('dry-ok\n');
  await scriptExit(0);
}

const { runZone } = await import(href('session_v4.mjs'));
const { driveSession } = await import(href('real_v14.mjs'));
const { readGetter } = await import(href('afon_hooks_v13.mjs'));

const spec = which === 'loaded' ? loadedSpec : stockSpec;
const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const callPath = join(outDir, 'calls.jsonl');
const hitPath = join(outDir, 'hits.jsonl');
const opPath = join(outDir, 'ops.jsonl');
const witnessPath = join(outDir, 'witness.jsonl');
for (const p of [callPath, hitPath, opPath, witnessPath]) writeFileSync(p, '');

const RANGES = [];
function addRange(id, lo, n) {
  RANGES.push({ id: 't15d-' + id, lo: lo >>> 0, hi: (lo + n) >>> 0, kind: 3, stop: false });
  RANGES.push({ id: 't15d-' + id + 'a', lo: (lo + 0x40000000) >>> 0, hi: (lo + 0x40000000 + n) >>> 0, kind: 3, stop: false });
}
addRange('live99', LIVE, 1);
addRange('w163', CELL[163], 4);
addRange('s8b64', SLOT_8B64, 4);
addRange('s85d4', SLOT_85D4, 4);

let currentOp = 'before-drive';
let detail = false;
let labRef = null;
let hitLines = 0;
let callLines = 0;
let hitDrop = 0;
let callDrop = 0;
const points = {};

function u32(sim, addr) {
  const b = sim.read(addr >>> 0, 4);
  return (b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24)) >>> 0;
}
function snap(sim) {
  const cells = {};
  for (const i of INDEXES) cells[i] = u32(sim, CELL[i]);
  let mode = null;
  let live = null;
  try { mode = sim.read(MODE, 1)[0]; } catch { mode = null; }
  try { live = sim.read(LIVE, 1)[0]; } catch { live = null; }
  let slot8b64 = null;
  let slot85d4 = null;
  try { slot8b64 = u32(sim, SLOT_8B64); } catch { slot8b64 = null; }
  try { slot85d4 = u32(sim, SLOT_85D4); } catch { slot85d4 = null; }
  return { mode, live, cells, slot8b64, slot85d4 };
}
function mirrorOf(sim) {
  try { return Buffer.from(sim.read(EXT, 71)).toString('hex'); } catch (e) { return String(e && e.message || e); }
}
function witnessCall(key, index) {
  return (key === 0x8b54 && index === 163) || (key === 0x99a1 && index === 0)
    || (key === 0x8b64 && index === 163) || (key === 0x85d4 && (index === 4675 || index === 163));
}
function recordHit(rec) {
  const row = {
    n: hitLines + 1, op: currentOp, id: rec.id, dir: rec.dir, addr: rec.addr >>> 0,
    value: rec.value >>> 0, size: rec.size, pc: rec.pc >>> 0,
  };
  const interesting = String(rec.id || '').startsWith('t15d-w163') || String(rec.id || '').startsWith('t15d-s8b64')
    || String(rec.id || '').startsWith('t15d-s85d4') || String(rec.id || '').startsWith('t15d-live99');
  if (detail && interesting && labRef && rec.dir === 'w') {
    try {
      const regs = labRef.sim.m.getRegs();
      row.regs = { d0: regs[0] >>> 0, d1: regs[1] >>> 0, a3: regs[7] >>> 0, mdr: regs[11] >>> 0 };
    } catch { /* observation only */ }
  }
  if (!detail && rec.dir === 'r' && !interesting) return;
  if (hitLines >= HIT_CAP && !(detail && interesting)) { hitDrop += 1; return; }
  hitLines += 1;
  row.n = hitLines;
  appendFileSync(hitPath, JSON.stringify(row) + '\n');
  if (detail && interesting) appendFileSync(witnessPath, JSON.stringify({ kind: 'hit', ...row }) + '\n');
}
function installWatches(lab) {
  labRef = lab;
  const m = lab.sim.m;
  if (m.__t15dCorrect) { m.setWatchpoints([]); return; }
  const orig = m.setWatchpoints.bind(m);
  m.setWatchpoints = (list, opts = {}) => {
    const rest = (list || []).filter((r) => !String(r.id || '').startsWith('t15d-'));
    const userLog = opts.onLog;
    return orig([...rest, ...RANGES], {
      onLog(rec) {
        if (String(rec.id || '').startsWith('t15d-')) {
          try { recordHit(rec); } catch { /* observation only */ }
        }
        if (userLog) userLog(rec);
      },
    });
  };
  m.__t15dCorrect = true;
  m.setWatchpoints([]);
  stdout('watches-installed ' + RANGES.length + '\n');
}
function noteEntry(kind, r) {
  const key = r.d0 & 0xffff;
  const index = r.d1 & 0xffff;
  const keep = detail || witnessCall(key, index) || (key === 0x8b54 && INDEXES.includes(index));
  if (!keep) return;
  const forced = witnessCall(key, index);
  if (callLines >= CALL_CAP && !forced) { callDrop += 1; return; }
  callLines += 1;
  const row = {
    n: callLines, op: currentOp, kind, key, index,
    value: kind === 'setter' ? (r.a1 >>> 0) : null,
    mdr: r.mdr >>> 0, pc: r.pc >>> 0, harness: (r.mdr >>> 0) === HLE,
  };
  if (forced && labRef) {
    try { row.mem = snap(labRef.sim); } catch { row.mem = null; }
  }
  appendFileSync(callPath, JSON.stringify(row) + '\n');
  if (forced && detail) appendFileSync(witnessPath, JSON.stringify({ kind: 'call', ...row }) + '\n');
}
function layer(ctx, addr, label) {
  const kind = label.includes('setter') ? 'setter' : 'getter';
  try {
    ctx.l.wrap(addr, (prev) => (h, r) => {
      try { noteEntry(kind, r); } catch { /* observation only */ }
      return prev(h, r);
    }, 't15d-' + label);
    return 'wrap';
  } catch (e) {
    if (!/no hook/.test(String(e && e.message || e))) throw e;
    ctx.l.observe(addr, (_lab, r) => { try { noteEntry(kind, r); } catch { /* observation only */ } }, 'obs-t15d-' + label);
    return 'observe';
  }
}
function hexMirror(list) {
  if (!Array.isArray(list)) return null;
  return Buffer.from(list).toString('hex');
}

stdout('session ' + which + ' ops ' + spec.ops.length + ' hooks ' + spec.hooks + ' image ' + spec.image + '\n');
const t0 = Date.now();
let result;
try {
  result = await runZone({
    checkout: 'om-emu',
    outDir,
    outPath: join(outDir, 'session.jsonl'),
    tag: spec.id,
    candidate: spec.image === 'candidate',
    help: spec.help,
    rowLabel: spec.rowLabel,
    fatalShots: true,
    overlayCsv: spec.overlay,
    explanation: spec.explanation,
    change: spec.change,
    nvramSeed: spec.seed,
    clock: spec.clock,
    saveWitness: true,
    async drive(ctx) {
      labRef = ctx.l;
      installWatches(ctx.l);
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate, observe }) => {
        const setter = ctx.native(0x60063431) >>> 0;
        const getter = ctx.native(0x60063380) >>> 0;
        const howS = layer(ctx, setter, 'setter');
        const howG = layer(ctx, getter, 'getter');
        stdout('layer setter ' + howS + ' getter ' + howG + '\n');
        let n = 0;
        for (const op of spec.ops) {
          currentOp = op.id;
          detail = !!op.detail;
          n += 1;
          const before = snap(ctx.l.sim);
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, op.value); }
          catch (e) { error = String(e && e.stack || e); }
          const after = snap(ctx.l.sim);
          let getterWork = null;
          let getterLive = null;
          let cells5b82 = null;
          const wantRead = op.detail || op.action === 'load' || String(op.id).includes('assign') || String(op.id).includes('recall');
          if (wantRead) {
            try { getterWork = readGetter(ctx, 0x8b54, 163) & 0xffff; } catch (e) { getterWork = String(e && e.message || e); }
            try { getterLive = readGetter(ctx, 0x99a1, 0) & 0xffff; } catch (e) { getterLive = String(e && e.message || e); }
            try { cells5b82 = Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i) & 0xffff); } catch (e) { cells5b82 = String(e && e.message || e); }
          }
          const gateBefore = performed && performed.before;
          const gateAfter = performed && performed.after;
          let texts = gateAfter && gateAfter.texts ? { highlight: gateAfter.highlight || null, texts: gateAfter.texts } : null;
          if (!texts && (op.action === 'walk' || op.action === 'seek')) {
            try {
              const view = ctx.screen();
              texts = { highlight: view && view.highlight || null, texts: view && view.texts || [] };
            } catch (e) { texts = { error: String(e && e.message || e) }; }
          }
          const mirror = mirrorOf(ctx.l.sim);
          const row = {
            op: op.id, action: op.action, step: op.step || null, error,
            walk: performed && performed.result,
            before, after, getterWork, getterLive, cells5b82, mirror,
            gateCellsBefore: gateBefore && gateBefore.cells5b82 || null,
            gateCellsAfter: gateAfter && gateAfter.cells5b82 || null,
            gateMirrorBefore: hexMirror(gateBefore && gateBefore.mirror71),
            gateMirrorAfter: hexMirror(gateAfter && gateAfter.mirror71),
            texts,
          };
          appendFileSync(opPath, JSON.stringify(row) + '\n');
          if (op.id.endsWith('-a-read')) points.afterA = row;
          if (op.id.endsWith('-load')) points.afterLoad = row;
          if (op.id.endsWith('-assign-ok')) points.assign = row;
          if (op.id.endsWith('-after-assign')) points.afterAssign = row;
          if (op.id.endsWith('-b-read')) points.afterB = row;
          if (op.id.endsWith('-recall-ok')) points.recall = row;
          if (op.id.endsWith('-final')) points.final = row;
          stdout('op ' + n + ' ' + op.id + ' work ' + after.cells[163] + ' live ' + after.live + ' s8b64 ' + after.slot8b64 + ' s85d4 ' + after.slot85d4 + (error ? ' ERR' : '') + '\n');
          if (error) throw new Error(error);
          if (op.linkCheck) {
            try {
              const links = [observe.readGetter(0x1db1, 0), observe.readGetter(0x1dc1, 0)];
              appendFileSync(opPath, JSON.stringify({ op: op.id, when: 'links', links }) + '\n');
            } catch { /* link read is not the C1 question */ }
          }
        }
        currentOp = 'after-ops';
        detail = false;
      }, env);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
}
const summary = {
  which, ok: !!(result && result.ok), failed: result && result.failed || null, ms: Date.now() - t0,
  hooks: spec.hooks, image: spec.image, overlay: spec.overlay, hits: hitLines, calls: callLines,
  hitDrop, callDrop, seed: which === 'loaded' ? seedInfo.sha256 : null,
  points: Object.fromEntries(Object.entries(points).map(([k, row]) => [k, {
    op: row.op, error: row.error, walk: row.walk,
    before: row.before, after: row.after,
    getterWork: row.getterWork, getterLive: row.getterLive,
    cells5b82: row.cells5b82, mirror: row.mirror,
    gateMirrorBefore: row.gateMirrorBefore, gateMirrorAfter: row.gateMirrorAfter,
    texts: row.texts,
  }])),
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
writeFileSync(join(outDir, 'points.json'), JSON.stringify(summary.points, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, hits: hitLines, calls: callLines, hitDrop, callDrop }) + '\n');
await scriptExit(summary.ok ? 0 : 1);
