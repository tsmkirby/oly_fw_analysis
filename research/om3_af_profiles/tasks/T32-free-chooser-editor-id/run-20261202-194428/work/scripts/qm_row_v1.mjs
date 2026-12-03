// T30 dev (Opus): the Position Link row on page 27, with the QM hook and session_v6dev. EMULATOR-ONLY.
// Uses the run-11 harness and the T8 overlay unchanged. No trial write of a setting.
import { appendFileSync, mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const id = process.argv[2];
if (!id) throw new Error('usage: node26 work/scripts/t31.mjs <id>');
process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';
process.env.QM_LINKROW = '1';
// The copied driver has no other switch. The run id is the editor id the session reads.
if (!process.env.QM_LINKEDITOR) process.env.QM_LINKEDITOR = id;

const harness = 'ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness';
// The harness imports ../../ref from its real path. That directory is not in this
// checkout. Resolve those specifiers onto this workspace ref. The harness files are not modified.
const harnessReal = realpathSync(resolve(harness));
const brokenRef = resolve(dirname(dirname(harnessReal)), 'ref');
const realRef = realpathSync(resolve('ref'));
const fromUrl = pathToFileURL(brokenRef).href.replace(/\/?$/, '/');
const toUrl = pathToFileURL(realRef).href.replace(/\/?$/, '/');
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
      let url = null;
      try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
      if (url && url.toLowerCase().endsWith('/afon_hooks_v14.mjs')) return nextResolve(pathToFileURL(resolve('work/scripts/afon_hooks_qm.mjs')).href, context);
      if (url && url.toLowerCase().startsWith(fromUrl.toLowerCase())) return nextResolve(toUrl + url.slice(fromUrl.length), context);
    }
    return nextResolve(specifier, context);
  },
});
const { runZone } = await import(pathToFileURL(resolve('work/scripts/session_v6dev.mjs')).href);
const codec4 = await import(pathToFileURL(resolve('work/scripts/codec_v4.mjs')).href);
const { installCombined } = await import(pathToFileURL(resolve(harness, 'afon_hooks_v14.mjs')).href);
const { T8_OVERLAY } = await import(pathToFileURL(resolve(harness, 'plan_v15.mjs')).href);
const modelMod = await import(pathToFileURL(resolve('om-emu/emu/src/fw/model.mjs')).href);
const menuMod = await import(pathToFileURL(resolve('om-emu/emu/src/lab/menu.mjs')).href);
if (process.argv.includes('--import-check')) {
  console.log('imports ok ' + T8_OVERLAY);
  process.exit(0);
}

const outDir = resolve('work/out/row/' + id);
const cmdDir = resolve('work/out/row/cmd');
mkdirSync(outDir, { recursive: true });
mkdirSync(cmdDir, { recursive: true });
appendFileSync(resolve(cmdDir, 'starts.log'), id + ' cand\n');

const LABEL = 'T31 candidate page 27. T8 overlay unchanged. afon_hooks_v14 unchanged. EMULATOR-ONLY. Role: behaviour.';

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

function rowOf(ctx, addr) {
  const b = Buffer.from(ctx.l.sim.read(addr, 36));
  return {
    addr: ctx.hex(addr),
    id: ctx.hex(b.readUInt32LE(0)),
    kind: b.readUInt16LE(4),
    label: ctx.hex(b.readUInt16LE(6)),
    options: ctx.hex(b.readUInt32LE(12)),
    count: b.readUInt32LE(16),
    alt: ctx.hex(b.readUInt32LE(28)),
    altCount: b.readUInt32LE(32),
  };
}

const result = await runZone({
  checkout: 'om-emu',
  outDir,
  outPath: resolve(outDir, 'session-' + id + '.jsonl'),
  tag: 'page27-' + id,
  candidate: true,
  help: true,
  rowLabel: true,
  fatalShots: true,
  overlayCsv: T8_OVERLAY,
  explanation: LABEL,
  change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.',
  async drive(ctx) {
    const note = (step, extra) => ctx.emit('observe', { step, ...extra });
    ctx.emit('behaviour', {
      step: 'harness',
      label: LABEL,
      change: 'EMULATOR-ONLY combined AF-ON hook afon_hooks_v14, unchanged. Role: behaviour.',
    });
    const afon = installCombined(ctx, modelMod, menuMod, {});
    globalThis.__afonApi = afon;
    ctx.emit('behaviour', {
      step: 'hooks-installed',
      label: 'EMULATOR-ONLY afon_hooks_v14 installCombined, unchanged. Role: behaviour.',
    });
    const brought = ctx.bringUp();
    let armed = null; try { armed = afon.load(); } catch (e) { armed = { error: String(e && e.message || e) }; }
    note('persist-armed', { label: 'EMULATOR-ONLY T30: persistence armed (load). Role: test setup.', armed, link: afon.getLink(), persist: afon.persistState() });
    ctx.emit('behaviour', {
      step: 'bring-up',
      label: 'EMULATOR-ONLY T8 bring-up and TAKE_FOCUS. Role: test setup.',
      brought,
    });
    ctx.s.switch_input('lever', 1);
    ctx.s.camapp.pump();
    ctx.idle(400);
    ctx.emit('behaviour', {
      step: 'lever',
      label: 'EMULATOR-ONLY test setup. Lever on, as the run-11 harness setup. Role: test setup.',
    });
    const argument = ctx.l.call(ctx.native(0x604050e5), { d0: 289, d1: 0 }, null, null, 200000).d0 >>> 0;
    const api = modelMod.A(0x50ac4afe);
    ctx.l.call(api, { d0: 289, d1: argument }, null, null, 200000);
    ctx.l.call(api, { d0: 1712, d1: 0 }, null, null, 200000);
    ctx.idle(300);
    ctx.emit('behaviour', {
      step: 's-af',
      label: 'EMULATOR-ONLY test setup. S-AF through the public focus API, as the run-11 harness setup. Role: test setup.',
      argument: ctx.hex(argument),
    });

    const pagePtr = ctx.word(0x6158f0fc);
    const pageCount = ctx.word(0x6158f100);
    const srcPtr = ctx.word(0x61529cec);
    const srcCount = ctx.word(0x61529cf0);
    const rows = [];
    const nRows = pageCount & 0xffff;
    for (let i = 0; i < nRows && i < 8; i++) rows.push(rowOf(ctx, pagePtr + i * 36));
    const src = [];
    const nSrc = srcCount & 0xffff;
    for (let i = 0; i < nSrc && i < 8; i++) src.push(ctx.hex(ctx.half(srcPtr + i * 2)));
    note('page-struct', {
      label: 'Passthrough read of the page-27 entry after the candidate redirects. No trial write.',
      pagePtr: ctx.hex(pagePtr),
      pageCount,
      srcPtr: ctx.hex(srcPtr),
      srcCount,
      src,
      rows,
    });

    const glance = (name) => {
      const view = ctx.screen();
      const row = {
        name,
        title: pageTitle(view.texts),
        highlight: view.highlight,
        texts: view.texts,
        error: view.error || null,
      };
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
    ctx.press('ok');
    view = glance('opened');
    if (!String(view.texts || []).includes('AF Target Mode') && !JSON.stringify(view.texts || []).includes('AF Target Mode')) {
      note('nav-miss', {
        label: 'Opened screen did not contain AF Target Mode. No further keys. No trial write.',
        title: view.title,
        highlight: view.highlight,
        texts: view.texts,
        lefts,
        downs,
      });
      throw new Error('AF Button page not reached');
    }
    const shot = ctx.shot('page27');
    note('page27-shot', {
      label: 'One screenshot of the candidate AF Button page. No trial write.',
      texts: shot.texts,
      highlight: shot.highlight,
      file: shot.file,
      frameSha256: shot.frameSha256,
      lefts,
      downs,
    });
    const look = (tag) => { const v = ctx.screen(); const r = { tag, highlight: v.highlight, texts: v.texts, link: afon.getLink(), log: (globalThis.__linkRowLog || []).slice(-4) }; note('row-' + tag, r); return r; };
    const steps = [];
    for (let i = 0; i < 3; i++) { ctx.press('down'); steps.push(look('down-' + (i + 1))); }
    ctx.shot('row-on-link');
    ctx.press('ok'); steps.push(look('ok-open')); ctx.shot('chooser');
    ctx.press('down'); steps.push(look('chooser-down'));
    ctx.press('ok'); steps.push(look('ok-confirm')); ctx.shot('after-confirm');
    ctx.idle(400);
    const ps = afon.persistState();
    const rec = ps.lastRecord ? Uint8Array.from(ps.lastRecord) : null;
    const dec = rec ? codec4.decode(rec) : null;
    note('row-result', { label: 'EMULATOR-ONLY T30 Position Link row result. Role: behaviour.', link: afon.getLink(), persist: ps,
      decoded: dec ? { version: dec.version, link: dec.link } : null, linkLog: globalThis.__linkRowLog || [], qmLog: afon.qmLog() });
    console.log('ROW ' + JSON.stringify({ steps: steps.map((x) => [x.tag, x.highlight, x.link]), link: afon.getLink(), stores: ps.stores, storeOwed: ps.storeOwed, decoded: dec ? { version: dec.version, link: dec.link } : null, linkLog: (globalThis.__linkRowLog || []).length }));
    return;
    writeFileSync(resolve('work/out/page27-obs.json'), JSON.stringify({
      pagePtr: ctx.hex(pagePtr), pageCount, srcPtr: ctx.hex(srcPtr), srcCount, src, rows,
      lefts, downs,
      shot: { texts: shot.texts, highlight: shot.highlight, file: shot.file, frameSha256: shot.frameSha256 },
      highlights, probes,
    }, null, 2) + '\n');
  },
});

if (!result.ok) {
  console.error(result.failed);
  process.exit(1);
}
process.exit(0);
