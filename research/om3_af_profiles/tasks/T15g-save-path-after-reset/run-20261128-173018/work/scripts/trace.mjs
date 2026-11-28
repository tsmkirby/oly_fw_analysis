// T15g read-only save-path trace. One session per process. Passthrough only.
// --dry imports the harness and builds the three plans. It does not call runZone.
import { createHash } from 'node:crypto';
import { appendFileSync, fsyncSync, mkdirSync, readFileSync, writeFileSync, writeSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const MARKER = '/run-20261128-163354/ref/';
function rewriteRef(url) {
  const lower = url.toLowerCase();
  const i = lower.indexOf(MARKER);
  if (i < 0) return null;
  const rest = decodeURIComponent(url.slice(i + MARKER.length));
  return pathToFileURL(resolve('ref', rest)).href;
}
registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('file:')) && context.parentURL) {
      let url = null;
      try { url = new URL(specifier, context.parentURL).href; } catch { url = null; }
      if (url) {
        const rewritten = rewriteRef(url);
        if (rewritten) return nextResolve(rewritten, context);
      }
    }
    return nextResolve(specifier, context);
  },
});

const SEED_PATH = 'ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/out/t15r6-identity/nvram-p-a-save.json';
process.env.OM_EMU_MODEL = 'E147';
process.env.OM_EMU_NVRAM = 'off';

const dry = process.argv.includes('--dry');
const which = process.argv[2];
const CAP = { pao: '01', pk2: '02', pas: '03', trial: '04' };
const capId = dry ? '00' : CAP[which];
const capCmd = dry ? 'node26 work/scripts/trace.mjs --dry' : 'node26 work/scripts/trace.mjs ' + which;

function stdout(s) {
  writeSync(1, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* before the directory exists */ }
}
function stderr(s) {
  writeSync(2, s);
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* before the directory exists */ }
}

mkdirSync(resolve('work/out/cmd'), { recursive: true });
if (!capId) {
  stderr('usage: node26 work/scripts/trace.mjs --dry\n       node26 work/scripts/trace.mjs pao|pk2|pas|trial\n');
  process.exit(2);
}
writeFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), '');
writeFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), '');
const origLog = console.log;
const origErr = console.error;
console.log = (...args) => {
  const s = args.map((x) => (typeof x === 'string' ? x : String(x))).join(' ') + '\n';
  try { appendFileSync(resolve('work/out/cmd', capId + '-stdout.txt'), s); } catch { /* closed */ }
  origLog(...args);
};
console.error = (...args) => {
  const s = args.map((x) => (typeof x === 'string' ? x : String(x))).join(' ') + '\n';
  try { appendFileSync(resolve('work/out/cmd', capId + '-stderr.txt'), s); } catch { /* closed */ }
  origErr(...args);
};

function scriptExit(code) {
  mkdirSync(resolve('work/out/cmd'), { recursive: true });
  writeFileSync(resolve('work/out/cmd', capId + '-command.txt'), capCmd + '\n');
  writeFileSync(resolve('work/out/cmd', capId + '-script-exit.txt'), String(code) + '\n');
  try { fsyncSync(1); } catch { /* a pipe may refuse fsync */ }
  try { fsyncSync(2); } catch { /* a pipe may refuse fsync */ }
  process.exit(code);
}

const HARNESS = resolve('ref/tasks/T15-afon-persistence-stage/run-20261128-163354/work/harness');
const href = (f) => pathToFileURL(join(HARNESS, f)).href;

let PLAN;
let T15_CLOCK;
let T8_OVERLAY;
let runZone;
let driveSession;
let pageTitle;
try {
  ({ PLAN, T15_CLOCK, T8_OVERLAY } = await import(href('plan_v11.mjs')));
  ({ runZone } = await import(href('session_v4.mjs')));
  ({ driveSession } = await import(href('real_v19.mjs')));
  ({ pageTitle } = await import(pathToFileURL(resolve('ref/analysis/button-af/readiness/t5-afon-button-handoff/scripts/observe_c1.mjs')).href));
} catch (e) {
  stderr(String(e && e.stack || e) + '\n');
  scriptExit(1);
}

function docSha(doc) {
  return createHash('sha256').update(JSON.stringify(doc)).digest('hex');
}
function loadSeed() {
  const doc = JSON.parse(readFileSync(resolve(SEED_PATH), 'utf8'));
  return { doc, sha: docSha(doc) };
}
function untilId(ops, id) {
  const i = ops.findIndex((op) => op.id === id);
  if (i < 0) throw new Error('missing ' + id);
  return ops.slice(0, i + 1);
}
function fromTo(ops, first, last) {
  const a = ops.findIndex((op) => op.id === first);
  const b = ops.findIndex((op) => op.id === last);
  if (a < 0 || b < a) throw new Error('range ' + first + '..' + last);
  return ops.slice(a, b + 1);
}
function navAfterCp1(ops, prefix) {
  return fromTo(ops, prefix + '-sv-nav0-down', prefix + '-sv-cp4');
}

const seed = loadSeed();
const open = PLAN.sessions['p-a-open'];
const k2 = PLAN.sessions['p-k2-save'];
const save = PLAN.sessions['p-a-save'];

function specOf(session, id, ops, seeded) {
  return {
    id, kind: session.kind, role: session.role, hooks: !!session.hooks, overlay: session.overlay,
    image: session.image, help: !!session.help, rowLabel: !!session.rowLabel, writerCalls: session.writerCalls ?? null,
    persist: true, clock: T15_CLOCK, explanation: session.explanation, change: session.change,
    seed: seeded ? seed.doc : null, ops,
  };
}

const plans = {
  pao: specOf(open, 't15g-pao', [
    ...untilId(open.ops, 'pao-rs-af-up'),
    ...fromTo(open.ops, 'pao-sv-menu-down', 'pao-sv-cp4'),
  ], true),
  pk2: specOf(k2, 't15g-pk2', untilId(k2.ops, 'pk2-sv-cp4'), false),
  pas: specOf(save, 't15g-pas', untilId(save.ops, 'pas-sv-cp4'), false),
  trial: specOf(open, 't15g-trial', [
    ...untilId(open.ops, 'pao-rs-af-up'),
    ...fromTo(open.ops, 'pao-sv-menu-down', 'pao-sv-menu-up'),
  ], true),
};
plans.trial.nav = navAfterCp1(open.ops, 'pao');

if (dry) {
  if (!T8_OVERLAY || !readFileSync(resolve(T8_OVERLAY))) {
    stderr('overlay missing\n');
    scriptExit(1);
  }
  stdout('seed-sha ' + seed.sha + '\n');
  stdout('seed-bytes ' + JSON.stringify(seed.doc).length + '\n');
  for (const key of ['pao', 'pk2', 'pas', 'trial']) {
    const spec = plans[key];
    stdout(key + ' ops ' + spec.ops.length + ' hooks ' + spec.hooks + ' image ' + spec.image
      + ' help ' + spec.help + ' rowLabel ' + spec.rowLabel + ' seeded ' + !!spec.seed + '\n');
    stdout(spec.ops.map((op) => op.id).join(',') + '\n');
  }
  const cp = plans.pao.ops.filter((op) => op.id.startsWith('pao-sv-'));
  const left = cp.filter((op) => op.id.includes('-sv-left') && op.dir === 'up');
  if (left.length !== 20) {
    stderr('left ups ' + left.length + '\n');
    scriptExit(1);
  }
  if (plans.pao.ops.at(-1).id !== 'pao-sv-cp4' || plans.pk2.ops.at(-1).id !== 'pk2-sv-cp4' || plans.pas.ops.at(-1).id !== 'pas-sv-cp4') {
    stderr('plan does not end at cp4\n');
    scriptExit(1);
  }
  stdout('dry ok\n');
  scriptExit(0);
}

const spec = plans[which];
const outDir = resolve('work/out', which);
mkdirSync(outDir, { recursive: true });
const screenPath = join(outDir, 'screens.jsonl');
const opPath = join(outDir, 'ops.jsonl');
writeFileSync(screenPath, '');
writeFileSync(opPath, '');

function memoryIdsOf(menuMod) {
  const ids = menuMod.MENU_MEMORY || [];
  return { tab: ids[0], page: ids[1] };
}
function hashMirror(ctx, addr, size) {
  const bytes = ctx.l.sim.read(addr >>> 0, size);
  return createHash('sha256').update(Buffer.from(bytes)).digest('hex');
}
function readSetting(ctx, getter, id) {
  const saved = ctx.l.sim.registers();
  try {
    return ctx.l.call(getter, { d0: id }, null, null, 200000).d0 | 0;
  } catch (e) {
    return { error: String(e && e.message || e).split('\n')[0] };
  } finally {
    try { ctx.l.sim.reset(saved); } catch { /* sim already dead */ }
  }
}
function menuHits(ctx, ids) {
  const log = ctx.l.settings_log || [];
  const hits = [];
  for (let i = 0; i < log.length; i++) {
    const e = log[i];
    if (ids.has(e[0])) hits.push({ i, sid: e[0], value: e[1], kind: e[2] });
  }
  return { len: log.length, hits: hits.slice(-8) };
}
function briefResult(r) {
  if (r == null || typeof r !== 'object') return r ?? null;
  const out = {};
  for (const k of ['row', 'found', 'presses', 'skipped', 'decoded']) if (k in r) out[k] = r[k];
  return out;
}

let MenuWalk;
let screenTexts;
let settingGetter;
let mirrors;
let menuIds;

async function loadObservers() {
  const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
  const walkMod = await use('src/lab/menuwalk.mjs');
  const menuMod = await use('src/lab/menu.mjs');
  const modelMod = await use('src/fw/model.mjs');
  MenuWalk = walkMod.MenuWalk;
  screenTexts = walkMod.screenTexts;
  settingGetter = modelMod.A(0x503c49ab);
  mirrors = menuMod.STORE_MIRRORS;
  menuIds = memoryIdsOf(menuMod);
}

function classify(ctx) {
  const guiBefore = ctx.s.screen();
  const view = ctx.screen();
  const guiAfter = ctx.s.screen();
  const texts = view.texts || [];
  let lists = [];
  let listError = null;
  if (view.frame) {
    try {
      const drawn = screenTexts(ctx.l.draw_log, [view.frame[0], view.frame[1]]);
      const scr = { frame: view.frame, texts: drawn };
      const walker = new MenuWalk({ press() {}, frame() { return view.frame; }, draws() { return ctx.l.draw_log; } });
      const seen = new Set();
      for (const t of drawn) {
        try {
          const listed = walker.list(scr, t);
          const sig = listed.rows.map((r) => r.text + '@' + r.box[0] + ',' + r.box[1]).join('|');
          if (seen.has(sig)) continue;
          seen.add(sig);
          lists.push({
            x: listed.rows[0].box[0],
            y: listed.rows[0].box[1],
            n: listed.rows.length,
            cursor: listed.cursor,
            cursorText: listed.cursor == null ? null : listed.rows[listed.cursor].text,
            rows: listed.rows.map((r) => r.text),
          });
        } catch { /* this text is not a list */ }
      }
    } catch (e) {
      listError = String(e && e.message || e).split('\n')[0];
    }
  }
  const cursors = lists.filter((l) => l.cursor != null);
  let place = 'none';
  let cursorText = null;
  let cursorX = null;
  if (guiAfter !== 'menu') place = guiAfter;
  else if (!cursors.length) {
    place = 'tab-column';
  } else {
    const pageish = cursors.filter((l) => l.x >= 160);
    const tabbish = cursors.filter((l) => l.x < 160);
    const pick = (l) => { cursorText = l.cursorText; cursorX = l.x; };
    if (pageish.length && !tabbish.length) { place = 'page-row'; pick(pageish[0]); }
    else if (tabbish.length && !pageish.length) { place = 'tab-column'; pick(tabbish[0]); }
    else if (pageish.length && tabbish.length) { place = 'both'; pick(pageish[0]); }
    else { place = 'page-row'; pick(cursors[0]); }
  }
  return {
    guiBefore, guiAfter, title: pageTitle(texts), highlight: view.highlight || null, texts,
    place, cursorText, cursorX, lists, screenError: view.error || null, listError,
  };
}

function sampleMemory(ctx) {
  const ids = new Set([menuIds.tab, menuIds.page]);
  const mirrorsOut = {};
  for (const [name, spec] of Object.entries(mirrors)) {
    mirrorsOut[name] = { addr: spec[0] >>> 0, bytes: spec[1], sha256: hashMirror(ctx, spec[0], spec[1]) };
  }
  return {
    tabId: menuIds.tab,
    pageId: menuIds.page,
    tab: readSetting(ctx, settingGetter, menuIds.tab),
    page: readSetting(ctx, settingGetter, menuIds.page),
    firmwareReads: menuHits(ctx, ids),
    mirrors: mirrorsOut,
    saves: (ctx.saveEvents || []).map((e) => ({ store: e.store, posted: e.posted, status: e.status })),
  };
}

function wantScreen(id) {
  return id.includes('-sv-');
}
function wantMemory(id) {
  return id.includes('-sv-') || id.endsWith('-load') || id.endsWith('-presave') || id.endsWith('-live')
    || id.endsWith('-rs-yes') || id.endsWith('-rs-back') || id.endsWith('-rs-af-up');
}

async function emuEnv(dir) {
  const use = (p) => import(pathToFileURL(resolve('om-emu', 'emu', p)).href);
  const modelMod = await use('src/fw/model.mjs');
  const menuMod = await use('src/lab/menu.mjs');
  const display = await use('src/lab/display.mjs');
  const png = await use('checks/lib/png.mjs');
  const vscMod = await use('src/dev/vsc.mjs');
  const c1 = await use('src/dev/vsccompose.mjs');
  const c2 = await use('src/dev/vsccompose2.mjs');
  const board = await use('src/fw/board.mjs');
  const passive = { compose: c1.compose, compose2: c2.compose2, kind: board.BOARD.vsc.kind, DEVICE: display.DEVICE, D: vscMod.D };
  return {
    modelMod, menuMod, wordsToRgb: display.words_to_rgb, writePng: png.write_png, passive,
    outDir: dir, refs: { idlePeriodMs: 1, boundMs: 1, display: {} }, presence: () => ({ ok: true, problems: [] }),
  };
}

await loadObservers();
stdout('session ' + which + ' ops ' + spec.ops.length + ' hooks ' + spec.hooks + ' image ' + spec.image
  + ' tab ' + menuIds.tab + ' page ' + menuIds.page + '\n');

const t0 = Date.now();
let result;
let failedOp = null;
try {
  result = await runZone({
    checkout: 'om-emu',
    outDir,
    outPath: join(outDir, 'session.jsonl'),
    tag: spec.id,
    candidate: spec.image === 'candidate',
    help: spec.help,
    rowLabel: spec.rowLabel,
    fatalShots: true,
    overlayCsv: spec.overlay,
    explanation: spec.explanation,
    change: spec.change,
    nvramSeed: spec.seed,
    clock: spec.clock,
    saveWitness: true,
    async drive(ctx) {
      const env = await emuEnv(outDir);
      await driveSession(ctx, spec, async ({ gate, observe }) => {
        let n = 0;
        for (const op of spec.ops) {
          n += 1;
          if (op.refreshBefore && spec.hooks) observe.hooksRefresh();
          let performed = null;
          let error = null;
          try { performed = await gate.perform(op, op.value); }
          catch (e) { error = String(e && e.stack || e); }
          if (op.refreshAfter && spec.hooks) observe.hooksRefresh();
          const row = {
            n, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null,
            error: error ? error.split('\n')[0] : null,
            result: performed ? briefResult(performed.result) : null,
            t: ctx.l.lab_time(),
          };
          if (wantMemory(op.id) && !error) {
            try { row.memory = sampleMemory(ctx); }
            catch (e) { row.memoryError = String(e && e.message || e).split('\n')[0]; }
          }
          appendFileSync(opPath, JSON.stringify(row) + '\n');
          if (wantScreen(op.id) && !error) {
            let screen = null;
            let screenError = null;
            try { screen = classify(ctx); }
            catch (e) { screenError = String(e && e.message || e).split('\n')[0]; }
            appendFileSync(screenPath, JSON.stringify({
              n, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null,
              t: ctx.l.lab_time(), screen, screenError, memory: row.memory || null,
            }) + '\n');
            stdout('screen ' + op.id + ' ' + (screen && screen.title) + ' ' + (screen && screen.place)
              + ' hl ' + (screen && screen.highlight) + '\n');
          } else {
            stdout('op ' + n + ' ' + op.id + (error ? ' ERR' : '') + '\n');
          }
          if (error) {
            failedOp = op.id;
            throw new Error(error);
          }
        }
        if (which === 'trial') {
          const stopTitle = '2.AF';
          let reached = null;
          for (let i = 0; i < 40; i++) {
            const view = classify(ctx);
            appendFileSync(screenPath, JSON.stringify({
              n: 'seek-' + i + '-before', op: 'trial-seek', press: i, phase: 'before',
              t: ctx.l.lab_time(), screen: view, memory: sampleMemory(ctx),
            }) + '\n');
            stdout('seek before ' + i + ' ' + view.title + ' ' + view.place + ' hl ' + view.highlight + '\n');
            if (view.title === stopTitle) { reached = i; break; }
            for (const dir of ['down', 'up']) {
              const op = { id: 'trial-left' + i + '-' + dir, action: 'key', key: 'left', dir, idleMs: dir === 'down' ? 80 : 450 };
              let performed = null;
              let error = null;
              try { performed = await gate.perform(op, op.value); }
              catch (e) { error = String(e && e.stack || e); }
              appendFileSync(opPath, JSON.stringify({
                n: op.id, op: op.id, action: 'key', key: 'left', dir, error: error ? error.split('\n')[0] : null,
                result: performed ? briefResult(performed.result) : null, t: ctx.l.lab_time(),
              }) + '\n');
              if (error) {
                failedOp = op.id;
                throw new Error(error);
              }
            }
          }
          if (reached == null) throw new Error('trial seek did not reach ' + stopTitle);
          stdout('seek reached ' + stopTitle + ' at lefts ' + reached + '\n');
          for (const op of spec.nav) {
            if (op.refreshBefore && spec.hooks) observe.hooksRefresh();
            let performed = null;
            let error = null;
            try { performed = await gate.perform(op, op.value); }
            catch (e) { error = String(e && e.stack || e); }
            if (op.refreshAfter && spec.hooks) observe.hooksRefresh();
            let screen = null;
            if (!error) {
              try { screen = classify(ctx); } catch (e) { screen = { screenError: String(e && e.message || e).split('\n')[0] }; }
            }
            const memory = !error ? sampleMemory(ctx) : null;
            appendFileSync(opPath, JSON.stringify({
              n: op.id, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null,
              error: error ? error.split('\n')[0] : null, result: performed ? briefResult(performed.result) : null,
              t: ctx.l.lab_time(),
            }) + '\n');
            appendFileSync(screenPath, JSON.stringify({
              n: op.id, op: op.id, action: op.action, key: op.key || null, dir: op.dir || null,
              t: ctx.l.lab_time(), screen, memory,
            }) + '\n');
            stdout('nav ' + op.id + ' ' + (screen && screen.title) + ' ' + (screen && screen.place) + ' hl ' + (screen && screen.highlight) + '\n');
            if (error) {
              failedOp = op.id;
              throw new Error(error);
            }
          }
        }
      }, env);
    },
  });
} catch (e) {
  result = { ok: false, failed: String(e && e.stack || e) };
  stderr(result.failed + '\n');
}
const summary = {
  which, ok: !!(result && result.ok) && !failedOp,
  failed: failedOp || (result && result.failed) || null,
  ms: Date.now() - t0,
  hooks: spec.hooks, image: spec.image, ops: spec.ops.length,
  seed: !!spec.seed, tabId: menuIds.tab, pageId: menuIds.page,
};
writeFileSync(join(outDir, 'summary.json'), JSON.stringify(summary, null, 2) + '\n');
stdout(JSON.stringify({ which, ok: summary.ok, ms: summary.ms, failed: summary.failed }) + '\n');
scriptExit(summary.ok ? 0 : 1);
