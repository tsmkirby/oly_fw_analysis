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
      if (url && url.toLowerCase().endsWith('/afon_hooks_v14.mjs')) return nextResolve('file:///C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/v29/afon_hooks_v15.mjs', context);
      if (url && url.toLowerCase().startsWith(fromUrl.toLowerCase())) return nextResolve(toUrl + url.slice(fromUrl.length), context);
    }
    return nextResolve(specifier, context);
  },
});
const { runZone } = await import('file:///C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/v29/session_v6.mjs');
const codec4 = await import('file:///C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/v29/codec_v4.mjs');
const { installCombined, writeMirrorBytes } = await import(pathToFileURL(resolve(harness, 'afon_hooks_v14.mjs')).href);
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
  linkRow: true,
  linkText: process.env.QM_TEXT === '0' ? undefined : { label: 'AF-ON Position Link', help: 'Use the AF target position for AF-ON.\r\nAF-ON keeps its own target mode.' },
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
    const afon = installCombined(ctx, modelMod, menuMod, { testHooks: true });
    ctx.bindAfon(afon);
    ctx.emit('behaviour', {
      step: 'hooks-installed',
      label: 'EMULATOR-ONLY afon_hooks_v14 installCombined, unchanged. Role: behaviour.',
    });
    const brought = ctx.bringUp();
    let armed = null; try { armed = afon.load(); } catch (e) { armed = { error: String(e && e.message || e) }; }
    if (process.env.QM_SEED === '1') {
      const m = new Array(71).fill(0xff); const put = (o, v) => { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; };
      m[0] = 1; m[2] = 1; m[4] = 1; put(0x0a, 400); put(0x0e, 400); put(0x12, 400); m[0x08] = 0; m[0x20] = 0; put(0x22, 400);
      for (let i = 0; i < 10; i++) m[0x16 + i] = [1, 1, 5, 7, 1, 3, 9, 11, 15, 33][i];
      for (let i = 0; i < 8; i++) m[0x37 + i] = [5, 8, 1, 2, 3, 4, 4, 1][i];
      m[0x3f] = 1; m[0x24] = 2;
      writeMirrorBytes(ctx, m);
      note('seed', { label: 'EMULATOR-ONLY T30 trial write: a valid AF-ON profile in the mirror (Single 400; T10 profile A dims and steps), so the link has a record to ride on. Role: test setup.' });
    }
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
    const pages = [];
    let found = null;
    const trace = [];
    for (let i = 0; i < 37; i++) ctx.press('left');
    view = glance('L37'); trace.push(['L37', view.title, view.highlight]);
    for (let d = 0; d < 12 && !String(view.highlight || '').includes('Eye Sensor Settings'); d++) { ctx.press('down'); view = glance('e' + d); trace.push(['down', view.highlight]); }
    ctx.press('ok'); view = glance('eye-open'); trace.push(['ok', view.title, view.highlight, view.texts]);
    for (let d = 0; d < 8 && !String(view.highlight || '').includes('EVF Auto Switch'); d++) { ctx.press('down'); view = glance('v' + d); trace.push(['down', view.highlight]); }
    if (String(view.highlight || '').includes('EVF Auto Switch')) found = { highlight: view.highlight, texts: view.texts };
    console.log('TRACE ' + JSON.stringify(trace));
    console.log('EVFPAGE ' + JSON.stringify(found));
    if (found) {
      ctx.press('ok'); view = glance('evf-open'); ctx.shot('evf-chooser');
      console.log('EVFOPEN ' + JSON.stringify({ texts: view.texts, highlight: view.highlight }));
      ctx.press('menu'); view = glance('evf-back');
    }
    console.log('PAGES ' + JSON.stringify(pages));
  },
});

if (!result.ok) {
  console.error(result.failed);
  process.exit(1);
}
process.exit(0);
