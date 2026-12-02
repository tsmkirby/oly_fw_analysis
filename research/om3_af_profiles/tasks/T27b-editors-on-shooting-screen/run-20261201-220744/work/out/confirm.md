# Confirming Pin Hole III, Vintage III, and Partial Color III

Session `confirm` in `work/out/confirm.jsonl`. Process start recorded in `work/out/cmd/confirm.*`. Checkout `om-emu-touch`, model E147, NVRAM off, profile A loaded from `work/out/nvram/profile-a.json`. The watch was armed before the route (`arm` at lab time 2754665300 ns). The route window runs to `final-drain` at 43060358420 ns. A second session, `confirm-reopen`, arms at the same lab time and drains at 4289484740 ns.

The ART page before any confirm is screen `direct`, GUI `SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART` id `0x0418`, text `Pop Art@A029@`, olive highlight centre (135, 553). Each filter was sought on that page and the landed text was checked before the confirm.

| Filter | Landed text | Method | Gesture | Screen after | GUI after | Texts | PLANC | Named cells 5, 12, 13 | CRC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pin Hole III | `Pin Hole@A02B@` | OK | key `ok` | shooting | `SS_COMMON/ID_ST_CA_REQ_DISP` `0x0108` | none | no | 3200, 3200, 3200 | 41527 |
| Pin Hole III | `Pin Hole@A02B@` | tap of the olive tile | PRESS and CLICK at (449, 553) | shooting | same `0x0108` | none | no | 3200, 3200, 3200 | 41527 |
| Pin Hole III | `Pin Hole@A02B@` | half-press `s1` | key down, then up | shooting | same `0x0108` | none | no | 3200, 3200, 3200 | 41527 |
| Vintage III | `Vintage@A02B@` | OK | key `ok` | shooting | same `0x0108` | none | no | 3200, 3200, 3200 | 41527 |
| Vintage III | `Vintage@A02B@` | tap | PRESS and CLICK at (449, 553) | shooting | same `0x0108` | none | no | 3200, 3200, 3200 | 41527 |
| Vintage III | `Vintage@A02B@` | half-press | key `s1` | shooting | same `0x0108` | none | no | 3200, 3200, 3200 | 41527 |
| Partial Color III | `Partial Color@A02B@` | OK | key `ok` | shooting | same `0x0108` | none | no | 3200, 3200, 3200 | 41527 |
| Partial Color III | `Partial Color@A02B@` | tap | PRESS and CLICK at (449, 553) | shooting | same `0x0108` | none | no | 3200, 3200, 3200 | 41527 |
| Partial Color III | `Partial Color@A02B@` | half-press | key `s1` | shooting | same `0x0108` | none | no | 3200, 3200, 3200 | 41527 |

`screenTexts` returned no strings on these shooting frames. The labels visible in the screenshots are bitmaps. The tap highlight was the olive selected tile after the creative-dial return to the ART page: box [392, 510, 114, 85], about 3800 to 3900 olive pixels. The same point confirmed all three filters.

Screenshots:

- `work/out/screens/confirm-0006-pinhole-ok.png`, `confirm-0009-pinhole-tap.png`, `confirm-0012-pinhole-half.png` show ART 6 III.
- `confirm-0015-vintage-ok.png`, `confirm-0018-vintage-tap.png`, `confirm-0021-vintage-half.png` show ART 13 III.
- `confirm-0024-partial-ok.png`, `confirm-0027-partial-tap.png`, `confirm-0030-partial-half.png` show ART 14 III.

None of the nine frames draws a colour ring, a slider, or any other control that belongs to one filter. The right-hand column is the ordinary shooting readout (S-IS Auto, the ART label, WB Auto, and the other status icons). The OK frame of each filter also shows the shutter and aperture line (1/13, F2.8). The tap and half-press frames of the same filter match each other and do not show that line. That is why the full-frame digest of the OK shot differs from the tap and half-press shots, which match each other:

- Pin Hole OK `3dba63cc750ba6ad…`, tap and half `27aeb14b9ddfdae6…`
- Vintage OK `3391888e77230f04…`, tap and half `d7039f27c69705e2…`
- Partial Color OK `3161e7bc8c6f2b4d…`, tap and half `9cacaf2ffd5bec2c…`

The three stored rectangles hash the same on all nine frames: UI 2017 `a8d1bb0e666a5591`, UI 2031 `8192020dbffe109c`, UI 2034 `67cc34751c5fd18a`. The ART numeral that distinguishes the filters sits outside those rectangles. No exact draw of a T24 rectangle was logged. The UI getter for ids 2017, 2031, and 2034 was called 0 times in the confirm window (146370 getter calls total, stack mismatch 0) and 0 times in the reopen window (17027 calls, mismatch 0).

The candidate list on every confirm is empty. Indices 5, 12, and 13 stayed 3200. The profile A CRC stayed 41527 through the route and through the reopen (`unnamedOk` true). No commit of key `0x5b82` and no indexed setter call for that key were logged in this process.

Confirming the filter returns to the shooting GUI. It does not open the cursor editor, and it does not draw the filter's adjustment on that screen.
