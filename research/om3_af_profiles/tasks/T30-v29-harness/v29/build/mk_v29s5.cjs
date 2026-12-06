// Thirteenth step: v29Mirror on a factory base. An all-0xff base is not a storable profile (codec v4 RangeError on dim
// 0xff, dev run d5), so the mirror starts from the T8b FACTORY_HALF values in the mirror layout (afon_hooks_v15 LAYOUT),
// then sets the zone and kind of the AF-ON zone, the point in banks 0, 2 and 4 and at 0x22, and the C1-C4 pairs.
const fs = require('fs');
const B = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/w29/work/harness/';
let s = fs.readFileSync(B + 'plan_v16.mjs', 'utf8');
const a0 = s.indexOf('function v29Mirror(zone, pos, steps = null) {');
const a1 = s.indexOf('\n}\n', a0) + 3;
if (a0 < 0 || a1 < 3) throw new Error('anchor');
const body = `// T8b lib_map_c1 FACTORY_HALF in the afon_hooks_v15 mirror LAYOUT (offset, count, width)
const V29_FACTORY_LAYOUT = [
  [0x00, [2, 0, 2, 0, 2, 0, 5, 5], 1], [0x08, [0, 1], 1], [0x0a, [526, 526, 526, 526, 526, 526], 2],
  [0x16, [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], 1], [0x20, [3], 1], [0x22, [526], 2], [0x24, [2, 2, 2, 2, 2, 2, 5, 5], 1],
  [0x2c, [1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1], 1], [0x37, [1, 1, 1, 1, 1, 1, 1, 1], 1], [0x3f, [1, 1, 1, 1, 0, 0, 0, 0], 1],
];
// AF-ON zone id -> kind (T42 dial: Single 0, Small/Mid/Large 3, Cross 6, C1-C4 7)
const V29_KIND = Object.freeze({ 1: 0, 2: 3, 3: 6, 5: 3, 10: 3, 6: 7, 7: 7, 8: 7, 9: 7 });
function v29Mirror(zone, pos, steps = null) {
  const m = new Array(71).fill(0xff);
  const put = (o, v) => { m[o] = v & 0xff; m[o + 1] = (v >> 8) & 0xff; };
  for (const [off, vals, w] of V29_FACTORY_LAYOUT) vals.forEach((v, i) => (w === 2 ? put(off + 2 * i, v) : (m[off + i] = v)));
  // steps: [[V, H] x 4] for C1-C4 at 0x37 + 2n (V) and 0x38 + 2n (H)
  if (steps) steps.forEach(([v, h], n) => { m[0x37 + 2 * n] = v; m[0x38 + 2 * n] = h; });
  for (const bank of [0, 2, 4]) { m[bank] = zone; put(0x0a + 2 * bank, pos); }
  m[0x08] = 0;
  m[0x20] = V29_KIND[zone] ?? 3;
  put(0x22, pos);
  return m;
}
`;
s = s.slice(0, a0) + body + s.slice(a1);
fs.writeFileSync(B + 'plan_v16.mjs', s);
console.log('ok');
