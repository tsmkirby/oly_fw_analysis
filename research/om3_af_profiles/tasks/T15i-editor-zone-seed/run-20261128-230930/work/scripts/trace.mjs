// T15i zone-seed trace. Passthrough reads, except the labelled trial write of 0x8b54[163] and [240].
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
const CAP = { dry: '00', nohook: '01', cand: '02', trial: '03' };
const capArg = process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : CAP[which];
const WORK = 0x62952724;
const EXT = 0xa031eeb0;
const INDEXES = [163, 240];

function aliasOf(addr) {
  const a = addr >>> 0;
  if (a >= 0x60000000 && a < 0x80000000) return (a + 0x40000000) >>> 0;
  if (a >= 0xa0000000 && a < 0xc0000000) return (a - 0x40000000) >>> 0;
  return null;
}
function readU32(sim, addr) {
  const b = sim.read(addr >>> 0, 4);
  return ((b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24)) >>> 0);
}
function workAt(index) {
  return (WORK + index * 4) >>> 0;
}

const capCmd = dry
  ? 'node26 work/scripts/trace.mjs --dry'
  : ('node26 work/scripts/trace.mjs ' + which + (/^\d\d$/.test(capArg || '') ? ' ' + capArg : '') + (which === 'trial' ? ' ' + process.argv[4] + ' ' + process.argv[5] : ''));

function stdout(s) {
  writeSync(1, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* before the directory exists */ }
}
function stderr(s) {
  writeSync(2, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* before the directory exists */ }
}

mkdirSync(resolve('work/out/cmd'), { recursive: true });
if (!capId || (dry && which !== 'dry') || (!dry && !CAP[which])) {
  stderr('usage: node26 work/scripts/trace.mjs --dry\n       node26 work/scripts/trace.mjs nohook|cand [NN]\n       node26 work/scripts/trace.mjs trial NN <cell163> <cell240>\n');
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
let readGetterWord;
let profileOf;
let recordOfCells;
let decode;
let encode;
try {
  ({ PLAN, T15_CLOCK } = await import(href('plan_v13.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession, readGetterWord } = await import(href('real_v21.mjs')));
  ({ profileOf, recordOfCells } = await import(href('afon_hooks_v13.mjs')));
  ({ decode, encode } = await import(href('codec_v3.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}

const fixB = JSON.parse(readFileSync(join(HARNESS, 'fixtures/profile_b.json'), 'utf8'));
const wantProfile = fixB.profile;
const wantEncode = Array.from(encode(wantProfile));
function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function pair(id, key, upIdle = 400) {
  return [
    { id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 },
    { id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle },
  ];
}
function untilId(ops, id) {
  const i = ops.findIndex((op) => op.id === id);
  if (i < 0) throw new Error('missing ' + id);
  return ops.slice(0, i + 1);
}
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
    step: profile.step,
    kind: profile.kind,
    priority: profile.priority,
    aux90d1: profile.aux90d1,
    current: profile.current,
  };
}

const zk = PLAN.sessions.zk1e;
const pbs = PLAN.sessions['p-b-save'];
const exitProbe = [
  ...pair('edit-open', 'up'),
  ...pair('edit-back', 'down'),
  ...pair('edit-ok', 'ok'),
];

if (dry) {
  const pbsOps = untilId(pbs.ops, 'pbs-presave');
  stdout('fixture-zone ' + wantProfile.zone.landscape + ' kind ' + wantProfile.kind + ' dim ' + wantProfile.dim.join(',') + ' pos ' + wantProfile.position.landscape + '\n');
  stdout('fixture-encode ' + JSON.stringify(wantEncode) + '\n');
  stdout('profileOf-mirror-matches ' + same(profileOf(fixB.mirror71), wantProfile) + '\n');
  stdout('zk1e ops ' + zk.ops.length + ' hooks ' + zk.hooks + ' image ' + zk.image + ' overlay ' + (zk.overlay ? 'yes' : 'no') + ' last ' + zk.ops.at(-1).id + '\n');
  stdout('control extra ' + exitProbe.map((op) => op.id).join(',') + '\n');
  stdout('pbs ops ' + pbsOps.length + ' hooks ' + pbs.hooks + ' image ' + pbs.image + ' persist ' + !!pbs.persist + ' clock ' + T15_CLOCK + '\n');
  stdout('pbs-from ' + pbsOps[0].id + ' through ' + pbsOps.at(-1).id + '\n');
  const exits = pbsOps.filter((op) => op.id.startsWith('pbs-exit') || op.id === 'pbs-presave').map((op) => op.id);
  stdout('exit ' + exits.join(',') + '\n');
  if (zk.hooks !== false || pbs.hooks !== true) { stderr('hook flags\n'); scriptExit(1); }
  if (pbsOps.at(-1).id !== 'pbs-presave') { stderr('plan does not end at presave\n'); scriptExit(1); }
  stdout('dry ok\n');
  scriptExit(0);
}

function memWork(sim) {
  const out = {};
  for (const index of INDEXES) {
    const at = workAt(index);
    const alias = aliasOf(at);
    const value = readU32(sim, at);
    const aliasValue = alias === null ? null : readU32(sim, alias);
    out[index] = { at, alias, value, aliasValue, same: value === aliasValue };
  }
  return out;
}
function getterWork(ctx) {
  try {
    return {
      163: readGetterWord(ctx, 0x8b54, 163),
      240: readGetterWord(ctx, 0x8b54, 240),
    };
  } catch (e) {
    return { error: String(e && e.message || e) };
  }
}
function writeWork(ctx, index, value) {
  const bytes = Buffer.alloc(4);
  bytes.writeUInt32LE(value >>> 0, 0);
  const at = workAt(index);
  const alias = aliasOf(at);
  ctx.l.sim.write(at, bytes);
  ctx.l.sim.write(alias, Buffer.from(bytes));
  return { index, value, at, alias, trial: true };
}
function liveOf(after) {
  const half = after && after.half;
  if (!half) return null;
  return {
    k99a1: half.k99a1,
    k84d1: half.k84d1,
    k1dd1: half.k1dd1,
    k88b2: half.k88b2,
    k5962: half.k5962,
    k90d1: half.k90d1,
  };
}
function sampleOf(ctx, after) {
  const mirror = after && after.mirror71;
  let profile = null;
  try { profile = mirror && mirror.length === 71 ? profileOf(mirror) : null; } catch (e) { profile = { error: String(e && e.message || e) }; }
  const cells = after && after.cells5b82 ? after.cells5b82 : null;
  let record = null;
  let decoded = null;
  if (cells && cells.length === 16) {
    record = Array.from(recordOfCells(cells));
    try { decoded = landOf(decode(Uint8Array.from(record))); } catch { decoded = null; }
  }
  return {
    screen: after ? after.screen : null,
    flag: after ? after.flag : null,
    work: memWork(ctx.l.sim),
    getter: getterWork(ctx),
    live: liveOf(after),
    target: after ? after.target : null,
    halfTarget: after ? after.halfTarget : null,
    land: landOf(profile),
    fullEqualsFixture: !!(profile && !profile.error && same(profile, wantProfile)),
    record,
    decoded,
    recordEqualsEncodeB: !!(record && same(record, wantEncode)),
    persist: after ? after.persist : null,
  };
}

const trial163 = which === 'trial' ? Number(process.argv[4]) : null;
const trial240 = which === 'trial' ? Number(process.argv[5]) : null;
if (which === 'trial' && (!Number.isInteger(trial163) || !Number.isInteger(trial240) || trial163 < 0 || trial240 < 0 || trial163 > 0xffffffff || trial240 > 0xffffffff)) {
  stderr('trial cells must be unsigned 32-bit integers\n');
  scriptExit(2);
}

let spec;
if (which === 'nohook') {
  spec = {
    ...zk,
    id: 't15i-nohook',
    hooks: false,
    image: 'stock',
    overlay: null,
    help: false,
    rowLabel: false,
    explanation: 'T15i no-hooks stock control. Base image, no overlay, no combined hook and no candidate hooks. The zone-candidate keys, then Up, Down and OK. EMULATOR-ONLY. Role: behaviour.',
    change: 'none',
    ops: [...zk.ops, ...exitProbe],
  };
} else if (which === 'cand') {
  spec = {
    ...zk,
    id: 't15i-cand',
    ops: [...zk.ops, ...exitProbe],
    explanation: 'T15i candidate-image control without the combined hook. Same image and overlay as zk1e, then Up, Down and OK. EMULATOR-ONLY. Role: behaviour.',
  };
} else {
  spec = { ...pbs, id: 't15i-trial', ops: untilId(pbs.ops, 'pbs-presave') };
}

const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const samplePath = join(outDir, 'samples.jsonl');
writeFileSync(samplePath, '');

let states = {};
if (which === 'trial') {
  const cellsPath = resolve('work/out/cand/cells.json');
  states = JSON.parse(readFileSync(cellsPath, 'utf8'));
}

const carryPath = join(outDir, 'carry.jsonl');
if (which === 'trial') writeFileSync(carryPath, '');
const carryRows = [];
const cur = { id: null };
const t0 = Date.now();
let result;
let failedOp = null;

function noteCarry(row) {
  if (!row || (row.step !== 'work-seed' && row.step !== 'work-restore')) return;
  let mirrorZone = null;
  let kind = null;
  let dim = null;
  let position = null;
  try {
    const profile = profileOf(Array.from(cur.sim.read(EXT, 71)));
    mirrorZone = profile.zone.landscape;
    kind = profile.kind;
    dim = profile.dim;
    position = profile.position.landscape;
  } catch (e) {
    mirrorZone = String(e && e.message || e);
  }
  const rec = {
    op: cur.id,
    step: row.step,
    why: row.why || null,
    seeded: row.seeded || null,
    restored: row.restored || null,
    mirrorZone,
    kind,
    dim,
    position,
  };
  carryRows.push(rec);
  appendFileSync(carryPath, JSON.stringify(rec) + '\n');
}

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
      cur.sim = ctx.l.sim;
      if (which === 'trial') {
        const origEmit = ctx.emit.bind(ctx);
        ctx.emit = (role, row) => {
          if (role === 'behaviour') noteCarry(row);
          return origEmit(role, row);
        };
      }
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate }) => {
        const saved = {};
        let n = 0;
        let trialWrite = null;
        async function one(op) {
          n += 1;
          cur.id = op.id;
          let value = op.value;
          if (op.valueFrom) {
            const st = states[op.valueFrom.op];
            if (!st) throw new Error(op.id + ' value source ' + op.valueFrom.op + ' not recorded');
            value = st.half[op.valueFrom.cell][op.valueFrom.index];
            if (typeof value !== 'number') throw new Error(op.id + ' value source cell');
          }
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, value); }
          catch (e) { error = String(e && e.stack || e); }
          const after = performed && performed.after;
          if (after && after.half && which !== 'trial') {
            saved[op.id] = {
              half: after.half,
              target: after.target,
              halfTarget: after.halfTarget,
              screen: after.screen,
              flag: after.flag,
            };
          }
          const view = after ? sampleOf(ctx, after) : null;
          let trial = null;
          if (which === 'trial' && op.id === 'pbs-exit-enter' && !error) {
            const writes = [writeWork(ctx, 163, trial163), writeWork(ctx, 240, trial240)];
            const afterWrite = {
              work: memWork(ctx.l.sim),
              getter: getterWork(ctx),
            };
            trial = {
              label: 'trial',
              note: 'After seedWork, both aliases of 0x8b54[163] and [240] are written. view is the post-seed sample; after is the post-write sample.',
              writes,
              before: view ? { work: view.work, getter: view.getter, land: view.land } : null,
              after: afterWrite,
            };
            trialWrite = trial;
          }
          const row = { n, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null, error: error ? error.split('\n')[0] : null, view, trial };
          appendFileSync(samplePath, JSON.stringify(row) + '\n');
          const w = view && view.work;
          const live = view && view.live;
          const zone = live && live.k99a1 ? live.k99a1[0] : null;
          stdout('op ' + n + ' ' + op.id + (error ? ' ERR' : '')
            + (view ? ' screen ' + view.screen : '')
            + (w ? ' c163 ' + w[163].value + '/' + w[163].aliasValue + ' c240 ' + w[240].value + '/' + w[240].aliasValue : '')
            + (zone !== null ? ' zone ' + zone + ' kind ' + live.k84d1[0] + ' pos ' + live.k5962[0] : '')
            + (view && view.land ? ' mir ' + view.land.zone + '/' + view.land.position + '/' + view.land.kind : '')
            + '\n');
          writeFileSync(join(outDir, 'progress.txt'), op.id + '\n');
          if (error) {
            failedOp = op.id;
            throw new Error(error);
          }
          return performed;
        }
        for (const op of spec.ops) await one(op);
        if (which !== 'trial') writeFileSync(join(outDir, 'cells.json'), JSON.stringify(saved));
        if (trialWrite) writeFileSync(join(outDir, 'trial-write.json'), JSON.stringify(trialWrite, null, 2) + '\n');
      }, env);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
}

const summary = {
  which,
  ok: !!(result && result.ok) && !failedOp,
  failed: failedOp || (result && result.failed) || null,
  ms: Date.now() - t0,
  hooks: spec.hooks,
  image: spec.image,
  overlay: spec.overlay || null,
  candidateFlag: spec.image === 'candidate',
  ops: spec.ops.length,
  trial: which === 'trial' ? { cell163: trial163, cell240: trial240 } : null,
  carryRows: carryRows.length,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, failed: summary.failed }) + '\n');
scriptExit(summary.ok ? 0 : 1);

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
