// T17 correction round. New records go under work/out/r2/. Run 1 files are not opened for write.
// Stock sessions follow zoneK1eSession: candidate image, T8 overlay, help, row label, pose path,
// no afon_hooks_v14. The only direct setup writes are that session's boot sets.
// Candidate sessions install afon_hooks_v14 unchanged. The one trial write is live 0x5871 = 3,3.
import { createHash } from 'node:crypto';
import { appendFileSync, copyFileSync, existsSync, fsyncSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { basename, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '/run-20261129-113702/ref/';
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
const capArg = dry ? (process.argv.find((a) => /^\d\d$/.test(a)) || '00') : process.argv[3];
const capId = /^\d\d$/.test(capArg || '') ? capArg : null;
const KINDS = new Set(['stock', 'save', 'size', 'reopen', 'tail']);
const R2 = resolve('work/out/r2');
const CMD = join(R2, 'cmd');
const capCmd = dry
  ? 'node26 work/scripts/r2.mjs --dry ' + capId
  : 'node26 work/scripts/r2.mjs ' + which + ' ' + capId;

function stdout(s) { writeSync(1, s); }
function stderr(s) { writeSync(2, s); }
mkdirSync(CMD, { recursive: true });
if (!capId || (!dry && !KINDS.has(which))) {
  stderr('usage: node26 work/scripts/r2.mjs --dry 00\n       node26 work/scripts/r2.mjs stock|save|size|reopen NN\n');
  process.exit(2);
}
function scriptExit(code) {
  try { writeFileSync(join(CMD, capId + '-script-exit.txt'), String(code) + '\n'); } catch { /* capture dir */ }
  try { fsyncSync(1); } catch { /* pipe */ }
  try { fsyncSync(2); } catch { /* pipe */ }
  process.exit(code);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
const { nvramSave, nvramSaveScpu, nvramSaveScpuMemory } = await import(pathToFileURL(resolve('om-emu/emu/src/lab/nvramdoc.mjs')).href);
let PLAN, T15_CLOCK, T8_OVERLAY, runZone, driveSession, CONSTRUCTION;
let profileOf, recordOfCells, LAYOUT, GETTER, SETTER, installCombined, setKey, readGetter, decode;
try {
  ({ PLAN, T15_CLOCK, T8_OVERLAY } = await import(href('plan_v15.mjs')));
  ({ runZone } = await import(href('session_v5.mjs')));
  ({ driveSession, CONSTRUCTION } = await import(href('real_v24.mjs')));
  ({ profileOf, recordOfCells, LAYOUT, GETTER, SETTER, installCombined, setKey, readGetter } = await import(href('afon_hooks_v14.mjs')));
  ({ decode } = await import(href('codec_v3.mjs')));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}
stdout('R2 layout-has-5871 ' + (Object.prototype.hasOwnProperty.call(LAYOUT, 0x5871) ? 'yes' : 'no') + '\n');
stdout('R2 zk1e-hooks ' + PLAN.sessions.zk1e.hooks + ' image ' + PLAN.sessions.zk1e.image + '\n');
if (dry) {
  stdout('R2 runZone-called false\n');
  stdout('R2 dry ok\n');
  scriptExit(0);
}

const startsPath = join(CMD, 'starts.log');
const priorStarts = existsSync(startsPath) ? readFileSync(startsPath, 'utf8').split(/\r?\n/).filter(Boolean).length : 0;
if (priorStarts >= 6) {
  stderr('r2 start cap reached\n');
  scriptExit(2);
}
appendFileSync(startsPath, capId + ' ' + which + ' process\n');
stdout('R2 process-start ' + (priorStarts + 1) + ' of 6 kind ' + which + '\n');

const CUSTOM = { 6: 'C1', 7: 'C2', 8: 'C3', 9: 'C4' };
const HLE = 0xa2100007;
const MODE_ADDR = 0xa031eef7;
const WORK = 0x62952724;
const STEP_ADDR = 0x62920be4;
const GET_KEYS = new Set([0x5962, 0x8b54, 0x88b2, 0x99a1, 0x1dd1, 0x5871, 0x9a41, 0x84d1, 0x90d1, 0x5a11]);

function fold(saves) {
  let doc = null;
  for (const s of saves) {
    if (s.kind === 'store') doc = nvramSave(doc, s.name, s.data);
    else if (s.kind === 'scpu') doc = nvramSaveScpu(doc, s.data);
    else if (s.kind === 'scpuMemory') doc = nvramSaveScpuMemory(doc, s.data);
  }
  return doc;
}
function shaDoc(doc) {
  return createHash('sha256').update(JSON.stringify(doc)).digest('hex');
}
function hex(n) { return '0x' + (n >>> 0).toString(16); }
function consumerOf(bytes) {
  if (!bytes || bytes.length < 8) return null;
  const u16 = (i) => (bytes[i] | (bytes[i + 1] << 8)) & 0xffff;
  return {
    bytes: bytes.slice(0, 10),
    position: u16(0),
    kind: u16(2),
    dimV: u16(4),
    dimH: u16(6),
    tail: bytes.slice(8, 10),
  };
}
function bootOps() {
  const ops = [];
  for (const op of PLAN.sessions.zk1e.ops) {
    if (op.id.startsWith('zk1e-z0')) break;
    ops.push(op);
  }
  return ops;
}

const opensPath = join(CMD, 'session-opens.log');
let processFailed = null;

async function runOne(job) {
  appendFileSync(opensPath, capId + ' ' + job.id + '\n');
  const outDir = join(R2, job.id);
  if (existsSync(outDir)) throw new Error('refusing to overwrite ' + outDir);
  mkdirSync(outDir, { recursive: true });
  mkdirSync(join(R2, 'screens'), { recursive: true });
  const capture = {
    on: false, logGet: false, op: 'boot', rows: [], gets: [], n: 0, g: 0,
    sim: null, getterAddr: 0, setterAddr: 0, installed: false, trial: null,
  };
  function maskOf(key, raw) {
    const row = LAYOUT[key];
    const width = row ? row.width : ((key & 3) || 4);
    const mask = width === 1 ? 0xff : (width === 2 ? 0xffff : 0xffffffff);
    return (raw >>> 0) & mask;
  }
  function installTrafficWrap(lab) {
    if (capture.installed) return;
    capture.installed = true;
    capture.origPassthrough = lab.passthrough.bind(lab);
    const prevHook = lab.hook.bind(lab);
    const stack = [];
    lab.passthrough = (rr) => {
      const rec = stack.at(-1);
      if (rec && rec.via === null) rec.via = 'passthrough';
      if (rec && rec.kind === 'setter') rec.value = maskOf(rec.key, rr.a1 >>> 0);
      return capture.origPassthrough(rr);
    };
    lab.hook = (addr, fn, label, ...rest) => {
      const a = addr >>> 0;
      if (a !== capture.getterAddr && a !== capture.setterAddr) return prevHook(addr, fn, label, ...rest);
      const kind = a === capture.getterAddr ? 'getter' : 'setter';
      return prevHook(addr, (h, r) => {
        const watchGet = capture.logGet && kind === 'getter' && GET_KEYS.has(r.d0 & 0xffff);
        const watchSet = capture.on && kind === 'setter';
        if (!watchGet && !watchSet) return fn(h, r);
        const rec = {
          n: kind === 'setter' ? ++capture.n : ++capture.g,
          op: capture.op,
          kind,
          key: r.d0 & 0xffff,
          index: r.d1 & 0xffff,
          value: kind === 'setter' ? maskOf(r.d0 & 0xffff, r.a1 >>> 0) : null,
          via: null,
          back: r.mdr >>> 0,
          caller: (r.mdr >>> 0) === HLE ? 'harness' : 'firmware',
          ret: null,
          trial: capture.trial,
        };
        if (watchSet) capture.rows.push(rec);
        if (watchGet) capture.gets.push(rec);
        stack.push(rec);
        const origFinish = h.finish.bind(h);
        h.finish = (rr, val) => {
          if (rec.via === null) rec.via = 'finish';
          if (val && val.d0 != null) rec.ret = val.d0 & 0xffff;
          return origFinish(rr, val);
        };
        try { return fn(h, r); }
        finally {
          h.finish = origFinish;
          if (rec.via === null) rec.via = 'unknown';
          stack.pop();
        }
      }, label, ...rest);
    };
  }
  function slim(row) {
    return {
      n: row.n, op: row.op, kind: row.kind, key: hex(row.key), index: row.index,
      value: row.value, ret: row.ret, via: row.via, back: hex(row.back),
      caller: row.caller, trial: row.trial,
    };
  }
  const zoneReport = {};
  const extra = {};
  let lastSnap = null;
  let failed = null;
  const t0 = Date.now();
  const spec = {
    id: 't17-r2-' + job.id,
    kind: 'zone',
    role: job.hooks ? 'candidate' : 'zk1e',
    hooks: job.hooks,
    overlay: T8_OVERLAY,
    image: 'candidate',
    help: true,
    rowLabel: true,
    persist: true,
    clock: T15_CLOCK,
    explanation: job.explain,
    change: job.hooks
      ? 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.'
      : 'EMULATOR-ONLY passthrough observation of setter 0x60063431. No combined AF-ON hook. Role: test-observation.',
  };
  let result = null;
  try {
    result = await runZone({
      checkout: 'om-emu',
      outDir,
      outPath: join(outDir, 'session.jsonl'),
      tag: spec.id,
      candidate: true,
      help: true,
      rowLabel: true,
      fatalShots: false,
      overlayCsv: spec.overlay,
      explanation: spec.explanation,
      change: spec.change,
      clock: spec.clock,
      saveWitness: true,
      nvramSeed: job.nvramSeed || null,
      async drive(ctx) {
        capture.sim = ctx.l.sim;
        capture.getterAddr = ctx.native(GETTER) >>> 0;
        capture.setterAddr = ctx.native(SETTER) >>> 0;
        installTrafficWrap(ctx.l);
        if (!job.hooks) {
          ctx.l.hook(capture.getterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-r2-getter', true);
          ctx.l.hook(capture.setterAddr, (_h, r) => { ctx.l.passthrough(r); }, 'obs-r2-setter', true);
        }
        const env = { modelMod: null, presence: () => ({ ok: true, problems: [] }), outDir, refs: { idlePeriodMs: 1, boundMs: 1, display: {} } };
        const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
        env.modelMod = await use('src/fw/model.mjs');
        env.menuMod = await use('src/lab/menu.mjs');
        const display = await use('src/lab/display.mjs');
        const png = await use('checks/lib/png.mjs');
        const vscMod = await use('src/dev/vsc.mjs');
        const c1 = await use('src/dev/vsccompose.mjs');
        const c2 = await use('src/dev/vsccompose2.mjs');
        const board = await use('src/fw/board.mjs');
        env.wordsToRgb = display.words_to_rgb;
        env.writePng = png.write_png;
        env.passive = { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D };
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
        let seq = 0;
        let gate;
        let observe;
        function readByte(addr) { return ctx.l.sim.read(addr >>> 0, 1)[0]; }
        function stepMem() { return [readByte(STEP_ADDR), readByte(STEP_ADDR + 1)]; }
        function work1338() {
          const b = ctx.l.sim.read(WORK + 1338 * 4, 4);
          return (b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24)) >>> 0;
        }
        function snapOf(after) {
          const half = after && after.half ? after.half : null;
          const mirror = after && after.mirror71 ? after.mirror71 : null;
          let profile = null;
          try { profile = mirror ? profileOf(mirror) : null; } catch (e) { profile = { error: String(e.message || e) }; }
          let stored = null;
          if (after && after.cells5b82) {
            const record = Array.from(recordOfCells(after.cells5b82));
            let decoded = null;
            try { decoded = decode(Uint8Array.from(record)); } catch { decoded = null; }
            stored = { cells: after.cells5b82.slice(), record, decoded };
          }
          let gui = null;
          let guiName = null;
          try { gui = ctx.l.state(); guiName = ctx.l.state_name(gui); } catch { gui = null; }
          const sizeWords = [];
          if (after && after.sizeRecord) {
            for (let i = 0; i < 10; i++) sizeWords.push(after.sizeRecord[i * 2] | (after.sizeRecord[i * 2 + 1] << 8));
          }
          return {
            screen: after ? after.screen : null,
            flag: after ? after.flag : null,
            gui, guiName,
            zoneLive: half && half.k99a1 ? half.k99a1[0] : null,
            zoneSave: half && half.k90d1 ? half.k90d1[0] : null,
            kind: half && half.k84d1 ? half.k84d1[0] : null,
            dim: half && half.k1dd1 ? half.k1dd1.slice() : null,
            step1de1: half && half.k1de1 ? half.k1de1.slice() : null,
            avail: half && half.k5a11 ? half.k5a11.slice() : null,
            pos: half && half.k5962 ? half.k5962[0] : null,
            cur: half && half.k88b2 ? half.k88b2[0] : null,
            size: half && half.k9a41 ? half.k9a41[0] : null,
            step5871: stepMem(),
            work1338: work1338(),
            sizeWords,
            mirrorZone: profile && profile.zone ? profile.zone.landscape : null,
            mirrorKind: profile && profile.kind != null ? profile.kind : null,
            mirrorPos: profile && profile.position ? profile.position.landscape : null,
            mirrorDim: profile && profile.dim ? profile.dim.slice() : null,
            mirrorStep: profile && profile.step ? profile.step.slice() : null,
            stored,
            target: after && after.target ? after.target.slice() : null,
            halfTarget: after && after.halfTarget ? after.halfTarget.slice() : null,
            texts: after && after.texts ? after.texts.slice() : null,
            highlight: after && after.highlight ? after.highlight : null,
          };
        }
        function activeZone(snap) {
          if (!snap) return null;
          return snap.flag === 1 && snap.mirrorZone != null ? snap.mirrorZone : snap.zoneLive;
        }
        async function one(op, opts = {}) {
          seq += 1;
          capture.op = op.id;
          const row0 = capture.rows.length;
          const get0 = capture.gets.length;
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, op.value); }
          catch (e) { error = String(e && e.stack || e); }
          const mid = capture.rows.length;
          const get1 = capture.gets.length;
          let shot = null;
          if (opts.shot !== false) {
            try { shot = observe.shot(String(seq).padStart(3, '0') + '-' + op.id); }
            catch (e) { shot = { error: String(e && e.message || e) }; }
            if (shot && shot.file) {
              try { copyFileSync(shot.file, join(R2, 'screens', basename(shot.file))); } catch { /* copy */ }
            }
          }
          const after = performed && performed.after;
          if (after) {
            if (shot && shot.texts && shot.texts.length) {
              after.texts = shot.texts;
              after.highlight = shot.highlight || null;
            } else if (opts.needText) {
              try {
                const view = ctx.screen();
                after.texts = view.texts || [];
                after.highlight = view.highlight || null;
              } catch { /* screen unreadable */ }
            }
          }
          const snap = snapOf(after);
          lastSnap = snap;
          const setters = capture.rows.slice(row0, mid).map(slim);
          const getters = capture.gets.slice(get0, get1).map(slim);
          const row = {
            n: seq, op: op.id, action: op.action, key: op.key || null,
            error: error ? error.split('\n')[0] : null,
            shot: shot && shot.file ? basename(shot.file) : null,
            setters, getters,
            screen: snap.screen, flag: snap.flag, gui: snap.gui, guiName: snap.guiName,
            zoneLive: snap.zoneLive, mirrorZone: snap.mirrorZone, kind: snap.kind,
            pos: snap.pos, cur: snap.cur, step5871: snap.step5871, work1338: snap.work1338,
            dim: snap.dim, avail: snap.avail, target: snap.target,
            storedRecord: snap.stored ? snap.stored.record : null,
            storedDecoded: snap.stored ? snap.stored.decoded : null,
            highlight: snap.highlight,
          };
          appendFileSync(join(outDir, 'samples.jsonl'), JSON.stringify(row) + '\n');
          stdout('R2 op ' + seq + ' ' + op.id + (error ? ' ERR ' + row.error : '')
            + ' gui ' + (snap.gui == null ? '-' : hex(snap.gui))
            + ' scr ' + snap.screen + ' flag ' + snap.flag
            + ' live ' + snap.zoneLive + ' mir ' + snap.mirrorZone
            + ' pos ' + snap.pos + ' mpos ' + snap.mirrorPos
            + ' step ' + (snap.step5871 ? snap.step5871.join(',') : '-')
            + (setters.length ? ' sets ' + setters.length : '')
            + '\n');
          writeFileSync(join(outDir, 'progress.txt'), op.id + '\n');
          if (error && opts.soft !== true) throw new Error(row.error);
          return row;
        }
        async function press(id, key, upIdle = 400, shot = true, needText = false) {
          await one({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 }, { shot: false });
          await one({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle }, { shot, needText });
        }
        async function settle(id) {
          let error = null;
          try { ctx.s.settle(id); } catch (e) { error = String(e && e.message || e); }
          let target = null;
          try { target = Array.from(ctx.l.sim.read(0xa33ca384, 10)); } catch { target = null; }
          let stored = null;
          try {
            const cells = Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i));
            const record = Array.from(recordOfCells(cells));
            let decoded = null;
            try { decoded = decode(Uint8Array.from(record)); } catch { decoded = null; }
            stored = { cells, record, decoded };
          } catch (e) { stored = { error: String(e && e.message || e) }; }
          const step = stepMem();
          if (lastSnap) {
            lastSnap.target = target;
            lastSnap.stored = stored;
            lastSnap.step5871 = step;
          }
          const row = { n: ++seq, op: id, action: 'settle', error, step5871: step, target, stored, work1338: work1338() };
          appendFileSync(join(outDir, 'samples.jsonl'), JSON.stringify(row) + '\n');
          stdout('R2 op ' + seq + ' ' + id + (error ? ' ERR ' + error : '') + ' step ' + step.join(',') + ' target ' + (target ? target.join(',') : '-') + '\n');
          if (error) throw new Error(error);
          return row;
        }
        function cellsOf(key, n) {
          return Array.from({ length: n }, (_, i) => readGetter(ctx, key, i));
        }
        function storedNow() {
          const cells = cellsOf(0x5b82, 16);
          const record = Array.from(recordOfCells(cells));
          let decoded = null;
          try { decoded = decode(Uint8Array.from(record)); } catch { decoded = null; }
          return { cells, record, decoded };
        }
        async function enableCustoms() {
          await press('menu-open', 'menu', 450);
          let found = false;
          for (let i = 0; i < 40; i++) {
            const text = (lastSnap.texts || []).join(' | ');
            if (text.includes('AF Target Settings')) { found = true; break; }
            await press('menu-left-' + i, 'left', 450, false, true);
          }
          stdout('R2 menu-tab ' + (found ? 'found' : 'missing') + ' hl ' + (lastSnap.highlight || '') + '\n');
          if (!found) throw new Error('AF Target Settings not found');
          for (let i = 0; i < 8; i++) {
            if ((lastSnap.highlight || '').includes('AF Target Mode Settings')) break;
            await press('menu-down-' + i, 'down', 450, false, true);
          }
          await press('menu-enter', 'ok', 450);
          const enableOrder = [['C1', 5, 5], ['C2', 1, 6], ['C3', 1, 7], ['C4', 1, 8]];
          for (const [name, downs, index] of enableOrder) {
            for (let d = 0; d < downs; d++) await press('en-' + name + '-' + d, 'down', 400, false);
            const before = (lastSnap.avail || []).slice();
            await press('en-' + name + '-ok', 'ok', 450);
            if (!((lastSnap.texts || []).join(' ')).includes('AF Target Mode Settings')) {
              await press('en-' + name + '-back', 'menu', 450, false);
            } else if ((lastSnap.avail || [])[index] === before[index]) {
              await press('en-' + name + '-right', 'right', 450);
              if (!((lastSnap.texts || []).join(' ')).includes('AF Target Mode Settings')) {
                await press('en-' + name + '-right-back', 'menu', 450, false);
              }
            }
            stdout('R2 enable ' + name + ' ' + (lastSnap.avail || []).slice(5, 9).join(',') + '\n');
          }
          const enabled = ((lastSnap.avail) || []).slice(5, 9);
          if (enabled.every((v) => v === 0)) throw new Error('custom zones stayed off');
          return true;
        }
        async function menuSave(tag) {
          const before = ctx.nvramSaves.length;
          await press(tag + '-menu', 'menu', 450, false);
          await one({ id: tag + '-seek', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 }, { shot: false });
          const keys = ['down', 'down', 'ok', 'ok', 'menu', 'down', 'ok', 'menu', 'down', 'ok', 'right', 'ok', 'menu', 'menu'];
          for (let i = 0; i < keys.length; i++) await press(tag + '-nav-' + i, keys[i], i === keys.length - 1 ? 800 : 450, false);
          await one({ id: tag + '-shot', action: 'check', idleMs: 0 });
          stdout('R2 menu-save ' + tag + ' saves ' + before + ' -> ' + ctx.nvramSaves.length + '\n');
          return ctx.nvramSaves.length > before;
        }
        function checkpoint(name) {
          const doc = fold(ctx.nvramSaves);
          const dir = join(R2, 'nvram');
          mkdirSync(dir, { recursive: true });
          const path = join(dir, name + '.json');
          writeFileSync(path, JSON.stringify(doc));
          const sha = shaDoc(doc);
          writeFileSync(join(dir, name + '.sha.txt'), sha + '\n');
          const stored = storedNow();
          writeFileSync(join(dir, name + '.record.json'), JSON.stringify({
            sha, record: stored.record, decoded: stored.decoded, dim: lastSnap && lastSnap.dim, step5871: lastSnap && lastSnap.step5871,
          }, null, 2) + '\n');
          stdout('R2 checkpoint ' + name + ' ' + sha + '\n');
          const planPath = join(dir, 'plan.json');
          const plan = existsSync(planPath) ? JSON.parse(readFileSync(planPath, 'utf8')) : {};
          plan[name] = 'work/out/r2/nvram/' + name + '.json';
          writeFileSync(planPath, JSON.stringify(plan, null, 2) + '\n');
          return { path, sha, stored };
        }
        await driveSession(ctx, spec, async (api) => {
          gate = api.gate;
          observe = api.observe;
          capture.on = true;
          for (const op of bootOps()) await one(op, { shot: op.action === 'pose' });
          extra.boot = {
            step5871: lastSnap.step5871, zoneLive: lastSnap.zoneLive, avail: lastSnap.avail,
            dim: lastSnap.dim, gui: lastSnap.gui,
          };
          stdout('R2 boot-done live ' + lastSnap.zoneLive + ' step ' + (lastSnap.step5871 || []).join(',') + '\n');
          await job.body({
            ctx, one, press, settle, last: () => lastSnap, activeZone, enableCustoms, menuSave, checkpoint,
            storedNow, cellsOf, stepMem, extra, zoneReport, outDir, capture,
          });
        }, env, deps);
      },
    });
  } catch (e) {
    failed = String(e && e.stack || e);
    stderr(failed + '\n');
  }
  let nvramError = null;
  try {
    if (result && typeof result.nvramDoc === 'function') {
      const doc = result.nvramDoc();
      if (doc) {
        writeFileSync(join(outDir, 'nvram.json'), JSON.stringify(doc));
        writeFileSync(join(outDir, 'nvram.sha.txt'), shaDoc(doc) + '\n');
      }
      writeFileSync(join(outDir, 'seed-sha.txt'), (result.seedSha256 || '') + '\n');
    }
  } catch (e) { nvramError = String(e && e.message || e); }
  writeFileSync(join(outDir, 'setters.json'), JSON.stringify(capture.rows.map(slim), null, 2) + '\n');
  if (capture.gets.length) writeFileSync(join(outDir, 'getters.json'), JSON.stringify(capture.gets.map(slim), null, 2) + '\n');
  writeFileSync(join(outDir, 'zones.json'), JSON.stringify(zoneReport, null, 2) + '\n');
  writeFileSync(join(outDir, 'extra.json'), JSON.stringify(extra, null, 2) + '\n');
  const summary = {
    id: job.id, hooks: job.hooks, ok: !!(result && result.ok) && !failed,
    failed: failed || (result && result.failed) || null,
    ms: Date.now() - t0, nvramError,
    setters: capture.rows.length, getters: capture.gets.length,
    zones: Object.keys(zoneReport),
  };
  writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
  stdout('R2 summary ' + JSON.stringify(summary) + '\n');
  return summary;
}

function brief(s) {
  if (!s) return null;
  return {
    screen: s.screen, flag: s.flag, gui: s.gui, guiName: s.guiName,
    zoneLive: s.zoneLive, zoneSave: s.zoneSave, mirrorZone: s.mirrorZone,
    kind: s.kind, pos: s.pos, cur: s.cur, mirrorPos: s.mirrorPos, mirrorKind: s.mirrorKind,
    dim: s.dim, step1de1: s.step1de1, avail: s.avail ? s.avail.slice(5, 9) : null,
    step5871: s.step5871, work1338: s.work1338, sizeWords: s.sizeWords,
    mirrorDim: s.mirrorDim,
    target: s.target, consumer: consumerOf(s.target),
    stored: s.stored ? { record: s.stored.record, decoded: s.stored.decoded } : null,
    highlight: s.highlight,
  };
}

const ZK_EXPLAIN_STOCK = 'T17 r2 stock control, built as zoneK1eSession. Candidate image, T8 overlay, help, row label, pose path, session 0x120b. afon_hooks_v14 is not installed. Direct setup writes are the zk1e boot sets only. EMULATOR-ONLY. Role: test-observation.';
const ZK_EXPLAIN_CAND = 'T17 r2 candidate. Candidate image, T8 overlay, afon_hooks_v14 unchanged, pose path, session 0x120b. Native zone selection inside the AF-ON editor. EMULATOR-ONLY. Role: behaviour.';

async function doZones(api, hooks, only = null, withAf = true) {
  const { one, press, settle, last, activeZone, enableCustoms, menuSave, checkpoint, zoneReport, capture } = api;
  await enableCustoms();
  await one({ id: 'home', action: 'home', max: 8, idleMs: 0 }, { shot: false });
  if (hooks) await one({ id: 'load', action: 'load', idleMs: 0 });
  const enabled = ((last().avail) || []).slice(5, 9);
  stdout('R2 avail-5-8 ' + enabled.join(',') + '\n');
  if (enabled.every((v) => v === 0)) {
    stdout('R2 enable-failed\n');
    return;
  }
  const seen = new Set();
  async function handle(zone, tag, withAf = true) {
    const atSelect = brief(last());
    await press(tag + '-ok', 'ok', 400);
    if (hooks) {
      await settle(tag + '-ok-settle');
      if (last().flag !== 1) await one({ id: tag + '-reenter', action: 'enter', idleMs: 0 }, { shot: false });
    }
    const moves = {};
    for (const dir of ['up', 'down', 'left', 'right']) {
      const before = brief(last());
      await press(tag + '-' + dir, dir, 400);
      moves[dir] = { before, after: brief(last()) };
    }
    const beforeConfirm = brief(last());
    await press(tag + '-confirm', 'ok', 400);
    const afterConfirm = brief(last());
    if (hooks) await settle(tag + '-exit-settle');
    const afterExit = brief(last());
    let afterS1 = null;
    let afterAfDown = null;
    let afterAfUp = null;
    let afterAfSettle = null;
    if (withAf) {
      await press(tag + '-s1', 's1', 400);
      afterS1 = brief(last());
    }
    if (hooks && withAf) {
      await one({ id: tag + '-af-down', action: 'key', key: 'afon', dir: 'down', idleMs: 80 });
      afterAfDown = brief(last());
      await one({ id: tag + '-af-up', action: 'key', key: 'afon', dir: 'up', idleMs: 400 });
      afterAfUp = brief(last());
      afterAfSettle = await settle(tag + '-af-settle');
    }
    zoneReport[zone] = {
      name: CUSTOM[zone], atSelect, moves, beforeConfirm, afterConfirm, afterExit, afterS1,
      afterAfDown, afterAfUp,
      afterAfSettle: afterAfSettle ? { target: afterAfSettle.target, consumer: consumerOf(afterAfSettle.target), step5871: afterAfSettle.step5871 } : null,
      stillSelected: beforeConfirm.zoneLive === zone && afterConfirm.zoneLive === zone,
      confirmZone: { before: beforeConfirm.zoneLive, after: afterConfirm.zoneLive, mirrorBefore: beforeConfirm.mirrorZone, mirrorAfter: afterConfirm.mirrorZone },
    };
    writeFileSync(join(api.outDir, 'zones.json'), JSON.stringify(zoneReport, null, 2) + '\n');
    stdout('R2 zone-done ' + CUSTOM[zone] + ' live ' + afterConfirm.zoneLive + ' mir ' + afterConfirm.mirrorZone + ' step ' + (atSelect.step5871 || []).join(',') + '\n');
    if (hooks) {
      await menuSave('sv-' + CUSTOM[zone]);
      zoneReport[zone].checkpoint = checkpoint(CUSTOM[zone].toLowerCase());
      await one({ id: tag + '-home', action: 'home', max: 8, idleMs: 0 }, { shot: false });
    }
  }
  for (let i = 0; i < 16 && seen.size < 4; i++) {
    if (hooks && last().flag !== 1) await one({ id: 'enter-' + i, action: 'enter', idleMs: 0 }, { shot: false });
    await press('sel-' + i + '-up', 'up', 400);
    if (i > 0) await one({ id: 'sel-' + i + '-dial', action: 'dial', idleMs: 400 });
    const zone = activeZone(last());
    stdout('R2 sweep ' + i + ' active ' + zone + '\n');
    if (!CUSTOM[zone] || seen.has(zone) || (only != null && zone !== only)) {
      await press('sel-' + i + '-skip-ok', 'ok', 400, false);
      if (hooks) await settle('sel-' + i + '-skip-settle');
      continue;
    }
    seen.add(zone);
    await handle(zone, 'c' + zone, withAf);
    if (only != null) break;
  }
  if (hooks && only == null && zoneReport[8]) await mismatch(api);
  if (!hooks) {
    const harness = capture.rows.filter((r) => r.caller === 'harness').map((r) => ({
      op: r.op, key: hex(r.key), index: r.index, value: r.value, back: hex(r.back),
    }));
    api.extra.harnessSetters = harness;
  }
}

async function mismatch(api) {
  const { one, press, settle, last, activeZone, ctx, capture, extra } = api;
  stdout('R2 mismatch-begin mir ' + last().mirrorZone + ' live ' + last().zoneLive + ' step ' + (last().step5871 || []).join(',') + '\n');
  if (last().flag !== 1) await one({ id: 'mm-enter', action: 'enter', idleMs: 0 }, { shot: false });
  let guard = 0;
  while (activeZone(last()) !== 8 && guard < 16) {
    await press('mm-up-' + guard, 'up', 400, false);
    await one({ id: 'mm-dial-' + guard, action: 'dial', idleMs: 400 });
    guard += 1;
  }
  const landed = activeZone(last());
  stdout('R2 mismatch-landed ' + landed + '\n');
  await press('mm-c3-ok', 'ok', 400);
  await settle('mm-c3-settle');
  await one({ id: 'mm-home', action: 'home', max: 6, idleMs: 0 }, { shot: false });
  guard = 0;
  while (last().zoneLive !== 6 && guard < 16) {
    await press('mm-live-up-' + guard, 'up', 400, false);
    if (last().zoneLive !== 6) await one({ id: 'mm-live-dial-' + guard, action: 'dial', idleMs: 400 });
    guard += 1;
  }
  const shooting = brief(last());
  stdout('R2 mismatch-shooting live ' + last().zoneLive + ' step ' + (last().step5871 || []).join(',') + '\n');
  await one({ id: 'mm-edit-enter', action: 'enter', idleMs: 0 });
  const entered = brief(last());
  const before = brief(last());
  capture.trial = 'c3-step-3-3';
  setKey(ctx, 0x5871, 0, 3);
  setKey(ctx, 0x5871, 1, 3);
  const afterMem = [ctx.l.sim.read(STEP_ADDR, 1)[0], ctx.l.sim.read(STEP_ADDR + 1, 1)[0]];
  capture.trial = null;
  if (last()) last().step5871 = afterMem.slice();
  stdout('R2 trial-5871 ' + (before.step5871 || []).join(',') + ' -> ' + afterMem.join(',') + ' mir ' + last().mirrorZone + '\n');
  const moves = {};
  for (const dir of ['up', 'down', 'left', 'right']) {
    const b = brief(last());
    const get0 = capture.gets.length;
    capture.logGet = true;
    await press('mm-trial-' + dir, dir, 400);
    capture.logGet = false;
    moves[dir] = {
      before: b,
      after: brief(last()),
      getters: capture.gets.slice(get0).map((r) => ({
        op: r.op, key: hex(r.key), index: r.index, ret: r.ret, back: hex(r.back), via: r.via,
      })),
    };
  }
  await press('mm-exit', 'ok', 400);
  await settle('mm-exit-settle');
  const trial = {
    label: 'trial',
    trial: 'c3-step-3-3',
    reason: 'Profile is C3 (zone 8). Shooting is C1 (zone 6). One trial write sets live 0x5871 index 0 and index 1 to 3 so the shooting step differs from the 1,1 the custom selection writes. The editor then moves the AF-ON target.',
    landedEditorZone: landed,
    shooting,
    entered,
    beforeStep: before.step5871,
    afterMem,
    moves,
    afterExit: brief(last()),
  };
  extra.mismatch = {
    landed, shootingZone: shooting.zoneLive, enteredMirror: entered.mirrorZone,
    beforeStep: before.step5871, afterMem,
    moves: Object.fromEntries(Object.entries(moves).map(([k, v]) => [k, {
      before: { pos: v.before.pos, mirrorPos: v.before.mirrorPos, work1338: v.before.work1338, step: v.before.step5871, zoneLive: v.before.zoneLive, mirrorZone: v.before.mirrorZone },
      after: { pos: v.after.pos, mirrorPos: v.after.mirrorPos, work1338: v.after.work1338, step: v.after.step5871, zoneLive: v.after.zoneLive, mirrorZone: v.after.mirrorZone },
      getterCount: v.getters.length,
    }])),
  };
  writeFileSync(join(api.outDir, 'trial-write.json'), JSON.stringify(trial, null, 2) + '\n');
  stdout('R2 mismatch-done mir ' + last().mirrorZone + ' step ' + (last().step5871 || []).join(',') + '\n');
}

async function sizeBody(api) {
  const { one, press, last, storedNow, cellsOf, extra, outDir } = api;
  const before = storedNow();
  extra.beforeRecord = before;
  extra.beforeDim = cellsOf(0x1dd1, 10);
  extra.beforeGui = last().gui;
  stdout('R2 size-before dim6-7 ' + extra.beforeDim.slice(6, 8).join(',') + ' zone ' + (before.decoded && before.decoded.zone && before.decoded.zone.landscape) + '\n');
  await press('sz-menu', 'menu', 450);
  let found = false;
  for (let i = 0; i < 40; i++) {
    if (((last().texts || []).join(' | ')).includes('AF Target Settings')) { found = true; break; }
    await press('sz-left-' + i, 'left', 450, false, true);
  }
  stdout('R2 size-tab ' + (found ? 'found' : 'missing') + ' gui ' + hex(last().gui || 0) + '\n');
  if (!found) throw new Error('AF Target Settings not found');
  for (let i = 0; i < 8; i++) {
    if ((last().highlight || '').includes('AF Target Mode Settings')) break;
    await press('sz-down-tab-' + i, 'down', 450, false, true);
  }
  await press('sz-enter', 'ok', 450);
  for (let i = 0; i < 7; i++) await press('sz-down-' + i, 'down', 400, false);
  const onRow = brief(last());
  await press('sz-right', 'right', 450);
  const afterRight = brief(last());
  stdout('R2 size-right gui ' + hex(afterRight.gui || 0) + ' ' + (afterRight.guiName || '') + ' dim ' + (afterRight.dim || []).slice(6, 8).join(',') + '\n');
  const dials = [];
  for (let i = 0; i < 6; i++) {
    await one({ id: 'sz-dial-' + i, action: 'dial', idleMs: 300 });
    const dim = cellsOf(0x1dd1, 10);
    dials.push({ i, dim67: dim.slice(6, 8), gui: last().gui });
    stdout('R2 size-dial ' + i + ' ' + dim.slice(6, 8).join(',') + '\n');
    if (dim[6] !== extra.beforeDim[6] || dim[7] !== extra.beforeDim[7]) break;
  }
  const subs = [];
  for (let i = 0; i < 4; i++) {
    await one({ id: 'sz-sub-' + i, action: 'subdial', which: 'sub', idleMs: 300 });
    const dim = cellsOf(0x1dd1, 10);
    subs.push({ i, dim67: dim.slice(6, 8), gui: last().gui });
    stdout('R2 size-sub ' + i + ' ' + dim.slice(6, 8).join(',') + '\n');
  }
  await press('sz-ok', 'ok', 500);
  const afterOk = brief(last());
  const afterDim = cellsOf(0x1dd1, 10);
  const afterRecord = storedNow();
  extra.sizeEdit = {
    onRow, afterRight, dials, subs, afterOk,
    beforeDim: extra.beforeDim,
    afterDim,
    changed: afterDim[6] !== extra.beforeDim[6] || afterDim[7] !== extra.beforeDim[7],
    guiOnRight: afterRight.gui,
    beforeRecord: { record: before.record, decoded: before.decoded },
    afterRecord: { record: afterRecord.record, decoded: afterRecord.decoded },
    recordSame: JSON.stringify(before.record) === JSON.stringify(afterRecord.record),
  };
  stdout('R2 size-after dim6-7 ' + afterDim.slice(6, 8).join(',') + ' changed ' + extra.sizeEdit.changed + ' recordSame ' + extra.sizeEdit.recordSame + '\n');
  await api.menuSave('sz-save');
  const doc = fold(api.ctx.nvramSaves);
  const dir = join(R2, 'nvram');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'c3-after-size.json'), JSON.stringify(doc));
  writeFileSync(join(dir, 'c3-after-size.sha.txt'), shaDoc(doc) + '\n');
  writeFileSync(join(dir, 'c3-after-size.record.json'), JSON.stringify(afterRecord, null, 2) + '\n');
  writeFileSync(join(outDir, 'size.json'), JSON.stringify(extra.sizeEdit, null, 2) + '\n');
  const planPath = join(dir, 'plan.json');
  const plan = existsSync(planPath) ? JSON.parse(readFileSync(planPath, 'utf8')) : {};
  plan.c3AfterSize = 'work/out/r2/nvram/c3-after-size.json';
  writeFileSync(planPath, JSON.stringify(plan, null, 2) + '\n');
}

async function reopenBody(api) {
  const { one, press, settle, last, extra } = api;
  await one({ id: 'load', action: 'load', idleMs: 0 });
  extra.loaded = brief(last());
  await press('reopen-s1', 's1', 400);
  extra.afterS1 = brief(last());
  await one({ id: 'reopen-af-down', action: 'key', key: 'afon', dir: 'down', idleMs: 80 });
  extra.afterAfDown = brief(last());
  await one({ id: 'reopen-af-up', action: 'key', key: 'afon', dir: 'up', idleMs: 400 });
  extra.afterAfUp = brief(last());
  extra.afterAfSettle = await settle('reopen-af-settle');
  stdout('R2 reopen target ' + (extra.afterAfSettle.target ? extra.afterAfSettle.target.join(',') : '-') + ' live ' + last().zoneLive + ' mir ' + last().mirrorZone + '\n');
}

try {
  if (which === 'stock') {
    const summary = await runOne({
      id: capId + '-stock',
      hooks: false,
      explain: ZK_EXPLAIN_STOCK,
      async body(api) {
        await doZones(api, false);
        const lines = [
          '# r2 stock setup writes',
          '',
          'Session construction matches `zoneK1eSession` in `plan_v15.mjs`: candidate image, T8 overlay, help, row label, hooks false. `afon_hooks_v14` is not installed.',
          'The boot operations are that session\'s prefix, through the pose and the two link sets, before `zk1e-z0`.',
          '',
          'Direct setup writes observed with caller `harness` (MDR `0xa2100007`):',
          '',
        ];
        const rows = api.capture.rows.filter((r) => r.caller === 'harness');
        if (!rows.length) lines.push('None recorded.');
        for (const r of rows) {
          const reason = r.key === 0x1db1
            ? 'zk1e bootOps pose link, same set as plan_v15 bootOps for 0x1db1 index 0.'
            : (r.key === 0x1dc1
              ? 'zk1e bootOps pose link, same set as plan_v15 bootOps for 0x1dc1 index 0.'
              : 'UNEXPECTED harness write. Not part of the zk1e boot prefix.');
          lines.push('- op `' + r.op + '` key `' + hex(r.key) + '` index ' + r.index + ' value ' + r.value + ' return `' + hex(r.back) + '`. ' + reason);
        }
        lines.push('');
        lines.push('Every later setter in this session is caller `firmware`. Native keys did the zone selection, the moves, and the confirm while the zone was still selected.');
        const text = lines.join('\n') + '\n';
        writeFileSync(join(api.outDir, 'setup-writes.md'), text);
        if (api.zoneReport[6] && api.zoneReport[7] && api.zoneReport[8] && api.zoneReport[9]) writeFileSync(join(R2, 'setup-writes.md'), text);
      },
    });
    if (!summary.ok) processFailed = summary.failed || 'stock failed';
  } else if (which === 'save') {
    const summary = await runOne({
      id: capId + '-save',
      hooks: true,
      explain: ZK_EXPLAIN_CAND,
      async body(api) {
        await doZones(api, true);
        const dir = join(R2, 'nvram');
        const plan = {
          c1: 'work/out/r2/nvram/c1.json',
          c2: 'work/out/r2/nvram/c2.json',
          c3: 'work/out/r2/nvram/c3.json',
          c4: 'work/out/r2/nvram/c4.json',
        };
        writeFileSync(join(dir, 'plan.json'), JSON.stringify(plan, null, 2) + '\n');
      },
    });
    if (!summary.ok) processFailed = summary.failed || 'save failed';
  } else if (which === 'tail') {
    const summary = await runOne({
      id: capId + '-tail',
      hooks: true,
      explain: ZK_EXPLAIN_CAND + ' C4 save, then the C3 step-mismatch trial.',
      async body(api) {
        await doZones(api, true, 9, false);
        if (!api.zoneReport[9]) throw new Error('C4 was not stored');
        await mismatch(api);
      },
    });
    if (!summary.ok) processFailed = summary.failed || 'tail failed';
  } else if (which === 'size') {
    const seedPath = resolve('work/out/r2/nvram/c3.json');
    if (!existsSync(seedPath)) throw new Error('missing c3 nvram');
    const summary = await runOne({
      id: capId + '-size',
      hooks: false,
      nvramSeed: JSON.parse(readFileSync(seedPath, 'utf8')),
      explain: ZK_EXPLAIN_STOCK + ' Seeded with the candidate C3 menu save. Native custom-size editor only.',
      async body(api) { await sizeBody(api); },
    });
    if (!summary.ok) processFailed = summary.failed || 'size failed';
  } else if (which === 'reopen') {
    const plan = JSON.parse(readFileSync(resolve('work/out/r2/nvram/plan.json'), 'utf8'));
    const jobs = [
      ['c1', 6, plan.c1],
      ['c2', 7, plan.c2],
      ['c4', 9, plan.c4],
      ['c3', 8, plan.c3AfterSize || plan.c3],
    ];
    for (const [name, zone, rel] of jobs) {
      const seedPath = resolve(rel);
      if (!existsSync(seedPath)) {
        stdout('R2 reopen-missing ' + name + '\n');
        processFailed = 'missing seed ' + name;
        continue;
      }
      const summary = await runOne({
        id: capId + '-reopen-' + name,
        hooks: true,
        nvramSeed: JSON.parse(readFileSync(seedPath, 'utf8')),
        explain: ZK_EXPLAIN_CAND + ' Later session for ' + name + ' (zone ' + zone + '). Load and one AF-ON press.',
        async body(api) {
          api.extra.zone = zone;
          api.extra.name = CUSTOM[zone];
          api.extra.seed = rel;
          await reopenBody(api);
        },
      });
      if (!summary.ok) processFailed = summary.failed || ('reopen ' + name + ' failed');
    }
  }
} catch (e) {
  processFailed = String(e && e.stack || e);
  stderr(processFailed + '\n');
}
appendFileSync(join(CMD, 'ledger.md'), '\n## ' + capId + ' ' + which + '\n\nCommand: `' + capCmd + '`.\n\nResult: ' + (processFailed ? 'failed' : 'exit 0') + '.\n');
scriptExit(processFailed ? 1 : 0);
