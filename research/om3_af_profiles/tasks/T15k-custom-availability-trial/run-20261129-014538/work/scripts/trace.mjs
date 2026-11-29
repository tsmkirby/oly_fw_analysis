// T15k custom-target availability trial.
// Passthrough log of getter 0x60063380 and setter 0x60063431.
// The two labelled trials are the only departures from the hook's answers:
//   trial-a writes mirror 0x5a11[5] = the live byte, both aliases, just before pbs-exit-enter.
//   trial-b makes the getter pass 0x5a11 (every index) through to the live cells
//   instead of answering from the mirror, from hook installation onward.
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
const CAP = { dry: '00', hooked: '01', 'trial-a': '02', 'trial-b': '03' };
const capArg = process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : CAP[which];
const HLE_SENTINEL = 0xa2100007;
const EXT_CACHED = 0x6031eeb0;
const MODE_ADDR = 0xa031eef7;
const LIVE_5A11 = 0x62920c18;
const KEY_5A11 = 0x5a11;
const RET_ZONE = 0x60a8f71c;
const RET_SIZE = 0x60a8f757;
const RET_POS = 0x60a8f76e;
const RET_PLUS9 = 0x60a8f789;
const SPECIAL_BACK = new Set([RET_ZONE, RET_SIZE, RET_POS, RET_PLUS9]);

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
  stderr('usage: node26 work/scripts/trace.mjs --dry\n       node26 work/scripts/trace.mjs hooked|trial-a|trial-b [NN]\n');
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
const CELLS = resolve('ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/cand/cells.json');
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
let FACTORY_HALF;
let CONSTRUCTION;
let installCombined;
try {
  ({ PLAN, T15_CLOCK } = await import(href('plan_v13.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession, CONSTRUCTION } = await import(href('real_v21.mjs')));
  ({ profileOf, recordOfCells, LAYOUT, EXT, GETTER, SETTER, FACTORY_HALF, installCombined } = await import(href('afon_hooks_v13.mjs')));
  ({ decode, encode } = await import(href('codec_v3.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}

const fixB = JSON.parse(readFileSync(join(HARNESS, 'fixtures/profile_b.json'), 'utf8'));
const wantProfile = fixB.profile;
const wantEncode = Array.from(encode(wantProfile));
const factory5 = FACTORY_HALF.k5a11.slice();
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
function fullOf(profile) {
  if (!profile || profile.error) return null;
  return {
    zone: profile.zone,
    position: profile.position,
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
function sourceOf(index) {
  const plan = planWrites.find((row) => row.index === index);
  if (plan) return { index, source: 'plan write', plan };
  return {
    index,
    source: 'initMirror',
    factory: factory5[index],
    note: 'FACTORY slot. p-b-save has no setter of 0x5a11. mirrorOf(null) on the undecoded load writes 0xFF and does not apply FACTORY. initMirror writes the FACTORY value into a 0xFF slot when MODE is 1.',
  };
}

const pbs = PLAN.sessions['p-b-save'];
const pbsThroughEnter = untilId(pbs.ops, 'pbs-exit-enter');
const pbsThroughPresave = untilId(pbs.ops, 'pbs-presave');
const planWrites = pbs.ops.filter((op) => op.action === 'set' && op.setterKey === KEY_5A11);

if (dry) {
  let cells = null;
  try { cells = JSON.parse(readFileSync(CELLS, 'utf8')); }
  catch (e) { stderr('cells: ' + String(e && e.message || e) + '\n'); scriptExit(1); }
  const missing = [];
  for (const op of pbsThroughPresave) {
    if (!op.valueFrom) continue;
    const st = cells[op.valueFrom.op];
    if (!st || !st.half || typeof st.half[op.valueFrom.cell]?.[op.valueFrom.index] !== 'number') missing.push(op.id + ' <- ' + op.valueFrom.op);
  }
  const fixAvail = fixB.mirror71.slice(LAYOUT[KEY_5A11].off, LAYOUT[KEY_5A11].off + 11);
  stdout('factory-5a11 ' + JSON.stringify(factory5) + '\n');
  stdout('fixture-5a11 ' + JSON.stringify(fixAvail) + '\n');
  stdout('factory-equals-fixture-5a11 ' + same(factory5, fixAvail) + '\n');
  stdout('plan-5a11-writes ' + planWrites.length + '\n');
  stdout('fixture-encode ' + JSON.stringify(wantEncode) + '\n');
  stdout('pbs-through-enter ' + pbsThroughEnter.length + ' last ' + pbsThroughEnter.at(-1).id + '\n');
  stdout('pbs-through-presave ' + pbsThroughPresave.length + ' last ' + pbsThroughPresave.at(-1).id + ' hooks ' + pbs.hooks + ' image ' + pbs.image + ' clock ' + T15_CLOCK + '\n');
  stdout('valueFrom-missing ' + (missing.length ? missing.join(',') : 'none') + '\n');
  stdout('getter ' + hex(GETTER) + ' setter ' + hex(SETTER) + '\n');
  stdout('layout-5a11 off ' + hex(LAYOUT[KEY_5A11].off) + ' n ' + LAYOUT[KEY_5A11].n + '\n');
  if (pbs.hooks !== true || missing.length || planWrites.length !== 0) { stderr('dry check\n'); scriptExit(1); }
  if (pbsThroughEnter.at(-1).id !== 'pbs-exit-enter') { stderr('enter edge\n'); scriptExit(1); }
  stdout('dry ok\n');
  scriptExit(0);
}

const WINDOW = {
  hooked: null,
  'trial-a': { from: 'pbs-exit-enter', through: 'pbs-presave' },
  'trial-b': { from: 'pbs-exit-enter', through: 'pbs-presave' },
};
const windowSpec = WINDOW[which];

const capture = {
  on: false,
  op: null,
  n: 0,
  rows: [],
  setters: [],
  divertCount: 0,
  divertNoted: 0,
  divertSample: [],
  getterAddr: 0,
  setterAddr: 0,
  sim: null,
  installed: false,
  divert5a11: which === 'trial-b',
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
    }, 'obs-t15k-ret', true);
    rec.retNote = 'return-armed';
  } catch (e) {
    rec.retNote = 'return-failed';
    rec.retError = String(e && e.message || e);
  }
}
function noteSetter(r) {
  if ((r.d0 & 0xffff) !== KEY_5A11) return;
  if (capture.setters.length < 400) {
    let mode = null;
    try { mode = capture.sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
    capture.setters.push({
      op: capture.op,
      index: r.d1 & 0xffff,
      value: r.a1 & 0xff,
      raw: r.a1 >>> 0,
      back: r.mdr >>> 0,
      mode,
    });
  } else capture.settersTruncated = true;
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
      if (kind === 'setter') noteSetter(r);
      const key = r.d0 & 0xffff;
      const back = r.mdr >>> 0;
      const divert = capture.divert5a11 && kind === 'getter' && key === KEY_5A11 && !SPECIAL_BACK.has(back);
      if (!capture.on && !divert) return fn(h, r);
      if (!capture.on && divert) {
        const origFinish = h.finish.bind(h);
        h.finish = (rr, val) => {
          if (SPECIAL_BACK.has(rr.mdr >>> 0)) return origFinish(rr, val);
          capture.divertCount += 1;
          if (capture.divertSample.length < 24) {
            capture.divertSample.push({
              op: capture.op,
              index: rr.d1 & 0xffff,
              intended: val && val.d0 != null ? (val.d0 & 0xffff) : null,
              back: rr.mdr >>> 0,
              window: false,
            });
          }
          return capture.origPassthrough(rr);
        };
        try { return fn(h, r); }
        finally { h.finish = origFinish; }
      }
      const rec = {
        n: ++capture.n,
        op: capture.op,
        kind,
        key,
        index: r.d1 & 0xffff,
        value: null,
        raw: kind === 'setter' ? (r.a1 >>> 0) : null,
        via: null,
        back,
        caller: back === HLE_SENTINEL ? 'harness' : 'firmware',
        mode: null,
        retNote: null,
        trial: null,
        divertedFrom: null,
      };
      try { rec.mode = capture.sim.read(MODE_ADDR, 1)[0]; } catch { rec.mode = null; }
      try { rec.t = lab.lab_time(); } catch { rec.t = null; }
      stack.push(rec);
      capture.rows.push(rec);
      const origFinish = h.finish.bind(h);
      h.finish = (rr, val) => {
        if (divert && !SPECIAL_BACK.has(rr.mdr >>> 0)) {
          rec.trial = 'B';
          rec.divertedFrom = val && val.d0 != null ? (val.d0 & 0xffff) : null;
          capture.divertCount += 1;
          if (capture.divertSample.length < 24) {
            capture.divertSample.push({
              op: capture.op, n: rec.n, index: rec.index, intended: rec.divertedFrom, back: rec.back, window: true,
            });
          }
          return lab.passthrough(rr);
        }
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

function readAvail(sim, half) {
  const ext = Array.from(sim.read(EXT, 71));
  const cached = Array.from(sim.read(EXT_CACHED, 71));
  const off = LAYOUT[KEY_5A11].off;
  const n = LAYOUT[KEY_5A11].n;
  const liveMem = Array.from(sim.read(LIVE_5A11, n));
  return {
    mirror: ext.slice(off, off + n),
    cached: cached.slice(off, off + n),
    live: half && half.k5a11 ? half.k5a11.slice() : liveMem,
    liveMem,
  };
}
function writeTrialA(sim) {
  const before = readAvail(sim, null);
  let mode = null;
  try { mode = sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
  if (mode === 1) throw new Error('trial write while MODE is 1');
  const value = before.liveMem[5] & 0xff;
  const row = LAYOUT[KEY_5A11];
  const off = row.off + 5;
  const buf = Buffer.from([value]);
  sim.write((EXT + off) >>> 0, buf);
  sim.write((EXT_CACHED + off) >>> 0, buf);
  const after = readAvail(sim, null);
  if (after.mirror[5] !== value || after.cached[5] !== value) throw new Error('trial readback 0x5a11[5]');
  return {
    label: 'trial',
    trial: 'A',
    reason: 'mirror 0x5a11[5] set to the live 0x5a11[5] byte, both mirror aliases, immediately before pbs-exit-enter',
    modeBefore: mode,
    liveValue: value,
    off,
    before,
    after,
    wrote: [{ key: KEY_5A11, index: 5, value, off, aliases: [hex(EXT + off), hex(EXT_CACHED + off)], trial: true }],
  };
}

let spec;
let states = {};
if (which === 'hooked') {
  spec = {
    ...pbs,
    id: 't15k-hooked',
    ops: pbsThroughEnter,
    explanation: 'T15k clean hooked p-b-save from a clean session through pbs-exit-enter. Candidate image, T8 overlay, combined AF-ON hook, pose hooks, session 0x120b override. No trial write and no getter divert. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY combined AF-ON hook. Passthrough apart from the hook. Role: behaviour.',
  };
} else if (which === 'trial-a') {
  spec = {
    ...pbs,
    id: 't15k-trial-a',
    ops: pbsThroughPresave,
    explanation: 'T15k trial A. Just before pbs-exit-enter the mirror 0x5a11[5] byte is written equal to the live byte, both aliases, then Up, Down and OK as the plan, through pbs-presave. Candidate image, T8 overlay, combined hook, pose hooks, 0x120b. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY labelled trial write of mirror 0x5a11[5] before the editor entry. Role: behaviour.',
  };
} else {
  spec = {
    ...pbs,
    id: 't15k-trial-b',
    ops: pbsThroughPresave,
    explanation: 'T15k trial B. From hook installation the getter passes 0x5a11, every index, through to the live cells instead of answering from the mirror. Every other hook answer is unchanged. Up, Down and OK as the plan, through pbs-presave. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY labelled trial wrapper: 0x5a11 getter answers come from the live cells. Role: behaviour.',
  };
}

try { states = JSON.parse(readFileSync(CELLS, 'utf8')); }
catch (e) { stderr('cand cells: ' + String(e && e.message || e) + '\n'); scriptExit(2); }
for (const op of spec.ops) {
  if (!op.valueFrom) continue;
  const st = states[op.valueFrom.op];
  if (!st || !st.half || typeof st.half[op.valueFrom.cell]?.[op.valueFrom.index] !== 'number') {
    stderr('missing value source ' + op.valueFrom.op + ' ' + op.valueFrom.cell + '[' + op.valueFrom.index + ']\n');
    scriptExit(2);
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
function sampleOf(after, sim) {
  const mirror = after && after.mirror71;
  let profile = null;
  try { profile = mirror && mirror.length === 71 ? profileOf(mirror) : null; } catch (e) { profile = { error: String(e && e.message || e) }; }
  const cells = after && after.cells5b82 ? after.cells5b82 : null;
  let record = null;
  let decoded = null;
  if (cells && cells.length === 16) {
    record = Array.from(recordOfCells(cells));
    try { decoded = fullOf(decode(Uint8Array.from(record))); } catch { decoded = null; }
  }
  return {
    screen: after ? after.screen : null,
    flag: after ? after.flag : null,
    live: liveOf(after && after.half),
    land: landOf(profile),
    profile: fullOf(profile),
    avail: sim ? readAvail(sim, after && after.half) : null,
    target: after && after.target ? after.target.slice() : null,
    halfTarget: after && after.halfTarget ? after.halfTarget.slice() : null,
    cells: cells ? cells.slice() : null,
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
function upFocus() {
  const up = capture.rows.filter((r) => r.op === 'pbs-exit-open-down');
  const fw = up.filter((r) => r.caller === 'firmware');
  const call1476 = capture.rows.find((r) => r.n === 1476) || null;
  const avail5 = fw.filter((r) => r.kind === 'getter' && r.key === KEY_5A11 && r.index === 5);
  return {
    upCalls: up.length,
    call1476,
    avail5,
    zoneSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x99a1 && r.index === 0),
    kindSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x84d1 && r.index === 0),
    dimSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x1dd1 && (r.index === 0 || r.index === 1)),
    zoneCellSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x8b54 && r.index === 163),
  };
}

const focusAvail = {};
let trialWrite = null;
const cur = { id: null };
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
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate }) => {
        let n = 0;
        let logging = false;
        async function one(op) {
          n += 1;
          cur.id = op.id;
          capture.op = op.id;
          if (which === 'trial-a' && op.id === 'pbs-exit-enter') {
            trialWrite = writeTrialA(ctx.l.sim);
            writeFileSync(join(outDir, 'trial-write.json'), JSON.stringify(trialWrite, null, 2) + '\n');
          }
          if (windowSpec && op.id === windowSpec.from) logging = true;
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
          const view = after ? sampleOf(after, ctx.l.sim) : null;
          if (view && (op.id === 'pbs-custom-flag-clear' || op.id === 'pbs-exit-enter' || (op.id && op.id.startsWith('pbs-exit-')))) {
            focusAvail[op.id] = view.avail;
          }
          const row = {
            n, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null,
            error: error ? error.split('\n')[0] : null,
            traffic: capture.n,
            view,
          };
          appendFileSync(samplePath, JSON.stringify(row) + '\n');
          const live = view && view.live;
          const zone = live && live.k99a1 ? live.k99a1[0] : null;
          const a5 = view && view.avail;
          stdout('op ' + n + ' ' + op.id + (error ? ' ERR' : '')
            + (view ? ' screen ' + view.screen : '')
            + (zone !== null ? ' zone ' + zone + ' kind ' + live.k84d1[0] + ' pos ' + live.k5962[0] + ' a90 ' + live.k90d1[0] : '')
            + (view && view.land ? ' mir ' + view.land.zone + '/' + view.land.position + '/' + view.land.kind + '/a' + view.land.aux90d1 : '')
            + (a5 ? ' m5 ' + a5.mirror[5] + ' c5 ' + a5.cached[5] + ' l5 ' + a5.live[5] : '')
            + (logging ? ' calls ' + capture.n : '')
            + '\n');
          writeFileSync(join(outDir, 'progress.txt'), op.id + '\n');
          if (windowSpec && op.id === windowSpec.through) {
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
        flushTraffic();
      }, env, deps);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
  try { flushTraffic(); } catch { /* keep the session error */ }
}

const focusIds = ['pbs-custom-flag-clear', 'pbs-exit-enter'];
const availability = {
  which,
  factory: factory5,
  planWrites: planWrites.map((op) => ({ id: op.id, index: op.index, value: op.value })),
  staticSource: factory5.map((_, index) => sourceOf(index)),
  points: {},
  setters: capture.setters,
  settersTruncated: !!capture.settersTruncated,
  divertCount: capture.divertCount,
  divertSample: capture.divertSample,
};
for (const id of focusIds) {
  if (!focusAvail[id]) continue;
  const point = focusAvail[id];
  availability.points[id] = {
    ...point,
    mirrorEqualsCached: same(point.mirror, point.cached),
    mirrorEqualsLive: same(point.mirror, point.live),
    mirrorEqualsFactory: same(point.mirror, factory5),
    liveEqualsFactory: same(point.live, factory5),
  };
}
writeFileSync(join(outDir, 'availability.json'), JSON.stringify(availability, null, 2) + '\n');
if (which !== 'hooked') writeFileSync(join(outDir, 'up-focus.json'), JSON.stringify(upFocus(), null, 2) + '\n');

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
  passthroughLog: which !== 'hooked',
  session120b: true,
  getter: hex(GETTER),
  setter: hex(SETTER),
  getterAddr: hex(capture.getterAddr),
  setterAddr: hex(capture.setterAddr),
  calls: capture.n,
  ops: spec.ops.length,
  trial: which === 'trial-a' ? { kind: 'A', liveValue: trialWrite && trialWrite.liveValue } : (which === 'trial-b' ? { kind: 'B', divertCount: capture.divertCount } : null),
  avail5: Object.fromEntries(focusIds.filter((id) => focusAvail[id]).map((id) => [id, {
    mirror: focusAvail[id].mirror[5], cached: focusAvail[id].cached[5], live: focusAvail[id].live[5],
  }])),
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, failed: summary.failed, calls: summary.calls, avail5: summary.avail5, divert: capture.divertCount }) + '\n');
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
