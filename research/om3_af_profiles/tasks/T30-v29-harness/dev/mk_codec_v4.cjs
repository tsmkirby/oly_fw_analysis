// Derives codec_v4.mjs from the sealed codec_v3.mjs (Opus, 2026-12-02; scratch).
const fs = require('fs');
const V3 = 'C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs';
const OUT = 'C:/Users/tsmki/AppData/Local/Temp/claude/2b6aeffd07316f61/e4a351b7-42dd-4e10-9f84-fd1eeca64eb9/scratchpad/qm/work/scripts/codec_v4.mjs';
let s = fs.readFileSync(V3, 'utf8').split('\r\n').join('\n');
const rep = (a, b) => { if (s.split(a).length !== 2) throw new Error('anchor: ' + a.slice(0, 70)); s = s.replace(a, b); };
rep('// Pose-keyed AF-ON profile codec, version 3 (T15;',
`// Pose-keyed AF-ON profile codec, version 4 (T29/v29, Opus 2026-12-02; owner item 6, the position link). Derived
// mechanically from codec_v3.mjs: every v3 field, domain, bit order, marker, CRC, size and spare is unchanged. Version 4
// gives the first of the four CRC-covered pad bits (bit FIELD_BITS) to \`link\` (boolean). The decoder accepts version 3
// (link false; all four pad bits must be zero, as v3 requires) and version 4 (the three remaining pad bits must be
// zero). The encoder always writes version 4.
// --- v3 header follows ---
// Pose-keyed AF-ON profile codec, version 3 (T15;`);
rep('export const VERSION = 3;', 'export const VERSION = 4;\nexport const VERSIONS_ACCEPTED = [3, 4];\nexport const LINK_BIT = 180; // = FIELD_BITS, the first pad bit, inside the CRC');
// pack: write the link bit (after the fields, before the CRC)
rep('  if (p !== FIELD_BITS) throw new Error(\'field bits \' + p);\n  p += PAD_BITS;',
    '  if (p !== FIELD_BITS) throw new Error(\'field bits \' + p);\n  writeBits(buf, LINK_BIT, profile.link ? 1 : 0, 1);\n  p += PAD_BITS;');
// encode: link must be a boolean
rep("  if (!Array.isArray(profile.step) || profile.step.length !== 8) throw new RangeError('profile');\n  return pack(profile);",
    "  if (!Array.isArray(profile.step) || profile.step.length !== 8) throw new RangeError('profile');\n  if (typeof profile.link !== 'boolean') throw new RangeError('link');\n  return pack(profile);");
// decode: version-dependent pad check
rep(`  for (let bit = FIELD_BITS; bit < FIELD_BITS + PAD_BITS; bit++) {
    if (buf[bit >> 3] & (1 << (bit & 7))) return null;
  }
  if (readBits(buf, FIELD_BITS + PAD_BITS, CRC_BITS) !== crc16(buf.subarray(0, USED_BYTES - 2))) return null;
  let p = 0;
  if (readBits(buf, p, MARKER_BITS) !== MARKER) return null;
  p += MARKER_BITS;
  if (readBits(buf, p, VERSION_BITS) !== VERSION) return null;
  p += VERSION_BITS;`,
`  if (readBits(buf, FIELD_BITS + PAD_BITS, CRC_BITS) !== crc16(buf.subarray(0, USED_BYTES - 2))) return null;
  let p = 0;
  if (readBits(buf, p, MARKER_BITS) !== MARKER) return null;
  p += MARKER_BITS;
  const version = readBits(buf, p, VERSION_BITS);
  if (!VERSIONS_ACCEPTED.includes(version)) return null;
  p += VERSION_BITS;
  const firstPad = version === 4 ? LINK_BIT + 1 : FIELD_BITS;
  for (let bit = firstPad; bit < FIELD_BITS + PAD_BITS; bit++) {
    if (buf[bit >> 3] & (1 << (bit & 7))) return null;
  }
  const link = version === 4 ? readBits(buf, LINK_BIT, 1) === 1 : false;`);
rep('  return { zone, size, position, dim, step, kind, priority, aux90d1, current };',
    '  return { zone, size, position, dim, step, kind, priority, aux90d1, current, link, version };');
rep('  current: 526,\n};', '  current: 526,\n  link: false,\n};');
fs.writeFileSync(OUT, s);
console.log('ok');
