// afon_hooks_v15 (T29–T35, Opus): afon_hooks_v14 + quick move, the position link and codec v4. Explicit options:
//   opts.link (initial link, before any load), opts.testHooks (test-only API). No environment switches.
// v14 (T15 v25, tasks/T15n-editor-5871-source/decision.md): 0x5a11, the custom-target availability, is passed through to the live cells by the
// getter and the setter in every MODE (mirrorSlot); it was answered from the mirror's FACTORY slot while MODE was 1.
// Everything else is v13.
// v13 (T15 v17, code review run-20261125-185744-review correction 1): a pending working-copy snapshot left by a raw MODE clear is restored before
// the next entry and at the session end (flushWork). Everything else is v12.
// v12 (T15c, tasks/T15c-afon-editor-cursor-cells/decision.md): the AF-ON editor uses the working-copy cells as its memory between editor sessions. At the
// entry (after the stock snapshot) the position cells take the AF-ON mirror positions and the zone cells 163 and 240
// their values at the last AF-ON exit; at the exit all five return to the stock snapshot. Everything else is v11.
// v11 (T15b, tasks/T15b-afon-editor-store-leak/decision.md): the AF-ON editor writes its positions into the settings working copy 0x8b54 through the native
// setter while MODE is 1 (indexes 1338, 1646, 1648), and the stock menu save persisted them. The hook snapshots the
// working copy at the editor entry (noteEntry) and restores those three dwords, both aliases, only in leave. Everything
// else is the v10 text.
// Combined AF-ON hook, one labelled change. EMULATOR-ONLY.
// v10 (T15 persistence, design v5 and tasks/T15-afon-persistence-stage/decision-design-v5.md): the AF-ON profile is
// stored in the 13 unnamed cells of 0x5b82 with codec v3 when the editor closes and keeps the edit, and loaded from
// them by the explicit load operation and again after any settle in which the stored record changed. Store and load
// run only from the settle wrapper or the load operation, never inside an emulator callback (ctx.cbDepth guard).
// Unarmed (no load operation), the hook behaves exactly as v9. Everything outside the T15 blocks is the v9 text.
// v9 (T13d v12, T13h decision): instrumentation only, no answer changes. The getter hook records its own
// known-return answers through a local fin(); v7 replaced h.finish on the shared HLE object, so every later stub
// finish (memcpy, memset, malloc, free, core-id, setter answers) was recorded as a getter call, mostly with a null
// return. Everything else is the T12 v7 text.
// Accepted parts only: T6 reader, T8c saved-index bank(), T3m restores,
// T8d writer feed and pose gate, T9d display hook on the same bank().
// bank() and initMirror() are the T8c text, unchanged.
// The writer arms itself when the native reconcile path sees the owner enter 2
// after the builder. There is no runner arm flag. The settle wrapper then runs
// the stock writer 0x609b3c79, so the call is not nested inside the reconcile.
// While that call runs, 0x88b2[0] comes from the mirror cell of bank()'s saved
// index (0x5962), not from mirror offset 0x22.
// The pose copier returns at 0x604193c7. While MODE is not 1, a write of the
// mirror's saved cell onto a different live half-press cell is refused, whether
// or not that live cell still holds the reset value, and so is a write into a
// bank that is not bank(). An unset saved position (0xFFFF) leaves the stock record.
// Editor writes while MODE is 1 still update the mirror.
// Pose refusal uses poseActive from the native pose path (issue 0x6006a8ab and publish 0x6007805e).
// Watchpoints are instrumentation only. They are not an input to the refusal predicate.
import { FACTORY_HALF, factorySlots } from 'file:///C:/Dev/OM3-research/tasks/T8b-afon-integrated-acceptance-generated/run-20261119-153249/work/scripts/lib_map_c1.mjs';
import { LIVE as LIVE_ADDR } from 'file:///C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/state_v1.mjs';
import { createPoseGate, shouldArmWriter } from 'file:///C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/predicates_v3.mjs';
// T30: codec v4 (the position-link bit; v3 records decode with link false). T31 correction 3.
import { decode, encode } from './codec_v4.mjs';

const GETTER = 0x60063380;
const SETTER = 0x60063431;
const EDITOR_COPY = 0x6119af02;
const GLOBAL_POS = 0x60379d64;
const SHADOW_POS = 0x62953c10;
const SIZE_REC = 0x62954108;
const SIZE_N = 72;
const RECORD = 16;
const SHADOW_N = 4;
// v11 (T15b): the settings working copy 0x8b54 (2300 dwords) and the indexes the editor writes through the native
// setter while MODE is 1: 1338 MODE_AF_FRAME_POS, 1646 (EXIF 8), 1648 MODE_AF_FRAME_POS_CW.
const WORK = 0x62952724;
const WORK_N = 2300;
const WORK_LEAK = [1338, 1646, 1648];
// v12 (T15c): the cells the editor uses between sessions. Positions are seeded from the mirror bank at entry
// (1338 bank 0 landscape, 1646 bank 2 EXIF 8, 1648 bank 4 EXIF 6). The zone cells 163 (MODE_AF_AREA_TYPE) and 240
// (MODE_AF_AREA_TYPE_SAVE) are carried: their values at the last AF-ON exit are written back at the next entry.
// All five return to their pre-entry (stock) values at the exit.
const WORK_SEED = [[1338, 0], [1646, 2], [1648, 4]];
const WORK_CARRY = [163, 240];
const WORK_STOCK = [1338, 1646, 1648, 163, 240];
const WORK_SHADOW = 1339;
const OBJECT_OFF = 0x42;
const MODE = 0xa031eef7;
const MODE_CACHED = 0x6031eef7;
const PROFILE = 0xa031e920;
const PROFILE_CACHED = 0x6031e920;
const EXT = 0xa031eeb0;
const EXT_CACHED = 0x6031eeb0;
const DIRECT = 0x0405;
const MENU = 0x0b02;
const POSE = 0xa32c568c;
const RET_ZONE = 0x60a8f71c;
const RET_SIZE = 0x60a8f757;
const RET_POS = 0x60a8f76e;
const RET_PLUS9 = 0x60a8f789;
const CALL_CONV = 0x60a8f71f;
const BACK_CONV = 0x60a8f726;
const LAYOUT = {
  0x99a1: { off: 0x00, n: 8, width: 1 },
  0x9a41: { off: 0x08, n: 2, width: 1 },
  0x5962: { off: 0x0a, n: 6, width: 2 },
  0x1dd1: { off: 0x16, n: 10, width: 1 },
  0x84d1: { off: 0x20, n: 1, width: 1 },
  0x88b2: { off: 0x22, n: 1, width: 2 },
  0x90d1: { off: 0x24, n: 8, width: 1 },
  0x5a11: { off: 0x2c, n: 11, width: 1 },
  0x1de1: { off: 0x37, n: 8, width: 1 },
  0x1df1: { off: 0x3f, n: 8, width: 1 },
};
const FACTORY = factorySlots();
// v14 (tasks/T15n-editor-5871-source/decision.md): LAYOUT keys that are camera settings, not profile fields. Getter and setter pass them through.
const SHARED_KEYS = new Set([0x5a11]);
const LIVE = { k5962: { addr: 0x62920bf0, n: 6, w: 2 } };

// T15: profile <-> mirror (design v5 §2). Bank 0 landscape, 4 EXIF 6, 2 EXIF 8 (the saved indices, T8c).
export const T15_BANK = { landscape: 0, exif6: 4, exif8: 2 };
export const T15_UNNAMED = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15];
export const T15_NAMED = [5, 12, 13];
const u16at = (m, o) => m[o] | (m[o + 1] << 8);
export function profileOf(m) {
  if (!m || m.length !== 71) throw new Error('mirror length');
  const pos = (bank) => u16at(m, 0x0a + 2 * bank);
  return {
    zone: { landscape: m[T15_BANK.landscape], exif6: m[T15_BANK.exif6], exif8: m[T15_BANK.exif8] },
    size: m[0x08],
    position: { landscape: pos(T15_BANK.landscape), exif6: pos(T15_BANK.exif6), exif8: pos(T15_BANK.exif8) },
    dim: Array.from(m.slice(0x16, 0x20)),
    step: Array.from(m.slice(0x37, 0x3f)),
    kind: m[0x20],
    priority: m[0x3f],
    aux90d1: m[0x24],
    current: u16at(m, 0x22),
  };
}
// The canonical full mirror: all 0xFF, the FACTORY slots (as initMirror applies them to 0xFF fields), then every
// profile field. null gives the accepted unset mirror (all 0xFF).
export function mirrorOf(profile) {
  const m = new Array(71).fill(0xff);
  if (!profile) return m;
  const put16 = (o, v) => { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; };
  for (const slot of FACTORY) {
    const row = LAYOUT[slot.key];
    if (!row || slot.index >= row.n) continue;
    const o = row.off + slot.index * row.width;
    if (row.width === 2) put16(o, slot.value); else m[o] = slot.value & 0xff;
  }
  for (const pose of Object.keys(T15_BANK)) {
    m[T15_BANK[pose]] = profile.zone[pose];
    put16(0x0a + 2 * T15_BANK[pose], profile.position[pose]);
  }
  m[0x08] = profile.size;
  for (let i = 0; i < 10; i++) m[0x16 + i] = profile.dim[i];
  for (let i = 0; i < 8; i++) m[0x37 + i] = profile.step[i];
  m[0x20] = profile.kind;
  m[0x3f] = profile.priority;
  m[0x24] = profile.aux90d1;
  put16(0x22, profile.current);
  return m;
}
export function recordOfCells(cells) {
  const out = new Uint8Array(26);
  let o = 0;
  for (const i of T15_UNNAMED) { out[o] = cells[i] & 0xff; out[o + 1] = (cells[i] >> 8) & 0xff; o += 2; }
  return out;
}

function callSaved(ctx, fn) {
  const saved = ctx.l.sim.registers();
  try { return fn(); }
  finally { ctx.l.sim.reset(saved); }
}
function readGetter(ctx, key, index) {
  return callSaved(ctx, () => ctx.l.call(ctx.native(GETTER), { d0: key, d1: index, a0: 0 }, null, null, 200000).d0 & 0xffff);
}
function setKey(ctx, key, index, value) {
  callSaved(ctx, () => ctx.l.call(ctx.native(SETTER), { d0: key, d1: index, a1: value }, null, null, 200000));
}
export function bindWriterSetter(gate, ctx) {
  gate.bindSet((key, index, value) => setKey(ctx, key, index, value));
}
export function plantLive(ctx, key, index, value) {
  const live = LIVE_ADDR[key];
  if (!live) throw new Error('no live address for ' + key.toString(16));
  const addr = (live.addr + index * live.w) >>> 0;
  if (live.w === 2) {
    const bytes = Buffer.alloc(2);
    bytes.writeUInt16LE(value & 0xffff, 0);
    ctx.l.sim.write(addr, bytes);
  } else ctx.l.sim.write(addr, Buffer.from([value & 0xff]));
}
export function writeMode(ctx, value) {
  const byte = Buffer.from([value & 0xff]);
  ctx.l.sim.write(0xa031eef7, byte);
  ctx.l.sim.write(0x6031eef7, byte);
}
export function writeMirrorBytes(ctx, bytes) {
  const buf = Buffer.from(bytes);
  ctx.l.sim.write(0xa031eeb0, buf);
  ctx.l.sim.write(0x6031eeb0, buf);
}
export { FACTORY_HALF, GETTER, SETTER, MODE, EXT, POSE, LAYOUT, SIZE_REC, SIZE_N, readGetter, setKey };
export function installCombined(ctx, modelMod, menuMod, opts = {}) {
  const l = ctx.l;
  const poseGate = createPoseGate();
  const POSE_ISSUE = 0x6006a8ab;
  const POSE_PUBLISH = 0x6007805e;
  const origSessionKey = ctx.s.key.bind(ctx.s);
  ctx.s.key = (key, dir) => { poseGate.endPose(); return origSessionKey(key, dir); };
  const origDial = ctx.s.dial_input.bind(ctx.s);
  ctx.s.dial_input = (...args) => { poseGate.endPose(); return origDial(...args); };
  l.observe(ctx.native(POSE_ISSUE), () => { poseGate.issue(); }, 'obs-pose-issue');
  l.observe(ctx.native(POSE_PUBLISH), () => { poseGate.publish(); }, 'obs-pose-publish');
  const readByte = (a) => l.sim.read(a, 1)[0];
  const writeByte = (a, v) => { l.sim.write(a >>> 0, Buffer.from([v & 0xff])); };
  const readU16 = (a) => { const b = l.sim.read(a, 2); return b[0] | (b[1] << 8); };
  const writeU16 = (a, v) => { const b = Buffer.alloc(2); b.writeUInt16LE(v & 0xffff, 0); l.sim.write(a >>> 0, b); };
  const readBytes = (a, n) => Buffer.from(l.sim.read(a, n));
  const writeBytes = (a, buf) => { try { l.sim.write(a >>> 0, buf); return true; } catch (e) { return String(e && e.message || e); } };
  const aliasOf = (addr) => {
    const a = addr >>> 0;
    if (a >= 0x60000000 && a < 0x80000000) return (a + 0x40000000) >>> 0;
    if (a >= 0xa0000000 && a < 0xc0000000) return (a - 0x40000000) >>> 0;
    return null;
  };
  const st = { zoneSnap: null, sizeOpen: false, inited: false, globalSnap: null, shadowSnap: null, heldPos: null, sizeSnap: null, workSnap: null };
  let editorObj = null;
  let copiesWhileFlag = 0;
  let armCopy = false;
  let inConv = false;
  let inWriterForAfon = false;
  let owed = false;
  let ownerAtEntry = 0;
  let entryD0 = null;
  let builderThisEntry = false;
  const pressLog = [];
  const watchHits = [];
  const refused = [];
  let watchArmed = false;
  const POSE_COPY_RET = 0x604193c7;
  const link = { area: 0, pos: 0 };
  const counts = { zone: 0, size: 0, pos: 0, plus9: 0, dim: 0, writer: 0 };
  const WRITER = 0x609b3c79;
  const RECON_ENTRY = 0x60a8f2be;
  const RECON_BUILDER = 0x60a8f4c1;
  const RECON_RET = 0x60a8f647;
  const OWNER = 0xa031ed04;
  const IMAGE_BASE = 0x60021020;
  const HALF = 0xa33f2ce0;
  const DIRTY = 0xa33f2cea;
  const FLAGBE = 0xa33f2cbe;
  const reads = [];
  const slotAddr = (key, index) => {
    const row = LAYOUT[key];
    if (!row || index >= row.n) return null;
    return (EXT + row.off + index * row.width) >>> 0;
  };
  // v14 (tasks/T15n-editor-5871-source/decision.md): the mirror slot that answers or takes a getter or setter call. 0x5a11 (the custom-target
  // availability) has none: it is a camera setting that codec v3 does not store, so the mirror only ever holds the
  // FACTORY row there, and answering it made the AF-ON editor treat an available custom target as unavailable.
  // Its mirror bytes stay as initMirror writes them (mirrorOf and the 71-byte relations are unchanged).
  const mirrorSlot = (key, index) => (SHARED_KEYS.has(key) ? null : slotAddr(key, index));
  const initMirror = () => {
    if (st.inited || readByte(MODE) !== 1) return;
    st.inited = true;
    for (const slot of FACTORY) {
      const addr = slotAddr(slot.key, slot.index);
      if (addr === null) continue;
      if (slot.width === 2) { if (readU16(addr) === 0xffff) writeU16(addr, slot.value); }
      else if (readByte(addr) === 0xff) writeByte(addr, slot.value);
    }
  };
  const noteEntry = () => {
    if (readByte(MODE) === 1 && st.zoneSnap === null) {
      st.zoneSnap = readByte(PROFILE);
      st.globalSnap = readBytes(GLOBAL_POS, RECORD);
      st.shadowSnap = readBytes(SHADOW_POS, SHADOW_N);
      st.sizeSnap = readBytes(SIZE_REC, SIZE_N);
      st.heldPos = readU16(LIVE.k5962.addr + 2);
      st.workSnap = readBytes(WORK, WORK_N * 4);
      seedWork();
      editorObj = null;
      copiesWhileFlag = 0;
      armCopy = false;
    }
  };
  const restoreLeaks = (why) => {
    const log = { why, editor: editorObj ? (editorObj >>> 0).toString(16) : null };
    if (st.globalSnap) {
      log.global = writeBytes(GLOBAL_POS, st.globalSnap);
      log.globalAlias = writeBytes(aliasOf(GLOBAL_POS), st.globalSnap);
    }
    if (st.shadowSnap) {
      log.shadow = writeBytes(SHADOW_POS, st.shadowSnap);
      log.shadowAlias = writeBytes(aliasOf(SHADOW_POS), st.shadowSnap);
    }
    if (st.sizeSnap) {
      log.size = writeBytes(SIZE_REC, st.sizeSnap);
      const sizeAlias = aliasOf(SIZE_REC);
      if (sizeAlias !== null) log.sizeAlias = writeBytes(sizeAlias, st.sizeSnap);
    }
    if (editorObj && st.heldPos !== null) {
      const at = (editorObj + OBJECT_OFF) >>> 0;
      const rec = readBytes(at, RECORD);
      rec.writeUInt16LE(st.heldPos & 0xffff, 0);
      log.object = writeBytes(at, rec);
      const al = aliasOf(editorObj);
      if (al !== null) log.objectAlias = writeBytes((al + OBJECT_OFF) >>> 0, rec);
    }
    return log;
  };
  // v11 (T15b): at the editor exit only (leave), the WORK_LEAK dwords go back to their values at the editor entry, on
  // both address aliases. Not called from the editor-copy returns. The row also lists every other working-copy
  // index that changed while the editor was open (reported, not restored; 1339 is the T3m shadow restore).
  // v12 (T15c): AF-ON values of the carried zone cells at the last exit (null before the first exit).
  let workCarry = null;
  const putWork = (i, v) => {
    const b = Buffer.alloc(4);
    b.writeUInt32LE(v >>> 0, 0);
    const at = (WORK + i * 4) >>> 0;
    return [writeBytes(at, b), writeBytes(aliasOf(at), b)];
  };
  // v12 (T15c): at the editor entry, after the stock snapshot, give the editor its AF-ON cells.
  const seedWork = () => {
    const row = { step: 'work-seed', seeded: [], writes: [] };
    for (const [i, b] of WORK_SEED) {
      const v = readU16(slotAddr(0x5962, b));
      if (v === 0xffff) continue;
      row.seeded.push({ index: i, bank: b, from: st.workSnap.readUInt32LE(i * 4), to: v });
      row.writes.push(...putWork(i, v));
    }
    if (workCarry) {
      for (const i of WORK_CARRY) {
        row.seeded.push({ index: i, carry: true, from: st.workSnap.readUInt32LE(i * 4), to: workCarry[i] });
        row.writes.push(...putWork(i, workCarry[i]));
      }
    }
    ctx.emit('behaviour', { ...row, label: 'EMULATOR-ONLY T15c: at the editor entry, the working-copy position cells 0x8b54[1338], [1646] and [1648] take the AF-ON mirror positions of banks 0, 2 and 4, and the zone cells [163] and [240] take their values at the last AF-ON exit (both aliases). Role: behaviour.' });
    return row;
  };
  // v13 (code review run-20261125-185744-review correction 1): an editor ended by a raw MODE clear (the plan's 'mode' delivery, e.g.
  // custom-flag-clear) never runs leave, so its stock snapshot is still pending. Before another entry can replace it,
  // and at the session end, the pending snapshot is restored (carry recorded first). While the flag stays clear and no
  // entry follows, the cells are left as the editor left them, as in the accepted sessions.
  const flushWork = (why) => {
    if (!st.workSnap || readByte(MODE) === 1) return null;
    const row = restoreWork(why);
    st.workSnap = null;
    return row;
  };
  const restoreWork = (why) => {
    if (!st.workSnap) return null;
    const now = readBytes(WORK, WORK_N * 4);
    const row = { step: 'work-restore', why, restored: [], other: [], writes: [] };
    workCarry = Object.fromEntries(WORK_CARRY.map((i) => [i, now.readUInt32LE(i * 4)]));
    for (const i of WORK_STOCK) {
      const was = st.workSnap.readUInt32LE(i * 4);
      const got = now.readUInt32LE(i * 4);
      const cell = st.workSnap.subarray(i * 4, i * 4 + 4);
      const at = (WORK + i * 4) >>> 0;
      row.writes.push(writeBytes(at, cell), writeBytes(aliasOf(at), cell));
      row.restored.push({ index: i, from: got, to: was });
    }
    for (let i = 0; i < WORK_N; i++) {
      if (WORK_STOCK.includes(i)) continue;
      const was = st.workSnap.readUInt32LE(i * 4);
      const got = now.readUInt32LE(i * 4);
      if (was !== got) row.other.push({ index: i, from: was, to: got, shadow: i === WORK_SHADOW });
    }
    ctx.emit('behaviour', { ...row, label: 'EMULATOR-ONLY T15b/T15c: at the editor exit, the working-copy cells 0x8b54[1338], [1646], [1648], [163] and [240] return to their stock values from before the editor entry (both aliases); other lists the differences that remain after restoreLeaks. Role: behaviour.' });
    return row;
  };
  // T15 persistence state and functions (armed only by the load operation).
  const persist = { armed: false, lastRecord: null, storeOwed: false, stores: 0, loads: 0, log: [] };
  const depthGuard = (what) => {
    if ((ctx.cbDepth || 0) > 0) throw new Error('T15: ' + what + ' inside an emulator callback (depth ' + ctx.cbDepth + ')');
  };
  const readCells = () => { depthGuard('getter call'); return Array.from({ length: 16 }, (_, i) => readGetter(ctx, 0x5b82, i)); };
  const sameList = (a, b) => !!a && !!b && a.length === b.length && a.every((v, i) => v === b[i]);
  const writeMirror71 = (bytes) => {
    const buf = Buffer.from(bytes);
    for (const at of [EXT, EXT_CACHED]) { const ok = writeBytes(at, buf); if (ok !== true) throw new Error('T15 mirror write ' + ok); }
  };
  const loadProfile = (why) => {
    const cells = readCells();
    const rec = recordOfCells(cells);
    const profile = decode(rec);
    writeMirror71(mirrorOf(profile));
    if (!profile) st.inited = false;
    qm.link = profile ? profile.link : false;
    qm.cache = null;
    persist.lastRecord = Array.from(rec);
    persist.loads += 1;
    const row = { step: 'afon-load', why, cells, decoded: !!profile, version: profile ? profile.version : null, link: qm.link };
    persist.log.push(row);
    ctx.emit('behaviour', { ...row, label: 'EMULATOR-ONLY T15 AF-ON profile load from the 13 unnamed 0x5b82 cells (codec v4; banks landscape 0, EXIF 6 4, EXIF 8 2). Role: behaviour.' });
    return profile;
  };
  const storeProfile = (why) => {
    const before = readCells();
    const profile = { ...profileOf(Array.from(readBytes(EXT, 71))), link: !!qm.link };
    const bytes = encode(profile);
    let o = 0;
    for (const i of T15_UNNAMED) {
      depthGuard('setter call');
      setKey(ctx, 0x5b82, i, bytes[o] | (bytes[o + 1] << 8));
      o += 2;
    }
    const after = readCells();
    if (!sameList(Array.from(recordOfCells(after)), Array.from(bytes))) throw new Error('T15 store readback mismatch');
    for (const i of T15_NAMED) if (after[i] !== before[i]) throw new Error('T15 store changed named cell ' + i);
    persist.lastRecord = Array.from(bytes);
    persist.stores += 1;
    const row = { step: 'afon-store', why, before, after, link: !!qm.link, version: 4 };
    persist.log.push(row);
    ctx.emit('behaviour', { ...row, label: 'EMULATOR-ONLY T15 AF-ON profile store into the 13 unnamed 0x5b82 cells through the stock setter 0x60063431 (codec v4), after the settle that followed the editor exit. Role: behaviour.' });
  };
  const reloadIfChanged = () => {
    if (!persist.armed || readByte(MODE) === 1) return false;
    const rec = Array.from(recordOfCells(readCells()));
    if (sameList(rec, persist.lastRecord)) return false;
    loadProfile('record-changed');
    return true;
  };
  const leave = (why) => {
    if (readByte(MODE) !== 1) return false;
    const restore = st.zoneSnap === null ? readByte(PROFILE) : st.zoneSnap;
    writeByte(MODE, 0);
    writeByte(MODE_CACHED, 0);
    writeByte(PROFILE, restore);
    writeByte(PROFILE_CACHED, restore);
    restoreLeaks('leave-' + why);
    restoreWork('leave-' + why);
    st.workSnap = null;
    armCopy = copiesWhileFlag === 0;
    st.zoneSnap = null;
    st.sizeSnap = null;
    st.sizeOpen = false;
    st.inited = false;
    if (persist.armed && why !== 'session-end') persist.storeOwed = true;
    return true;
  };
  const refresh = () => {
    link.area = readGetter(ctx, 0x1db1, 0);
    link.pos = readGetter(ctx, 0x1dc1, 0);
  };
  const bank = () => {
    // Stock direct screen, T8c Q1: saved index. Linked pose word 2 -> 4,
    // pose word 4 -> 2, otherwise 0. Not linked -> 0.
    if (!(link.area === 1 && link.pos === 1)) return 0;
    const pose = l.sim.u32(POSE) >>> 0;
    if (pose === 2) return 4;
    if (pose === 4) return 2;
    return 0;
  };
  l.observe(ctx.native(CALL_CONV), () => { inConv = true; }, 'obs-builder-converter');
  l.observe(ctx.native(BACK_CONV), () => { inConv = false; }, 'obs-builder-converter-back');
  l.hook(ctx.native(GETTER), (h, r) => {
    // T13h: record this getter's known-return answer here; the shared HLE object is left unchanged.
    const fin = (rr, val) => {
      if (opts.onGetter) {
        let t = 0;
        try { t = l.lab_time(); } catch { t = 0; }
        opts.onGetter({
          t, key: rr.d0 & 0xffff, index: rr.d1 & 0xffff, back: rr.mdr >>> 0,
          ret: val && val.d0 != null ? (val.d0 & 0xffff) : null,
          refresh: opts.refreshId ? opts.refreshId() : null,
        });
      }
      return h.finish(rr, val);
    };
    if (armCopy && readByte(MODE) !== 1 && ((l.state() & 0xffff) === DIRECT)) armCopy = false;
    initMirror();
    noteEntry();
    const back = r.mdr >>> 0;
    const key = r.d0 & 0xffff;
    const index = r.d1 & 0xffff;
    if (inWriterForAfon) {
      if (key === 0x1e01) { fin(r, { d0: 0 }); return; }
      if (key === 0x88b2 && index === 0) {
        const b = bank();
        let v = afonPos(b);
        if (v === 0xffff) v = 0;
        fin(r, { d0: v & 0xffff });
        return;
      }
      const waddr = mirrorSlot(key, index);
      if (waddr !== null) {
        const ret = LAYOUT[key].width === 2 ? readU16(waddr) : readByte(waddr);
        fin(r, { d0: ret & 0xffff });
        return;
      }
    }
    const b = bank();
    const noteRead = (kind) => {
      reads.push({ kind, bank: b, pose: l.sim.u32(POSE) >>> 0, key, index });
    };
    if (back === RET_ZONE) {
      counts.zone += 1;
      noteRead('zone');
      let v = readByte(EXT + b);
      if (v === 0xff) v = readByte(PROFILE);
      fin(r, { d0: v });
      return;
    }
    if (back === RET_SIZE) {
      counts.size += 1;
      let v = readByte(EXT + 0x08);
      if (v === 0xff) v = 0;
      fin(r, { d0: v });
      return;
    }
    if (back === RET_POS) {
      counts.pos += 1;
      noteRead('pos');
      let v = readU16(EXT + 0x0a + b * 2);
      if (v === 0xffff) v = 0;
      fin(r, { d0: v });
      return;
    }
    if (back === RET_PLUS9) { counts.plus9 += 1; fin(r, { d0: 0 }); return; }
    if (inConv && key === 0x1dd1) {
      counts.dim += 1;
      let v = readByte(EXT + 0x16 + (index & 0xff));
      if (v === 0xff) v = 0;
      fin(r, { d0: v });
      return;
    }
    const addr = readByte(MODE) === 1 ? mirrorSlot(key, index) : null;
    if (addr === null) {
      if (opts.onGetter) {
        let t = 0;
        try { t = l.lab_time(); } catch { t = 0; }
        const rec = {
          t, key, index, back, ret: null,
          refresh: opts.refreshId ? opts.refreshId() : null,
        };
        opts.onGetter(rec);
        const site = back >>> 0;
        if (site && !l.hooks.has(site)) {
          try {
            l.hook_rt(site, (_hh, rr) => {
              if (rec.ret === null) rec.ret = rr.d0 & 0xffff;
              l.hooks.delete(site);
              l.passthrough(rr);
            }, 'obs-get-ret', true);
          } catch { /* return site already hooked */ }
        }
      }
      l.passthrough(r);
      return;
    }
    const ret = LAYOUT[key].width === 2 ? readU16(addr) : readByte(addr);
    fin(r, { d0: ret });
  }, 'EMULATOR-ONLY profile read. The bank is the saved index the stock editor writes. While the stock writer runs for AF-ON, the same mirror cells answer the writer. Role: behaviour.');
  l.hook(ctx.native(SETTER), (h, r) => {
    initMirror();
    noteEntry();
    const key = r.d0 & 0xffff;
    const index = r.d1 & 0xffff;
    if (watchArmed && (key === 0x5962 || key === 0x99a1 || key === 0x88b2)) {
      watchHits.push({
        kind: 'setter', key, index, value: r.a1 >>> 0, mdr: r.mdr >>> 0, mode: readByte(MODE),
      });
    }
    if ((r.mdr >>> 0) === POSE_COPY_RET && readByte(MODE) !== 1 && (key === 0x5962 || key === 0x99a1)) {
      const wide = LAYOUT[key].width === 2;
      const mask = wide ? 0xffff : 0xff;
      const value = (r.a1 >>> 0) & mask;
      const maddr = slotAddr(key, index);
      const mirrored = maddr === null ? null : ((wide ? readU16(maddr) : readByte(maddr)) & mask);
      const liveBase = key === 0x5962 ? 0x62920bf0 : 0x6295946c;
      const live = (wide ? readU16(liveBase + index * LAYOUT[key].width) : readByte(liveBase + index)) & mask;
      const reset = key === 0x99a1 ? [2, 0, 2, 0, 2, 0, 5, 5][index] : 526;
      const refuse = poseGate.decide({
        mode: readByte(MODE), key, index, value, live, mirrored, bank: bank(), reset,
      });
      if (refuse) {
        refused.push({ key, index, value, mdr: r.mdr >>> 0, live, mirrored, reset });
        if (watchArmed) watchHits.push({ kind: 'refused', key, index, value, mdr: r.mdr >>> 0, mode: readByte(MODE), live, mirrored });
        ctx.emit('behaviour', {
          step: 'pose-copy-restore',
          label: 'EMULATOR-ONLY. The pose copier return 0x604193c7 must not store the AF-ON position into the live half-press cell. Role: behaviour.',
          key, index, value,
        });
        h.finish(r, { d0: 0 });
        return;
      }
    }
    const addr = readByte(MODE) === 1 ? mirrorSlot(key, index) : null;
    if (addr === null) { l.passthrough(r); return; }
    if (LAYOUT[key].width === 2) writeU16(addr, r.a1 >>> 0);
    else writeByte(addr, r.a1 >>> 0);
    if (key === 0x99a1 && (index === 0 || index === 1)) {
      writeByte(PROFILE, r.a1 & 0xff);
      writeByte(PROFILE_CACHED, r.a1 & 0xff);
    }
    h.finish(r, { d0: 0 });
  }, 'EMULATOR-ONLY editor setter routing. Role: behaviour.');
  const pendingCopy = new Map();
  l.hook(ctx.native(EDITOR_COPY), (h, r) => {
    const flag = readByte(MODE) === 1;
    const armed = flag || armCopy;
    if (flag) copiesWhileFlag += 1;
    if (armed && (r.a0 >>> 0) >= 0x60000000) editorObj = r.a0 >>> 0;
    const mdr = r.mdr >>> 0;
    if (armed && mdr) {
      pendingCopy.set(mdr, { flag, arm: armCopy });
      if (!l.hooks.has(mdr)) {
        try {
          l.hook_rt(mdr, (_hh, rr) => {
            const job = pendingCopy.get(mdr);
            pendingCopy.delete(mdr);
            if (job && job.flag) restoreLeaks('copy-while-flag');
            else if (job && job.arm) { restoreLeaks('copy-after-leave'); armCopy = false; }
            l.passthrough(rr);
          }, 'EMULATOR-ONLY exit: editor copy returned');
        } catch { pendingCopy.delete(mdr); }
      }
    }
    l.passthrough(r);
  }, 'EMULATOR-ONLY exit: restore editor position copies and the 72-byte record. Role: behaviour.');
  const [fromReg, toReg] = modelMod.fact('state_log.regs', ['a0', 'a1']);
  l.wrap(menuMod.STATE_LOG, (prev) => (h, r) => {
    const event = r.d0 >>> 0;
    const oldSt = (r[fromReg] >>> 0) & 0xffff;
    const newSt = (r[toReg] >>> 0) & 0xffff;
    const result = prev(h, r);
    if (readByte(MODE) === 1 && oldSt === DIRECT && newSt !== DIRECT) leave('direct-' + (event & 0xffff).toString(16));
    else if (readByte(MODE) === 1 && oldSt === MENU) {
      const ev = event & 0xffff;
      if (ev === 0x900b) st.sizeOpen = true;
      else if (st.sizeOpen && (ev === 0x900d || ev === 0x900e)) leave('size-' + ev.toString(16));
    }
    return result;
  }, 'EMULATOR-ONLY exit: clear the flag and restore the zone byte. Role: behaviour.');
  let shutdownEntry = null;
  try { shutdownEntry = modelMod.fact('power.off')?.shutdown?.entry >>> 0; } catch { shutdownEntry = null; }
  if (shutdownEntry) l.observe(shutdownEntry, () => { leave('session-end'); flushWork('session-end'); }, 'EMULATOR-ONLY exit: session-end shutDown');
  const enter = () => {
    if (readByte(MODE) === 1) throw new Error('enter while the flag is set');
    flushWork('mode-clear-before-enter');
    st.sizeOpen = false;
    st.zoneSnap = null;
    st.inited = false;
    st.globalSnap = null;
    st.shadowSnap = null;
    st.sizeSnap = null;
    st.heldPos = null;
    st.workSnap = null;
    editorObj = null;
    copiesWhileFlag = 0;
    armCopy = false;
    writeByte(MODE, 1);
    writeByte(MODE_CACHED, 1);
    readGetter(ctx, 0x99a1, 0);
  };
  const CONSUMER = 0xa33ca384;
  const applyWriter = () => {
    if (inWriterForAfon) throw new Error('writer re-entered');
    const savedPos = afonPos(bank());
    if (savedPos === 0xffff) {
      counts.skipped = (counts.skipped || 0) + 1;
      ctx.emit('behaviour', {
        step: 'writer-skip',
        label: 'EMULATOR-ONLY. Saved-bank mirror position is unset, so the stock record stays. Role: behaviour.',
        bank: bank(),
      });
      return null;
    }
    const saved = readBytes(HALF, 10);
    const savedDirty = readByte(DIRTY);
    const savedFlag = readByte(FLAGBE);
    const flagAl = aliasOf(FLAGBE);
    writeByte(FLAGBE, 0);
    if (flagAl !== null) writeByte(flagAl, 0);
    inWriterForAfon = true;
    let produced;
    try {
      callSaved(ctx, () => l.call(ctx.native(WRITER), { psw: 0 }, null, [0xe0, 0x20], 200000));
      counts.writer += 1;
      produced = readBytes(HALF, 10);
    } finally {
      inWriterForAfon = false;
      writeBytes(HALF, saved);
      const halfAl = aliasOf(HALF);
      if (halfAl !== null) writeBytes(halfAl, saved);
      writeByte(DIRTY, savedDirty);
      const dirtyAl = aliasOf(DIRTY);
      if (dirtyAl !== null) writeByte(dirtyAl, savedDirty);
      writeByte(FLAGBE, savedFlag);
      if (flagAl !== null) writeByte(flagAl, savedFlag);
    }
    writeBytes(CONSUMER, produced);
    const consAl = aliasOf(CONSUMER);
    if (consAl !== null) writeBytes(consAl, produced);
    ctx.emit('behaviour', { step: 'writer', label: 'EMULATOR-ONLY AF-ON record is the stock writer record. 0x88b2[0] is the mirror cell of bank() saved index. Role: behaviour.', bytes: Array.from(produced), bank: bank(), entryD0 });
    return Array.from(produced);
  };
  const toDisasm = (pc) => {
    const p = pc >>> 0;
    if (p >= 0x50000000 && p < 0x70000000) return (p - 0x50000000 + IMAGE_BASE) >>> 0;
    return p;
  };
  l.observe(ctx.native(RECON_ENTRY), (_lab, r) => {
    entryD0 = r.d0 >>> 0;
    builderThisEntry = false;
    ownerAtEntry = readByte(OWNER);
  }, 'obs-recon-entry');
  l.observe(ctx.native(RECON_BUILDER), () => {
    builderThisEntry = true;
    pressLog.push({ event: 'builder', entryD0, owner: readByte(OWNER), ownerAtEntry });
  }, 'obs-recon-builder');
  l.observe(ctx.native(RECON_RET), () => {
    const owner = readByte(OWNER);
    const fire = shouldArmWriter(ownerAtEntry, owner, builderThisEntry);
    pressLog.push({ event: 'ret', entryD0, owner, ownerAtEntry, builder: builderThisEntry, fire });
    if (owner !== 2 && ownerAtEntry === 2) qm.epoch += 1; // T35 A1: the AF-ON hold ended
    builderThisEntry = false;
    if (fire) owed = true;
  }, 'EMULATOR-ONLY AF-ON press path. Owner entering 2 after the builder arms the stock writer. Role: behaviour.', true);
  const origSettle = ctx.s.settle.bind(ctx.s);
  ctx.s.settle = (label) => {
    const result = origSettle(label);
    // T15 order: owed store, then the changed-record reload, then the owed writer.
    if (persist.storeOwed) { persist.storeOwed = false; storeProfile('editor-exit'); }
    const reloaded = reloadIfChanged();
    if (readByte(OWNER) !== 2 || readByte(MODE) === 1) { if (qm.pending.length) qm.log.push({ event: 'drop', n: qm.pending.length, why: 'hold-ended' }); qm.pending.length = 0; qm.cache = null; }
    // T35 A1: a settle whose stored record changed replaced the profile the queued moves were made against
    if (reloaded && qm.pending.length) { qm.log.push({ event: 'drop', n: qm.pending.length, why: 'record-reloaded' }); qm.pending.length = 0; qm.cache = null; }
    // T35 A1: only moves claimed in the current hold apply
    if (qm.pending.length) { const stale = qm.pending.filter((m) => m.epoch !== qm.epoch).length; if (stale) { qm.log.push({ event: 'drop', n: stale, why: 'earlier-hold' }); qm.pending = qm.pending.filter((m) => m.epoch === qm.epoch); } }
    if (qm.pending.length && !(reloaded && owed)) { qmRefreshLink(); applyQuickMoves(); }
    if (owed) qmRefreshLink();
    if (owed) {
      if (reloaded) throw new Error('T15: the stored record changed in a settle that owes the writer');
      owed = false;
      applyWriter();
    }
    return result;
  };
  const armWatches = (why) => {
    watchHits.length = 0;
    watchArmed = true;
    poseGate.setWatch(true);
    const ranges = [
      { id: 'k5962', lo: 0x62920bf0, hi: 0x62920bf0 + 12 },
      { id: 'k5962a', lo: 0xa2920bf0, hi: 0xa2920bf0 + 12 },
      { id: 'k99a1', lo: 0x6295946c, hi: 0x6295946c + 8 },
      { id: 'k99a1a', lo: 0xa295946c, hi: 0xa295946c + 8 },
      { id: 'k88b2', lo: 0x629526c0, hi: 0x629526c0 + 2 },
      { id: 'k88b2a', lo: 0xa29526c0, hi: 0xa29526c0 + 2 },
      { id: 'mirror', lo: EXT, hi: EXT + 71 },
      { id: 'mirrora', lo: 0x6031eeb0, hi: 0x6031eeb0 + 71 },
    ];
    l.sim.m.setWatchpoints(ranges.map((r) => ({ id: r.id, lo: r.lo, hi: r.hi, kind: 2, stop: false })), {
      onLog(rec) {
        const live = rec.id !== 'mirror' && rec.id !== 'mirrora';
        const kept = watchHits.filter((h) => (h.id !== 'mirror' && h.id !== 'mirrora') === live).length;
        if (live && kept >= 200) return;
        if (!live && kept >= 40) return;
        let sp = 0;
        let chain = [];
        try {
          const regs = l.sim.m.getRegs();
          sp = regs[8] >>> 0;
          chain.push(regs[11] >>> 0);
          for (let i = 0; i < 8; i++) chain.push(l.sim.u32((sp + i * 4) >>> 0) >>> 0);
        } catch (e) {
          chain = [String(e && e.message || e)];
        }
        watchHits.push({
          why, kind: 'store', id: rec.id, addr: rec.addr >>> 0, size: rec.size, value: rec.value >>> 0,
          pc: rec.pc >>> 0, sp, chain,
        });
      },
    });
  };
  const drainWatches = () => {
    watchArmed = false;
    poseGate.setWatch(false);
    try { l.sim.m.setWatchpoints([]); } catch { /* between continues */ }
    return watchHits.splice(0, watchHits.length);
  };
  const CALL = 0x6041935b;
  const SIZE_CALL = 0x6041a1fb;
  const disp = { pos: 0, zone: 0, size: 0, pass: 0 };
  l.hook(ctx.native(CALL), (h, r) => {
    if (readByte(OWNER) !== 2) { disp.pass += 1; l.passthrough(r); return; }
    const key = r.d0 & 0xffff;
    const index = r.d1 & 0xffff;
    const b = bank();
    if (key === 0x88b2) {
      const v = afonPos(b);
      if (v === 0xffff) { l.passthrough(r); return; }
      disp.pos += 1;
      if (opts.onGetter) opts.onGetter({ t: l.lab_time(), key, index, back: r.mdr >>> 0, ret: v & 0xffff, refresh: opts.refreshId ? opts.refreshId() : null, substituted: true });
      r.d0 = v;
      h.skip_call(r);
      return;
    }
    if (key === 0x99a1 && index === 0) {
      const v = readByte(EXT + b);
      if (v === 0xff) { l.passthrough(r); return; }
      disp.zone += 1;
      if (opts.onGetter) opts.onGetter({ t: l.lab_time(), key, index, back: r.mdr >>> 0, ret: v & 0xffff, refresh: opts.refreshId ? opts.refreshId() : null, substituted: true });
      r.d0 = v;
      h.skip_call(r);
      return;
    }
    l.passthrough(r);
  }, 'EMULATOR-ONLY display change: owner 2, call 0x6041935b returns the saved-bank mirror position and zone. Role: behaviour.');
  l.hook(ctx.native(SIZE_CALL), (h, r) => {
    if (readByte(OWNER) !== 2) { l.passthrough(r); return; }
    const key = r.d0 & 0xffff;
    const index = r.d1 & 0xffff;
    if (key !== 0x1dd1 || index > 9) { l.passthrough(r); return; }
    const v = readByte(EXT + 0x16 + index);
    if (v === 0xff) { l.passthrough(r); return; }
    disp.size += 1;
    if (opts.onGetter) opts.onGetter({ t: l.lab_time(), key, index, back: r.mdr >>> 0, ret: v & 0xffff, refresh: opts.refreshId ? opts.refreshId() : null, substituted: true });
    r.d0 = v;
    h.skip_call(r);
  }, 'EMULATOR-ONLY display change: owner 2, call 0x6041a1fb returns the mirror size for key 0x1dd1. Role: behaviour.');
  // QM prototype (scratch, Opus 2026-12-02, T28 decision): quick move. EMULATOR-ONLY.
  // A held arrow reaches the sendEvent wrapper 0x610c7fa9 from 0x61081e41 (return 0x61081e48) with its direction in D0
  // and the argument word *A1 == 1; stock returns there. With the owner byte 2, the press is recorded here and applied
  // in the settle wrapper: the AF-ON point of bank() moves by the live step (0x5871) on the 39 x 27 grid, stopping
  // where the next step would leave the grid (as stock does, T25), and the AF-ON record is republished.
  const QM_DIR = { 0x100000a: [0, -1], 0x100000e: [0, 1], 0x1000012: [-1, 0], 0x1000016: [1, 0] };
  const QM_COLS = 39, QM_ROWS = 27;
  const qm = { pending: [], epoch: 0, claimedDown: new Set(), log: [], link: !!opts.link, cache: null };
  // Position link (owner item 6): linked, and the standard zone is not All (live kind 0x84d1[0] != 2), the AF-ON
  // point is the standard live position 0x88b2[0] with AF-ON's own zone type; otherwise AF-ON's own saved point.
  const qmRefreshLink = () => {
    if (!qm.link) { qm.cache = null; return; }
    qm.cache = { kind: readGetter(ctx, 0x84d1, 0) & 0xffff, pos: readGetter(ctx, 0x88b2, 0) & 0xffff };
    qm.log.push({ event: 'link-cache', ...qm.cache });
  };
  const linkedNow = () => !!(qm.link && qm.cache && qm.cache.kind !== 2 && qm.cache.pos !== 0xffff);
  const afonPos = (b) => (linkedNow() ? qm.cache.pos : readU16(EXT + 0x0a + b * 2));
  // r3: in a point zone stock drops a held arrow at this wrapper (*A1 == 1); with the standard zone All it sends it
  // (*A1 = 0x9f/0xaf) and opens the direct editor. So while the owner byte is 2 the wrapper call is skipped for every
  // arrow code (press and release) at both call sites, and the press is recorded once, at the first site.
  // r4: the claim is made at the two CALL sites 0x61081e41 and 0x61081e59 (returns 0x61081e48, 0x61081e60).
  const QM_CALLS = [[0x61081e41, true], [0x61081e59, false]];
  const QM_CODES = new Set(Object.keys(QM_DIR).flatMap((k) => [Number(k), Number(k) + 1]));
  for (const [site, first] of QM_CALLS) {
    l.hook(ctx.native(site), (h, r) => {
      const d0 = r.d0 >>> 0;
      if (!QM_CODES.has(d0)) { l.passthrough(r); return; }
      const isPress = !!QM_DIR[d0];
      const key = site + ':' + (isPress ? d0 : d0 - 1);
      if (isPress) {
        if (readByte(OWNER) !== 2 || readByte(MODE) === 1) { l.passthrough(r); return; }
        qm.claimedDown.add(key);
      } else {
        // T30/T33: releases always pass to stock. A held press's release normally carries *A1 == 1 and stock drops it; when
        // it carries a real 0x900b send (word 19), skipping it left the GUI waiting for a release and the next free
        // arrow was ignored. An unpaired release reaching stock was observed harmless (edge case a).
        qm.claimedDown.delete(key);
        l.passthrough(r); return;
      }
      const word = l.sim.u32(r.a1 >>> 0) >>> 0;
      const bq = bank();
      if (first && QM_DIR[d0]) qm.pending.push({ d0, dir: QM_DIR[d0], word, bank: bq, epoch: qm.epoch, t: l.lab_time() });
      const claim = { event: 'claim', site, d0, word, owner: readByte(OWNER), mode: readByte(MODE), bank: bq, queued: !!(first && QM_DIR[d0]), kind: isPress ? 'press' : 'release' };
      qm.log.push(claim);
      r.d0 = 0; // T30: the skipped call returns 0, as a completed send would
      ctx.emit('behaviour', { step: 'qm-claim', label: 'EMULATOR-ONLY QM: a held arrow call to the sendEvent wrapper was claimed (skipped). Role: behaviour.', ...claim });
      h.skip_call(r);
    }, 'EMULATOR-ONLY QM: a held arrow press (owner 2) is claimed at the sendEvent wrapper call (skipped); releases pass to stock. Role: behaviour.');
  }
  // T33 option 1: the open-editor state is committed by FUN_610b43f9 before the wrapper claim. For a held arrow press
  // (owner 2, MODE not 1) the call at 0x610a2553 (mode id 0x3b) is skipped, so the press stays in drop mode.
  const QM_FULL = 0x600460ff;          // UI_IN full-key forwarder: D0 is the key code (0x02000008 = Right down)
  const QM_MODE_CALL = 0x610a2553;     // the arrow call site of FUN_610b43f9 (return 0x610a255a), T33
  const QM_ARROW_DOWN = new Set([0x02000005, 0x02000006, 0x02000007, 0x02000008]);
  let qmLastKey = 0;
  l.observe(ctx.native(QM_FULL), (_lab, r) => { qmLastKey = r.d0 >>> 0; }, 'EMULATOR-ONLY QM: latest UI_IN full key code');
  l.hook(ctx.native(QM_MODE_CALL), (h, r) => {
    if (readByte(OWNER) !== 2 || readByte(MODE) === 1 || !QM_ARROW_DOWN.has(qmLastKey)) { l.passthrough(r); return; }
    const row = { event: 'mode-skip', key: qmLastKey, d0: r.d0 >>> 0 };
    qm.log.push(row);
    ctx.emit('behaviour', { step: 'qm-mode-skip', label: 'EMULATOR-ONLY QM: FUN_610b43f9 skipped for a held arrow press (T33 option 1). Role: behaviour.', ...row });
    r.d0 = 0;
    h.skip_call(r);
  }, 'EMULATOR-ONLY QM: skip the open-editor mode function for a held arrow press. Role: behaviour.');
  const applyQuickMoves = () => {
    const moves = qm.pending.splice(0, qm.pending.length);
    refresh(); // T34: bank() uses a cached Orientation Linked state that only refresh() updates (portrait banks 4 and 2)
    const b = bank();
    const off = EXT + 0x0a + 2 * b;
    const linked = linkedNow();
    let pos = linked ? qm.cache.pos : readU16(off);
    if (pos === 0xffff) { qm.log.push({ event: 'unset', bank: b, moves: moves.length }); return; }
    // T34: the step and the edge bound belong to the zone being moved. Unlinked that is AF-ON's own zone (mirror byte
    // at bank b): C1-C4 use the profile's step pair (V at 0x37+2n, H at 0x38+2n); presets and unset bytes use the live
    // step. Linked, the standard point moves: the live step and the standard zone 0x99a1[b].
    const liveV = readGetter(ctx, 0x5871, 0) & 0xffff; // T15n: index 0 is the vertical step
    const liveH = readGetter(ctx, 0x5871, 1) & 0xffff; // index 1 is the horizontal step
    const zone = linked ? (readGetter(ctx, 0x99a1, b) & 0xffff) : readByte(EXT + b);
    let sy = liveV, sx = liveH;
    if (!linked && zone >= 6 && zone <= 9) {
      const v = readByte(EXT + 0x37 + 2 * (zone - 6)), hz = readByte(EXT + 0x38 + 2 * (zone - 6));
      if (v !== 0xff && hz !== 0xff) { sy = v; sx = hz; }
    }
    const preset = !(zone >= 6 && zone <= 9);
    // stock 0x603f42e5 pulls a preset point off the outer ring (columns 1..37, rows 1..25); custom zones use the grid
    const cLo = preset ? 1 : 0, cHi = preset ? QM_COLS - 2 : QM_COLS - 1, rLo = preset ? 1 : 0, rHi = preset ? QM_ROWS - 2 : QM_ROWS - 1;
    const before = pos;
    for (const m of moves) {
      const col = pos % QM_COLS, row = Math.floor(pos / QM_COLS);
      let nc = col + m.dir[0] * sx, nr = row + m.dir[1] * sy;
      if (nc < 0 || nc >= QM_COLS || nr < 0 || nr >= QM_ROWS) { qm.log.push({ event: 'edge', pos, dir: m.dir }); continue; }
      nc = Math.min(cHi, Math.max(cLo, nc)); nr = Math.min(rHi, Math.max(rLo, nr));
      pos = nr * QM_COLS + nc;
    }
    if (pos === before) return;
    if (linked) {
      // Linked: the shared point is the standard point; write it as the stock move does (0x88b2[0] and 0x5962[bank]).
      setKey(ctx, 0x88b2, 0, pos);
      setKey(ctx, 0x5962, b, pos);
      qm.cache.pos = pos;
      qm.log.push({ event: 'move-linked', bank: b, from: before, to: pos, step: [sx, sy], zone, preset, moves: moves.length });
      ctx.emit('behaviour', { step: 'qm-move-linked', label: 'EMULATOR-ONLY QM: linked, the held arrows moved the shared standard point. Role: behaviour.', bank: b, from: before, to: pos, stepXY: [sx, sy] });
      if (readByte(OWNER) === 2) owed = true;
      return;
    }
    const m71 = Array.from(readBytes(EXT, 71));
    m71[0x0a + 2 * b] = pos & 0xff; m71[0x0b + 2 * b] = (pos >> 8) & 0xff;
    m71[0x22] = pos & 0xff; m71[0x23] = (pos >> 8) & 0xff;
    writeMirror71(m71);
    if (persist.armed) persist.storeOwed = true;
    qm.log.push({ event: 'move', bank: b, from: before, to: pos, step: [sx, sy], zone, preset, moves: moves.length });
    ctx.emit('behaviour', { step: 'qm-move', label: 'EMULATOR-ONLY QM: the AF-ON point moved by the held arrows; republished by the stock writer. Role: behaviour.', bank: b, from: before, to: pos, stepXY: [sx, sy] });
    if (readByte(OWNER) === 2) owed = true;
  };

  return {
    refresh, counts, enter, readByte, reads, bank, applyWriter, pressLog, qmLog: () => qm.log.slice(),
    // T30: the Position Link value (UI 0x3D70 row). setLink queues a store when persistence is armed.
    getLink: () => !!qm.link,
    // test only (opts.testHooks): drop the RAM link without a store, to show a later load() restores it from the record
    ...(opts.testHooks ? { forgetLinkForTest: () => { qm.link = false; qm.cache = null; } } : {}),
    setLink: (v) => {
      depthGuard('setLink');
      const nv = !!v; const changed = nv !== !!qm.link; qm.link = nv; qm.cache = null;
      // Without a valid stored profile (mirror unset) there is no record to carry the bit: the link stays in RAM and
      // is written with the profile at its next store (editor exit or quick move).
      const validNow = () => { try { encode({ ...profileOf(Array.from(readBytes(EXT, 71))), link: nv }); return true; } catch { return false; } };
      let valid = validNow();
      let created = false;
      if (!valid && nv) {
        // owner decision 2026-12-03: create the profile now, with the factory fill the AF-ON editor applies on entry
        for (const slot of FACTORY) {
          const addr = slotAddr(slot.key, slot.index);
          if (addr === null) continue;
          if (slot.width === 2) { if (readU16(addr) === 0xffff) writeU16(addr, slot.value); }
          else if (readByte(addr) === 0xff) writeByte(addr, slot.value);
        }
        writeMirror71(Array.from(readBytes(EXT, 71)));
        valid = validNow();
        created = valid;
      }
      if (changed && persist.armed && valid) persist.storeOwed = true;
      if (created && persist.armed) persist.storeOwed = true;
      qm.log.push({ event: 'set-link', link: nv, changed, profileValid: valid, created });
      return { link: nv, changed, profileValid: valid, created, storeOwed: persist.storeOwed };
    },
    armWatches, drainWatches, refused, display: disp, poseGate,
    // T15
    load: () => { depthGuard('load'); if (readByte(MODE) === 1) throw new Error('T15 load while the editor is open'); persist.armed = true; return loadProfile('load-op'); },
    persistState: () => ({ armed: persist.armed, stores: persist.stores, loads: persist.loads, storeOwed: persist.storeOwed, lastRecord: persist.lastRecord ? persist.lastRecord.slice() : null }),
    persistLog: () => persist.log.slice(),
  };
}

