// T21 question 2. One process, two sessions. One labelled tail write, then the
// accepted Initialize All Settings walk, a second save, and a second session.
// saveWitness is false. Stock image, no AF-ON hook.
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { HEADER, MIRROR, TAIL, bootPrefix, hexBytes, loadHarness, readBytes, runCaptured, stderr, stdout } from './host.mjs';

const OUT = 'work/out/tail';
const SCREENS = 'work/out/screens';
mkdirSync(OUT, { recursive: true });
mkdirSync(SCREENS, { recursive: true });

const TAIL_HEX = '0fa703620110210a892626ea82c4b61951280602041c04dfa700';
const TAIL_BYTES = Buffer.from(TAIL_HEX, 'hex');
if (TAIL_BYTES.length !== 26) throw new Error('tail length');
if ((0xA36FD280 + 0x39465) !== MIRROR) throw new Error('mirror sum ' + (0xA36FD280 + 0x39465).toString(16));

const harness = await loadHarness();
stdout('T21 tail imports ok saveWitness false');
const boot = bootPrefix(harness.PLAN, false);

function halfSum(buf) {
  let sum = 0;
  for (let i = 0; i + 1 < buf.length; i += 2) sum = (sum + buf.readUInt16LE(i)) >>> 0;
  return { sum, low16: sum & 0xffff, bytes: buf.length };
}
function imageOf(doc) {
  if (!doc || !doc.M) return { error: 'no M' };
  const img = Buffer.from(doc.M, 'base64');
  const tail = img.subarray(0x39465, 0x39465 + 26);
  const header = img.subarray(0, 8);
  return {
    bytes: img.length,
    header: header.toString('hex'),
    id: img.readUInt16LE(0),
    checksum: img.readUInt16LE(2),
    generation: img.readUInt32LE(4),
    tail: tail.toString('hex'),
    half: halfSum(img),
  };
}
function liveSnap(ctx, label, getters) {
  const header = readBytes(ctx, HEADER, 8);
  const tail = readBytes(ctx, TAIL, 26);
  const mirror = readBytes(ctx, MIRROR, 26);
  let words = null;
  let witness = null;
  if (getters) {
    try { words = Array.from({ length: 16 }, (_, i) => harness.readGetter(ctx, 0x5b82, i) & 0xffff); }
    catch (e) { words = { error: String(e.message || e) }; }
    try { witness = harness.readGetterWord(ctx, 0x8b54, 163) >>> 0; }
    catch (e) { witness = { error: String(e.message || e) }; }
  }
  let generation = null;
  let checksum = null;
  let id = null;
  if (Array.isArray(header) && header.length === 8) {
    const b = Buffer.from(header);
    id = b.readUInt16LE(0);
    checksum = b.readUInt16LE(2);
    generation = b.readUInt32LE(4);
  }
  const row = { label, header: hexBytes(header), id, checksum, generation, tail: hexBytes(tail), mirror: hexBytes(mirror), words, witness };
  stdout('T21 TAIL ' + label + ' gen ' + generation + ' tail ' + row.tail + ' witness ' + witness);
  return row;
}

const RESET = [
  { id: 'rs-home', action: 'home', max: 6, idleMs: 0, screenText: true },
  { id: 'rs-menu-down', action: 'key', key: 'menu', dir: 'down', idleMs: 80 },
  { id: 'rs-menu-up', action: 'key', key: 'menu', dir: 'up', idleMs: 450, screenText: true },
  { id: 'rs-seek', action: 'seek', key: 'left', pattern: 'Reset/Initialize|Reset/Clock|Initialize Settings', max: 45, idleMs: 0, screenText: true },
  { id: 'rs-enter', action: 'walk', pattern: '^Reset/Initialize Settings', idleMs: 500, screenText: true },
  { id: 'rs-row', action: 'walk', pattern: '^Initialize All Settings$', idleMs: 0, screenText: true },
  { id: 'rs-yes', action: 'walk', pattern: '^Yes$', idleMs: 1500, screenText: true },
  { id: 'rs-back', action: 'home', max: 6, idleMs: 0, screenText: true },
];

function specFor(id) {
  return {
    id, kind: 'zone', hooks: false, recorder: false, persist: true,
    overlay: null, image: 'stock', help: false, rowLabel: false,
    explanation: 'T21 bank-7 tail under Initialize All Settings. Stock image, no AF-ON hook. EMULATOR-ONLY. Role: test-observation.',
    change: 'none',
  };
}

async function drive(api, which, extra) {
  const { ctx, gate, observe, setOp, outDir } = api;
  const doc = { which, writes: [], steps: [] };
  let seq = 0;
  async function one(op, shot) {
    seq += 1;
    setOp(op.id);
    let performed = null;
    let error = null;
    try { performed = await gate.perform(op, op.value); }
    catch (e) { error = String(e && e.stack || e); }
    let texts = performed && performed.after && performed.after.texts ? performed.after.texts : null;
    let highlight = performed && performed.after ? performed.after.highlight : null;
    let screen = performed && performed.after ? performed.after.screen : null;
    if (!texts) {
      try { const view = ctx.screen(); texts = view.texts || []; highlight = view.highlight || null; screen = ctx.s.screen(); }
      catch { /* screen */ }
    }
    let file = null;
    if (shot) {
      try {
        const s = observe.shot(String(seq).padStart(3, '0') + '-' + op.id);
        file = s && s.file;
        if (s && s.texts && s.texts.length) { texts = s.texts; highlight = s.highlight; }
      } catch (e) { file = String(e.message || e); }
    }
    const row = { id: op.id, action: op.action, error: error ? error.split('\n')[0] : null, result: performed && performed.result || null, texts, highlight, screen, shot: file };
    doc.steps.push(row);
    stdout('T21 STEP ' + which + ' ' + op.id + (row.error ? ' ERR ' + row.error : '') + ' hit ' + JSON.stringify(row.result));
    if (error) throw new Error(op.id + ' ' + row.error);
    return row;
  }
  async function press(id, key, upIdle) {
    await one({ id: id + '-down', action: 'key', key, dir: 'down', idleMs: 80 }, false);
    return one({ id: id + '-up', action: 'key', key, dir: 'up', idleMs: upIdle }, true);
  }
  try {
    doc.atOpen = liveSnap(ctx, which + '-at-open', false);
    for (const op of boot) await one(op, op.action === 'pose');
    doc.afterBoot = liveSnap(ctx, which + '-after-boot', true);
    if (extra && extra.plant) {
      const fresh = doc.afterBoot.witness;
      const plant = fresh === 5 ? 10 : 5;
      setOp('plant-8b54');
      await one({ id: 'plant-8b54', action: 'set', setterKey: 0x8b54, index: 163, value: plant, idleMs: 0 }, false);
      const back = harness.readGetterWord(ctx, 0x8b54, 163) >>> 0;
      doc.writes.push({
        kind: 'trial', address: 'setter 0x60063431', key: '0x8b54', index: 163, value: plant,
        fresh, readback: back,
        reason: 'T15f reset witness. A return to the fresh word shows Initialize All Settings ran.',
      });
      if (back !== plant) throw new Error('witness readback ' + back + ' planted ' + plant);
      setOp('tail-write');
      ctx.l.sim.write(TAIL, TAIL_BYTES);
      const got = Buffer.from(ctx.l.sim.read(TAIL, 26)).toString('hex');
      doc.writes.push({
        kind: 'trial', address: '0x62959b65', bytes: TAIL_HEX, readback: got,
        reason: "profile A's codec v3 record, 26 bytes, marker 0xa70f version 3, the same bytes as T20 run 03",
      });
      if (got !== TAIL_HEX) throw new Error('tail readback ' + got);
      doc.afterWrite = liveSnap(ctx, which + '-after-write', true);
      const savesBefore = ctx.nvramSaves.length;
      await press('save1-menu', 'menu', 800);
      await press('save1-close', 'menu', 1500);
      doc.save1 = { before: savesBefore, after: ctx.nvramSaves.length, names: ctx.nvramSaves.slice(savesBefore).map((s) => s.name || s.kind) };
      doc.afterSave = liveSnap(ctx, which + '-after-save', true);
      for (const op of RESET) {
        const shot = op.action === 'walk' || op.action === 'seek' || op.id === 'rs-back';
        try { await one(op, shot); }
        catch (e) {
          try { doc.failScreen = ctx.screen(); } catch { doc.failScreen = null; }
          throw e;
        }
        doc.steps[doc.steps.length - 1].snap = liveSnap(ctx, which + '-' + op.id, true);
      }
      doc.afterReset = liveSnap(ctx, which + '-after-reset', true);
      const saves2 = ctx.nvramSaves.length;
      await one({ id: 'save2-home', action: 'home', max: 6, idleMs: 0 }, false);
      await press('save2-menu', 'menu', 800);
      await press('save2-close', 'menu', 1500);
      doc.save2 = { before: saves2, after: ctx.nvramSaves.length, names: ctx.nvramSaves.slice(saves2).map((s) => s.name || s.kind) };
      doc.afterSave2 = liveSnap(ctx, which + '-after-second-save', true);
    }
  } finally {
    writeFileSync(join(outDir, 'tail.json'), JSON.stringify(doc, null, 2) + '\n');
  }
  return doc;
}

export async function runTail() {
appendFileSync('work/out/cmd/session-opens.log', 'tail s1\n');
const first = await runCaptured({
  harness,
  spec: specFor('t21-tail-s1'),
  outDir: join(OUT, 's1'),
  tag: 't21-tail-s1',
  body: (api) => drive(api, 's1', { plant: true }),
});
stdout('T21 s1 result ' + JSON.stringify({ ok: first.result && first.result.ok, failed: first.result && first.result.failed }));
let doc = null;
try { doc = first.result && first.result.nvramDoc ? first.result.nvramDoc() : null; }
catch (e) { stderr('nvramDoc ' + String(e.message || e)); }
if (doc) writeFileSync(join(OUT, 's1-nvram.json'), JSON.stringify(doc));
const image1 = imageOf(doc);
writeFileSync(join(OUT, 's1-image.json'), JSON.stringify(image1, null, 2) + '\n');
stdout('T21 s1 image ' + JSON.stringify({ generation: image1.generation, tail: image1.tail, low16: image1.half && image1.half.low16, bytes: image1.bytes }));

appendFileSync('work/out/cmd/session-opens.log', 'tail s2\n');
const second = await runCaptured({
  harness,
  spec: specFor('t21-tail-s2'),
  outDir: join(OUT, 's2'),
  tag: 't21-tail-s2',
  nvramSeed: doc,
  body: (api) => drive(api, 's2', null),
});
stdout('T21 s2 result ' + JSON.stringify({ ok: second.result && second.result.ok, failed: second.result && second.result.failed }));
let doc2 = null;
try { doc2 = second.result && second.result.nvramDoc ? second.result.nvramDoc() : null; }
catch (e) { stderr('nvramDoc2 ' + String(e.message || e)); }
if (doc2) writeFileSync(join(OUT, 's2-nvram.json'), JSON.stringify(doc2));
const image2 = imageOf(doc2);
writeFileSync(join(OUT, 's2-image.json'), JSON.stringify(image2, null, 2) + '\n');
stdout('T21 s2 image ' + JSON.stringify({ generation: image2.generation, tail: image2.tail, low16: image2.half && image2.half.low16 }));

const note = [
  '',
  '## Tail session',
  '',
  'Stock image, no overlay, no AF-ON hook, `saveWitness: false`. Boot is the zoneK1e setup and landscape pose, without the `0x1db1` / `0x1dc1` link sets.',
  '',
  'Trial writes, session s1 only:',
  '',
  '- setter `0x60063431`, key `0x8b54` index 163, value 5 or 10. Reason: T15f reset witness.',
  '- `0x62959b65`, 26 bytes `' + TAIL_HEX + '`. Reason: profile A codec v3, same bytes as T20 run 03.',
  '',
  'The `0x120b` matrix override (`session_v5.mjs` lines 274–280) still runs. The pose register-buffer writes in `pose.mjs` lines 87–99 still run, because the role is not a display role.',
  '',
  'Harness setters observed:',
  '',
];
for (const r of first.setters) note.push('- s1 op `' + r.op + '` key `0x' + r.key.toString(16) + '` index ' + r.index + ' value ' + r.value);
for (const r of second.setters) note.push('- s2 op `' + r.op + '` key `0x' + r.key.toString(16) + '` index ' + r.index + ' value ' + r.value);
if (!first.setters.length && !second.setters.length) note.push('No harness setter calls were observed besides the labelled witness plant if it was recorded above.');
appendFileSync('work/out/setup-writes.md', note.join('\n') + '\n');
const ok = !!(first.result && first.result.ok && second.result && second.result.ok && doc);
stdout('T21 tail done ' + (ok ? 'ok' : 'fail'));
return ok;
}
if (process.argv[1] && process.argv[1].replaceAll('\\', '/').endsWith('t21-tail.mjs')) {
  process.exit((await runTail()) ? 0 : 1);
}
