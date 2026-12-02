# Codec room (question 5)

Source: `codec_v3.mjs` only. The file was not modified.

## Record layout (STATIC, codec_v3.mjs lines 14–47 and 71–75)

| field | bits | where |
| --- | --- | --- |
| marker `0xa70f` | 16 | bits 0–15 |
| version | 8 | bits 16–23. The constant is `VERSION = 3` |
| payload | 156 | bits 24–179 |
| pad | 4 | bits 180–183 |
| CRC-16 | 16 | bits 184–199 |
| spare | 8 | byte index 25, bits 200–207 |

`RECORD_BYTES` is 26 (208 bits). `USED_BITS` is 200. `USED_BYTES` is 25. `SPARE_BITS` is 8. The file checks `RECORD_BYTES * 8 - USED_BITS === SPARE_BITS`.

The CRC is `crc16` of `buf.subarray(0, USED_BYTES - 2)`, the first 23 bytes, which is bits 0–183 (payload plus the 4 pad bits). It is stored at bits 184–199 (lines 160–161). Byte 25 is outside that input.

## What decode rejects (STATIC, lines 173–184)

`decode` returns null, the "no profile" fallback, when any of these is true:

- `bytes.length !== 26`
- any byte from index `USED_BYTES` (25) through 25 is non-zero (line 176)
- any pad bit 180–183 is set (lines 177–179)
- the CRC does not match (line 180)
- the marker is not `0xa70f` (line 182)
- the version is not 3 (line 184)
- a later domain check fails (zone code, position above 1052, and the other `valueOf` checks)

The file header says a version 2 record decodes as null. The version field accepts only 3.

## Room for one link bit (INFERRED)

A one-bit flag has physical room in the 8 spare bits of byte 25. Putting it there does not change `RECORD_BYTES` and does not sit in the CRC input, so an otherwise valid record's CRC still matches.

The current no-profile rule rejects any non-zero byte 25. A stored 1 in that byte is "no profile" on this codec. A stored 0 is indistinguishable from today's records. The 4 pad bits are inside the CRC and are also required to be zero, so they are not free. Any version other than 3 is null.

A link flag therefore fits in the spare byte only as a value this file already classifies as no profile. Fitting a stored 1 without breaking that fallback requires a codec change. This task does not change the codec.
