// T13g observation 2. Passthrough only. Watches writes of the profile records
// the patched accessor returns (0xa031edc0..0xa031ee1f) and the selector
// word at 0xa031ed08, and logs 0x1dd1 getter answers without changing them.
import { registerHooks } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const WS = path.resolve('C:/Dev/OM3-tasks/T13g-afon-size-through-halfpress/ws');
const HARNESS = path.join(WS, 'ref/tasks/T13d-display-proof/run-20261121-104914/work/harness');
const REAL_REF = path.join(WS, 'ref');
const OUT = path.join(WS, 'work/out/obs');
const SESSION = path.join(WS, 'work/out/session-src');
const CMD = path.join(WS, 'work/out/cmd');

const CONSUMER = 0xa33ca384;
const HALF = 0xa33f2ce0;
const OWNER = 0xa031ed04;
const MODE = 0xa031eef7;
const SEL = 0xa031ed00;
const RECORDS = 0xa031edc0;
const MIRROR = 0xa031eeb0;
const LIVE_1DD1 = 0x62920982;
const GETTER = 0x60063380;
const STOP = 'seed-a-e9';

function rewriteHarnessRef() {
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

function hex(v) {
  if (v === null || v === undefined) return null;
  return '0x' + (v >>> 0).toString(16);
}

function bytesAt(sim, addr, n) {
  return Array.from(sim.read(addr >>> 0, n));
}

function progress(line) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.appendFileSync(path.join(OUT, 'progress-src.txt'), line + '\n');
}

const bag = {
  phase: 'boot',
  writes: [],
  writeDropped: 0,
  getters: [],
  getterDropped: 0,
  lastGetter: null,
  edges: [],
  errors: [],
  armed: false,
};

function installGetterLog(ctx) {
  const site = ctx.native(GETTER) >>> 0;
  const origHook = ctx.l.hook.bind(ctx.l);
  ctx.l.hook = (addr, fn, label, ...rest) => {
    if ((addr >>> 0) !== site) return origHook(addr, fn, label, ...rest);
    return origHook(addr, (h, r) => {
      const key = r.d0 & 0xffff;
      const index = r.d1 & 0xffff;
      const result = fn(h, r);
      if (key !== 0x1dd1) return result;
      let t = null;
      let insns = null;
      let d0 = null;
      try { t = ctx.l.lab_time(); } catch { t = null; }
      try {
        const regs = ctx.l.sim.m.getRegs();
        d0 = regs[0] & 0xffff;
        insns = regs[15];
      } catch { /* the hook answer is still in d0 below */ }
      const row = {
        phase: bag.phase, t, insns, key, index, back: hex(r.mdr),
        d0After: d0, retJs: typeof result === 'number' ? result : null,
      };
      try {
        row.owner = ctx.l.sim.read(OWNER, 1)[0];
        if (index < 10) {
          row.mirror = ctx.l.sim.read(MIRROR + 0x16 + index, 1)[0];
          row.live = ctx.l.sim.read(LIVE_1DD1 + index, 1)[0];
        }
      } catch (e) { row.readError = String(e && e.message || e); }
      bag.lastGetter = row;
      if (bag.getters.length < 8000) bag.getters.push(row);
      else bag.getterDropped += 1;
      return result;
    }, label, ...rest);
  };
}

function arm(ctx) {
  const onLog = (rec) => {
    try {
      if (rec.dir !== 'w') return;
      const addr = rec.addr >>> 0;
      const off = addr - RECORDS;
      const inRec = off >= 0 && off < 0x60;
      const inSel = addr >= SEL && addr < SEL + 0x20;
      if (!inRec && !inSel) return;
      if (bag.writes.length >= 4000) { bag.writeDropped += 1; return; }
      let t = null;
      try { t = ctx.l.lab_time(); } catch { t = null; }
      const hit = {
        addr: hex(addr), pc: hex(rec.pc), value: hex(rec.value), size: rec.size | 0,
        insns: rec.insns, t, phase: bag.phase,
        slot: inRec ? ['c0', 'd0', 'e0', 'f0'][(off / 16) | 0] + '+' + (off & 15) : 'sel+' + (addr - SEL),
      };
      const g = bag.lastGetter;
      if (g) hit.prev1dd1 = { phase: g.phase, insns: g.insns, index: g.index, back: g.back, d0After: g.d0After, retJs: g.retJs };
      try {
        const regs = ctx.l.sim.m.getRegs();
        const names = ['d0', 'd1', 'd2', 'd3', 'a0', 'a1', 'a2', 'a3', 'sp', 'pc', 'psw', 'mdr'];
        hit.regs = {};
        for (let i = 0; i < names.length; i++) hit.regs[names[i]] = hex(regs[i]);
        const sp = regs[8] >>> 0;
        hit.stack = [];
        for (let i = 0; i < 10; i++) hit.stack.push(hex(ctx.l.sim.u32((sp + i * 4) >>> 0)));
      } catch (e) { hit.capError = String(e && e.message || e); }
      bag.writes.push(hit);
    } catch (e) {
      if (bag.errors.length < 20) bag.errors.push('watch ' + String(e && e.message || e));
    }
  };
  ctx.l.sim.m.setWatchpoints([
    { id: 'r', lo: RECORDS, hi: RECORDS + 0x60, kind: 2, stop: false },
    { id: 's', lo: SEL, hi: SEL + 0x20, kind: 2, stop: false },
  ], { onLog });
  bag.armed = true;
}

function snap(ctx, op) {
  const sim = ctx.l.sim;
  let t = null;
  try { t = ctx.l.lab_time(); } catch { t = null; }
  const recs = {};
  for (const name of ['c0', 'd0', 'e0', 'f0']) {
    recs[name] = bytesAt(sim, RECORDS + parseInt(name, 16), 16);
  }
  return {
    id: op.id, t, owner: sim.read(OWNER, 1)[0], mode: sim.read(MODE, 1)[0],
    sel: bytesAt(sim, SEL, 16),
    consumer: bytesAt(sim, CONSUMER, 10),
    half: bytesAt(sim, HALF, 10),
    live: bytesAt(sim, LIVE_1DD1, 2),
    mirror: bytesAt(sim, MIRROR + 0x16, 2),
    recs,
  };
}

function dump() {
  fs.mkdirSync(OUT, { recursive: true });
  const body = {
    edges: bag.edges,
    writes: bag.writes,
    writeDropped: bag.writeDropped,
    getters: bag.getters,
    getterDropped: bag.getterDropped,
    errors: bag.errors,
  };
  fs.writeFileSync(path.join(OUT, 'source.json'), JSON.stringify(body));
  progress('dump writes=' + bag.writes.length + ' dropped=' + bag.writeDropped + ' getters=' + bag.getters.length);
}

function openLogs() {
  fs.mkdirSync(CMD, { recursive: true });
  fs.writeFileSync(path.join(CMD, '03.cmd.txt'), 'node26 work/scripts/obs-source.mjs\n');
  const outStream = fs.createWriteStream(path.join(CMD, '03.out'));
  const errStream = fs.createWriteStream(path.join(CMD, '03.err'));
  process.stdout.write = (chunk, enc, cb) => outStream.write(chunk, enc, cb);
  process.stderr.write = (chunk, enc, cb) => errStream.write(chunk, enc, cb);
  process.on('exit', (code) => {
    try { fs.writeFileSync(path.join(CMD, '03.exit'), String(code ?? 0) + '\n'); } catch { /* shell records the code */ }
    try { outStream.end(); errStream.end(); } catch { /* closed with the process */ }
  });
}

async function main() {
  process.chdir(WS);
  if (!process.env.OM_EMU_MODEL) process.env.OM_EMU_MODEL = 'E147';
  if (!process.env.OM_EMU_NVRAM) process.env.OM_EMU_NVRAM = 'off';
  openLogs();
  rewriteHarnessRef();
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(SESSION, { recursive: true });
  progress('start ' + new Date().toISOString());
  const harnessUrl = (f) => pathToFileURL(path.join(HARNESS, f)).href;
  const { driveSession } = await import(harnessUrl('real_v7.mjs'));
  const { runZone } = await import(harnessUrl('session_v2.mjs'));
  const { sessionsOf } = await import(harnessUrl('plan_v2.mjs'));
  const spec = sessionsOf('display-a')[0];
  if (!spec || spec.id !== 'disp-seed-a') throw new Error('plan session ' + (spec && spec.id));
  const k1eA = JSON.parse(fs.readFileSync(path.join(REAL_REF, 'tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/ref-k1e-a.json'), 'utf8'));
  const use = (p) => import(pathToFileURL(path.resolve(WS, 'om-emu', 'emu', p)).href);
  const result = await runZone({
    checkout: path.join(WS, 'om-emu'),
    outDir: SESSION,
    outPath: path.join(SESSION, 'session-disp-seed-a.jsonl'),
    tag: 'disp-seed-a',
    candidate: spec.image === 'candidate',
    help: spec.help,
    rowLabel: spec.rowLabel,
    fatalShots: true,
    overlayCsv: spec.overlay,
    explanation: spec.explanation,
    change: spec.change,
    async drive(ctx) {
      installGetterLog(ctx);
      const modelMod = await use('src/fw/model.mjs');
      const menuMod = await use('src/lab/menu.mjs');
      const display = await use('src/lab/display.mjs');
      const png = await use('checks/lib/png.mjs');
      const vscMod = await use('src/dev/vsc.mjs');
      const c1 = await use('src/dev/vsccompose.mjs');
      const c2 = await use('src/dev/vsccompose2.mjs');
      const board = await use('src/fw/board.mjs');
      const env = {
        modelMod, menuMod,
        wordsToRgb: display.words_to_rgb,
        writePng: png.write_png,
        refs: { idlePeriodMs: k1eA.idlePeriodMs, boundMs: k1eA.boundMs },
        outDir: SESSION,
        passive: { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D },
        presence: () => ({ ok: true, problems: [] }),
      };
      if (modelMod.MODEL !== 'E147') throw new Error('model ' + modelMod.MODEL);
      try {
        await driveSession(ctx, spec, async ({ gate }) => {
          arm(ctx);
          progress('armed');
          for (const op of spec.ops) {
            bag.phase = op.id;
            progress('op ' + op.id);
            const before = snap(ctx, op);
            before.when = 'before';
            bag.edges.push(before);
            await gate.perform(op);
            const after = snap(ctx, op);
            after.when = 'after';
            bag.edges.push(after);
            progress('done ' + op.id + ' f0=' + after.recs.f0.slice(0, 10).join(',') + ' e0=' + after.recs.e0.slice(0, 10).join(',') + ' sel=' + after.sel.slice(8, 12).join(','));
            if (op.id === STOP) break;
          }
        }, env);
      } finally {
        try { ctx.l.sim.m.setWatchpoints([]); } catch { /* disarm */ }
        dump();
      }
    },
  });
  progress('runZone ok=' + (result && result.ok));
  const reached = bag.edges.some((e) => e.id === STOP && e.when === 'after');
  if (!reached) process.exitCode = 1;
}

main().catch((e) => {
  bag.errors.push(String(e && e.stack || e));
  try { dump(); } catch { /* progress keeps the last op */ }
  progress('FATAL ' + String(e && e.stack || e));
  process.exitCode = 1;
});
