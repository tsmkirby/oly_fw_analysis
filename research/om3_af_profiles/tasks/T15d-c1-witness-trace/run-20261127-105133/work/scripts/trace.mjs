// Read-only C1 Assign/Recall trace. Does not change hook answers.
// One session per process: --dry imports only; hooked and stock each call runZone once.
import { createHash } from 'node:crypto';
import { appendFileSync, createWriteStream, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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

const dry = process.argv.includes('--dry');
const which = process.argv[2];
if (!dry && which !== 'hooked' && which !== 'stock' && which !== 'locate') {
  process.stderr.write('usage: node26 work/scripts/trace.mjs --dry\n       node26 work/scripts/trace.mjs hooked|stock|locate\n');
  process.exit(2);
}
const capId = dry ? '00' : (which === 'hooked' ? '03' : which === 'stock' ? '04' : '05');
const capCmd = dry ? 'node26 work/scripts/trace.mjs --dry' : 'node26 work/scripts/trace.mjs ' + which;
mkdirSync(resolve('work/out/cmd'), { recursive: true });
writeFileSync(resolve('work/out/cmd', capId + '-command.txt'), capCmd + '\n');
const capOut = createWriteStream(resolve('work/out/cmd', capId + '-stdout.txt'));
const capErr = createWriteStream(resolve('work/out/cmd', capId + '-stderr.txt'));
const origOut = process.stdout.write.bind(process.stdout);
const origErr = process.stderr.write.bind(process.stderr);
process.stdout.write = (chunk, encoding, cb) => { capOut.write(chunk); return origOut(chunk, encoding, cb); };
process.stderr.write = (chunk, encoding, cb) => { capErr.write(chunk); return origErr(chunk, encoding, cb); };
async function finish(code) {
  const note = dry ? 'not-counted dry-import' : 'counted';
  appendFileSync(resolve('work/out/cmd/ledger.md'), capId + ' ' + note + ' `' + capCmd + '` exit ' + code + '\n');
  writeFileSync(resolve('work/out/cmd', capId + '-exit.txt'), String(code) + '\n');
  await new Promise((res) => capOut.end(res));
  await new Promise((res) => capErr.end(res));
  process.exit(code);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
const { PLAN, C1_WITNESS, T15_CLOCK, T8_OVERLAY, SETUP } = await import(href('plan_v7.mjs'));

function pair(id, key, upIdle = 450, extra = {}) {
  return [
    { id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80, ...extra },
    { id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle },
  ];
}
function c1Ops(p) {
  const w = C1_WITNESS;
  return [
    { id: p + '-c1-v1', action: 'set', setterKey: w.key, index: w.index, value: w.v1, idleMs: 0, persistCheck: { kind: 'slot', key: w.key, index: w.index, value: w.v1 } },
    { id: p + '-c1-mode', action: 'switch', input: 'still_movie', value: 2, idleMs: 400 },
    ...pair(p + '-c1-menu', 'menu'),
    { id: p + '-c1-seek', action: 'seek', key: 'left', pattern: '@A02C@Custom Mode', max: 40, idleMs: 0 },
    { id: p + '-c1-custom', action: 'walk', pattern: '@A02C@Custom Mode', idleMs: 0 },
    { id: p + '-c1-c1', action: 'walk', pattern: '^C1$', idleMs: 0 },
    { id: p + '-c1-assign', action: 'walk', pattern: '^Assign$', idleMs: 0 },
    { id: p + '-c1-assign-ok', action: 'walk', pattern: '^(Set|Yes)$', optional: true, idleMs: 0, screenText: true, persistCheck: { kind: 'recordScreen' } },
    { id: p + '-c1-after-assign', action: 'check', idleMs: 0, persistCheck: { kind: 'unchangedSince', op: p + '-c1-v1' } },
    { id: p + '-c1-v2', action: 'set', setterKey: w.key, index: w.index, value: w.v2, idleMs: 0, persistCheck: { kind: 'slot', key: w.key, index: w.index, value: w.v2 } },
    { id: p + '-c1-recall', action: 'walk', pattern: '^Recall$', idleMs: 0 },
    { id: p + '-c1-recall-ok', action: 'walk', pattern: '^(Set|Yes)$', optional: true, idleMs: 0, persistCheck: { kind: 'slot', key: w.key, index: w.index, value: w.v1 } },
    { id: p + '-c1-after-recall', action: 'check', idleMs: 0, persistCheck: { kind: 'unchangedSince', op: p + '-c1-v1' } },
    { id: p + '-c1-home', action: 'home', max: 6, idleMs: 0, persistCheck: { kind: 'unchangedSince', op: p + '-c1-v1' } },
  ];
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
function canon(op) {
  const keys = Object.keys(op).sort();
  const out = {};
  for (const k of keys) out[k] = op[k] && typeof op[k] === 'object' && !Array.isArray(op[k]) ? canon(op[k]) : op[k];
  return out;
}
function sameOps(a, b) {
  return JSON.stringify(a.map(canon)) === JSON.stringify(b.map(canon));
}

const builtC1 = c1Ops('pao');
const builtIds = new Set(builtC1.map((o) => o.id));
const harnessC1 = PLAN.sessions['p-a-open'].ops.filter((o) => builtIds.has(o.id));
if (!sameOps(harnessC1, builtC1)) {
  const a = harnessC1.map(canon);
  const b = builtC1.map(canon);
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    const ja = JSON.stringify(a[i]);
    const jb = JSON.stringify(b[i]);
    if (ja !== jb) process.stderr.write('c1 mismatch ' + i + '\nH ' + ja + '\nB ' + jb + '\n');
  }
  process.stderr.write('c1Ops does not match plan_v7 p-a-open (' + a.length + ' vs ' + b.length + ')\n');
  await finish(1);
}

function specFor(kind) {
  const hooks = kind !== 'stock';
  const p = kind === 'stock' ? 'k2c' : 'pao';
  const ops = [...setupOps(p), ...bootOps(p, p + '-pose-landscape')];
  if (hooks) ops[ops.length - 1] = { ...ops[ops.length - 1], refreshAfter: true };
  ops.push(...c1Ops(p));
  if (hooks) {
    return {
      id: kind === 'locate' ? 't15d-locate' : 't15d-hooked', kind: 'persist', role: 'candidate', hooks: true, overlay: T8_OVERLAY, image: 'candidate',
      help: true, rowLabel: true, writerCalls: null, persist: true, clock: T15_CLOCK,
      explanation: kind === 'locate'
        ? 'T15d slot locate: same hooked c1Ops, plus one working-copy write of 0x8b54[163]=7 after v1 so Assign has a value that is not already in every bank. EMULATOR-ONLY. Role: behaviour.'
        : 'T15d hooked C1 trace: fresh boot then the p-a-open c1Ops, combined hook installed, no editor entry. EMULATOR-ONLY. Role: behaviour.',
      change: 'EMULATOR-ONLY combined AF-ON hook installed as in p-a-open. Role: behaviour.',
      ops,
    };
  }
  return {
    id: 't15d-stock', kind: 'persist', role: 'k2', hooks: false, overlay: null, image: 'stock',
    help: false, rowLabel: false, writerCalls: null, persist: true, clock: T15_CLOCK, stock: true,
    explanation: 'T15d stock C1 control: fresh boot, no AF-ON hook and no candidate overlay, then the same c1Ops. EMULATOR-ONLY. Role: behaviour.',
    change: 'none',
    ops,
  };
}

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

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

if (dry) {
  await import(href('real_v14.mjs'));
  await import(href('session_v4.mjs'));
  await import(href('afon_hooks_v13.mjs'));
  const env = await emuEnv(resolve('work/out'));
  if (env.modelMod.MODEL !== 'E147') {
    process.stderr.write('model ' + env.modelMod.MODEL + '\n');
    await finish(1);
  }
  for (const kind of ['hooked', 'stock']) {
    const spec = specFor(kind);
    const c1 = spec.ops.filter((o) => o.id.includes('-c1-'));
    process.stdout.write(kind + ' ops ' + spec.ops.length + ' c1 ' + c1.length + ' hooks ' + spec.hooks + ' image ' + spec.image + '\n');
    process.stdout.write(c1.map((o) => o.id).join(',') + '\n');
  }
  if (!existsSync(resolve(T8_OVERLAY))) {
    process.stderr.write('missing overlay ' + T8_OVERLAY + '\n');
    await finish(1);
  }
  process.stdout.write('witness ' + JSON.stringify(C1_WITNESS) + '\n');
  process.stdout.write('dry-ok\n');
  await finish(0);
}

const { runZone } = await import(href('session_v4.mjs'));
const { driveSession } = await import(href('real_v14.mjs'));
const { readGetter } = await import(href('afon_hooks_v13.mjs'));

const spec = specFor(which);
const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const callPath = join(outDir, 'calls.jsonl');
const hitPath = join(outDir, 'hits.jsonl');
const opPath = join(outDir, 'ops.jsonl');
const scanPath = join(outDir, 'scans.jsonl');
for (const p of [callPath, hitPath, opPath, scanPath]) writeFileSync(p, '');

const WORK = 0x62952724;
const LIVE = 0x6295946c;
const MODE = 0xa031eef7;
const EXT = 0xa031eeb0;
const HLE = 0xa2100007;
const INDEXES = [163, 240, 1338, 1646, 1648];
const CELL = Object.fromEntries(INDEXES.map((i) => [i, (WORK + i * 4) >>> 0]));
const RANGES = [];
let slotRanges = [];
function addRange(id, lo, n) {
  RANGES.push({ id: 't15d-' + id, lo: lo >>> 0, hi: (lo + n) >>> 0, kind: 3, stop: false });
  RANGES.push({ id: 't15d-' + id + 'a', lo: (lo + 0x40000000) >>> 0, hi: (lo + 0x40000000 + n) >>> 0, kind: 3, stop: false });
}
addRange('live99', LIVE, 1);
addRange('w163', CELL[163], 4);
addRange('w1338', CELL[1338], 4);
addRange('w240', CELL[240], 4);

const SCAN = [[0x60300000, 0x60480000], [0x62800000, 0x62e00000]];
let currentOp = 'before-drive';
let labRef = null;
let hitLines = 0;
let callLines = 0;
const hitAgg = new Map();
const HIT_CAP = 2500;
const CALL_CAP = 800;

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
  return { mode, live, cells };
}
function mirrorOf(sim) {
  try { return Buffer.from(sim.read(EXT, 71)).toString('hex'); } catch (e) { return String(e && e.message || e); }
}
function recordHit(rec) {
  const pc = rec.pc >>> 0;
  const aggKey = rec.dir + ':' + rec.id + ':' + pc.toString(16) + ':' + (rec.value >>> 0).toString(16);
  const n = (hitAgg.get(aggKey) || 0) + 1;
  hitAgg.set(aggKey, n);
  const detail = currentOp.includes('-c1-');
  if (!detail && !(rec.dir === 'w' && n <= 2)) return;
  if (detail && n > 4 && rec.dir === 'r') return;
  if (hitLines >= HIT_CAP) return;
  hitLines += 1;
  const row = {
    n: hitLines, op: currentOp, id: rec.id, dir: rec.dir, addr: rec.addr >>> 0,
    value: rec.value >>> 0, size: rec.size, pc, count: n,
  };
  if (detail && n === 1 && labRef) {
    try {
      const regs = labRef.sim.m.getRegs();
      row.regs = {
        d0: regs[0] >>> 0, d1: regs[1] >>> 0, d2: regs[2] >>> 0, d3: regs[3] >>> 0,
        a0: regs[4] >>> 0, a1: regs[5] >>> 0, a2: regs[6] >>> 0, a3: regs[7] >>> 0,
        sp: regs[8] >>> 0, mdr: regs[11] >>> 0,
      };
      const sp = row.regs.sp;
      const chain = [];
      for (let i = 0; i < 6; i++) chain.push(labRef.sim.u32((sp + i * 4) >>> 0) >>> 0);
      row.chain = chain;
    } catch (e) { row.regs = String(e && e.message || e); }
  }
  appendFileSync(hitPath, JSON.stringify(row) + '\n');
}
function installWatches(lab) {
  labRef = lab;
  const m = lab.sim.m;
  if (m.__t15d) { m.setWatchpoints([]); return; }
  const orig = m.setWatchpoints.bind(m);
  m.setWatchpoints = (list, opts = {}) => {
    const rest = (list || []).filter((r) => !String(r.id || '').startsWith('t15d-'));
    const userLog = opts.onLog;
    return orig([...rest, ...RANGES, ...slotRanges], {
      onLog(rec) {
        if (String(rec.id || '').startsWith('t15d-')) {
          try { recordHit(rec); } catch { /* observation only */ }
        }
        if (userLog) userLog(rec);
      },
    });
  };
  m.__t15d = true;
  m.setWatchpoints([]);
  process.stdout.write('watches-installed\n');
}
function noteEntry(kind, r) {
  const key = r.d0 & 0xffff;
  const index = r.d1 & 0xffff;
  const harness = (r.mdr >>> 0) === HLE;
  const keep = (key === 0x99a1 && index === 0) || (key === 0x8b54 && INDEXES.includes(index));
  if (!keep) return;
  if (!currentOp.includes('-c1-') && !harness) return;
  if (callLines >= CALL_CAP) return;
  callLines += 1;
  const row = {
    n: callLines, op: currentOp, kind, key, index,
    value: kind === 'setter' ? (r.a1 >>> 0) : null,
    mdr: r.mdr >>> 0, pc: r.pc >>> 0, harness,
  };
  if (labRef) {
    try { row.mem = snap(labRef.sim); } catch { row.mem = null; }
  }
  appendFileSync(callPath, JSON.stringify(row) + '\n');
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
function readSpan(sim, lo, hi) {
  const chunks = [];
  const step = 0x10000;
  for (let a = lo; a < hi; a += step) {
    const n = Math.min(step, hi - a);
    try { chunks.push(Buffer.from(sim.read(a >>> 0, n))); }
    catch (e) { return { error: String(e && e.message || e), at: a }; }
  }
  return { buf: Buffer.concat(chunks, hi - lo) };
}
function findSig(buf, sig, base) {
  const hits = [];
  if (!buf || !sig.length) return hits;
  let from = 0;
  while (hits.length < 80) {
    const i = buf.indexOf(sig, from);
    if (i < 0) break;
    hits.push((base + i) >>> 0);
    from = i + 1;
  }
  return hits;
}
function scanSlot(sim, why) {
  const sig1338 = Buffer.from(sim.read(CELL[1338], 32));
  const sig163 = Buffer.from(sim.read(CELL[163], 16));
  const work163 = u32(sim, CELL[163]);
  const found = [];
  for (const [lo, hi] of SCAN) {
    const got = readSpan(sim, lo, hi);
    if (got.error) { found.push({ lo, error: got.error, at: got.at }); continue; }
    const hits1338 = findSig(got.buf, sig1338, lo);
    const hits163 = findSig(got.buf, sig163, lo);
    const interesting = [];
    for (const addr of hits1338) {
      const base = (addr - 1338 * 4) >>> 0;
      const self = base === WORK || base === ((WORK + 0x40000000) >>> 0);
      let at163 = null;
      try { at163 = u32(sim, (base + 163 * 4) >>> 0); } catch { at163 = null; }
      interesting.push({ sig: 'i1338', addr, base, self, at163, work163 });
    }
    found.push({ lo, hi, bytes: hi - lo, n1338: hits1338.length, n163: hits163.length, hits: interesting });
  }
  let saves = [];
  try {
    const list = labRef && labRef.__saves ? labRef.__saves : [];
    saves = list.map((s) => {
      const data = s.data ? Buffer.from(s.data) : null;
      const row = { kind: s.kind, name: s.name || null, bytes: data ? data.length : (s.data ? 1 : 0) };
      if (data) {
        row.sig1338 = findSig(data, sig1338, 0).slice(0, 8);
        row.sig163 = findSig(data, sig163, 0).slice(0, 8);
        if (data.length >= 205492) row.m205488 = data.readUInt32LE(205488);
      }
      return row;
    });
  } catch (e) { saves = [{ error: String(e && e.message || e) }]; }
  const bases = [];
  for (const range of found) {
    for (const hit of range.hits || []) bases.push(hit.base);
  }
  if (currentOp.endsWith('-c1-v1') && slotRanges.length === 0) {
    const uniq = [...new Set(bases)].filter((b) => b !== WORK && b !== ((WORK + 0x40000000) >>> 0));
    slotRanges = uniq.slice(0, 40).map((b, i) => ({
      id: 't15d-slot' + i, lo: (b + 163 * 4) >>> 0, hi: (b + 163 * 4 + 4) >>> 0, kind: 2, stop: false,
    }));
    try { labRef.sim.m.setWatchpoints([]); } catch { /* reinstalled by the wrapper */ }
    process.stdout.write('slot-watches ' + slotRanges.length + '\n');
  }
  const row = {
    op: currentOp, why, sig1338: sig1338.toString('hex'), sig163: sig163.toString('hex'), work163,
    ranges: found.map((range) => ({ ...range, hits: (range.hits || []).map((h) => ({ base: h.base, self: h.self, at163: h.at163 })) })),
    saves: saves.map((s) => ({ kind: s.kind, name: s.name, bytes: s.bytes, sig1338: s.sig1338, sig163: s.sig163, m205488: s.m205488 })),
  };
  appendFileSync(scanPath, JSON.stringify(row) + '\n');
  process.stdout.write('scan ' + why + ' ' + currentOp + '\n');
}

process.stdout.write('session ' + which + ' ops ' + spec.ops.length + ' hooks ' + spec.hooks + ' image ' + spec.image + '\n');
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
    nvramSeed: null,
    clock: spec.clock,
    saveWitness: true,
    async drive(ctx) {
      labRef = ctx.l;
      labRef.__saves = ctx.nvramSaves;
      installWatches(ctx.l);
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate, observe }) => {
        const setter = ctx.native(0x60063431) >>> 0;
        const getter = ctx.native(0x60063380) >>> 0;
        const howS = layer(ctx, setter, 'setter');
        const howG = layer(ctx, getter, 'getter');
        process.stdout.write('layer setter ' + howS + ' getter ' + howG + '\n');
        let n = 0;
        for (const op of spec.ops) {
          currentOp = op.id;
          n += 1;
          process.stdout.write('op ' + n + ' ' + op.id + '\n');
          const before = snap(ctx.l.sim);
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, op.value); }
          catch (e) { error = String(e && e.stack || e); }
          const after = snap(ctx.l.sim);
          let getter99 = null;
          let cells5b82 = null;
          if (op.id.includes('-c1-v') || op.id.includes('assign-ok') || op.id.includes('recall-ok') || op.id.includes('after-')) {
            try { getter99 = readGetter(ctx, 0x99a1, 0) & 0xffff; } catch (e) { getter99 = String(e && e.message || e); }
            try { cells5b82 = Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i) & 0xffff); } catch (e) { cells5b82 = String(e && e.message || e); }
          }
          let texts = null;
          if (op.action === 'walk' || op.action === 'seek' || op.screenText) {
            try {
              const view = ctx.screen();
              texts = { highlight: view && view.highlight || null, texts: view && view.texts || [] };
            } catch (e) { texts = { error: String(e && e.message || e) }; }
          }
          appendFileSync(opPath, JSON.stringify({
            op: op.id, action: op.action, error,
            walk: performed && performed.result,
            before, after, getter99, cells5b82,
            mirror: mirrorOf(ctx.l.sim),
            texts,
          }) + '\n');
          if (op.id.endsWith('-c1-v1') || op.id.endsWith('-c1-assign-ok') || op.id.endsWith('-c1-v2') || op.id.endsWith('-c1-recall-ok')) {
            try { scanSlot(ctx.l.sim, 'after'); } catch (e) { appendFileSync(scanPath, JSON.stringify({ op: op.id, error: String(e && e.stack || e) }) + '\n'); }
          }
          if (which === 'locate' && op.id.endsWith('-c1-v1')) {
            ctx.l.call(setter, { d0: 0x8b54, d1: 163, a1: 7 });
            process.stdout.write('plant work163 ' + u32(ctx.l.sim, CELL[163]) + ' live ' + ctx.l.sim.read(LIVE, 1)[0] + '\n');
          }
          if (error) throw new Error(error);
          if (op.linkCheck) {
            try {
              const links = [observe.readGetter(0x1db1, 0), observe.readGetter(0x1dc1, 0)];
              appendFileSync(opPath, JSON.stringify({ op: op.id, when: 'links', links }) + '\n');
            } catch { /* link read is not the C1 question */ }
          }
        }
        currentOp = 'after-ops';
      }, env);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  process.stderr.write(result.failed + '\n');
}
const agg = [...hitAgg.entries()].map(([k, n]) => ({ k, n })).sort((a, b) => b.n - a.n).slice(0, 60);
const summary = {
  which, ok: !!(result && result.ok), failed: result && result.failed || null, ms: Date.now() - t0,
  hooks: spec.hooks, image: spec.image, hits: hitLines, calls: callLines, agg,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
process.stdout.write(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, hits: hitLines, calls: callLines }) + '\n');
await finish(summary.ok ? 0 : 1);
