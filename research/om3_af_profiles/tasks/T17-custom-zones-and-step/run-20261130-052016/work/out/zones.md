# T17 custom zones C1–C4 and step 0x5871

Brief version 2026-11-30, including section 4. Emulator only. Run 1 records are kept. The correction measurements are under `work/out/r2/`. The stock control is r2 process start 05. The AF-ON saves are r2 starts 02 (C1–C3) and 06 (C4). The size edit is r2 start 03. The later-session presses are r2 start 04. The ledger is `work/out/r2/cmd/ledger.md`.

Zone values: C1 is 6, C2 is 7, C3 is 8, C4 is 9. Those four values are in the codec zone list (`codec_v3.mjs` line 21). FEATURE-SPEC item 3's "custom modes (C1–C4)" are custom shooting modes, a different setting from these AF zones.

Labels: `STATIC` cites a file and line, or an address from the bank-7 walk in `work/out/static-map.json`. `OBSERVED-EMU` cites a start. `INFERRED` is drawn from those two.

## 1. Stock custom zones

### Keys and indices

`STATIC`, bank 7 of this image (`work/out/static-map.json`). The walk found 1215 records. Each row below matched the expected count, width, and live address.

| Key | Count | Width | ROM | Live | What it holds for C1–C4 |
| --- | --- | --- | --- | --- | --- |
| `0x99a1` | 8 | 1 | `0x6011ebdc` | `0x6295946c` | Zone value. Index 0 is the landscape zone. C1–C4 are the values 6, 7, 8, 9 in that byte. |
| `0x90d1` | 8 | 1 | `0x6011e7a8` | `0x62959355` | Saved zone. Index 0 follows the same values. |
| `0x1dd1` | 10 | 1 | `0x600e4f4c` | `0x62920982` | Size. Indices 0 and 1 are the current vertical and horizontal size. Custom sizes are indices 2/3 (C1), 4/5 (C2), 6/7 (C3), 8/9 (C4). UI 1659–1666. |
| `0x1de1` | 8 | 1 | `0x600e4f5c` | `0x6292098c` | Per-zone custom step table. Indices 0/1 C1, 2/3 C2, 4/5 C3, 6/7 C4. Factory values are eight 1s. |
| `0x5a11` | 11 | 1 | `0x600e57c4` | `0x62920c18` | Availability. Indices 5, 6, 7, 8 are the four custom on/off rows (UI 1653–1656). Factory row leaves C1–C4 off. |
| `0x5871` | 2 | 1 | `0x600e571c` | `0x62920be4` | One shared step. Index 0 is UI 1987. Index 1 is UI 1988. It is registered once, count 2. |

`0x5871` is one setting for all custom zones. `OBSERVED-EMU` (r2 start 05): boot is `3,3`. The dial that first reaches C1 (`sel-4-dial`) writes index 1 to 1 and then index 0 to 1, both back at `0x604193c7`, caller firmware. No later setter of `0x5871` appears in `work/out/r2/05-stock/setters.json`. The pair stays `1,1` through C2, C3, and C4.

### Enabling the rows

`OBSERVED-EMU`, run 1 start 02 and r2 start 05. From All, 5 downs land on C1, then one down each for C2, C3, C4. OK on each row sets one availability bit through setter `0x60063431`, return `0x604193c7`. After the four OKs, indices 5–8 are 1. Each custom zone has its own bit.

`OBSERVED-EMU`, run 1 start 01 and r2 start 01. Both reached the checkbox page and did not enable the rows. The text list on that page does not name them. Those starts are kept and are not the stock control.

### Selection and movement

`OBSERVED-EMU`, r2 start 05. Construction is `zoneK1eSession` in `plan_v15.mjs`: candidate image, T8 overlay, help, row label, hooks false. The only harness setup writes are `zone-link-1db1` (`0x1db1[0]=1`) and `zone-link-1dc1` (`0x1dc1[0]=1`), return `0xa2100007`. They are listed in `work/out/r2/setup-writes.md`. Every later setter is caller firmware. After boot the live zone is 2, position 526, step `3,3`. With all four custom bits on, the dial order is 2, 3, 5, 10, 6, 7, 8, 9.

C1 moves at step `1,1`: Up 58→19, Down 19→58, Left 58→57, Right 57→58. Kind stays 7. Dim stays all 3s.

C2, C3, and C4 are already at 19 when the explicit Up is pressed, so Up stays 19. Down 19→58, Left 58→57, Right 57→58. The vertical quantum is 39. The horizontal quantum is 1.

C3 confirm, still on zone 8 (`work/out/r2/05-stock/zones.json` key `8`): `stillSelected` is true. `confirmZone.before` and `confirmZone.after` are 8. `beforeConfirm` and `afterConfirm` are position 58, kind 7, dim all 3s. This control does not press the sub-dial. Run 1 start 02 pressed the sub-dial after C3's four moves and that key wrote the zone to 7; the four move distances in that run match the ones above.

## 2. Profile domain

`STATIC`.

`codec_v3.mjs` can represent each of C1–C4 as a zone value in each pose bank. `ZONE` (line 21) is `[0, 1, 2, 3, 5, 10, 6, 7, 8, 9]`. `pack` (lines 133–156) writes the zone code for landscape, EXIF 6, and EXIF 8, one size byte, the position for each pose, five vertical dim codes (`DIM_V_INDEX` line 49), five horizontal dim codes (line 50), four vertical step codes (line 51), four horizontal step codes (line 52), kind, priority, `aux90d1`, and current. A failed check decodes as null.

The record has no field for `0x5a11` and no field for `0x5871`. The per-zone size pairs and the per-zone `0x1de1` steps are in the payload, because all ten dim bytes and all eight step bytes are written.

`afon_hooks_v14.mjs` `LAYOUT` (lines 81–92) mirrors `0x99a1`, `0x9a41`, `0x5962`, `0x1dd1`, `0x84d1`, `0x88b2`, `0x90d1`, `0x5a11`, `0x1de1`, and `0x1df1`. `0x5871` is absent, so its getter and setter pass through in every mode. `SHARED_KEYS` (line 95) is only `0x5a11`, so availability also passes through while the editor flag is 1.

`INFERRED` from those two files: a stored profile can hold each custom zone value, the ten size bytes, the eight `0x1de1` step bytes, and the position. The value the target editor steps by is the live `0x5871` pair. Availability is the live `0x5a11` row.

## 3. AF-ON editor, each custom zone

`OBSERVED-EMU`, r2 starts 02 and 06, `afon_hooks_v14` unchanged. The same native menu path sets `0x5a11[5..8]` before the editor is entered. During each selection the mode flag is 1. Live `0x99a1[0]` stays 2 and the live position stays 526. The mirror zone becomes 6, then 7, then 8 (start 02), then 9 (start 06). The mirror position moves as the stock live position moved:

| Zone | Up | Down | Left | Right |
| --- | --- | --- | --- | --- |
| C1 | mirror 58 → 19 | 19 → 58 | 58 → 57 | 57 → 58 |
| C2, C3, C4 | already 19, stays 19 | 19 → 58 | 58 → 57 | 57 → 58 |

Step during those moves is live `1,1`. Boot in start 02 is `3,3` (`02-save/extra.json`). The only `0x5871` setters in `02-save/setters.json` are `sel-4-dial` n 192 (index 1 = 1) and n 193 (index 0 = 1), passthrough, back `0x604193c7`, caller firmware. After C1's editor exit, flag is 0 and `afterExit.step5871` is `[1, 1]` (`zones.json` key `6`). The write is still there. Stock start 05 writes the same pair on its own `sel-4-dial` and leaves it for the later zones.

Decoded records, from the checkpoint bytes via `codec_v3.mjs`:

| Zone | Landscape zone | Position | Kind | Dim | `0x1de1` |
| --- | --- | --- | --- | --- | --- |
| C1 | 6 | 58 | 7 | ten 3s | eight 1s |
| C2 | 7 | 58 | 7 | ten 3s | eight 1s |
| C3 | 8 | 58 | 7 | ten 3s | eight 1s |
| C4 | 9 | 58 | 7 | ten 3s | eight 1s |

Start 02's checkpoint JSON stores `decoded: null`. The bytes themselves decode to the rows above. C4 has no in-session AF press in start 06. Its press is the later session in section 5.

In-session AF-down for C1, C2, and C3 (start 02), decimal bytes: 58, 0, 7, 0, 3, 0, 3, 0, 0, 0. That is position 58, kind 7, dimensions 3 and 3. AF-up restores 14, 2, 3, 0, 3, 0, 3, 0, 0, 0: position 526, kind 3, dimensions 3 and 3. Live zone stays 2.

The 10 writer bytes have no zone id. T8d `decision.md` lines 15–17: the stock writer does not read `0x99a1`. Compared with stock at confirm (position 58, kind 7, dimensions 3 and 3), the published fields match. Stock's dial also writes live `0x99a1` to 6, 7, 8, or 9. The AF-ON press leaves live `0x99a1` at 2.

## 4. Step and size

### Shared step, and the C1 write that survives exit

`OBSERVED-EMU`. Stock (start 05) and the AF-ON editor (start 02) each write `0x5871` once, on the dial that first reaches C1, from the boot pair `3,3` to `1,1`. Later zones do not write it. After the AF-ON editor exits, the live pair is still `1,1` (section 3). The stored `0x1de1` step stays eight 1s. The move uses the live pair.

### Run-1 trial, attributed to C2

`OBSERVED-EMU`. `work/out/03-cand/trial-write.json` records editor zone 7. That is C2. Its vertical samples stay with that file. They are not a C3 measurement.

### C3 trial at step 3,3

`OBSERVED-EMU`, r2 start 06, label `c3-step-3-3` in `work/out/r2/06-tail/trial-write.json`. One labelled write sets `0x5871` index 0 and index 1 to 3. The editor that then moves is mirror zone 8. Shooting live zone is 6. Stored `0x1de1` is eight 1s.

Before Up: mirror position 19, live position 643, `work1338` 19. After Up: mirror position 526. Down: 526→643. Left: 643→640. Right: 640→643. The vertical change on Down is 117, which is 3 × 39. The horizontal change is 3, which is 3 × 1. Stock C3 at step `1,1` moves 39 vertically and 1 horizontally (section 1).

On the Up key, `work/out/r2/06-tail/getters.json` op `mm-trial-up-down`: `0x5962[0]` returned 19, 19, and 19, then 526, back at `0x6041a202`. `0x8b54[1338]` was read via passthrough at the same return, and the return value was not captured. No getter on that key returned 643. 526 equals 643 minus 117. The read that supplied the starting position is unidentified.

T15c `decision.md` lines 48–50 seeds work cells 1338, 1646, and 1648 from the mirror positions at editor entry. This entry has `work1338` 19, which is the mirror position at entry. That seed is the sample. It does not identify the value the Up computed from.

### C3 size edit

`OBSERVED-EMU`, r2 start 03, stock, hooks false, seeded from the C3 record. The editor stays on menu state `0x0b02` (`SS_MENU/ID_ST_MENU`). T3m `design.md` lines 12 and 21–28: the custom-size editor stays on `0x0b02`, and OK is the commit. The main dial and the sub-dial left packed `0x1dd1[6]` and `[7]` at 3 and 3. OK (`sz-ok-down`) wrote index 6 to 19 and index 7 to 27, back `0x604193c7`, caller firmware. The other dim bytes stayed 3. The stored record is the same before and after: zone 8, position 58, kind 7, dim all 3s. This boot also performs the two harness link sets named in section 1 (`03-size/setters.json`: two harness rows, 85 firmware rows).

The next AF-ON press is start 04's C3 session, below. It publishes dimensions 3 and 3.

## 5. Later session for each zone

`OBSERVED-EMU`, r2 start 04. One process, four session opens, each loading its own checkpoint. C3 loads `c3-after-size.json`. The others load the record saved for that zone. Each session presses S1, then AF down, then AF up.

| Session | Loaded record | Live dim at indices 6, 7 | AF-down bytes (decimal) | Release bytes (decimal) |
| --- | --- | --- | --- | --- |
| C1 | zone 6, position 58, kind 7, dim all 3s | 3, 3 | 58, 0, 7, 0, 3, 0, 3, 0, 0, 0 | 14, 2, 3, 0, 3, 0, 3, 0, 0, 0 |
| C2 | zone 7, position 58, kind 7, dim all 3s | 3, 3 | same AF-down | same release |
| C4 | zone 9, position 58, kind 7, dim all 3s | 3, 3 | same AF-down | same release |
| C3 after the size edit | zone 8, position 58, kind 7, dim all 3s | 19, 27 | same AF-down | 58, 0, 3, 0, 3, 0, 3, 0, 0, 0 |

AF-down is position 58, kind 7, dimensions 3 and 3. The release for C1, C2, and C4 is position 526, kind 3, dimensions 3 and 3. C3's S1, before AF, is already position 58, kind 3, dimensions 3 and 3, and the release returns to that record. Live zone stays 2 in all four. Live mirror zone is the loaded zone (6, 7, 9, 8).

Stock at confirm for the same zone is position 58, kind 7, dimensions 3 and 3 (section 1). The writer fields that match are position, kind, and dimensions. The payload has no zone id, so C1–C4 with the same stored position and size publish the same 10 bytes. After the size edit, C3's published dimensions are the stored 3 and 3. The live custom size is 19 by 27.

Run 1's reopen (`work/out/04-reopen/`) loaded that run's last record, zone 7 at position 643, and the writer emitted position 643, kind 7, size 3. That file stays the record of that session.

## 6. Conclusion

For each of C1, C2, C3, and C4, at live step `1,1`, the AF-ON editor selects that zone in the mirror and moves it by the amounts stock moves the live target: 39 vertically and 1 horizontally. C3 in the stock control stays zone 8 through confirm. The stored record holds the zone value, kind 7, position 58, and the factory size. The AF-down writer then emits position 58, kind 7, and dimensions 3 and 3. A later session for each zone publishes those same bytes. The 10 bytes have no zone id, and the press leaves live `0x99a1` at 2.

Where the samples diverge from stock, and the choices they leave (none taken here):

- **Step.** Stock and the AF-ON editor each write one shared `0x5871` pair, `1,1`, on the first arrival at C1. The AF-ON editor leaves that write in place after exit. The profile stores `0x1de1`, which stayed eight 1s. With the live pair set to `3,3` on C3, the vertical move is 117 and the horizontal move is 3. Choice: store `0x5871` in the profile, or keep stepping by the live shooting step, including the write the C1 selection already makes.
- **Position.** The profile stores it, and the press publishes the stored position (58 in these four records; 643 in the run-1 reopen). On the C3 step-`3,3` Up, the samples are mirror 19 and live 643 before the key, mirror 526 after it, and the getter returns listed in section 4. The supplying read is unidentified. T15c seeds cell 1338 from the mirror at entry, and this entry's `work1338` is 19.
- **Availability.** Stock uses four `0x5a11` indices, 5 through 8. The codec has no availability field. The hook passes `0x5a11` through (`SHARED_KEYS`, line 95). Choice: leave them as the live row.
- **Size.** The stock custom-size editor on `0x0b02` committed C3's slots to 19 and 27. The stored record stayed all 3s, and the next AF-ON press still published 3 and 3 while the live slots were 19 and 27. Choice: keep the size captured at AF-ON save, or refresh the stored dim when a later stock edit changes `0x1dd1`.
