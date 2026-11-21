// T13g observation 1. Read-only instrumentation on the accepted disp-seed-a harness.
// Imports harness modules from the T13d run; does not modify them or OM-Emu.
// Memory watches log CPU accesses of 0xa33ca384..0xa33ca38d and the P1 alias.
// Getter, display-size and converter entries are observed and the hook's own
// function is returned unchanged (passthrough of its answer).
import { registerHooks } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const WS = path.resolve('C:/Dev/OM3-tasks/T13g-afon-size-through-halfpress/ws');
const HARNESS = path.join(WS, 'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness');
const MISSING_REF = path.resolve(HARNESS, '../../ref');
const REAL_REF = path.join(WS, 'ref');
const OUT = path.join(WS, 'work/out/obs');
const SESSION = path.join(WS, 'work/out/session');
const CMD = path.join(WS, 'work/out/cmd');

const CONSUMER = 0xa33ca384;
const ALIAS = 0x633ca384;
const HALF = 0xa33f2ce0;
const OWNER = 0xa031ed04;
const MODE = 0xa031eef7;
const MIRROR = 0xa031eeb0;
const LIVE_1DD1 = 0x62920982;
const GETTER = 0x60063380;
const SIZE_CALL = 0x6041a1fb;
const DISP_CALL = 0x6041935b;
const CALL_CONV = 0x60a8f71f;
const BACK_CONV = 0x60a8f726;
const WATCH_FROM = 'seed-a-e8';
const WATCH_TO = 'seed-a-e10';

function rewriteHarnessRef() {
  // The harness file's real path is under the research tree. Its ../../ref import
  // points at a ref directory that was never copied next to that run.
  const harnessReal = fs.realpathSync.native(HARNESS);
  const missing = path.resolve(harnessReal, '../../ref');
  const realRef = fs.realpathSync.native(REAL_REF);
  const fromUrl = pathToFileURL(missing).href.replace(/\/?$/, '/').toLowerCase();
  const toUrl = pathToFileURL(realRef).href.replace(/\/?$/, '/');
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
        let url = null;
        try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
        if (url && url.toLowerCase().startsWith(fromUrl)) return nextResolve(toUrl + url.slice(fromUrl.length), context);
      }
      return nextResolve(specifier, context);
    },
  });
}

function hex(v) {
  if (v === null || v === undefined) return null;
  return '0x' + (v >>> 0).toString(16);
}

function bytesAt(sim, addr, n) {
  return Array.from(sim.read(addr >>> 0, n));
}

function progress(line) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.appendFileSync(path.join(OUT, 'progress.txt'), line + '\n');
}

function captureRegs(l) {
  const regs = l.sim.m.getRegs();
  const names = ['d0', 'd1', 'd2', 'd3', 'a0', 'a1', 'a2', 'a3', 'sp', 'pc', 'psw', 'mdr'];
  const named = {};
  for (let i = 0; i < names.length; i++) named[names[i]] = hex(regs[i]);
  const sp = regs[8] >>> 0;
  const stack = [];
  for (let i = 0; i < 12; i++) {
    try { stack.push(hex(l.sim.u32((sp + i * 4) >>> 0))); }
    catch { stack.push(null); break; }
  }
  return { regs: named, stack };
}

function overlaps(off, size, target) {
  return off <= target && off + size > target;
}

const bag = {
  phase: 'boot',
  inConv: false,
  entries: [],
  entryCapHit: 0,
  conv: [],
  writes: [],
  writeDropped: 0,
  reads: new Map(),
  readOther: 0,
  errors: [],
  edges: [],
  armed: false,
  sites: {},
  refresh: null,
};

function noteEntry(row) {
  if (bag.entries.length >= 20000) { bag.entryCapHit += 1; return; }
  bag.entries.push(row);
}

function installObservers(ctx) {
  const sites = new Map([
    [ctx.native(GETTER) >>> 0, 'getter'],
    [ctx.native(SIZE_CALL) >>> 0, 'size'],
    [ctx.native(DISP_CALL) >>> 0, 'disp'],
    [ctx.native(CALL_CONV) >>> 0, 'conv'],
    [ctx.native(BACK_CONV) >>> 0, 'conv-back'],
  ]);
  for (const [a, name] of sites) bag.sites[name] = hex(a);
  const pending = [];
  const origHook = ctx.l.hook.bind(ctx.l);
  ctx.l.hook = (addr, fn, label, ...rest) => {
    const kind = sites.get(addr >>> 0);
    if (!kind) return origHook(addr, fn, label, ...rest);
    return origHook(addr, (h, r) => {
      if (kind === 'conv') bag.inConv = true;
      if (kind === 'conv-back') bag.inConv = false;
      const key = r.d0 & 0xffff;
      const index = r.d1 & 0xffff;
      const watched = bag.armed;
      const want = kind === 'conv' || kind === 'conv-back'
        || (kind === 'getter' && key === 0x1dd1)
        || kind === 'size'
        || (kind === 'disp' && (watched || key === 0x1dd1));
      if (!want) return fn(h, r);
      let t = null;
      try { t = ctx.l.lab_time(); } catch { t = null; }
      const row = {
        kind, phase: bag.phase, t, key, index,
        back: hex(r.mdr), pc: hex(r.pc), a0: hex(r.a0),
        inConv: bag.inConv,
      };
      if (kind === 'getter' || kind === 'size' || (kind === 'disp' && key === 0x1dd1)) {
        try {
          row.owner = ctx.l.sim.read(OWNER, 1)[0];
          row.mode = ctx.l.sim.read(MODE, 1)[0];
          if (key === 0x1dd1 && index < 10) {
            row.mirror = ctx.l.sim.read(MIRROR + 0x16 + index, 1)[0];
            row.live = ctx.l.sim.read(LIVE_1DD1 + index, 1)[0];
          }
        } catch (e) { row.readError = String(e && e.message || e); }
      }
      if (kind === 'getter' || kind === 'size') {
        pending.push(row);
        if (pending.length > 64) pending.shift();
      }
      const result = fn(h, r);
      try {
        const now = ctx.l.sim.m.getRegs();
        row.d0After = hex(now[0]);
        row.pcAfter = hex(now[9]);
      } catch { /* the return hook records the answer */ }
      if (kind === 'conv' || kind === 'conv-back') bag.conv.push({ kind, phase: bag.phase, t, back: row.back });
      else noteEntry(row);
      return result;
    }, label, ...rest);
  };
  const origRt = ctx.l.hook_rt.bind(ctx.l);
  ctx.l.hook_rt = (addr, fn, label, ...rest) => origRt(addr, (h, r) => {
    const site = hex(addr);
    for (let i = pending.length - 1; i >= 0; i--) {
      if (pending[i].back === site && pending[i].retHook == null) {
        pending[i].retHook = hex(r.d0);
        pending.splice(i, 1);
        break;
      }
    }
    return fn(h, r);
  }, label, ...rest);
}

function armWatches(ctx) {
  const onLog = (rec) => {
    try {
      const id = rec.id;
      const base = id === 'a' ? CONSUMER : ALIAS;
      const addr = rec.addr >>> 0;
      const off = (addr - base) | 0;
      if (off < 0 || off > 9) return;
      const size = rec.size | 0;
      const dir = rec.dir;
      const sizeByte = overlaps(off, size, 4) || overlaps(off, size, 6);
      if (dir === 'r' && !sizeByte) { bag.readOther += 1; return; }
      let t = null;
      try { t = ctx.l.lab_time(); } catch { t = null; }
      if (dir === 'w') {
        if (bag.writes.length >= 4000) { bag.writeDropped += 1; return; }
        const hit = {
          id, off, size, dir, addr: hex(addr), pc: hex(rec.pc), value: hex(rec.value),
          insns: rec.insns, t, phase: bag.phase,
        };
        try {
          const cap = captureRegs(ctx.l);
          hit.regs = cap.regs;
          hit.stack = cap.stack;
          hit.consumer = bytesAt(ctx.l.sim, CONSUMER, 10);
          hit.half = bytesAt(ctx.l.sim, HALF, 10);
        } catch (e) { hit.capError = String(e && e.message || e); }
        bag.writes.push(hit);
        return;
      }
      const key = id + ':' + off + ':' + size + ':' + (rec.pc >>> 0).toString(16);
      const prev = bag.reads.get(key);
      if (prev) { prev.count += 1; prev.lastT = t; prev.lastPhase = bag.phase; return; }
      const hit = {
        id, off, size, dir, addr: hex(addr), pc: hex(rec.pc), value: hex(rec.value),
        count: 1, firstT: t, lastT: t, firstPhase: bag.phase, lastPhase: bag.phase,
      };
      try {
        const cap = captureRegs(ctx.l);
        hit.regs = cap.regs;
        hit.stack = cap.stack;
      } catch (e) { hit.capError = String(e && e.message || e); }
      bag.reads.set(key, hit);
    } catch (e) {
      if (bag.errors.length < 20) bag.errors.push('watch ' + String(e && e.message || e));
    }
  };
  ctx.l.sim.m.setWatchpoints([
    { id: 'a', lo: CONSUMER, hi: CONSUMER + 10, kind: 3, stop: false },
    { id: 'p', lo: ALIAS, hi: ALIAS + 10, kind: 3, stop: false },
  ], { onLog });
  bag.armed = true;
}

function disarm(ctx) {
  try { ctx.l.sim.m.setWatchpoints([]); } catch (e) { bag.errors.push('disarm ' + String(e && e.message || e)); }
  bag.armed = false;
}

function snap(ctx, op) {
  const sim = ctx.l.sim;
  let t = null;
  try { t = ctx.l.lab_time(); } catch { t = null; }
  return {
    id: op.id, t, owner: sim.read(OWNER, 1)[0], mode: sim.read(MODE, 1)[0],
    consumer: bytesAt(sim, CONSUMER, 10),
    half: bytesAt(sim, HALF, 10),
    live: bytesAt(sim, LIVE_1DD1, 2),
    mirror: bytesAt(sim, MIRROR + 0x16, 2),
  };
}

function edgeTime(id, when) {
  const row = bag.edges.find((e) => e.id === id && e.when === when);
  return row ? row.t : null;
}

function slimRefresh(record) {
  if (!record) return null;
  const chain = new Set();
  for (const w of bag.writes) {
    chain.add(w.pc);
    if (w.regs) for (const v of Object.values(w.regs)) chain.add(v);
    for (const s of w.stack || []) chain.add(s);
  }
  const windows = [
    ['e8', edgeTime('seed-a-e8', 'before'), edgeTime('seed-a-e8', 'after')],
    ['e9', edgeTime('seed-a-e9', 'before'), edgeTime('seed-a-e9', 'after')],
    ['e10', edgeTime('seed-a-e10', 'before'), edgeTime('seed-a-e10', 'after')],
  ];
  const hist = { e8: {}, e9: {}, e10: {}, other: {} };
  const rows = [];
  let seen = 0;
  const take = (c, bucket) => {
    seen += 1;
    const back = c.back == null ? null : hex(c.back);
    const key = c.key >>> 0;
    let span = 'other';
    for (const [name, t0, t1] of windows) {
      if (t0 != null && t1 != null && c.t >= t0 && c.t <= t1) { span = name; break; }
    }
    const h = hist[span];
    const hk = '0x' + key.toString(16);
    h[hk] = (h[hk] || 0) + 1;
    const keep = key === 0x1dd1 || c.substituted === true || span === 'e9' || (back && chain.has(back));
    if (!keep) return;
    rows.push({
      bucket, span, t: c.t, key, index: c.index, back, ret: c.ret,
      substituted: c.substituted === true, refresh: c.refresh ?? null, category: c.category ?? null,
    });
  };
  for (const w of record.windows || []) for (const c of w.calls || []) take(c, 'window');
  for (const c of record.outside || []) take(c, 'outside');
  for (const c of record.orphans || []) take(c, 'orphan');
  return {
    windows: (record.windows || []).length,
    outside: (record.outside || []).length,
    orphans: (record.orphans || []).length,
    calls: seen,
    kept: rows.length,
    hist,
    rows,
  };
}

function dump() {
  fs.mkdirSync(OUT, { recursive: true });
  const reads = [...bag.reads.values()].sort((a, b) => (a.firstT ?? 0) - (b.firstT ?? 0));
  const body = {
    sites: bag.sites,
    edges: bag.edges,
    writes: bag.writes,
    writeDropped: bag.writeDropped,
    reads,
    readOther: bag.readOther,
    entries: bag.entries,
    entryCapHit: bag.entryCapHit,
    conv: bag.conv,
    errors: bag.errors,
    refresh: bag.refresh,
  };
  fs.writeFileSync(path.join(OUT, 'trace.json'), JSON.stringify(body));
  const brief = {
    edges: bag.edges.map((e) => ({ id: e.id, when: e.when, owner: e.owner, consumer: e.consumer, half: e.half, live: e.live, mirror: e.mirror })),
    writes: bag.writes.length,
    writeDropped: bag.writeDropped,
    readPcs: reads.length,
    readOther: bag.readOther,
    entries: bag.entries.length,
    entryCapHit: bag.entryCapHit,
    conv: bag.conv.length,
    refreshCalls: bag.refresh ? bag.refresh.calls : null,
    errors: bag.errors,
  };
  fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(brief, null, 2) + '\n');
  progress('dump writes=' + bag.writes.length + ' reads=' + reads.length + ' entries=' + bag.entries.length);
}

function openLogs() {
  fs.mkdirSync(CMD, { recursive: true });
  fs.writeFileSync(path.join(CMD, '02.cmd.txt'), 'node26 work/scripts/obs-e9.mjs\n');
  const outStream = fs.createWriteStream(path.join(CMD, '02.out'));
  const errStream = fs.createWriteStream(path.join(CMD, '02.err'));
  const fwd = (stream) => (chunk, enc, cb) => {
    const ok = stream.write(chunk, enc, cb);
    return ok;
  };
  process.stdout.write = fwd(outStream);
  process.stderr.write = fwd(errStream);
  process.on('exit', (code) => {
    try { fs.writeFileSync(path.join(CMD, '02.exit'), String(code ?? 0) + '\n'); } catch { /* recorded by the shell if this fails */ }
    try { outStream.end(); errStream.end(); } catch { /* closed with the process */ }
  });
}

async function main() {
  process.chdir(WS);
  if (!process.env.OM_EMU_MODEL) process.env.OM_EMU_MODEL = 'E147';
  openLogs();
  rewriteHarnessRef();
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(SESSION, { recursive: true });
  progress('start ' + new Date().toISOString() + ' model=' + process.env.OM_EMU_MODEL + ' nvram=' + process.env.OM_EMU_NVRAM);
  const harnessUrl = (f) => pathToFileURL(path.join(HARNESS, f)).href;
  const { driveSession } = await import(harnessUrl('real_v7.mjs'));
  const { runZone } = await import(harnessUrl('session_v2.mjs'));
  const { sessionsOf } = await import(harnessUrl('plan_v2.mjs'));
  const spec = sessionsOf('display-a')[0];
  if (!spec || spec.id !== 'disp-seed-a') throw new Error('plan session ' + (spec && spec.id));
  progress('ops ' + spec.ops.map((o) => o.id).join(','));
  const k1eA = JSON.parse(fs.readFileSync(path.join(REAL_REF, 'tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/ref-k1e-a.json'), 'utf8'));
  const use = (p) => import(pathToFileURL(path.resolve(WS, 'om-emu', 'emu', p)).href);
  let ctxHeld = null;
  const result = await runZone({
    checkout: path.join(WS, 'om-emu'),
    outDir: SESSION,
    outPath: path.join(SESSION, 'session-disp-seed-a.jsonl'),
    tag: 'disp-seed-a',
    candidate: spec.image === 'candidate',
    help: spec.help,
    rowLabel: spec.rowLabel,
    fatalShots: true,
    overlayCsv: spec.overlay,
    explanation: spec.explanation,
    change: spec.change,
    async drive(ctx) {
      ctxHeld = ctx;
      installObservers(ctx);
      const modelMod = await use('src/fw/model.mjs');
      const menuMod = await use('src/lab/menu.mjs');
      const display = await use('src/lab/display.mjs');
      const png = await use('checks/lib/png.mjs');
      const vscMod = await use('src/dev/vsc.mjs');
      const c1 = await use('src/dev/vsccompose.mjs');
      const c2 = await use('src/dev/vsccompose2.mjs');
      const board = await use('src/fw/board.mjs');
      const env = {
        modelMod, menuMod,
        wordsToRgb: display.words_to_rgb,
        writePng: png.write_png,
        refs: { idlePeriodMs: k1eA.idlePeriodMs, boundMs: k1eA.boundMs },
        outDir: SESSION,
        passive: { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D },
        presence: () => ({ ok: true, problems: [] }),
      };
      if (modelMod.MODEL !== 'E147') throw new Error('model ' + modelMod.MODEL);
      try {
        await driveSession(ctx, spec, async ({ gate, observe }) => {
          for (const op of spec.ops) {
            bag.phase = op.id;
            progress('op ' + op.id + ' ' + new Date().toISOString());
            if (op.id === WATCH_FROM) {
              try { armWatches(ctx); progress('armed'); }
              catch (e) { bag.errors.push('arm ' + String(e && e.stack || e)); }
            }
            const before = snap(ctx, op);
            before.when = 'before';
            bag.edges.push(before);
            const r = await gate.perform(op);
            const after = snap(ctx, op);
            after.when = 'after';
            after.passFrame = r && r.after && r.after.frame ? r.after.frame.sha256 : null;
            bag.edges.push(after);
            progress('done ' + op.id + ' consumer=' + after.consumer.join(','));
            if (op.id === WATCH_TO) {
              disarm(ctx);
              bag.refresh = slimRefresh(observe.refreshRecord());
              progress('stopped after ' + op.id);
              break;
            }
          }
          if (!bag.refresh) bag.refresh = slimRefresh(observe.refreshRecord());
        }, env);
      } finally {
        if (bag.armed) disarm(ctx);
        dump();
      }
    },
  });
  progress('runZone ok=' + (result && result.ok) + ' failed=' + (result && result.failed ? String(result.failed).split('\n')[0] : ''));
  const reached = bag.edges.some((e) => e.id === 'seed-a-e9' && e.when === 'after');
  if (!reached) process.exitCode = 1;
  if (ctxHeld) progress('held');
}

main().catch((e) => {
  bag.errors.push(String(e && e.stack || e));
  try { dump(); } catch { /* the progress file still has the last op */ }
  try { process.stderr.write(String(e && e.stack || e) + '\n'); } catch { /* stderr stream may already be closed */ }
  progress('FATAL ' + String(e && e.stack || e));
  process.exitCode = 1;
});
