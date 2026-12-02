# Add Effects tiles on Pin Hole III and Vintage III

Session `effects` in `work/out/effects.jsonl`. Process start in `work/out/cmd/effects.*`. Same checkout, model, and profile A file as the confirm session. Watch armed before the route. Window `effects`: arm 2754665300 ns to final-drain 136884538100 ns, CRC 41527, named cells 3200, 3200, 3200. UI getter calls 287341, mismatch 0, ids 2017, 2031, and 2034 each called 0 times. Reopen window drains at 4289484740 ns, 17027 getter calls, mismatch 0, same cells and CRC. No commit of key `0x5b82` and no indexed setter call for that key.

Up on the ART page, after the filter text had landed, opens Add Effects. The GUI stays `SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART`, screen `direct`. `work/out/screens/effects-0006-pinhole-up.png` shows ART 6 III, the title "Add Effects", a selected "Off" tile, and one frame-shaped icon. `effects-0032-vintage-up.png` shows ART 13 III, the same title, "Off", six icons, and a right-hand chevron.

## Pin Hole tiles

The fresh page segmented two tiles, centres (394, 550) and (506, 550).

| Tap | HFW gesture | Title after the tap | Screenshot |
| --- | --- | --- | --- |
| (394, 550) | PRESS, CLICK | Off | `effects-0019-pinhole-tile-0.png` |
| (506, 550) | PRESS, CLICK | Frame Effect | `effects-0026-pinhole-tile-1.png` |

Left and Right on that page swap Off and Frame Effect. The GUI stays the ART page. OK leaves it for shooting `SS_COMMON/ID_ST_CA_REQ_DISP` `0x0108`, with no PLANC and an empty candidate list. Named cells stay 3200.

The first Left, pressed before the per-tile loop, also changed the title from "Add Effects" to "Frame Effect". The script treated the missing title string as having left the page and tried to seek `Pin Hole@A02B@` again. That seek missed (the text was still "Frame Effect") and the following reopen landed on a Picture Mode page. The Right that was meant for Add Effects was delivered there and the text became `Diorama@A029@`. That Right is not an Add Effects result. The script then reopened Add Effects, and the OK that followed did go to the shooting GUI. The per-tile Left, Right, and OK above were pressed while the title was Off or Frame Effect.

## Vintage tiles

The fresh page shows Off plus six icons and a chevron. After the key pass below, the row was already scrolled, and the segmenter returned seven runs rather than Off plus the chevron: centres x = 114, 226, 338, 450, 562, 674, 786, all at y 550. The right chevron was not one of those runs and was not tapped.

| Tap | Title after the tap | Left then showed | Right then showed |
| --- | --- | --- | --- |
| (114, 550) | White Edge Effect | Pin Hole Effect | White Edge Effect |
| (226, 550) | Soft Focus Effect | Off | Soft Focus Effect |
| (338, 550) | Pin Hole Effect | Soft Focus Effect | Pin Hole Effect |
| (450, 550) | White Edge Effect | Pin Hole Effect | White Edge Effect |
| (562, 550) | Frame Effect | White Edge Effect | Frame Effect |
| (674, 550) | Blur Effect: Top and Bottom | Star Light Effect | Blur Effect: Top and Bottom |
| (786, 550) | Shade Effect: Left and Right | Shade Effect: Top and Bottom | Shade Effect: Left and Right |

Each tap is PRESS and CLICK at that point (`effects.jsonl` steps `vintage-tile-0` through `vintage-tile-6`). `effects-0045-vintage-tile-0.png` is the White Edge page: the selected icon is the oval, a left chevron shows that the row has scrolled, and the GUI is still the ART page. OK on every one of these tiles leaves for shooting `0x0108`. No PLANC. Named cells stay 3200.

The same reopen defect as on Pin Hole hit the first key pass. Left changed the title to "Shade Effect: Left and Right", the seek for `Vintage@A02B@` missed, and the following Right was delivered on a Picture Mode page and landed on `Partial Color@A029@`. That Right is not an Add Effects result. The later per-tile keys were on the Add Effects titles in the table.

Names reached on the Vintage page, by a tap or by Left or Right from a tap: Off, White Edge Effect, Soft Focus Effect, Pin Hole Effect, Frame Effect, Star Light Effect, Blur Effect: Top and Bottom, Shade Effect: Left and Right, Shade Effect: Top and Bottom.

## Rectangle flags

Some of these steps changed the pixels inside the stored UI 2017 and UI 2031 rectangles while the GUI name stayed the ART page. The script recorded that as `rect-2017` or `rect-2031`. It is the title and the bottom tile row crossing those rectangles: UI 2017 is x 586, y 525, w 8, h 62, which is a strip through the tile row, and UI 2031 is x 586, y 461, w 306, h 62, which covers the title band. The screenshots show the effect name and the icons, not a cursor editor. No step drew an exact T24 rectangle. The getter for 2017, 2031, and 2034 did not run. Indices 5, 12, and 13 did not change.

Tapping a tile selects that add-effect option. Left and Right move among those options. OK returns to the shooting GUI. None of these inputs entered UI 2017, 2031, or 2034.
