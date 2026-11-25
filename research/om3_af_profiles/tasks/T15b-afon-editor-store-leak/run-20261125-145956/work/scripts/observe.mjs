// Read-only observation of one persistence session. Does not change hook answers.
// Watches are log-only. Setter and getter notes run, then the hook that was about to run.
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// The harness lives under the ref junction. Node realpaths that junction, so a harness import of
// ../../ref/... resolves inside the run directory. Rewrite it back onto this workspace's ref.
const harnessReal = 'C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261125-142809/ref/';
const workspaceRef = pathToFileURL(resolve('ref')).href.replace(/\/?$/, '/');
const fromUrl = pathToFileURL(harnessReal).href;
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
      let url = null;
      try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
      if (url && url.toLowerCase().startsWith(fromUrl.toLowerCase())) return nextResolve(workspaceRef + url.slice(fromUrl.length), context);
    }
    return nextResolve(specifier, context);
  },
});

const sessionId = process.argv[2];
if (sessionId !== 'p-a-save' && sessionId !== 'p-k2-save') {
  process.stderr.write('usage: node26 work/scripts/observe.mjs p-a-save|p-k2-save\n');
  process.exit(2);
}
process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261125-142809/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;
const { PLAN } = await import(href('plan_v4.mjs'));
const { runZone } = await import(href('session_v4.mjs'));
const { driveSession, asFrame } = await import(href('real_v11.mjs'));
const { PlaySession } = await import(pathToFileURL(resolve('om-emu/emu/src/lab/play.mjs')).href);

const spec = PLAN.sessions[sessionId];
if (!spec) throw new Error('no session ' + sessionId);
const outDir = resolve('work/out/obs-' + sessionId);
mkdirSync(outDir, { recursive: true });
const hitPath = join(outDir, 'hits.jsonl');
const samplePath = join(outDir, 'samples.jsonl');
const callPath = join(outDir, 'calls.jsonl');
writeFileSync(hitPath, '');
writeFileSync(samplePath, '');
writeFileSync(callPath, '');

const MODE = 0xa031eef7;
const GEN = 0x62920704;
const POSE_INDEX = 0xa32c568c;
const ASYNC_DISASM = (0x50000000 + 0x6006f28e - 0x60021020) >>> 0;
const CELL = { 1338: 0x62953c0c, 1648: 0x629540e4 };
let asyncFires = 0;
const RANGES = [
  { id: 't15b-1338', lo: CELL[1338], hi: CELL[1338] + 4 },
  { id: 't15b-1338u', lo: CELL[1338] + 0x40000000, hi: CELL[1338] + 0x40000000 + 4 },
  { id: 't15b-1648', lo: CELL[1648], hi: CELL[1648] + 4 },
  { id: 't15b-1648u', lo: CELL[1648] + 0x40000000, hi: CELL[1648] + 0x40000000 + 4 },
  { id: 't15b-gen', lo: GEN, hi: GEN + 4 },
  { id: 't15b-genu', lo: GEN + 0x40000000, hi: GEN + 0x40000000 + 4 },
].map((r) => ({ ...r, kind: 2, stop: false }));
const SITES = new Map([
  [0x60063519, 'setter-dword-store'],
  [0x6006351b, 'setter-dword-alias'],
  [0x60063534, 'setter-half-store'],
  [0x60063536, 'setter-half-alias'],
  [0x6006354e, 'setter-byte-store'],
  [0x60063550, 'setter-byte-alias'],
  [0x6006144c, 'generation-increment'],
  [0x600634ee, 'setter-store-body'],
  [0x60063431, 'setter-entry'],
]);

let currentOp = 'before-drive';
let labRef = null;
let hitCount = 0;
let callCount = 0;
const callKept = new Map();

function u32(sim, addr) {
  const b = sim.read(addr, 4);
  return (b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24)) >>> 0;
}
function chainOf(sim) {
  const regs = sim.m.getRegs();
  const sp = regs[8] >>> 0;
  const chain = [regs[11] >>> 0];
  for (let i = 0; i < 6; i++) {
    try { chain.push(sim.u32((sp + i * 4) >>> 0) >>> 0); }
    catch (e) { chain.push(String(e && e.message || e)); break; }
  }
  return chain;
}
function recordHit(rec) {
  hitCount += 1;
  if (hitCount > 800) return;
  let mode = null;
  let chain = null;
  try {
    mode = labRef.sim.read(MODE, 1)[0];
    chain = chainOf(labRef.sim);
  } catch (e) { chain = [String(e && e.message || e)]; }
  const pc = rec.pc >>> 0;
  appendFileSync(hitPath, JSON.stringify({
    n: hitCount, op: currentOp, id: rec.id, addr: rec.addr >>> 0, size: rec.size,
    value: rec.value >>> 0, pc, site: SITES.get(pc) || null, mode, chain,
  }) + '\n');
}
function installWatches(lab) {
  labRef = lab;
  const m = lab.sim.m;
  if (m.__t15b) return;
  const orig = m.setWatchpoints.bind(m);
  m.setWatchpoints = (list, opts = {}) => {
    const rest = (list || []).filter((r) => !String(r.id || '').startsWith('t15b-'));
    const userLog = opts.onLog;
    return orig([...rest, ...RANGES], {
      onLog(rec) {
        if (String(rec.id || '').startsWith('t15b-')) recordHit(rec);
        if (userLog) userLog(rec);
      },
    });
  };
  m.__t15b = true;
  m.setWatchpoints([]);
  process.stdout.write('watches-installed\n');
}
const origCreated = PlaySession.prototype.lab_created;
PlaySession.prototype.lab_created = function (lab) {
  const out = origCreated.apply(this, arguments);
  try { installWatches(lab); } catch (e) { process.stderr.write('watch install ' + (e && e.stack || e) + '\n'); }
  return out;
};

function interestingCall(kind, key, index, value) {
  if (key === 0x8b54 && (index === 1338 || index === 1648 || index === 1646)) return true;
  if (key === 0x5962 && (index === 0 || index === 2 || index === 4)) return true;
  if (key === 0x1db1 || key === 0x1dc1) return true;
  if (kind === 'setter' && (value === 292 || value === 409)) return true;
  return false;
}
function noteCall(kind, r) {
  const key = r.d0 & 0xffff;
  const index = r.d1 & 0xffff;
  const value = kind === 'setter' ? (r.a1 >>> 0) & 0xffff : null;
  if (!interestingCall(kind, key, index, value)) return;
  const id = kind + ':' + key.toString(16) + ':' + index + ':' + (value === null ? '' : value);
  const n = (callKept.get(id) || 0) + 1;
  callKept.set(id, n);
  if (n > 12) return;
  callCount += 1;
  let mode = null;
  try { mode = labRef.sim.read(MODE, 1)[0]; } catch { mode = null; }
  appendFileSync(callPath, JSON.stringify({
    n: callCount, op: currentOp, kind, key, index, value, mode,
    mdr: r.mdr >>> 0, pc: r.pc >>> 0,
  }) + '\n');
}

function useEmu(p) {
  return import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
}
const { modelMod } = { modelMod: await useEmu('src/fw/model.mjs') };
const menuMod = await useEmu('src/lab/menu.mjs');
const display = await useEmu('src/lab/display.mjs');
const png = await useEmu('checks/lib/png.mjs');
const vscMod = await useEmu('src/dev/vsc.mjs');
const c1 = await useEmu('src/dev/vsccompose.mjs');
const c2 = await useEmu('src/dev/vsccompose2.mjs');
const board = await useEmu('src/fw/board.mjs');
const passive = { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D };

const env = {
  modelMod, menuMod, wordsToRgb: display.words_to_rgb, writePng: png.write_png, passive,
  outDir,
  refs: { idlePeriodMs: 1, boundMs: 1 },
  presence: () => ({ ok: true, problems: [] }),
};

process.stdout.write('ops ' + spec.ops.length + '\n');
const t0 = Date.now();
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
  nvramSeed: null,
  clock: spec.clock,
  saveWitness: !!spec.persist,
  async drive(ctx) {
    installWatches(ctx.l);
    const setter = ctx.native(0x60063431) >>> 0;
    const getter = ctx.native(0x60063380) >>> 0;
    const sample = (when) => {
      const sim = ctx.l.sim;
      const row = {
        op: currentOp, when, mode: sim.read(MODE, 1)[0],
        gen: u32(sim, GEN), c1338: u32(sim, CELL[1338]), c1648: u32(sim, CELL[1648]),
        pose: u32(sim, POSE_INDEX), asyncFires,
      };
      appendFileSync(samplePath, JSON.stringify(row) + '\n');
    };
    await driveSession(ctx, spec, async ({ gate, observe }) => {
      // Layer notes over the hooks driveSession already installed. The previous stub still answers.
      const note = (kind) => (prev) => (h, r) => {
        try { noteCall(kind, r); } catch { /* observation only */ }
        return prev(h, r);
      };
      if (spec.hooks) {
        ctx.l.wrap(setter, note('setter'), 't15b-setter-note');
        ctx.l.wrap(getter, note('getter'), 't15b-getter-note');
      }
      let n = 0;
      for (const op of spec.ops) {
        currentOp = op.id;
        n += 1;
        if (n === 1 || n % 15 === 0) process.stdout.write('op ' + n + ' ' + op.id + '\n');
        sample('before');
        if (op.watch) observe.armWatches(op.table.step);
        if (op.refreshBefore) observe.hooksRefresh();
        await gate.perform(op, op.value);
        if (op.refreshAfter) observe.hooksRefresh();
        if (op.linkCheck) {
          const links = [observe.readGetter(0x1db1, 0), observe.readGetter(0x1dc1, 0)];
          appendFileSync(samplePath, JSON.stringify({ op: currentOp, when: 'links', links, pose: u32(ctx.l.sim, POSE_INDEX), asyncFires }) + '\n');
        }
        if (op.shotAfter) observe.shot(op.shotAfter);
        sample('after');
      }
      currentOp = 'after-ops';
      sample('end');
    }, { ...env, outDir });
  },
});
const summary = {
  session: sessionId, ok: result.ok, failed: result.failed, ms: Date.now() - t0,
  hits: hitCount, callsKept: [...callKept.entries()],
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
process.stdout.write(JSON.stringify(summary) + '\n');
if (!result.ok) process.exitCode = 1;
