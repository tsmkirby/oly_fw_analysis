# Question 2 — key and dial input on both trees

`OBSERVED-EMU`. `q2-stock` is `om-emu` (`touch_on` false). `q2-touch` is `om-emu-touch` (`touch_on` true). Both logs have 110 rows. Neither session wrote `0x5b82`. The 32 bytes stay the fresh pattern `[0, 0, 0, 0, 0, 3200, 0, 0, 0, 0, 0, 0, 3200, 3200, 0, 0]` on every row that has cells (61 rows). Named indices 5, 12, and 13 stay 3200.

## What matched

Paired by row index, these fields are equal on all 110 rows: `step`, `texts`, `cells`, `screen`, `gui`, `menu`, `digest`, `shotError`, `named`, `unnamed`, `crc`, `writes`, `commit`, `setters`. The masked frame digest (ISO Auto rectangle zeroed, the same mask as `FRAME_MASK.E147`) matches on all 61 rows that have one.

The route that both trees ran:

| Step | GUI | Screen | Texts |
| --- | --- | --- | --- |
| still, mode dial P, creative dial 3 | `SS_MENU_LV/ID_ST_DIRECT_PICTUREMODE_ART` (`0x0418`) | direct | `Pop Art@A029@` |
| main dial, detent 10 | same | direct | `Pin Hole@A02B@` |
| Up | same | direct | `Add Effects` |
| Menu | `SS_MENU/ID_ST_MENU` (`0x0b02`) | menu | `1.` `Card Formatting` … `Card/Folder/File` |
| Left × 20 | same | menu | `2.` `AF` `Subject Detection` `@A065@C-AF Setting` `@A02C@@A065@AF Button` `Eye Detection Frame` `Off` `On` |

Pin Hole III is main-dial detent 10. Up on that filter draws `Add Effects` and stays on the ART GUI. One Menu press from Add Effects opens the settings menu at `1.` `Card Formatting`. It does not return to the filter. Screenshots: `work/out/screens/q2-stock-0007-add-effects.png` and `work/out/screens/q2-touch-0007-add-effects.png`. The q2 walk did not save a PNG for `af-left-20` (`shot` is absent on that row). The AF follow-ups did.

The q2 walker looked for the contiguous string `2.AF`. The firmware draws `2.` and `AF` as two strings, so `found` stayed false and the walk continued through 40 Left presses. Both trees ended on `4.` `Information` (`af-result`). The `2.` `AF` page was on screen at `af-left-20` on both trees, with the texts and cells above.

## Every difference on the q2 pair

1. `touch_on` is false on stock and true on touch, on every row that records it (63 rows).
2. The `open-session` row names the checkout (`om-emu` versus `om-emu-touch`) and the nvram file (`work/out/nvram/q2-stock.json` versus `q2-touch.json`).
3. `draws.from` is lower on the touch tree on all 61 draw records, by 3 on most steps and by 2 on `pinhole-landed` (stock 647, touch 645). `from` is the index of the latest full-frame layer-1 colour-255 clear in `draw_log` (`gate_v1.mjs` `widgetDraws`). `draws.hit` and `draws.right` are identical. `exact` is false for 2017, 2031, and 2034 on every row. The samples are full-frame rects `[0, 0, 1024, 768]`, which intersect every candidate rectangle. That count is not evidence the widgets were drawn.

GUI id and name, screen, texts, the masked digest, and the 32 bytes do not differ at any step.

## Menu › AF page reached by keys

`af_v1` stops when `texts[0]` is `2.` and `texts[1]` is `AF`, then presses Down and OK. Both trees: 27 rows, and `step`, `texts`, `cells`, `screen`, and `gui` match on all 27. `touch_on` is false versus true. At `left-20` the page is `SS_MENU/ID_ST_MENU`, cells the fresh pattern, texts as in the table above. Screenshot `work/out/screens/af-stock-0022-left-20.png` and the touch twin.

One Down keeps the GUI and reorders the strings so `AF` is last: `['2.', 'Subject Detection', '@A065@C-AF Setting', '@A02C@@A065@AF Button', 'Eye Detection Frame', 'Off', 'On', 'AF']`. The script then stops the Down loop, because `texts[1]` is no longer `AF`, and presses OK. OK opens a different page: `['@A02C@@A065@C-AF Area', '@A027@@A065@C-AF Area', '@A027@C-AF when @A06B@', 'All', 'All', 'Yes', '@A065@C-AF Setting']`. Cells stay the fresh pattern. Shots `af-stock-0023-down-1.png`, `af-stock-0024-ok.png`, and the touch twins. That OK landed on the C-AF Setting row.

`af_v2` uses the same landing and presses Down twice, then OK. Both trees: 28 rows, the same fields match, `touch_on` differs. Down 1 and Down 2 draw the same text list (the list after one Down). OK then draws `['@A066@ Priority', '@A066@ Priority', '@A02C@@A065@AF Button']`, GUI still `SS_MENU/ID_ST_MENU`, cells still the fresh pattern. Shots `work/out/screens/af2-stock-0025-ok.png` and `work/out/screens/af2-touch-0025-ok.png`.

`INFERRED`: those three strings are the AF Button page that the T15 run 11 route calls page 27. The firmware page index was not read. The drawn page is the same on both trees. A further OK, into the Priority chooser, was not pressed.
