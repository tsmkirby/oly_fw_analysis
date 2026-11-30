# T17 custom zones C1–C4 and step 0x5871

Brief version 2026-11-30. Emulator only. Stock control is start 02. Candidate is start 03. Reopen is start 04. Start 01 is the menu pass that did not enable the checkboxes. The dry import (00) did not call `runZone`.

Zone values used below: C1 is 6, C2 is 7, C3 is 8, C4 is 9. Those four values are in the codec zone list (`codec_v3.mjs` line 21). FEATURE-SPEC item 3's "custom modes (C1–C4)" are custom shooting modes, a different setting from these AF zones.

Labels: `STATIC` cites a file and line, or an address from the bank-7 walk in `work/out/static-map.json`. `OBSERVED-EMU` cites a start. `INFERRED` is drawn from those two.

## 1. Stock custom zones

### Keys and indices

`STATIC`, bank 7 of this image (`work/out/static-map.json`). The walk found 1215 records. Each row below matched the expected count, width, and live address.

| Key | Count | Width | ROM | Live | What it holds for C1–C4 |
| --- | --- | --- | --- | --- | --- |
| `0x99a1` | 8 | 1 | `0x6011ebdc` | `0x6295946c` | Zone value. Index 0 is the landscape zone. C1–C4 are the values 6, 7, 8, 9 in that byte. |
| `0x90d1` | 8 | 1 | `0x6011e7a8` | `0x62959355` | Saved zone. Index 0 follows the same values. |
| `0x1dd1` | 10 | 1 | `0x600e4f4c` | `0x62920982` | Size. Indices 0 and 1 are the current vertical and horizontal size (UI 1657, 1658). Custom sizes are indices 2/3 (C1, UI 1659/1660), 4/5 (C2, UI 1661/1662), 6/7 (C3, UI 1663/1664), 8/9 (C4, UI 1665/1666). |
| `0x1de1` | 8 | 1 | `0x600e4f5c` | `0x6292098c` | Per-zone custom step table. Indices 0/1 C1, 2/3 C2, 4/5 C3, 6/7 C4 (UI 1667–1674). Factory image values are eight 1s (`lib` factory row printed by the dry import). |
| `0x5a11` | 11 | 1 | `0x600e57c4` | `0x62920c18` | Availability. Indices 5, 6, 7, 8 are `MODE_AF_AREA_TYPE_CUSTOM_1_ONOFF` through `CUSTOM_4_ONOFF` (UI 1653–1656). Factory row is `[1,1,1,0,1,0,0,0,0,1,1]`, so C1–C4 start off. |
| `0x5871` | 2 | 1 | `0x600e571c` | `0x62920be4` | One shared step. Index 0 is UI 1987 `MODE_AF_AREA_STEP_VERTICAL`. Index 1 is UI 1988 `MODE_AF_AREA_STEP_HORIZONTAL`. It is not registered once per zone. |

`0x5871` is one setting for all custom zones. `STATIC`: one bank-7 record, count 2. `OBSERVED-EMU` (start 02): the dial that first reaches C1 writes both cells to 1. The dials that reach C2, C3, and C4 do not write `0x5871` again, and the live pair stays `1,1` through all four zones.

### Enabling the rows

`OBSERVED-EMU`, start 01. The AF page title is `6.AF Target Settings & Operations`. OK on `AF Target Mode Settings` opens a checkbox page. `screen()` returns only the title `@A02C@AF Target Mode Settings`, so the row names are not in the text list. The screenshots show the highlight order All, Single, Cross, Mid, Large, C1, C2, C3, C4, then wrap. Fourteen downs and no OK left `0x5a11` at the factory row, and the later dial never left the preset cycle 2, 3, 5, 10, 0, 1. Step stayed `3,3`.

`OBSERVED-EMU`, start 02. From All, 5 downs land on C1, then one down each for C2, C3, C4. OK on each row sets one availability bit. Setters, all firmware, mode byte 255:

| Op | Key | Index | Value | Return |
| --- | --- | --- | --- | --- |
| en-C1-ok-down | `0x8b54` | 1653 | 1 | `0x6041987e` |
| en-C1-ok-down | `0x5a11` | 5 | 1 | `0x604193c7` |
| en-C2-ok-down | `0x8b54` | 1654 | 1 | `0x6041987e` |
| en-C2-ok-down | `0x5a11` | 6 | 1 | `0x604193c7` |
| en-C3-ok-down | `0x8b54` | 1655 | 1 | `0x6041987e` |
| en-C3-ok-down | `0x5a11` | 7 | 1 | `0x604193c7` |
| en-C4-ok-down | `0x8b54` | 1656 | 1 | `0x6041987e` |
| en-C4-ok-down | `0x5a11` | 8 | 1 | `0x604193c7` |

After the four OKs the live availability row is `[1,1,1,0,1,1,1,1,1,1,1]`. Each custom zone has its own bit. Setting index 5 does not turn on C2–C4.

### Selection and movement

`OBSERVED-EMU`, start 02, native keys, passthrough log of setter `0x60063431`. Boot is the zk1e prefix from `plan_v15` (including the orientation-link sets of `0x1db1` and `0x1dc1`). After boot the live zone is 2, position 526, step `3,3`. The dial order with all four custom bits on is 2, 3, 5, 10, 6, 7, 8, 9.

While the step is still `3,3`, each Up on a preset moves the live position by 117: 526, 409, 292, 175, 58. `INFERRED`: 117 is three times the step-1 vertical quantum of 39 measured below.

The dial onto C1 (`sel-4-dial`) is the only custom selection that writes the step. Setters:

| Key | Index | Value | Return |
| --- | --- | --- | --- |
| `0x8b54` | 163 | 6 | `0x6041987e` |
| `0x8b54` | 240 | 10 | `0x6041987e` |
| `0x90d1` | 0 | 10 | `0x604193c7` |
| `0x99a1` | 0 | 6 | `0x604193c7` |
| `0x84d1` | 0 | 7 | `0x604193c7` |
| `0x1dd1` | 1 | 3 | `0x604193c7` |
| `0x1dd1` | 0 | 3 | `0x604193c7` |
| `0x5871` | 1 | 1 | `0x604193c7` |
| `0x5871` | 0 | 1 | `0x604193c7` |
| `0x1df1` | 0 | 0 | `0x604193c7` |
| `0x8b54` | 240 | 6 | `0x6041987e` |
| `0x90d1` | 0 | 6 | `0x604193c7` |

Live keys after that dial: `0x99a1[0]=6`, `0x90d1[0]=6`, kind `0x84d1[0]=7`, position and current 58, step `1,1`, `0x1dd1` still ten 3s, `0x1de1` still eight 1s. The size write is indices 0 and 1, the current size, not the C1 slots at indices 2 and 3.

C1 moves, step `1,1`. Up-edge setters and the live position after the up:

| Direction | Setters (key, index, value, return) | Live position and current after |
| --- | --- | --- |
| Up | `0x8b54` 682 = 0 (`0x6041987e`); `0xeee1` 0 = 0 (`0x604193c7`); `0x8b54` 1338 = 19 (`0x6041987e`); `0x5962` 0 = 19 (`0x604193c7`); `0x88b2` 0 = 19 (`0x604193c7`) | 19 |
| Down | `0x8b54` 1338 = 58; `0x5962` 0 = 58; `0x88b2` 0 = 58. Returns as above. | 58 |
| Left | `0x8b54` 1338 = 57; `0x5962` 0 = 57; `0x88b2` 0 = 57 | 57 |
| Right | `0x8b54` 1338 = 58; `0x5962` 0 = 58; `0x88b2` 0 = 58 | 58 |

Vertical step 1 changes the position by 39 (58 to 19 and back). Horizontal step 1 changes it by 1. Zone, kind, step, size, and availability do not change during the four moves. OK-up and the later exit-up each write `0x8b54` 1437 = 1 (`0x6041987e`) and `0x5a21` 0 = 1 (`0x604193c7`). S1 writes nothing.

C2 dial (`sel-5-dial`) writes `0x8b54` 163 = 7, `0x8b54` 240 = 6 then 7, `0x90d1` 0 = 6 then 7, `0x99a1` 0 = 7. No `0x5871` write and no `0x84d1` write. The selection Up, still at step `1,1`, has already moved the position 58 to 19 before the dial. The explicit Up then writes only `0x8b54` 682 = 0 and `0xeee1` 0 = 0, and the position stays 19. Down, Left, and Right match C1 (58, 57, 58) with the same three setters each. Live zone stays 7, step stays `1,1`.

C3 dial (`sel-6-dial`) is the same shape with value 8: `0x8b54` 163 = 8, `0x8b54` 240 = 7 then 8, `0x90d1` 0 = 7 then 8, `0x99a1` 0 = 8. Moves match C2. After those four moves, INFO writes nothing. The sub-dial then writes `0x8b54` 163 = 7, `0x8b54` 240 = 8 then 7, `0x90d1` 0 = 8 then 7, `0x99a1` 0 = 7. It changes the zone from 8 to 7 and does not write `0x1dd1`. The following dial (`sel-7-dial`) returns the zone to 8, and `sel-8-dial` selects C4 (value 9) with the same setter shape. C4's four moves match C2 and C3. The full passthrough log is `work/out/02-stock/setters.json`.

## 2. Profile domain

`STATIC`.

`codec_v3.mjs` can represent each of C1–C4 as a zone value in each pose bank. `ZONE` (line 21) is `[0, 1, 2, 3, 5, 10, 6, 7, 8, 9]`. `pack` (lines 133–156) writes, in order: marker and version, the zone code for landscape, EXIF 6, and EXIF 8, one size byte, the position for each of those three poses, five vertical dim codes (`DIM_V_INDEX` line 49: indices 0, 2, 4, 6, 8), five horizontal dim codes (line 50: 1, 3, 5, 7, 9), four vertical step codes (line 51: 0, 2, 4, 6), four horizontal step codes (line 52: 1, 3, 5, 7), kind, priority, `aux90d1`, and current. A failed check decodes as null. Encode throws `RangeError` and does not clamp (lines 10–11).

That is the whole record. It has no field for `0x5a11` and no field for `0x5871`. Availability cannot be stored. The shared step cannot be stored. The per-zone size pairs and the per-zone `0x1de1` steps can be stored, because all ten dim bytes and all eight step bytes are in the payload.

`afon_hooks_v14.mjs` `LAYOUT` (lines 81–92) mirrors `0x99a1`, `0x9a41`, `0x5962`, `0x1dd1`, `0x84d1`, `0x88b2`, `0x90d1`, `0x5a11`, `0x1de1`, and `0x1df1`. `0x5871` is absent, so its getter and setter pass through to live memory in every mode. `SHARED_KEYS` (line 95) is only `0x5a11`, so availability also passes through while the editor flag is 1. `profileOf` (lines 103–116) reads the zone from mirror banks 0, 4, and 2, the size byte at `0x08`, positions at `0x0a`, dim at `0x16`–`0x1f`, step at `0x37`–`0x3e`, kind at `0x20`, priority at `0x3f`, `aux90d1` at `0x24`, and current at `0x22`.

`INFERRED` from those two files: a stored profile can hold each custom zone value, the ten size bytes, and the eight `0x1de1` step bytes. The value that the target editor steps by is the live `0x5871` pair, which the record does not contain. Whether a press uses the stored size or the live size is a session question; the codec is able to store the size, and the hook answers `0x1dd1` from the mirror while the flag is 1.

## 3. AF-ON editor, each custom zone

`OBSERVED-EMU`, start 03, `afon_hooks_v14` unchanged. The same native menu path sets `0x5a11[5..8]` before the editor is entered. During each selection the mode flag is 1. Live `0x99a1[0]` stays 2 and the live position stays 526. The mirror zone becomes 6, then 7, then 8, then 9. The mirror position and working-copy cell 1338 move exactly as the stock live position moved:

| Zone | Up | Down | Left | Right |
| --- | --- | --- | --- | --- |
| C1 | mirror 58 → 19 | 19 → 58 | 58 → 57 | 57 → 58 |
| C2, C3, C4 | already 19, stays 19 | 19 → 58 | 58 → 57 | 57 → 58 |

Step during those moves is live `1,1`. The distances match start 02 for the same zone.

After OK, settle stores the profile, and the AF-ON press runs the stock writer. Decoded record and writer bytes:

| Zone | Decoded landscape zone, position, current, kind, aux | Dim | Step (`0x1de1`) | Writer bytes | Live keys during the press |
| --- | --- | --- | --- | --- | --- |
| C1 | 6, 58, 58, kind 7, aux 6 | ten 3s | eight 1s | `58 00 07 00 03 00 03 00 00 00` | zone 2, kind 3, position 526, step `1,1` |
| C2 | 7, 58, 58, kind 7, aux 7 | ten 3s | eight 1s | same 10 bytes | same live keys, mirror zone 7 |
| C3 | 8, 58, 58, kind 7, aux 8 | ten 3s | eight 1s | same 10 bytes | same live keys, mirror zone 8 |
| C4 | 9, 58, 58, kind 7, aux 9 | ten 3s | eight 1s | same 10 bytes | same live keys, mirror zone 9 |

EXIF 6 and EXIF 8 stay zone 2 and position 526 in every record. Size byte is 0. Priority is 0.

The writer bytes are position 58, kind 7, and size 3. They are the same for all four zones because the stored position and the stored size were the same. They do not contain a separate 6, 7, 8, or 9. The zone value is in the decoded record, and the press does not copy it into live `0x99a1`. Compared with stock, stock's dial writes live `0x99a1` and `0x90d1` to 6, 7, 8, or 9 and moves live `0x5962` and `0x88b2`. The AF-ON editor moves the mirror and cell 1338, leaves the live zone at 2, and the later press consumes the stored position and kind rather than the live zone byte.

`OBSERVED-EMU`, start 04, second process, NVRAM from start 03. The last stored record is the mismatch profile, not the C4 record: landscape zone 7, position 643, current 643, kind 7, aux 7, dim ten 3s, step eight 1s. Load decodes that record into the mirror. Live keys come back from NVRAM as zone 8, kind 7, position 449, step `1,1`, availability indices 5–8 still 1. The AF-ON writer bytes are `131 02 07 00 03 00 03 00 00 00`. `131 + 2×256 = 643`, the stored position, with kind 7 and size 3. The press uses the stored position, kind, and size. It does not switch the live zone from 8 to the profile zone 7.

## 4. Step mismatch

`OBSERVED-EMU`, start 03, after the four zones. The labelled trial write is in `work/out/03-cand/trial-write.json`.

The sweep left the mirror on zone 9. The following dial loop allows eight steps and stops when the mirror zone is 8. Eight steps from 9 land on 7, so the editor that was measured here is C2 (mirror zone 7), not C3. Stock C1–C4 at step `1,1` had the same distances (39 vertical, 1 horizontal), so the comparison below uses that shared stock distance and says so.

Before the re-entry, the shooting dial was on C1 and the live position had become 643, with live step `1,1`. That matches "shooting on C1, step left as the selection wrote it." The profile step field stayed eight 1s. The profile zone in the editor was 7.

At live step `1,1`, Up moved the mirror position 19 → 604, and Down moved 604 → 643. Stock Up from 19 stays at 19, and stock Down from 19 goes to 58 (a change of 39). Here 643 − 604 = 39, so the Down quantum matches stock, and the position the editor stepped from is the live position 643 rather than the profile position 19. `INFERRED`: the live target position, which the profile does not own once the editor has been left, is what the next AF-ON Up stepped against.

The trial write then set live `0x5871` to `3,3` while the mode flag was 1. Reason, stored with the capture: C1's selection and the open editor held the same `1,1` pair, and `3,3` is the pair both sessions hold before a custom zone is selected and a pair that UI 1987 and UI 1988 list. Up then moved 643 → 526, and Down moved 526 → 643. The change is 117. 117 = 3 × 39. Stock C3 at step `1,1` moves 39 on the vertical axis. This editor, with the live step forced to 3, moves 117. The stored `0x1de1` step stayed eight 1s. The movement followed live `0x5871`, not the profile step.

Size. Still in start 03, after that editor had stored, and with the mode flag back at 0. The live zone was dialed to 8. Right, the main dial, and the sub-dial were pressed in the stock target editor, then OK. `0x1dd1` stayed ten 3s and `0x1de1` stayed eight 1s. The main dial changed the live zone 8 → 9. The sub-dial changed it 9 → 8. The stored record bytes were identical before the Right and after the OK: landscape zone 7, position 643, dim ten 3s. That record is the mismatch profile, not a C3 size edit. Start 02 had already shown that INFO writes nothing on C3 and that the sub-dial changes the zone rather than `0x1dd1`. The custom size slots (indices 6 and 7 for C3) were not changed. The stored profile's dim did not change either.

## 5. Conclusion

For each of C1, C2, C3, and C4, while the live step is `1,1` and the live position has not been left on a different target, the AF-ON editor selects that zone in the mirror and moves it by the same amounts stock moves the live target: 39 vertically and 1 horizontally. The stored record can hold that zone value in the landscape bank, with kind 7, position 58, and the factory size. The AF-ON press writer then emits position 58, kind 7, and size 3 for every one of them. It does not emit a distinct zone number, and it does not write the live zone byte.

Where this is not the stock behaviour:

- **Step.** Stock writes one shared `0x5871` pair, `1,1`, on the first custom selection, and C2–C4 leave it there. The profile stores `0x1de1`, which stayed eight 1s, and does not store `0x5871`. With the live pair set to `3,3`, the AF-ON editor's vertical move is 117, three times the stock step-1 move. Cause: a live setting outside the profile. The hook passes `0x5871` through because it is not in `LAYOUT` (`afon_hooks_v14.mjs` lines 81–92).
- **Position after the shooting target has moved.** Stock steps from the live position. After the shooting dial had left the live position at 643, the AF-ON Up stepped from 643, not from the profile position. Cause: the live position, outside the profile, once the editor is closed.
- **Availability.** Stock uses four separate `0x5a11` indices, 5 through 8. The codec has no availability field. The hook passes `0x5a11` through (`SHARED_KEYS`, line 95). The bits survive in NVRAM as camera settings. They are not a profile field.
- **Size.** The codec and the mirror can store all four custom size pairs. In these sessions every dim byte stayed 3, and the press writer emitted size 3. The position editor's INFO, Right, main dial, and sub-dial did not write the C3 custom slots. The stored record did not change when the live zone was dialed afterward. This does not show a size divergence, because the size was never changed.
- **Press versus live zone.** Stock selection changes live `0x99a1`. The AF-ON press leaves live `0x99a1` where the shooting setting put it (2 during the four presses, 8 on the reopen) and applies the stored position, kind, and size. The zone number is recovered by load (reopen mirror zone 7) and is not in the 10 writer bytes.

Design choices this leaves, none of them taken here:

- Store `0x5871` in the profile, or keep stepping by the live shooting step.
- After the shooting target has moved, step the AF-ON editor from the stored position, or from the live position.
- Store the four availability bits in the profile, or keep them as the camera's live row.
- When a stock edit does change a custom size slot, either rewrite the stored dim or leave the stored dim until the AF-ON editor saves again.
