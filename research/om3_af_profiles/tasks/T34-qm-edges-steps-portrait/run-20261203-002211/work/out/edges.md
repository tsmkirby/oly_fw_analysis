# T34 edges

Index = row × 39 + column. Columns 0..38, rows 0..26. Centre is index 526 (column 19, row 13). A stop is the first repeated index, so the last new cell is the one before the repeat.

## 1. Stock

Switches on every stock start: `still_movie` 2, `mode_dial` 2 (`work/out/cmd/01-stdout.txt`). Orientation link was already on after boot: `0x1db1[0]=1`, `0x1dc1[0]=1` (labelled boot writes). Pose word 1. `0xe1f1[0]=0`.

The direct editor does not start from a write of `0x88b2[0]` or `0x5962[0]`. Those seeds were written and labelled; the free arrow continued from the editor's own point. Walks therefore run on the direct screen until the index repeats.

### Presets, step 3,3

q02 (`work/out/qm/q02-stock/live-edges.json`). Every preset reached its zone code. Size bytes are `0x1dd1`, and the active pair is the first two. The tail stays 3.

| zone | code | kind | size | step |
| --- | --- | --- | --- | --- |
| Single | 1 | 0 | 1 × 1 | 3, 3 |
| Small | 2 | 3 | 3 × 3 | 3, 3 |
| Cross | 3 | 6 | 7 × 9 | 3, 3 |
| Mid | 5 | 3 | 7 × 9 | 3, 3 |
| Large | 10 | 3 | 11 × 15 | 3, 3 |

Confirmed stops (`stopped` true). The same four limits on every preset:

| edge | last index | column | row | example |
| --- | --- | --- | --- | --- |
| left | column 1 | 1 | the row the walk was on | Single 391 (row 10); Small and the rest 40 (row 1) |
| right | column 37 | 37 | the row the walk was on | 544 is column 37 on row 13 (q01); 1012 is column 37 on row 25 (q02) |
| up | row 1 | the column the walk was on | 1 | 52 is row 1 column 13 (q01); 76 is row 1 column 37 (q02) |
| down | row 25 | the column the walk was on | 25 | 976 is row 25 column 1; 994 is row 25 column 19 |

Large (11 × 15) stops on the same cells as Single (1 × 1). The size bytes are not the limit.

On the stopping press, both `0x603f42e5` and `0x603f4223` are entered and both return the index they were given. Selector `0x603f3fee` returns 1338 (`0x53a`). Example, Single left stop at 391 (`live-edges.json`): `boundIn` 391, `boundOut` 391, `adjustIn` 391, `adjustOut` 391, `boundN` 1, `adjustN` 1, `select` 1338. The same pattern is on the other preset stops. At step 3 the editor never generates the outer ring (the next cell would be column 40 or −2, or row −2 or 28), so the bound function is asked for a cell it already accepts.

q05, while the zone was still Small and the step cells had been written to 1,1, the editor did generate the outer ring and `0x603f42e5` rewrote it. `0x603f4223` returned that result unchanged (`work/out/qm/q05-stock/step.json`, `inset`):

| given | returned | meaning |
| --- | --- | --- |
| 507 | 508 | column 0 row 13 → column 1 row 13 |
| 545 | 544 | column 38 row 13 → column 37 row 13 |
| 19 | 58 | column 19 row 0 → column 19 row 1 |
| 1033 | 994 | column 19 row 26 → column 19 row 25 |

q02, while the zone was still Large and the step cells read 1,2, the same row rewrites occurred: 19 → 58 and 1033 → 994, and `adjustChanged` was false (`work/out/qm/q02-stock/rest.json`).

`STATIC`. `FUN_603f4223` (`ref/analysis/decompiled-main/functions/603f4223.c` line 31) continues only when the zone type is 6, 7, 8, or 9. Preset types are not those values, which matches `adjustChanged` false. `FUN_603f42e5` (`603f42e5.c` lines 262–272 and 299) rejects an index at or above `0x41d` (1053), splits the index by 39 (`0x27`), and measures column and row from 19 (`0x13`) and 13 (`0x0d`). The inset amounts above are the observed rewrites, not constants read out of that decompilation.

**Preset rule.** For Single, Small, Cross, Mid, and Large the point stops at column 1, column 37, row 1, and row 25. The function that enforces it is `0x603f42e5`. `0x603f4223` does not change the index. Zone size does not pull the stop further in.

### C1, size 3 × 3

q01 and q02 did not reach zone 6. q01 set `0x5a11[5]=1` before the direct screen opened and the dial stayed on Large. q02 set it while the direct screen was already open; the read-back was 1 and twelve dials ended on zone 10. q05 set `0x5a11[5]=1` on the shooting screen and then opened the direct screen. The dial values were 2, 3, 5, 10, 6. Zone 6, kind 7, step 1,1, size bytes all 3 (`step.json` `selected`). That size is not 1 × 1.

The editor was already on row 26 when C1 was selected (index 1033, column 19). Free arrows, no rewrite on any press:

| edge | path | last index | column | row |
| --- | --- | --- | --- | --- |
| left | 1033, 1032, … 1014, 1014 | 1014 | 0 | 26 |
| down | 1014, 1014 | 1014 | 0 | 26 |
| right | 1014 … 1052, 1052 | 1052 | 38 | 26 |
| up | 1052, 1013, … 38, 38 (minus 39 each press) | 38 | 38 | 0 |

1052 is the last index of the 39 × 27 grid (26 × 39 + 38). The stopping press enters both functions and both return that index. Selector 1338 (`0x53a`). `adjustChanged` is false even though the zone type is 6, so custom adjust did not pull this 3 × 3 point in from the grid edge.

**C1 rule.** With the stock C1 size of 3 × 3 and step 1,1, the point reaches column 0, column 38, row 0, and row 26. Neither `0x603f42e5` nor `0x603f4223` rewrites the index. The limit is the grid. Whether a larger custom size would make `0x603f4223` inset the point is open. C2, C3, and C4 were not selected.

## 2. Quick move

q03 (`work/out/qm/q03-cand/edges.json`). The standard zone was dialled to the same code, so the live step matches that zone, then the AF-ON mirror was seeded (labelled) two step-lattice cells inside the stock stop. AF-ON was held and the arrow stepped toward the edge.

Presets, live step 3,3. Same stop for Single, Small, Cross, Mid, and Large:

| edge | seed | stop | stock stop on that axis |
| --- | --- | --- | --- |
| right | 538 (column 31, row 13) | 544 (column 37, row 13) | column 37 |
| left | 514 (column 7, row 13) | 508 (column 1, row 13) | column 1 |
| up | 292 (column 19, row 7) | 58 (column 19, row 1) | row 1 |
| down | 760 (column 19, row 19) | 994 (column 19, row 25) | row 25 |

No mismatch at step 3. The step-3 lattice from column 19 / row 13 never lands on column 0, column 38, row 0, or row 26, so the stock inset and the prototype's full-grid stop are the same cells.

C1. The dial reached zone 6 in one step from Large, and the live step became 1,1 (kind 7). Quick move then stopped on the outer ring:

| edge | seed | stop |
| --- | --- | --- |
| right | 542 (column 35, row 13) | 545 (column 38, row 13) |
| left | 510 (column 3, row 13) | 507 (column 0, row 13) |
| up | 136 (column 19, row 3) | 19 (column 19, row 0) |
| down | 916 (column 19, row 23) | 1033 (column 19, row 26) |

Stock C1 also stops at column 0, column 38, row 0, and row 26. No mismatch for this C1.

The rules differ when a preset's live step can land on the outer ring. q04 set `0x5871` to 1,1 (labelled) with the standard zone left on Single, and quick move stopped at 19 (row 0), 507 (column 0), 1033 (row 26), and 545 (column 38) (`work/out/qm/q04-cand/rest.json` `inset`). Stock does not leave a preset point on those cells: `0x603f42e5` rewrites them, as in the table above. The prototype stops only when the next column would leave 0..38 or the next row would leave 0..26 (`afon_hooks_qm.mjs`, `QM_COLS` 39, `QM_ROWS` 27, the `edge` branch in `applyQuickMoves`). It does not call `0x603f42e5`.

**Mismatch.** For a preset, quick move will sit on column 0, column 38, row 0, or row 26 when the step reaches them. Stock's `0x603f42e5` pulls those cells back to column 1, column 37, row 1, or row 25. At the preset step of 3 the two stops coincide, so the q03 preset walks do not show it. C1 at 3 × 3 does not show it either: both stop on the grid edge, and `0x603f4223` did not inset that point.
