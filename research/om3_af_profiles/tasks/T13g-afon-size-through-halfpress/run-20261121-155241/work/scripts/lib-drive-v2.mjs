// Shared disp-seed-a driver for the T13g correction round.
// Imports the accepted harness read-only. Does not modify it.
// Value passing matches exec_v3.mjs: gate.perform(op, value) with value = op.value
// when the operation has no valueFrom. disp-seed-a has no valueFrom.
import { registerHooks } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const WS = path.resolve('C:/Dev/OM3-tasks/T13g-afon-size-through-halfpress/ws');
export const HARNESS = path.join(WS, 'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness');
const REAL_REF = path.join(WS, 'ref');

export const LIVE_1DD1 = 0x62920982;
export const LIVE_84D1 = 0x62920fa5;
export const LIVE_99A1 = 0x6295946c;
export const HALF = 0xa33f2ce0;
export const CONSUMER = 0xa33ca384;
export const OWNER = 0xa031ed04;
export const MIRROR = 0xa031eeb0;
export const MIRROR_SIZE = MIRROR + 0x16;
export const PROFILE_F0 = 0xa031edf0;
export const STAGING = 0xa031ee80;
export const SEL_PTR = 0xa031ed08;
export const GETTER = 0x60063380;
export const HLE_SENTINEL = 0xa2100007;
export const WANT_LIVE = [1, 1];
export const WANT_HALF = [14, 2, 2, 0, 1, 0, 1, 0, 0, 0];

export function rewriteHarnessRef() {
  const harnessReal = fs.realpathSync.native(HARNESS);
  const missing = path.resolve(harnessReal, '../../ref');
  const realRef = fs.realpathSync.native(REAL_REF);
  const fromUrl = pathToFileURL(missing).href.replace(/\/?$/, '/').toLowerCase();
  const toUrl = pathToFileURL(realRef).href.replace(/\/?$/, '/');
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
        let url = null;
        try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
        if (url && url.toLowerCase().startsWith(fromUrl)) return nextResolve(toUrl + url.slice(fromUrl.length), context);
      }
      return nextResolve(specifier, context);
    },
  });
}

export function hex(v) {
  if (v === null || v === undefined || Number.isNaN(v)) return null;
  return '0x' + (Number(v) >>> 0).toString(16);
}

export function bytesAt(sim, addr, n) {
  return Array.from(sim.read(addr >>> 0, n));
}

export function sameBytes(a, b) {
  return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]);
}

// exec_v3.mjs lines 104-113. disp-seed-a operations carry value on the operation
// and never use valueFrom. Passing that value is the accepted convention.
export function acceptedValue(op) {
  if (op.valueFrom) throw new Error(op.id + ' has valueFrom; this driver only runs disp-seed-a');
  return op.value;
}

export function namedReads(sim) {
  const specs = [
    ['consumer', CONSUMER, 10],
    ['half', HALF, 10],
    ['live1dd1', LIVE_1DD1, 2],
    ['live84d1', LIVE_84D1, 1],
    ['live99a1', LIVE_99A1, 1],
    ['mirror1dd1', MIRROR_SIZE, 2],
    ['profile-f0', PROFILE_F0, 16],
    ['staging', STAGING, 16],
    ['owner', OWNER, 1],
    ['selector', SEL_PTR, 4],
  ];
  const out = {};
  for (const [name, addr, n] of specs) out[name] = { name, addr: hex(addr), bytes: bytesAt(sim, addr, n) };
  return out;
}

export async function runDispSeedA({ outDir, sessionFile, tag, drive }) {
  process.chdir(WS);
  if (!process.env.OM_EMU_MODEL) process.env.OM_EMU_MODEL = 'E147';
  if (!process.env.OM_EMU_NVRAM) process.env.OM_EMU_NVRAM = 'off';
  fs.mkdirSync(outDir, { recursive: true });
  const harnessUrl = (f) => pathToFileURL(path.join(HARNESS, f)).href;
  const { driveSession } = await import(harnessUrl('real_v7.mjs'));
  const { runZone } = await import(harnessUrl('session_v2.mjs'));
  const { sessionsOf } = await import(harnessUrl('plan_v2.mjs'));
  const spec = sessionsOf('display-a')[0];
  if (!spec || spec.id !== 'disp-seed-a') throw new Error('plan session ' + (spec && spec.id));
  const k1eA = JSON.parse(fs.readFileSync(path.join(REAL_REF, 'tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/ref-k1e-a.json'), 'utf8'));
  const use = (p) => import(pathToFileURL(path.resolve(WS, 'om-emu', 'emu', p)).href);
  const cpuMod = await use('src/core/cpu.mjs');
  const result = await runZone({
    checkout: path.join(WS, 'om-emu'),
    outDir,
    outPath: sessionFile,
    tag,
    candidate: spec.image === 'candidate',
    help: spec.help,
    rowLabel: spec.rowLabel,
    fatalShots: true,
    overlayCsv: spec.overlay,
    explanation: spec.explanation,
    change: spec.change,
    drive: (ctx) => drive(ctx, { spec, use, k1eA, cpu: cpuMod, driveSession, harnessUrl }),
  });
  return { result, spec };
}
