// T36: one passthrough observation of the AF Target Mode row's string ids.
// session_v6.mjs is the copied v29 session. This driver adds only observe() hooks.
import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const id = process.argv[2];
if (!id) throw new Error('usage: node26 work/scripts/t36.mjs <id>');
process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const { A } = await import(pathToFileURL(resolve('om-emu/emu/src/fw/model.mjs')).href);
const { runZone } = await import(pathToFileURL(resolve('work/scripts/session_v6.mjs')).href);

const outDir = resolve('work/out/session');
const cmdDir = resolve('work/out/cmd');
mkdirSync(outDir, { recursive: true });
mkdirSync(cmdDir, { recursive: true });
appendFileSync(resolve(cmdDir, 'starts.log'), id + ' observe\n');

function utf16(sim, ptr) {
  const raw = sim.read(ptr >>> 0, 240);
  let n = 0;
  while (n + 1 < raw.length && !(raw[n] === 0 && raw[n + 1] === 0)) n += 2;
  return Buffer.from(raw.subarray(0, n)).toString('utf16le');
}

const hits = [];
const hist = [];
const counts = { getstring: 0, drawbyid: 0, dd2: 0, a8: 0 };
let phase = 'boot';
const WANT = new Set([0x0dd2, 0x01a8, 0x0da4, 0x0dd3, 0x0dd4, 0x1279, 0x122a, 0x122b, 0x1a8]);
const SECTIONS = new Set([
  'Card/Folder/File', 'Grid/Other Displays', 'Information', 'Live View', 'Operations',
  'Displays', 'File', 'Shooting Assist', 'Sound Recording/Connection', 'Image Stabilizer',
  'ISO/Noise Reduction', 'Picture Mode/WB', 'Basic Settings/Image Quality', 'MF',
  'AF Target Settings & Operations', 'Movie AF', 'AF',
]);
function pageTitle(texts) {
  if (!texts || !texts.length) return null;
  const num = texts.find((t) => /^\d+\.$/.test(t));
  const section = texts.find((t) => SECTIONS.has(t));
  if (num && section) return num + section;
  if (texts.includes('@A02C@@A065@AF Button')) return '@A02C@@A065@AF Button';
  return texts[0];
}

const result = await runZone({
  checkout: 'om-emu',
  outDir,
  outPath: resolve(outDir, 'session-' + id + '.jsonl'),
  tag: 'strings-' + id,
  candidate: true,
  help: true,
  rowLabel: true,
  linkRow: false,
  fatalShots: true,
  explanation: 'T36 passthrough observation. The copied v29 session places the AF Target Mode row (label 0x0DD2, help 0x01A8). The driver does not substitute text.',
  change: 'Passthrough observers only, on GetString and DrawTextById.',
  async drive(ctx) {
    const note = (step, extra) => ctx.emit('observe', { step, ...extra });
    const watch = (addr, name) => {
      ctx.l.observe(ctx.native(addr), (_lab, r) => {
        counts[name] += 1;
        const sid = r.d0 & 0xffff;
        if ((phase === 'page' || phase === 'chooser') && hist.length < 240) {
          hist.push({ phase, fn: name, id: sid, caller: r.mdr >>> 0 });
        }
        if (!WANT.has(sid)) return;
        if (sid === 0x0dd2) counts.dd2 += 1;
        else counts.a8 += 1;
        if (hits.length >= 48) return;
        let text = null, ptr = null, slot = null, base = null, err = null;
        try {
          slot = ctx.l.sim.read(0x6036f980, 1)[0];
          base = ctx.l.sim.u32(0x603794a0 + slot * 4) >>> 0;
          ptr = ctx.l.sim.u32(base + sid * 4) >>> 0;
          text = utf16(ctx.l.sim, ptr);
        } catch (e) {
          err = String(e && e.message || e);
        }
        hits.push({
          fn: name, id: sid, caller: r.mdr >>> 0, slot, base, ptr, text, err,
        });
      }, 'obs-' + name);
    };
    watch(0x610f56a6, 'getstring');
    watch(0x610eaf25, 'drawbyid');
    note('observers', {
      label: 'Passthrough observers on GetString 0x610f56a6 and DrawTextById 0x610eaf25. They record 0x0DD2 and 0x01A8, the caller, and the pointer-table text. Returns are not changed.',
    });

    const brought = ctx.bringUp();
    note('bring-up', { label: 'v29 session bring-up. Role: test setup.', brought });
    ctx.s.switch_input('lever', 1);
    ctx.s.camapp.pump();
    ctx.idle(400);
    const argument = ctx.l.call(ctx.native(0x604050e5), { d0: 289, d1: 0 }, null, null, 200000).d0 >>> 0;
    const api = A(0x50ac4afe);
    ctx.l.call(api, { d0: 289, d1: argument }, null, null, 200000);
    ctx.l.call(api, { d0: 1712, d1: 0 }, null, null, 200000);
    ctx.idle(300);
    note('s-af', { label: 'S-AF through the public focus API, the same setup the v29 row driver uses. Role: test setup.', argument: ctx.hex(argument) });

    const glance = (name) => {
      const view = ctx.screen();
      const row = { name, title: pageTitle(view.texts), highlight: view.highlight, texts: view.texts, error: view.error || null };
      note('nav-' + name, row);
      return row;
    };

    ctx.press('menu');
    let view = glance('menu');
    let lefts = 0;
    while (lefts < 24 && !(view.title === '2.AF' && String(view.highlight || '').includes('Subject Detection'))) {
      ctx.press('left');
      lefts += 1;
      view = glance('left-' + lefts);
    }
    let downs = 0;
    while (downs < 12 && !String(view.highlight || '').includes('AF Button')) {
      ctx.press('down');
      downs += 1;
      view = glance('down-' + downs);
    }
    phase = 'page';
    ctx.press('ok');
    view = glance('opened');
    const pageShot = ctx.shot('page27');
    note('page27', {
      label: 'AF Button page after the v29 row is installed. Passthrough read of the drawn texts.',
      texts: pageShot.texts,
      highlight: pageShot.highlight,
      file: pageShot.file,
      frameSha256: pageShot.frameSha256,
      lefts,
      downs,
      hasLabel: JSON.stringify(pageShot.texts || []).includes('AF Target Mode'),
    });
    hits.push({ mark: 'page27' });

    let toRow = 0;
    view = ctx.screen();
    while (toRow < 6 && !String(view.highlight || '').includes('AF Target Mode')) {
      ctx.press('down');
      toRow += 1;
      view = glance('row-' + toRow);
    }
    phase = 'chooser';
    if (String(view.highlight || '').includes('AF Target Mode')) {
      ctx.press('ok');
    } else {
      note('nav-miss', { label: 'AF Target Mode was not on the opened screen. Chooser not opened.', title: view.title, highlight: view.highlight, texts: view.texts });
    }
    const chooser = ctx.shot('chooser');
    note('chooser', {
      label: 'Chooser opened on the AF Target Mode row. Passthrough read of the drawn texts. No confirm.',
      texts: chooser.texts,
      highlight: chooser.highlight,
      file: chooser.file,
      frameSha256: chooser.frameSha256,
      toRow,
      hasHelp: JSON.stringify(chooser.texts || []).includes('Choose the AF target area.'),
    });
    hits.push({ mark: 'chooser' });
    note('lookup-counts', { ...counts, recorded: hits.length });
  },
});

const summary = { ok: result.ok, failed: result.failed, counts, hits, hist };
writeFileSync(resolve('work/out/lookup-obs.json'), JSON.stringify(summary, null, 2) + '\n');
console.log('T36-SUMMARY ' + JSON.stringify({ ok: result.ok, counts, recorded: hits.filter((h) => h.id).length, failed: result.failed }));
if (!result.ok) process.exit(1);
