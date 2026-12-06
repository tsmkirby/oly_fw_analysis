// real_v25 (v29, Opus 2026-12-05; tasks/T38-v29-plan-check/decision.md, T30 v29/PLAN.md v2): afon_hooks_v15 and
// session_v6, imported relatively. A v29 session (spec.v29) passes its validated row options to runZone, binds the
// combined hook API with ctx.bindAfon right after installCombined, and exposes observe.qmMark/qmRec: the hook's
// qm.log entries since the mark and the named cells 0x5871[0..1], 0x8b54[1338], 0x2c[0], 0x3b69[0]. A session
// without spec.v29 gets no qmRec and no extra getter calls, so the T15 sessions run exactly as under real_v24.
// The test-only hook API (opts.testHooks) is never passed here. gate_v17: plantRecord writes the 13 unnamed 0x5b82
// cells through the same setter as set (persistence sessions with the hook, editor closed); settle runs one
// ctx.s.settle with no input. Otherwise real_v24.
// real_v24 (T15 v27): session_v5; the session JSONL rows are handed to the executor. Otherwise real_v23.
// real_v23 (T15 v26): gate_v16. Otherwise real_v22.
// real_v22 (T15 v25): afon_hooks_v14, gate_v15. Otherwise real_v21.
// real_v21 (T15 v24): gate_v14. Otherwise real_v20.
// real_v20 (T15 v23, tasks/T15g-save-path-after-reset/decision.md): gate_v13; the seekTitle delivery (navtitle_v1). Otherwise real_v19.
// real_v19 (T15 v22): gate_v12. Otherwise real_v18.
// real_v18 (T15 v21): gate_v11. Otherwise real_v17.
// real_v17 (T15 v20): gate_v10. Otherwise real_v16.
// real_v16 (T15 v19, code review run-20261128-091539-review correction 1): the witness 0x8b54[163] is captured as the full 32-bit getter word
// (captureWork). Otherwise real_v15.
// real_v15 (T15 v18, T15d): gate_v9; the persistence state also captures the working-copy C1 witness 0x8b54[163].
// Otherwise real_v14.
// real_v14 (T15 v17): afon_hooks_v13 and gate_v8. Otherwise real_v13.
// real_v13 (T15 v16): afon_hooks_v12 and gate_v7. Otherwise real_v12.
// real_v12 (T15 v15): afon_hooks_v11 and gate_v6. Otherwise real_v11.
// real_v11 (T15 v14): session_v4 and gate_v5. Otherwise real_v10.
// Real session adapter, v10 (T15 persistence stage; design v5 with decision-design-v5.md amendments): afon_hooks_v10
// and session_v3. For a persistence session (spec.persist): runZone receives the NVRAM seed of spec.nvramFrom
// (env.nvramSeedFor), the fixed clock spec.clock and the save witness; the final NVRAM document is handed to
// env.onNvram after teardown; emulator callbacks registered from driveSession on are counted in ctx.cbDepth, which
// afon_hooks_v10 refuses to call firmware under; the capture adds the 16 0x5b82 cells, the hook's persistence state and
// the save witness rows; and the gate gains load, walk, seek, switch, subdial and flip. Other sessions: real_v9.
// Real session adapter, v7: OM-Emu through session_v2.mjs (derived from zone_session_k1.mjs). EMULATOR-ONLY.
// v7 (review run-20261121-085859-review correction 1): the predicted shot time is not trusted as a bound. Each shot
// keeps its actual return time; a shot that returns later than PlaySession.next_boundary() predicted is logged to the
// session log ('settle-late-return', predicted and actual); the loop stops once an actual time passes the bound; the
// strict deadline relation (relations_v2) judges the actual times, so a late return fails the edge visibly rather than
// being discarded. Invariant evidence for the pinned build: in run run-20261121-083634 all 22 settle shots returned
// exactly on the frame grid (successive gaps 3, 4 and 5 x 16.68282 ms, and the first sample likewise after t0), i.e.
// actual = predicted.
// v6 (T13d run run-20261121-083634 stopped at seed-a-e1 on the deadline relation, a sample at 617.26 ms against the
// 599.61 ms bound): each settle shot is frame('boundary'), which advances to the next frame boundary after the 25 ms
// idle, so a guard on lab_time + 25 ms alone lets the last sample land past the bound. The loop now predicts the
// shot time from PlaySession.next_boundary() after the idle and takes no shot that would land past t0 + bound.
// v5 (code review run-20261121-081725-review): the display hook and observer wrappers forward every registration
// argument (MenuLab.observe registers through this.hook(address, fn, name, pass), so the hook wrapper also carries
// observers' pass flag); the diagnostic totals are restored in a finally block.
// v4 (T13d, on the T13c audit accepted with corrections, tasks/T13c-display-sample-audit/decision.md):
// - Passive display sample: the VSC device object (ctx.l.sim.m.devices.vsc): tables(), then compose(v, c) (board
//   kind 1) or compose2(v, c) (kinds 2 and 3) on the shown device's channel (display.mjs DEVICE), read back with the
//   debugger reads ctx.l.vsc.header()/errors()/output(). No CPU step, clock advance, event delivery, HLE call or
//   doorbell. The error and note totals are restored after the sample so later wrapper composites are unaffected;
//   v.noted suppression persists (T13c finding 19). A sample is valid only if compose returned 0 and recorded no new
//   error other than PAL_UNWRITTEN; an invalid gate frame throws, an invalid in-window sample fails the recorder.
//   This replaces v3's frame('now'), which runs the CPU doorbell (T13 run review run-20261120-232617-review).
// - Getter separation at instrumentation entry (T13c finding 27): a getter entry whose MDR is the HLE.call sentinel
//   0xa2100007 is a direct harness l.call. The accepted hook's GETTER handler runs for it with onGetter switched off,
//   so it is neither recorded nor given a return hook; the recorder's getter observer skips it. Every other getter
//   entry (firmware, including during advancing screen reads) is recorded. No global suppression around reads.
// v3 (run-results review run-20261120-231437-review corrections 1-2): display instrumentation deferred to the plan's
// install operation; synthetic return hooks refused in display sessions. T8d and zone sessions are constructed as
// in v2.
// v3 kept: display instrumentation deferred to the plan install operation (T9d order); synthetic return hooks refused
// in display sessions. v3 frame('now') sampling and its assertion-based getter suppression are replaced (above).
// T8d and zone sessions are constructed as in v2 (they passed on the emulator).
// v2 (code review run-20261120-221318-review): the pose path (attachPose) is installed only for the T8d and zone roles,
// as drive_v12; display roles follow display_v5 and get none. Construction dependencies are injectable so a test
// can check what each role installs without an emulator. Edge windows sample only within the bound and return the
// sample times. The full refresh record is exposed for persistence.
// Builds the gate with closure-private delivery functions; the executor receives { gate, observe } only.
// v9 (T13d v12, T13h decision and owner decision "Record, don't fail"): afon_hooks_v9 and refresh_v5; a getter call
// outside a refresh window during the edges has the category 'frame' (categoryFor). real_v8 (v10) is withdrawn.
// The state capture (state_v1.mjs) is a byte-identical copy of the T12 file; afon_hooks_v9 and refresh_v5 differ from
// the T12 afon_hooks_v7 and refresh_v4 only as their headers state. Payloads follow drive_v12.mjs, display_v5.mjs and setup_v2.mjs; bring-up is five operations.
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { titleBand } from '../../ref/analysis/button-af/readiness/t3m-afon-editor-state-leak/scripts/accept_lib_v4.mjs';
import { attachPose } from '../../ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs';
import { boxesOf, greyMarks } from '../../ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/scripts/lib_valid_t9d.mjs';
import { T15_UNNAMED, installCombined, readGetter, setKey, writeMirrorBytes, writeMode } from './afon_hooks_v15.mjs';
import { createGate, guardDelivery } from './gate_v17.mjs';
import { GETTER } from './afon_hooks_v15.mjs';

// HLE.call plants its caller trampoline at A(0xA2100000) and returns at +7; E147 maps that address to itself
// (T13c finding 21). A getter entry with this return address is a direct l.call from the harness.
export const HLE_SENTINEL = 0xa2100007;
import { installRefresh } from './refresh_v5.mjs';
import { runZone } from './session_v6.mjs';
import { seekTitle } from './navtitle_v1.mjs';
import { captureState } from './state_v1.mjs';

export const DELIVERY_S = ['key', 'dial_input', 'inject', 'g4_set', 'set', 'switch_input'];
export const DELIVERY_CTX = ['key', 'press'];

export function asFrame(spec) {
  const boxes = spec.boxes || boxesOf(spec.marks || []);
  const body = { boxes, pixels: spec.pixels, n31: spec.n31 };
  return { ...body, sha256: createHash('sha256').update(JSON.stringify(body)).digest('hex') };
}

async function emuModules() {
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
  return { modelMod, menuMod, wordsToRgb: display.words_to_rgb, writePng: png.write_png, passive };
}

export function createRealAdapter() {
  return {
    name: 'real',
    async runSession(spec, body, env) {
      if (process.env.OM_EMU_MODEL !== 'E147' || process.env.OM_EMU_NVRAM !== 'off') throw new Error('env');
      const { modelMod, menuMod, wordsToRgb, writePng, passive } = await emuModules();
      if (modelMod.MODEL !== 'E147') throw new Error('model ' + modelMod.MODEL);
      const outDir = env.outDir;
      const refs = env.refs.display;
      const result = await runZone({
        checkout: 'om-emu',
        outDir,
        outPath: join(outDir, 'session-' + spec.id + '.jsonl'),
        tag: spec.id,
        candidate: spec.image === 'candidate',
        help: spec.help,
        rowLabel: spec.rowLabel,
        fatalShots: true,
        overlayCsv: spec.overlay,
        explanation: spec.explanation,
        change: spec.change,
        nvramSeed: spec.persist && env.nvramSeedFor ? env.nvramSeedFor(spec) : null,
        clock: spec.persist ? spec.clock : undefined,
        saveWitness: !!spec.persist,
        ...rowOptions(spec),
        async drive(ctx) {
          await driveSession(ctx, spec, body, { ...env, modelMod, menuMod, wordsToRgb, writePng, refs, outDir, passive });
        },
      });
      if (spec.persist && env.onNvram) env.onNvram(spec, result.nvramDoc(), result.seedSha256);
      // v24 (tasks/T15-afon-persistence-stage/decision-run9.md): the session JSONL rows go to the executor from memory (the run-4 regression compares them).
      if (env.onSessionLines) env.onSessionLines(spec, result.lines());
      if (!result.ok) throw new Error(spec.id + ' ' + result.failed);
    },
  };
}

// v25 (T39, T43 W3): the confirm budget for one key and its idle. Every override is set inside the protected scope
// and restored in finally, whether the key returns or throws.
export function withConfirmBudget(ctx, run) {
  const lab = ctx.l;
  const prevBeginRaw = ctx.s.begin;
  const hadHooks = Object.prototype.hasOwnProperty.call(ctx.s, 'settle_hooks');
  const prevHooks = ctx.s.settle_hooks;
  const stormDesc = Object.getOwnPropertyDescriptor(lab, 'step_storm');
  try {
    const prevBegin = prevBeginRaw.bind(ctx.s);
    ctx.s.begin = (tag) => { const ret = prevBegin(tag); return ret; };
    ctx.s.settle_hooks = 2000000;
    Object.defineProperty(lab, 'step_storm', { configurable: true, enumerable: true, get: () => 30000, set: () => {} });
    return run();
  } finally {
    ctx.s.begin = prevBeginRaw;
    if (hadHooks) ctx.s.settle_hooks = prevHooks; else delete ctx.s.settle_hooks;
    if (stormDesc) Object.defineProperty(lab, 'step_storm', stormDesc); else delete lab.step_storm;
  }
}
export const CONSTRUCTION = { attachPose, installCombined, installRefresh, captureState };
// v25: the v29 row options. Only these keys, with these types; anything else refuses the session.
export const LINK_TEXT_KEYS = ['label', 'help'];
export function rowOptions(spec) {
  if (!spec.v29) return {};
  const out = { linkRow: spec.linkRow === true };
  if (spec.linkRow !== undefined && typeof spec.linkRow !== 'boolean') throw new Error(spec.id + ': linkRow must be boolean');
  if (spec.linkText !== undefined) {
    const t = spec.linkText;
    if (!t || typeof t !== 'object' || Object.keys(t).some((k) => !LINK_TEXT_KEYS.includes(k)) || LINK_TEXT_KEYS.some((k) => typeof t[k] !== 'string' || !t[k].length)) throw new Error(spec.id + ': linkText must be { label, help } strings');
    out.linkText = { label: t.label, help: t.help };
  }
  if (spec.linkMap !== undefined) {
    if (!Number.isInteger(spec.linkMap) || spec.linkMap < 0 || spec.linkMap > 0xffff) throw new Error(spec.id + ': linkMap must be an integer 0..0xffff');
    out.linkMap = spec.linkMap;
  }
  if (out.linkText && !out.linkRow) throw new Error(spec.id + ': linkText without linkRow');
  return out;
}

// Which accepted pieces a role installs: hook only where the plan says (candidate, zcand, display a/b/k2), recorder
// only for display roles (display_v5), pose path only for T8d and zone roles (drive_v12).
export function constructionOf(spec) {
  const display = spec.kind === 'display';
  return { hook: !!spec.hooks, recorder: !!spec.recorder, pose: !display, deferred: display };
}

export const FIRMWARE_RANGE = [0x50000000, 0x70000000];
const GETTER_NATIVE = 0x60063380;

// The declared category of a getter call outside a refresh window (refresh_v5 OUTSIDE). During the edges it is
// 'frame': the firmware's own calls while the harness advances the emulator (T13c finding 4; T13h).
export const categoryFor = (phase, asserting) => (asserting ? 'assert' : (phase === 'edges' ? 'frame' : phase));

// v16 (code review run-20261128-091539-review correction 1): the working-copy C1 witness is a 32-bit cell, so it is read as the full unsigned getter
// word. The call is the hook's readGetter call (same entry, registers, budget and register restore) without the
// 16-bit mask, which the other cells keep.
export function readGetterWord(ctx, key, index) {
  const saved = ctx.l.sim.registers();
  try { return ctx.l.call(ctx.native(GETTER), { d0: key, d1: index, a0: 0 }, null, null, 200000).d0 >>> 0; }
  finally { ctx.l.sim.reset(saved); }
}
export function captureWork(ctx) {
  return { 163: readGetterWord(ctx, 0x8b54, 163) };
}
export async function driveSession(ctx, spec, body, env, deps = CONSTRUCTION) {
  const { modelMod, menuMod, wordsToRgb, writePng, refs, outDir, passive } = env;
  const display = spec.kind === 'display';
  const plan = constructionOf(spec);
  const persist = !!spec.persist;
  if (persist) {
    // T15: count emulator callbacks registered from here on; afon_hooks_v10 refuses firmware calls at depth > 0.
    ctx.cbDepth = 0;
    const inCallback = (fn) => function counted(...args) { ctx.cbDepth += 1; try { return fn.apply(this, args); } finally { ctx.cbDepth -= 1; } };
    for (const name of ['hook', 'observe', 'hook_rt']) {
      if (typeof ctx.l[name] !== 'function') continue;
      const orig = ctx.l[name].bind(ctx.l);
      ctx.l[name] = (addr, fn, ...rest) => orig(addr, typeof fn === 'function' ? inCallback(fn) : fn, ...rest);
    }
    if (typeof ctx.l.wrap === 'function') {
      const origWrap = ctx.l.wrap.bind(ctx.l);
      ctx.l.wrap = (addr, make, ...rest) => origWrap(addr, (prev) => inCallback(make(prev)), ...rest);
    }
  }
  let phase = 'boot';
  let asserting = false;
  const outsideCategory = () => categoryFor(phase, asserting);
  // Passive sample (T13c): direct device composition of the bank latched now. Returns { sig, t, valid, why }.
  const invalidSamples = [];
  const passiveSample = () => {
    const t = ctx.l.lab_time();
    const vsc = ctx.l.vsc;
    const dev = ctx.l.sim.m.devices.vsc;
    const channel = passive.DEVICE[ctx.s.device].channel;
    const [errBefore] = vsc.errors();
    const [noteBefore] = vsc.notes();
    let status;
    let errAfter;
    let errRecs;
    try {
      dev.tables();
      status = passive.kind === 1 ? passive.compose(dev, channel) : passive.compose2(dev, channel);
      [errAfter, errRecs] = vsc.errors();
    } finally {
      // Restore the diagnostic totals so the next wrapper composite (frame('boundary')) reports only its own errors.
      dev.dset(passive.D.ERR_TOTAL, errBefore);
      dev.dset(passive.D.NOTE_TOTAL, noteBefore);
    }
    const fresh = errRecs.slice(Math.max(0, errRecs.length - (errAfter - errBefore))).filter((e) => e.name !== 'PAL_UNWRITTEN');
    let sig = null;
    let why = null;
    if (status !== 0) why = 'compose status ' + status;
    else if (fresh.length) why = 'compose errors ' + fresh.map((e) => e.name).join(',');
    else {
      const h = vsc.header();
      const marks = greyMarks(wordsToRgb(vsc.output(h.width, h.height)), h.width);
      sig = asFrame(marks);
    }
    return { sig, t, valid: sig !== null, why, channel };
  };
  // Gate frames (plant/hold/seed/install/edges before and after): passive; an invalid one stops the run.
  const sampleFrame = () => {
    const taken = passiveSample();
    if (!taken.valid) throw new Error('passive display sample invalid at ' + taken.t + ': ' + taken.why);
    return taken;
  };
  const shoot = (file) => {
    const fr = ctx.s.frame('boundary');
    if (!fr) throw new Error('screenshot failed');
    const rgb = wordsToRgb(fr[2]);
    if (file) writePng(file, fr[0], fr[1], rgb);
    return { marks: greyMarks(rgb, fr[0]), t: ctx.l.lab_time() };
  };
  const refusedReturns = [];
  const harnessGetters = { hook: 0, recorder: 0 };
  const lateReturns = [];
  const hookOpts = {};
  let refresh = null;
  let hooks = null;
  let v29Chooser = 0;
  let v29Probe = false;
  let v29Prod = false;
  let v29Probe2 = false;
  const v29Wrapper = [];
  const v29Writes = [];
  let v29WrapMark = 0;
  let v29WriteMark = 0;
  let v29ChooserSeq = 0;
  let v29ChooserMark = 0;
  let v29ProdCount = 0;
  let v29ProdMark = 0;
  let v29DatBefore = null;
  const installInstrumentation = () => {
    if (display) {
      // Getter entries from a direct harness l.call (MDR = HLE sentinel) are invisible to the recorder's getter observer.
      const observe = ctx.l.observe.bind(ctx.l);
      ctx.l.observe = (addr, fn, label, ...rest) => observe(addr, (lab, r) => {
        if ((addr >>> 0) === (ctx.native(GETTER_NATIVE) >>> 0) && (r.mdr >>> 0) === HLE_SENTINEL) { harnessGetters.recorder += 1; return undefined; }
        return fn(lab, r);
      }, label, ...rest);
      // The accepted hook's GETTER handler still answers a direct harness call, but with onGetter off: no record and
      // no return hook (afon_hooks_v9 reads opts.onGetter at each call, including inside its local fin).
      const hook = ctx.l.hook.bind(ctx.l);
      ctx.l.hook = (addr, fn, label, ...rest) => hook(addr, (h, r) => {
        if ((addr >>> 0) !== (ctx.native(GETTER_NATIVE) >>> 0) || (r.mdr >>> 0) !== HLE_SENTINEL) return fn(h, r);
        harnessGetters.hook += 1;
        const saved = hookOpts.onGetter;
        hookOpts.onGetter = undefined;
        try { return fn(h, r); } finally { hookOpts.onGetter = saved; }
      }, label, ...rest);
      // No return hook at a non-firmware address (HLE.call sentinel, trampolines).
      const hookRt = ctx.l.hook_rt.bind(ctx.l);
      ctx.l.hook_rt = (addr, fn, label, ...rest) => {
        const a = addr >>> 0;
        if (a < FIRMWARE_RANGE[0] || a >= FIRMWARE_RANGE[1]) { refusedReturns.push({ site: '0x' + a.toString(16), label: label || null, t: ctx.l.lab_time() }); return undefined; }
        return hookRt(addr, fn, label, ...rest);
      };
    }
    refresh = plan.recorder ? deps.installRefresh(ctx, {
      hookGetter: !spec.hooks,
      phase: () => phase,
      category: outsideCategory,
      sampleNow: () => {
        const taken = passiveSample();
        if (taken.valid) refresh.sample(taken.sig, taken.t);
        else invalidSamples.push({ t: taken.t, why: taken.why });
      },
    }) : null;
    if (refresh) {
      hookOpts.onGetter = (rec) => refresh.noteGetter(rec, outsideCategory());
      hookOpts.refreshId = () => refresh.currentId();
    }
    hooks = plan.hook ? deps.installCombined(ctx, modelMod, menuMod, hookOpts) : null;
    // v25: the late-bound API for the Position Link row (session_v6), bound before the body runs
    if (hooks && spec.v29 && typeof ctx.bindAfon === 'function') ctx.bindAfon(hooks);
    // v25 (T41): the chooser object, observe-only, for the v29 UI reads
    if ((spec.afSetup || spec.subjectFrom) && !v29Prod) { v29Prod = true; ctx.l.observe(ctx.native(0x61086a44), () => { v29ProdCount += 1; }, 'EMULATOR-ONLY v29 observation: FUN_61086a44 entries (T33). Role: observe.'); }
    if (spec.v29 && !v29Probe2) {
      v29Probe2 = true;
      ctx.l.observe(ctx.native(0x610c7fa9), (_l, r) => { v29Wrapper.push(r.d0 >>> 0); }, 'EMULATOR-ONLY v29 observation: sendEvent wrapper entries (T45 W9). Role: observe.');
      ctx.l.observe(ctx.native(0x60063432), (_l, r) => { const k = r.d0 & 0xffff, i = r.d1 & 0xffff; if (k === 0x88b2 || k === 0x5962 || (k === 0x8b54 && i === 1338)) v29Writes.push([k, i]); }, 'EMULATOR-ONLY v29 observation: setter writes of 0x88b2, 0x5962, 0x8b54[1338] (T45 W9). Role: observe.');
    }
    if (spec.v29 && !v29Probe) { v29Probe = true; ctx.l.observe(ctx.native(0x611f7f70), (_l, r) => { v29Chooser = (((r.a1 >>> 0) + 4) - 0x28) >>> 0; v29ChooserSeq += 1; }, 'EMULATOR-ONLY v29 observation: the chooser object (T41 read; at 0x611f7f70 so the T37 title hook at 0x611f7f6d keeps its address). Role: observe.'); }
  };
  if (!plan.deferred) installInstrumentation();
  const poseApi = plan.pose ? deps.attachPose(ctx.l) : null;
  let gate = null;
  const isDelivering = () => !!gate && gate.delivering();
  const rawS = guardDelivery(ctx.s, DELIVERY_S, isDelivering, 'ctx.s');
  const rawCtx = guardDelivery(ctx, DELIVERY_CTX, isDelivering, 'ctx');
  const setupBox = { argument: null };
  let readMark = 0;
  // Assertion reads set the outside-window category only; separation of harness getters is by entry MDR (above).
  const assertRead = (fn) => {
    asserting = true;
    try { return fn(); } finally { asserting = false; }
  };
  const setup = (name) => {
    if (ctx.bringUpSteps[name]) {
      const r = ctx.bringUpSteps[name]();
      if (name === 'take-focus-settle') ctx.emit('behaviour', { step: 'bring-up', label: 'EMULATOR-ONLY T8 bring-up and TAKE_FOCUS. Role: test setup.' });
      return r;
    }
    if (name === 'lever') { rawS.switch_input('lever', 1); ctx.s.camapp.pump(); return null; }
    if (name === 'focus-arg') {
      setupBox.argument = ctx.l.call(ctx.native(0x604050e5), { d0: 289, d1: 0 }, null, null, 200000).d0 >>> 0;
      return setupBox.argument;
    }
    if (name === 'focus-289' || name === 'focus-1712') {
      if (name === 'focus-289' && setupBox.argument == null) throw new Error('focus-289 before focus-arg');
      const api = modelMod.A(0x50ac4afe);
      ctx.l.call(api, { d0: name === 'focus-289' ? 289 : 1712, d1: name === 'focus-289' ? setupBox.argument : 0 }, null, null, 200000);
      if (name === 'focus-1712') ctx.emit('behaviour', { step: 's-af', label: 'EMULATOR-ONLY test setup. S-AF through the public focus API. Role: test setup.' });
      return null;
    }
    throw new Error('setup ' + name);
  };
  const deliver = {
    key: (k, d, budget) => {
      if (budget === undefined) return rawCtx.key(k, d);
      if (budget !== 'caf-confirm' || !(spec.subjectFrom || spec.afSetup)) throw new Error('budget ' + budget + ' refused');
      // T39: confirming C-AF queues more GESetEvent calls than the default budget (810); raised for this key only
      ctx.emit('behaviour', { step: 'caf-confirm-budget', label: 'EMULATOR-ONLY test setup (T39): step budget 30000 and settle hook budget 2000000 for this key only. Role: test setup.' });
      return withConfirmBudget(ctx, () => { const r = rawCtx.key(k, d); ctx.idle(d === 'down' ? 80 : 450); return r; });
    },
    dial: () => { rawS.dial_input('main', 1); ctx.s.camapp.pump(); },
    pose: (name) => { if (!poseApi) throw new Error('pose delivery in a role without the pose path'); poseApi.setPose(name); poseApi.deliver(); },
    set: (key, index, value) => { if (display && phase !== 'edges') phase = 'link'; setKey(ctx, key, index, value); },
    mode: (v) => writeMode(ctx, v),
    mirror: (bytes) => { phase = 'seed'; writeMirrorBytes(ctx, bytes); },
    enter: () => { if (!hooks) throw new Error('enter without the combined hook'); hooks.enter(); },
    setup: (name) => { if (display) phase = 'boot'; return setup(name); },
    install: () => {
      if (!plan.deferred) throw new Error('install in a session whose instrumentation is installed at construction');
      if (refresh || hooks) throw new Error('install twice');
      installInstrumentation();
      return { recorder: !!refresh, hook: !!hooks };
    },
    // v25 (plan_v16): the planted record and the bare settle.
    plantRecord: (cells) => {
      if (!persist || !hooks) throw new Error('plantRecord outside a persistence session with the hook');
      if (hooks.readByte(0xa031eef7) === 1) throw new Error('plantRecord while the editor is open');
      T15_UNNAMED.forEach((cell, i) => setKey(ctx, 0x5b82, cell, cells[i]));
      return { planted: cells.length };
    },
    settleNow: () => { ctx.s.settle('v29-settle'); return null; },
    // T15 deliveries (persistence sessions only).
    load: () => { if (!persist || !hooks) throw new Error('load outside a persistence session with the hook'); const p = hooks.load(); return { decoded: !!p }; },
    walk: (pattern, optional) => {
      if (!persist) throw new Error('walk outside a persistence session');
      const re = new RegExp(pattern);
      const hit = (ctx.screen().texts || []).find((t) => re.test(t));
      if (!hit) { if (optional) return { skipped: true }; throw new Error('walk: no row matches ' + pattern); }
      ctx.walk.to([{ row: [hit] }]);
      return { row: hit };
    },
    home: (max) => {
      if (!persist) throw new Error('home outside a persistence session');
      let n = 0;
      while (ctx.s.screen() !== 'shooting' && n < max) { ctx.press('menu'); n += 1; }
      if (ctx.s.screen() !== 'shooting') throw new Error('home: not on the shooting screen after ' + max + ' presses');
      return { presses: n };
    },
    seek: (key, pattern, max) => {
      if (!persist) throw new Error('seek outside a persistence session');
      const re = new RegExp(pattern);
      for (let n = 0; n <= max; n++) {
        const texts = ctx.screen().texts || [];
        const hit = texts.find((t) => re.test(t));
        if (hit) return { found: hit, presses: n };
        if (n < max) ctx.press(key);
      }
      throw new Error('seek: no screen text matches ' + pattern + ' after ' + max + ' presses');
    },
    // v20 (tasks/T15g-save-path-after-reset/decision.md): the bounded page-title seek, raw key edges with the old pair timing.
    seekTitle: (key, title, max, downIdle, upIdle) => {
      if (!persist) throw new Error('seekTitle outside a persistence session');
      const r = seekTitle({ texts: () => ctx.screen().texts || [], key: (k, d) => rawCtx.key(k, d), idle: (ms) => ctx.idle(ms) }, key, title, max, downIdle, upIdle);
      return { title: r.title, presses: r.presses };
    },
    switchInput: (name, value) => { if (!persist) throw new Error('switch outside a persistence session'); rawS.switch_input(name, value); ctx.idle(0); },
    subdial: (which) => { if (!persist) throw new Error('subdial outside a persistence session'); rawS.dial_input(which, 1); ctx.s.camapp.pump(); },
    flip: () => {
      if (!persist) throw new Error('flip outside a persistence session');
      const cell0 = readGetter(ctx, 0x5b82, 0);
      setKey(ctx, 0x5b82, 0, cell0 ^ 0x0001);
      const back = readGetter(ctx, 0x5b82, 0);
      if (back !== (cell0 ^ 0x0001)) throw new Error('flip readback ' + back);
      return { cell0, flipped: back };
    },
    prepare: () => {
      if (plan.deferred && plan.recorder && !refresh) throw new Error('prepare before install');
      if (phase === 'boot') phase = 'link';
      if (hooks) hooks.refresh();
      ctx.idle(refs.idlePeriodMs);
      phase = 'edges';
      const first = shoot(null);
      if (refresh) refresh.sample(asFrame(first.marks), first.t);
    },
  };
  const capture = (frame, op, when) => {
    const state = assertRead(() => deps.captureState(ctx, readGetter, frame));
    const own = ctx.readOwn();
    state.edge = { status: own[5], enabled: own[6] };
    let readBank = null;
    if (when === 'after' && hooks) {
      const banks = hooks.reads.slice(readMark).filter((row) => row.kind === 'zone' || row.kind === 'pos').map((row) => row.bank);
      readBank = banks.length && banks.every((b) => b === banks[0]) ? banks[0] : null;
    }
    state.readBank = readBank;
    delete state.seals;
    if (persist) {
      // T15: the 16 cells of 0x5b82 (harness reads), the hook's persistence state, and the save witness rows.
      state.cells5b82 = assertRead(() => Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i)));
      // v15 (T15d): the C1 witness, the working-copy cell 0x8b54[163], through the firmware getter.
      state.work = assertRead(() => captureWork(ctx));
      state.persist = hooks ? hooks.persistState() : null;
      state.saves = (ctx.saveEvents || []).map((e) => ({ store: e.store, posted: e.posted, status: e.status }));
      if (when === 'after' && op && op.screenText) { const v = assertRead(() => ctx.screen()); state.texts = v.texts || []; state.highlight = v.highlight || null; }
    }
    return state;
  };
  gate = createGate(spec.id, deliver, {
    capture,
    frame: () => { const f = sampleFrame(); return f ? f.sig : null; },
    idle: (ms) => ctx.idle(ms),
    settleWindow: async (op) => {
      // display_v5 window, but only samples taken no later than the bound count (correction 4).
      const t0 = ctx.l.lab_time();
      const boundNs = refs.boundMs * 1e6;
      const times = [];
      let shot = null;
      const cap = t0 + boundNs;
      while (ctx.l.lab_time() + 25e6 <= cap) {
        ctx.idle(25);
        // frame('boundary') shoots at the next frame boundary (to_boundary); predict it and stop if it is past the bound.
        const nb = ctx.s.next_boundary();
        const at = nb !== null && nb > ctx.l.lab_time() ? nb : ctx.l.lab_time();
        if (at > cap) break;
        shot = shoot(join(outDir, spec.id + '-' + op.id + '.png'));
        times.push(shot.t);
        if (shot.t !== at) {
          lateReturns.push({ op: op.id, predicted: at, actual: shot.t, overNs: shot.t - at });
          ctx.emit('observe', { step: 'settle-late-return', op: op.id, predicted: at, actual: shot.t, overNs: shot.t - at, cap });
        }
        if (shot.t > cap) {
          // Kept, not discarded: the deadline relation fails this edge on the actual time.
          if (refresh) refresh.sample(asFrame(shot.marks), shot.t);
          break;
        }
        if (refresh) refresh.sample(asFrame(shot.marks), shot.t);
      }
      return { frame: shot ? asFrame(shot.marks) : null, t0, times, boundNs };
    },
    identityNow: () => assertRead(() => {
      const view = ctx.screen();
      return { title: view && view.frame ? titleBand(view.frame) : null, highlight: view ? view.highlight : null, screen: ctx.s.screen() };
    }),
    presence: env.presence,
    requireFrame: (op) => !!op.requireFrame,
  });
  let qmMark = 0;
  let storeMark = 0;
  const u16 = (a) => { const b = ctx.l.sim.read(a >>> 0, 2); return b[0] | (b[1] << 8); };
  const u32 = (a) => ctx.l.sim.u32(a >>> 0) >>> 0;
  const v29Ui = () => {
    const ptr = u32(0x61529ce8 + 4), count = u16(0x61529ce8 + 8);
    const rows = count >= 1 && count <= 12 ? Array.from({ length: count }, (_, i) => u16(ptr + 2 * i)) : null;
    let chooser = null;
    if (v29Chooser) { try { const o = v29Chooser; chooser = { parentUi: u16(u32(o + 0x998) + 0x54), title: u16(u32(o + 0x28) + 2), help: u16(o + 0xca8) }; } catch { chooser = null; } }
    const view = ctx.screen();
    const frame = view && view.frame ? createHash('sha256').update(Buffer.from(Uint32Array.from(view.frame[2]).buffer)).digest('hex') : null;
    let pick = null;
    if (view && view.frame) {
      const w = view.frame[0], h = view.frame[1], rgb = wordsToRgb(view.frame[2]);
      const px = (fx, fy) => { const o = (Math.round(fy * h) * w + Math.round(fx * w)) * 3; return [rgb[o], rgb[o + 1], rgb[o + 2]]; };
      const grey = (c) => c[0] === 52 && c[1] === 52 && c[2] === 52;
      const off = px(0.2, 0.235), on = px(0.58, 0.235);
      pick = grey(on) && !grey(off) ? 'off' : (grey(off) && !grey(on) ? 'on' : null);
    }
    // W2c: the open chooser's title and help texts through the firmware's GetString (0x610f56a6; pointer in A0)
    let texts = null;
    if (chooser) {
      texts = [];
      for (const id of [chooser.title, chooser.help]) {
        try {
          const saved = ctx.l.sim.registers();
          let p;
          try { const rr = ctx.l.call(ctx.native(0x610f56a6), { d0: id }, null, null, 200000); p = (rr.a0 >>> 0) || (rr.d0 >>> 0); } finally { ctx.l.sim.reset(saved); }
          let t = '';
          for (let i = 0; i < 200; i++) { const v = u16(p + 2 * i); if (!v) break; t += String.fromCharCode(v); }
          texts.push({ id, text: t });
        } catch (e) { texts.push({ id, text: null, error: String(e && e.message || e).slice(0, 80) }); }
      }
    }
    const titleBandHash = view && view.frame ? titleBand(view.frame) : null;
    let linkRowLabel = null;
    // W10: each candidate row record's label id and its GetString text
    const getText = (id) => { try { const saved = ctx.l.sim.registers(); let p; try { const rr = ctx.l.call(ctx.native(0x610f56a6), { d0: id }, null, null, 200000); p = (rr.a0 >>> 0) || (rr.d0 >>> 0); } finally { ctx.l.sim.reset(saved); } let t = ''; for (let i = 0; i < 200; i++) { const v = u16(p + 2 * i); if (!v) break; t += String.fromCharCode(v); } return t; } catch { return null; } };
    let rowLabels = null;
    if (rows && rows.includes(0x3d70)) { rowLabels = []; for (let i = 0; i < rows.length; i++) { const o = 0x60322738 + 36 * i; const id = u32(o), label = u16(o + 6); rowLabels.push({ id, label, text: getText(label) }); } }
    for (let i = 0; i < 8 && rows && rows.includes(0x3d70); i++) { const o = 0x60322738 + 36 * i; if (u32(o) === 0x3d70) { linkRowLabel = u16(o + 6); break; } }
    return { rows, chooser, chooserSeen: v29ChooserSeq > v29ChooserMark, texts, frame, pick, titleBand: titleBandHash, linkRowLabel, rowLabels, screen: ctx.s.screen() };
  };
  const observe = {
    hooksRefresh: () => { if (hooks) hooks.refresh(); },
    markReads: () => { readMark = hooks ? hooks.reads.length : 0; },
    armWatches: (id) => { if (hooks) hooks.armWatches(id); },
    poseWatch: (stepId) => {
      if (!hooks) return null;
      const hits = hooks.drainWatches();
      const stores = hits.filter((hit) => hit.kind === 'store' && hit.id !== 'mirror' && hit.id !== 'mirrora');
      if (stepId === 'pose-after-edit') {
        const mirrorPos = ctx.l.sim.read(0xa031eeb0 + 0x0a, 2);
        const saved = mirrorPos[0] | (mirrorPos[1] << 8);
        return stores.filter((hit) => hit.value === saved).map((hit) => hit.id + '=' + hit.value);
      }
      return stores.map((hit) => hit.id + '@' + hit.pc.toString(16));
    },
    readGetter: (key, index) => assertRead(() => readGetter(ctx, key, index)),
    writerCount: () => (hooks ? hooks.counts.writer : null),
    refreshProblems: () => {
      if (!refresh) return { problems: ['no recorder'], windows: 0, calls: 0, outside: 0 };
      const calls = refresh.windows.reduce((n, w) => n + w.calls.length, 0) + refresh.outside.length;
      const problems = refresh.problems();
      if (refusedReturns.length) problems.push('return hook refused at non-firmware sites: ' + refusedReturns.map((x) => x.site).join(','));
      if (invalidSamples.length) problems.push('invalid in-window samples: ' + invalidSamples.length + ' (' + invalidSamples[0].why + ')');
      return { problems, windows: refresh.windows.length, calls, outside: refresh.outside.length };
    },
    shot: (name) => ctx.shot(name),
    // v25: v29 evidence (exec_v23 writes it to qmrec.jsonl). Defined only for a v29 session.
    ...(spec.v29 ? {
      qmMark: () => { storeMark = hooks && hooks.persistLog ? hooks.persistLog().length : 0; qmMark = hooks && hooks.qmLog ? hooks.qmLog().length : 0; v29ProdMark = v29ProdCount; v29ChooserMark = v29ChooserSeq; v29WrapMark = v29Wrapper.length; v29WriteMark = v29Writes.length; v29DatBefore = spec.afSetup || spec.subjectFrom ? u32(0x62b7f9b8) : null; },
      qmRec: () => assertRead(() => ({
        qm: hooks && hooks.qmLog ? hooks.qmLog().slice(qmMark) : null,
        stores: hooks && hooks.persistLog ? hooks.persistLog().slice(storeMark).filter((r) => r.step === 'afon-store').map((r) => ({ why: r.why, link: r.link, version: r.version, after: Array.from(r.after) })) : null,
        cells: {
          live5871: [readGetter(ctx, 0x5871, 0), readGetter(ctx, 0x5871, 1)],
          work1338: readGetterWord(ctx, 0x8b54, 1338),
          c2c: readGetter(ctx, 0x2c, 0),
          c3b69: readGetter(ctx, 0x3b69, 0),
          c4671: readGetter(ctx, 0x4671, 0),
          c1e01: readGetter(ctx, 0x1e01, 0),
          ...(spec.subjectFrom || spec.afSetup ? { c021: [readGetter(ctx, 0xc021, 0), readGetter(ctx, 0xc021, 2)], c1e71: readGetter(ctx, 0x1e71, 0), pub: { 25: ctx.s.get(25), 536: ctx.s.get(536), 1712: ctx.s.get(1712) } } : {}),
        },
        ui: v29Ui(),
        wrapper: v29Wrapper.slice(v29WrapMark),
        writes: v29Writes.slice(v29WriteMark),
        ...(spec.afSetup || spec.subjectFrom ? { producer: { datBefore: v29DatBefore, dat: u32(0x62b7f9b8), calls61086a44: v29ProdCount - v29ProdMark } } : {}),
      })),
    } : {}),
    refreshRecord: () => (refresh ? { windows: refresh.windows, outside: refresh.outside, orphans: refresh.orphans, samples: refresh.samples, refusedReturns, invalidSamples, harnessGetters, lateReturns } : { windows: [], outside: [], orphans: [], samples: [], refusedReturns, invalidSamples, harnessGetters, lateReturns }),
  };
  await body({ gate, observe });
}
