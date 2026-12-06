// W2a (T43 decision): starting-state readbacks and full consumer expectations from the T42 layout.
// T42 (STATIC, FUN_609b3c79): consumer = position u16, kind (0x84d1[0]), size key (0x9a41[0]), vertical u16
// (0x1dd1[0]), horizontal u16 (0x1dd1[1]), priority (0x1df1[0], cleared for kind 0 and 2, and for kind 3 with vertical
// 3), and the 0x1e01 byte; kind 2 forces position 526. For an AF-ON publication the writer reads the same cells from
// the AF-ON mirror (mirror layout: 0x9a41 at 0x08, 0x1dd1 at 0x16, 0x84d1 at 0x20, 0x1df1 at 0x3f). The 0x1e01 byte is
// not in the mirror; it is taken from the op's before-state consumer (it is a live byte no v29 op changes).
// - move: the mirror bank and the consumer start at from (readbacks); the after consumer equals consumerOf(mirror, to).
// - noMove afonUp: the consumer equals consumerOf(live cells) (the exact standard publication).
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
const edit = (file, pairs) => {
  let s = fs.readFileSync(B + file, 'utf8');
  for (const [a, b] of pairs) { if (s.split(a).length !== 2) throw new Error(file + ' anchor: ' + a.slice(0, 80)); s = s.replace(a, () => b); }
  fs.writeFileSync(B + file, s);
};
edit('relations_v29_v1.mjs', [
  ["export function v29Schema(c) {",
   "// W2a: the T42 consumer record from its source cells\n"
   + "export function consumerOf({ pos, kind, size, v, h, prio, b9 }) {\n"
   + "  const p = kind === 2 ? 526 : pos;\n"
   + "  const pr = kind === 0 || kind === 2 || (kind === 3 && v === 3) ? 0 : prio;\n"
   + "  return [p & 255, p >> 8, kind & 255, size & 255, v & 255, v >> 8, h & 255, h >> 8, pr & 255, b9 & 255];\n"
   + "}\n"
   + "export const consumerOfMirror = (m, pos, b9) => consumerOf({ pos, kind: m[0x20], size: m[0x08], v: m[0x16], h: m[0x17], prio: m[0x3f], b9 });\n"
   + "export const consumerOfLive = (half, b9) => consumerOf({ pos: half.k88b2[0], kind: half.k84d1[0], size: half.k9a41[0], v: half.k1dd1[0], h: half.k1dd1[1], prio: half.k1df1[0], b9 });\n"
   + "export function v29Schema(c) {"],
  // move: readbacks and the full consumer (unlinked from the mirror; linked: AF-ON's zone fields at the standard point)
  ["      // T42 layout: consumer +0 is the position (u16); +2..+9 are the zone fields, which a move does not change\n      const tg = after && after.target, tb = before && before.target;\n",
   "      // W2a: the starting state, read back\n"
   + "      const tb = before && before.target, tg = after && after.target;\n"
   + "      if (!linked) ok('v29', 'readback: mirror bank ' + check.bank + ' starts at from', posOf(before, check.bank) === check.from, { got: posOf(before, check.bank) });\n"
   + "      else ok('v29', 'readback: live 0x88b2[0] starts at from', live(before, '88b2') && live(before, '88b2')[0] === check.from, { got: live(before, '88b2') });\n"
   + "      ok('v29', 'readback: the consumer starts at from', tb && (tb[0] | (tb[1] << 8)) === check.from, { got: tb && (tb[0] | (tb[1] << 8)) });\n"
   + "      if (!linked) { const want = after && after.mirror71 && tb ? consumerOfMirror(after.mirror71, to, tb[9]) : null; ok('v29', 'layout(T42): the full consumer = consumerOf(mirror, to)', !!want && !!tg && same(tg, want), { got: tg, want }); }\n"],
  // noMove afonUp: exact standard publication
  ["        const tg = after && after.target, sp = live(after, '88b2');\n        ok('v29', 'layout(T42): consumer position = live 0x88b2[0] (standard publication)', tg && sp && (tg[0] | (tg[1] << 8)) === sp[0], { got: tg && (tg[0] | (tg[1] << 8)), want: sp && sp[0] });",
   "        const tg = after && after.target, tb0 = before && before.target;\n        const want = after && after.half && tb0 ? consumerOfLive(after.half, tb0[9]) : null;\n        ok('v29', 'layout(T42): the full consumer = consumerOf(live cells) (the standard publication)', !!want && !!tg && same(tg, want), { got: tg, want });"],
]);
console.log('ok');
