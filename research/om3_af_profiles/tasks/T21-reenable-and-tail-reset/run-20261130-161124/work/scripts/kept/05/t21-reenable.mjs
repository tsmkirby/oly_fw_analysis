// T21 question 1. One process, two sessions: candidate (afon_hooks_v14) then hook-free K1e.
// saveWitness is false. Native keys only for the availability bit and the AF-ON editor.
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { AVAIL7, CONSUMER, bootPrefix, copyShot, loadHarness, runCaptured, stderr, stdout } from './host.mjs';

const SCREENS = 'work/out/screens';
const OUT = 'work/out/reenable';
mkdirSync(SCREENS, { recursive: true });
mkdirSync(OUT, { recursive: true });
appendFileSync('work/out/cmd/session-opens.log', '');

const harness = await loadHarness();
stdout('T21 reenable imports ok saveWitness false');
const boot = bootPrefix(harness.PLAN, true);
if (boot.length < 5) { stderr('boot prefix short ' + boot.length); process.exit(1); }

function dec(bytes) { return bytes ? bytes.join(',') : null; }
function consumerOf(bytes) {
  if (!bytes || bytes.length < 8 || bytes.error) return null;
  const u16 = (i) => (bytes[i] | (bytes[i + 1] << 8)) & 0xffff;
  return { bytes: bytes.slice(0, 10), decimal: dec(bytes.slice(0, 10)), position: u16(0), kind: u16(2), dimV: u16(4), dimH: u16(6) };
}

function kitOf(api, session) {
  const { ctx, gate, observe, setOp } = api;
  let seq = 0;
  let lastSnap = null;
  function bitLive() {
    try { return ctx.l.sim.read(AVAIL7, 1)[0]; } catch { return null; }
  }
  function snapOf(after, shot, consumer) {
    const mirror = after && after.mirror71 ? after.mirror71 : null;
    let profile = null;
    try { profile = mirror ? harness.profileOf(mirror) : null; } catch (e) { profile = { error: String(e.message || e) }; }
    const avail = after && after.half && after.half.k5a11 ? after.half.k5a11.slice() : null;
    return {
      screen: after ? after.screen : null,
      flag: after ? after.flag : null,
      zoneLive: after && after.half && after.half.k99a1 ? after.half.k99a1[0] : null,
      kind: after && after.half && after.half.k84d1 ? after.half.k84d1[0] : null,
      avail,
      avail7: avail ? avail[7] : null,
      avail7Live: bitLive(),
      target: after && after.target ? after.target.slice() : null,
      consumer: consumerOf(consumer),
      mirrorZone: profile && profile.zone ? profile.zone.landscape : null,
      texts: shot && shot.texts ? shot.texts.slice() : (after && after.texts ? after.texts.slice() : null),
      highlight: shot && shot.highlight != null ? shot.highlight : (after && after.highlight) || null,
      shot: shot && shot.file ? basename(shot.file) : null,
    };
  }
  async function one(op, opts = {}) {
    seq += 1;
    setOp(op.id);
    let performed = null;
    let error = null;
    try { performed = await gate.perform(op, op.value); }
    catch (e) { error = String(e && e.stack || e); }
    const after = performed && performed.after;
    let consumer = null;
    try { consumer = Array.from(ctx.l.sim.read(CONSUMER, 10)); } catch { consumer = null; }
    let shot = null;
    if (opts.shot !== false) {
      try { shot = observe.shot(String(seq).padStart(3, '0') + '-' + op.id); }
      catch (e) { shot = { error: String(e && e.message || e) }; }
      if (shot && shot.file) copyShot(shot.file, SCREENS, session + '-' + basename(shot.file));
    }
    if (after && shot && shot.texts && shot.texts.length) {
      after.texts = shot.texts;
      after.highlight = shot.highlight || null;
    } else if (opts.needText || opts.shot === false) {
      try {
        const view = ctx.screen();
        if (after) {
          after.texts = view.texts || [];
          after.highlight = view.highlight || null;
        }
        if (!shot) shot = { texts: view.texts || [], highlight: view.highlight || null };
      } catch { /* screen */ }
    }
    lastSnap = snapOf(after, shot, consumer);
    lastSnap.op = op.id;
    lastSnap.error = error ? error.split('\n')[0] : null;
    stdout('T21 STEP ' + session + ' ' + op.id + (lastSnap.error ? ' ERR ' + lastSnap.error : '')
      + ' zone ' + lastSnap.zoneLive + ' bit ' + lastSnap.avail7Live + ' consumer ' + (lastSnap.consumer && lastSnap.consumer.decimal));
    if (error && opts.soft !== true) throw new Error(op.id + ' ' + error.split('\n')[0]);
    return lastSnap;
  }
  async function press(id, key, upIdle = 400, shot = false, needText = true) {
    await one({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 }, { shot: false, needText });
    return one({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle }, { shot, needText });
  }
  async function held(id, key) {
    const down = await one({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 }, { shot: true, needText: true });
    const up = await one({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: 400 }, { shot: true, needText: true });
    const pack = (row, heldFlag) => ({
      op: row.op, held: heldFlag, zoneLive: row.zoneLive, avail7: row.avail7, avail7Live: row.avail7Live,
      consumer: row.consumer, target: row.target, shot: row.shot, texts: row.texts, highlight: row.highlight, screen: row.screen,
    });
    return { down: pack(down, true), up: pack(up, false) };
  }
  function cellsOf(key, n) {
    return Array.from({ length: n }, (_, i) => observe.readGetter(key, i));
  }
  function storedNow() {
    const cells = cellsOf(0x5b82, 16);
    const record = Array.from(harness.recordOfCells(cells));
    let decoded = null;
    try { decoded = harness.decode(Uint8Array.from(record)); } catch { decoded = null; }
    return { cells, record, decoded };
  }
  function onPage(row) {
    return ((row && row.texts ? row.texts : []).join(' ')).includes('AF Target Mode Settings');
  }
  async function openModePage(prefix) {
    await press(prefix + '-menu', 'menu', 450, true, true);
    let found = false;
    for (let i = 0; i < 40; i++) {
      if (((lastSnap.texts || []).join(' | ')).includes('AF Target Settings')) { found = true; break; }
      await press(prefix + '-left-' + i, 'left', 400, false, true);
    }
    if (!found) throw new Error(prefix + ' AF Target Settings not found texts ' + JSON.stringify(lastSnap.texts));
    for (let i = 0; i < 8; i++) {
      if ((lastSnap.highlight || '').includes('AF Target Mode Settings')) break;
      await press(prefix + '-tab-' + i, 'down', 400, false, true);
    }
    await one({ id: prefix + '-pre-ok', action: 'check', idleMs: 1000 }, { shot: false, needText: true });
    await press(prefix + '-enter', 'ok', 800, true, true);
    if (!onPage(lastSnap)) throw new Error(prefix + ' did not enter AF Target Mode Settings');
    return lastSnap;
  }
  async function leaveToShooting(prefix) {
    await one({ id: prefix + '-settle', action: 'check', idleMs: 1500 }, { shot: false, needText: true });
    for (let i = 0; i < 6; i++) {
      if (lastSnap && lastSnap.screen === 'shooting') return lastSnap;
      await press(prefix + '-leave-' + i, 'menu', 800, true, true);
    }
    if (!lastSnap || lastSnap.screen !== 'shooting') throw new Error(prefix + ' not on the shooting screen');
    return lastSnap;
  }
  async function landC3(prefix) {
    for (let u = 0; u < 12; u++) await press(prefix + '-up-' + u, 'up', 160, false, false);
    for (let d = 0; d < 7; d++) await press(prefix + '-down-' + d, 'down', 350, d === 6, true);
    return lastSnap;
  }
  async function poke(prefix, name, key) {
    const before = bitLive();
    const row = await press(prefix + '-' + name, key, 450, true, true);
    const immediate = row.avail7Live;
    let backed = false;
    if (!onPage(row)) {
      await press(prefix + '-' + name + '-back', 'menu', 450, true, true);
      backed = true;
    }
    const rec = {
      name, key, before, after: immediate, afterBack: bitLive(), onPage: onPage(row), backed,
      zoneLive: row.zoneLive, highlight: row.highlight, texts: row.texts, shot: row.shot,
      backShot: backed ? lastSnap.shot : null, avail: row.avail,
    };
    stdout('T21 POKE ' + session + ' ' + prefix + ' ' + name + ' bit ' + before + ' -> ' + immediate + ' page ' + rec.onPage);
    return rec;
  }
  async function setBit(prefix, want) {
    await openModePage(prefix);
    for (let u = 0; u < 20; u++) await press(prefix + '-top-' + u, 'up', 180, false, false);
    const landing = lastSnap;
    const attempts = [];
    let how = null;
    for (let step = 0; step < 16 && how == null; step++) {
      const beforeBits = lastSnap && lastSnap.avail ? lastSnap.avail.slice() : [];
      const row = await poke(prefix, 'row-' + step, 'ok');
      attempts.push(row);
      if (!row.onPage) break;
      if (row.before !== want && row.after === want) { how = 'ok-row-' + step; break; }
      const now = row.avail || [];
      let flipped = false;
      for (let i = 0; i < beforeBits.length; i++) if (beforeBits[i] !== now[i]) flipped = true;
      if (flipped) {
        const undo = await poke(prefix, 'undo-' + step, 'ok');
        attempts.push(undo);
        if (!undo.onPage) break;
      }
      await press(prefix + '-next-' + step, 'down', 280, false, false);
    }
    const confirmed = bitLive();
    stdout('T21 BIT ' + session + ' ' + prefix + ' want ' + want + ' live ' + confirmed + ' how ' + how);
    return { want, confirmed, how, landing: { zoneLive: landing && landing.zoneLive, avail7Live: landing && landing.avail7Live, texts: landing && landing.texts, highlight: landing && landing.highlight, shot: landing && landing.shot }, attempts };
  }
  async function enableCustoms(prefix) {
    await openModePage(prefix);
    const order = [['C1', 5, 5], ['C2', 1, 6], ['C3', 1, 7], ['C4', 1, 8]];
    const rows = [];
    for (const [name, downs, index] of order) {
      for (let d = 0; d < downs; d++) await press(prefix + '-' + name + '-' + d, 'down', 300, false, true);
      const before = bitAt(index);
      if (before === 1) {
        rows.push({ name, index, before, after: before, skipped: true });
        continue;
      }
      await press(prefix + '-' + name + '-ok', 'ok', 400, true, true);
      if (!onPage(lastSnap)) await press(prefix + '-' + name + '-back', 'menu', 400, true, true);
      else if (bitAt(index) === before) {
        await press(prefix + '-' + name + '-right', 'right', 400, true, true);
        if (!onPage(lastSnap)) await press(prefix + '-' + name + '-right-back', 'menu', 400, true, true);
      }
      const after = bitAt(index);
      rows.push({ name, index, before, after, avail: (lastSnap.avail || []).slice() });
      stdout('T21 ENABLE ' + session + ' ' + name + ' ' + before + ' -> ' + after);
    }
    return { rows, avail: (lastSnap.avail || []).slice(), bit7: bitLive() };
  }
  function bitAt(index) {
    const avail = lastSnap && lastSnap.avail;
    return avail ? avail[index] : null;
  }
  async function selectLive(target) {
    let guard = 0;
    while (lastSnap && lastSnap.zoneLive !== target && guard < 16) {
      await press('live-' + guard, 'up', 400, true, true);
      if (lastSnap.zoneLive !== target) await one({ id: 'live-dial-' + guard, action: 'dial', idleMs: 400 }, { shot: true, needText: true });
      guard += 1;
    }
    return { zoneLive: lastSnap.zoneLive, avail7Live: bitLive(), guard, shot: lastSnap.shot };
  }
  async function editorToC3() {
    let guard = 0;
    const steps = [];
    while (guard < 16) {
      const zone = lastSnap && lastSnap.flag === 1 && lastSnap.mirrorZone != null ? lastSnap.mirrorZone : lastSnap && lastSnap.zoneLive;
      steps.push({ guard, zone, flag: lastSnap && lastSnap.flag, mirrorZone: lastSnap && lastSnap.mirrorZone });
      if (zone === 8 && lastSnap && lastSnap.flag === 1) break;
      if (!lastSnap || lastSnap.flag !== 1) await one({ id: 'ed-enter-' + guard, action: 'enter', idleMs: 200 }, { shot: true, needText: true });
      await press('ed-up-' + guard, 'up', 400, true, true);
      if (guard > 0) await one({ id: 'ed-dial-' + guard, action: 'dial', idleMs: 400 }, { shot: true, needText: true });
      guard += 1;
    }
    const reached = lastSnap && lastSnap.flag === 1 && lastSnap.mirrorZone === 8;
    if (!reached) throw new Error('editor did not reach C3 flag ' + (lastSnap && lastSnap.flag) + ' mirror ' + (lastSnap && lastSnap.mirrorZone));
    await press('ed-ok', 'ok', 400, true, true);
    await press('ed-exit', 'ok', 400, true, true);
    const stored = storedNow();
    const zone = stored.decoded && stored.decoded.zone && stored.decoded.zone.landscape;
    stdout('T21 STORED ' + session + ' zone ' + zone);
    return { steps, stored, zone };
  }
  function confirm(label, want) {
    const live = bitLive();
    const row = { label, want, live, zoneLive: lastSnap && lastSnap.zoneLive, shot: lastSnap && lastSnap.shot };
    stdout('T21 CONFIRM ' + session + ' ' + label + ' want ' + want + ' live ' + live + ' zone ' + row.zoneLive);
    return row;
  }
  return { one, press, held, storedNow, enableCustoms, selectLive, editorToC3, setBit, confirm, leaveToShooting, last: () => lastSnap };
}

function specFor(id, hooks) {
  return {
    id, kind: 'zone', role: hooks ? 'candidate' : 'zk1e', hooks, recorder: false, persist: true,
    overlay: harness.T8_OVERLAY, image: 'candidate', help: true, rowLabel: true,
    explanation: hooks
      ? 'T21 candidate. zoneK1eSession boot plus afon_hooks_v14 unchanged. AF-ON editor stores C3 by native keys. EMULATOR-ONLY. Role: behaviour.'
      : 'T21 hook-free K1e control, zoneK1eSession, afon_hooks_v14 not installed. EMULATOR-ONLY. Role: test-observation.',
    change: hooks
      ? 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.'
      : 'EMULATOR-ONLY passthrough. No combined AF-ON hook. Role: test-observation.',
  };
}

async function candidateBody(api) {
  const kit = kitOf(api, 'cand');
  const doc = { role: 'candidate', hooks: true };
  try {
    for (const op of boot) await kit.one(op, { shot: op.action === 'pose', needText: false });
    doc.customs = await kit.enableCustoms('en');
    await kit.one({ id: 'home', action: 'home', max: 8, idleMs: 0 }, { shot: true, needText: true });
    await kit.one({ id: 'load', action: 'load', idleMs: 0 }, { shot: false, needText: false });
    doc.editor = await kit.editorToC3();
    if (doc.editor.zone !== 8) throw new Error('stored profile zone ' + doc.editor.zone);
    await kit.one({ id: 'shoot-home', action: 'home', max: 8, idleMs: 0 }, { shot: true, needText: true });
    doc.selected = await kit.selectLive(8);
    doc.confirmEnabled = kit.confirm('enabled-before-sample', 1);
    if (doc.confirmEnabled.live !== 1 || doc.selected.zoneLive !== 8) throw new Error('enabled state not ready');
    doc.enabled = { s1: await kit.held('en-s1', 's1'), af: await kit.held('en-af', 'afon'), stored: kit.storedNow() };
    await kit.press('en-settle', 's1', 400, false, false);
    doc.disable = await kit.setBit('off', 0);
    doc.offLeave = await kit.leaveToShooting('off');
    doc.confirmDisabled = kit.confirm('disabled-before-sample', 0);
    if (doc.confirmDisabled.live === 0) {
      doc.disabled = { s1: await kit.held('off-s1', 's1'), af: await kit.held('off-af', 'afon'), stored: kit.storedNow() };
      doc.reenable = await kit.setBit('re', 1);
      doc.reLeave = await kit.leaveToShooting('re');
      doc.reselected = await kit.selectLive(8);
      doc.confirmReenabled = kit.confirm('reenabled-before-sample', 1);
      if (doc.confirmReenabled.live === 1 && doc.reselected.zoneLive === 8) {
        doc.reenabled = { s1: await kit.held('re-s1', 's1'), af: await kit.held('re-af', 'afon'), stored: kit.storedNow() };
      } else {
        doc.reenabled = null;
        stdout('T21 reenable bit ' + doc.confirmReenabled.live + ' zone ' + doc.reselected.zoneLive + '; re-enabled edges not sampled');
      }
    } else {
      stdout('T21 disable left bit ' + doc.confirmDisabled.live + '; later edges not sampled');
    }
  } finally {
    writeFileSync(join(OUT, 'candidate.json'), JSON.stringify(doc, null, 2) + '\n');
  }
  return doc;
}

function stockBody(phase) {
  return async function (api) {
    const kit = kitOf(api, 'stock-' + phase);
    const doc = { role: 'stock', hooks: false, phase };
    try {
      for (const op of boot) await kit.one(op, { shot: op.action === 'pose', needText: false });
      if (phase === 'a') {
        doc.customs = await kit.enableCustoms('en');
        await kit.one({ id: 'home', action: 'home', max: 8, idleMs: 0 }, { shot: true, needText: true });
        doc.selected = await kit.selectLive(8);
        doc.confirmEnabled = kit.confirm('enabled-before-sample', 1);
        if (doc.confirmEnabled.live === 1 && doc.selected.zoneLive === 8) doc.enabled = { s1: await kit.held('en-s1', 's1') };
      } else if (phase === 'b') {
        doc.confirmEnabled = kit.confirm('seed-bit', 1);
        doc.disable = await kit.setBit('off', 0);
        doc.offLeave = await kit.leaveToShooting('off');
        doc.confirmDisabled = kit.confirm('disabled-before-sample', 0);
        if (doc.confirmDisabled.live === 0) doc.disabled = { s1: await kit.held('off-s1', 's1') };
      } else {
        doc.reenable = await kit.setBit('re', 1);
        doc.reLeave = await kit.leaveToShooting('re');
        doc.reselected = await kit.selectLive(8);
        doc.confirmReenabled = kit.confirm('reenabled-before-sample', 1);
        if (doc.confirmReenabled.live === 1 && doc.reselected.zoneLive === 8) doc.reenabled = { s1: await kit.held('re-s1', 's1') };
        else doc.reenabled = null;
      }
    } finally {
      writeFileSync(join(OUT, 'stock-' + phase + '.json'), JSON.stringify(doc, null, 2) + '\n');
    }
    return doc;
  };
}

export async function runReenable() {
appendFileSync('work/out/cmd/session-opens.log', 'reenable cand\n');
const cand = await runCaptured({
  harness,
  spec: specFor('t21-cand', true),
  outDir: join(OUT, 'cand'),
  tag: 't21-cand',
  body: candidateBody,
});
stdout('T21 cand result ' + JSON.stringify({ ok: cand.result && cand.result.ok, failed: cand.result && cand.result.failed, setters: cand.setters.length }));
appendFileSync('work/out/cmd/session-opens.log', 'reenable stock-a\n');
const stockA = await runCaptured({
  harness, spec: specFor('t21-stock-a', false), outDir: join(OUT, 'stock-a'), tag: 't21-stock-a', body: stockBody('a'),
});
stdout('T21 stock-a result ' + JSON.stringify({ ok: stockA.result && stockA.result.ok, failed: stockA.result && stockA.result.failed, setters: stockA.setters.length }));
let stockB = { result: null, setters: [] };
let stockC = { result: null, setters: [] };
if (stockA.result && stockA.result.ok && stockA.result.nvramDoc) {
  appendFileSync('work/out/cmd/session-opens.log', 'reenable stock-b\n');
  stockB = await runCaptured({
    harness, spec: specFor('t21-stock-b', false), outDir: join(OUT, 'stock-b'), tag: 't21-stock-b',
    nvramSeed: stockA.result.nvramDoc(), body: stockBody('b'),
  });
  stdout('T21 stock-b result ' + JSON.stringify({ ok: stockB.result && stockB.result.ok, failed: stockB.result && stockB.result.failed, setters: stockB.setters.length }));
}
if (stockB.result && stockB.result.ok && stockB.result.nvramDoc) {
  const cleared = JSON.parse(readFileSync(join(OUT, 'stock-b.json'), 'utf8'));
  if (cleared.confirmDisabled && cleared.confirmDisabled.live === 0) {
    appendFileSync('work/out/cmd/session-opens.log', 'reenable stock-c\n');
    stockC = await runCaptured({
      harness, spec: specFor('t21-stock-c', false), outDir: join(OUT, 'stock-c'), tag: 't21-stock-c',
      nvramSeed: stockB.result.nvramDoc(), body: stockBody('c'),
    });
    stdout('T21 stock-c result ' + JSON.stringify({ ok: stockC.result && stockC.result.ok, failed: stockC.result && stockC.result.failed, setters: stockC.setters.length }));
  } else stdout('T21 stock-c skipped; disable did not clear the bit');
}
const stockSetters = [...stockA.setters, ...stockB.setters, ...stockC.setters];
writeFileSync(join(OUT, 'setters.json'), JSON.stringify({ cand: cand.setters, stockA: stockA.setters, stockB: stockB.setters, stockC: stockC.setters }, null, 2) + '\n');

const lines = [];
lines.push('# Setup writes');
lines.push('');
lines.push('`runZone` was called with `saveWitness: false` in both sessions. `session_v5.mjs` lines 292–317 did not replace `hle.finish`.');
lines.push('');
lines.push('Both sessions use the run-11 `zoneK1eSession` boot prefix from `plan_v15.mjs` (setup, landscape pose, `0x1db1` and `0x1dc1` link sets), the candidate image, the T8 overlay, help and the row label. The candidate session installs `afon_hooks_v14` unchanged. The stock session does not.');
lines.push('');
lines.push('## Inherited session_v5.mjs construction writes');
lines.push('');
lines.push('These run because `candidate: true` (the image is the candidate image). Line numbers are `session_v5.mjs`. They apply to both sessions.');
lines.push('');
lines.push('| write | address | bytes | line |');
lines.push('| --- | --- | --- | --- |');
lines.push('| value getter hook | native `0x6041931e` | returns the profile byte for UI `0x3d6f` | 352 |');
lines.push('| value setter hook | native `0x6041937f` | one byte at `0xa031e920` and the same byte at `0x6031e920` when UI is `0x3d6f` | 353–355 |');
lines.push('| mapped getter hook | native `0x60419446` | returns `0xA70F` for that UI | 357 |');
lines.push('| index getter hook | native `0x60419696` | returns 0 for that UI | 358 |');
lines.push('| page pointer | `0x6158f0f8+4` | 8 bytes, pointer `0x6031e930`, count 3 | 359 |');
lines.push('| source pointer | `0x61529ce8+4` | 8 bytes, pointer `0x6031e928`, count 3 | 360 |');
lines.push('| table redirect | `0x6150f5f0` and `+4` | table `0x6031ea00`, count 3 | 361 |');
lines.push('| binding copy | `0x60320000` | 416 records from `0x615c540c` plus one extra record | 362–365 |');
lines.push('| directory | `0x615cc934+4` and `+8` | binding RAM, count 417 | 366 |');
lines.push('| lookup node | `0x6031e9b8` | descriptor `0x6031e9a0` and the previous bucket head | 367–369 |');
lines.push('| lookup bucket | `0x62a84970 + (0x3d6f & 0x7f)*4` | points at the new node | 369 |');
lines.push('| face hook | native `0x611f7f42` | may store face `0x6031ea48` | 370–378 |');
lines.push('');
lines.push('The two profile-byte destinations are `0xa031e920` (`PROFILE`) and `0x6031e920` (`PROFILE_CACHED`), `session_v5.mjs` lines 28–29 and 355.');
lines.push('');
lines.push('## 0x120b matrix override');
lines.push('');
lines.push('`session_v5.mjs` lines 274–280. `UIIN_ENTRIES.set` installs the single `0x120b` matrix entry. The emitted step is `harness-120b`. Both sessions.');
lines.push('');
lines.push('## Pose register-buffer writes');
lines.push('');
lines.push('STATIC, `ref/tasks/T7-orientation-producer/run-20261119-072701/work/scripts/pose.mjs`. `attachPose` runs because the role is not a display role (`real_v24.mjs` `constructionOf`). The destination is the caller buffer in A0, not a fixed address.');
lines.push('');
lines.push('- Lines 87–93: sync read of register `0x0f` writes `0x70` as the first byte of an `n`-byte buffer (`n` is `min(A1, 16)`).');
lines.push('- Lines 95–99: async read of register `0x20` writes the 14-byte sample. Landscape is `(x, y, z) = (0, -16384, 0)` at offsets 8, 10 and 12 (`sampleBytes`, lines 61–71). Any other register writes 14 zero bytes.');
lines.push('- Lines 107–108 call `ACC_INIT` `0x6006a436` and `ROTATE_INIT` `0x60077d18`, which exercise those reads.');
lines.push('');
lines.push('## Harness setter calls observed this run');
lines.push('');
lines.push('MDR `0xa2100007` at the settings setter `0x60063431`. Native OK on the availability rows is not in this list.');
lines.push('');
for (const [name, rows] of [['candidate', cand.setters], ['stock', stockSetters]]) {
  lines.push('### ' + name);
  lines.push('');
  if (!rows.length) lines.push('No harness setter calls were observed.');
  for (const r of rows) lines.push('- op `' + r.op + '` key `0x' + r.key.toString(16) + '` index ' + r.index + ' value ' + r.value);
  lines.push('');
}
writeFileSync('work/out/setup-writes.md', lines.join('\n'));
const ok = !!(cand.result && cand.result.ok && stockA.result && stockA.result.ok && stockB.result && stockB.result.ok);
stdout('T21 reenable done ' + (ok ? 'ok' : 'fail'));
return ok;
}
if (process.argv[1] && process.argv[1].replaceAll('\\', '/').endsWith('t21-reenable.mjs')) {
  process.exit((await runReenable()) ? 0 : 1);
}
