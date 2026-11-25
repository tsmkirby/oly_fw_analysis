# Gap: changed mirror bytes, three consumption meanings, codec v2

Codec v2 spare is 40 bits (`codec_v2.mjs`, `SPARE_BITS`). A gap byte is a mirror byte the accepted candidate and zone-candidate sessions change after the first editor entry, that one consumption meaning reads, and that codec v2 does not store. The three meanings are separate columns of `work/out/mirror-bytes.csv`.

| Meaning | Column | What it counts |
| --- | --- | --- |
| Hook can answer | `hook_can_answer` | While `inWriterForAfon`, after the `0x1e01` and `0x88b2` returns, `afon_hooks_v9.mjs` lines 261–265 read `slotAddr(key, index)` for every valid `LAYOUT` cell. |
| Native call site | `native_call_site` | The writer, converter, and display listings show a call the hook answers by reading that offset. |
| Observed in a retained trace | `observed_in_trace` | A writer row in `session-candidate.jsonl` or `session-zcand.jsonl` stores the value that call reads. |
| Editor paths | `editor_read` | `MODE === 1` getter, lines 303–328, and `initMirror`, lines 155–163. |

`bank()` (lines 221–228) reads the link cells `0x1db1[0]` and `0x1dc1[0]` and the pose word at `0xa32c568c`. It reads no mirror byte. `bank_reads` is `no` on every row. The reader back cases stay in `reader_back`. They are not folded into `native_call_site`.

The `0x88b2[0]` substitution is `substitution_exception`. Lines 254–259 return before `slotAddr` and read the u16 at `EXT + 0x0a + 2·bank()`. Offsets `0x22` and `0x23` have `hook_can_answer` no.

## The three gap sets

| Set | Offsets | Raw bits | Spare left |
| --- | --- | --- | --- |
| Native call | `0x20` `0x84d1[0]`, `0x3f` `0x1df1[0]` | 16 | 24 |
| Hook can answer | those two, plus `0x24` `0x90d1[0]` | 24 | 16 |
| Editor-visible | those three, plus `0x22`–`0x23` `0x88b2[0]` | 40 | 0 |

`work/out/audit-summary.json` fields `gap_native_call`, `gap_hook_can_answer`, and `gap_editor_visible` are these sets. Twelve offsets change. The other nine are codec v2 fields.

Hook can answer is yes on 68 offsets: every mapped byte except `0x22` and `0x23`. Native call site is yes on 22 offsets. Observed in a retained trace is yes on 9 offsets. Editor read is yes on all 70 mapped bytes. Offset `0x21` is in no `LAYOUT` row.

Unchanged unencoded cells that the generic branch can answer, including `0x90d1[1]` through `0x90d1[7]`, `0x5a11`, `0x1df1[1]` through `0x1df1[7]`, and `0x9a41[1]`, stay at the factory byte in both sessions. They are outside the gap because they do not change. A factory image already matches them.

## What each source reads

`hook_can_answer`. Lines 261–265:

```
const waddr = slotAddr(key, index);
if (waddr !== null) {
  const ret = LAYOUT[key].width === 2 ? readU16(waddr) : readByte(waddr);
```

`slotAddr` (lines 150–154) accepts every `LAYOUT` key whose index is in range. That covers `0x99a1` indices 0..7, `0x9a41` 0..1, `0x5962` 0..5, `0x1dd1` 0..9, `0x84d1[0]`, `0x90d1` 0..7, `0x5a11` 0..10, `0x1de1` 0..7, and `0x1df1` 0..7. `0x90d1[0]` is offset `0x24`. A writer-window request for that cell reads offset `0x24`.

`native_call_site`, writer `0x609b3c79` through the `ret` at `0x609b3d6d` (`disasm-writer-t8d2.txt`). The getter calls before that `ret` are unconditional, lines 2–34:

| Listing lines | Key and index | Offset the hook reads |
| --- | --- | --- |
| 2–4 | `0x9a41[0]` | `0x08` |
| 6–9 | `0x1dd1[0]` | `0x16` |
| 11–14 | `0x1dd1[1]` | `0x17` |
| 16–19 | `0x84d1[0]` | `0x20` |
| 21–24 | `0x88b2[0]` | u16 at `EXT + 0x0a + 2·bank()`, lines 254–259. `slotAddr` of `0x88b2[0]` is not used |
| 26–29 | `0x1df1[0]` | `0x3f` |
| 33–34 | `0x1e01[0]` | the hook returns 0 (line 253). `0x1e01` is not a mirror cell |

The call at listing line 37 enters `0x609b3481`, which returns immediately (`disasm-gate-t8d1.txt` lines 1–2). It adds no getter key. The listing does not call `0x90d1`.

Converter (`disasm-converter-t8d2.txt` lines 33–89) calls `0x1dd1` indices 2..9. While `inConv` and the key is `0x1dd1`, the hook reads `EXT + 0x16 + index` (lines 296–301), offsets `0x18`–`0x1f`. The converter's `0x1df1` calls (lines 26–29 and the index loads at lines 43, 59, 75, 91) stay on the stock getter. The hook's converter arm does not read `0x3f`.

Display:

- `disasm-thunk-t9d.txt` line 17 is the call at `0x6041935b`. The hook (lines 553–560) reads the bank position u16 for key `0x88b2`. Lines 562–569 read `EXT + bank()` for key `0x99a1` index 0. Those zone offsets are `0x00`, `0x02`, and `0x04`.
- `disasm-getfn-t9d.txt` line 3 is the call at `0x6041a1fb`. The hook (lines 573–583) reads `EXT + 0x16 + index` for `0x1dd1` index 0..9.

The display hook has no arm for `0x84d1`, `0x1df1`, or `0x90d1`.

Reader, while `inWriterForAfon` is false:

- `back === 0x60a8f71c` (lines 272–278) reads `EXT + bank()`. Offsets `0x00`, `0x02`, `0x04`.
- `back === 0x60a8f757` (lines 280–285) reads offset `0x08`.
- `back === 0x60a8f76e` (lines 287–293) reads the u16 at `EXT + 0x0a + 2·bank()`.
- `back === 0x60a8f789` (line 295) returns 0 and reads no mirror byte.

`observed_in_trace`. The two session files record writer rows and no getter-read event. Step counts are in `edit-projections.json` `writer_rows.steps`. Candidate writer rows are lines 13, 17, and 20, banks 0, 4, and 0. Zone-candidate writer rows are lines 13–19, all bank 0. The record layout follows the stores at `disasm-writer-t8d2.txt` lines 67–78: bytes 0–1 position, byte 2 kind, byte 3 size, bytes 4–5 `0x1dd1[0]`, bytes 6–7 `0x1dd1[1]`, byte 8 priority after the clear, byte 9 the `0x1e01` answer. The observed offsets are `0x08`, `0x16`, `0x17`, `0x20`, `0x3f`, the bank-0 position `0x0a`–`0x0b`, and the bank-4 position `0x12`–`0x13`. Bank 2 does not appear, so `0x0e`–`0x0f` stay `observed_in_trace` no. Offset `0x24` has no writer field. Offsets `0x22`–`0x23` are not the bytes the `0x88b2` call reads.

The kind-2 row (`session-zcand.jsonl` line 17) stores position 526 after the force at listing lines 53–56. The getter call at lines 21–24 still runs before that force. Other bank-0 rows store the mirror position.

`editor_read`. Lines 303–328, when `MODE === 1`, return `slotAddr` for every valid `LAYOUT` cell, including `0x88b2[0]`. `initMirror` (lines 155–163) reads every factory slot on editor entry and rewrites a cell that is still `0xFF` or `0xFFFF`. Both paths read offsets `0x22`–`0x23`. The session files do not record those reads, so `observed_in_trace` is no there.

## `0x88b2[0]`, offsets `0x22`–`0x23`

These two bytes change, codec v2 does not store them, and the generic writer branch does not read them. They are in the editor-visible gap. They are outside the native-call gap and outside the hook-can-answer gap.

On every position write in these two sessions, the new `0x88b2` word equals the position of the bank that write just updated (`edit-projections.json`, `cell_88b2` on each exit, and the transition list). After `candidate-p-menu-down` the word is 409, which equals `position.exif6`, while `position.landscape` is 292. The later bank-0 writer record is `[36, 1, 3, 0, 3, 0, 3, 0, 0, 0]`, position 292 (`session-candidate.jsonl` line 20). 292 is `0x5962[0]`. The accepted record does not carry the 409 at offset `0x22`.

Across the nine exits the word equals `position.landscape` on eight exits and `position.exif6` on `candidate-p-menu-down`. The encoded profile has both positions. It does not record which bank was written last. Copying `position.landscape` misses the accepted 409. Leaving the word at the factory 526 preserves the listed native answers, because those answers read `0x5962[bank()]`, which codec v2 stores. The same factory word fails design v4 §5.1 full-mirror equality on the accepted edit, and it fails the editor getter, which reads offset `0x22`.

## Native-call gap: `0x20` and `0x3f`

### `0x20`, `0x84d1[0]`

The candidate session leaves the factory 3. Both candidate writer records carry kind 3 (`session-candidate.jsonl` lines 13, 17, 20).

The zone-candidate session writes it while the editor is open:

| Op | Value |
| --- | --- |
| `zcand-z1-dial` | 3 → 6 |
| `zcand-z2-dial` | 6 → 3 |
| `zcand-z4-dial` | 3 → 2 |
| `zcand-z5-dial` | 2 → 0 |
| `custom-mirror-84d1` | 0 → 7 |

`zcand-z3-dial` leaves it at 3 while it sets the landscape zone to 10. At the nine editor exits, `zone.landscape` and this byte pair as follows. The script's `nine_exit_kind_and_priority_fit` is true.

| Exit | `zone.landscape` | `0x84d1[0]` | `K[zone]` | Writer kind (`session-zcand.jsonl` byte 2) |
| --- | --- | --- | --- | --- |
| `candidate-e-ok-up` | 2 | 3 | 3 | candidate line 13 = 3 |
| `candidate-p-menu-down` | 2 | 3 | 3 | candidate lines 17 and 20 = 3 |
| `zcand-zone-z0-up` | 2 | 3 | 3 | line 13 = 3 |
| `zcand-zone-z1-up` | 3 | 6 | 6 | line 14 = 6 |
| `zcand-zone-z2-up` | 5 | 3 | 3 | line 15 = 3 |
| `zcand-zone-z3-up` | 10 | 3 | 3 | line 16 = 3 |
| `zcand-zone-z4-up` | 0 | 2 | 2 | line 17 = 2 |
| `zcand-zone-z5-up` | 1 | 0 | 0 | line 18 = 0 |
| `custom-flag-clear` | 6 | 7 | 7 | line 19 = 7 |

`K = {0:2, 1:0, 2:3, 3:6, 5:3, 6:7, 10:3}`. Zones 7, 8, and 9 do not occur. EXIF 6 and EXIF 8 stay at zone 2. The fit is these nine exits. It is the landscape zone of these sessions.

The writer copies this byte into the record (`disasm-writer-t8d2.txt` lines 16–20 and 70–72). Kind 2 then replaces the record position with 526 (`mov 0x20e` at lines 53–56). At `zcand-zone-z4-up` the mirror position is 58 and the kind is 2. The writer record is `[14, 2, 2, …]`, position 526 (line 17). Restoring the encoded position 58 with the factory kind 3 would emit position 58.

The converter assigns kind 3 to UI 3 (`disasm-converter-t8d2.txt` lines 21–22). The editor and the writer use kind 6 for zone 3. The accepted Cross record carries 6.

### `0x3f`, `0x1df1[0]`

One write: `custom-mirror-1df1` sets 1 → 0. Every earlier exit in both sessions still has the factory 1.

The writer reads index 0 (listing lines 26–29) and then clears the record priority when the kind is 0, the kind is 2, or the kind is 3 and the vertical dimension is 3 (lines 57–66).

| Exit | Mirror `0x1df1[0]` | Kind | Vertical | Record priority | Clear applies |
| --- | --- | --- | --- | --- | --- |
| z0 | 1 | 3 | 3 | 0 (line 13, byte 8) | yes |
| z1 | 1 | 6 | 7 | 1 (line 14) | the mirror value is copied |
| z2 | 1 | 3 | 7 | 1 (line 15) | the mirror value is copied |
| z3 | 1 | 3 | 11 | 1 (line 16) | the mirror value is copied |
| z4 | 1 | 2 | 27 | 0 (line 17) | yes |
| z5 | 1 | 0 | 1 | 0 (line 18) | yes |
| custom | 0 | 7 | 3 | 0 (line 19) | kind 7 is outside the clear; the mirror value is copied |

For the six dial zones the factory value 1, passed through this clear, matches the accepted record. For custom, the record priority is the mirror's 0. Restoring factory 1 would make that byte 1.

On these nine exits the byte is 0 when `zone.landscape` is 6 and 1 otherwise. `size` is 0 at every exit, so the byte is not `size`. At `zcand-zone-z0-up`, `dim[0]` is 3 and the priority mirror is 1. At `custom-flag-clear`, `dim[0]` is 3 and the priority mirror is 0. C2–C4 are absent. The 0 is the single `custom-mirror-1df1` write.

## Hook-can-answer gap adds `0x24`, `0x90d1[0]`

Factory 2. The candidate session does not change it. Zone-candidate dials: `zcand-z1-dial` 2→3, `zcand-z2-dial` 3→5, `zcand-z3-dial` 5→10, `zcand-z5-dial` 10→1. `zcand-z4-dial` leaves it at 10 while the landscape zone becomes 0. At `custom-flag-clear` it is 1 and the landscape zone is 6.

`hook_can_answer` is yes. `native_call_site` is no. `observed_in_trace` is no. `editor_read` is yes. Codec v2 does not store `0x90d1` (`encoding-v2.md` line 15).

At the nine exits, `nine_exit_b24_not_zone` names the two exits where the byte differs from `zone.landscape`:

| Exit | `0x90d1[0]` | `zone.landscape` | Equal |
| --- | --- | --- | --- |
| `candidate-e-ok-up` | 2 | 2 | yes |
| `candidate-p-menu-down` | 2 | 2 | yes |
| `zcand-zone-z0-up` | 2 | 2 | yes |
| `zcand-zone-z1-up` | 3 | 3 | yes |
| `zcand-zone-z2-up` | 5 | 5 | yes |
| `zcand-zone-z3-up` | 10 | 10 | yes |
| `zcand-zone-z4-up` | 10 | 0 | no |
| `zcand-zone-z5-up` | 1 | 1 | yes |
| `custom-flag-clear` | 1 | 6 | no |

It is not `size` at any of the nine (`b24_equals_size` is false on each). It equals `dim[0]` only at `zcand-zone-z5-up`, where both are 1, and `dim[0]` is 3 at the exits where this byte is 2, 3, 5, or 10. The encoded profile at `zcand-zone-z4-up` and at `custom-flag-clear` does not determine this byte. The kind/priority map does not either: those two exits already fit that map while `0x24` stays 10 and 1.

## Reload, by meaning

Native-call reload of these sessions' listed calls can restore the encoded fields and the two raw bytes `0x20` and `0x3f`. That is 16 of the 40 spare bits, leaving 24. The nine-exit map `0x84d1[0] = K[zone.landscape]` and `0x1df1[0] = 0` when that zone is 6, otherwise 1, reproduces those two bytes at all nine exits and uses 0 spare bits. It is a fit of these nine exits. It does not establish a rule for another zone, another pose, or C2–C4. The converter kind table is the wrong substitute for zone 3.

That native-call reload can leave `0x24` and `0x22`–`0x23` at factory and still answer the listed writer, converter, display, and reader calls, because those calls do not read those offsets. The `0x88b2` call is answered from the encoded bank position.

Hook-can-answer reload also has to keep `0x24`. Three raw bytes are 24 of the 40 spare bits, leaving 16. The nine-exit kind/priority map leaves `0x24` unrestored at `zcand-zone-z4-up` and `custom-flag-clear`. No reconstruction from the encoded fields of these nine exits is in the records for `0x24`.

Editor reopening reads every `LAYOUT` cell. The changed unencoded bytes on that path are the three hook-can-answer gap bytes plus `0x22`–`0x23`. Five raw bytes are 40 of the 40 spare bits, leaving 0. The nine-exit profile does not determine `0x88b2` at `candidate-p-menu-down`. Preserving the hook-can-answer gap leaves the editor getter's read of offset `0x22` at the factory word 526, against the accepted 409.

Design v4 §5.1 compares the full 71-byte mirror. Factory values at any of these five offsets fail that comparison on the exits where the byte changed. This is the same full-mirror fact as T15 review claim 4 for `0x88b2`. The native-call column describes a smaller set of reads than that comparison.

## Consequence, not implemented

The smallest description that stays inside the nine exits:

- For the native-call gap only, the `K` map and the priority rule above. Zero spare bits. These nine exits only.
- For the hook-can-answer gap, store three raw bytes: `kind` (`0x84d1[0]`), `cell_90d1_0` (`0x90d1[0]`), and `priority` (`0x1df1[0]`). 24 bits, 16 spare bits left. The values written in these sessions are kind `{0, 2, 3, 6, 7}`, `0x90d1[0]` `{1, 2, 3, 5, 10}`, and priority `{0, 1}`. Those session sets are not a domain claim.
- For editor-visible preservation, store those three bytes and the raw `0x88b2` word. 40 bits, 0 spare bits left.

Nothing here is a general codec. The landscape-only fit does not make codec v2 complete.
