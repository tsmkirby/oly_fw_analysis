// Thirty-sixth step: R13 stock regression. v-k-reg (genuine stock image: no overlay, no hook, no row) and v-q-reg (the
// candidate: hook and row, link Off, AF-ON never pressed) run the same operations with paired tags. Kind pair { ref,
// texts }: target, halfTarget and screen equal the paired stock op's after-state; with texts 'equal' the drawn screen
// texts are equal; with texts 'stockSubset' (the AF Button page) every stock text is present and the extra candidate
// texts are exactly those of the rows stock does not have (0x3D6F and 0x3D70, from q.ui.rows).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["'pick', 'producer', 'edge']);", "'pick', 'producer', 'edge', 'pair']);"],
  ["    case 'pick': {",
   "    case 'pair': {\n"
   + "      const r = refState(check.ref.session, check.ref.op);\n"
   + "      for (const f of ['target', 'halfTarget', 'screen']) ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':' + f, !!r && !!after && same(after[f], r[f]), { got: after && after[f], want: r && r[f] });\n"
   + "      if (check.texts) {\n"
   + "        const a = after && Array.isArray(after.texts) ? after.texts : null, b = r && Array.isArray(r.texts) ? r.texts : null;\n"
   + "        if (check.texts === 'equal') ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':texts equal', !!a && !!b && same(a, b), { got: a, want: b });\n"
   + "        else {\n"
   + "          const extra = a && b ? a.filter((t) => !b.includes(t)) : null;\n"
   + "          ok('v29', 'ref:' + check.ref.session + ':' + check.ref.op + ':every stock text present', !!a && !!b && b.every((t) => a.includes(t)), { missing: a && b ? b.filter((t) => !a.includes(t)) : null });\n"
   + "          ok('v29', 'literal: the extra texts are the added rows (' + check.extra.join(', ') + ')', !!extra && extra.every((t) => check.extra.some((x) => t.includes(x))), { extra });\n"
   + "          const rows = q && q.ui ? q.ui.rows : null, rrows = refQ(check.ref.session, check.ref.op);\n"
   + "          ok('v29', 'rows: candidate = stock rows + 0x3D6F, 0x3D70', !!rows && !!rrows && !!rrows.ui && same(rows, [...rrows.ui.rows, 0x3d6f, 0x3d70]), { rows, stock: rrows && rrows.ui && rrows.ui.rows });\n"
   + "        }\n"
   + "      }\n"
   + "      break;\n"
   + "    }\n"
   + "    case 'pick': {"],
]);
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); };
rep("const SESSIONS = {\n",
`// R13: the paired regression route; texts are captured on the menu pages (screenText)
function regOps(p, stockId) {
  const ref = (tag) => (stockId ? { v29Check: { kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag } } } : {});
  const refT = (tag, texts, extra) => (stockId ? { v29Check: { kind: 'pair', ref: { session: stockId, op: 'vkr-' + tag }, texts, ...(extra ? { extra } : {}) } } : {});
  const ops = [];
  for (const dir of ['right', 'down', 'left', 'up']) {
    ops.push(k2(p + '-free-' + dir + '-down', dir, 'down', 80, ref('free-' + dir + '-down')), k2(p + '-free-' + dir + '-up', dir, 'up', 450, ref('free-' + dir + '-up')));
  }
  ops.push(k2(p + '-close-down', 'ok', 'down', 80, ref('close-down')), k2(p + '-close-up', 'ok', 'up', 450, ref('close-up')));
  ops.push(k2(p + '-s1-down', 's1', 'down', 80, ref('s1-down')), k2(p + '-s1-up', 's1', 'up', 400, ref('s1-up')));
  ops.push(...pair(p + '-menu', 'menu'));
  for (const title of ['1.AF', '2.AF', '3.AF', '4.AF']) {
    const tag = 'page-' + title.replace('.', '');
    ops.push({ id: p + '-' + tag, action: 'seekTitle', key: 'left', title, max: 40, downIdle: 80, upIdle: 450, idleMs: 0, screenText: true, ...refT(tag, 'equal') });
  }
  ops.push({ id: p + '-page-2AF-again', action: 'seekTitle', key: 'left', title: '2.AF', max: 40, downIdle: 80, upIdle: 450, idleMs: 0 });
  ops.push({ id: p + '-afbutton', action: 'walk', pattern: 'AF Button$', idleMs: 300, screenText: true, ...refT('afbutton', 'stockSubset', ['AF Target Mode', 'AF-ON Position Link']) });
  ops.push({ id: p + '-home', action: 'home', max: 6, idleMs: 300 });
  return ops;
}
function regStockSession() {
  const p = 'vkr';
  return { id: 'v-k-reg', kind: 'persist', role: 'k1', hooks: false, overlay: null, image: 'stock', help: false, rowLabel: false,
    writerCalls: null, v29: true, persist: true, clock: T15_CLOCK, explanation: 'v29 R13 genuine stock: free arrows, the direct screen, S1 and the AF menu pages. EMULATOR-ONLY. Role: behaviour.', change: 'none',
    ops: [...bootFor(p, false), ...regOps(p, null)] };
}
function regCandSession() {
  const p = 'vqr';
  return v29Persist('v-q-reg', 'v29 R13 candidate, link Off and AF-ON never pressed: the same operations as v-k-reg, each op equal to stock except the added AF Button rows.', [...bootFor(p, true), ...regOps(p, 'v-k-reg')]);
}

const SESSIONS = {
`);
rep("  'v-k-caf': cafControlSession(),\n", "  'v-k-caf': cafControlSession(),\n  'v-k-reg': regStockSession(),\n  'v-q-reg': regCandSession(),\n");
rep("export const V29_ORDER = ['v-k-caf',", "export const V29_ORDER = ['v-k-caf', 'v-k-reg',");
rep("'v-p-row-map', 'v-p-caf'];", "'v-p-row-map', 'v-p-caf', 'v-q-reg'];");
rep("  'v29-caf': ['v-k-caf', 'v-p-caf'],\n", "  'v29-caf': ['v-k-caf', 'v-p-caf'],\n  'v29-reg': ['v-k-reg', 'v-q-reg'],\n");
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
