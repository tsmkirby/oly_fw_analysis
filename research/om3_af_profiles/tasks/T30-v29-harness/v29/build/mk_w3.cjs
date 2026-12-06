// W3 (T43 decision): malformed and empty evidence fails.
// relations_v29_v1:
// - V29_SCHEMA: per kind, the required and optional fields with their types; v29Schema(check) returns the problems and
//   v29Refs(check) the references it names. plan_v16 validates every check against it, and every reference.
// - Exact identity and counts: move/moveLinked need exactly one move event of any type, with moves = 1 and the preset
//   flag equal to the literal; skip needs exactly one mode-skip with the T33 Right full key 0x02000008 and d0 0x3b, and
//   exactly the two press claims; noMove releaseClaimless and free need the op itself to be the named key edge (exec
//   passes the op); stored needs the store count to rise by exactly one and the hook's last record to equal the cells.
// - An independent profile reader (the T15 design v5 §2 map, written here, not imported from the hook) for stored.
// - chooser with fresh: true needs a chooser object first seen in this op (q.ui.chooserSeen).
// - pair, producer and cells refuse absent values on either side; empty want or fields are refused by the schema.
// relations_t29_v1: every store in a session without the Position Link row (every T15 session) must decode link false;
//   load may carry literal link and version.
// real_v25: q.ui.chooserSeen (the probe fired during this op); the confirm override is set up inside its protected scope.
// exec_v23: passes the op to judgeV29; non-v29 sessions pass linkWant false to judgeStoreIfAny.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["const POSE_OF_BANK = Object.freeze({ 0: 'landscape', 4: 'exif6', 2: 'exif8' });",
   "const POSE_OF_BANK = Object.freeze({ 0: 'landscape', 4: 'exif6', 2: 'exif8' });\n"
   + "// W3: the schema. Types: int, bool, str, dir, step ([int>=1, int>=1]), ref ({ session, op }), intArr, strArr (non-empty),\n"
   + "// obj (non-empty plain object), mirror (71 bytes), legacy ({ mirror } | { ref }), position ({ bank, value }).\n"
   + "export const V29_SCHEMA = Object.freeze({\n"
   + "  move: { req: { dir: 'dir', bank: 'int', from: 'int', step: 'step', zone: 'int', preset: 'bool' }, opt: { ref: 'ref' } },\n"
   + "  moveLinked: { req: { dir: 'dir', bank: 'int', from: 'int', step: 'step', zone: 'int', preset: 'bool' }, opt: { ref: 'ref' } },\n"
   + "  noMove: { req: { trigger: 'trigger' }, opt: {} },\n"
   + "  skip: { req: { dir: 'skipDir' }, opt: {} },\n"
   + "  cells: { req: { want: 'obj' }, opt: {} },\n"
   + "  free: { req: { from: 'int', to: 'int', screen: 'str' }, opt: {} },\n"
   + "  linkPub: { req: { standard: 'std', own: 'own' }, opt: { negate: 'bool', zoneRef: 'ref' } },\n"
   + "  linkAll: { req: { standard: 'std', own: 'own' }, opt: { zoneRef: 'ref' } },\n"
   + "  stored: { req: { link: 'bool', legacy: 'legacy' }, opt: { position: 'position' } },\n"
   + "  rowIds: { req: { want: 'intArr' }, opt: {} },\n"
   + "  chooser: { req: { title: 'int' }, opt: { parentUi: 'int', help: 'int', fresh: 'bool' } },\n"
   + "  pick: { req: { want: 'pickWant' }, opt: {} },\n"
   + "  producer: { req: { ref: 'ref', count: 'bool' }, opt: {} },\n"
   + "  edge: { req: { dir: 'dir', bank: 'int', from: 'int', step: 'step', preset: 'bool' }, opt: {} },\n"
   + "  pair: { req: { ref: 'ref' }, opt: { fields: 'strArr', texts: 'texts', extra: 'strArr' } },\n"
   + "  bankMatch: { req: { refBefore: 'ref', refAfter: 'ref' }, opt: {} },\n"
   + "});\n"
   + "const isInt = (v) => Number.isInteger(v);\n"
   + "const isRef = (v) => v && typeof v === 'object' && typeof v.session === 'string' && v.session && typeof v.op === 'string' && v.op && Object.keys(v).length === 2;\n"
   + "const TYPES = {\n"
   + "  int: isInt, bool: (v) => typeof v === 'boolean', str: (v) => typeof v === 'string' && v.length > 0,\n"
   + "  dir: (v) => ['up', 'down', 'left', 'right'].includes(v), skipDir: (v) => v === 'right',\n"
   + "  step: (v) => Array.isArray(v) && v.length === 2 && v.every((x) => isInt(x) && x >= 1),\n"
   + "  ref: isRef, intArr: (v) => Array.isArray(v) && v.length > 0 && v.every(isInt), strArr: (v) => Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string' && x.length > 0),\n"
   + "  obj: (v) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0,\n"
   + "  trigger: (v) => ['releaseClaimless', 'afonUp', 'free'].includes(v), pickWant: (v) => v === 'on' || v === 'off', texts: (v) => v === 'equal' || v === 'stockSubset',\n"
   + "  std: (v) => v && isInt(v.kind) && isInt(v.pos) && Object.keys(v).length === 2, own: (v) => v && isInt(v.pos) && Object.keys(v).length === 1,\n"
   + "  legacy: (v) => v && Object.keys(v).length === 1 && ((Array.isArray(v.mirror) && v.mirror.length === 71 && v.mirror.every((x) => isInt(x) && x >= 0 && x <= 255)) || isRef(v.ref)),\n"
   + "  position: (v) => v && [0, 2, 4].includes(v.bank) && isInt(v.value) && Object.keys(v).length === 2,\n"
   + "};\n"
   + "export function v29Schema(c) {\n"
   + "  const sch = c && V29_SCHEMA[c.kind];\n"
   + "  if (!sch) return ['kind ' + (c && c.kind)];\n"
   + "  const p = [];\n"
   + "  for (const [f, ty] of Object.entries(sch.req)) if (!TYPES[ty](c[f])) p.push(c.kind + '.' + f + ' must be ' + ty);\n"
   + "  for (const [f, ty] of Object.entries(sch.opt)) if (c[f] !== undefined && !TYPES[ty](c[f])) p.push(c.kind + '.' + f + ' must be ' + ty);\n"
   + "  for (const f of Object.keys(c)) if (f !== 'kind' && !(f in sch.req) && !(f in sch.opt)) p.push(c.kind + ': unknown field ' + f);\n"
   + "  if (c.kind === 'pair' && c.texts === 'stockSubset' && !c.extra) p.push('pair: stockSubset needs extra');\n"
   + "  return p;\n"
   + "}\n"
   + "export function v29Refs(c) { return [c.ref, c.refBefore, c.refAfter, c.zoneRef, c.legacy && c.legacy.ref].filter(Boolean); }\n"
   + "// W3: an independent profile reader (T15 design v5 §2, as relations_t15 judged it), not imported from the hook\n"
   + "const u16p = (m, o) => m[o] | (m[o + 1] << 8);\n"
   + "export function v29Profile(m) {\n"
   + "  if (!Array.isArray(m) || m.length !== 71) return null;\n"
   + "  return {\n"
   + "    zone: { landscape: m[0], exif6: m[4], exif8: m[2] }, size: m[0x08],\n"
   + "    position: { landscape: u16p(m, 0x0a), exif6: u16p(m, 0x0a + 8), exif8: u16p(m, 0x0a + 4) },\n"
   + "    dim: m.slice(0x16, 0x20), step: m.slice(0x37, 0x3f), kind: m[0x20], priority: m[0x3f], aux90d1: m[0x24], current: u16p(m, 0x22),\n"
   + "  };\n"
   + "}"],
  ["export function judgeV29(judge, opId, check, before, after, q, refState, refQ = () => null) {",
   "export function judgeV29(judge, opId, check, before, after, q, refState, refQ = () => null, op = null) {"],
  // move: exactly one move event of any type; moves 1; preset literal
  ["      const ev = events(q, linked ? 'move-linked' : 'move');\n      const one = ev && ev.length === 1 ? ev[0] : null;\n      ok('v29', 'evidence: exactly one ' + (linked ? 'move-linked' : 'move') + ' event', !!one, { n: ev ? ev.length : null });\n      ok('v29', 'grid_v29: event bank/from/to/step/zone = literals', one && one.bank === check.bank && one.from === check.from && one.to === to\n        && same(one.step, check.step) && one.zone === check.zone, { event: one, want: { bank: check.bank, from: check.from, to, step: check.step, zone: check.zone } });",
   "      const ev = events(q, linked ? 'move-linked' : 'move');\n      const other = events(q, linked ? 'move' : 'move-linked');\n      const one = ev && ev.length === 1 && other && other.length === 0 ? ev[0] : null;\n      ok('v29', 'evidence: exactly one ' + (linked ? 'move-linked' : 'move') + ' event and no other move event', !!one, { n: ev ? ev.length : null, other: other ? other.length : null });\n      ok('v29', 'grid_v29: event bank/from/to/step/zone/preset = literals, one queued move', one && one.bank === check.bank && one.from === check.from && one.to === to\n        && same(one.step, check.step) && one.zone === check.zone && one.preset === check.preset && one.moves === 1, { event: one, want: { bank: check.bank, from: check.from, to, step: check.step, zone: check.zone, preset: check.preset, moves: 1 } });"],
  // skip: exact identity and counts
  ["      const ms = events(q, 'mode-skip') || [];\n      ok('v29', 'evidence: one mode-skip', ms.length === 1, { n: ms.length });\n      const claims = (events(q, 'claim') || []).filter((c) => c.kind === 'press' && c.d0 === code);\n      ok('v29', 'evidence: press claim at 0x61081e41, queued', claims.some((c) => c.site === SITE_FIRST && c.queued === true), null);\n      ok('v29', 'evidence: press claim at 0x61081e59, not queued', claims.some((c) => c.site === SITE_SECOND && c.queued === false), null);",
   "      const ms = events(q, 'mode-skip') || [];\n      ok('v29', 'evidence: exactly one mode-skip, full key 0x02000008 (Right), d0 0x3b', ms.length === 1 && ms[0].key === 0x02000008 && ms[0].d0 === 0x3b, { skips: ms });\n      const all = events(q, 'claim') || [];\n      const claims = all.filter((c) => c.kind === 'press' && c.d0 === code);\n      ok('v29', 'evidence: exactly two claims, both presses of this direction', all.length === 2 && claims.length === 2, { claims: all });\n      ok('v29', 'evidence: press claim at 0x61081e41, queued', claims.filter((c) => c.site === SITE_FIRST && c.queued === true).length === 1, null);\n      ok('v29', 'evidence: press claim at 0x61081e59, not queued', claims.filter((c) => c.site === SITE_SECOND && c.queued === false).length === 1, null);"],
  // noMove: the op is the named edge
  ["      if (check.trigger === 'releaseClaimless' || check.trigger === 'free') ok('v29', 'evidence: no press claim (' + check.trigger + ')', claims.every((c) => c.kind !== 'press'), { claims: claims.length });",
   "      if (check.trigger === 'releaseClaimless' || check.trigger === 'free') ok('v29', 'evidence: no claim (' + check.trigger + ')', q && Array.isArray(q.qm) && claims.length === 0, { claims: claims.length });\n"
   + "      if (check.trigger === 'releaseClaimless') ok('v29', 'op: an arrow key up edge (the release delivered to stock)', !!op && op.action === 'key' && op.dir === 'up' && ['up', 'down', 'left', 'right'].includes(op.key), { op: op && { action: op.action, key: op.key, dir: op.dir } });\n"
   + "      if (check.trigger === 'afonUp') ok('v29', 'op: the AF-ON up edge', !!op && op.action === 'key' && op.key === 'afon' && op.dir === 'up', null);"],
  // stored: exactly one store, the hook's record equals the cells, independent profile
  ["      ok('v29', 'a completed store in this op (persist stores rose)', Number.isInteger(sb) && Number.isInteger(sa) && sa > sb, { before: sb, after: sa });",
   "      ok('v29', 'exactly one completed store in this op', Number.isInteger(sb) && Number.isInteger(sa) && sa === sb + 1, { before: sb, after: sa });"],
  ["      const dec = cells ? decode(recordOfCells(cells)) : null;\n      ok('v29', 'codec v4: the cells decode as version 4', !!dec && dec.version === 4, { cells });",
   "      const dec = cells ? decode(recordOfCells(cells)) : null;\n      ok('v29', \"the hook's stored record equals the cells\", !!cells && !!after.persist && same(after.persist.lastRecord, Array.from(recordOfCells(cells))), null);\n      ok('v29', 'codec v4: the cells decode as version 4', !!dec && dec.version === 4, { cells });"],
  ["      try { want = lm ? profileOf(lm) : null; } catch { want = null; }", "      want = lm ? v29Profile(lm) : null; // W3: independent of the hook's profileOf"],
  // chooser fresh
  ["      const c = q && q.ui ? q.ui.chooser : null;\n      for (const f of ['parentUi', 'title', 'help'])",
   "      const c = q && q.ui ? q.ui.chooser : null;\n      if (check.fresh) ok('v29', 'evidence: the chooser object was created in this op', !!q && !!q.ui && q.ui.chooserSeen === true, null);\n      for (const f of ['parentUi', 'title', 'help'])"],
  // pair: refuse absent values
  ["      for (const f of (check.fields || ['target', 'halfTarget', 'screen'])) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':' + f, !!r && !!after && same(after[f], r[f]), { got: after && after[f], want: r && r[f] });",
   "      for (const f of (check.fields || ['target', 'halfTarget', 'screen'])) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':' + f, !!r && !!after && after[f] !== undefined && after[f] !== null && same(after[f], r[f]), { got: after && after[f], want: r && r[f] });"],
  // producer: refuse absent values
  ["      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8', !!a && !!b && a.dat === b.dat, { got: a && a.dat, want: b && b.dat });",
   "      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8', !!a && !!b && Number.isInteger(a.dat) && a.dat === b.dat, { got: a && a.dat, want: b && b.dat });"],
  // R13 extra: exact multiset, in order, of the extra texts
  ["          ok('v29', 'literal: the extra texts are exactly ' + JSON.stringify(check.extra), !!extra && same([...new Set(extra)].sort(), [...check.extra].sort()), { extra });",
   "          ok('v29', 'literal: the extra texts are exactly ' + JSON.stringify(check.extra) + ' (multiset)', !!extra && same([...extra].sort(), [...check.extra].sort()), { extra });\n"
   + "          ok('v29', 'the stock texts appear in stock order', !!a && !!b && same(a.filter((t) => b.includes(t)), b), null);"],
]);
// cells: named keys must be present (no undefined match)
edit('relations_v29_v1.mjs', [
  ["        ok('v29', 'literal cells.' + name + ' (named keys)', got !== undefined && sub(got, want), { got, want });",
   "        ok('v29', 'literal cells.' + name + ' (named keys)', got !== undefined && got !== null && sub(got, want), { got, want });"],
]);
edit('plan_v16.mjs', [
  ["import { V29_KINDS } from './relations_v29_v1.mjs';", "import { V29_KINDS, v29Refs, v29Schema } from './relations_v29_v1.mjs';"],
  ["  if (!V29_KINDS.includes(c.kind)) p.push('kind ' + c.kind);\n  if (c.ref !== undefined) {\n    const ids = plan && plan.plans ? plan.plans.identity : null;\n    const here = s.ops.findIndex((o) => o.id === op.id);\n    const sameEarlier = c.ref.session === s.id && s.ops.slice(0, here).some((o) => o.id === c.ref.op);\n    const otherEarlier = ids && ids.indexOf(c.ref.session) >= 0 && ids.indexOf(c.ref.session) < ids.indexOf(s.id) && plan.sessions[c.ref.session] && plan.sessions[c.ref.session].ops.some((o) => o.id === c.ref.op);\n    if (!sameEarlier && !otherEarlier) p.push('ref ' + JSON.stringify(c.ref) + ' is not an earlier recorded op');\n  }",
   "  if (!V29_KINDS.includes(c.kind)) p.push('kind ' + c.kind);\n  else p.push(...v29Schema(c));\n  for (const ref of v29Refs(c)) {\n    if (!ref || typeof ref.session !== 'string' || typeof ref.op !== 'string') { p.push('malformed ref'); continue; }\n    const ids = plan && plan.plans ? plan.plans.identity : null;\n    const here = s.ops.findIndex((o) => o.id === op.id);\n    const sameEarlier = ref.session === s.id && s.ops.slice(0, here).some((o) => o.id === ref.op);\n    const otherEarlier = ids && ids.indexOf(ref.session) >= 0 && ids.indexOf(ref.session) < ids.indexOf(s.id) && plan.sessions[ref.session] && plan.sessions[ref.session].ops.some((o) => o.id === ref.op);\n    if (!sameEarlier && !otherEarlier) p.push('ref ' + JSON.stringify(ref) + ' is not an earlier recorded op');\n  }"],
]);
edit('exec_v23.mjs', [
  ["judgeV29(judge, op.id, c, r.before, r.after, q, refState, refQ);", "judgeV29(judge, op.id, c, r.before, r.after, q, refState, refQ, op);"],
  ["          judgeStoreIfAny(judge, op.id, r.before, r.after);", "          judgeStoreIfAny(judge, op.id, r.before, r.after, s.linkRow ? undefined : false); // W3: no Position Link row, so every store is link false"],
]);
edit('relations_t29_v1.mjs', [
  ["export function judgeStoreIfAny(judge, opId, before, after) {", "export function judgeStoreIfAny(judge, opId, before, after, linkWant) {"],
  ["  judge.result(opId, 'store', 'codec v4: cells decode as version 4', !!dec && dec.version === 4, { cells: rec });",
   "  judge.result(opId, 'store', 'codec v4: cells decode as version 4', !!dec && dec.version === 4, { cells: rec });\n"
   + "  if (linkWant !== undefined) judge.result(opId, 'store', 'literal link ' + linkWant + ' (no Position Link row in this session)', !!dec && dec.link === linkWant, { link: dec ? dec.link : null });"],
  ["      ok('load', 'literal:decoded=' + check.decoded, result && result.decoded === check.decoded, { got: result });",
   "      ok('load', 'literal:decoded=' + check.decoded, result && result.decoded === check.decoded, { got: result });\n"
   + "      if (check.link !== undefined || check.version !== undefined) { const dl = after && cellsOf(after) ? decode(recordOfCells(cellsOf(after))) : null; if (check.link !== undefined) ok('load', 'literal link ' + check.link, !!dl && dl.link === check.link, null); if (check.version !== undefined) ok('load', 'literal version ' + check.version, !!dl && dl.version === check.version, null); }"],
]);
edit('real_v25.mjs', [
  ["ctx.l.observe(ctx.native(0x611f7f70), (_l, r) => { v29Chooser = (((r.a1 >>> 0) + 4) - 0x28) >>> 0; },",
   "ctx.l.observe(ctx.native(0x611f7f70), (_l, r) => { v29Chooser = (((r.a1 >>> 0) + 4) - 0x28) >>> 0; v29ChooserSeq += 1; },"],
  ["  let v29Prod = false;\n", "  let v29Prod = false;\n  let v29ChooserSeq = 0;\n  let v29ChooserMark = 0;\n"],
  ["v29ProdMark = v29ProdCount; },", "v29ProdMark = v29ProdCount; v29ChooserMark = v29ChooserSeq; },"],
  ["    return { rows, chooser, frame, pick, screen: ctx.s.screen() };\n", "    return { rows, chooser, chooserSeen: v29ChooserSeq > v29ChooserMark, frame, pick, screen: ctx.s.screen() };\n"],
  // the confirm override: all setup inside the protected scope
  ["      const prevBegin = ctx.s.begin.bind(ctx.s);\n      const prevHooks = ctx.s.settle_hooks;\n      ctx.s.begin = (tag) => { const ret = prevBegin(tag); ctx.l.step_storm = 30000; return ret; };\n      ctx.s.settle_hooks = 2000000;\n",
   "      const prevBeginRaw = ctx.s.begin;\n      const prevBegin = prevBeginRaw.bind(ctx.s);\n      const prevHooks = ctx.s.settle_hooks;\n"],
  ["      const lab = ctx.l;\n      const stormDesc = Object.getOwnPropertyDescriptor(lab, 'step_storm');\n      Object.defineProperty(lab, 'step_storm', { configurable: true, enumerable: true, get: () => 30000, set: () => {} });\n      try { const r = rawCtx.key(k, d); ctx.idle(d === 'down' ? 80 : 450); return r; }\n      finally {\n        ctx.s.begin = prevBegin; ctx.s.settle_hooks = prevHooks;\n",
   "      const lab = ctx.l;\n      const stormDesc = Object.getOwnPropertyDescriptor(lab, 'step_storm');\n      try {\n        ctx.s.begin = (tag) => { const ret = prevBegin(tag); ctx.l.step_storm = 30000; return ret; };\n        ctx.s.settle_hooks = 2000000;\n        Object.defineProperty(lab, 'step_storm', { configurable: true, enumerable: true, get: () => 30000, set: () => {} });\n        const r = rawCtx.key(k, d); ctx.idle(d === 'down' ? 80 : 450); return r;\n      } finally {\n        ctx.s.begin = prevBeginRaw; ctx.s.settle_hooks = prevHooks;\n"],
]);
console.log('ok');
