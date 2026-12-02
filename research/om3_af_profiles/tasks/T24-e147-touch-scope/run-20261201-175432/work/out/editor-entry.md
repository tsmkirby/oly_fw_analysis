# Q4. Cursor-editor entry

UI ids 2017, 2031, and 2034 are the type-3 cursor editors for `0x5b82` indices 5, 12, and 13. T16 and T16b already established the routes and the widget class. The rectangles below are new, from the E147 image.

## Screens

Previously established, T16 decision lines 17–22, `OBSERVED-EMU` there:

- Creative dial position 3 opens the ART page on Pop Art I.
- Main-dial detent 10 opens Pin Hole III, the internal Toy Photo, UI 2017.
- Detent 24 opens Vintage III, UI 2031.
- Detent 27 opens Partial Color III, UI 2034.

Up on Pin Hole III and on Vintage III opens Add Effects, which composed. Up on Partial Color III, and the Super Control Panel's OK on that cell, opens a surface the compositor does not draw.

## The touch element

Each id is one widget of class `0x8003`. The descriptor layout is the menu spec's (`om1-menu-spec.md` lines 114–116): class, id, then a pointer to `{s16 x, y, w, h}` per layout. Layout 0 is the 800-wide rect. Layout 1 is the 900-wide rect, which is the TFT panel (`models.mjs` line 585, 900×600). On these three descriptors the second rect's x is the first rect's x plus 100, and the width and height are unchanged, which is the same 800-to-900 shift.

Runtime addresses, file offset `runtime - 0x60021020`. Kind byte at +52 is 2 on all three.

| UI | Descriptor | Layout 0 (800-wide) | Layout 1 (900×600 TFT) | A point inside the TFT rect |
|---|---|---|---|---|
| 2017 | `0x6144147c` | x 486, y 525, w 8, h 62 | x 586, y 525, w 8, h 62 | (590, 556) |
| 2031 | `0x61440780` | x 486, y 461, w 306, h 62 | x 586, y 461, w 306, h 62 | (739, 492) |
| 2034 | `0x61444104` | x 486, y 141, w 306, h 62 | x 586, y 141, w 306, h 62 | (739, 172) |

2017's TFT rect is an 8-pixel-wide strip. 2031 and 2034 are 306×62 bars on the right of the 900-wide panel. T16 saw a touch mark drawn at the right of the filter name. These rectangles are the hit boxes of the `0x8003` widgets themselves.

The descriptor does not name a gesture. T16 and T16b ran with touch off (`--touch off` still left `touch_on` false), so no gesture was delivered. A point inside the TFT rect is the coordinate a later tap test can use. Which gesture the widget acts on — tap, slide, or another — is unknown until a session with touch delivers one.

## Without touch

The three type-III screens are reached by the creative dial and the main dial, with no touch. The cursor interaction is not. Across T16 and T16b, keys, dials, and the Super Control Panel wrote nothing to the 32 bytes of `0x5b82`, and no composed cursor editor was entered. Add Effects, which Up opens on Pin Hole III and Vintage III, is a different screen.

## PLANC_UNOBSERVED

`vsccompose.mjs` lines 180–188: a plane whose PLANC is 0 is not drawn; a plane whose PLANC is anything other than `0x100` (and not the face-plane exception) is `PLANC_UNOBSERVED`, and that plane is skipped.

T16: Up, and the Super Control Panel's OK, on Partial Color III raise `PLANC_UNOBSERVED` on channel 2, offset `0x0624`, value `0x1100`. The surface is not drawn. Whether that surface is the cursor editor is unresolved in T16 and T16b.

That blocker is the Partial Color route. It does not sit on Pin Hole III or Vintage III: their Up opens Add Effects, and those pages composed. If the undrawn surface is an editor, it is UI 2034's, because that is the screen the route starts from. It is not a blocker for 2017 or 2031.
