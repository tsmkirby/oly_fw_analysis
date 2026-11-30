// Model before any OM-Emu import. model.mjs reads OM_EMU_MODEL once, at import.
process.env.OM_EMU_MODEL = 'E147';
if (!process.env.OM_EMU_NVRAM) process.env.OM_EMU_NVRAM = 'off';

// Shared harness host for T21. Does not modify OM-Emu, the harness, or ref.
// The import hook is the one T18 used: harness files import ../../ref/... from a path that
// only resolves when that prefix is rewritten onto this workspace's ref\.
import { copyFileSync, existsSync, mkdirSync, writeSync } from 'node:fs';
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

export function stdout(s) { writeSync(1, s.endsWith('\n') ? s : s + '\n'); }
export function stderr(s) { writeSync(2, s.endsWith('\n') ? s : s + '\n'); }

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;

export const CONSUMER = 0xa33ca384;
export const AVAIL7 = 0x62920c1f;
export const TAIL = 0x62959b65;
export const HEADER = 0x62920700;
export const MIRROR = 0xa37366e5;
export const HLE = 0xa2100007;
export const SETTER = 0x60063431;

export async function loadHarness() {
  const plan = await import(href('plan_v15.mjs'));
  const session = await import(href('session_v5.mjs'));
  const real = await import(href('real_v24.mjs'));
  const hooks = await import(href('afon_hooks_v14.mjs'));
  const codec = await import(href('codec_v3.mjs'));
  return {
    PLAN: plan.PLAN,
    T15_CLOCK: plan.T15_CLOCK,
    T8_OVERLAY: plan.T8_OVERLAY,
    runZone: session.runZone,
    driveSession: real.driveSession,
    readGetterWord: real.readGetterWord,
    readGetter: hooks.readGetter,
    recordOfCells: hooks.recordOfCells,
    profileOf: hooks.profileOf,
    decode: codec.decode,
  };
}

export function bootPrefix(PLAN, includeLinks) {
  const ops = [];
  for (const op of PLAN.sessions.zk1e.ops) {
    if (op.id.startsWith('zk1e-z0')) break;
    if (!includeLinks && String(op.id).includes('link-')) continue;
    ops.push(op);
  }
  return ops;
}

export async function runCaptured({ harness, spec, outDir, tag, nvramSeed, body, onSetter }) {
  const { runZone, driveSession, T15_CLOCK } = harness;
  mkdirSync(outDir, { recursive: true });
  const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
  const env = { presence: () => ({ ok: true, problems: [] }), outDir, refs: { idlePeriodMs: 1, boundMs: 1 } };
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
  const setters = [];
  let currentOp = 'boot';
  const result = await runZone({
    checkout: 'om-emu',
    outDir,
    outPath: join(outDir, 'session.jsonl'),
    tag,
    candidate: spec.image === 'candidate',
    help: !!spec.help,
    rowLabel: !!spec.rowLabel,
    fatalShots: false,
    overlayCsv: spec.overlay || undefined,
    explanation: spec.explanation,
    change: spec.change,
    clock: T15_CLOCK,
    saveWitness: false,
    nvramSeed: nvramSeed || null,
    async drive(ctx) {
      ctx.l.observe(ctx.native(SETTER), (_lab, r) => {
        if ((r.mdr >>> 0) !== HLE) return;
        const row = { op: currentOp, key: r.d0 & 0xffff, index: r.d1 & 0xffff, value: r.a1 & 0xffff, back: r.mdr >>> 0 };
        setters.push(row);
        if (onSetter) onSetter(row);
      }, 'obs-t21-setter');
      await driveSession(ctx, spec, async ({ gate, observe }) => {
        await body({
          ctx, gate, observe, outDir, setters,
          setOp: (id) => { currentOp = id; },
        });
      }, env);
    },
  });
  return { result, setters };
}

export function copyShot(file, destDir, name) {
  if (!file || !existsSync(file)) return null;
  mkdirSync(destDir, { recursive: true });
  const dest = join(destDir, name);
  copyFileSync(file, dest);
  return dest;
}

export function hexBytes(bytes) {
  if (!bytes || bytes.error || !Array.isArray(bytes) && !Buffer.isBuffer(bytes)) return null;
  return Buffer.from(bytes).toString('hex');
}

export function readBytes(ctx, addr, n) {
  try { return Array.from(ctx.l.sim.read(addr >>> 0, n)); } catch (e) { return { error: String(e && e.message || e) }; }
}
