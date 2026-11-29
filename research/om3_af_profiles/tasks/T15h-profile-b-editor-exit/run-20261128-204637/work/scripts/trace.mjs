// T15h editor-exit trace. Passthrough only: no hook answer is changed.
// --dry imports the harness and builds the plans. It does not call runZone.
import { appendFileSync, fsyncSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '/run-20261128-193013/ref/';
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

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const dry = process.argv.includes('--dry');
const which = dry ? 'dry' : process.argv[2];
const CAP = { dry: '00', stock: '01', hooked: '02' };
const capArg = process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : CAP[which];
const capCmd = dry ? 'node26 work/scripts/trace.mjs --dry' : ('node26 work/scripts/trace.mjs ' + which + (/^\d\d$/.test(capArg || '') ? ' ' + capArg : ''));
const EXT = 0xa031eeb0;
const EXT_CACHED = 0x6031eeb0;
const IMAGE_BASE = 0x60021020;
const REPORT = new Set([
  'pbs-custom-flag-clear',
  'pbs-zcand-custom-af-up',
  'pbs-exit-enter',
  'pbs-exit-open-down', 'pbs-exit-open-up',
  'pbs-exit-back-down', 'pbs-exit-back-up',
  'pbs-exit-ok-down', 'pbs-exit-ok-up',
  'pbs-presave',
]);

function stdout(s) {
  writeSync(1, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* before the directory exists */ }
}
function stderr(s) {
  writeSync(2, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* before the directory exists */ }
}

mkdirSync(resolve('work/out/cmd'), { recursive: true });
if (!capId) {
  stderr('usage: node26 work/scripts/trace.mjs --dry\n       node26 work/scripts/trace.mjs stock|hooked\n');
  process.exit(2);
}
writeFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), '');
writeFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), '');
const origLog = console.log;
const origErr = console.error;
console.log = (...args) => {
  const s = args.map((x) => (typeof x === 'string' ? x : String(x))).join(' ') + '\n';
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* closed */ }
  if (!s.startsWith('{')) origLog(...args);
};
console.error = (...args) => {
  const s = args.map((x) => (typeof x === 'string' ? x : String(x))).join(' ') + '\n';
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* closed */ }
  origErr(...args);
};

function scriptExit(code) {
  mkdirSync(resolve('work/out/cmd'), { recursive: true });
  writeFileSync(resolve('work/out/cmd', capId + '-command.txt'), capCmd + '\n');
  writeFileSync(resolve('work/out/cmd', capId + '-script-exit.txt'), String(code) + '\n');
  try { fsyncSync(1); } catch { /* a pipe may refuse fsync */ }
  try { fsyncSync(2); } catch { /* a pipe may refuse fsync */ }
  process.exit(code);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261128-193013/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;

let PLAN;
let T15_CLOCK;
let runZone;
let driveSession;
let captureState;
let readGetter;
let profileOf;
let recordOfCells;
let decode;
let encode;
let writeMirrorBytes;
let writeMode;
let T15_UNNAMED;
let T15_NAMED;
try {
  ({ PLAN, T15_CLOCK } = await import(href('plan_v13.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession } = await import(href('real_v21.mjs')));
  ({ captureState } = await import(href('state_v1.mjs')));
  ({
    readGetter, profileOf, recordOfCells, writeMirrorBytes, writeMode, T15_UNNAMED, T15_NAMED,
  } = await import(href('afon_hooks_v13.mjs')));
  ({ decode, encode } = await import(href('codec_v3.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}

const fixB = JSON.parse(readFileSync(join(HARNESS, 'fixtures/profile_b.json'), 'utf8'));
const wantProfile = fixB.profile;
const wantEncode = Array.from(encode(wantProfile));

function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function landOf(profile) {
  if (!profile) return null;
  return {
    zone: profile.zone.landscape,
    position: profile.position.landscape,
    exif6Zone: profile.zone.exif6,
    exif6Position: profile.position.exif6,
    exif8Zone: profile.zone.exif8,
    exif8Position: profile.position.exif8,
    size: profile.size,
    dim: profile.dim,
    kind: profile.kind,
    current: profile.current,
  };
}
const WANT_LAND = landOf(wantProfile);
function landLeft(profile) {
  const g = landOf(profile);
  if (!g) return true;
  return g.zone !== WANT_LAND.zone || g.position !== WANT_LAND.position || g.kind !== WANT_LAND.kind
    || g.current !== WANT_LAND.current || g.size !== WANT_LAND.size || !same(g.dim, WANT_LAND.dim);
}
function untilId(ops, id) {
  const i = ops.findIndex((op) => op.id === id);
  if (i < 0) throw new Error('missing ' + id);
  return ops.slice(0, i + 1);
}
function pair(id, key, upIdle = 400) {
  return [
    { id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 },
    { id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle },
  ];
}
function disasm(pc) {
  const p = pc >>> 0;
  if (p >= 0x50000000 && p < 0x70000000) return (p - 0x50000000 + IMAGE_BASE) >>> 0;
  return p;
}
function stackLines() {
  const s = (new Error()).stack || '';
  return s.split('\n').map((l) => l.trim()).filter((l) => l.includes('afon_hooks_v13.mjs') || l.includes('trace.mjs')).slice(0, 8);
}
function overlap(addr, len, lo, hi) {
  const a = addr >>> 0;
  return a < hi && a + len > lo;
}

const pbs = PLAN.sessions['p-b-save'];
const zk = PLAN.sessions.zk1e;
const pbsOps = untilId(pbs.ops, 'pbs-presave');
const stockOps = [
  ...zk.ops,
  ...pair('stock-exit-open', 'up'),
  ...pair('stock-exit-back', 'down'),
  ...pair('stock-exit-ok', 'ok'),
];

if (dry) {
  const got = [15, 167, 3, 33, 2, 240, 10, 7, 57, 40, 68, 68, 66, 68, 36, 73, 34, 34, 0, 0, 2, 94, 1, 143, 12, 0];
  stdout('fixture-profile ' + JSON.stringify(landOf(wantProfile)) + '\n');
  stdout('fixture-encode ' + JSON.stringify(wantEncode) + '\n');
  stdout('profileOf-mirror-matches ' + same(profileOf(fixB.mirror71), wantProfile) + '\n');
  stdout('retained-got-decode ' + JSON.stringify(landOf(decode(Uint8Array.from(got)))) + '\n');
  stdout('pbs ops ' + pbsOps.length + ' hooks ' + pbs.hooks + ' image ' + pbs.image + ' persist ' + !!pbs.persist + ' clock ' + T15_CLOCK + '\n');
  stdout('pbs-from ' + pbsOps[0].id + ' through ' + pbsOps.at(-1).id + '\n');
  stdout('report ' + pbsOps.filter((op) => REPORT.has(op.id)).map((op) => op.id).join(',') + '\n');
  const sources = new Set();
  for (const op of pbsOps) if (op.valueFrom) sources.add(op.valueFrom.op + ':' + op.valueFrom.cell + '[' + op.valueFrom.index + ']');
  stdout('valueFrom ' + [...sources].join(',') + '\n');
  stdout('zk1e ops ' + zk.ops.length + ' hooks ' + zk.hooks + ' image ' + zk.image + ' last ' + zk.ops.at(-1).id + '\n');
  stdout('stock ops ' + stockOps.length + ' extra ' + stockOps.slice(zk.ops.length).map((op) => op.id).join(',') + '\n');
  if (pbsOps.at(-1).id !== 'pbs-presave') { stderr('plan does not end at presave\n'); scriptExit(1); }
  if (zk.hooks !== false || pbs.hooks !== true) { stderr('hook flags\n'); scriptExit(1); }
  stdout('dry ok\n');
  scriptExit(0);
}

function viewOf(state) {
  const mirror = state && state.mirror71;
  let profile = null;
  let profileError = null;
  try { profile = mirror && mirror.length === 71 ? profileOf(mirror) : null; }
  catch (e) { profileError = String(e && e.message || e); }
  const cells = state && state.cells5b82 ? state.cells5b82 : null;
  let rec = null;
  let decoded = null;
  if (cells && cells.length === 16) {
    rec = Array.from(recordOfCells(cells));
    decoded = decode(Uint8Array.from(rec));
  }
  const half = state && state.half ? state.half : null;
  const zoneCells = half ? {
    k99a1: half.k99a1, k84d1: half.k84d1, k1dd1: half.k1dd1, k88b2: half.k88b2,
    k5962: half.k5962, k9a41: half.k9a41, k1df1: half.k1df1,
  } : null;
  return {
    screen: state.screen, flag: state.flag, owner: state.owner, poseWord: state.poseWord,
    target: state.target, halfTarget: state.halfTarget, zoneCells,
    mirror71: mirror || null,
    profile, profileError, land: landOf(profile),
    landLeft: landLeft(profile),
    fullEqualsFixture: !!(profile && same(profile, wantProfile)),
    cells, unnamed: cells ? T15_UNNAMED.map((i) => cells[i]) : null,
    named: cells ? T15_NAMED.map((i) => cells[i]) : null,
    record: rec, decoded: landOf(decoded), decodedFull: decoded,
    recordEqualsEncodeB: !!(rec && same(rec, wantEncode)),
    persist: state.persist || null,
  };
}

async function emuEnv(dir) {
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
    outDir: dir, refs: { idlePeriodMs: 1, boundMs: 1, display: {} }, presence: () => ({ ok: true, problems: [] }),
  };
}

const spec = which === 'stock'
  ? { ...zk, id: 't15h-stock', ops: stockOps }
  : { ...pbs, id: 't15h-hooked', ops: pbsOps };
const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const stepPath = join(outDir, 'steps.jsonl');
writeFileSync(stepPath, '');

let states = {};
if (which === 'hooked') {
  states = JSON.parse(readFileSync(resolve('work/out/stock/cells.json'), 'utf8'));
}

const cur = { id: null };
const jsHits = [];
const cpuHits = [];
const persistEvents = [];
let watchJs = false;
let jsDropped = 0;
let cpuDropped = 0;
const JS_CAP = 4000;
const CPU_CAP = 4000;

function armWatches(ctx) {
  watchJs = true;
  const sim = ctx.l.sim;
  if (!sim.__t15hWatch) {
    const prev = sim.observer;
    const note = (address, data) => {
      try {
        if (!watchJs || !data || !data.length) return;
        const a = address >>> 0;
        const n = data.length;
        if (!overlap(a, n, EXT, EXT + 71) && !overlap(a, n, EXT_CACHED, EXT_CACHED + 71)) return;
        if (jsHits.length >= JS_CAP) { jsDropped += 1; return; }
        jsHits.push({
          op: cur.id, addr: a, len: n,
          bytes: Array.from(data.subarray(0, Math.min(n, 71))),
          stack: stackLines(),
        });
      } catch (e) {
        jsHits.push({ op: cur.id, error: String(e && e.message || e) });
      }
    };
    if (prev) {
      const origWrite = typeof prev.onWrite === 'function' ? prev.onWrite.bind(prev) : null;
      prev.onWrite = (address, data) => {
        if (origWrite) origWrite(address, data);
        note(address, data);
      };
    } else {
      sim.observer = {
        beforeRun() {},
        onStop() {},
        onG() {},
        onWrite(address, data) { note(address, data); },
      };
    }
    sim.__t15hWatch = true;
  }
  try {
    ctx.l.sim.m.setWatchpoints([
      { id: 'mirror', lo: EXT, hi: EXT + 71, kind: 2, stop: false },
      { id: 'mirrora', lo: EXT_CACHED, hi: EXT_CACHED + 71, kind: 2, stop: false },
    ], {
      onLog(rec) {
        try {
          if (cpuHits.length >= CPU_CAP) { cpuDropped += 1; return; }
          cpuHits.push({
            op: cur.id, id: rec.id, addr: rec.addr >>> 0, size: rec.size, value: rec.value >>> 0,
            pc: rec.pc >>> 0, disasm: disasm(rec.pc),
          });
        } catch (e) {
          cpuHits.push({ op: cur.id, error: String(e && e.message || e) });
        }
      },
    });
    return null;
  } catch (e) {
    return String(e && e.message || e);
  }
}

function takeHits(bucket, from) {
  const out = bucket.slice(from);
  return out;
}

const t0 = Date.now();
let result;
let failedOp = null;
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
    clock: spec.persist ? spec.clock : undefined,
    saveWitness: !!spec.persist,
    async drive(ctx) {
      const origEmit = ctx.emit.bind(ctx);
      ctx.emit = (role, row) => {
        if (role === 'behaviour' && row && (row.step === 'afon-store' || row.step === 'afon-load')) {
          persistEvents.push({
            op: cur.id, step: row.step, why: row.why || null,
            decoded: row.decoded === undefined ? null : row.decoded,
            before: row.before || null, after: row.after || null, cells: row.cells || null,
          });
        }
        return origEmit(role, row);
      };
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate, observe }) => {
        let jsFrom = 0;
        let cpuFrom = 0;
        let n = 0;
        let armed = false;
        const saved = {};
        async function one(op) {
          n += 1;
          cur.id = op.id;
          if (which === 'hooked' && !armed && op.id === 'pbs-custom-flag-clear') {
            const problem = armWatches(ctx);
            armed = true;
            stdout('watches ' + (problem || 'on') + '\n');
            jsFrom = jsHits.length;
            cpuFrom = cpuHits.length;
          }
          if (op.refreshBefore && spec.hooks) observe.hooksRefresh();
          let value = op.value;
          if (op.valueFrom) {
            const st = states[op.valueFrom.op];
            if (!st) throw new Error(op.id + ' value source ' + op.valueFrom.op + ' not recorded');
            value = st.half[op.valueFrom.cell][op.valueFrom.index];
            if (typeof value !== 'number') throw new Error(op.id + ' value source cell');
          }
          const beforeJs = jsHits.length;
          const beforeCpu = cpuHits.length;
          const beforePersist = persistEvents.length;
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, value); }
          catch (e) { error = String(e && e.stack || e); }
          if (op.refreshAfter && spec.hooks) observe.hooksRefresh();
          const after = performed && performed.after;
          if (which === 'stock' && after && after.half && !op.id.startsWith('stock-')) {
            saved[op.id] = JSON.parse(JSON.stringify({ half: after.half, target: after.target, halfTarget: after.halfTarget, screen: after.screen, flag: after.flag }));
            if (op.id === 'custom-s1-up') writeFileSync(join(outDir, 'cells.json'), JSON.stringify(saved));
          }
          const fromClear = pbsOps.findIndex((x) => x.id === 'pbs-custom-flag-clear');
          const at = pbsOps.findIndex((x) => x.id === op.id);
          const interesting = which === 'stock'
            ? (op.id === 'custom-s1-down' || op.id === 'custom-s1-up' || op.id.startsWith('stock-exit-'))
            : (op.id.startsWith('trial-') || (armed && at >= fromClear));
          if (interesting && after) {
            const row = {
              n, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null,
              error: error ? error.split('\n')[0] : null,
              view: viewOf(after),
              jsWrites: takeHits(jsHits, beforeJs),
              cpuWrites: takeHits(cpuHits, beforeCpu),
              persist: persistEvents.slice(beforePersist),
            };
            appendFileSync(stepPath, JSON.stringify(row) + '\n');
          }
          const land = after && after.mirror71 && after.mirror71.length === 71 ? landOf(profileOf(after.mirror71)) : null;
          stdout('op ' + n + ' ' + op.id + (error ? ' ERR' : '') + (land ? ' zone ' + land.zone + ' pos ' + land.position + ' kind ' + land.kind + ' cur ' + land.current : '') + '\n');
          writeFileSync(join(outDir, 'progress.txt'), op.id + '\n');
          if (error) {
            failedOp = op.id;
            throw new Error(error);
          }
          return performed;
        }
        for (const op of spec.ops) await one(op);
        if (which === 'stock') writeFileSync(join(outDir, 'cells.json'), JSON.stringify(saved));
        if (which === 'hooked') {
          const lines = readFileSync(stepPath, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
          const clear = lines.find((r) => r.op === 'pbs-custom-flag-clear');
          const first = lines.find((r) => r.view && r.view.landLeft);
          const mirror = clear && clear.view && clear.view.mirror71;
          const trial = { first: first ? first.op : null, steps: [] };
          if (!mirror) {
            trial.error = 'flag-clear mirror absent';
          } else {
            cur.id = 'trial-restore';
            writeMirrorBytes(ctx, mirror);
            writeMode(ctx, 0);
            const restored = viewOf(captureState(ctx, readGetter, null));
            const cells = Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i));
            restored.cells = cells;
            restored.record = Array.from(recordOfCells(cells));
            restored.decodedFull = decode(Uint8Array.from(restored.record));
            restored.decoded = landOf(restored.decodedFull);
            restored.recordEqualsEncodeB = same(restored.record, wantEncode);
            trial.restored = { land: restored.land, fullEqualsFixture: restored.fullEqualsFixture, landLeft: restored.landLeft, stores: restored.persist };
            let alt;
            const bad = trial.first;
            if (!bad) alt = [...pair('trial-ok', 'ok')];
            else if (bad === 'pbs-exit-enter') alt = [...pair('trial-open', 'up'), ...pair('trial-back', 'down'), ...pair('trial-ok', 'ok')];
            else if (bad.startsWith('pbs-exit-open')) alt = [{ id: 'trial-enter', action: 'enter', idleMs: 200 }, ...pair('trial-ok', 'ok')];
            else if (bad.startsWith('pbs-exit-back')) alt = [{ id: 'trial-enter', action: 'enter', idleMs: 200 }, ...pair('trial-open', 'up'), ...pair('trial-ok', 'ok')];
            else if (bad.startsWith('pbs-exit-ok')) alt = [{ id: 'trial-enter', action: 'enter', idleMs: 200 }, ...pair('trial-open', 'up'), ...pair('trial-back', 'down'), ...pair('trial-menu', 'menu')];
            else alt = [{ id: 'trial-enter', action: 'enter', idleMs: 200 }, ...pair('trial-ok', 'ok')];
            trial.alt = alt.map((op) => op.id);
            trial.why = bad || 'none';
            try {
              for (const op of alt) {
                const performed = await one(op);
                trial.steps.push({ op: op.id, land: performed && performed.after ? landOf(profileOf(performed.after.mirror71)) : null, persist: performed && performed.after ? performed.after.persist : null });
              }
              const endCells = Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i));
              const endRec = Array.from(recordOfCells(endCells));
              trial.end = {
                record: endRec,
                decoded: landOf(decode(Uint8Array.from(endRec))),
                recordEqualsEncodeB: same(endRec, wantEncode),
                persistEvents: persistEvents.filter((e) => e.op && String(e.op).startsWith('trial-')),
              };
            } catch (e) {
              trial.error = String(e && e.stack || e).split('\n')[0];
              if (failedOp && String(failedOp).startsWith('trial-')) failedOp = null;
            }
          }
          writeFileSync(join(outDir, 'trial.json'), JSON.stringify(trial, null, 2) + '\n');
          stdout('trial ' + JSON.stringify({ first: trial.first, alt: trial.alt, equals: trial.end && trial.end.recordEqualsEncodeB, error: trial.error || null }) + '\n');
        }
        stdout('jsWrites ' + (jsHits.length - jsFrom) + ' dropped ' + jsDropped + ' cpuWrites ' + (cpuHits.length - cpuFrom) + ' dropped ' + cpuDropped + '\n');
      }, env);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
}
const summary = {
  which, ok: !!(result && result.ok) && !failedOp,
  failed: failedOp || (result && result.failed) || null,
  ms: Date.now() - t0,
  hooks: spec.hooks, image: spec.image, ops: spec.ops.length,
  jsWrites: jsHits.length, jsDropped, cpuWrites: cpuHits.length, cpuDropped,
  persistEvents: persistEvents.length,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
writeFileSync(join(outDir, 'persist.json'), JSON.stringify(persistEvents, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, failed: summary.failed }) + '\n');
scriptExit(summary.ok ? 0 : 1);
