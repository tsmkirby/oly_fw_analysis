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
export const V29_KINDS = Object.freeze(['move', 'moveLinked', 'noMove', 'skip', 'cells', 'free', 'linkPub', 'linkAll', 'stored', 'rowIds', 'chooser', 'pick', 'producer', 'edge', 'pair', 'bankMatch']);
const POSE_OF_BANK = Object.freeze({ 0: 'landscape', 4: 'exif6', 2: 'exif8' });
// The claim sites (afon_hooks_v15 QM_CALLS), literals of the accepted T30 design.
const SITE_FIRST = 0x61081e41;
const SITE_SECOND = 0x61081e59;
const DIR_CODE = Object.freeze({ up: 0x100000a, down: 0x100000e, left: 0x1000012, right: 0x1000016 });

export function judgeV29(judge, opId, check, before, after, q, refState, refQ = () => null) {
  const ok = (field, source, cond, detail) => judge.result(opId, field, source, !!cond, detail ?? null);
  switch (check.kind) {
    case 'move':
    case 'moveLinked': {
      const linked = check.kind === 'moveLinked';
      const { to, stopped } = grid(check.from, check.dir, check.step, check.preset);
      ok('v29', 'literal: the move is not a stop', !stopped && to !== check.from, { to });
      const ev = events(q, linked ? 'move-linked' : 'move');
      const one = ev && ev.length === 1 ? ev[0] : null;
      ok('v29', 'evidence: exactly one ' + (linked ? 'move-linked' : 'move') + ' event', !!one, { n: ev ? ev.length : null });
      ok('v29', 'grid_v29: event bank/from/to/step/zone = literals', one && one.bank === check.bank && one.from === check.from && one.to === to
        && same(one.step, check.step) && one.zone === check.zone, { event: one, want: { bank: check.bank, from: check.from, to, step: check.step, zone: check.zone } });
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
      // T42 layout: consumer +0 is the position (u16); +2..+9 are the zone fields, which a move does not change
      const tg = after && after.target, tb = before && before.target;
      ok('v29', 'layout(T42): consumer position = to', tg && (tg[0] | (tg[1] << 8)) === to, { got: tg && (tg[0] | (tg[1] << 8)), want: to });
      ok('v29', 'layout(T42): consumer zone fields (+2..+9) unchanged', tg && tb && same(tg.slice(2), tb.slice(2)), { got: tg && tg.slice(2), want: tb && tb.slice(2) });
      if (check.ref) { const ref = refState(check.ref.session, check.ref.op); ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':target', ref && tg && same(tg, ref.target), { got: tg, want: ref && ref.target }); }
      break;
    }
    case 'noMove': {
      const moved = (events(q, 'move') || []).length + (events(q, 'move-linked') || []).length;
      ok('v29', 'evidence: no move event', q && Array.isArray(q.qm) && moved === 0, { moved });
      const claims = events(q, 'claim') || [];
      if (check.trigger === 'releaseClaimless' || check.trigger === 'free') ok('v29', 'evidence: no press claim (' + check.trigger + ')', claims.every((c) => c.kind !== 'press'), { claims: claims.length });
      if (check.trigger === 'afonUp') ok('v29', 'owner 2 -> not 2', before && after && before.owner === 2 && after.owner !== 2, { before: before && before.owner, after: after && after.owner });
      if (!['releaseClaimless', 'free', 'afonUp'].includes(check.trigger)) ok('v29', 'trigger', false, { trigger: check.trigger });
      ok('v29', 'mirror unchanged', before && after && same(after.mirror71, before.mirror71), null);
      ok('v29', 'live cells unchanged', before && after && before.half && same(after.half, before.half), null);
      if (check.trigger === 'afonUp') {
        // AF-ON up restores the standard publication: consumer position = the live standard point (T42 layout)
        const tg = after && after.target, sp = live(after, '88b2');
        ok('v29', 'layout(T42): consumer position = live 0x88b2[0] (standard publication)', tg && sp && (tg[0] | (tg[1] << 8)) === sp[0], { got: tg && (tg[0] | (tg[1] << 8)), want: sp && sp[0] });
      } else ok('v29', 'target unchanged', before && after && same(after.target, before.target), null);
      break;
    }
    case 'skip': {
      const code = DIR_CODE[check.dir];
      const ms = events(q, 'mode-skip') || [];
      ok('v29', 'evidence: one mode-skip', ms.length === 1, { n: ms.length });
      const claims = (events(q, 'claim') || []).filter((c) => c.kind === 'press' && c.d0 === code);
      ok('v29', 'evidence: press claim at 0x61081e41, queued', claims.some((c) => c.site === SITE_FIRST && c.queued === true), null);
      ok('v29', 'evidence: press claim at 0x61081e59, not queued', claims.some((c) => c.site === SITE_SECOND && c.queued === false), null);
      break;
    }
    case 'free': {
      // a stock arrow outside a hold: no claim, no mode skip; the standard point moves from -> to (stock step, T42)
      const claims = events(q, 'claim');
      const ms = events(q, 'mode-skip');
      ok('v29', 'evidence: no claim and no mode-skip', claims && ms && claims.length === 0 && ms.length === 0, { claims: claims && claims.length, modeSkips: ms && ms.length });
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
      if (check.zoneRef) { const z = refState(check.zoneRef.session, check.zoneRef.op); ok('v29', 'ref:' + check.zoneRef.session + ':' + check.zoneRef.op + ':target zone fields (+2..+9)', z && tg && same(tg.slice(2), z.target.slice(2)), { got: tg && tg.slice(2), want: z && z.target.slice(2) }); }
      const lc = events(q, 'link-cache') || [];
      if (!check.negate) ok('v29', 'evidence: link-cache carries the standard point', lc.length >= 1 && lc[lc.length - 1].pos === check.standard.pos && lc[lc.length - 1].kind === check.standard.kind, { cache: lc[lc.length - 1] || null });
      else ok('v29', 'evidence: no link-cache (link Off)', lc.length === 0, { n: lc.length });
      break;
    }
    case 'stored': {
      const sb = before && before.persist ? before.persist.stores : undefined, sa = after && after.persist ? after.persist.stores : undefined;
      ok('v29', 'a completed store in this op (persist stores rose)', Number.isInteger(sb) && Number.isInteger(sa) && sa > sb, { before: sb, after: sa });
      const cells = after && Array.isArray(after.cells5b82) && after.cells5b82.length === 16 ? after.cells5b82 : null;
      const dec = cells ? decode(recordOfCells(cells)) : null;
      ok('v29', 'codec v4: the cells decode as version 4', !!dec && dec.version === 4, { cells });
      ok('v29', 'literal: link ' + check.link, !!dec && dec.link === check.link, { link: dec ? dec.link : null });
      const lm = check.legacy && check.legacy.mirror ? check.legacy.mirror : (check.legacy && check.legacy.ref ? (refState(check.legacy.ref.session, check.legacy.ref.op) || {}).mirror71 : null);
      let want = null;
      try { want = lm ? profileOf(lm) : null; } catch { want = null; }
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
      for (const f of ['parentUi', 'title', 'help']) if (check[f] !== undefined) ok('v29', 'literal: chooser ' + f + ' 0x' + check[f].toString(16), !!c && c[f] === check[f], { got: c ? c[f] : null });
      break;
    }
    case 'producer': {
      const a = q ? q.producer : null, r = refQ(check.ref.session, check.ref.op), b = r ? r.producer : null;
      ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':_DAT_62b7f9b8', !!a && !!b && a.dat === b.dat, { got: a && a.dat, want: b && b.dat });
      if (check.count) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':FUN_61086a44 entries', !!a && !!b && a.calls61086a44 === b.calls61086a44, { got: a && a.calls61086a44, want: b && b.calls61086a44 });
      else ok('v29', 'recorded: FUN_61086a44 entries (the T33 skip op; not judged equal)', !!a && !!b, { got: a && a.calls61086a44, control: b && b.calls61086a44 });
      break;
    }
    case 'edge': {
      const { stopped } = grid(check.from, check.dir, check.step, check.preset);
      ok('v29', 'grid_v29: the literal start is a stop in this direction', stopped, null);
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
      for (const f of (check.fields || ['target', 'halfTarget', 'screen'])) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':' + f, !!r && !!after && same(after[f], r[f]), { got: after && after[f], want: r && r[f] });
      if (check.texts) {
        const a = after && Array.isArray(after.texts) ? after.texts : null, b = r && Array.isArray(r.texts) ? r.texts : null;
        if (check.texts === 'equal') ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':texts equal', !!a && !!b && same(a, b), { got: a, want: b });
        else {
          const extra = a && b ? a.filter((t) => !b.includes(t)) : null;
          ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':every stock text present', !!a && !!b && b.every((t) => a.includes(t)), { missing: a && b ? b.filter((t) => !a.includes(t)) : null });
          ok('v29', 'literal: the extra texts are exactly ' + JSON.stringify(check.extra), !!extra && same([...new Set(extra)].sort(), [...check.extra].sort()), { extra });
          const rows = q && q.ui ? q.ui.rows : null, rrows = refQ(check.ref.session, check.ref.op);
          ok('v29', 'rows: candidate = stock rows + 0x3D6F, 0x3D70', !!rows && !!rrows && !!rrows.ui && same(rows, [...rrows.ui.rows, 0x3d6f, 0x3d70]), { rows, stock: rrows && rrows.ui && rrows.ui.rows });
        }
      }
      break;
    }
    case 'bankMatch': {
      const a = refState(check.refBefore.session, check.refBefore.op), b = refState(check.refAfter.session, check.refAfter.op);
      const ka = a && a.half ? a.half.k5962 : null, kb = b && b.half ? b.half.k5962 : null;
      const changed = ka && kb ? ka.map((v, i) => (v !== kb[i] ? i : -1)).filter((i) => i >= 0) : null;
      ok('v29', 'ref: the control changed exactly one 0x5962 index', !!changed && changed.length === 1, { changed, before: ka, after: kb });
      const mv = events(q, 'move') || [];
      ok('v29', 'evidence: one move event', mv.length === 1, { n: mv.length });
      ok('v29', 'the candidate moved the control bank', !!changed && changed.length === 1 && mv.length === 1 && mv[0].bank === changed[0], { candidate: mv[0] ? mv[0].bank : null, control: changed });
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
        ok('v29', 'literal cells.' + name + ' (named keys)', got !== undefined && sub(got, want), { got, want });
      }
      break;
    }
    default:
      ok('v29', 'kind', false, { kind: check.kind });
  }
}
