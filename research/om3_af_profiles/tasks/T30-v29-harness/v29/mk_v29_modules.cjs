// T35 A3 (Opus): derive afon_hooks_v15.mjs and session_v6.mjs (explicit wiring) from the dev modules. Scratch output.
const fs = require('fs');
const Q = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/';
const OUT = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/v29/';
fs.mkdirSync(OUT, { recursive: true });
const mk = (src, edits) => {
  let s = fs.readFileSync(Q + src, 'utf8');
  for (const [a, b, all] of edits) {
    const n = s.split(a).length - 1;
    if (all ? n < 1 : n !== 1) throw new Error(src + ': anchor x' + n + ': ' + a.slice(0, 80));
    s = all ? s.split(a).join(b) : s.replace(a, b);
  }
  return s;
};
// ---- afon_hooks_v15.mjs
let h = mk('afon_hooks_qm.mjs', [
  ["link: Reflect.get(globalThis, 'process')?.env?.QM_LINK === '1', cache: null };", "link: !!opts.link, cache: null };"],
  ["    // test only: drop the RAM link without a store, to show a later load() restores it from the record\n    forgetLinkForTest: () => { qm.link = false; qm.cache = null; },",
   "    // test only (opts.testHooks): drop the RAM link without a store, to show a later load() restores it from the record\n    ...(opts.testHooks ? { forgetLinkForTest: () => { qm.link = false; qm.cache = null; } } : {}),"],
  ["(codec v3)", "(codec v4)", true],
  ["(codec v3;", "(codec v4;", true],
]);
h = '// afon_hooks_v15 (T29–T35, Opus): afon_hooks_v14 + quick move, the position link and codec v4. Explicit options:\n'
  + '//   opts.link (initial link, before any load), opts.testHooks (test-only API). No environment switches.\n' + h;
fs.writeFileSync(OUT + 'afon_hooks_v15.mjs', h);
// ---- session_v6.mjs
let s = mk('session_v6dev.mjs', [
  ["// session_v6dev (T30 dev, Opus): session_v5 plus the Position Link row (UI 0x3D70) when QM_LINKROW=1.",
   "// session_v6 (T30–T35, Opus): session_v5 plus the Position Link row (UI 0x3D70) when opts.linkRow is true.\n// Row options: opts.linkEditor (default 0x20a), opts.linkMap (mapped-getter answer; default stock), opts.linkLabel\n// (string id; placeholder 0x122b until the owner chooses), opts.linkHelp (24-byte help records; default donor).\n// The combined hook's API is late-bound with ctx.bindAfon(api); the row log is ctx.linkRowLog()."],
  ["      const LINKROW = Reflect.get(globalThis, 'process')?.env?.QM_LINKROW === '1';", "      const LINKROW = !!opts.linkRow;"],
  ["      const linkApi = () => { const a = globalThis.__afonApi; if (!a) throw new Error('T30: link row without the combined hook API'); return a; };",
   "      const linkApi = () => { const a = late.api; if (!a) throw new Error('T30: link row without the combined hook API (ctx.bindAfon)'); return a; };"],
  ["      globalThis.__linkRowLog = linkLog;", "      late.log = linkLog;"],
  ["      const LINKMAP = Reflect.get(globalThis, 'process')?.env?.QM_LINKMAP;", "      const LINKMAP = opts.linkMap;"],
  ["        if (linkOwn(r) && LINKMAP) { h.finish(r, { d0: parseInt(LINKMAP, 16) & 0xffff }); return; }", "        if (linkOwn(r) && LINKMAP != null) { h.finish(r, { d0: LINKMAP & 0xffff }); return; }"],
  ["const LINK_ED = parseInt(Reflect.get(globalThis, 'process')?.env?.QM_LINKEDITOR || '20a', 16);", "const LINK_ED = (opts.linkEditor ?? 0x20a) >>> 0;"],
  ["r3.writeUInt16LE(0x122b, 6);", "r3.writeUInt16LE((opts.linkLabel ?? 0x122b) & 0xffff, 6);"],
  ["        l.sim.write(LR.HELP, rd(0x61575c50, 24));", "        l.sim.write(LR.HELP, opts.linkHelp ? Buffer.from(opts.linkHelp) : rd(0x61575c50, 24));"],
  ["placeholder label 0x122b and donor help", "label and help from opts (placeholder 0x122b and donor help by default)", true],
]);
// the late-binding holder, declared before the candidate block
const anchor = "    const gate = { reading: false };";
if (s.split(anchor).length !== 2) throw new Error('late anchor');
s = s.replace(anchor, anchor + "\n    const late = { api: null, log: [] }; // T35 A3: the combined hook API, bound by the driver with ctx.bindAfon");
const ctxAnchor = "      press, idle, key, screen, shot, cells, emit, takeFaces, trace, walk,";
if (s.split(ctxAnchor).length !== 2) throw new Error('ctx anchor');
s = s.replace(ctxAnchor, ctxAnchor + "\n      bindAfon: (api) => { late.api = api; }, linkRowLog: () => late.log.slice(),");
fs.writeFileSync(OUT + 'session_v6.mjs', s);
// codec v4 unchanged
fs.copyFileSync(Q + 'codec_v4.mjs', OUT + 'codec_v4.mjs');
fs.copyFileSync(Q + 'codec_v4.test.mjs', OUT + 'codec_v4.test.mjs');
console.log('ok');
