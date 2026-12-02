// T31 candidate page 27. One emulator session.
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
// The harness imports ../../ref from its real path. That junction is not in this
// checkout. Resolve those specifiers to this workspace ref. The harness files are not modified.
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
      if (url && url.toLowerCase().startsWith(fromUrl.toLowerCase())) return nextResolve(toUrl + url.slice(fromUrl.length), context);
    }
    return nextResolve(specifier, context);
  },
});
const { runZone } = await import(pathToFileURL(resolve(harness, 'session_v5.mjs')).href);
const { installCombined } = await import(pathToFileURL(resolve(harness, 'afon_hooks_v14.mjs')).href);
const { T8_OVERLAY } = await import(pathToFileURL(resolve(harness, 'plan_v15.mjs')).href);
const modelMod = await import(pathToFileURL(resolve('om-emu/emu/src/fw/model.mjs')).href);
const menuMod = await import(pathToFileURL(resolve('om-emu/emu/src/lab/menu.mjs')).href);
if (process.argv.includes('--import-check')) {
  console.log('imports ok');
  process.exit(0);
}

const outDir = resolve('work/out/screens');
const cmdDir = resolve('work/out/cmd');
mkdirSync(outDir, { recursive: true });
mkdirSync(cmdDir, { recursive: true });
appendFileSync(resolve(cmdDir, 'starts.log'), id + ' cand\n');

const LABEL = 'T31 candidate page 27. T8 overlay unchanged. afon_hooks_v14 unchanged. EMULATOR-ONLY. Role: behaviour.';

function rowOf(ctx, addr) {
  const b = Buffer.from(ctx.l.sim.read(addr, 36));
  return {
    addr: ctx.hex(addr),
    id: ctx.hex(b.readUInt32LE(0)),
    kind: b.readUInt16LE(4),
    label: ctx.hex(b.readUInt16LE(6)),
    options: ctx.hex(b.readUInt32LE(12)),
    count: b.readUInt32LE(16),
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
    installCombined(ctx, modelMod, menuMod, {});
    ctx.emit('behaviour', {
      step: 'hooks-installed',
      label: 'EMULATOR-ONLY afon_hooks_v14 installCombined, unchanged. Role: behaviour.',
    });
    const brought = ctx.bringUp();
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
    for (let i = 0; i < (pageCount & 0xffff); i++) rows.push(rowOf(ctx, pagePtr + i * 36));
    const src = [];
    for (let i = 0; i < (srcCount & 0xffff); i++) src.push(ctx.hex(ctx.half(srcPtr + i * 2)));
    note('page-struct', {
      label: 'Passthrough read of the page-27 entry after the candidate redirects. No trial write.',
      pagePtr: ctx.hex(pagePtr),
      pageCount,
      srcPtr: ctx.hex(srcPtr),
      srcCount,
      src,
      rows,
    });

    const snap = (name) => {
      const view = ctx.screen();
      note('screen-' + name, { texts: view.texts, highlight: view.highlight, error: view.error || null });
      return view;
    };
    ctx.press('menu');
    snap('menu');
    for (let i = 0; i < 20; i++) ctx.press('left');
    snap('after-left');
    ctx.press('down');
    snap('down-1');
    ctx.press('down');
    snap('down-2');
    ctx.press('ok');
    const shot = ctx.shot('page27');
    note('page27-shot', {
      texts: shot.texts,
      highlight: shot.highlight,
      file: shot.file,
      frameSha256: shot.frameSha256,
    });
    const highlights = [];
    for (let i = 0; i < 4; i++) {
      ctx.press('down');
      const view = ctx.screen();
      highlights.push({ i, highlight: view.highlight, texts: view.texts });
    }
    note('page27-downs', { highlights });

    const callSaved = (fn) => {
      const saved = ctx.l.sim.registers();
      try { return fn(); }
      finally { ctx.l.sim.reset(saved); }
    };
    const probes = [];
    for (const ui of [0x3d6f, 0x3d70, 0x3d71]) {
      const one = { id: ctx.hex(ui) };
      try {
        one.mapped = ctx.hex(callSaved(() => ctx.l.call(ctx.native(0x60419446), { d0: ui }, null, null, 200000).d0 & 0xffff));
        one.index = callSaved(() => ctx.l.call(ctx.native(0x60419696), { d0: ui }, null, null, 200000).d0 & 0xffff);
        one.value = callSaved(() => ctx.l.call(ctx.native(0x6041931e), { d0: ui }, null, null, 200000).d0 >>> 0);
      } catch (e) {
        one.error = String(e && e.message || e);
      }
      probes.push(one);
    }
    note('ui-probe', {
      label: 'Passthrough getter reads for 0x3D6F, 0x3D70 and 0x3D71. Registers restored. No trial write.',
      probes,
    });
    writeFileSync(resolve('work/out/page27-obs.json'), JSON.stringify({
      pagePtr: ctx.hex(pagePtr), pageCount, srcPtr: ctx.hex(srcPtr), srcCount, src, rows,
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
