# T16 editors: UI 2017, 2031, 2034 and key 0x5b82

Brief version 2026-11-29. Questions 1–4. Evidence classes are OBSERVED-EMU, STATIC, DATA, INFERRED, or HYPOTHESIS.

## 1. Where the editors are

### Names, key, and index (DATA)

Resource 0106, stride 52, component offset `0x28803f0` (`work/out/static-scan-v1.txt`):

| UI id | resource name | map address | map bytes | key | index |
| --- | --- | --- | --- | --- | --- |
| 2017 | `MODE_COLORTONE_TOY_PHOTO_TYPE3_CURSOR` | `0x606274e0` | `82 5b 05 00` | `0x5b82` | 5 |
| 2031 | `MODE_COLORTONE_VINTAGE_TYPE3_CURSOR` | `0x60627518` | `82 5b 0c 00` | `0x5b82` | 12 |
| 2034 | `MODE_COLORTONE_PARTCOLOR_TYPE3_CURSOR` | `0x60627524` | `82 5b 0d 00` | `0x5b82` | 13 |

The four map bytes were read from `inputs/00_0100_50000020.decoded.bin` at file offset `address - 0x60021020`.

### They are not menu rows and not 20-byte descriptors (STATIC)

`work/out/static-scan-v1.txt`: ids 2017, 2031, and 2034 are absent from the 20-byte editor table at `0x6061912c` (stride 20, count `0x6b0`). Id 2038 is in that table (record 1591 at `0x60620d78`, type 1, values 0 and 1). They are also absent from the link table at `0x605b49d4` (stride `0x22`, count `0x86`) that `FUN_603f2224` walks until sentinel `0x0C80`. That sentinel is a list terminator for a different feature. Aligned `u32` immediates of these three numbers inside functions are C++ line numbers and `and` encodings, not UI-id loads.

### Widget records (DATA)

Each cursor has one `u16 0x8003` binding. Bytes at the binding:

| UI id | address | first bytes | one xref |
| --- | --- | --- | --- |
| 2017 | `0x6144147c` | `03 80 e1 07` | `0x60377060` |
| 2031 | `0x61440780` | `03 80 ef 07` | `0x60376ff0` |
| 2034 | `0x61444104` | `03 80 f2 07` | `0x60377148` |

Fields at each binding (`static-scan-v1.txt`): flag `0x8003`, the UI id, then `a = 9`, `b = 5`, `m0 = 15`, `m1 = 15`. UI 2031 has `n = 1`. UI 2017 and 2034 have `n = 2`. The three bindings sit in pointer lists:

- `0x60376ffc`, 26 widgets, includes 2015–2017 (toy-photo cursors)
- `0x60376fbc`, 15 widgets, includes 2029–2031 (vintage cursors)
- `0x60377140`, 26 widgets, includes 2033–2034 (partial-color cursors)

No instruction immediate points at those list bases (`static-scan-v1.txt`, "xref none").

### Setter the widgets would use (STATIC)

`FUN_6041937f` (`0x6041937f`, disassembly notation `0x503f835f`) is the mapped setter. For an id below `0x1770` it resolves the map entry and calls `FUN_60063431` (`0x60063431`) with the key, the index, and the value. `FUN_604193ca` is the whole-key default and is reached from `FUN_618cfda1`, which does not pass 2017, 2031, or 2034 (T2 `c1-cycle-v21.txt` and `listings-5b82-v2.txt`). The passthrough hooks in this task were on `0x60063431`, `0x6041937f`, `0x604193ca`, `0x6006398b`, `0x60063962`, `0x60063567`, and `0x60063684`.

### Value (HYPOTHESIS, not confirmed by a move)

A fresh session reads 3200 (`0x0C80`) from indices 5, 12, and 13, and the mapped getter of 2017, 2031, and 2034 returns 3200 (OBSERVED-EMU, first snap of every session). The widget fields `m0 = m1 = 15` allow each axis the range 0..15. A packed reading of `0x0C80` is Y = 12 in bits 8–15 and X = 8 in bits 4–7. No input in these sessions changed the stored value, so that packing was not confirmed.

### Route that the screen actually offers (OBSERVED-EMU)

From the shooting screen, after stills (`still_movie` 2) and mode dial 2:

1. `creative_dial` value 3 opens the direct picture-mode page. Setting 897 reads 899. The first title is `Pop Art` with glyph `@A029@`. Screenshot `work/out/screens/q3-0005-art-open.png` shows that glyph as the roman numeral I, and the left column reads ART 1 I, Effect Off.
2. The main dial steps one art-filter variant per detent. The sub dial steps the other way. `@A029@`, `@A02A@`, and `@A02B@` are drawn as I, II, and III (`q3-0016-main-10.png` is Pin Hole III, ART 6 III).
3. Counts from Pop Art I, confirmed by the title string and the screenshot:
   - 10 detents: Pin Hole III, on-screen ART 6 III (`q3b-0015-pinhole-iii-landed.png`). This is the screen for internal UI 2017 (Toy Photo type 3). The on-screen name is Pin Hole, which matches the T15 review.
   - 24 detents: Vintage III, ART 13 III (`q3b-0050-vintage-iii-landed.png`), UI 2031.
   - 27 detents: Partial Color III, ART 14 III (`q3b-0074-partial-iii-landed.png`), UI 2034. This page adds a third left-column item, Color, under Effect Off.
4. Up from Pin Hole III or Vintage III highlights Effect and retitles the page Add Effects (`q3b-0016-pinhole-iii-effect.png`). The main dial then selects frame and filter overlays (Frame Effect, Soft Focus Effect, Pin Hole Effect, White Edge Effect). Those overlays are a different feature from the type-3 cursor.
5. Up from Partial Color III, and OK on the Super Control Panel cell ART 14 III, both enter a direct-screen surface the compositor refuses: `PLANC_UNOBSERVED` channel 2 offset `0x0624` value `0x1100` (`q3d.jsonl` steps `partial-up` and `scp-ok`). No new text is drawn. Down leaves it for Picture Mode. Up from it reaches Add Effects. OK from it returns to the shooting screen.
6. OK from the filter strip returns to the shooting screen with that filter shown (ART 6 III on `q3b-0022-pinhole-iii-effect-ok.png`). A further OK opens the Super Control Panel with the art cell highlighted (`q3c-0063-partial-iii-applied.png`).

Throughout, the mapped getter of type settings 364, 657, and 659 stayed at 1, including after the shooting screen showed ART 6 III (`q3b.jsonl` step `pinhole-iii-effect-ok`). The highlight and the applied art label are not those three getter values.

### Touch (OBSERVED-EMU and STATIC)

Every filter title has a small touch mark on the right of the name. `pl.run_input({type:'touch'})` returned `touch is off (--touch off)` (`q3b.jsonl`, 18 times). `om-emu/emu/src/fw/models.mjs` sets `touch: false` for E147 (line 596). The lab's touch path stays off for this body.

## 2. Reaching them

OBSERVED-EMU, stock boot, hooks installed after `open_session`, no setter call used as a substitute. Sessions are ledger rows 01–04.

Reached:

- The ART direct page and the three type-III titles above.
- Add Effects on Pin Hole III and Vintage III.
- The uncomposed surface on Partial Color III (Up, and again by OK on the SCP art cell).
- The shooting screen and the Super Control Panel after OK.

Stopped:

- No screen accepted a key, dial, or button that called `FUN_60063431` for key `0x5b82`, `FUN_6041937f` for 2017/2031/2034, or a whole-key or span copy. Counts over `q3.jsonl`, `q3b.jsonl`, `q3c.jsonl`, and `q3d.jsonl`: key-`0x5b82` setter calls 0, mapped calls of those three ids 0, bulk copies 0. Indices 5, 12, and 13 stayed 3200 after every step.
- The Partial Color surface is the furthest the Color item goes. Arrow, main-dial, and OK events were delivered there (`q3d.jsonl` `partial-dial`, `partial-right`, `partial-ok`). The key did not change. The compositor then refuses the frame, so the pixels of that surface were not saved.
- Touch never ran. E147's model has touch off, which is the emulator gap for the touch mark drawn beside the filter name.

Inputs tried, all native: stills switch, mode dial, creative dial 3, main dial, sub dial, up, down, left, right, info, OK, menu, and the multi-selector inject keys `js_press`, `js_right`, `js_up`. OK from shooting opens the Super Control Panel. Menu from the menu returns to shooting and can post an M save (run 01, `posted` 20 on `q3-final-save-done`; the cells stayed the fresh pattern).

## 3. What each editor writes

OBSERVED-EMU. No editor was operated, because none of the surfaces above issued a cursor write.

For every navigation step in runs 01–04 the log has the 16 cells, the passthrough setter records, and a screenshot unless `frame()` raised `PLANC_UNOBSERVED`. After each of those refused frames the cells were still read, and they were still `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]`.

Run 01 closed the menu and posted saves, then a second session loaded stores M and E and read the same 16 cells (`q3.jsonl` `q3-session-2`).

No write in these sessions touched an index other than 5, 12, or 13, because no write touched `0x5b82` at all. No mapped-setter call of 2017, 2031, or 2034 was recorded, so there is no caller of the editor setter whose other key writes could be listed. Other UI ids are written by ordinary dial steps (the picture-mode page writes many low ids; the tally is in each step's `writes.otherKeys`). Those calls are the page's own settings traffic. Their return addresses were not returns from a `0x5b82` write.

The move / confirm / cancel / reset sequence was not run. The screens that were open did not offer a cursor, a confirm that stored `0x5b82`, or a reset of it.

## 4. With profile A present

OBSERVED-EMU, run 05, three sessions, nvram `work/out/nvram/q4.json`. The 13 unnamed cells are `pas-presave` `before.cells5b82` from the run-11 identity (`work/out/profile-a-cells.json`):

`[42767, 8707, 16386, 52370, 18488, 3200, 17476, 17476, 18724, 8738, 518, 7172, 3200, 3200, 14084, 162]`

Indices 5, 12, and 13 are already 3200 in that row. The seed wrote only the other 13, through `FUN_60063431`, in one labelled step `seed-profile-a`. The log records 13 setter calls there and no others in the file.

`codec_v3.decode` of those 13 cells, read-only import of `codec_v3.mjs`, returned:

```
zone {landscape:2, exif6:2, exif8:2}
size 0
position {landscape:292, exif6:409, exif8:526}
dim [3,3,3,3,3,3,3,3,3,3]
step [1,1,1,1,1,1,1,1]
kind 3
priority 1
aux90d1 2
current 526
```

Session 1 saved with one posted M save (`seed-menu-0`, `posted` went from 0 to 1). Session 2 loaded M and E, booted the same 16 cells, and `JSON.stringify(decode)` matched the seed decode (`trial-boot-compare`, `unnamedMatch: true`). The art route then ran again (main-dial cycle, Up/OK probes on Pin Hole, Vintage, and Partial Color). `navigate-done` found 0 editors. Every step after the seed has the same 16 cells. Session 2 saved. Session 3 loaded M and E and decoded to the same profile (`trial-session-3`, `same: true`).

The profile still decodes to profile A. The art screens, including the Partial Color surface, did not write an unnamed cell.
