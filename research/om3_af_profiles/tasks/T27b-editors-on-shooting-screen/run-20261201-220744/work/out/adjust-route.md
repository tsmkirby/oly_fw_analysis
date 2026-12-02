# Shooting-screen inputs with the filter active

The filter was confirmed with OK, which lands on screen `shooting`, GUI `SS_COMMON/ID_ST_CA_REQ_DISP` id `0x0108`. `screenTexts` returns no strings on that screen; the ART label in the screenshots is a bitmap. The playui control table names the two dials `main` and `sub` and does not say which is the front dial and which is the rear dial, so the turns below are recorded under those names.

The authoritative passes are `work/out/clean.jsonl` (dials, arrows, Info, the level-gauge Fn pass, OK, the narrow tap, and the isolated UI 2031 taps), `work/out/keys.jsonl` (Fn keys, OK, and the two taps on a fresh shooting screen), and the six drag sessions in `work/out/adjust2.jsonl`. An earlier matrix in `adjust2` blanked after the Pin Hole tap at (739, 492) and then spent a long seek on that blank frame. Inputs in that session after the blank are not used below. The first `adjust` process recorded the same Pin Hole dials, arrows, Info, and taps, then stopped when the first drag faulted the simulator. It did not reach a final drain.

Every row below has named cells 5, 12, and 13 equal to 3200 and profile A CRC 41527. PLANC is false except for the Partial Color Up row. The UI getter for ids 2017, 2031, and 2034 returned no value in any of these windows.

## Dials

From `clean`, after OK had confirmed the filter. One main-dial detent toward plus replaces the right-hand status column with the green electronic level and is the only dial step whose pixels inside the stored rectangles change. The screenshot still shows the ART label and no colour ring or slider. The opposite detent and both sub-dial detents leave those rectangles unchanged. The sub-dial plus frame moves the exposure readout from 0.0 to −0.3.

| Filter | Input | GUI after | Rectangles flagged | Screenshot |
| --- | --- | --- | --- | --- |
| Pin Hole | main +1 | `0x0108` | 2031, 2034 | `work/out/screens/clean-0007-pinhole-main-plus.png` shows ART 6 III and the level |
| Pin Hole | main −1 | `0x0108` | none | `clean-0008-pinhole-main-minus.png` |
| Pin Hole | sub +1 | `0x0108` | none | `clean-0009-pinhole-sub-plus.png` shows ART 6 III and −0.3 |
| Pin Hole | sub −1 | `0x0108` | none | `clean-0010-pinhole-sub-minus.png` |
| Vintage | main +1 | `0x0108` | 2031, 2034 | `clean-0035-vintage-main-plus.png` |
| Vintage | main −1, sub +1, sub −1 | `0x0108` | none | `clean-0036` through `clean-0038` |
| Partial Color | main +1 | `0x0108` | 2031, 2034 | `clean-0051-partial-main-plus.png` shows ART 14 III, the level, and no colour ring |
| Partial Color | main −1, sub +1, sub −1 | `0x0108` | none | `clean-0052` through `clean-0054` |

## Arrow keys

Up, Down, Left, and Right each leave the shooting GUI for screen `direct`, GUI `SS_MENU_LV/ID_ST_MENU_DIRECT` id `0x0405`. The frame is a green-bordered page whose only label is "All". Two Menu presses return to the shooting screen before the next key, so each arrow was pressed from the shooting screen. The same page appears for all three filters.

| Filter | Screenshots |
| --- | --- |
| Pin Hole | `clean-0011-pinhole-up.png`, `clean-0012-pinhole-down.png`, `clean-0013-pinhole-left.png`, `clean-0014-pinhole-right.png` |
| Vintage | `clean-0039-vintage-up.png` and the three following frames |
| Partial Color | `clean-0055-partial-up.png` and the three following frames |

`screenTexts` is empty on these frames. No rectangle flag, because the GUI name changed, and a rectangle flag is only recorded when the GUI name stays the same.

## Info

| Filter | GUI | What the frame shows | Screenshot |
| --- | --- | --- | --- |
| Pin Hole | `0x0108` | the level gauge, ART 6 III, mode Ps, 1/13, F3.2, ISO Auto 400 | `clean-0015-pinhole-info.png` |
| Vintage | `0x0108` | a black frame, sampled bright count 0 | `clean-0043-vintage-info.png` |
| Partial Color | `0x0108` | a black frame, sampled bright count 0 | `clean-0059-partial-info.png` |

The Vintage and Partial Color sessions stopped on that black frame, so their Fn keys were taken in the later `keys` sessions instead of after Info.

## Fn keys

`keys` presses each stock button on a fresh shooting screen, before Info. The buttons are ISO, exposure compensation, drive, AF/metering, AF-ON, LV, the upper front button, the lower front button, and the Fn lever. For all three filters the GUI stays `0x0108`. ISO, exposure compensation, drive, AF/metering, AF-ON, and LV leave the sampled bright count unchanged and flag no rectangle. The two front buttons and the lever change the bright count by a few dozen samples and flag no rectangle. `keys-0032-vintage-fn-front1.png` shows ART 13 III, the ordinary status column, and the level gauge.

The earlier Pin Hole pass in `clean` pressed the same buttons while the level gauge was already up. The GUI stayed `0x0108` and no rectangle changed. Those frames are `clean-0016` through `clean-0024`.

## OK

OK from the shooting screen opens the super control panel: screen `scp`, GUI `SS_MENU_LV/ID_ST_MENU_DTL_SCP` id `0x0403`. The text is the filter that was confirmed.

| Filter | Text | Screenshot |
| --- | --- | --- |
| Pin Hole | `Pin Hole@A02B@` | `keys-0016-pinhole-ok.png` and `clean-0025-pinhole-ok.png` show the panel with Pin Hole III and ART 6 highlighted |
| Vintage | `Vintage@A02B@` | `keys-0035-vintage-ok.png` |
| Partial Color | `Partial Color@A02B@` | `keys-0054-partial-ok.png` |

Menu presses return from the panel to the shooting screen before the following tap.

## Taps inside the stored rectangles

The points are the centres used for this study: UI 2017 at (590, 556), UI 2031 at (739, 492), UI 2034 at (739, 172). Each delivered HFW PRESS and CLICK at that point. The GUI stayed `0x0108`.

| Filter | Point | Result | Screenshot |
| --- | --- | --- | --- |
| Pin Hole | (590, 556) | shooting screen, no rectangle change. On the pass after the super control panel the frame adds an S-AF label and a small focus bracket | `clean-0026-pinhole-tap-2017.png`, and `keys-0017-pinhole-tap-2017.png` |
| Vintage | (590, 556) | shooting screen, no rectangle change | `keys-0036-vintage-tap-2017.png` |
| Partial Color | (590, 556) | shooting screen, no rectangle change | `keys-0055-partial-tap-2017.png` |
| Pin Hole | (739, 492) | shooting screen, rectangles 2031 and 2034 change. The frame keeps ART 6 III and the level, and adds `[66]` at the upper left | `clean-0070-pinhole-tap-2031.png` |
| Vintage | (739, 492) | the same, with ART 13 III | `clean-0077-vintage-tap-2031.png` |
| Partial Color | (739, 492) | the same, with ART 14 III | `clean-0084-partial-tap-2031.png` |
| Pin Hole | (739, 172) | the frame goes black apart from `[66]`, bright count 26, and all three rectangles change | `keys-0018-pinhole-tap-2034.png` and `clean-0027-pinhole-tap-2034.png` |
| Vintage | (739, 172) | the same black frame with `[66]` | `keys-0037-vintage-tap-2034.png` |
| Partial Color | (739, 172) | the same black frame with `[66]` | `keys-0056-partial-tap-2034.png` |

The (739, 172) tap is the last input of its session. The session is closed on that black frame and is not asked to seek back to the ART page.

## Drags

Each drag is its own session. OK first confirms the filter. The base frame is the ordinary shooting screen with the matching ART label (ART 6, 13, or 14), bright count about 2300, CRC 41527. The gesture is a touch down at x 600, five moves, and a touch up at x 860, at y 492 for the UI 2031 rectangle and y 172 for the UI 2034 rectangle.

All six drags stop the simulator at `0x60213c95` (disassembly address `0x501f2c75`), fault 2, channel 2. The drag-fault rows record an empty gesture list. No frame is taken after the fault, and that session is closed without a final drain. The first `adjust` process hit the same stop on the Pin Hole drag at y 492, and the fault text there includes `PAL_UNWRITTEN` at pc `0xa2100400`, channel 2, offset `0x5000`.

| Filter | Drag | Base screenshot |
| --- | --- | --- |
| Pin Hole | y 492 and y 172 | `adjust2-0199-pinhole-drag2031-shoot-ok.png`, `adjust2-0203-pinhole-drag2034-shoot-ok.png` |
| Vintage | y 492 and y 172 | `adjust2-0207-vintage-drag2031-shoot-ok.png`, `adjust2-0211-vintage-drag2034-shoot-ok.png` |
| Partial Color | y 492 and y 172 | `adjust2-0215-partial-drag2031-shoot-ok.png`, `adjust2-0219-partial-drag2034-shoot-ok.png` |

## Partial Color Up, on the ART page

In its own session, after the ART page was showing Partial Color, Up raises `PLANC_UNOBSERVED` at pc `0xa2100400`, channel 2, offset `0x0624`, value `0x1100`. `frame()` throws, so there is no screenshot. The GUI stays `SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART` and the screen stays `direct`. The getter for 2034 does not run, and the named cells stay 3200. This is the same block T27 recorded. It is on the ART page. It does not appear on the shooting screen after the filter is confirmed: the nine confirm frames and the shooting-screen inputs above call `frame()` without that error, except where a drag or a black tap is described separately.

## Rectangle changes that are not an editor

A rectangle flag means the pixels inside a stored rectangle changed while the GUI name stayed the same.

- Main dial plus: the right-hand status column is replaced by the level layout. The ART numeral remains. No colour ring.
- Tap at (739, 492): `[66]` appears and the level is on the shooting screen. The ART numeral remains.
- Tap at (739, 172): the shooting frame goes black except for `[66]`.
- On the Add Effects page, the title and the bottom tiles cross the stored rectangles. That is recorded in `add-effects.md`.

None of these steps changes the value returned for UI 2017, 2031, or 2034, and none changes index 5, 12, or 13.
