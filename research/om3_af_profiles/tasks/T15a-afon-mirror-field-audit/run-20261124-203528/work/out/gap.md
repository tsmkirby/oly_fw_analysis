# Gap: mirror bytes the editor changes, the AF-ON paths consume, and codec v2 does not store

Consumed here means read by one of the paths named in the brief: the reader's `back` cases, the writer window's `slotAddr` answers, the display hooks, and `bank()`. Source lines are in `afon_hooks_v9.mjs` from the accepted run 4.

Two bytes are in the gap.

| Offset | Address | Key | Factory | Why it is consumed | Why it is not encoded |
| --- | --- | --- | --- | --- | --- |
| `0x20` | `0xa031eed0` | `0x84d1[0]` | 3 | Writer window reads it | Codec v2 has no kind field |
| `0x3f` | `0xa031eeef` | `0x1df1[0]` | 1 | Writer window reads it | Codec v2 has no priority field |

`0x88b2[0]` (offsets `0x22`–`0x23`) is changed and is not in this gap. The named AF-ON paths do not read those offsets.

## What each named path reads

`bank()` (`afon_hooks_v9.mjs` lines 221–228) reads the link cells `0x1db1[0]` and `0x1dc1[0]` and the pose word at `0xa32c568c`. It returns 0, 4, or 2. It reads no mirror byte. Those three banks are the only bank indices the other paths use.

Reader, while `inWriterForAfon` is false:

- `back === 0x60a8f71c` (lines 272–278) reads `EXT + bank()`. Offsets `0x00`, `0x02`, `0x04`.
- `back === 0x60a8f757` (lines 280–285) reads offset `0x08`.
- `back === 0x60a8f76e` (lines 287–293) reads the u16 at `EXT + 0x0a + 2·bank()`. Offsets `0x0a–0x0b`, `0x0e–0x0f`, `0x12–0x13`.
- `back === 0x60a8f789` (line 295) returns 0. It reads no mirror byte.
- While the builder converter is active and the key is `0x1dd1` (lines 296–301), the hook reads `EXT + 0x16 + index`. The converter's checked calls use indices 2..9 (`disasm-converter-t8d2.txt` lines 33–89). Those offsets are `0x18`–`0x1f`. The same hook does not substitute `0x1df1`. The converter's `0x1df1` calls (`disasm-converter-t8d2.txt` lines 26–29 and the C1–C4 index loads at lines 43, 59, 75, 91) stay on the stock getter.

Writer window, `0x609b3c79` through the `ret` at `0x609b3d6d` (`disasm-writer-t8d2.txt`). The seven getter keys, each with the index in D1, are:

| Listing lines | Key and index | What the hook reads |
| --- | --- | --- |
| 2–4 | `0x9a41[0]` | offset `0x08` (`slotAddr`, lines 261–265) |
| 6–9 | `0x1dd1[0]` | offset `0x16` |
| 11–14 | `0x1dd1[1]` | offset `0x17` |
| 16–19 | `0x84d1[0]` | offset `0x20` |
| 21–24 | `0x88b2[0]` | u16 at `EXT + 0x0a + 2·bank()`, lines 254–259. The `slotAddr` of `0x88b2[0]` is not used |
| 26–29 | `0x1df1[0]` | offset `0x3f` |
| 33–34 | `0x1e01[0]` | the hook returns 0 (line 253). `0x1e01` is not a mirror cell |

The call at listing line 37 enters `0x609b3481`, which returns immediately (`disasm-gate-t8d1.txt` lines 1–2). It adds no getter key. No other `LAYOUT` key appears before the `ret`.

Display hooks:

- `0x6041935b`, key `0x88b2` (lines 553–560), reads the same bank u16, `EXT + 0x0a + 2·bank()`.
- `0x6041935b`, key `0x99a1` index 0 (lines 562–569), reads `EXT + bank()`.
- `0x6041a1fb`, key `0x1dd1` index 0..9 (lines 573–583), reads `EXT + 0x16 + index`.

## `0x88b2[0]`, offsets `0x22`–`0x23`

No `LAYOUT` row except `0x88b2` covers offset `0x22`. The writer special case returns before `slotAddr`. The reader back cases and the display position hook read `0x5962[bank()]`. The display size hook stops at index 9, offset `0x1f`. `bank()` reads no mirror byte.

The editor-open fallthrough does read offset `0x22`. While `MODE === 1`, lines 303–328 return `slotAddr(key, index)` for every `LAYOUT` cell, including `0x88b2[0]`. `initMirror` (lines 158–162) also reads the word when it tests for `0xFFFF`. Those are editor-entry paths. They are outside the four AF-ON paths above, so a change to this word is not a gap under that definition.

The accepted records show the writer using the bank cell. After `candidate-p-up-down`, `0x88b2` is 409 and `0x5962[4]` is 409, while `0x5962[0]` stays 292 (`edit-projections.json`, `cell_88b2.candidate`). The later bank-0 writer record is `[36, 1, …]`, position 292 (`session-candidate.jsonl` line 20). 292 is `0x5962[0]`. It is not the 409 sitting at offset `0x22`.

On every position write in these two sessions, the new `0x88b2` word equals the position of the bank that write just updated: landscape (`0x5962[0]`) during pose word 1, and EXIF 6 (`0x5962[4]`) on `candidate-p-up-down`. After both candidate edits the three stored positions are 292, 409 and 526, and `0x88b2` is 409. That equals the EXIF 6 position. It does not equal the landscape position. A rule "copy `position.landscape`" loses the accepted value. The word is the position of the bank the editor wrote most recently. The final codec profile does not record which bank that was.

Because the named paths read the per-bank position, which codec v2 already stores, a reload can leave offsets `0x22`–`0x23` at the factory word 526 and the reader, the writer, and the display still see the encoded positions.

## Gap byte `0x20`, `0x84d1[0]`

The candidate session never changes it. It stays at the factory 3, and both candidate writer records carry kind 3 (`session-candidate.jsonl` lines 13, 17, 20).

The zone-candidate session writes it while the editor is open:

| Op | Value |
| --- | --- |
| `zcand-z1-dial` | 3 → 6 |
| `zcand-z2-dial` | 6 → 3 |
| `zcand-z4-dial` | 3 → 2 |
| `zcand-z5-dial` | 2 → 0 |
| `custom-mirror-84d1` | 0 → 7 |

`zcand-z3-dial` leaves it at 3 while it sets the landscape zone to 10. Exit states pair each landscape zone with one kind:

| Exit | `zone.landscape` | `0x84d1[0]` | Writer kind byte (`session-zcand.jsonl`) |
| --- | --- | --- | --- |
| `zcand-zone-z0-up` | 2 | 3 | line 13, byte 2 = 3 |
| `zcand-zone-z1-up` | 3 | 6 | line 14, byte 2 = 6 |
| `zcand-zone-z2-up` | 5 | 3 | line 15, byte 2 = 3 |
| `zcand-zone-z3-up` | 10 | 3 | line 16, byte 2 = 3 |
| `zcand-zone-z4-up` | 0 | 2 | line 17, byte 2 = 2 |
| `zcand-zone-z5-up` | 1 | 0 | line 18, byte 2 = 0 |
| `custom-flag-clear` | 6 | 7 | line 19, byte 2 = 7 |

The writer copies this byte into the ten-byte record (`disasm-writer-t8d2.txt` lines 16–20 and 70–72). Kind 2 then replaces the record position with 526 (`mov 0x20e` at lines 53–56). At `zcand-zone-z4-up` the mirror position is 58 and the kind is 2. The writer record is `[14, 2, 2, …]`, position 526 (line 17). Restoring the encoded position 58 with the factory kind 3 would emit position 58, which is a different record from the accepted All press.

The converter's kind table is a different producer. It assigns kind 3 to UI 3 (`disasm-converter-t8d2.txt` lines 21–22). The editor and the writer use kind 6 for zone 3. A reload that invents kind from the converter table changes the accepted Cross record.

In these sessions the kind byte is a function of `zone.landscape` only, because EXIF 6 and EXIF 8 stay at zone 2 and only the landscape zone is edited. The observed map is `0→2, 1→0, 2→3, 3→6, 5→3, 6→7, 10→3`. Zones 7, 8 and 9 do not occur. Applying that map to `zone.landscape` reproduces `0x84d1[0]` at every exit in these two sessions. It is the fit of these records. It is not a measurement of a pose whose own zone was edited while another pose held a different zone.

## Gap byte `0x3f`, `0x1df1[0]`

One write: `custom-mirror-1df1` sets 1 → 0 while the editor is open. Every earlier exit in both sessions still has the factory 1.

The writer reads index 0 (listing lines 26–29) and then clears the record priority when the kind is 0, the kind is 2, or the kind is 3 and the vertical dimension is 3 (lines 57–66). That clear, applied to the observed records:

| Exit | Mirror `0x1df1[0]` | Kind | Vertical | Record priority | Clear applies |
| --- | --- | --- | --- | --- | --- |
| z0 | 1 | 3 | 3 | 0 (line 13, byte 8) | yes |
| z1 | 1 | 6 | 7 | 1 (line 14) | no; the mirror value is copied |
| z2 | 1 | 3 | 7 | 1 (line 15) | no |
| z3 | 1 | 3 | 11 | 1 (line 16) | no |
| z4 | 1 | 2 | 27 | 0 (line 17) | yes |
| z5 | 1 | 0 | 1 | 0 (line 18) | yes |
| custom | 0 | 7 | 3 | 0 (line 19) | no; the mirror value is copied |

For the six dial zones the factory value 1, passed through this clear, matches the accepted record. For custom, kind 7 is outside the clear, and the record priority is the mirror's 0. Restoring factory 1 would make that byte 1.

The 0 is not equal to `size` as a rule: `size` is 0 at every exit, and the priority mirror is 1 at the six dial exits. It is not equal to `dim[0]`: z0 has `dim[0] = 3` and priority 1, and custom has `dim[0] = 3` and priority 0. The single custom exit is the only time the byte is 0, and there `zone.landscape` is 6. A rule "0 when `zone.landscape` is 6, otherwise 1" matches every exit here. C2–C4 are absent, and the 0 is the K1e half-press cell planted by `custom-mirror-1df1`, one observation.

## Other changed bytes, outside the gap

These change, and no named path reads them. Codec v2 does not store them either. Full-mirror equality still sees them. AF-ON reload of the factory value leaves the named paths on the encoded fields.

- Offsets `0x22`–`0x23`, `0x88b2[0]`. Covered above.
- Offset `0x24`, `0x90d1[0]`, factory 2. Zone-candidate dials: `zcand-z1-dial` 2→3, `zcand-z2-dial` 3→5, `zcand-z3-dial` 5→10, `zcand-z5-dial` 10→1. `zcand-z4-dial` leaves it at 10 while the landscape zone becomes 0. At `custom-flag-clear` it is 1 and the landscape zone is 6. It is not the landscape zone.

Offsets that change and are consumed are the encoded ones (`0x00`, `0x0a–0x0b`, `0x12–0x13`, `0x16–0x17`) plus the two gap bytes. The per-byte list is `work/out/mirror-bytes.csv`.

## Consequence, not implemented

Codec v2's spare is 40 bits (`codec_v2.mjs`, `SPARE_BITS`).

The smallest reconstruction that reproduces both gap bytes at every editor exit in these two sessions uses none of those bits:

- `0x84d1[0] = K[zone.landscape]` with `K = {0:2, 1:0, 2:3, 3:6, 5:3, 6:7, 10:3}`.
- `0x1df1[0] = 0` when `zone.landscape` is 6, and `1` otherwise.
- Leave `0x88b2` and `0x90d1[0]` at factory. The named paths do not read them.

That rule is the fit of these sessions. It has not been measured for C2–C4, or for a zone edit on EXIF 6 or EXIF 8 while another pose keeps a different zone. The converter kind table is the wrong substitute: it maps zone 3 to kind 3, and the accepted Cross record has kind 6.

The smallest codec v3 addition that stores the two bytes the writer reads, without that landscape-only fit, is:

- `kind`, the raw `0x84d1[0]` byte, 8 bits. The values written here are `{0, 2, 3, 6, 7}`, which fit in 3 bits if that set is taken as the domain.
- `priority`, the raw `0x1df1[0]` byte, 8 bits. The values written here are `{0, 1}`, which fit in 1 bit on the same terms.

Eight plus eight is 16 of the 40 spare bits, leaving 24. Three plus one is 4 of the 40, leaving 36. Neither field is added here.
