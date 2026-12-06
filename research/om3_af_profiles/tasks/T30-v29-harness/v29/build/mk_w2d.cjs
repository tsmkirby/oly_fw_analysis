// W2d (T43 decision), plan and completion:
// - v-p-link: a same-point Small -> Mid change of the standard zone (linkPub at P1 both times).
// - rows: the full owner texts (strings) at the first open; v-k-evf (genuine stock) runs the same EVF ops and the
//   candidates' EVF ops add uiMatch against it; v-q-reg's AF Button page is also compared with the K2 page (added 0x3D70
//   only: the T15 row 0x3D6F is validated as present in K2's own rows).
// - persistence: linkSet on every row commit (created true only where no profile existed); the full factory mirror at
//   creation (v-p-new); the planted v3 words read back (v-p-v3); v-p-save's final document against the K2 store control
//   (storeCompare, as the T15 saves).
// - R12: the C-AF candidate's S1 ops pair with the K2 control's.
// - Completion: plan_v16 exports V29_BOUNDARIES; exec_v23 lists them in every completion whose plan has a v29 session;
//   launch_v29 requires them through exitcheck_v29.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('plan_v16.mjs', [
  // link: Small -> Mid at the same point
  ["  ops.push(k2(p + '-small-afon-up', 'afon', 'up', 300));\n",
   "  ops.push(k2(p + '-small-afon-up', 'afon', 'up', 300));\n"
   + "  // W2d: the standard zone changes Small -> Mid at the same point; the linked publication keeps P1 and AF-ON's own zone\n"
   + "  ops.push(...setStd(p + '-mid', 5, 3));\n"
   + "  ops.push(k2(p + '-mid-afon-down', 'afon', 'down', 200, { v29Check: { kind: 'linkPub', standard: { kind: 3, pos: p1 }, own: { pos: own } } }));\n"
   + "  ops.push(k2(p + '-mid-afon-up', 'afon', 'up', 300));\n"],
  // rows: the full texts at the first open
  ["  ops.push(...open('open1', 'off'));\n",
   "  ops.push(...open('open1', 'off'));\n"
   + "  ops[ops.length - 1] = { ...ops[ops.length - 1], v29Check: [...ops[ops.length - 1].v29Check, { kind: 'strings', want: [{ id: 0x12f0, text: V29_LINK_TEXT.label }, { id: 0x12f1, text: V29_LINK_TEXT.help }] }] };\n"],
  // persistence: linkSet on rowSet commits, by a parameter
  ["function rowSet(p, value) {\n  return [", "function rowSet(p, value, created = null) {\n  const set = created === null ? {} : { v29Check: { kind: 'linkSet', link: value, created } };\n  return ["],
  ["    ...pair(p + '-commit', 'ok'),\n    ...pair(p + '-up1', 'up'),", "    k2(p + '-commit-down', 'ok', 'down', 80, set), k2(p + '-commit-up', 'ok', 'up', 450),\n    ...pair(p + '-up1', 'up'),"],
  ["  ops.push(...rowSet(p + '-on', true));\n  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(C2, own, V29_STEPS), idleMs: 0 });",
   "  ops.push(...rowSet(p + '-on', true, true));\n  ops.push({ id: p + '-seed', action: 'mirror', bytes: v29Mirror(C2, own, V29_STEPS), idleMs: 0 });"],
  ["  ops.push(...rowSet(p + '-on', true));\n  ops.push({ id: p + '-seed', action: 'mirror', bytes: seed, idleMs: 0 });",
   "  ops.push(...rowSet(p + '-on', true, true));\n  ops.push({ id: p + '-seed', action: 'mirror', bytes: seed, idleMs: 0 });"],
  ["  const on = rowSet(p + '-on', true), off = rowSet(p + '-off', false);\n  on.find((o) => o.id === p + '-on-commit-down').v29Check = { kind: 'stored', link: true, legacy: { mirror: seed } };\n  off.find((o) => o.id === p + '-off-commit-down').v29Check = { kind: 'stored', link: false, legacy: { mirror: seed } };",
   "  const on = rowSet(p + '-on', true), off = rowSet(p + '-off', false);\n  on.find((o) => o.id === p + '-on-commit-down').v29Check = [{ kind: 'linkSet', link: true, created: false }, { kind: 'stored', link: true, legacy: { mirror: seed } }];\n  off.find((o) => o.id === p + '-off-commit-down').v29Check = [{ kind: 'linkSet', link: false, created: false }, { kind: 'stored', link: false, legacy: { mirror: seed } }];"],
  ["    { id: p + '-plant', action: 'plantRecord', fixture: 'v29-v3seed', cells: [...V29_V3SEED], idleMs: 0 },",
   "    { id: p + '-plant', action: 'plantRecord', fixture: 'v29-v3seed', cells: [...V29_V3SEED], idleMs: 0, v29Check: { kind: 'planted', words: [...V29_V3SEED] } },"],
  ["  on.find((o) => o.id === p + '-on-commit-down').v29Check = { kind: 'stored', link: true, legacy: { mirror: v29FactoryMirror() } };",
   "  on.find((o) => o.id === p + '-on-commit-down').v29Check = [{ kind: 'linkSet', link: true, created: true }, { kind: 'mirror', want: v29FactoryMirror() }, { kind: 'stored', link: true, legacy: { mirror: v29FactoryMirror() } }];"],
  ["  return v29Persist('v-p-save', 'v29 R9: link On through the row, a held move of the own point with standard All, the owed v4 store, then the stock menu save.', ops);",
   "  return v29Persist('v-p-save', 'v29 R9: link On through the row, a held move of the own point with standard All, the owed v4 store, then the stock menu save.', ops, { after: [{ kind: 'storeCompare', with: 'p-k2-save', op: 'vps-right-up', control: 'pk2-presave' }] });"],
  // R12: S1 against the K2 control
  ["    ['s1-down', 's1', 'down', 80, []], ['s1-up', 's1', 'up', 400, []],\n  ];\n  return steps.map(",
   "    ['s1-down', 's1', 'down', 80, candidate ? [{ kind: 'pair', ref: { session: 'v-k-caf', op: 'vkc-s1-down' } }] : []], ['s1-up', 's1', 'up', 400, candidate ? [{ kind: 'pair', ref: { session: 'v-k-caf', op: 'vkc-s1-up' } }] : []],\n  ];\n  return steps.map("],
  // boundaries
  ["export const V29_ORDER = [",
   "// W2d: the accepted BOUNDARY and OPEN cases (T40, T41, T43 decisions; PLAN R4, R5, R7, R12), listed in every completion\n"
   + "export const V29_BOUNDARIES = Object.freeze([\n"
   + "  'BOUNDARY R5: the hold-ended, earlier-hold and record-reloaded drops are not produced by key delivery (every key edge settles); tested in test_v30 through the production settle wrapper',\n"
   + "  'BOUNDARY R12: Subject Detect Human stops both arms at the first AF-ON release (OM-Emu S-CPU3, dev d11/d12); R12 runs with C-AF and Subject Detect Off',\n"
   + "  'OPEN R4: 0x2c takes no setter write; its cases and the change-bank selection are not measured',\n"
   + "  'OPEN R7: a direct-editor entry that reads the working copy before any free arrow is left for the owner hardware stage',\n"
   + "]);\n"
   + "export const V29_ORDER = ["],
]);
// EVF stock session and uiMatch, and the K2 page comparison, appended to the session table
edit('plan_v16.mjs', [
  ["const SESSIONS = {\n",
   "// W2d: the EVF route on genuine stock (the same ops as the candidates' EVF segment), and uiMatch on the candidates\n"
   + "function evfStock() {\n"
   + "  const src = rowSession('v-p-row', 'vpr', {}).ops.filter((o) => o.id.startsWith('vpr-evf-'));\n"
   + "  const ops = [...bootFor('vkv', false), ...src.map((o) => ({ ...o, id: o.id.replace(/^vpr-/, 'vkv-') }))];\n"
   + "  return { id: 'v-k-evf', kind: 'persist', role: 'k1', hooks: false, overlay: null, image: 'stock', help: false, rowLabel: false, writerCalls: null, v29: true, persist: true, clock: T15_CLOCK,\n"
   + "    explanation: 'v29 R8 genuine stock: the EVF Auto Switch route and toggles. EMULATOR-ONLY. Role: behaviour.', change: 'none', ops };\n"
   + "}\n"
   + "function withEvfMatch(sess, p) {\n"
   + "  const MATCH = ['-evf-row', '-evf-right-up', '-evf-ok-up', '-evf-reopen-up', '-evf-left-up', '-evf-ok2-up'];\n"
   + "  return { ...sess, ops: sess.ops.map((o) => {\n"
   + "    const tail = MATCH.find((m) => o.id === p + m);\n"
   + "    if (!tail) return o;\n"
   + "    const prev = o.v29Check ? (Array.isArray(o.v29Check) ? o.v29Check : [o.v29Check]) : [];\n"
   + "    return { ...o, v29Check: [...prev, { kind: 'uiMatch', ref: { session: 'v-k-evf', op: 'vkv' + tail } }] };\n"
   + "  }) };\n"
   + "}\n"
   + "function withK2Page(sess) {\n"
   + "  return { ...sess, ops: sess.ops.map((o) => (o.id !== 'vqr-afbutton' ? o : { ...o, v29Check: [...o.v29Check, { kind: 'pair', ref: { session: 'v-k2-reg', op: 'vkk-afbutton' }, fields: ['screen'], texts: 'stockSubset', extra: ['AF-ON Position Link', 'Off'], added: [0x3d70] }] })) };\n"
   + "}\n"
   + "const SESSIONS = {\n"],
  ["  'v-p-row': rowSession('v-p-row', 'vpr', {}),\n  'v-p-row-map': rowSession('v-p-row-map', 'vpm', { linkMap: 1 }),\n",
   "  'v-k-evf': evfStock(),\n  'v-p-row': withEvfMatch(rowSession('v-p-row', 'vpr', {}), 'vpr'),\n  'v-p-row-map': withEvfMatch(rowSession('v-p-row-map', 'vpm', { linkMap: 1 }), 'vpm'),\n"],
  ["  'v-q-reg': regCandSession(),\n", "  'v-q-reg': withK2Page(regCandSession()),\n"],
  ["export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass', 'v-k-r7', 'v-k-edges',", "export const V29_ORDER = ['v-k-caf', 'v-k-reg', 'v-k2-reg', 'v-k-bypass', 'v-k-r7', 'v-k-edges', 'v-k-evf',"],
  ["  'v29-row': ['v-p-row', 'v-p-row-map'],\n", "  'v29-row': ['v-k-evf', 'v-p-row', 'v-p-row-map'],\n"],
]);
edit('exec_v23.mjs', [
  ["import { expectedOps, expectedOpsFor, commitOps, sessionsOf, sessionsFor, table } from './plan_v16.mjs';",
   "import { V29_BOUNDARIES, expectedOps, expectedOpsFor, commitOps, sessionsOf, sessionsFor, table } from './plan_v16.mjs';"],
  ["    executed, expected: expectedHere().length, realOnlySkipped, deliveries,",
   "    executed, expected: expectedHere().length, realOnlySkipped, deliveries,\n    boundaries: sessions.some((s) => s.v29) ? [...V29_BOUNDARIES] : [],"],
]);
edit('launch_v29.mjs', [
  ["  const { expectedOpsFor, sessionsFor } = await import(pathToFileURL(planFile).href);", "  const { expectedOpsFor, sessionsFor, V29_BOUNDARIES } = await import(pathToFileURL(planFile).href);"],
  ["recorderSessions, persistSessions, run4Required:", "recorderSessions, persistSessions, boundaries: sessionsFor(opt.plan, mode).some((s) => s.v29) ? [...V29_BOUNDARIES] : [], run4Required:"],
]);
edit('exitcheck_v29.mjs', [
  ["  if (want.run4Required && !(c.run4Rows > 0)) problems.push('run-4 regression not run');",
   "  if (want.run4Required && !(c.run4Rows > 0)) problems.push('run-4 regression not run');\n"
   + "  // v29 (T43 W2d): the accepted BOUNDARY and OPEN cases are listed in the completion exactly as the plan states them\n"
   + "  if (want.boundaries !== undefined && JSON.stringify(c.boundaries || []) !== JSON.stringify(want.boundaries)) problems.push('completion boundaries differ from the plan');"],
]);
console.log('ok');
