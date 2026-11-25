// Read-only observation of one plan session. Does not change hook answers.
// Watches log only. Getter and setter notes run, then the hook that was about to run.
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const RUNS = {
  v14: 'C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261125-142809/ref/',
  v15: 'C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261125-172132/ref/',
};
const HARNESS = {
  v14: resolve('ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness'),
  v15: resolve('ref/tasks/T15-afon-persistence-stage/run-20261125-172132/work/harness'),
};
const workspaceRef = pathToFileURL(resolve('ref')).href.replace(/\/?$/, '/');
const fromUrls = Object.values(RUNS).map((p) => pathToFileURL(p).href.toLowerCase());
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
      let url = null;
      try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
      if (url) {
        const lower = url.toLowerCase();
        for (let i = 0; i < fromUrls.length; i++) {
          if (lower.startsWith(fromUrls[i])) return nextResolve(workspaceRef + url.slice(fromUrls[i].length), context);
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const dry = process.argv.includes('--dry');
const version = process.argv[2];
const sessionId = process.argv[3];
const SESSIONS = ['zcand', 'candidate', 'p-a-save'];
if (!dry && (version !== 'v14' && version !== 'v15' || !SESSIONS.includes(sessionId))) {
  process.stderr.write('usage: node26 work/scripts/observe.mjs --dry\n       node26 work/scripts/observe.mjs v14|v15 zcand|candidate|p-a-save\n');
  process.exit(2);
}
if (!dry && version === 'v15' && sessionId !== 'zcand') {
  process.stderr.write('v15 is only for zcand\n');
  process.exit(2);
}

const useVersion = dry ? 'v14' : version;
const href = (ver, f) => pathToFileURL(join(HARNESS[ver], f)).href;
const planName = { v14: 'plan_v4.mjs', v15: 'plan_v5.mjs' };
const realName = { v14: 'real_v11.mjs', v15: 'real_v12.mjs' };

const { PLAN } = await import(href(useVersion, planName[useVersion]));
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
    outDir, refs: { idlePeriodMs: 1, boundMs: 1 }, presence: () => ({ ok: true, problems: [] }),
  };
}

if (dry) {
  const { PLAN: plan15 } = await import(href('v15', planName.v15));
  await import(href('v14', realName.v14));
  await import(href('v15', realName.v15));
  await import(pathToFileURL(resolve('om-emu/emu/src/lab/play.mjs')).href);
  const env = await emuEnv(resolve('work/out'));
  if (!env.modelMod.MODEL || !env.menuMod || !env.wordsToRgb || !env.writePng || !env.passive) {
    process.stderr.write('emu env incomplete\n');
    process.exit(1);
  }
  const valueFrom = JSON.parse(readFileSync(resolve('work/out/value-from.json'), 'utf8'));
  const problems = [];
  for (const [ver, plan] of [['v14', PLAN], ['v15', plan15]]) {
    for (const id of SESSIONS) {
      const spec = plan.sessions[id];
      if (!spec) problems.push(ver + ' missing ' + id);
      else {
        process.stdout.write(ver + ' ' + id + ' ops ' + spec.ops.length + ' hooks ' + spec.hooks + '\n');
        for (const op of spec.ops) {
          if (op.valueFrom && !valueFrom[op.valueFrom.op]) problems.push(ver + ' ' + op.id + ' missing ' + op.valueFrom.op);
        }
      }
    }
  }
  if (problems.length) {
    process.stderr.write(problems.join('\n') + '\n');
    process.exit(1);
  }
  process.stdout.write('dry-ok\n');
  process.exit(0);
}

process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const { runZone } = await import(href(version, 'session_v4.mjs'));
const { driveSession } = await import(href(version, realName[version]));
const { PlaySession } = await import(pathToFileURL(resolve('om-emu/emu/src/lab/play.mjs')).href);
const valueFrom = JSON.parse(readFileSync(resolve('work/out/value-from.json'), 'utf8'));
const spec = PLAN.sessions[sessionId];
if (!spec) throw new Error('no session ' + sessionId);

const outDir = resolve('work/out/obs-' + version + '-' + sessionId);
mkdirSync(outDir, { recursive: true });
const hitPath = join(outDir, 'hits.jsonl');
const callPath = join(outDir, 'calls.jsonl');
const entryPath = join(outDir, 'entries.jsonl');
const opPath = join(outDir, 'ops.jsonl');
for (const p of [hitPath, callPath, entryPath, opPath]) writeFileSync(p, '');

const MODE = 0xa031eef7;
const POSE = 0xa32c568c;
const EXT = 0xa031eeb0;
const WORK = 0x62952724;
const INDEXES = [1338, 1646, 1648, 163, 240];
const CELL = Object.fromEntries(INDEXES.map((i) => [i, (WORK + i * 4) >>> 0]));
const BANKS = [0, 2, 4];
const POSE_NAME = { 1: 'landscape', 2: 'exif6', 4: 'exif8' };
const HLE_SENTINEL = 0xa2100007;

const RANGES = [];
for (const i of INDEXES) {
  const lo = CELL[i];
  RANGES.push({ id: 't15c-' + i, lo, hi: lo + 4, kind: 3, stop: false });
  RANGES.push({ id: 't15c-' + i + 'u', lo: (lo + 0x40000000) >>> 0, hi: (lo + 0x40000000 + 4) >>> 0, kind: 3, stop: false });
}

let currentOp = 'before-drive';
let labRef = null;
let hitLines = 0;
let callLines = 0;
let entryCount = 0;
const callKept = new Map();
const hitAgg = new Map();
const seenPc = new Set();
let readBudget = 0;
let lastWatchMode = -1;
const HIT_CAP = 2500;
const CALL_CAP = 4000;

function u32(sim, addr) {
  const b = sim.read(addr, 4);
  return (b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24)) >>> 0;
}
function u16at(sim, addr) {
  const b = sim.read(addr, 2);
  return b[0] | (b[1] << 8);
}
function readMode() {
  try { return labRef.sim.read(MODE, 1)[0]; } catch { return null; }
}
function recordHit(rec) {
  const pc = rec.pc >>> 0;
  const mode = readMode();
  if (lastWatchMode !== 1 && mode === 1) readBudget = 40;
  lastWatchMode = mode;
  const aggKey = rec.dir + ':' + rec.id + ':' + pc.toString(16);
  hitAgg.set(aggKey, (hitAgg.get(aggKey) || 0) + 1);
  const interesting = rec.dir === 'w' || (rec.dir === 'r' && mode === 1 && (readBudget > 0 || !seenPc.has(aggKey)));
  if (!interesting) return;
  if (rec.dir === 'r' && mode === 1 && readBudget > 0) readBudget -= 1;
  seenPc.add(aggKey);
  if (hitLines >= HIT_CAP) return;
  hitLines += 1;
  let mdr = null;
  try { mdr = labRef.sim.m.getRegs()[11] >>> 0; } catch { mdr = null; }
  appendFileSync(hitPath, JSON.stringify({
    n: hitLines, op: currentOp, id: rec.id, dir: rec.dir, addr: rec.addr >>> 0,
    value: rec.value >>> 0, pc, mdr, mode,
  }) + '\n');
}
function installWatches(lab) {
  labRef = lab;
  const m = lab.sim.m;
  if (m.__t15c) return;
  const orig = m.setWatchpoints.bind(m);
  m.setWatchpoints = (list, opts = {}) => {
    const rest = (list || []).filter((r) => !String(r.id || '').startsWith('t15c-'));
    const userLog = opts.onLog;
    return orig([...rest, ...RANGES], {
      onLog(rec) {
        if (String(rec.id || '').startsWith('t15c-')) {
          try { recordHit(rec); } catch { /* observation only */ }
        }
        if (userLog) userLog(rec);
      },
    });
  };
  m.__t15c = true;
  m.setWatchpoints([]);
  process.stdout.write('watches-installed\n');
}
const origCreated = PlaySession.prototype.lab_created;
PlaySession.prototype.lab_created = function (lab) {
  const out = origCreated.apply(this, arguments);
  try { installWatches(lab); } catch (e) { process.stderr.write('watch install ' + (e && e.stack || e) + '\n'); }
  return out;
};

function noteCall(kind, r) {
  const key = r.d0 & 0xffff;
  const index = r.d1 & 0xffff;
  if (key !== 0x8b54 || !INDEXES.includes(index)) return;
  if ((r.mdr >>> 0) === HLE_SENTINEL) return;
  const mode = readMode();
  const id = kind + ':' + index + ':' + (r.mdr >>> 0).toString(16) + ':' + currentOp + ':' + mode;
  const n = (callKept.get(id) || 0) + 1;
  callKept.set(id, n);
  if (n > 4) return;
  if (callLines >= CALL_CAP) return;
  callLines += 1;
  let cell = null;
  try { cell = u32(labRef.sim, CELL[index]); } catch { cell = null; }
  appendFileSync(callPath, JSON.stringify({
    n: callLines, op: currentOp, kind, key, index,
    value: kind === 'setter' ? (r.a1 >>> 0) : cell,
    cell, mode, mdr: r.mdr >>> 0, pc: r.pc >>> 0,
  }) + '\n');
}

function snapshot(sim, when) {
  const mode = sim.read(MODE, 1)[0];
  const pose = u32(sim, POSE);
  const cells = {};
  for (const i of INDEXES) cells[i] = u32(sim, CELL[i]);
  const mirror = { zone: {}, position: {} };
  for (const b of BANKS) {
    mirror.zone[b] = sim.read((EXT + b) >>> 0, 1)[0];
    mirror.position[b] = u16at(sim, (EXT + 0x0a + b * 2) >>> 0);
  }
  return { op: currentOp, when, mode, pose, poseName: POSE_NAME[pose] || null, cells, mirror };
}

process.stdout.write('session ' + version + ' ' + sessionId + ' ops ' + spec.ops.length + '\n');
const t0 = Date.now();
let result;
try {
  result = await runZone({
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
    nvramSeed: null,
    clock: spec.clock,
    saveWitness: !!spec.persist,
    async drive(ctx) {
      installWatches(ctx.l);
      const setter = ctx.native(0x60063431) >>> 0;
      const getter = ctx.native(0x60063380) >>> 0;
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate, observe }) => {
        const note = (kind) => (prev) => (h, r) => {
          try { noteCall(kind, r); } catch { /* observation only */ }
          return prev(h, r);
        };
        if (spec.hooks) {
          ctx.l.wrap(setter, note('setter'), 't15c-setter-note');
          ctx.l.wrap(getter, note('getter'), 't15c-getter-note');
        }
        let prevMode = null;
        let n = 0;
        for (const op of spec.ops) {
          currentOp = op.id;
          n += 1;
          if (n === 1 || n % 10 === 0) process.stdout.write('op ' + n + ' ' + op.id + '\n');
          const beforeSnap = snapshot(ctx.l.sim, 'before');
          let value = op.value;
          if (op.valueFrom) {
            const half = valueFrom[op.valueFrom.op];
            if (!half) throw new Error(op.id + ' value source ' + op.valueFrom.op + ' not loaded');
            const row = half[op.valueFrom.cell];
            value = row && row[op.valueFrom.index];
            if (typeof value !== 'number') throw new Error(op.id + ' value source cell ' + op.valueFrom.cell + '[' + op.valueFrom.index + ']');
          }
          if (op.watch) observe.armWatches(op.table.step);
          if (op.refreshBefore) observe.hooksRefresh();
          const performed = await gate.perform(op, value);
          if (op.refreshAfter) observe.hooksRefresh();
          if (op.linkCheck) {
            const links = [observe.readGetter(0x1db1, 0), observe.readGetter(0x1dc1, 0)];
            appendFileSync(opPath, JSON.stringify({ op: currentOp, when: 'links', links }) + '\n');
          }
          if (op.shotAfter) observe.shot(op.shotAfter);
          const afterSnap = snapshot(ctx.l.sim, 'after');
          let links = null;
          try { links = [observe.readGetter(0x1db1, 0), observe.readGetter(0x1dc1, 0)]; } catch { links = null; }
          let bank = 0;
          if (links && links[0] === 1 && links[1] === 1) {
            if (afterSnap.pose === 2) bank = 4;
            else if (afterSnap.pose === 4) bank = 2;
          }
          const entry = prevMode !== 1 && afterSnap.mode === 1;
          if (entry) {
            entryCount += 1;
            const cells = afterSnap.cells;
            const mirror = afterSnap.mirror;
            appendFileSync(entryPath, JSON.stringify({
              n: entryCount, op: currentOp, first: entryCount === 1,
              pose: afterSnap.pose, poseName: afterSnap.poseName, bank, links,
              cells, mirror,
              equalPos: { 1338: cells[1338] === mirror.position[0], 1646: cells[1646] === mirror.position[2], 1648: cells[1648] === mirror.position[4] },
              equalZone: { 163: cells[163] === mirror.zone[bank], 240: cells[240] === mirror.zone[bank] },
              beforeCells: beforeSnap.cells,
            }) + '\n');
          }
          prevMode = afterSnap.mode;
          appendFileSync(opPath, JSON.stringify({
            op: currentOp, action: op.action, entry,
            beforeFlag: performed.before && performed.before.flag,
            afterFlag: performed.after && performed.after.flag,
            beforeTarget: performed.before && performed.before.target,
            afterTarget: performed.after && performed.after.target,
            beforePose: performed.before && performed.before.poseWord,
            afterPose: performed.after && performed.after.poseWord,
            bank, links, cells: afterSnap.cells, mirror: afterSnap.mirror,
          }) + '\n');
        }
        currentOp = 'after-ops';
      }, env);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  process.stderr.write(result.failed + '\n');
}
const agg = [...hitAgg.entries()].map(([k, n]) => ({ k, n })).sort((a, b) => b.n - a.n).slice(0, 80);
const summary = {
  version, session: sessionId, ok: !!(result && result.ok), failed: result && result.failed, ms: Date.now() - t0,
  entries: entryCount, hits: hitLines, calls: callLines, agg,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
process.stdout.write(JSON.stringify({ version, session: sessionId, ok: summary.ok, ms: summary.ms, entries: entryCount, hits: hitLines, calls: callLines }) + '\n');
if (!summary.ok) process.exitCode = 1;
