# Question 3 — where the cursor editors are

`OBSERVED-EMU` unless a line says `STATIC`. One `q3` process on `om-emu-touch`, three sessions, `touch_on` true. The watch was armed before the taps. Profile A was already seeded; the cells are in `editor-writes.md`. No tap wrote them.

The logged `gui` on a tap row is the state after the tap. HFW gestures are `lab.gestures` sliced from just before that tap. Every tap below delivered `PRESS` and `CLICK` at the requested pixel. Eleven later drags delivered `PRESS`, `SLIDE`, `LIFTOFF`. `bad` taps: none.

`STATIC` candidate rectangles, from the brief (T24), are points inside those rectangles, not verified hit boxes:

| UI | Rectangle | Point tapped |
| --- | --- | --- |
| 2017 | x 586, y 525, w 8, h 62 | (590, 556) |
| 2031 | x 586, y 461, w 306, h 62 | (739, 492) |
| 2034 | x 586, y 141, w 306, h 62 | (739, 172) |

## The rectangles were not observed as draws

`widgetDraws` looks for a rect whose x, y, w, h equal one of those four-tuples. `exact` is false for 2017, 2031, and 2034 on every q3 row that has `draws`. The overlap count is positive because the scan includes full-frame rects `[0, 0, 1024, 768]`, and a full-frame rect intersects every candidate. That overlap is not a drawing of the widget. No screen in this run showed an exact draw of the stored rectangles, so the last candidate ("T24's rectangles on any screen where they are drawn") had no such screen. The points were tapped on the ART page, on Pin Hole III, on Vintage III, on Partial Color III, on the Partial Color Up surface, and on the surface after SCP OK.

## Taps

GUI names: ART is `SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART` (`0x0418`). CA is `SS_COMMON/ID_ST_CA_REQ_DISP` (`0x0108`). Screenshots are under `work/out/screens/`. A missing shot means `frame()` threw; the error is quoted.

| Step | Tap | HFW | GUI after | Texts after | Shot |
| --- | --- | --- | --- | --- | --- |
| art-effect-tile | (55, 185) | PRESS, CLICK | ART | `Add Effects` | `q3-0013-art-effect-tile.png` |
| art-filter-icon | (865, 478) | PRESS, CLICK | CA | empty | `q3-0014-art-filter-icon.png` |
| art-filter-name | (450, 477) | PRESS, CLICK | CA | empty | `q3-0025-art-filter-name.png` |
| art-t24-2017 | (590, 556) | PRESS, CLICK | ART | `Pale&Light Color@A02A@` | `q3-0036-art-t24-2017.png` |
| art-t24-2031 | (739, 492) | PRESS, CLICK | ART | `Pale&Light Color@A02A@` | `q3-0037-art-t24-2031.png` |
| art-t24-2034 | (739, 172) | PRESS, CLICK | CA | empty | `q3-0038-art-t24-2034.png` |
| pinhole-filter-name | (450, 477) | PRESS, CLICK | CA | empty | `q3-0051-pinhole-filter-name.png` |
| pinhole-t24-2017 | (590, 556) | PRESS, CLICK | ART | `Diorama@A029@` | `q3-0062-pinhole-t24-2017.png` |
| pinhole-t24-2031 | (739, 492) | PRESS, CLICK | ART | `Diorama@A029@` | `q3-0063-pinhole-t24-2031.png` |
| pinhole-t24-2034 | (739, 172) | PRESS, CLICK | CA | empty | `q3-0064-pinhole-t24-2034.png` |
| pinhole-up, then pinhole-row-r0 | Up, then (450, 477) | PRESS, CLICK | ART, then CA | `Add Effects`, then empty | `q3-0077-pinhole-up.png`, `q3-0078-pinhole-row-r0.png` |
| vintage-filter-name | (450, 477) | PRESS, CLICK | CA | empty | `q3-0093-vintage-filter-name.png` |
| vintage-t24-2031 | (739, 492) | PRESS, CLICK | ART | `Vintage@A02B@` | `q3-0104-vintage-t24-2031.png` |
| vintage-t24-2017 | (590, 556) | PRESS, CLICK | ART | `Partial Color@A029@` | `q3-0105-vintage-t24-2017.png` |
| vintage-t24-2034 | (739, 172) | PRESS, CLICK | CA | empty | `q3-0106-vintage-t24-2034.png` |
| vintage-up, then vintage-row-r0 | Up, then (450, 477) | PRESS, CLICK | ART, then CA | `Add Effects`, then empty | `q3-0119-vintage-up.png`, `q3-0120-vintage-row-r0.png` |
| partial-filter-name | (450, 477) | PRESS, CLICK | CA | empty | `q3-0135-partial-filter-name.png` |
| partial-t24-2034 | (739, 172) | PRESS, CLICK | CA | empty | `q3-0146-partial-t24-2034.png` |
| partial-t24-2017 | (590, 556) | PRESS, CLICK | ART | `Bleach Bypass@A029@` | `q3-0157-partial-t24-2017.png` |
| partial-t24-2031 | (739, 492) | PRESS, CLICK | ART | `Bleach Bypass@A029@` | `q3-0158-partial-t24-2031.png` |
| partial-up-t24-2017 | (590, 556) | PRESS, CLICK | ART | empty | no shot; PLANC below |
| partial-up-t24-2031 | (739, 492) | PRESS, CLICK | ART | empty | no shot; PLANC below |
| partial-up-t24-2034 | (739, 172) | PRESS, CLICK | ART | empty | no shot; PLANC below |
| scp-ok-t24-2017 | (590, 556) | PRESS, CLICK | ART | empty | no shot; PLANC below |
| scp-ok-t24-2031 | (739, 492) | PRESS, CLICK | ART | empty | no shot; PLANC below |
| scp-ok-t24-2034 | (739, 172) | PRESS, CLICK | ART | empty | no shot; PLANC below |

Before the first tap the ART screen was GUI ART, text `Pop Art@A029@` (`art-screen`). (55, 185) left the GUI on ART and changed the text to `Add Effects`. The same Up key on Pin Hole III and on Vintage III does that with no tap.

(590, 556) stays on the ART GUI and changes the selected filter: Pop Art to Pale & Light Color, Pin Hole to Diorama, Vintage to Partial Color, Partial Color to Bleach Bypass. (739, 492) on the filter that tap had just selected did not change the text again. These are tile selections. They are not an entered editor: the GUI name stays ART, and the 32 bytes do not change.

(865, 478), the filter-name point (450, 477), and (739, 172) leave the ART GUI for CA with empty texts. The script treated that GUI-name change as editor entry and then ran arrows, main dial +1, sub dial +1, a drag, OK, and Menu. The drag rows show the GUI already at `SS_MENU_LV/ID_ST_MENU_DIRECT` with empty texts. OK returns toward shooting. Menu opens the settings menu. The log has 11 `editor-entered` rows for those coordinates. That path is recorded in `editor-writes.md`. It is not UI 2017, 2031, or 2034: nothing was drawn at the stored rectangles, and the key was not written.

Add Effects on Pin Hole III and Vintage III composed with the single text `Add Effects`. `textBoxes` were computed and not written to the jsonl, so the row geometry is the tap that was issued, (450, 477), on that text. The tap left the screen. Distinct rows inside Add Effects were not identified.

## Partial Color and PLANC_UNOBSERVED

Up on Partial Color III keeps GUI ART and does not compose. `frame()` throws:

`composite NONE: ["PLANC_UNOBSERVED pc 0xa2100400 ch 2 off 0x0624 value 0x00001100 args [\"0x1\", \"0x0\", \"0x0\"]"]`

The same error is on `partial-up-left`, `partial-up-right`, the three T24 taps on that surface, and on SCP OK. HFW still recorded `PRESS` and `CLICK` at the tapped pixel. The 32 bytes did not change.

OK from the Partial Color ART surface returns to CA (`partial-ok`, shot `q3-0161-partial-ok.png`, empty texts). OK again opens SCP: GUI `SS_MENU_LV/ID_ST_MENU_DTL_SCP` (`0x0403`), text `Partial Color@A02B@`, shot `q3-0162-scp-open.png`. SCP OK returns to the ART id and raises the same PLANC error, so that surface still does not compose. Up from the SCP-OK surface does compose: text `Add Effects`, shot `q3-0163-scp-up.png`.

## What was entered

UI 2017, 2031, and 2034 were not entered. No screen in this run both drew one of those rectangles exactly and accepted an entry into its editor.
