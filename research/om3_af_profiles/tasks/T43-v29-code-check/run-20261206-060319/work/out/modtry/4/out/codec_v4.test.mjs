// Pure tests for codec_v4 (Opus, 2026-12-02). node codec_v4.test.mjs; exit 1 on a failure.
import * as v3 from 'file:///C:/Dev/OM3-research/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/codec_v3.mjs';
import * as v4 from './codec_v4.mjs';

let n = 0; const bad = [];
const ok = (c, what) => { n++; if (!c) bad.push(what); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const fields = (p) => { const { link, version, ...rest } = p; return rest; };
const A3 = { ...v3.PROFILE_A };
const A4 = { ...v4.PROFILE_A };

// layout unchanged
for (const k of ['RECORD_BYTES', 'MARKER', 'USED_BITS', 'USED_BYTES', 'SPARE_BITS', 'FIELD_BITS', 'PAD_BITS', 'CRC_BITS'])
  ok(v3[k] === v4[k], 'constant ' + k);
ok(v4.LINK_BIT === v4.FIELD_BITS, 'link bit is the first pad bit');

// a stored v3 record still decodes, link false, every v3 field equal
const r3 = v3.encode(A3);
const d3 = v4.decode(r3);
ok(d3 && d3.version === 3 && d3.link === false, 'v3 record decodes under v4 with link false');
ok(d3 && same(fields(d3), v3.decode(r3)), 'v3 record: v4 fields equal v3 fields');

// v4 round trip, both link values; v3 fields unchanged by the link
for (const link of [false, true]) {
  const r = v4.encode({ ...A4, link });
  const d = v4.decode(r);
  ok(d && d.version === 4 && d.link === link, 'v4 round trip link ' + link);
  ok(d && same(fields(d), fields({ ...A4, link })), 'v4 fields round trip link ' + link);
  ok(v3.decode(r) === null, 'a v4 record is "no profile" to the v3 decoder (link ' + link + ')');
}
// v4 with link false differs from v3 only in the version byte and the CRC
const r4f = v4.encode({ ...A4, link: false });
const diffBytes = [...r4f].map((b, i) => (b !== r3[i] ? i : -1)).filter((i) => i >= 0);
ok(diffBytes.every((i) => i === 2 || i === 23 || i === 24), 'v4(link false) vs v3 differ only in version and CRC bytes: ' + diffBytes);

// the link bit is under the CRC
const r4t = v4.encode({ ...A4, link: true });
const flip = Uint8Array.from(r4t); flip[v4.LINK_BIT >> 3] ^= 1 << (v4.LINK_BIT & 7);
ok(v4.decode(flip) === null, 'flipping the link bit without the CRC is rejected');
// the other three pad bits must stay zero in v4; all four in v3
for (let bit = v4.LINK_BIT + 1; bit < v4.FIELD_BITS + v4.PAD_BITS; bit++) {
  const x = Uint8Array.from(r4t); x[bit >> 3] |= 1 << (bit & 7);
  ok(v4.decode(x) === null, 'pad bit ' + bit + ' set (v4) is rejected');
}
const x3 = Uint8Array.from(r3); x3[v4.LINK_BIT >> 3] |= 1 << (v4.LINK_BIT & 7);
ok(v4.decode(x3) === null, 'a v3 record with the link bit set is rejected');
// spare byte, marker, version 5, length
const sp = Uint8Array.from(r4t); sp[25] = 1; ok(v4.decode(sp) === null, 'spare byte set is rejected');
const mk = Uint8Array.from(r4t); mk[0] ^= 1; ok(v4.decode(mk) === null, 'marker damage is rejected');
ok(v4.decode(r4t.subarray(0, 25)) === null, 'short record is rejected');
ok(v4.decode(new Uint8Array(26)) === null, 'all-zero record is "no profile"');
let threw = false; try { v4.encode({ ...A4, link: 1 }); } catch (e) { threw = e instanceof RangeError; }
ok(threw, 'encode requires a boolean link');

console.log(`codec_v4: ${n - bad.length}/${n}`);
bad.forEach((b) => console.log('  FAIL', b));
process.exit(bad.length ? 1 : 0);
