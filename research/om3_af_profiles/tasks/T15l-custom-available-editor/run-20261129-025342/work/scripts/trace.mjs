// T15l: the AF-ON editor with the custom target available.
// Passthrough log of getter 0x60063380 and setter 0x60063431.
// The labelled trials are the only departures from passthrough:
//   trial-c writes live 0x5a11[5] = 1 through the setter, as offer-custom does,
//           and the mirror 0x5a11[5] = 1 on both aliases, just before pbs-exit-enter.
//   trial-d writes only that live byte, and from hook installation the getter
//           passes 0x5a11 (every index) through to the live cells.
//   control is the T15j candidate control (no combined hook). After that control
//           selects the custom zone, it writes live 0x5a11[5] = 0 just before the
//           editor Up, then delivers Up, Down and OK with the plan's pair timing.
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
const CAP = { dry: '00', 'trial-c': '01', 'trial-d': '02', control: '03' };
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
  ? 'node26 work/scripts/trace.mjs --dry' + (capArg && /^\d\d$/.test(capArg) ? ' ' + capArg : '')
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
  stderr('usage: node26 work/scripts/trace.mjs --dry [NN]\n       node26 work/scripts/trace.mjs trial-c|trial-d|control [NN]\n');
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
let crc16;
let USED_BYTES;
let LAYOUT;
let EXT;
let GETTER;
let SETTER;
let FACTORY_HALF;
let CONSTRUCTION;
let installCombined;
let setKey;
let readGetter;
let LIVE;
try {
  ({ PLAN, T15_CLOCK } = await import(href('plan_v13.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession, CONSTRUCTION } = await import(href('real_v21.mjs')));
  ({ profileOf, recordOfCells, LAYOUT, EXT, GETTER, SETTER, FACTORY_HALF, installCombined, setKey, readGetter } = await import(href('afon_hooks_v13.mjs')));
  ({ decode, encode, crc16, USED_BYTES } = await import(href('codec_v3.mjs')));
  ({ LIVE } = await import(href('state_v1.mjs')));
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
    current: profile.current,
    kind: profile.kind,
    dim: profile.dim,
    exif6Zone: profile.zone.exif6,
    exif6Position: profile.position.exif6,
    exif8Zone: profile.zone.exif8,
    exif8Position: profile.position.exif8,
    size: profile.size,
    step: profile.step,
    priority: profile.priority,
    aux90d1: profile.aux90d1,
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
function decodeProfile(bytes) {
  if (!bytes || bytes.length !== 71) return { error: 'length' };
  try { return profileOf(bytes); } catch (e) { return { error: String(e && e.message || e) }; }
}

const zk = PLAN.sessions.zk1e;
const pbs = PLAN.sessions['p-b-save'];
const pbsThroughEnter = untilId(pbs.ops, 'pbs-exit-enter');
const pbsThroughPresave = untilId(pbs.ops, 'pbs-presave');
const planWrites = pbs.ops.filter((op) => op.action === 'set' && op.setterKey === KEY_5A11);
const editorOps = [
  { id: 'edit-up-down', action: 'key', key: 'up', dir: 'down', idleMs: 80 },
  { id: 'edit-up-up', action: 'key', key: 'up', dir: 'up', idleMs: 400 },
  { id: 'edit-down-down', action: 'key', key: 'down', dir: 'down', idleMs: 80 },
  { id: 'edit-down-up', action: 'key', key: 'down', dir: 'up', idleMs: 400 },
  { id: 'edit-ok-down', action: 'key', key: 'ok', dir: 'down', idleMs: 80 },
  { id: 'edit-ok-up', action: 'key', key: 'ok', dir: 'up', idleMs: 400 },
];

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
  const offer = zk.ops.find((op) => op.id === 'offer-custom');
  stdout('factory-5a11 ' + JSON.stringify(factory5) + '\n');
  stdout('fixture-encode ' + JSON.stringify(wantEncode) + '\n');
  stdout('fixture-land ' + JSON.stringify(landOf(wantProfile)) + '\n');
  stdout('plan-5a11-writes ' + planWrites.length + '\n');
  stdout('offer-custom ' + JSON.stringify(offer) + '\n');
  stdout('zk1e ops ' + zk.ops.length + ' hooks ' + zk.hooks + ' image ' + zk.image + ' kind ' + zk.kind + ' last ' + zk.ops.at(-1).id + '\n');
  stdout('editor ops ' + editorOps.map((op) => op.id + ':' + op.key + '/' + op.dir).join(',') + '\n');
  stdout('pbs-through-enter ' + pbsThroughEnter.length + ' last ' + pbsThroughEnter.at(-1).id + '\n');
  stdout('pbs-through-presave ' + pbsThroughPresave.length + ' last ' + pbsThroughPresave.at(-1).id + ' hooks ' + pbs.hooks + ' image ' + pbs.image + ' clock ' + T15_CLOCK + '\n');
  stdout('valueFrom-missing ' + (missing.length ? missing.join(',') : 'none') + '\n');
  stdout('getter ' + hex(GETTER) + ' setter ' + hex(SETTER) + '\n');
  stdout('layout-5a11 off ' + hex(LAYOUT[KEY_5A11].off) + ' n ' + LAYOUT[KEY_5A11].n + '\n');
  stdout('live-5a11 ' + hex(LIVE[KEY_5A11].addr) + '\n');
  stdout('runZone-called false\n');
  if (pbs.hooks !== true || zk.hooks !== false || missing.length || planWrites.length !== 0) { stderr('dry check\n'); scriptExit(1); }
  if (!offer || offer.setterKey !== KEY_5A11 || offer.index !== 5 || offer.value !== 1 || offer.action !== 'set') { stderr('offer-custom\n'); scriptExit(1); }
  if (zk.ops.at(-1).id !== 'custom-s1-up') { stderr('zk tail\n'); scriptExit(1); }
  if (pbsThroughEnter.at(-1).id !== 'pbs-exit-enter') { stderr('enter edge\n'); scriptExit(1); }
  stdout('dry ok\n');
  scriptExit(0);
}

const WINDOW = {
  'trial-c': { from: 'pbs-exit-enter', through: 'pbs-presave' },
  'trial-d': { from: 'pbs-exit-enter', through: 'pbs-presave' },
  control: { from: 'edit-up-down', through: 'edit-ok-up' },
};
const windowSpec = WINDOW[which];
const EDGE_IDS = new Set([
  'pbs-exit-enter', 'pbs-exit-open-down', 'pbs-exit-open-up', 'pbs-exit-back-down', 'pbs-exit-back-up',
  'pbs-exit-ok-down', 'pbs-exit-ok-up', 'pbs-presave',
  'edit-up-down', 'edit-up-up', 'edit-down-down', 'edit-down-up', 'edit-ok-down', 'edit-ok-up',
  'custom-s1-down', 'custom-s1-up',
]);

const capture = {
  on: false,
  op: null,
  n: 0,
  rows: [],
  diverts: [],
  setters: [],
  divertCount: 0,
  divertTruncated: false,
  getterAddr: 0,
  setterAddr: 0,
  sim: null,
  installed: false,
  divert5a11: which === 'trial-d',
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
    }, 'obs-t15l-ret', true);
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
      caller: (r.mdr >>> 0) === HLE_SENTINEL ? 'harness' : 'firmware',
      mode,
    });
  } else capture.settersTruncated = true;
}
function beginRec(kind, r, lab) {
  const back = r.mdr >>> 0;
  const rec = {
    n: null,
    divertN: null,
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
    trial: null,
    divertedFrom: null,
    liveAtCall: null,
    window: !!capture.on,
  };
  try { rec.mode = capture.sim.read(MODE_ADDR, 1)[0]; } catch { rec.mode = null; }
  try { rec.t = lab.lab_time(); } catch { rec.t = null; }
  return rec;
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
      const rec = beginRec(kind, r, lab);
      if (capture.on) {
        rec.n = ++capture.n;
        capture.rows.push(rec);
      }
      stack.push(rec);
      const origFinish = h.finish.bind(h);
      h.finish = (rr, val) => {
        const doDivert = divert && !SPECIAL_BACK.has(rr.mdr >>> 0);
        if (doDivert) {
          rec.trial = 'D';
          rec.divertedFrom = val && val.d0 != null ? (val.d0 & 0xffff) : null;
          rec.window = !!capture.on;
          capture.divertCount += 1;
          rec.divertN = capture.divertCount;
          try { rec.liveAtCall = capture.sim.read(LIVE_5A11 + (rr.d1 & 0xffff), 1)[0]; } catch { rec.liveAtCall = null; }
          if (capture.diverts.length < 20000) capture.diverts.push(rec);
          else capture.divertTruncated = true;
          return lab.passthrough(rr);
        }
        if (rec.via === null) {
          rec.via = answerOf(kind, rr.mdr >>> 0);
          if (kind === 'setter') rec.value = maskOf(rec.key, r.a1 >>> 0);
          else rec.value = val && val.d0 != null ? (val.d0 & 0xffff) : null;
        }
        return origFinish(rr, val);
      };
      try {
        return fn(h, r);
      } finally {
        h.finish = origFinish;
        if (rec.via === null && rec.trial === null) rec.via = 'unknown';
        stack.pop();
      }
    }, label, ...rest);
  };
}
function maskOf(key, raw) {
  const row = LAYOUT[key];
  const mask = row && row.width === 2 ? 0xffff : 0xff;
  return (raw >>> 0) & mask;
}
function readAvail(sim) {
  const ext = Array.from(sim.read(EXT, 71));
  const cached = Array.from(sim.read(EXT_CACHED, 71));
  const off = LAYOUT[KEY_5A11].off;
  const n = LAYOUT[KEY_5A11].n;
  const liveMem = Array.from(sim.read(LIVE_5A11, n));
  return { mirror: ext.slice(off, off + n), cached: cached.slice(off, off + n), liveMem, ext, cachedFull: cached };
}
function readLive(sim, key, index) {
  const live = LIVE[key];
  const b = sim.read(live.addr + index * live.w, live.w);
  return live.w === 2 ? (b[0] | (b[1] << 8)) : b[0];
}
function poseLive(sim) {
  return {
    zone: readLive(sim, 0x99a1, 0),
    kind: readLive(sim, 0x84d1, 0),
    dim: [readLive(sim, 0x1dd1, 0), readLive(sim, 0x1dd1, 1)],
    position: readLive(sim, 0x5962, 0),
    current: readLive(sim, 0x88b2, 0),
    avail5: readLive(sim, KEY_5A11, 5),
  };
}
function writeLive(ctx, value) {
  const sim = ctx.l.sim;
  const before = readAvail(sim);
  const beforePose = poseLive(sim);
  let mode = null;
  try { mode = sim.read(MODE_ADDR, 1)[0]; } catch { mode = null; }
  if (which !== 'control' && mode === 1) throw new Error('trial live write while MODE is 1');
  setKey(ctx, KEY_5A11, 5, value);
  const after = readAvail(sim);
  const afterPose = poseLive(sim);
  if (after.liveMem[5] !== (value & 0xff)) throw new Error('trial live readback 0x5a11[5] got ' + after.liveMem[5]);
  return { beforeAvail: { mirror: before.mirror, cached: before.cached, liveMem: before.liveMem }, beforePose, afterAvail: { mirror: after.mirror, cached: after.cached, liveMem: after.liveMem }, afterPose, mode, value: value & 0xff };
}
function writeMirror5(sim, value) {
  const row = LAYOUT[KEY_5A11];
  const off = row.off + 5;
  const buf = Buffer.from([value & 0xff]);
  sim.write((EXT + off) >>> 0, buf);
  sim.write((EXT_CACHED + off) >>> 0, buf);
  const after = readAvail(sim);
  if (after.mirror[5] !== (value & 0xff) || after.cached[5] !== (value & 0xff)) throw new Error('trial mirror readback 0x5a11[5]');
  return { off, aliases: [hex(EXT + off), hex(EXT_CACHED + off)], mirror5: after.mirror[5], cached5: after.cached[5] };
}

let spec;
let states = {};
if (which === 'trial-c') {
  spec = {
    ...pbs,
    id: 't15l-trial-c',
    ops: pbsThroughPresave,
    explanation: 'T15l trial C, available with the mirror at 1. Clean hooked p-b-save. Just before pbs-exit-enter a labelled trial writes live 0x5a11[5] = 1 through the setter, as offer-custom does, and mirror 0x5a11[5] = 1 on both aliases. Then Up, Down and OK as the plan, through pbs-presave. Installed: candidate image, T8 overlay, combined AF-ON hook, pose path, session 0x120b. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY labelled trial writes of live 0x5a11[5] = 1 and mirror 0x5a11[5] = 1 before the editor entry. Role: behaviour.',
  };
} else if (which === 'trial-d') {
  spec = {
    ...pbs,
    id: 't15l-trial-d',
    ops: pbsThroughPresave,
    explanation: 'T15l trial D, available with getter passthrough. From hook installation the getter passes 0x5a11, every index, through to the live cells. Just before pbs-exit-enter a labelled trial writes only live 0x5a11[5] = 1 through the setter. Then Up, Down and OK as the plan, through pbs-presave. Installed: candidate image, T8 overlay, combined AF-ON hook, pose path, session 0x120b. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY labelled trial: 0x5a11 getter passthrough from hook installation, and live 0x5a11[5] = 1 before the editor entry. Role: behaviour.',
  };
} else {
  spec = {
    ...zk,
    id: 't15l-control',
    ops: [...zk.ops, ...editorOps],
    explanation: 'T15l unavailable control. The T15j candidate control: candidate image, T8 overlay, no combined AF-ON hook, pose path because the kind is zone, session 0x120b, and the candidate-image hooks the session records (T3a value hooks, descriptor link, binding copy, section-7 redirects, face-record hook, help list, row label). The zk1e ops select the custom zone, including offer-custom. Just before the editor Up a labelled trial writes live 0x5a11[5] = 0 through the setter. Then Up, Down and OK with the plan pair timing. A passthrough log covers those editor keys. EMULATOR-ONLY. Role: behaviour.',
    change: 'EMULATOR-ONLY labelled trial write of live 0x5a11[5] = 0 before the editor Up, and a passthrough log on the getter and setter for the editor keys. No combined AF-ON hook. Role: test-observation.',
  };
}

if (which !== 'control') {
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
}

const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const samplePath = join(outDir, 'samples.jsonl');
writeFileSync(samplePath, '');
const trafficPath = join(outDir, 'traffic.jsonl');
const divertPath = join(outDir, 'diverts.jsonl');

function liveOf(half) {
  if (!half) return null;
  return {
    k99a1: half.k99a1, k84d1: half.k84d1, k1dd1: half.k1dd1, k88b2: half.k88b2,
    k5962: half.k5962, k90d1: half.k90d1, k9a41: half.k9a41, k5a11: half.k5a11,
    k1de1: half.k1de1, k1df1: half.k1df1,
  };
}
function storedOf(cells) {
  if (!cells || cells.length !== 16) return { cells: null, record: null, decoded: null, crc: null, recordEqualsEncodeB: false };
  const record = Array.from(recordOfCells(cells));
  let decoded = null;
  try { decoded = fullOf(decode(Uint8Array.from(record))); } catch { decoded = null; }
  const crc = crc16(Uint8Array.from(record).subarray(0, USED_BYTES - 2));
  return { cells: cells.slice(), record, decoded, crc, recordEqualsEncodeB: same(record, wantEncode) };
}
function sampleOf(after, sim, extraCells) {
  const avail = sim ? readAvail(sim) : null;
  const ext = avail ? avail.ext : (after && after.mirror71 ? after.mirror71.slice() : null);
  const cachedFull = avail ? avail.cachedFull : null;
  const profile = ext ? decodeProfile(ext) : null;
  const cachedProfile = cachedFull ? decodeProfile(cachedFull) : null;
  const stored = storedOf(after && after.cells5b82 ? after.cells5b82 : extraCells);
  const half = after && after.half;
  return {
    screen: after ? after.screen : null,
    flag: after ? after.flag : null,
    live: liveOf(half),
    land: landOf(profile),
    landCached: landOf(cachedProfile),
    profile: fullOf(profile),
    profileCached: fullOf(cachedProfile),
    mirrorRaw: ext,
    mirrorCached: cachedFull,
    aliasesEqual: !!(ext && cachedFull && same(ext, cachedFull)),
    avail: avail ? { mirror: avail.mirror, cached: avail.cached, live: half && half.k5a11 ? half.k5a11.slice() : avail.liveMem, liveMem: avail.liveMem } : null,
    target: after && after.target ? after.target.slice() : null,
    halfTarget: after && after.halfTarget ? after.halfTarget.slice() : null,
    cells: stored.cells,
    record: stored.record,
    decoded: stored.decoded,
    crc: stored.crc,
    recordEqualsEncodeB: stored.recordEqualsEncodeB,
    fullEqualsFixture: !!(profile && !profile.error && same(profile, wantProfile)),
  };
}
function readStored(ctx) {
  const cells = [];
  for (let i = 0; i < 16; i++) cells.push(readGetter(ctx, 0x5b82, i));
  return cells;
}
function flushTraffic() {
  const text = capture.rows.map((row) => JSON.stringify(row)).join('\n');
  writeFileSync(trafficPath, text.length ? text + '\n' : '');
}
function flushDiverts() {
  const text = capture.diverts.map((row) => JSON.stringify(row)).join('\n');
  writeFileSync(divertPath, text.length ? text + '\n' : '');
}
function slim(row) {
  if (!row) return null;
  return {
    n: row.n, divertN: row.divertN, op: row.op, kind: row.kind, key: row.key, index: row.index,
    value: row.value, via: row.via, back: row.back, mode: row.mode, trial: row.trial,
    divertedFrom: row.divertedFrom, liveAtCall: row.liveAtCall, caller: row.caller, retNote: row.retNote, window: row.window,
  };
}
function focusOf(opIds) {
  const fw = capture.rows.filter((r) => opIds.includes(r.op) && r.caller === 'firmware');
  return {
    ops: opIds,
    avail5: fw.filter((r) => r.kind === 'getter' && r.key === KEY_5A11 && r.index === 5).map(slim),
    zoneSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x99a1 && r.index === 0).map(slim),
    kindSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x84d1 && r.index === 0).map(slim),
    dimSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x1dd1 && (r.index === 0 || r.index === 1)).map(slim),
    positionSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x5962 && r.index === 0).map(slim),
    currentSetter: fw.filter((r) => r.kind === 'setter' && r.key === 0x88b2 && r.index === 0).map(slim),
  };
}

const edges = [];
let trialWrite = null;
const cur = { id: null };
const t0 = Date.now();
let result;
let failedOp = null;
let controlHooksInstalled = false;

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
      if (which === 'control') installTrafficWrap(ctx.l);
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate }) => {
        let n = 0;
        let logging = false;
        async function one(op) {
          n += 1;
          cur.id = op.id;
          capture.op = op.id;
          if ((which === 'trial-c' || which === 'trial-d') && op.id === 'pbs-exit-enter') {
            const live = writeLive(ctx, 1);
            const mirror = which === 'trial-c' ? writeMirror5(ctx.l.sim, 1) : null;
            trialWrite = {
              label: 'trial',
              trial: which === 'trial-c' ? 'C' : 'D',
              reason: which === 'trial-c'
                ? 'live 0x5a11[5] = 1 through the setter, as offer-custom does, and mirror 0x5a11[5] = 1 on both aliases, immediately before pbs-exit-enter'
                : 'only live 0x5a11[5] = 1 through the setter, as offer-custom does, immediately before pbs-exit-enter; the getter already passes 0x5a11 through',
              ...live,
              mirror,
            };
            writeFileSync(join(outDir, 'trial-write.json'), JSON.stringify(trialWrite, null, 2) + '\n');
          }
          if (which === 'control' && op.id === 'edit-up-down') {
            trialWrite = {
              label: 'trial',
              trial: 'unavailable',
              reason: 'live 0x5a11[5] = 0 through the setter, as offer-custom writes, immediately before the editor Up. The zk1e ops, including offer-custom, have already selected the custom zone.',
              ...writeLive(ctx, 0),
            };
            trialWrite.customZoneSelected = trialWrite.beforePose.zone === 6;
            writeFileSync(join(outDir, 'trial-write.json'), JSON.stringify(trialWrite, null, 2) + '\n');
            if (!controlHooksInstalled) {
              ctx.l.hook(capture.getterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-t15l-getter', true);
              ctx.l.hook(capture.setterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-t15l-setter', true);
              controlHooksInstalled = true;
            }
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
          let extraCells = null;
          if (which === 'control' && after && !after.cells5b82) {
            try { extraCells = readStored(ctx); } catch (e) { extraCells = null; stderr('stored ' + op.id + ' ' + String(e && e.message || e) + '\n'); }
          }
          const view = after ? sampleOf(after, ctx.l.sim, extraCells) : null;
          if (view && EDGE_IDS.has(op.id)) edges.push({ n, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null, error: error ? error.split('\n')[0] : null, view });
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
          const dim = live && live.k1dd1 ? (live.k1dd1[0] + 'x' + live.k1dd1[1]) : null;
          stdout('op ' + n + ' ' + op.id + (error ? ' ERR' : '')
            + (view ? ' screen ' + view.screen : '')
            + (zone !== null ? ' zone ' + zone + ' kind ' + live.k84d1[0] + ' dim ' + dim + ' pos ' + live.k5962[0] + ' cur ' + live.k88b2[0] : '')
            + (view && view.land ? ' mir ' + view.land.zone + '/' + view.land.position + '/' + view.land.current + '/' + view.land.kind + '/' + view.land.dim[0] + 'x' + view.land.dim[1] : '')
            + (a5 ? ' m5 ' + a5.mirror[5] + ' c5 ' + a5.cached[5] + ' l5 ' + a5.live[5] : '')
            + (view && view.recordEqualsEncodeB ? ' encodeB' : '')
            + (logging ? ' calls ' + capture.n : '')
            + '\n');
          writeFileSync(join(outDir, 'progress.txt'), op.id + '\n');
          if (which === 'trial-d') flushDiverts();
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
        if (which === 'trial-d') flushDiverts();
      }, env, deps);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
  try { flushTraffic(); } catch { /* keep the session error */ }
  try { if (which === 'trial-d') flushDiverts(); } catch { /* keep the session error */ }
}

const upIds = which === 'control' ? ['edit-up-down', 'edit-up-up'] : ['pbs-exit-open-down', 'pbs-exit-open-up'];
const downIds = which === 'control' ? ['edit-down-down', 'edit-down-up'] : ['pbs-exit-back-down', 'pbs-exit-back-up'];
const focus = { up: focusOf(upIds), down: focusOf(downIds) };
writeFileSync(join(outDir, 'up-focus.json'), JSON.stringify(focus, null, 2) + '\n');
writeFileSync(join(outDir, 'edges.json'), JSON.stringify(edges, null, 2) + '\n');

const divertNull = capture.diverts.filter((row) => row.value === null).length;
const summary = {
  which,
  name: which === 'trial-c' ? 'available, mirror at 1' : (which === 'trial-d' ? 'available, passthrough' : 'unavailable, candidate control'),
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
  trial: trialWrite ? { trial: trialWrite.trial, reason: trialWrite.reason, mode: trialWrite.mode, value: trialWrite.value, beforePose: trialWrite.beforePose, afterPose: trialWrite.afterPose, customZoneSelected: trialWrite.customZoneSelected === undefined ? null : trialWrite.customZoneSelected } : null,
  divertCount: capture.divertCount,
  divertLogged: capture.diverts.length,
  divertNullValue: divertNull,
  divertTruncated: capture.divertTruncated,
  setters5a11: capture.setters.length,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
writeFileSync(join(outDir, 'availability.json'), JSON.stringify({
  which,
  factory: factory5,
  setters: capture.setters,
  settersTruncated: !!capture.settersTruncated,
  divertCount: capture.divertCount,
  divertLogged: capture.diverts.length,
  divertNullValue: divertNull,
  divertTruncated: capture.divertTruncated,
}, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, failed: summary.failed, calls: summary.calls, divert: capture.divertCount, divertNull }) + '\n');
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
