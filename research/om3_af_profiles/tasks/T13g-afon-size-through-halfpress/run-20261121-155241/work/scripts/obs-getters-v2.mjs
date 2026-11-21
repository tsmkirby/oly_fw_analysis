// T13g correction, observation process 06.
// Faithful disp-seed-a through e10. Records getter entry and return for the
// size, zone, kind and builder keys, with the live CPU instruction count
// from getRegs()[15] (the same counter the watch records use).
import fs from 'node:fs';
import path from 'node:path';
import {
  WS, rewriteHarnessRef, acceptedValue, namedReads, runDispSeedA, hex,
  GETTER, HLE_SENTINEL, WANT_LIVE, WANT_HALF, sameBytes,
} from './lib-drive-v2.mjs';

const OUT = path.join(WS, 'work/out/v2');
const CMD = path.join(OUT, 'cmd');
const SESSION = path.join(OUT, 'session-get');
const EDGE = new Set(['seed-a-e8', 'seed-a-e9', 'seed-a-e10']);
const KEYS = new Set([0x1dd1, 0x99a1, 0x84d1, 0x1e01, 0x1db1, 0x1dc1, 0x88b2]);

const bag = { phase: { op: 'boot', when: 'boot' }, rows: [], plants: [], edges: [], errors: [] };
let pending = [];
let seq = 0;
let ctxRef = null;

function log(line) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.appendFileSync(path.join(OUT, 'progress-get.txt'), line + '\n');
  process.stdout.write(line + '\n');
}
function phaseCopy() { return { op: bag.phase.op, when: bag.phase.when }; }
function liveInsns() {
  try { return ctxRef.l.sim.m.getRegs()[15] >>> 0; } catch { return null; }
}
function labT() {
  try { return ctxRef.l.lab_time(); } catch { return null; }
}
function keep(row) {
  const on = (row.phase && EDGE.has(row.phase.op)) || (row.entryPhase && EDGE.has(row.entryPhase.op));
  if (!on || row.harness) return;
  if (!KEYS.has(row.key)) return;
  bag.rows.push(row);
}

function install(ctx, getterAddr) {
  const origHook = ctx.l.hook.bind(ctx.l);
  ctx.l.hook = (addr, fn, label, ...rest) => origHook(addr, (h, r) => {
    if ((addr >>> 0) === getterAddr) {
      if (!h._v2g) {
        const origFinish = h.finish.bind(h);
        h.finish = (rr, val) => {
          const ret = val && val.d0 != null ? (val.d0 & 0xffff) : null;
          closeFinish(rr, ret);
          return origFinish(rr, val);
        };
        h._v2g = true;
      }
      const back = r.mdr >>> 0;
      const row = {
        id: ++seq, ev: 'entry', phase: phaseCopy(), insns: liveInsns(), t: labT(),
        key: r.d0 & 0xffff, index: r.d1 & 0xffff, back, harness: back === HLE_SENTINEL,
      };
      pending.push(row);
      if (pending.length > 80) pending.shift();
      keep(row);
    }
    return fn(h, r);
  }, label, ...rest);
  const origRt = ctx.l.hook_rt.bind(ctx.l);
  ctx.l.hook_rt = (addr, fn, label, ...rest) => origRt(addr, (h, r) => {
    const site = addr >>> 0;
    let entry = null;
    for (let i = pending.length - 1; i >= 0; i--) {
      if ((pending[i].back >>> 0) === site && pending[i].ret === undefined) {
        entry = pending[i];
        pending.splice(i, 1);
        break;
      }
    }
    if (entry || label === 'obs-get-ret') {
      const ret = r.d0 & 0xffff;
      if (entry) entry.ret = ret;
      keep({
        id: entry ? entry.id : null, ev: 'return', via: 'hook_rt', phase: phaseCopy(),
        insns: liveInsns(), t: labT(), key: entry ? entry.key : null,
        index: entry ? entry.index : null, back: site, ret, harness: false,
        entryPhase: entry ? entry.phase : null, entryInsns: entry ? entry.insns : null,
      });
    }
    return fn(h, r);
  }, label, ...rest);
}

function closeFinish(rr, ret) {
  const back = rr.mdr >>> 0;
  const key = rr.d0 & 0xffff;
  const index = rr.d1 & 0xffff;
  let entry = null;
  for (let i = pending.length - 1; i >= 0; i--) {
    if ((pending[i].back >>> 0) === back && pending[i].key === key && pending[i].index === index && pending[i].ret === undefined) {
      entry = pending[i];
      pending.splice(i, 1);
      break;
    }
  }
  if (entry) entry.ret = ret;
  keep({
    id: entry ? entry.id : null, ev: 'return', via: 'finish', phase: phaseCopy(),
    insns: liveInsns(), t: labT(), key, index, back, ret, harness: back === HLE_SENTINEL,
    entryPhase: entry ? entry.phase : null, entryInsns: entry ? entry.insns : null,
  });
}

function openCmd() {
  fs.mkdirSync(CMD, { recursive: true });
  fs.writeFileSync(path.join(CMD, '06.cmd.txt'), 'node26 work/scripts/obs-getters-v2.mjs\n');
  process.on('exit', (code) => {
    try { fs.writeFileSync(path.join(CMD, '06.exit'), String(code ?? 0) + '\n'); } catch { /* shell records it */ }
  });
}

async function main() {
  openCmd();
  rewriteHarnessRef();
  log('start ' + new Date().toISOString());
  const { result } = await runDispSeedA({
    outDir: SESSION,
    sessionFile: path.join(SESSION, 'session-disp-seed-a.jsonl'),
    tag: 'disp-seed-a',
    async drive(ctx, kit) {
      ctxRef = ctx;
      install(ctx, ctx.native(GETTER) >>> 0);
      const modelMod = await kit.use('src/fw/model.mjs');
      const menuMod = await kit.use('src/lab/menu.mjs');
      const display = await kit.use('src/lab/display.mjs');
      const png = await kit.use('checks/lib/png.mjs');
      const vscMod = await kit.use('src/dev/vsc.mjs');
      const c1 = await kit.use('src/dev/vsccompose.mjs');
      const c2 = await kit.use('src/dev/vsccompose2.mjs');
      const board = await kit.use('src/fw/board.mjs');
      const env = {
        modelMod, menuMod,
        wordsToRgb: display.words_to_rgb,
        writePng: png.write_png,
        refs: { idlePeriodMs: kit.k1eA.idlePeriodMs, boundMs: kit.k1eA.boundMs },
        outDir: SESSION,
        passive: { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D },
        presence: () => ({ ok: true, problems: [] }),
      };
      await kit.driveSession(ctx, kit.spec, async ({ gate }) => {
        for (const op of kit.spec.ops) {
          const value = acceptedValue(op);
          if (op.action === 'set') bag.plants.push({ id: op.id, key: hex(op.setterKey), index: op.index, passed: value });
          bag.phase = { op: op.id, when: 'before' };
          bag.phase = { op: op.id, when: 'during' };
          if (EDGE.has(op.id)) log('op ' + op.id + ' insns=' + liveInsns());
          await gate.perform(op, value);
          bag.phase = { op: op.id, when: 'after' };
          if (EDGE.has(op.id) || op.id === 'seed-a-e7') {
            const named = namedReads(ctx.l.sim);
            bag.edges.push({ id: op.id, when: 'after', insns: liveInsns(), named });
            log('done ' + op.id + ' insns=' + liveInsns() + ' cons=' + named.consumer.bytes.join(',') + ' live=' + named.live1dd1.bytes.join(','));
          }
          if (op.id === 'seed-a-e10') break;
        }
      }, env);
    },
  });
  const slim = bag.rows.map((r) => ({
    ev: r.ev, via: r.via || null, op: r.phase.op, when: r.phase.when,
    key: r.key, index: r.index, back: hex(r.back), ret: r.ret,
    insns: r.insns, entryInsns: r.entryInsns ?? null,
    entryOp: r.entryPhase ? r.entryPhase.op : null,
    entryWhen: r.entryPhase ? r.entryPhase.when : null,
  }));
  fs.writeFileSync(path.join(OUT, 'getters.json'), JSON.stringify({
    valuePassing: 'gate.perform(op, op.value)',
    insns: 'getRegs()[15], same counter as watch rec.insns',
    runZoneOk: !!(result && result.ok),
    plants: bag.plants,
    edges: bag.edges,
    rows: slim,
    errors: bag.errors,
  }));
  const e8 = bag.edges.find((e) => e.id === 'seed-a-e8');
  const liveOk = e8 && sameBytes(e8.named.live1dd1.bytes, WANT_LIVE);
  const halfOk = e8 && sameBytes(e8.named.half.bytes, WANT_HALF);
  log('rows ' + slim.length + ' live ' + (liveOk ? 'MATCH' : 'MISMATCH') + ' half ' + (halfOk ? 'MATCH' : 'MISMATCH'));
  if (!liveOk || !halfOk) process.exitCode = 2;
}

main().catch((e) => {
  log('FATAL ' + String(e && e.stack || e));
  process.exitCode = 1;
});
