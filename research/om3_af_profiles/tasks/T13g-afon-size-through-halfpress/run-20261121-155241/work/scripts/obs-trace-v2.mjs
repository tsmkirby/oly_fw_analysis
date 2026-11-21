// T13g correction, observation process 05.
// Faithful disp-seed-a through e10. gate.perform(op, value).
// Getter entries and returns carry the operation id, before/during/after, and S.insns.
// Consumer watches are the brief's range. Profile, staging and selector watches are
// an observation-only expansion, recorded with the address of every hit.
import fs from 'node:fs';
import path from 'node:path';
import {
  WS, rewriteHarnessRef, acceptedValue, namedReads, runDispSeedA, hex, bytesAt,
  GETTER, HLE_SENTINEL, CONSUMER, HALF,
} from './lib-drive-v2.mjs';

const OUT = path.join(WS, 'work/out/v2');
const CMD = path.join(OUT, 'cmd');
const SESSION = path.join(OUT, 'session-trace');
const ALIAS = 0x633ca384;
const CALL_CONV = 0x60a8f71f;
const BACK_CONV = 0x60a8f726;
const SIZE_CALL = 0x6041a1fb;
const RECORDS = 0xa031edc0;
const STAGING = 0xa031ee80;
const SEL = 0xa031ed00;
const EDGE_OPS = new Set(['seed-a-e8', 'seed-a-e9', 'seed-a-e10']);

const bag = {
  phase: { op: 'boot', when: 'boot' },
  chained: [],
  errors: [],
  edges: [],
  plants: [],
  conv: [],
  sizeHook: [],
  writes: [],
  writeDropped: 0,
  reads: [],
  readDropped: 0,
  readOther: 0,
  rows: [],
  rowDropped: 0,
  hist: new Map(),
  getterOutside: 0,
  armed: false,
};

let insns = () => null;
let labNow = () => null;
let pending = [];
let seq = 0;

function log(line) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.appendFileSync(path.join(OUT, 'progress-trace.txt'), line + '\n');
  process.stdout.write(line + '\n');
}

function phaseCopy() {
  return { op: bag.phase.op, when: bag.phase.when };
}

function labTime(ctx) {
  try { return ctx.l.lab_time(); } catch { return null; }
}

function onEdge(p) {
  return !!(p && EDGE_OPS.has(p.op));
}

function consider(row) {
  const on = onEdge(row.phase) || onEdge(row.entryPhase);
  if (!on) { bag.getterOutside += 1; return; }
  const hk = [
    row.phase.op, row.phase.when, row.ev, row.key, row.index, hex(row.back),
    row.ret, row.via || '', row.harness ? 1 : 0,
  ].join('|');
  bag.hist.set(hk, (bag.hist.get(hk) || 0) + 1);
  const back = row.back >>> 0;
  const key = row.key;
  const interesting = row.harness !== true && (
    key === 0x1dd1 || key === 0x99a1 || key === 0x84d1 || key === 0x1e01 || key === 0x88b2
    || (back >= 0x60a8f000 && back < 0x60a90000)
    || (back >= 0x609b3c00 && back < 0x609b3e00)
    || (back >= 0x60419000 && back < 0x6041b000)
  );
  if (!interesting) return;
  if (bag.rows.length >= 4000) { bag.rowDropped += 1; return; }
  bag.rows.push(row);
}

function installGetterTags(ctx, getterAddr) {
  const origHook = ctx.l.hook.bind(ctx.l);
  ctx.l.hook = (addr, fn, label, ...rest) => origHook(addr, (h, r) => {
    if ((addr >>> 0) === getterAddr) {
      if (!h._v2) {
        const origFinish = h.finish.bind(h);
        h.finish = (rr, val) => {
          const ret = val && val.d0 != null ? (val.d0 & 0xffff) : null;
          closeFinish(rr, ret);
          return origFinish(rr, val);
        };
        h._v2 = true;
      }
      const back = r.mdr >>> 0;
      const row = {
        id: ++seq, ev: 'entry', phase: phaseCopy(), insns: insns(), t: labTime(ctx),
        key: r.d0 & 0xffff, index: r.d1 & 0xffff, back, harness: back === HLE_SENTINEL,
      };
      pending.push(row);
      if (pending.length > 80) pending.shift();
      consider(row);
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
      consider({
        id: entry ? entry.id : null, ev: 'return', via: 'hook_rt', phase: phaseCopy(),
        insns: insns(), t: labTime(ctx), key: entry ? entry.key : null,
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
  consider({
    id: entry ? entry.id : null, ev: 'return', via: 'finish', phase: phaseCopy(),
    insns: insns(), t: labNow(), key, index, back, ret, harness: back === HLE_SENTINEL,
    entryPhase: entry ? entry.phase : null, entryInsns: entry ? entry.insns : null,
  });
}

function chain(ctx, fwAddr, namePart, fn) {
  let key = fwAddr >>> 0;
  if (!ctx.l.hooks.has(key)) {
    for (const [k, v] of ctx.l.hooks) {
      if (v[1] && String(v[1]).includes(namePart)) { key = k; break; }
    }
  }
  const prev = ctx.l.hooks.get(key);
  if (!prev) {
    bag.errors.push('no hook ' + namePart + ' at ' + hex(fwAddr));
    return;
  }
  const [stub, name, pass] = prev;
  ctx.l.hooks.set(key, [(h, r) => {
    try { fn(r); } catch (e) {
      if (bag.errors.length < 30) bag.errors.push(namePart + ' ' + String(e && e.message || e));
    }
    return stub(h, r);
  }, name, pass]);
  bag.chained.push({ namePart, key: hex(key), name, pass: pass === true });
}

function stackBytes(ctx, sp, n) {
  try { return bytesAt(ctx.l.sim, sp >>> 0, n); } catch { return null; }
}

function captureRegs(ctx) {
  const regs = ctx.l.sim.m.getRegs();
  const names = ['d0', 'd1', 'd2', 'd3', 'a0', 'a1', 'a2', 'a3', 'sp', 'pc', 'psw', 'mdr'];
  const named = {};
  for (let i = 0; i < names.length; i++) named[names[i]] = hex(regs[i]);
  const sp = regs[8] >>> 0;
  const stack = [];
  for (let i = 0; i < 12; i++) {
    try { stack.push(hex(ctx.l.sim.u32((sp + i * 4) >>> 0))); } catch { stack.push(null); break; }
  }
  return { regs: named, stack, insns32: regs[15] >>> 0 };
}

function overlaps(off, size, target) {
  return off <= target && off + size > target;
}

function arm(ctx) {
  const onLog = (rec) => {
    try {
      const addr = rec.addr >>> 0;
      const phase = phaseCopy();
      if (!onEdge(phase)) return;
      const hit = {
        id: rec.id, addr: hex(addr), pc: hex(rec.pc), value: hex(rec.value),
        size: rec.size | 0, dir: rec.dir, insns: rec.insns, phase, t: labTime(ctx),
      };
      if (rec.id === 'a' || rec.id === 'p') {
        const base = rec.id === 'a' ? CONSUMER : ALIAS;
        const off = (addr - base) | 0;
        hit.off = off;
        if (off < 0 || off > 9) return;
        const sizeByte = overlaps(off, hit.size, 4) || overlaps(off, hit.size, 6);
        if (rec.dir === 'r' && !sizeByte) { bag.readOther += 1; return; }
        if (rec.dir === 'w') {
          if (bag.writes.length >= 4000) { bag.writeDropped += 1; return; }
          try { Object.assign(hit, captureRegs(ctx)); } catch (e) { hit.capError = String(e && e.message || e); }
          try { hit.consumer = bytesAt(ctx.l.sim, CONSUMER, 10); } catch { /* watch still counts */ }
          bag.writes.push(hit);
          return;
        }
        if (bag.reads.length >= 2000) { bag.readDropped += 1; return; }
        if (bag.reads.length < 400) {
          try { Object.assign(hit, captureRegs(ctx)); } catch (e) { hit.capError = String(e && e.message || e); }
        }
        bag.reads.push(hit);
        return;
      }
      if (rec.dir !== 'w') return;
      if (bag.writes.length >= 4000) { bag.writeDropped += 1; return; }
      if (bag.writes.length < 800) {
        try { Object.assign(hit, captureRegs(ctx)); } catch (e) { hit.capError = String(e && e.message || e); }
      }
      bag.writes.push(hit);
    } catch (e) {
      if (bag.errors.length < 30) bag.errors.push('watch ' + String(e && e.message || e));
    }
  };
  ctx.l.sim.m.setWatchpoints([
    { id: 'a', lo: CONSUMER, hi: CONSUMER + 10, kind: 3, stop: false },
    { id: 'p', lo: ALIAS, hi: ALIAS + 10, kind: 3, stop: false },
    { id: 'rec', lo: RECORDS, hi: RECORDS + 0x40, kind: 2, stop: false },
    { id: 'stg', lo: STAGING, hi: STAGING + 0x10, kind: 2, stop: false },
    { id: 'sel', lo: SEL, hi: SEL + 0x10, kind: 2, stop: false },
  ], { onLog });
  bag.armed = true;
}

function disarm(ctx) {
  try { ctx.l.sim.m.setWatchpoints([]); } catch (e) { bag.errors.push('disarm ' + String(e && e.message || e)); }
  bag.armed = false;
}

function histArray() {
  const out = [];
  for (const [k, count] of bag.hist) {
    const [op, when, ev, key, index, back, ret, via, harness] = k.split('|');
    out.push({
      op, when, ev, key: key === 'null' ? null : Number(key), index: index === 'null' ? null : Number(index),
      back, ret: ret === 'null' || ret === 'undefined' ? null : Number(ret), via, harness: harness === '1', count,
    });
  }
  return out;
}

function dump() {
  fs.mkdirSync(OUT, { recursive: true });
  const body = {
    valuePassing: 'gate.perform(op, op.value)',
    watchExpansion: [
      '0xa33ca384-0xa33ca38d and alias 0x633ca384 are the consumer watches',
      '0xa031edc0-0xa031edff profile records, 0xa031ee80-0xa031ee8f staging, 0xa031ed00-0xa031ed0f selector are observation-only',
    ],
    chained: bag.chained,
    errors: bag.errors,
    plants: bag.plants,
    edges: bag.edges,
    conv: bag.conv,
    sizeHook: bag.sizeHook,
    writes: bag.writes,
    writeDropped: bag.writeDropped,
    reads: bag.reads,
    readDropped: bag.readDropped,
    readOther: bag.readOther,
    getterRows: bag.rows,
    getterRowDropped: bag.rowDropped,
    getterOutside: bag.getterOutside,
    getterHist: histArray(),
  };
  fs.writeFileSync(path.join(OUT, 'trace.json'), JSON.stringify(body));
  log('dump writes=' + bag.writes.length + ' reads=' + bag.reads.length + ' getters=' + bag.rows.length + ' hist=' + bag.hist.size + ' conv=' + bag.conv.length);
}

function openCmd() {
  fs.mkdirSync(CMD, { recursive: true });
  fs.writeFileSync(path.join(CMD, '05.cmd.txt'), 'node26 work/scripts/obs-trace-v2.mjs\n');
  process.on('exit', (code) => {
    try { fs.writeFileSync(path.join(CMD, '05.exit'), String(code ?? 0) + '\n'); } catch { /* shell records the code */ }
  });
}

async function main() {
  openCmd();
  rewriteHarnessRef();
  log('start ' + new Date().toISOString() + ' valuePassing=exec_v3');
  let ctxHeld = null;
  const { result } = await runDispSeedA({
    outDir: SESSION,
    sessionFile: path.join(SESSION, 'session-disp-seed-a.jsonl'),
    tag: 'disp-seed-a',
    async drive(ctx, kit) {
      ctxHeld = ctx;
      insns = () => kit.cpu.S.insns;
      labNow = () => labTime(ctx);
      const getterAddr = ctx.native(GETTER) >>> 0;
      installGetterTags(ctx, getterAddr);
      log('getter hook addr ' + hex(getterAddr));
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
      if (modelMod.MODEL !== 'E147') throw new Error('model ' + modelMod.MODEL);
      let chained = false;
      try {
        await kit.driveSession(ctx, kit.spec, async ({ gate }) => {
          for (const op of kit.spec.ops) {
            const value = acceptedValue(op);
            if (op.action === 'set') {
              bag.plants.push({ id: op.id, setterKey: hex(op.setterKey), index: op.index, declared: op.value, passed: value });
            }
            bag.phase = { op: op.id, when: 'before' };
            if (op.id === 'seed-a-e8' && !bag.armed) {
              arm(ctx);
              log('armed insns=' + insns());
            }
            const before = { id: op.id, when: 'before', insns: insns(), t: labTime(ctx), named: namedReads(ctx.l.sim) };
            if (EDGE_OPS.has(op.id) || op.id === 'seed-a-e7') bag.edges.push(before);
            bag.phase = { op: op.id, when: 'during' };
            log('op ' + op.id + ' passed=' + (op.action === 'set' ? value : ''));
            await gate.perform(op, value);
            bag.phase = { op: op.id, when: 'after' };
            const after = { id: op.id, when: 'after', insns: insns(), t: labTime(ctx), named: namedReads(ctx.l.sim) };
            if (EDGE_OPS.has(op.id) || op.id === 'seed-a-e7') bag.edges.push(after);
            log('done ' + op.id + ' consumer=' + after.named.consumer.bytes.join(',') + ' live=' + after.named.live1dd1.bytes.join(',') + ' half=' + after.named.half.bytes.join(','));
            if (!chained && op.id === 'seed-a-install') {
              chain(ctx, CALL_CONV, 'obs-builder-converter', (r) => {
                if (!onEdge(bag.phase)) return;
                bag.conv.push({ kind: 'call', phase: phaseCopy(), insns: insns(), t: labTime(ctx), mdr: hex(r.mdr), d0: hex(r.d0) });
              });
              chain(ctx, BACK_CONV, 'obs-builder-converter-back', (r) => {
                if (!onEdge(bag.phase)) return;
                const sp = r.sp >>> 0;
                const stack = stackBytes(ctx, sp, 12);
                bag.conv.push({
                  kind: 'back', phase: phaseCopy(), insns: insns(), t: labTime(ctx),
                  sp: hex(sp), d0: hex(r.d0), d2: hex(r.d2), d3: hex(r.d3), mdr: hex(r.mdr),
                  stackBytes: stack,
                  b4: stack ? stack[4] : null, b5: stack ? stack[5] : null, b6: stack ? stack[6] : null,
                });
              });
              chain(ctx, SIZE_CALL, 'display change', (r) => {
                if (!onEdge(bag.phase)) return;
                if (bag.sizeHook.length >= 200) return;
                bag.sizeHook.push({
                  phase: phaseCopy(), insns: insns(), t: labTime(ctx),
                  key: r.d0 & 0xffff, index: r.d1 & 0xffff, back: hex(r.mdr),
                });
              });
              chained = true;
              log('chained ' + JSON.stringify(bag.chained));
            }
            if (op.id === 'seed-a-e10') {
              disarm(ctx);
              log('stopped after seed-a-e10');
              break;
            }
          }
        }, env);
      } finally {
        if (bag.armed && ctxHeld) disarm(ctxHeld);
        dump();
      }
    },
  });
  log('runZone ok=' + !!(result && result.ok));
  const e8 = bag.edges.find((e) => e.id === 'seed-a-e8' && e.when === 'after');
  const liveOk = e8 && e8.named.live1dd1.bytes[0] === 1 && e8.named.live1dd1.bytes[1] === 1;
  const half = e8 && e8.named.half.bytes.join(',');
  const halfOk = half === '14,2,2,0,1,0,1,0,0,0';
  log('TRACE e8 live ' + (liveOk ? 'MATCH' : 'MISMATCH') + ' half ' + half + ' ' + (halfOk ? 'MATCH' : 'MISMATCH'));
  const e9 = bag.edges.find((e) => e.id === 'seed-a-e9' && e.when === 'after');
  if (!e8 || !e9 || !liveOk || !halfOk) process.exitCode = 2;
}

main().catch((e) => {
  try { dump(); } catch { /* progress keeps the failure */ }
  log('FATAL ' + String(e && e.stack || e));
  process.exitCode = 1;
});
