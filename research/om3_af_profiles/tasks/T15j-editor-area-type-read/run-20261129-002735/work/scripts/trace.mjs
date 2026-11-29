// T15j area-type trace. Passthrough logs of getter 0x60063380 and setter 0x60063431.
// The labelled trial may write named mirror bytes before pbs-exit-enter. Nothing else writes.
// --dry imports the harness and prints the plan. It does not call runZone.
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
const CAP = { dry: '00', cand: '01', hooked: '02', trial: '03' };
const capArg = process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : CAP[which];
const HLE_SENTINEL = 0xa2100007;
const EXT_CACHED = 0x6031eeb0;
const MODE_ADDR = 0xa031eef7;
const RET_ZONE = 0x60a8f71c;
const RET_SIZE = 0x60a8f757;
const RET_POS = 0x60a8f76e;
const RET_PLUS9 = 0x60a8f789;

const capCmd = dry
  ? 'node26 work/scripts/trace.mjs --dry'
  : ('node26 work/scripts/trace.mjs ' + which + (capArg && /^\d\d$/.test(capArg) ? ' ' + capArg : ''));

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
  stderr('usage: node26 work/scripts/trace.mjs --dry\n       node26 work/scripts/trace.mjs cand|hooked|trial [NN]\n');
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
let profileOf;
let recordOfCells;
let decode;
let encode;
let LAYOUT;
let EXT;
let GETTER;
let SETTER;
let CONSTRUCTION;
let installCombined;
try {
  ({ PLAN, T15_CLOCK } = await import(href('plan_v13.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession, CONSTRUCTION } = await import(href('real_v21.mjs')));
  ({ profileOf, recordOfCells, LAYOUT, EXT, GETTER, SETTER, installCombined } = await import(href('afon_hooks_v13.mjs')));
  ({ decode, encode } = await import(href('codec_v3.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}

const fixB = JSON.parse(readFileSync(join(HARNESS, 'fixtures/profile_b.json'), 'utf8'));
const wantProfile = fixB.profile;
const wantMirror = fixB.mirror71;
const wantEncode = Array.from(encode(wantProfile));
const HALF_NAME = {
  0x99a1: 'k99a1', 0x9a41: 'k9a41', 0x5962: 'k5962', 0x1dd1: 'k1dd1', 0x84d1: 'k84d1',
  0x88b2: 'k88b2', 0x90d1: 'k90d1', 0x5a11: 'k5a11', 0x1de1: 'k1de1', 0x1df1: 'k1df1',
};
function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
function hex(n) { return '0x' + (n >>> 0).toString(16); }
function untilId(ops, id) {
  const i = ops.findIndex((op) => op.id === id);
  if (i < 0) throw new Error('missing ' + id);
  return ops.slice(0, i + 1);
}
function landOf(profile) {
  if (!profile || profile.error) return null;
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
function mirrorAt(mirror, key, index) {
  const row = LAYOUT[key];
  const off = row.off + index * row.width;
  if (row.width === 2) return mirror[off] | (mirror[off + 1] << 8);
  return mirror[off];
}
function maskOf(key, raw) {
  const row = LAYOUT[key];
  const mask = row && row.width === 2 ? 0xffff : 0xff;
  return (raw >>> 0) & mask;
}
function bank0Rows(half, mirror) {
  const rows = [];
  for (const keyText of Object.keys(LAYOUT)) {
    const key = Number(keyText);
    const row = LAYOUT[key];
    const cells = half[HALF_NAME[key]];
    const indexes = key === 0x90d1 ? [...Array(row.n).keys()] : [0];
    for (const index of indexes) {
      const live = cells[index];
      const fixture = mirrorAt(mirror, key, index);
      rows.push({
        key, index, name: HALF_NAME[key], live, fixture, differ: live !== fixture,
      });
    }
  }
  return rows;
}

const zk = PLAN.sessions.zk1e;
const pbs = PLAN.sessions['p-b-save'];
const pbsThroughUp = untilId(pbs.ops, 'pbs-exit-open-down');
const pbsThroughPresave = untilId(pbs.ops, 'pbs-presave');

if (dry) {
  const sources = new Set();
  for (const op of pbsThroughPresave) if (op.valueFrom) sources.add(op.valueFrom.op + ':' + op.valueFrom.cell + '[' + op.valueFrom.index + ']');
  stdout('fixture-zone ' + wantProfile.zone.landscape + ' kind ' + wantProfile.kind + ' aux90d1 ' + wantProfile.aux90d1 + ' pos ' + wantProfile.position.landscape + ' dim ' + wantProfile.dim.join(',') + '\n');
  stdout('fixture-encode ' + JSON.stringify(wantEncode) + '\n');
  stdout('profileOf-mirror-matches ' + same(profileOf(wantMirror), wantProfile) + '\n');
  stdout('zk1e ops ' + zk.ops.length + ' hooks ' + zk.hooks + ' image ' + zk.image + ' overlay ' + (zk.overlay ? 'yes' : 'no') + ' last ' + zk.ops.at(-1).id + '\n');
  stdout('pbs-through-up ' + pbsThroughUp.length + ' last ' + pbsThroughUp.at(-1).id + ' hooks ' + pbs.hooks + ' image ' + pbs.image + ' persist ' + !!pbs.persist + '\n');
  stdout('pbs-through-presave ' + pbsThroughPresave.length + ' last ' + pbsThroughPresave.at(-1).id + ' clock ' + T15_CLOCK + '\n');
  stdout('valueFrom ' + [...sources].join(',') + '\n');
  stdout('getter ' + hex(GETTER) + ' setter ' + hex(SETTER) + '\n');
  if (zk.hooks !== false || pbs.hooks !== true) { stderr('hook flags\n'); scriptExit(1); }
  if (pbsThroughUp.at(-1).id !== 'pbs-exit-open-down') { stderr('up edge\n'); scriptExit(1); }
  stdout('dry ok\n');
  scriptExit(0);
}

const WINDOW = {
  cand: { from: 'edit-open-down', through: 'edit-open-down' },
  hooked: { from: 'pbs-exit-enter', through: 'pbs-exit-open-down' },
  trial: { from: 'pbs-exit-enter', through: 'pbs-presave' },
};
const windowSpec = WINDOW[which];

const capture = {
  on: false,
  op: null,
  n: 0,
  rows: [],
  getterAddr: 0,
  setterAddr: 0,
  sim: null,
  lab: null,
  installed: false,
};

function answerOf(kind, back) {
  const site = back >>> 0;
  if (site === RET_PLUS9) return 'hook-constant';
  if (kind === 'setter' || site === RET_ZONE || site === RET_SIZE || site === RET_POS) return 'mirror';
  return 'mirror';
}
function armReturn(lab, rec, rr) {
  const site = rr.mdr >>> 0;
  if (site < 0x60000000 || site >= 0x70000000) {
    rec.retNote = 'no-return-hook';
    return;
  }
  if (lab.hooks.has(site)) {
    rec.retNote = 'return-busy';
    return;
  }
  try {
    lab.hook_rt(site, (_h, ret) => {
      if (rec.value === null) rec.value = ret.d0 & 0xffff;
      rec.retNote = 'return-hook';
      try { lab.hooks.delete(site); } catch { /* already gone */ }
      capture.origPassthrough(ret);
    }, 'obs-t15j-ret', true);
    rec.retNote = 'return-armed';
  } catch (e) {
    rec.retNote = 'return-failed';
    rec.retError = String(e && e.message || e);
  }
}
function installTrafficWrap(lab) {
  if (capture.installed) return;
  capture.installed = true;
  capture.lab = lab;
  capture.origPassthrough = lab.passthrough.bind(lab);
  const prevHook = lab.hook.bind(lab);
  const stack = [];
  lab.passthrough = (rr) => {
    const rec = stack.at(-1);
    if (rec && rec.via === null) {
      rec.via = 'passthrough';
      if (rec.kind === 'setter') rec.value = maskOf(rec.key, rr.a1 >>> 0);
      else armReturn(lab, rec, rr);
    }
    return capture.origPassthrough(rr);
  };
  lab.hook = (addr, fn, label, ...rest) => {
    const a = addr >>> 0;
    if (a !== capture.getterAddr && a !== capture.setterAddr) return prevHook(addr, fn, label, ...rest);
    const kind = a === capture.getterAddr ? 'getter' : 'setter';
    return prevHook(addr, (h, r) => {
      if (!capture.on) return fn(h, r);
      const back = r.mdr >>> 0;
      const rec = {
        n: ++capture.n,
        op: capture.op,
        kind,
        key: r.d0 & 0xffff,
        index: r.d1 & 0xffff,
        value: null,
        raw: kind === 'setter' ? (r.a1 >>> 0) : null,
        via: null,
        back,
        caller: back === HLE_SENTINEL ? 'harness' : 'firmware',
        mode: null,
        retNote: null,
      };
      try { rec.mode = capture.sim.read(MODE_ADDR, 1)[0]; } catch { rec.mode = null; }
      try { rec.t = lab.lab_time(); } catch { rec.t = null; }
      stack.push(rec);
      capture.rows.push(rec);
      const origFinish = h.finish.bind(h);
      h.finish = (rr, val) => {
        if (rec.via === null) {
          rec.via = answerOf(kind, back);
          if (kind === 'setter') rec.value = maskOf(rec.key, r.a1 >>> 0);
          else rec.value = val && val.d0 != null ? (val.d0 & 0xffff) : null;
        }
        return origFinish(rr, val);
      };
      try {
        return fn(h, r);
      } finally {
        h.finish = origFinish;
        if (rec.via === null) rec.via = 'unknown';
        stack.pop();
      }
    }, label, ...rest);
  };
}

function readMirror(sim) {
  return {
    ext: Array.from(sim.read(EXT, 71)),
    cached: Array.from(sim.read(EXT_CACHED, 71)),
  };
}
function writeTrialSlots(sim, slots) {
  const before = readMirror(sim);
  let mode = null;
  try { mode = sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
  if (mode === 1) throw new Error('trial write while MODE is 1');
  const ordered = slots.slice().sort((a, b) => (a.key === 0x90d1 ? 0 : 1) - (b.key === 0x90d1 ? 0 : 1) || a.key - b.key || a.index - b.index);
  const wrote = [];
  for (const slot of ordered) {
    const row = LAYOUT[slot.key];
    if (!row || slot.index < 0 || slot.index >= row.n) throw new Error('trial slot ' + hex(slot.key) + '[' + slot.index + ']');
    const off = row.off + slot.index * row.width;
    const buf = Buffer.alloc(row.width);
    const value = slot.value & (row.width === 2 ? 0xffff : 0xff);
    if (row.width === 2) buf.writeUInt16LE(value, 0);
    else buf[0] = value;
    sim.write((EXT + off) >>> 0, buf);
    sim.write((EXT_CACHED + off) >>> 0, buf);
    const backExt = mirrorAt(Array.from(sim.read(EXT, 71)), slot.key, slot.index);
    const backCached = mirrorAt(Array.from(sim.read(EXT_CACHED, 71)), slot.key, slot.index);
    wrote.push({ key: slot.key, index: slot.index, value, off, width: row.width, readbackExt: backExt, readbackCached: backCached, trial: true });
    if (backExt !== value || backCached !== value) throw new Error('trial readback ' + hex(slot.key) + '[' + slot.index + ']');
  }
  return { label: 'trial', modeBefore: mode, before, after: readMirror(sim), wrote };
}

let spec;
let states = {};
let trialPlan = null;
if (which === 'cand') {
  spec = {
    ...zk,
    id: 't15j-cand',
    ops: [...zk.ops, { id: 'edit-open-down', action: 'key', key: 'up', dir: 'down', idleMs: 80, afContext: true }],
    explanation: 'T15j candidate-image control without the combined hook. Candidate image, T8 overlay, pose hooks, session 0x120b override, and a passthrough log on the native getter and setter during edit-open-down only. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY passthrough log on getter 0x60063380 and setter 0x60063431 for edit-open-down. No combined AF-ON hook. Role: test-observation.',
  };
} else if (which === 'hooked') {
  spec = {
    ...pbs,
    id: 't15j-hooked',
    ops: pbsThroughUp,
    explanation: 'T15j hooked p-b-save from a clean session through pbs-exit-enter and Up down. Candidate image, T8 overlay, combined AF-ON hook, pose hooks, session 0x120b override. Passthrough traffic log only. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY combined AF-ON hook with a passthrough traffic log. Role: behaviour.',
  };
} else {
  trialPlan = JSON.parse(readFileSync(resolve('work/out/trial-slots.json'), 'utf8'));
  if (!trialPlan || !Array.isArray(trialPlan.slots) || trialPlan.slots.length < 1) throw new Error('trial-slots');
  for (const slot of trialPlan.slots) {
    if (!Number.isInteger(slot.key) || !Number.isInteger(slot.index) || !Number.isInteger(slot.value)) throw new Error('trial slot fields');
  }
  spec = {
    ...pbs,
    id: 't15j-trial',
    ops: pbsThroughPresave,
    explanation: 'T15j labelled trial. Before pbs-exit-enter the named mirror slots are written from the candidate control, 0x90d1 first, then Up, Down and OK as the plan. Candidate image, T8 overlay, combined hook, pose hooks, 0x120b. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY labelled trial write of named mirror bytes before the editor entry. Role: behaviour.',
  };
}

if (which !== 'cand') {
  try { states = JSON.parse(readFileSync(resolve('work/out/cand/cells.json'), 'utf8')); }
  catch (e) { stderr('cand cells: ' + String(e && e.message || e) + '\n'); scriptExit(2); }
  for (const op of spec.ops) {
    if (!op.valueFrom) continue;
    const st = states[op.valueFrom.op];
    if (!st || !st.half || typeof st.half[op.valueFrom.cell]?.[op.valueFrom.index] !== 'number') {
      stderr('missing value source ' + op.valueFrom.op + ' ' + op.valueFrom.cell + '[' + op.valueFrom.index + ']\n');
      scriptExit(2);
    }
  }
}

const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const samplePath = join(outDir, 'samples.jsonl');
writeFileSync(samplePath, '');
const trafficPath = join(outDir, 'traffic.jsonl');

function liveOf(half) {
  if (!half) return null;
  return {
    k99a1: half.k99a1, k84d1: half.k84d1, k1dd1: half.k1dd1, k88b2: half.k88b2,
    k5962: half.k5962, k90d1: half.k90d1, k9a41: half.k9a41, k5a11: half.k5a11,
    k1de1: half.k1de1, k1df1: half.k1df1,
  };
}
function sampleOf(after) {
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
    live: liveOf(after && after.half),
    land: landOf(profile),
    record,
    decoded,
    recordEqualsEncodeB: !!(record && same(record, wantEncode)),
    fullEqualsFixture: !!(profile && !profile.error && same(profile, wantProfile)),
  };
}
function flushTraffic() {
  const text = capture.rows.map((row) => JSON.stringify(row)).join('\n');
  writeFileSync(trafficPath, text.length ? text + '\n' : '');
}

const saved = {};
let trialWrite = null;
let bank0 = null;
const cur = { id: null };
const t0 = Date.now();
let result;
let failedOp = null;
let candHooksInstalled = false;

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
      capture.sim = ctx.l.sim;
      capture.getterAddr = ctx.native(GETTER) >>> 0;
      capture.setterAddr = ctx.native(SETTER) >>> 0;
      const deps = {
        ...CONSTRUCTION,
        installCombined(hookCtx, modelMod, menuMod, hookOpts) {
          capture.getterAddr = hookCtx.native(GETTER) >>> 0;
          capture.setterAddr = hookCtx.native(SETTER) >>> 0;
          capture.sim = hookCtx.l.sim;
          installTrafficWrap(hookCtx.l);
          return installCombined(hookCtx, modelMod, menuMod, hookOpts);
        },
      };
      if (which === 'cand') installTrafficWrap(ctx.l);
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate }) => {
        let n = 0;
        let logging = false;
        async function one(op) {
          n += 1;
          cur.id = op.id;
          capture.op = op.id;
          if (which === 'cand' && op.id === windowSpec.from && !candHooksInstalled) {
            ctx.l.hook(capture.getterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-t15j-getter', true);
            ctx.l.hook(capture.setterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-t15j-setter', true);
            candHooksInstalled = true;
          }
          if (which === 'trial' && op.id === 'pbs-exit-enter') {
            trialWrite = writeTrialSlots(ctx.l.sim, trialPlan.slots);
            trialWrite.reason = trialPlan.reason || null;
            trialWrite.singleSlot = !!trialPlan.singleSlot;
            writeFileSync(join(outDir, 'trial-write.json'), JSON.stringify(trialWrite, null, 2) + '\n');
          }
          if (op.id === windowSpec.from) logging = true;
          capture.on = logging;
          let value = op.value;
          if (op.valueFrom) {
            const st = states[op.valueFrom.op];
            value = st.half[op.valueFrom.cell][op.valueFrom.index];
          }
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, value); }
          catch (e) { error = String(e && e.stack || e); }
          capture.on = false;
          const after = performed && performed.after;
          if (after && after.half && which === 'cand') {
            saved[op.id] = { half: after.half, target: after.target, screen: after.screen, flag: after.flag };
          }
          if (which === 'cand' && op.id === 'custom-s1-down' && after && after.half) {
            const compared = bank0Rows(after.half, wantMirror);
            bank0 = {
              op: op.id,
              compared,
              differ: compared.filter((row) => row.differ),
              live90d1: after.half.k90d1,
              fixture90d1: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => mirrorAt(wantMirror, 0x90d1, i)),
            };
            writeFileSync(join(outDir, 'bank0-diff.json'), JSON.stringify(bank0, null, 2) + '\n');
            writeFileSync(join(outDir, 'cells.json'), JSON.stringify(saved));
          }
          const view = after ? sampleOf(after) : null;
          const row = {
            n, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null,
            error: error ? error.split('\n')[0] : null,
            traffic: capture.n,
            view,
          };
          appendFileSync(samplePath, JSON.stringify(row) + '\n');
          const live = view && view.live;
          const zone = live && live.k99a1 ? live.k99a1[0] : null;
          stdout('op ' + n + ' ' + op.id + (error ? ' ERR' : '')
            + (view ? ' screen ' + view.screen : '')
            + (zone !== null ? ' zone ' + zone + ' kind ' + live.k84d1[0] + ' pos ' + live.k5962[0] + ' a90 ' + live.k90d1[0] : '')
            + (view && view.land ? ' mir ' + view.land.zone + '/' + view.land.position + '/' + view.land.kind + '/a' + view.land.aux90d1 : '')
            + (logging ? ' calls ' + capture.n : '')
            + '\n');
          writeFileSync(join(outDir, 'progress.txt'), op.id + '\n');
          if (op.id === windowSpec.through) {
            logging = false;
            flushTraffic();
          }
          if (error) {
            failedOp = op.id;
            throw new Error(error);
          }
          return performed;
        }
        for (const op of spec.ops) await one(op);
        if (which === 'cand') writeFileSync(join(outDir, 'cells.json'), JSON.stringify(saved));
        flushTraffic();
      }, env, deps);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
  try { flushTraffic(); } catch { /* keep the session error */ }
}

const summary = {
  which,
  ok: !!(result && result.ok) && !failedOp,
  failed: failedOp || (result && result.failed) || null,
  ms: Date.now() - t0,
  hooks: spec.hooks,
  image: spec.image,
  overlay: spec.overlay || null,
  persist: !!spec.persist,
  pose: true,
  combinedHook: !!spec.hooks,
  passthroughLog: true,
  session120b: true,
  getter: hex(GETTER),
  setter: hex(SETTER),
  getterAddr: hex(capture.getterAddr),
  setterAddr: hex(capture.setterAddr),
  calls: capture.n,
  ops: spec.ops.length,
  trial: which === 'trial' ? { singleSlot: !!trialPlan.singleSlot, slots: trialPlan.slots, reason: trialPlan.reason || null } : null,
  bank0Diffs: bank0 ? bank0.differ.length : null,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, failed: summary.failed, calls: summary.calls }) + '\n');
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
