# T34 steps

`0x5871[0]` is the vertical step and `0x5871[1]` is the horizontal step. Up decreases the row (index minus 39 times the vertical step). Right increases the column.

## Stock on C1

q06 (`work/out/qm/q06-stock/unequal.json`). `0x5a11[5]=1` was set on the shooting screen (labelled), the direct screen was opened, and the dial reached zone 6. The stock selection wrote step 1,1. Kind 7.

Native step, before any further step write. `0x603f42e5` returned the index unchanged:

| key | from | to | delta |
| --- | --- | --- | --- |
| right | 409 (column 19, row 10) | 410 (column 20, row 10) | +1 column |
| up | 410 | 371 (column 20, row 9) | −1 row (−39) |

Labelled trial write while C1 stayed selected: `0x5871[0]=1`, `0x5871[1]=2`. The cells read back 1,2 on every following press. `0x603f42e5` and `0x603f4223` returned the index unchanged (`boundChanged` false, `adjustChanged` false):

| key | from | to | delta |
| --- | --- | --- | --- |
| right | 371 (column 20, row 9) | 372 (column 21, row 9) | +1 column |
| left | 372 | 370 (column 19, row 9) | −2 columns |
| up | 370 | 331 (column 19, row 8) | −1 row (−39) |
| down | 331 | 370 (column 19, row 9) | +1 row (+39) |

The first right after the write still moved one column, which is the step C1 had just been using. The next horizontal press moved two columns, and both vertical presses moved one row. Stock uses `0x5871`: index 0 vertical, index 1 horizontal. The editor did not use the new horizontal step on the press that immediately followed the write.

Earlier labelled writes of 1,2 and 1,1 while a preset was still selected (q02 `rest.json`, q05 `axes` and `inset`) did not produce a clean ±1 / ±2 walk. Those presses jumped, and `0x603f42e5` then rewrote an outer-ring candidate back to the preset inset. They are not the step measurement. The measurement is the C1 table above.

## Quick move while the standard zone differs

q04 (`work/out/qm/q04-cand/rest.json`, and `session.jsonl` `qm-move`). The standard zone was Single, live step 3,3. The AF-ON mirror was seeded as C1 (zone 6, kind 7) with profile step bytes 1,2 repeated at mirror offset `0x37` (labelled). That offset is key `0x1de1`, which `applyQuickMoves` does not read.

| key | mirror bank 0 | delta | `stepXY` on the `qm-move` event |
| --- | --- | --- | --- |
| right | 526 → 529 | +3 columns | [3, 3] |
| up | 526 → 409 | −3 rows (−117) | [3, 3] |

Quick move used the live step 3,3. It did not use the profile 1,2.

When the standard zone itself was dialled to C1 (q03), the live step became 1,1 and quick move stepped by one cell, which is that live step. The prototype reads `readGetter(ctx, 0x5871, 0)` and `readGetter(ctx, 0x5871, 1)` (`afon_hooks_qm.mjs` in `applyQuickMoves`). `0x5871` is not a mirror slot, so the getter passes through to the live cells.

## Axes

The prototype's axes match the stock C1 moves. Index 0 is vertical, index 1 is horizontal. Right increases the column, up decreases the row.

**Mismatch.** Quick move uses the live `0x5871` of whatever zone is current. With the standard zone on Single (3,3) and the AF-ON zone seeded as C1 with profile step 1,2, the move was 3 by 3. Stock on C1 uses C1's own `0x5871`, which the custom selection sets to 1,1 and which the labelled write changed to a horizontal step of 2 on the following horizontal press.
