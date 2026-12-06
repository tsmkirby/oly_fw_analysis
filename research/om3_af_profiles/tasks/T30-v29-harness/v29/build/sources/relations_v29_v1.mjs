// relations_v29_v1 (v29, Opus 2026-12-05; tasks/T30-v29-harness/v29/SESSIONS.md draft 2 §1): the v29Check kinds.
// EMULATOR-ONLY. Every expected value is a plan literal, grid_v29 arithmetic on literals, a frozen fixture, or a named
// earlier recorded state. The hook's events (q.qm) are evidence, compared with those expectations, never a source of
// expected values. Draft: the kinds whose observations are still being probed (T41: rowIds, chooser, strings,
// producer, free/edge references) are added after that probe.
import { grid } from './grid_v29.mjs';
import { decode } from './codec_v4.mjs';
import { profileOf, recordOfCells } from './afon_hooks_v15.mjs';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const u16 = (m, o) => (m ? m[o] | (m[o + 1] << 8) : undefined);
const POS_BANKS = [0, 1, 2, 3, 4, 5];
const posOf = (st, bank) => (st && Array.isArray(st.mirror71) && st.mirror71.length === 71 ? u16(st.mirror71, 0x0a + 2 * bank) : undefined);
const live = (st, key) => (st && st.half ? st.half['k' + key] : undefined); // state_v1 captureState: live cells by key name
const events = (q, kind) => (q && Array.isArray(q.qm) ? q.qm.filter((e) => e && e.event === kind) : null);
export const V29_KINDS = Object.freeze(['move', 'moveLinked', 'noMove', 'skip', 'cells', 'free', 'linkPub', 'linkAll', 'stored', 'rowIds', 'chooser', 'pick', 'producer', 'edge', 'pair', 'bankMatch', 'edgeMatch', 'strings', 'uiMatch', 'linkSet', 'mirror', 'planted', 's1Std', 'liveMatch', 'titleBand', 'live', 'writeOrder', 'freeDelta', 'rowLabel', 'mirrorByte', 'closed']);
const POSE_OF_BANK = Object.freeze({ 0: 'landscape', 4: 'exif6', 2: 'exif8' });
// W3: the schema. Types: int, bool, str, dir, step ([int>=1, int>=1]), ref ({ session, op }), intArr, strArr (non-empty),
// obj (non-empty plain object), mirror (71 bytes), legacy ({ mirror } | { ref }), position ({ bank, value }).
export const V29_SCHEMA = Object.freeze({
  move: { req: { dir: 'dir', bank: 'int', from: 'int', step: 'step', zone: 'int', preset: 'bool' }, opt: { ref: 'ref' } },
  moveLinked: { req: { dir: 'dir', bank: 'int', from: 'int', step: 'step', zone: 'int', preset: 'bool' }, opt: { ref: 'ref' } },
  noMove: { req: { trigger: 'trigger' }, opt: {} },
  skip: { req: { dir: 'skipDir' }, opt: {} },
  cells: { req: { want: 'cellsWant' }, opt: {} },
  free: { req: { from: 'int', to: 'int', screen: 'str' }, opt: {} },
  linkPub: { req: { standard: 'std', own: 'own' }, opt: { negate: 'bool', zoneRef: 'ref', standardZone: 'int' } },
  linkAll: { req: { standard: 'std', own: 'own' }, opt: { zoneRef: 'ref', standardZone: 'int' } },
  stored: { req: { link: 'bool', legacy: 'legacy' }, opt: { position: 'position' } },
  rowIds: { req: { want: 'intArr' }, opt: {} },
  chooser: { req: { title: 'int' }, opt: { parentUi: 'int', help: 'int', fresh: 'bool' } },
  pick: { req: { want: 'pickWant' }, opt: {} },
  producer: { req: { ref: 'ref', count: 'bool' }, opt: { calls: 'intPair' } },
  edge: { req: { dir: 'dir', bank: 'int', from: 'int', step: 'step', preset: 'bool' }, opt: {} },
  pair: { req: { ref: 'ref' }, opt: { fields: 'strArr', texts: 'texts', extra: 'strArr', added: 'intArr', bindRows: 'bool', values: 'strArr' } },
  bankMatch: { req: { refBefore: 'ref', refAfter: 'ref' }, opt: {} },
  edgeMatch: { req: { ref: 'ref' }, opt: {} },
  strings: { req: { want: 'texts2' }, opt: {} },
  uiMatch: { req: { ref: 'ref' }, opt: { closed: 'bool' } },
  linkSet: { req: { link: 'bool', created: 'bool' }, opt: {} },
  mirror: { req: { want: 'mirror71' }, opt: {} },
  planted: { req: { words: 'words13' }, opt: {} },
  s1Std: { req: { ref: 'ref', delta: 'int' }, opt: {} },
  liveMatch: { req: { ref: 'ref', keys: 'strArr' }, opt: {} },
  titleBand: { req: { want: 'str' }, opt: {} },
  live: { req: { key: 'str', index: 'int', value: 'int' }, opt: {} },
  writeOrder: { req: { want: 'writes' }, opt: {} },
  freeDelta: { req: { refBefore: 'ref', refAfter: 'ref', screen: 'str' }, opt: {} },
  rowLabel: { req: { label: 'int', text: 'str' }, opt: {} },
  mirrorByte: { req: { offset: 'int', value: 'int' }, opt: {} },
  closed: { req: { row: 'str', sibling: 'str' }, opt: {} },
});
const isInt = (v) => Number.isInteger(v);
const isRef = (v) => v && typeof v === 'object' && typeof v.session === 'string' && v.session && typeof v.op === 'string' && v.op && Object.keys(v).length === 2;
const TYPES = {
  int: isInt, bool: (v) => typeof v === 'boolean', str: (v) => typeof v === 'string' && v.length > 0,
  dir: (v) => ['up', 'down', 'left', 'right'].includes(v), skipDir: (v) => v === 'right',
  step: (v) => Array.isArray(v) && v.length === 2 && v.every((x) => isInt(x) && x >= 1),
  ref: isRef, intArr: (v) => Array.isArray(v) && v.length > 0 && v.every(isInt), strArr: (v) => Array.isArray(v) && v.length > 0 && v.every((x) => typeof x === 'string' && x.length > 0),
  obj: (v) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0,
  trigger: (v) => ['releaseClaimless', 'afonUp', 'free', 'orphan'].includes(v), pickWant: (v) => v === 'on' || v === 'off', texts: (v) => v === 'equal' || v === 'stockSubset',
  std: (v) => v && isInt(v.kind) && isInt(v.pos) && Object.keys(v).length === 2, own: (v) => v && isInt(v.pos) && Object.keys(v).length === 1,
  legacy: (v) => v && Object.keys(v).length === 1 && ((Array.isArray(v.mirror) && v.mirror.length === 71 && v.mirror.every((x) => isInt(x) && x >= 0 && x <= 255)) || isRef(v.ref)),
  position: (v) => v && [0, 2, 4].includes(v.bank) && isInt(v.value) && Object.keys(v).length === 2,
  writes: (v) => Array.isArray(v) && v.length > 0 && v.every((x) => Array.isArray(x) && x.length === 2 && x.every(isInt)),
  intPair: (v) => Array.isArray(v) && v.length === 2 && v.every(isInt),
  cellsWant: (v) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0 && Object.entries(v).every(([k, x]) => (
    ['work1338', 'c2c', 'c3b69', 'c4671', 'c1e71', 'c1e01'].includes(k) ? isInt(x)
      : ['live5871', 'c021'].includes(k) ? Array.isArray(x) && x.length === 2 && x.every(isInt)
        : k === 'pub' ? x && typeof x === 'object' && !Array.isArray(x) && Object.keys(x).length > 0 && Object.entries(x).every(([id, y]) => /^\d+$/.test(id) && isInt(y)) : false)),
  texts2: (v) => Array.isArray(v) && v.length > 0 && v.every((x) => x && isInt(x.id) && typeof x.text === 'string' && x.text.length > 0 && Object.keys(x).length === 2),
  mirror71: (v) => Array.isArray(v) && v.length === 71 && v.every((x) => isInt(x) && x >= 0 && x <= 255),
  words13: (v) => Array.isArray(v) && v.length === 13 && v.every((x) => isInt(x) && x >= 0 && x <= 0xffff),
};
// W2a: the T42 consumer record from its source cells
export function consumerOf({ pos, kind, size, v, h, prio, b9 }) {
  const p = kind === 2 ? 526 : pos;
  const pr = kind === 0 || kind === 2 || (kind === 3 && v === 3) ? 0 : prio;
  return [p & 255, p >> 8, kind & 255, size & 255, v & 255, v >> 8, h & 255, h >> 8, pr & 255, b9 & 255];
}
export const consumerOfMirror = (m, pos, b9) => consumerOf({ pos, kind: m[0x20], size: m[0x08], v: m[0x16], h: m[0x17], prio: m[0x3f], b9 });
export const consumerOfLive = (half, b9) => consumerOf({ pos: half.k88b2[0], kind: half.k84d1[0], size: half.k9a41[0], v: half.k1dd1[0], h: half.k1dd1[1], prio: half.k1df1[0], b9 });
export function v29Schema(c) {
  const sch = c && V29_SCHEMA[c.kind];
  if (!sch) return ['kind ' + (c && c.kind)];
  const p = [];
  for (const [f, ty] of Object.entries(sch.req)) if (!TYPES[ty](c[f])) p.push(c.kind + '.' + f + ' must be ' + ty);
  for (const [f, ty] of Object.entries(sch.opt)) if (c[f] !== undefined && !TYPES[ty](c[f])) p.push(c.kind + '.' + f + ' must be ' + ty);
  for (const f of Object.keys(c)) if (f !== 'kind' && !(f in sch.req) && !(f in sch.opt)) p.push(c.kind + ': unknown field ' + f);
  if (c.kind === 'pair' && c.texts === 'stockSubset' && !c.extra && !c.bindRows) p.push('pair: stockSubset needs extra or bindRows');
  if (c.kind === 'producer' && c.count === false && !c.calls) p.push('producer: count false needs the decisive calls pair');
  return p;
}
export function v29Refs(c) { return [c.ref, c.refBefore, c.refAfter, c.zoneRef, c.legacy && c.legacy.ref].filter(Boolean); }
// W3: an independent profile reader (T15 design v5 §2, as relations_t15 judged it), not imported from the hook
const u16p = (m, o) => m[o] | (m[o + 1] << 8);
export function v29Profile(m) {
  if (!Array.isArray(m) || m.length !== 71) return null;
  return {
    zone: { landscape: m[0], exif6: m[4], exif8: m[2] }, size: m[0x08],
    position: { landscape: u16p(m, 0x0a), exif6: u16p(m, 0x0a + 8), exif8: u16p(m, 0x0a + 4) },
    dim: m.slice(0x16, 0x20), step: m.slice(0x37, 0x3f), kind: m[0x20], priority: m[0x3f], aux90d1: m[0x24], current: u16p(m, 0x22),
  };
}
// The claim sites (afon_hooks_v15 QM_CALLS), literals of the accepted T30 design.
const SITE_FIRST = 0x61081e41;
const SITE_SECOND = 0x61081e59;
const DIR_CODE = Object.freeze({ up: 0x100000a, down: 0x100000e, left: 0x1000012, right: 0x1000016 });

export function judgeV29(judge, opId, check, before, after, q, refState, refQ = () => null, op = null) {
  const ok = (field, source, cond, detail) => judge.result(opId, field, source, !!cond, detail ?? null);
  switch (check.kind) {
    case 'move':
    case 'moveLinked': {
      const linked = check.kind === 'moveLinked';
      const { to, stopped } = grid(check.from, check.dir, check.step, check.preset);
      ok('v29', 'literal: the move is not a stop', !stopped && to !== check.from, { to });
      const ev = events(q, linked ? 'move-linked' : 'move');
      const other = events(q, linked ? 'move' : 'move-linked');
      const one = ev && ev.length === 1 && other && other.length === 0 ? ev[0] : null;
      ok('v29', 'evidence: exactly one ' + (linked ? 'move-linked' : 'move') + ' event and no other move event', !!one, { n: ev ? ev.length : null, other: other ? other.length : null });
      ok('v29', 'grid_v29: event bank/from/to/step/zone/preset = literals, one queued move', one && one.bank === check.bank && one.from === check.from && one.to === to
        && same(one.step, check.step) && one.zone === check.zone && one.preset === check.preset && one.moves === 1, { event: one, want: { bank: check.bank, from: check.from, to, step: check.step, zone: check.zone, preset: check.preset, moves: 1 } });
      if (linked) {
        ok('v29', 'live 0x88b2[0] = to', live(after, '88b2') && live(after, '88b2')[0] === to, { got: live(after, '88b2') });
        ok('v29', 'live 0x5962[bank] = to', live(after, '5962') && live(after, '5962')[check.bank] === to, { got: live(after, '5962') });
        ok('v29', 'mirror position banks unchanged', POS_BANKS.every((b) => posOf(after, b) === posOf(before, b) && posOf(after, b) !== undefined), null);
      } else {
        ok('v29', 'mirror position[bank] = to', posOf(after, check.bank) === to, { got: posOf(after, check.bank) });
        ok('v29', 'other mirror position banks unchanged', POS_BANKS.filter((b) => b !== check.bank).every((b) => posOf(after, b) === posOf(before, b) && posOf(after, b) !== undefined), null);
        ok('v29', 'mirror current (0x22) = to', after && after.mirror71 && u16(after.mirror71, 0x22) === to, null);
        ok('v29', 'live 0x88b2/0x5962 unchanged', live(before, '88b2') !== undefined && same(live(after, '88b2'), live(before, '88b2')) && same(live(after, '5962'), live(before, '5962')), null);
        ok('v29', 'literal: screen shooting, owner 2', after && after.screen === 'shooting' && after.owner === 2, { screen: after && after.screen, owner: after && after.owner });
      }
      // W2a: the starting state, read back
      const tb = before && before.target, tg = after && after.target;
      if (!linked) ok('v29', 'readback: mirror bank ' + check.bank + ' starts at from', posOf(before, check.bank) === check.from, { got: posOf(before, check.bank) });
      else ok('v29', 'readback: live 0x88b2[0] starts at from', live(before, '88b2') && live(before, '88b2')[0] === check.from, { got: live(before, '88b2') });
      ok('v29', 'readback: the consumer starts at from', tb && (tb[0] | (tb[1] << 8)) === check.from, { got: tb && (tb[0] | (tb[1] << 8)) });
      const b9 = q && q.cells && Number.isInteger(q.cells.c1e01) ? q.cells.c1e01 : null;
      if (!linked) { const want = before && before.mirror71 && b9 !== null ? consumerOfMirror(before.mirror71, to, b9) : null; ok('v29', 'layout(T42): the full consumer = consumerOf(pre-move mirror, to; 0x1e01)', !!want && !!tg && same(tg, want), { got: tg, want }); }
      else ok('v29', 'every other 0x5962 bank unchanged', !!live(before, '5962') && !!live(after, '5962') && live(after, '5962').every((v, i) => i === check.bank || v === live(before, '5962')[i]), { before: live(before, '5962'), after: live(after, '5962') });
      ok('v29', 'layout(T42): consumer position = to', tg && (tg[0] | (tg[1] << 8)) === to, { got: tg && (tg[0] | (tg[1] << 8)), want: to });
      ok('v29', 'layout(T42): consumer zone fields (+2..+9) unchanged', tg && tb && same(tg.slice(2), tb.slice(2)), { got: tg && tg.slice(2), want: tb && tb.slice(2) });
      if (check.ref) { const ref = refState(check.ref.session, check.ref.op); ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':target', ref && tg && same(tg, ref.target), { got: tg, want: ref && ref.target }); }
      break;
    }
    case 'noMove': {
      const moved = (events(q, 'move') || []).length + (events(q, 'move-linked') || []).length;
      ok('v29', 'evidence: no move event', q && Array.isArray(q.qm) && moved === 0, { moved });
      const claims = events(q, 'claim') || [];
      if (check.trigger === 'orphan') { const code = op ? ({ up: 0x100000a, down: 0x100000e, left: 0x1000012, right: 0x1000016 })[op.key] : null; ok('v29', 'OM-Emu: an up edge of an unpressed key posts nothing; no release code reached the wrapper', !!code && !!q && Array.isArray(q.wrapper) && !q.wrapper.includes(code + 1) && !!op && op.action === 'key' && op.dir === 'up', { wrapper: q && q.wrapper }); }
      if (check.trigger === 'releaseClaimless' || check.trigger === 'free' || check.trigger === 'orphan') ok('v29', 'evidence: no claim (' + check.trigger + ')', q && Array.isArray(q.qm) && claims.length === 0, { claims: claims.length });
      if (check.trigger === 'releaseClaimless') { const code = op ? ({ up: 0x100000a, down: 0x100000e, left: 0x1000012, right: 0x1000016 })[op.key] : null; ok('v29', 'evidence: the native sendEvent wrapper handled the release code', !!code && !!q && Array.isArray(q.wrapper) && q.wrapper.includes(code + 1), { wrapper: q && q.wrapper }); }
      if (check.trigger === 'releaseClaimless') ok('v29', 'op: an arrow key up edge (the release delivered to stock)', !!op && op.action === 'key' && op.dir === 'up' && ['up', 'down', 'left', 'right'].includes(op.key), { op: op && { action: op.action, key: op.key, dir: op.dir } });
      if (check.trigger === 'afonUp') ok('v29', 'op: the AF-ON up edge', !!op && op.action === 'key' && op.key === 'afon' && op.dir === 'up', null);
      if (check.trigger === 'afonUp') ok('v29', 'owner 2 -> not 2', before && after && before.owner === 2 && after.owner !== 2, { before: before && before.owner, after: after && after.owner });
      if (!['releaseClaimless', 'free', 'afonUp', 'orphan'].includes(check.trigger)) ok('v29', 'trigger', false, { trigger: check.trigger });
      ok('v29', 'mirror unchanged', before && after && same(after.mirror71, before.mirror71), null);
      ok('v29', 'live cells unchanged', before && after && before.half && same(after.half, before.half), null);
      if (check.trigger === 'afonUp') {
        // AF-ON up restores the standard publication: consumer position = the live standard point (T42 layout)
        const tg = after && after.target, b9 = q && q.cells && Number.isInteger(q.cells.c1e01) ? q.cells.c1e01 : null;
        const want = after && after.half && b9 !== null ? consumerOfLive(after.half, b9) : null;
        ok('v29', 'layout(T42): the full consumer = consumerOf(live cells; 0x1e01) (the standard publication)', !!want && !!tg && same(tg, want), { got: tg, want });
      } else ok('v29', 'target unchanged', before && after && same(after.target, before.target), null);
      break;
    }
    case 'skip': {
      const code = DIR_CODE[check.dir];
      const ms = events(q, 'mode-skip') || [];
      ok('v29', 'evidence: exactly one mode-skip, full key 0x02000008 (Right), d0 0x3b', ms.length === 1 && ms[0].key === 0x02000008 && ms[0].d0 === 0x3b, { skips: ms });
      const all = events(q, 'claim') || [];
      const claims = all.filter((c) => c.kind === 'press' && c.d0 === code);
      ok('v29', 'evidence: exactly two claims, both presses of this direction', all.length === 2 && claims.length === 2, { claims: all });
      ok('v29', 'evidence: press claim at 0x61081e41, queued', claims.filter((c) => c.site === SITE_FIRST && c.queued === true).length === 1, null);
      ok('v29', 'evidence: press claim at 0x61081e59, not queued', claims.filter((c) => c.site === SITE_SECOND && c.queued === false).length === 1, null);
      break;
    }
    case 'free': {
      // a stock arrow outside a hold: no claim, no mode skip; the standard point moves from -> to (stock step, T42)
      const claims = events(q, 'claim');
      const ms = events(q, 'mode-skip');
      ok('v29', 'evidence: no claim and no mode-skip', claims && ms && claims.length === 0 && ms.length === 0, { claims: claims && claims.length, modeSkips: ms && ms.length });
      ok('v29', 'evidence: no move event of either type', !!events(q, 'move') && events(q, 'move').length === 0 && events(q, 'move-linked').length === 0, null);
      ok('v29', 'literal: live 0x88b2[0] before = from', live(before, '88b2') && live(before, '88b2')[0] === check.from, { got: live(before, '88b2') });
      ok('v29', 'literal: live 0x88b2[0] after = to', live(after, '88b2') && live(after, '88b2')[0] === check.to, { got: live(after, '88b2') });
      ok('v29', 'literal: screen ' + check.screen, after && after.screen === check.screen, { got: after && after.screen });
      ok('v29', 'mirror unchanged', before && after && same(after.mirror71, before.mirror71), null);
      break;
    }
    case 'linkPub':
    case 'linkAll': {
      // standard { kind, pos } and own { pos } are literals with different points; the setup is read back from the
      // live cells before the op; the consumer position is the standard point (linkPub) or the own point (linkAll,
      // and linkPub with negate: link Off); the zone fields equal those of zoneRef, an AF-ON publication of the
      // same AF-ON zone (T42 layout)
      const all = check.kind === 'linkAll';
      ok('v29', 'literal: standard point differs from the own point', check.standard.pos !== check.own.pos, null);
      ok('v29', 'literal: standard kind ' + check.standard.kind + (all ? ' (All)' : ''), live(before, '84d1') && live(before, '84d1')[0] === check.standard.kind && (all ? check.standard.kind === 2 : check.standard.kind !== 2), { got: live(before, '84d1') });
      ok('v29', 'literal: standard point ' + check.standard.pos, live(before, '88b2') && live(before, '88b2')[0] === check.standard.pos, { got: live(before, '88b2') });
      ok('v29', 'literal: own point (mirror bank 0) ' + check.own.pos, posOf(before, 0) === check.own.pos, { got: posOf(before, 0) });
      const want = all || check.negate ? check.own.pos : check.standard.pos;
      const tg = after && after.target;
      ok('v29', 'layout(T42): consumer position = ' + (all || check.negate ? 'own' : 'standard') + ' point ' + want, tg && (tg[0] | (tg[1] << 8)) === want, { got: tg && (tg[0] | (tg[1] << 8)) });
      if (check.standardZone !== undefined) ok('v29', 'readback: the standard zone 0x99a1[0] = ' + check.standardZone, live(before, '99a1') && live(before, '99a1')[0] === check.standardZone, { got: live(before, '99a1') });
      const b9l = q && q.cells && Number.isInteger(q.cells.c1e01) ? q.cells.c1e01 : null;
      const wantC = before && before.mirror71 && b9l !== null ? consumerOfMirror(before.mirror71, want, b9l) : null;
      ok('v29', 'layout(T42): the full consumer = consumerOf(AF-ON mirror, point ' + want + ')', !!wantC && !!tg && same(tg, wantC), { got: tg, want: wantC });
      if (check.zoneRef) { const z = refState(check.zoneRef.session, check.zoneRef.op); ok('v29', 'ref:' + check.zoneRef.session + ':' + check.zoneRef.op + ':target zone fields (+2..+9)', z && tg && same(tg.slice(2), z.target.slice(2)), { got: tg && tg.slice(2), want: z && z.target.slice(2) }); }
      const lc = events(q, 'link-cache');
      if (!check.negate) ok('v29', 'evidence: exactly one link-cache, carrying the standard point', !!lc && lc.length === 1 && lc[0].pos === check.standard.pos && lc[0].kind === check.standard.kind, { cache: lc });
      else ok('v29', 'evidence: no link-cache (link Off), the event array present', !!lc && lc.length === 0, { n: lc ? lc.length : null });
      break;
    }
    case 'stored': {
      const sb = before && before.persist ? before.persist.stores : undefined, sa = after && after.persist ? after.persist.stores : undefined;
      ok('v29', 'exactly one completed store in this op', Number.isInteger(sb) && Number.isInteger(sa) && sa === sb + 1, { before: sb, after: sa });
      const cells = after && Array.isArray(after.cells5b82) && after.cells5b82.length === 16 ? after.cells5b82 : null;
      const dec = cells ? decode(recordOfCells(cells)) : null;
      ok('v29', "the hook's stored record equals the cells", !!cells && !!after.persist && same(after.persist.lastRecord, Array.from(recordOfCells(cells))), null);
      const st = q && Array.isArray(q.stores) ? q.stores : null;
      ok('v29', "evidence: exactly one completed afon-store record of the hook, link " + check.link + ', version 4, cells as captured', !!st && st.length === 1 && st[0].link === check.link && st[0].version === 4 && !!cells && same(st[0].after, cells), { stores: st });
      ok('v29', 'codec v4: the cells decode as version 4', !!dec && dec.version === 4, { cells });
      ok('v29', 'literal: link ' + check.link, !!dec && dec.link === check.link, { link: dec ? dec.link : null });
      const lm = check.legacy && check.legacy.mirror ? check.legacy.mirror : (check.legacy && check.legacy.ref ? (refState(check.legacy.ref.session, check.legacy.ref.op) || {}).mirror71 : null);
      let want = null;
      want = lm ? v29Profile(lm) : null; // W3: independent of the hook's profileOf
      if (want && check.position) { want = { ...want, position: { ...want.position, [POSE_OF_BANK[check.position.bank]]: check.position.value }, current: check.position.value }; }
      const got = dec ? (({ link, version, ...rest }) => rest)(dec) : null;
      ok('v29', (check.legacy && check.legacy.ref ? 'ref:' + check.legacy.ref.session + ':' + check.legacy.ref.op : 'literal mirror') + ': every legacy field' + (check.position ? ' (position ' + check.position.value + ')' : ''), !!want && !!got && same(got, want), { got, want });
      break;
    }
    case 'rowIds': {
      const got = q && q.ui ? q.ui.rows : null;
      ok('v29', 'literal: AF Button page row ids (firmware source table, T41)', !!got && same(got, check.want), { got, want: check.want });
      break;
    }
    case 'chooser': {
      const c = q && q.ui ? q.ui.chooser : null;
      if (check.fresh) ok('v29', 'evidence: the chooser object was created in this op', !!q && !!q.ui && q.ui.chooserSeen === true, null);
      ok('v29', 'evidence: a chooser is on screen (two boxes drawn)', !!q && !!q.ui && (q.ui.pick === 'on' || q.ui.pick === 'off'), { pick: q && q.ui ? q.ui.pick : null });
      for (const f of ['parentUi', 'title', 'help']) if (check[f] !== undefined) ok('v29', 'literal: chooser ' + f + ' 0x' + check[f].toString(16), !!c && c[f] === check[f], { got: c ? c[f] : null });
      break;
    }
    case 'producer': {
      const a = q ? q.producer : null, r = refQ(check.ref.session, check.ref.op), b = r ? r.producer : null;
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8 before', !!a && !!b && Number.isInteger(a.datBefore) && a.datBefore === b.datBefore, { got: a && a.datBefore, want: b && b.datBefore });
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8 after', !!a && !!b && Number.isInteger(a.dat) && a.dat === b.dat, { got: a && a.dat, want: b && b.dat });
      if (check.count) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':FUN_61086a44 entries', !!a && !!b && Number.isInteger(a.calls61086a44) && Number.isInteger(b.calls61086a44) && a.calls61086a44 === b.calls61086a44, { got: a && a.calls61086a44, want: b && b.calls61086a44 });
      else ok('v29', 'literal: the decisive FUN_61086a44 entry pair [candidate, control] = ' + JSON.stringify(check.calls), !!a && !!b && Number.isInteger(a.calls61086a44) && same([a.calls61086a44, b.calls61086a44], check.calls), { got: a && a.calls61086a44, control: b && b.calls61086a44 });
      break;
    }
    case 'edge': {
      const { stopped } = grid(check.from, check.dir, check.step, check.preset);
      ok('v29', 'grid_v29: the literal start is a stop in this direction', stopped, null);
      ok('v29', 'readback: mirror bank ' + check.bank + ' and the consumer start at from', posOf(before, check.bank) === check.from && !!before.target && (before.target[0] | (before.target[1] << 8)) === check.from, { mirror: posOf(before, check.bank), consumer: before && before.target && (before.target[0] | (before.target[1] << 8)) });
      const ed = events(q, 'edge') || [];
      const want = ({ up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] })[check.dir];
      ok('v29', 'evidence: one edge event at from, this direction', ed.length === 1 && ed[0].pos === check.from && same(ed[0].dir, want), { edges: ed });
      ok('v29', 'evidence: no move event', ((events(q, 'move') || []).length + (events(q, 'move-linked') || []).length) === 0, null);
      ok('v29', 'mirror unchanged', before && after && same(after.mirror71, before.mirror71), null);
      const tg = after && after.target, tb = before && before.target;
      ok('v29', 'layout(T42): consumer unchanged', tg && tb && same(tg, tb), null);
      break;
    }
    case 'pair': {
      const r = refState(check.ref.session, check.ref.op);
      for (const f of (check.fields || ['target', 'halfTarget', 'screen'])) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':' + f, !!r && !!after && after[f] !== undefined && after[f] !== null && same(after[f], r[f]), { got: after && after[f], want: r && r[f] });
      if (check.texts) {
        const a = after && Array.isArray(after.texts) ? after.texts : null, b = r && Array.isArray(r.texts) ? r.texts : null;
        if (check.texts === 'equal') ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':texts equal', !!a && !!b && same(a, b), { got: a, want: b });
        else {
          const extra = a && b ? a.filter((t) => !b.includes(t)) : null;
          ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':every stock text present', !!a && !!b && b.every((t) => a.includes(t)), { missing: a && b ? b.filter((t) => !a.includes(t)) : null });
          let wantExtra = check.extra || null;
          if (check.bindRows) ok('v29', 'the row records are the displayed rows, in order', !!q && !!q.ui && Array.isArray(q.ui.rowLabels) && same(q.ui.rowLabels.map((x) => x.id), q.ui.rows), { records: q && q.ui && q.ui.rowLabels && q.ui.rowLabels.map((x) => x.id), rows: q && q.ui && q.ui.rows });
          if (check.bindRows) { const rl = q && q.ui && Array.isArray(q.ui.rowLabels) ? q.ui.rowLabels : null; const add = check.added || []; wantExtra = rl && add.every((id) => rl.some((x) => x.id === id && typeof x.text === 'string' && x.text.length)) ? [...add.map((id) => rl.find((x) => x.id === id).text), ...(check.values || [])] : null; }
          ok('v29', 'the extra texts are exactly ' + (check.bindRows ? 'the added rows\' label texts (row records) and the values ' + JSON.stringify(check.values || []) : JSON.stringify(check.extra)) + ', in this order', !!extra && !!wantExtra && same(extra, wantExtra), { extra, want: wantExtra });
          ok('v29', 'the stock texts appear in stock order', !!a && !!b && same(a.filter((t) => b.includes(t)), b), null);
          const rows = q && q.ui ? q.ui.rows : null, rrows = refQ(check.ref.session, check.ref.op);
          const added = check.added || [0x3d6f, 0x3d70];
          ok('v29', 'rows: candidate = reference rows + ' + added.map((x) => '0x' + x.toString(16)).join(', '), !!rows && !!rrows && !!rrows.ui && same(rows, [...rrows.ui.rows, ...added]), { rows, reference: rrows && rrows.ui && rrows.ui.rows });
        }
      }
      break;
    }
    case 'strings': {
      const got = q && q.ui && Array.isArray(q.ui.texts) ? q.ui.texts : null;
      for (const w of check.want) ok('v29', 'literal: string 0x' + w.id.toString(16) + ' is the full text', !!got && got.some((x) => x.id === w.id && x.text === w.text), { got });
      break;
    }
    case 'uiMatch': {
      const r = refQ(check.ref.session, check.ref.op);
      const a = q && q.ui, b = r && r.ui;
      const pick = (u) => u && u.chooser ? { title: u.chooser.title, help: u.chooser.help, parentUi: u.chooser.parentUi, pick: u.pick, texts: u.texts } : null;
      if (check.closed) {
        ok('v29', 'evidence: the chooser closed on both arms', !!a && !!b && a.pick === null && b.pick === null, { pick: a && a.pick, control: b && b.pick });
        ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': the committed 0x4671[0]', !!q && !!r && Number.isInteger(q.cells && q.cells.c4671) && q.cells.c4671 === (r.cells && r.cells.c4671), { got: q && q.cells && q.cells.c4671, want: r && r.cells && r.cells.c4671 });
        break;
      }
      ok('v29', 'evidence: a chooser is drawn on both arms', !!a && !!b && ['on', 'off'].includes(a.pick) && ['on', 'off'].includes(b.pick), { pick: a && a.pick, control: b && b.pick });
      ok('v29', 'evidence: both string reads succeeded on each arm', [a, b].every((u) => u && Array.isArray(u.texts) && u.texts.length === 2 && u.texts.every((x) => typeof x.text === 'string' && x.text.length > 0 && !x.error)), null);
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': chooser title, help, parent and rendered pick', !!pick(a) && !!pick(b) && same(pick(a), pick(b)), { got: pick(a), want: pick(b) });
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': 0x4671[0]', !!q && !!r && Number.isInteger(q.cells && q.cells.c4671) && q.cells.c4671 === (r.cells && r.cells.c4671), { got: q && q.cells && q.cells.c4671, want: r && r.cells && r.cells.c4671 });
      break;
    }
    case 'linkSet': {
      const ev = events(q, 'set-link') || [];
      ok('v29', 'evidence: exactly one set-link, link ' + check.link + ', created ' + check.created, ev.length === 1 && ev[0].link === check.link && ev[0].created === check.created, { events: ev });
      break;
    }
    case 'mirror': {
      ok('v29', 'literal: the AF-ON mirror', !!after && same(after.mirror71, check.want), { got: after && after.mirror71 });
      break;
    }
    case 'planted': {
      const c = after && Array.isArray(after.cells5b82) ? after.cells5b82 : null;
      const UNNAMED = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 14, 15];
      ok('v29', 'literal: the planted unnamed 0x5b82 cells', !!c && same(UNNAMED.map((i) => c[i]), check.words), { got: c && UNNAMED.map((i) => c[i]) });
      break;
    }
    case 's1Std': {
      const r = refState(check.ref.session, check.ref.op);
      const tg = after && after.target, tb0 = before && before.target;
      const b9s = q && q.cells && Number.isInteger(q.cells.c1e01) ? q.cells.c1e01 : null;
      const want = after && after.half && b9s !== null ? consumerOfLive(after.half, b9s) : null;
      const rq = refQ(check.ref.session, check.ref.op);
      const rwant = r && r.half && rq && rq.cells && Number.isInteger(rq.cells.c1e01) ? consumerOfLive(r.half, rq.cells.c1e01) : null;
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': the control consumer is its standard publication', !!rwant && !!r.target && same(r.target, rwant), { got: r && r.target, want: rwant });
      ok('v29', 'layout(T42): S1 publishes the standard cells (consumerOf(live))', !!want && !!tg && same(tg, want) && !!after.halfTarget && same(after.halfTarget, want), { got: tg, half: after && after.halfTarget, want });
      const a = after && after.half, b = r && r.half;
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': standard point + ' + check.delta + ' = control', !!a && !!b && a.k88b2[0] + check.delta === b.k88b2[0], { got: a && a.k88b2, control: b && b.k88b2 });
      const strip = (h) => { if (!h) return null; const c = JSON.parse(JSON.stringify(h)); delete c.k88b2; c.k5962 = c.k5962.slice(1); return c; };
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': every other live cell equals the control', !!a && !!b && same(strip(a), strip(b)) && a.k5962[0] === a.k88b2[0], { got: strip(a), control: strip(b) });
      break;
    }
    case 'live': {
      const v = after && after.half && Array.isArray(after.half[check.key]) ? after.half[check.key][check.index] : undefined;
      ok('v29', 'readback: live ' + check.key + '[' + check.index + '] = ' + check.value, v === check.value, { got: v });
      break;
    }
    case 'writeOrder': {
      const w = q && Array.isArray(q.writes) ? q.writes : null;
      ok('v29', 'literal: the setter write order ' + JSON.stringify(check.want), !!w && same(w, check.want), { got: w });
      break;
    }
    case 'freeDelta': {
      const rb = refState(check.refBefore.session, check.refBefore.op), ra = refState(check.refAfter.session, check.refAfter.op);
      const dC = rb && ra && rb.half && ra.half ? ra.half.k88b2[0] - rb.half.k88b2[0] : null;
      const dQ = before && after && before.half && after.half ? after.half.k88b2[0] - before.half.k88b2[0] : null;
      ok('v29', 'ref: the standard point moves by the control delta (non-zero)', Number.isInteger(dC) && dC !== 0 && dQ === dC, { candidate: dQ, control: dC });
      const cl = events(q, 'claim');
      ok('v29', 'evidence: no claim; screen ' + check.screen, !!cl && cl.length === 0 && !!after && after.screen === check.screen && !!ra && ra.screen === check.screen, { screen: after && after.screen, control: ra && ra.screen });
      break;
    }
    case 'rowLabel': {
      const lab = q && q.ui ? q.ui.linkRowLabel : null;
      ok('v29', 'the 0x3D70 row record names label 0x' + check.label.toString(16), lab === check.label, { got: lab });
      const rl = q && q.ui && Array.isArray(q.ui.rowLabels) ? q.ui.rowLabels.find((x) => x.id === 0x3d70) : null;
      ok('v29', 'GetString of the 0x3D70 row label returns ' + JSON.stringify(check.text), !!rl && rl.label === check.label && rl.text === check.text, { row: rl });
      ok('v29', 'the screen shows that label text', !!after && Array.isArray(after.texts) && after.texts.includes(check.text), { texts: after && after.texts });
      break;
    }
    case 'mirrorByte': {
      const v = after && Array.isArray(after.mirror71) ? after.mirror71[check.offset] : undefined;
      ok('v29', 'readback: AF-ON mirror byte 0x' + check.offset.toString(16) + ' = ' + check.value, v === check.value, { got: v });
      break;
    }
    case 'closed': {
      ok('v29', 'evidence: a valid frame was rendered', !!q && !!q.ui && typeof q.ui.frame === 'string' && q.ui.frame.length === 64, null);
      ok('v29', 'evidence: the chooser closed (no two-box chooser drawn), the menu shown', !!q && !!q.ui && q.ui.pick === null && !!after && after.screen === 'menu', { pick: q && q.ui && q.ui.pick, screen: after && after.screen });
      ok('v29', 'evidence: the settings list is shown with its highlight on ' + JSON.stringify(check.row) + ' (an open chooser has no list highlight)', !!after && after.highlight === check.row, { highlight: after && after.highlight });
      ok('v29', 'evidence: the sibling row ' + JSON.stringify(check.sibling) + ' (not part of the chooser) is drawn', !!after && Array.isArray(after.texts) && after.texts.includes(check.sibling), { texts: after && after.texts });
      break;
    }
    case 'titleBand': {
      const got = q && q.ui ? q.ui.titleBand : null;
      ok('v29', 'sealed: the page title band hash', got === check.want, { got });
      break;
    }
    case 'liveMatch': {
      const r = refState(check.ref.session, check.ref.op);
      for (const k of check.keys) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': live ' + k, !!after && !!after.half && !!r && !!r.half && after.half[k] !== undefined && same(after.half[k], r.half[k]), { got: after && after.half && after.half[k], want: r && r.half && r.half[k] });
      break;
    }
    case 'edgeMatch': {
      const r = refState(check.ref.session, check.ref.op);
      const sp = r && r.half && Array.isArray(r.half.k88b2) ? r.half.k88b2[0] : null;
      const tg = after && after.target;
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ': consumer position = control live 0x88b2[0]', Number.isInteger(sp) && !!tg && (tg[0] | (tg[1] << 8)) === sp, { got: tg && (tg[0] | (tg[1] << 8)), control: sp });
      ok('v29', 'evidence: no claim was refused and the move was a held one (owner 2)', after && after.owner === 2, { owner: after && after.owner });
      break;
    }
    case 'bankMatch': {
      const a = refState(check.refBefore.session, check.refBefore.op), b = refState(check.refAfter.session, check.refAfter.op);
      const ka = a && a.half ? a.half.k5962 : null, kb = b && b.half ? b.half.k5962 : null;
      const changed = ka && kb ? ka.map((v, i) => (v !== kb[i] ? i : -1)).filter((i) => i >= 0) : null;
      ok('v29', 'ref: the control changed exactly one 0x5962 index', !!changed && changed.length === 1, { changed, before: ka, after: kb });
      const mv = events(q, 'move'), ml = events(q, 'move-linked');
      ok('v29', 'evidence: one move event and no move-linked event', !!mv && !!ml && mv.length === 1 && ml.length === 0, { n: mv ? mv.length : null, linked: ml ? ml.length : null });
      ok('v29', 'the candidate moved the control bank', !!changed && changed.length === 1 && !!mv && mv.length === 1 && mv[0].bank === changed[0], { candidate: mv && mv[0] ? mv[0].bank : null, control: changed });
      const e0 = mv && mv[0];
      ok('v29', 'the candidate mirror bank changed to the event point, and the consumer published it', !!e0 && e0.to !== e0.from && posOf(before, e0.bank) === e0.from && posOf(after, e0.bank) === e0.to && !!after && !!after.target && (after.target[0] | (after.target[1] << 8)) === e0.to, { event: e0 });
      break;
    }
    case 'pick': {
      const got = q && q.ui ? q.ui.pick : null;
      ok('v29', 'literal: rendered highlight ' + check.want, got === check.want, { got });
      break;
    }
    case 'cells': {
      for (const [name, want] of Object.entries(check.want || {})) {
        const got = q && q.cells ? q.cells[name] : undefined;
        const sub = (g, w) => (w !== null && typeof w === 'object' && !Array.isArray(w) ? g !== null && typeof g === 'object' && Object.keys(w).every((k) => sub(g[k], w[k])) : same(g, w));
        ok('v29', 'literal cells.' + name + ' (named keys)', got !== undefined && got !== null && sub(got, want), { got, want });
      }
      break;
    }
    default:
      ok('v29', 'kind', false, { kind: check.kind });
  }
}
