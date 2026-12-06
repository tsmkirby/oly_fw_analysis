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
    const look = (tag) => { const v = ctx.screen(); const r = { tag, highlight: v.highlight, texts: v.texts, link: afon.getLink(), log: ctx.linkRowLog().slice(-4) }; note('row-' + tag, r); return r; };
    const steps = [];
    for (let i = 0; i < 3; i++) { ctx.press('down'); steps.push(look('down-' + (i + 1))); }
    ctx.shot('row-on-link');
    const P={cmp:0,hits:[],widget:[],ctor42:0,ctor54:0,lookup:[]};
    ctx.l.observe(ctx.native(0x6124f4e5),(_l,r)=>{P.lookup.push([(r.d0>>>0).toString(16),(r.d1>>>0).toString(16)]);},'p-lookup');
    ctx.l.observe(ctx.native(0x6124f523),(_l,r)=>{P.cmp++;const v=r.d0>>>0;if(v===0x1e6||v===0x20a)P.hits.push([v.toString(16),P.cmp]);},'p-cmp');
    ctx.l.observe(ctx.native(0x611c7718),(_l,r)=>{P.widget.push((r.d0>>>0).toString(16));},'p-widget');
    ctx.l.observe(ctx.native(0x611f7ee1),()=>{P.ctor42++;},'p-42');ctx.l.observe(ctx.native(0x61205433),()=>{P.ctor54++;},'p-54');
    const scan=(lo,hi)=>{const b=Buffer.from(ctx.l.sim.read(lo,hi-lo));const runs=[];let st=-1,cur=-1;for(let i=0;i<b.length;i++){const v=b[i]===0xa5?1:(b[i]===0xff?2:0);if(v!==cur){if(cur>=0)runs.push([(lo+st).toString(16),i-st,cur===1?'a5':cur===2?'ff':'data']);st=i;cur=v;}}runs.push([(lo+st).toString(16),b.length-st,cur===1?'a5':cur===2?'ff':'data']);return runs.filter(r=>r[1]>=16).slice(0,40);};
    console.log('SCAN '+JSON.stringify(scan(0x60320000,0x60323000)));
    const rec417=Buffer.from(ctx.l.sim.read(0x60320000+417*24,24)).toString('hex');const rec416=Buffer.from(ctx.l.sim.read(0x60320000+416*24,24)).toString('hex');
    const sl0 = ctx.stringLog().length;
    ctx.press('ok'); steps.push(look('ok-open')); ctx.shot('chooser');
    { const ids=[...new Set(ctx.stringLog().slice(sl0))]; const out=[]; for (const id of ids) { try { const saved=ctx.l.sim.registers(); let p; try { const rr=ctx.l.call(ctx.native(0x610f56a6),{d0:id},null,null,200000); p=(rr.a0>>>0)||(rr.d0>>>0); } finally { ctx.l.sim.reset(saved); } let t=''; for(let i=0;i<60;i++){ const c=ctx.l.sim.read(p+2*i,2); const v=c[0]|(c[1]<<8); if(!v)break; t+=String.fromCharCode(v);} out.push([id.toString(16),t]); } catch(e){ out.push([id.toString(16),'ERR '+String(e&&e.message||e).slice(0,60)]); } } console.log('OPENIDS '+JSON.stringify(out)); }
    note('probe',{P,rec416,rec417});console.log('PROBE '+JSON.stringify({P,rec416,rec417}));
    ctx.press('right'); steps.push(look('chooser-right')); ctx.shot('chooser-on');
    ctx.press('ok'); steps.push(look('ok-confirm')); ctx.shot('after-confirm');
    { const dec=()=>{const p=afon.persistState();const r=p.lastRecord?codec4.decode(Uint8Array.from(p.lastRecord)):null;return r?r.link:null;};
      const L=(t)=>{const r=look(t);console.log('CYC '+JSON.stringify([t,r.highlight,afon.getLink(),dec(),afon.persistState().stores]));};
      ctx.idle(300); L('after-on');
      ctx.press('ok'); L('reopen1'); ctx.shot('reopen1');
      ctx.press('left'); L('left'); ctx.shot('reopen1-left');
      ctx.press('ok'); L('ok-off'); ctx.idle(300); L('after-off');
      ctx.press('ok'); L('reopen2'); ctx.shot('reopen2');
      ctx.press('menu'); L('cancel'); }
    ctx.idle(400);
    afon.forgetLinkForTest(); const linkForgotten = afon.getLink(); let reload = null; try { reload = afon.load(); } catch (e) { reload = { error: String(e && e.message || e) }; }
    const linkAfterReload = afon.getLink(); note('reload', { label: 'EMULATOR-ONLY T30 test: RAM link cleared without a store, then load() from the stored record. Role: test.', linkForgotten, linkAfterReload, reload: reload && reload.error ? reload : !!reload });
    console.log('RELOAD ' + JSON.stringify({ linkForgotten, linkAfterReload }));
    const ps = afon.persistState();
    const rec = ps.lastRecord ? Uint8Array.from(ps.lastRecord) : null;
    const dec = rec ? codec4.decode(rec) : null;
    note('row-result', { label: 'EMULATOR-ONLY T30 Position Link row result. Role: behaviour.', link: afon.getLink(), persist: ps,
      decoded: dec ? { version: dec.version, link: dec.link } : null, linkLog: ctx.linkRowLog(), qmLog: afon.qmLog() });
    console.log('STRINGS ' + JSON.stringify([...new Set(ctx.stringLog().map((x) => x.toString(16)))]));
    console.log('TITLELOG ' + JSON.stringify(ctx.titleLog ? ctx.titleLog() : null));
    console.log('ROW ' + JSON.stringify({ steps: steps.map((x) => [x.tag, x.highlight, x.link]), link: afon.getLink(), stores: ps.stores, storeOwed: ps.storeOwed, decoded: dec ? { version: dec.version, link: dec.link } : null, linkLog: ctx.linkRowLog().length }));
    if (process.env.QM_QMSAVE === '1') {
      for (let n = 0; n < 5 && ctx.s.screen() !== 'shooting'; n++) ctx.press('menu');
      if (process.env.QM_LINKOFF === '1') { afon.setLink(false); ctx.idle(200); ctx.press('menu'); for (let n = 0; n < 3 && ctx.s.screen() !== 'shooting'; n++) ctx.press('menu'); }
      const before = afon.persistState();
      ctx.key('afon', 'down'); ctx.idle(250);
      ctx.press('right');
      ctx.key('afon', 'up'); ctx.idle(450);
      const after = afon.persistState();
      const dec2 = after.lastRecord ? codec4.decode(Uint8Array.from(after.lastRecord)) : null;
      let reloaded = null; try { reloaded = afon.load(); } catch (e) { reloaded = { error: String(e && e.message || e) }; }
      const res = { screen: ctx.s.screen(), storesBefore: before.stores, storesAfter: after.stores,
        stored: dec2 ? { version: dec2.version, link: dec2.link, landscape: dec2.position.landscape } : null,
        reloaded: reloaded && !reloaded.error ? { landscape: reloaded.position.landscape, link: reloaded.link } : reloaded,
        qm: afon.qmLog().filter((x) => x.event === 'move' || x.event === 'move-linked' || x.event === 'mode-skip').slice(-4) };
      note('qm-save', { label: 'EMULATOR-ONLY T30 test: a quick move with persistence armed, then a reload. Role: test.', ...res });
      console.log('QMSAVE ' + JSON.stringify(res));
    }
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
