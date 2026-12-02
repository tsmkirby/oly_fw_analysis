# Reproduction of q06 (unlinked) and q05 (linked)

`q11` is the unlinked candidate (`node26 work/scripts/qm_v1.mjs cand q11`, `QM_LINK` unset). `q12` is the linked candidate (same command with `cap` `q12` and `QM_LINK=1`). Both exited 0. Stderr is empty.

Opus's step files are `ref/tasks/T29-quick-move-link-prototype/prototype/out/q06-cand/qm-steps.json` and `q05-cand/qm-steps.json`. This run's files are `work/out/qm/q11-cand/qm-steps.json` and `work/out/qm/q12-cand/qm-steps.json`. A field-by-field compare of the parsed rows found no differences. `q11` has 17 rows and `q12` has 13. Every compared field is `id`, `consumer`, `mirror0`, `live`, `owner`, `screen`, and, where the row has it, `cons`.

## q11 against q06

`q11` step lines do not carry the ten consumer bytes. `q06` does not either, so there is no byte field to differ. The position, mirror, live point, owner and screen match on every row.

| id | consumer | mirror0 | live | owner | screen |
| --- | --- | --- | --- | --- | --- |
| boot | 526 | 400 | 526 | 255 | shooting |
| afon-down | 400 | 400 | 526 | 2 | shooting |
| held-right | 403 | 403 | 526 | 2 | shooting |
| held-right | 406 | 406 | 526 | 2 | shooting |
| held-down | 523 | 523 | 526 | 2 | shooting |
| held-up | 406 | 406 | 526 | 2 | shooting |
| held-left | 403 | 403 | 526 | 2 | shooting |
| held-left | 400 | 400 | 526 | 2 | shooting |
| held-left | 397 | 397 | 526 | 2 | shooting |
| held-left | 394 | 394 | 526 | 2 | shooting |
| held-left | 391 | 391 | 526 | 2 | shooting |
| held-left | 391 | 391 | 526 | 2 | shooting |
| held-left | 391 | 391 | 526 | 2 | shooting |
| afon-up | 526 | 391 | 526 | 0 | shooting |
| afon-down2 | 391 | 391 | 526 | 2 | shooting |
| afon-up2 | 526 | 391 | 526 | 0 | shooting |
| free-right | 526 | 391 | 529 | 0 | direct |

The seven Lefts go 403, 400, 397, 394, 391, then stay at 391. Column of 391 is `391 % 39 = 1`. The next step of 3 would leave the 39-column row. Live stays 526 through the hold. AF-ON up restores consumer 526 and keeps mirror 391. The second AF-ON down publishes 391. The free Right moves live 526 → 529 and opens `direct`.

`work/out/qm/q11-cand/summary.json` is `ok: true`, 400 hits, 29 samples, 20824 ms. Opus's `q06-cand/summary.json` is `ok: true`, 400 hits, 29 samples, 20958 ms. The hit count and the sample count match. The elapsed time does not. That is not a step-line difference.

The session writer rows publish the ten bytes for the moving point (`work/out/qm/q11-cand/session.jsonl`). They are not in the step file. Each position above is the little-endian halfword of those bytes, and the tail is `0,0,255,0,255,0` while AF-ON is publishing: 400 `[144,1,0,0,255,0,255,0,0,0]`, 403 `[147,1,…]`, 406 `[150,1,…]`, 523 `[11,2,…]`, then back down to 391 `[135,1,…]`. The second AF-ON down writes `[135,1,…]` again.

## q12 against q05

Every field matches, including `cons`.

| id | consumer | cons | mirror0 | live | owner | screen |
| --- | --- | --- | --- | --- | --- | --- |
| boot | 526 | 14,2,2,0,27,0,39,0,0,0 | 400 | 526 | 255 | shooting |
| a1-down | 526 | 14,2,0,0,255,0,255,0,0,0 | 400 | 526 | 2 | shooting |
| a1-held-right | 529 | 17,2,0,0,255,0,255,0,0,0 | 400 | 529 | 2 | shooting |
| a1-up | 529 | 17,2,3,0,3,0,3,0,0,0 | 400 | 529 | 0 | shooting |
| free-right | 529 | 17,2,3,0,3,0,3,0,0,0 | 400 | 532 | 0 | direct |
| dial-0 | 529 | 17,2,3,0,3,0,3,0,0,0 | 400 | 532 | 0 | direct |
| dial-1 | 529 | same | 400 | 532 | 0 | direct |
| dial-2 | 529 | same | 400 | 532 | 0 | direct |
| dial-3 | 529 | same | 400 | 532 | 0 | direct |
| std-all | 529 | 17,2,3,0,3,0,3,0,0,0 | 400 | 532 | 0 | shooting |
| a2-down | 400 | 144,1,0,0,255,0,255,0,0,0 | 400 | 532 | 2 | shooting |
| a2-held-left | 397 | 141,1,0,0,255,0,255,0,0,0 | 397 | 532 | 2 | shooting |
| a2-up | 526 | 14,2,2,0,27,0,39,0,0,0 | 397 | 532 | 0 | shooting |

`dial-1` through `dial-3` use the same `cons` as `dial-0`. The four dials do not change the consumer bytes. `a1-down` publishes 526 with `14,2,0,0,255,0,255,0`, the bytes `design.md` quotes for AF-ON's zone at the standard point, against the stock Small bytes that appear at `a1-up`. The held Right moves the shared point 526 → 529 and live follows. Mirror bank 0 stays 400 until `a2-held-left`, which moves the own point 400 → 397 while live stays 532 and the screen stays shooting.

`work/out/qm/q12-cand/summary.json` is `ok: true`, 168 hits, 18 samples, 17655 ms. Opus's `q05-cand/summary.json` is `ok: true`, 168 hits, 18 samples, 17854 ms. Hits and samples match. Elapsed time does not.

## Screens against the published index

The index is the 39-column grid. Column is `index % 39`, row is `floor(index / 39)`. Centre is 526, column 19, row 13 (`ref/tasks/T25-quick-move-and-link-mechanisms/run-20261202-002024/work/out/arrow-path.md` line 5).

The published mark positions used as the anchor are in `ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/sealed-r1/display.md`:

- Position 526, stock Small, four 19×21 at (417, 265), (464, 265), (417, 314), (464, 314). Centre of that union is (449.5, 299.5). Line 77.
- Position 529, Single, four 8×9 at (376, 287), (393, 287), (376, 304), (393, 304), 168 pixels. Centre (388, 299.5). Lines 48 and 71.

Same row, three columns higher, and the centre moves left by 61.5 pixels, 20.5 pixels a column. The frame is 900×600. Marks below are connected rgb-31 pixels over the whole frame. Each of the four PNGs has the same sha256 as Opus's PNG of the same shot.

| shot | published index | column, row | measured centre | four 8×9 boxes | pixels |
| --- | --- | --- | --- | --- | --- |
| `after-moves` | 391 | 1, 10 | (818.5, 232.5) | (807, 220), (823, 220), (807, 237), (823, 237) | 168 |
| `afon-held2` | 391 | 1, 10 | (818.5, 232.5) | same boxes as `after-moves` | 168 |
| `a1-held` | 526 | 19, 13 | (449.5, 299.5) | (438, 287), (454, 287), (438, 304), (454, 304) | 168 |
| `a2-held` | 400 | 10, 10 | (634, 232.5) | (622, 220), (639, 220), (622, 237), (639, 237) | 168 |

`a1-held` is the shot taken at AF-ON down, before the held Right, so the published index is 526. Its centre is the published 526 centre. Its marks are four 8×9, 168 pixels, the published Single shape, not the published Small 19×21 marks at (417, 265).

`a2-held` is the shot at the second AF-ON down, before the held Left, so the published index is 400. Nine columns below 19 is `9 × 20.5 = 184.5` pixels to the right of 449.5, which is 634. Measured x is 634.

`after-moves` and `afon-held2` are index 391, eighteen columns below 19: `18 × 20.5 = 369`, and `449.5 + 369 = 818.5`. Measured x is 818.5. The two shots are the same boxes, so the kept point draws the same frame on the second press.

Row 10 against row 13 is 67 pixels higher on this frame (232.5 against 299.5). The published 526 and 529 anchors are the same row, so that vertical step is measured here, not taken from the published table. A higher column is further left, as `design.md` says for this emulator.
