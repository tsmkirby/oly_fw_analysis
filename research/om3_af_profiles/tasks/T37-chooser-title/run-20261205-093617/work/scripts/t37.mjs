// T37: one passthrough observation of the Position Link chooser title.
// The copied session_v6.mjs still builds the link row and still rewrites the private
// face record's title array. This driver adds observe() hooks only, and a stub
// getLink/setLink so the row's existing getter does not throw. No trial write.
import { appendFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const id = process.argv[2];
if (!id) throw new Error('usage: node26 work/scripts/t37.mjs <id>');
process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const { runZone } = await import(pathToFileURL(resolve('work/scripts/session_v6.mjs')).href);

const outDir = resolve('work/out/session');
const cmdDir = resolve('work/out/cmd');
mkdirSync(outDir, { recursive: true });
mkdirSync(cmdDir, { recursive: true });
appendFileSync(resolve(cmdDir, 'starts.log'), id + ' observe\n');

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

const copyLoads = [];
const idLoads = [];
const paints = [];

const result = await runZone({
  checkout: 'om-emu',
  outDir,
  outPath: resolve(outDir, 'session-' + id + '.jsonl'),
  tag: 'title-' + id,
  candidate: true,
  help: true,
  rowLabel: true,
  linkRow: true,
  linkText: { label: 'AF-ON Position Link', help: 'Use the AF target position for AF-ON.\r\nAF-ON keeps its own target mode.' },
  fatalShots: true,
  explanation: 'T37 passthrough observation of the link-row chooser title. The copied session still rewrites the private face title array. Observers do not change returns.',
  change: 'Passthrough observers on the title-pointer store, the kind-4 id load, and the painter call. Stub getLink/setLink only.',
  async drive(ctx) {
    const note = (step, extra) => ctx.emit('observe', { step, ...extra });
    ctx.bindAfon({
      getLink() { return false; },
      setLink() { return 0; },
    });
    note('stub', {
      label: 'Test setup. getLink returns false and setLink returns 0 so the copied link-row getter does not throw. No setting is written.',
    });

    const brought = ctx.bringUp();
    note('bring-up', { label: 'v29 session bring-up. Role: test setup.', brought });
    ctx.s.switch_input('lever', 1);
    ctx.s.camapp.pump();
    ctx.idle(400);
    const { A } = await import(pathToFileURL(resolve('om-emu/emu/src/fw/model.mjs')).href);
    const argument = ctx.l.call(ctx.native(0x604050e5), { d0: 289, d1: 0 }, null, null, 200000).d0 >>> 0;
    const api = A(0x50ac4afe);
    ctx.l.call(api, { d0: 289, d1: argument }, null, null, 200000);
    ctx.l.call(api, { d0: 1712, d1: 0 }, null, null, 200000);
    ctx.idle(300);
    note('s-af', { label: 'S-AF through the public focus API. Role: test setup.', argument: ctx.hex(argument) });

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
    ctx.press('ok');
    view = glance('opened');
    const joined = JSON.stringify(view.texts || []);
    if (!joined.includes('AF Target Mode') && !joined.includes('Position Link')) {
      note('nav-miss', { label: 'AF Button page not reached.', title: view.title, highlight: view.highlight, texts: view.texts, lefts, downs });
      throw new Error('AF Button page not reached');
    }
    for (let i = 0; i < 3; i++) ctx.press('down');
    view = glance('on-link');
    ctx.shot('row');

    const u16 = (addr) => ctx.half(addr) & 0xffff;
    const u32 = (addr) => ctx.word(addr) >>> 0;
    note('observers', {
      label: 'Passthrough observers installed after the link row is highlighted, before OK. They record and then run the instruction. Returns are not changed.',
      sites: ['0x611f7f6a', '0x611c7856', '0x610e1cad'],
    });
    ctx.l.observe(ctx.native(0x611f7f6a), (_lab, r) => {
      if (copyLoads.length >= 6) return;
      const a2 = r.a2 >>> 0;
      const d0 = r.d0 >>> 0;
      const a1 = r.a1 >>> 0;
      const object = (a1 - 0x24) >>> 0;
      let facePtr = null, parent = null, ui = null, err = null;
      try {
        facePtr = u32(object + 0xdb8);
        parent = u32(object + 0x998);
        ui = u16(parent + 0x54);
      } catch (e) { err = String(e && e.message || e); }
      let titleKind = null, titleId = null;
      try { titleKind = u16(d0); titleId = u16(d0 + 2); } catch (e) { err = err || String(e && e.message || e); }
      let privatePtr = null, privateId = null;
      try {
        privatePtr = u32(0x6032283c + 4);
        privateId = u16(privatePtr + 2);
      } catch (e) { err = err || String(e && e.message || e); }
      copyLoads.push({
        a2, d0, a1, object, facePtr, parent, ui,
        atA2plus4: u32(a2 + 4), titleKind, titleId, privatePtr, privateId, err,
      });
    }, 'obs-title-copy');
    ctx.l.observe(ctx.native(0x611c7856), (_lab, r) => {
      if (idLoads.length >= 12) return;
      const a2 = r.a2 >>> 0;
      let idHalf = null;
      try { idHalf = u16(a2 + 2); } catch { return; }
      if (idHalf !== 0x0cac) return;
      idLoads.push({ a2, idHalf, kind: u16(a2), caller: r.mdr >>> 0 });
    }, 'obs-title-id');
    ctx.l.observe(ctx.native(0x610e1cad), (_lab, r) => {
      if (paints.length >= 12) return;
      const sid = r.d0 & 0xffff;
      if (sid !== 0x0cac) return;
      const widget = r.a0 >>> 0;
      let at82 = null;
      try { at82 = u16(widget + 0x82); } catch { at82 = null; }
      paints.push({ widget, d0: sid, at82, caller: r.mdr >>> 0 });
    }, 'obs-title-paint');

    const titlesBefore = ctx.titleLog().length;
    ctx.press('ok');
    view = glance('chooser');
    const shot = ctx.shot('chooser');
    const titles = ctx.titleLog();
    note('title-obs', {
      label: 'Registers at the title-pointer store, the id halfword load, and the painter call, plus GetString callers for 0x0cac.',
      copyLoads, idLoads, paints,
      titlesBefore,
      titlesAfter: titles,
      chooserTexts: view.texts,
      shot: shot && shot.file,
    });
    console.log('TITLE-SUMMARY ' + JSON.stringify({
      copyLoads, idLoads, paints,
      newTitles: titles.slice(titlesBefore),
      allTitles: titles,
      texts: view.texts,
      highlight: view.highlight,
    }));
  },
});

if (!result.ok) {
  console.error(result.failed || result);
  process.exit(1);
}
process.exit(0);
