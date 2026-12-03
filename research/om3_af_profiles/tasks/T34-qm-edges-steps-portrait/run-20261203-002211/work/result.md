# T34 result

1. **Task identifier and brief version used:** T34, brief version 2026-12-03. Section 0 of the brief is the authority for the start cap, the labels, and the unchanged prototype.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`. Prototype `ref/tasks/T30-v29-harness/dev/edge/fix/afon_hooks_qm.mjs` and `qm_v1.mjs` (copied unchanged into `work/scripts/`). Decompilation `ref/analysis/decompiled-main/functions/603f42e5.c`, `603f4223.c`, `603f3fee.c`. Run-11 harness `plan_v15.mjs`, `session_v5.mjs`, `real_v24.mjs` (not modified). T25 stock map for banks and the C1 dial, used as the comparison, not as a new measurement. Input hashes are in `work/evidence-manifest.json`. Ghidra was not launched. `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`.

3. **Work performed:** Copied the prototype hook, its `codec_v4.mjs`, and `qm_v1.mjs` into `work/scripts/` unchanged. Added `work/scripts/t34.mjs` (new driver: passthrough probes and new bodies). Seven emulator starts, each `node26 work\scripts\t34.mjs <stock|cand> qNN <body>` via `work\out\cmd\run-NN.cmd`, with stdout, stderr, and exit redirected. Ledger: `work/out/cmd/ledger.md`. One earlier `node26` of q01 failed at import, before `runZone`, and is not a start.

4. **Files examined:** The prototype hook (`bank()` and `applyQuickMoves`, including the `0x5871` reads and the 39 × 27 stop). `FUN_603f42e5` at `0x603f42e5` (grid split by 39, centres 19 and 13, reject at `0x41d`). `FUN_603f4223` at `0x603f4223` (zone types 6, 7, 8, 9 only). `FUN_603f3fee` at `0x603f3fee` (UI `0x3ba0`, `0x2c`, `0x3b69`; returns `0x53a`, `0x66e`, `0x66f`, `0x670`, `0x671`, `0x53b`). Probe returns of those three, and of UI getter `0x603f15b6` during the stock portrait press. Live cells `0x99a1`, `0x84d1`, `0x5871`, `0x1dd1`, `0x88b2`, `0x5962`, `0x1db1`, `0x1dc1`, `0xe1f1`, `0x5a11`. Mirror `0xa031eeb0` (alias `0x6031eeb0`). Consumer `0xa33ca384`. Pose word `0xa32c568c`.

5. **Files created:** Everything under `work/` listed in `work/evidence-manifest.json`. Records: `work/result.md`, `work/out/edges.md`, `work/out/steps.md`, `work/out/portrait.md`, `work/out/cmd/`, `work/out/screens/`, `work/evidence-manifest.json`. Session dumps under `work/out/qm/q01-stock` through `q07-cand`.

6. **Findings:**

   1. `OBSERVED-EMU` — After boot, `still_movie` is 2, `mode_dial` is 2, link cells are 1,1, pose word is 1, live zone is 2 (Small), step is 3,3, and the live point is 526.
   2. `OBSERVED-EMU` — Single, Small, Cross, Mid, and Large, all at step 3,3, stop at column 1, column 37, row 1, and row 25. Large (11 × 15) stops on the same cells as Single (1 × 1).
   3. `OBSERVED-EMU` — On a preset, `0x603f42e5` rewrites column 0 to column 1 (507 → 508), column 38 to column 37 (545 → 544), row 0 to row 1 (19 → 58), and row 26 to row 25 (1033 → 994). `0x603f4223` returns those results unchanged.
   4. `STATIC` — `FUN_603f4223` adjusts only zone types 6, 7, 8, and 9. `FUN_603f42e5` splits the index by 39, measures it from column 19 and row 13, and rejects an index at or above `0x41d`.
   5. `OBSERVED-EMU` — C1 (zone 6, kind 7, size bytes all 3, step 1,1) reaches column 0, column 38, row 0, and row 26, including index 1052. Neither function rewrites the index. The selector returns `0x53a`.
   6. `OBSERVED-EMU` — Quick move at step 3,3 stops on the same preset cells as stock (column 37, column 1, row 1, row 25). Quick move on C1 at step 1,1 stops on column 0, column 38, row 0, and row 26, as stock C1 does.
   7. `OBSERVED-EMU` — With the standard zone Single and the live step set to 1,1, quick move stops at row 0, column 0, row 26, and column 38. Stock does not leave a preset point on those cells.
   8. `OBSERVED-EMU` — On C1, stock's native step 1,1 moves right by +1 column and up by −1 row. After a labelled write of `0x5871` to 1,2, the next horizontal press is still +1, and the press after that is −2 columns. Up is −39 and down is +39.
   9. `OBSERVED-EMU` — With the standard zone Single (live step 3,3) and the AF-ON mirror seeded as C1 with profile step bytes 1,2 at offset `0x37`, quick move goes 526 → 529 and 526 → 409. The `qm-move` event records `stepXY` [3, 3].
   10. `STATIC` — `applyQuickMoves` reads live `0x5871[0]` as the vertical step and `0x5871[1]` as the horizontal step, and stops when the next cell would leave the 39 × 27 grid. It does not read the profile at `0x37` and it does not call `0x603f42e5`.
   11. `OBSERVED-EMU` — Stock's free arrow under EXIF 6 writes `0x5962` index 4. The selector returns `0x670`. Under EXIF 8 it writes index 2 and the selector returns `0x66e`. During those presses `0x2c` is 0, `0x3b69` is 0, `0x3ba0` is 2 then 1, and `0x217` is 0.
   12. `STATIC` — `FUN_603f3fee` returns `0x670` or `0x671` when `0x3ba0` is 2 and the link test passes, and `0x66e` or `0x66f` when `0x3ba0` is 1. If `0x2c` or `0x3b69` is 1 it can return `0x53a` instead.
   13. `OBSERVED-EMU` — Without `refresh()`, quick move under both poses moves bank 0 and, while AF-ON is held, publishes that bank. The link cells were already 1,1.
   14. `OBSERVED-EMU` — After `hooks.refresh()`, quick move under EXIF 6 moves bank 4 (800 → 803) and publishes 803 while held. Under EXIF 8 it moves bank 2 (610 → 613) and publishes 613 while held. The pose word during the hold is 2 and 4. After release the consumer is 526.
   15. `STATIC` — `bank()` returns 0 unless its cached link is 1,1. Only `refresh()` updates that cache. The move path does not call `refresh()`, and it does not read `0x2c`, `0x3b69`, or `0xe1f1`.
   16. `INFERRED` — Three mismatches, and what would remove each. No design is chosen.
      - Preset outer ring. Quick move will occupy column 0, column 38, row 0, or row 26 whenever the step lands there. Stock's `0x603f42e5` pulls a preset point back to column 1..37 and row 1..25. Applying that same bound to the AF-ON point when the zone is a preset would remove the mismatch. At step 3 the stops already coincide, and C1 at 3 × 3 already matches because both use the grid edge.
      - Step source. Quick move uses the live `0x5871`, which is the standard zone's step. Stock on C1 uses C1's own `0x5871` (1,1 from the selection; horizontal 2 after the labelled write, on the following horizontal press). Reading the step that belongs to the zone being moved, when that zone is not the standard zone, would remove the mismatch.
      - Portrait bank. Until `refresh()` runs, `bank()` selects bank 0 while stock writes bank 4 and bank 2. Reading the link cells at selection time would remove that mismatch. Using the same decision as `FUN_603f3fee` for the `0x2c` / `0x3b69` bypass and for saved versus change would cover the cases this session left at 0.

7. **Evidence for each claim:**

   1. `work/out/cmd/01-stdout.txt` line 9 (`T34 switches`) and line 13 (`T34 boot`).
   2. `work/out/qm/q02-stock/live-edges.json` stops: Single left 391, down 976, right 1012, up 76; Small, Cross, Mid, and Large left 40, down 976, right 1012, up 76. Sizes in each `selected.size`. q01 right stop 544 and up stop 52 are the same columns and rows (`work/out/qm/q01-stock/edges.json`).
   3. `work/out/qm/q05-stock/step.json` `inset.rewrites`. q02 row rewrites in `work/out/qm/q02-stock/rest.json` (`boundIn` 19 `boundOut` 58, and `boundIn` 1033 `boundOut` 994).
   4. `603f4223.c` line 31. `603f42e5.c` lines 262–272 and 299.
   5. `work/out/qm/q05-stock/step.json` `walks` and `selected` (dials 2, 3, 5, 10, 6; step 1,1; kind 7; size all 3). Stopping probes `boundChanged` false, `adjustChanged` false, `select` 1338.
   6. `work/out/cmd/03-stdout.txt` `T34 cand` lines. Stops 544, 508, 58, 994 for every preset, and 545, 507, 19, 1033 for C1.
   7. `work/out/qm/q04-cand/rest.json` `inset` stops 19, 507, 1033, 545. `session.jsonl` `qm-move` `stepXY` [1, 1] on those walks.
   8. `work/out/qm/q06-stock/unequal.json`. Native deltas +1 and −39. Unequal deltas +1, −2, −39, +39, with `step` [1, 2] and both probes unchanged.
   9. `work/out/qm/q04-cand/rest.json` `stepMoves`. `work/out/qm/q04-cand/session.jsonl` `qm-move` from 526 to 529 and from 526 to 409, `stepXY` [3, 3].
   10. `work/scripts/afon_hooks_qm.mjs`, `applyQuickMoves` (the `0x5871` reads and the `nc < 0 || nc >= QM_COLS || nr < 0 || nr >= QM_ROWS` edge).
   11. `work/out/qm/q02-stock/rest.json` `poses`. `work/out/cmd/02-stdout.txt` portrait lines.
   12. `603f3fee.c` lines 15–22 and 35–52.
   13. `work/out/qm/q04-cand/rest.json` `poses.changed` index 0. Consumer 403 and 413 on the held row, 526 on the release row.
   14. `work/out/qm/q07-cand/bank.json`. `work/out/cmd/07-stdout.txt` `T34 bank` lines. Release consumer 526.
   15. `work/scripts/afon_hooks_qm.mjs`, `link` initialiser `{ area: 0, pos: 0 }`, `refresh`, and `bank`.
   16. Drawn from claims 3, 6, 7, 8, 9, 10, 11, 13, 14, and 15. Detail in `work/out/edges.md`, `steps.md`, and `portrait.md`.

8. **Tests and outcomes:** No acceptance suite was run. This task is a measurement. Each start's `summary.json` has `ok` true. Outcomes against the questions:

   | question | outcome | note |
   | --- | --- | --- |
   | Q1 presets | PASS | Four edges, five zones, bound function identified by a rewrite. |
   | Q1 C1 | PASS | Zone 6, size 3 × 3, four edges. Custom adjust returned the index unchanged. Larger custom sizes and C2–C4 are BOUNDARY, not measured. |
   | Q2 presets at step 3 | PASS | Stops match. The outer-ring mismatch is not visible at step 3. |
   | Q2 C1 | PASS | Stops match the grid edge. |
   | Q2 preset at step 1 | FAIL | Quick move reaches the outer ring. Stock's bound pulls it back. This is the mismatch, not a broken run. |
   | Q3 axes | PASS | Index 0 vertical, index 1 horizontal, on stock C1 and in the prototype. |
   | Q3 which step | FAIL | Quick move used live 3,3 while the seeded C1 profile was 1,2. Stock on C1 used `0x5871`. |
   | Q4 stock banks | PASS | Index 4 and index 2, bypass 0. |
   | Q4 `bank()` without refresh | FAIL | Bank 0, against stock's 4 and 2. |
   | Q4 `bank()` after refresh | PASS | Banks 4 and 2, and the held consumer is that bank. Bypass and change-bank remain BOUNDARY. |

9. **New versus previously established:**

   1. Confirms the zone-K1e boot (link on, Small, step 3,3, centre 526).
   2. Confirms T25's preset edge (column 37 at step 3) and extends it to all four edges and all five presets, including Large.
   3. New. The preset inset is a rewrite inside `0x603f42e5`, observed on all four outer cells.
   4. Confirms the existing decompilation.
   5. New for this task. C1 at 3 × 3 uses the whole grid. T25 had reached zone 6; the four edges and the unchanged probes are new.
   6. New. Quick-move stops at step 3 match stock. C1 stops match stock.
   7. New. The preset mismatch appears when the step can land on the outer ring.
   8. Confirms T15n / T25 that C1's selection writes step 1,1 and that index 0 is vertical. New: a labelled 1 × 2 is used on the horizontal press after the one that follows the write.
   9. New. Quick move ignores the profile bytes at `0x37` and uses the live step.
   10. Confirms the prototype source.
   11. Confirms T25's saved portrait banks, now with the bypass bytes read as 0 on the same press.
   12. Confirms the existing decompilation.
   13. New. Without `refresh()`, `bank()` stays on bank 0 even though the link cells are 1.
   14. New. A refresh makes the published held point the portrait bank stock writes.
   15. Confirms the prototype source.
   16. New, as the conclusion of this measurement.

10. **Remaining uncertainties.** C2, C3, and C4 were not selected. C1's stock size is 3 × 3; a larger custom size might make `0x603f4223` change the index, and that was not tried. The first horizontal press after a step write on an open C1 editor still used the old step; why the editor lags one press is open. `0x2c`, `0x3b69`, and `0xe1f1` were 0, so the bypass and the change banks (`0x671`, `0x66f`) were not observed. The direct editor ignores a seed of `0x88b2`, so stock walks start from the editor's own point rather than from a placed seed. Ghidra was not used; the static claims cite the existing decompilation plus the probe returns.

11. **Recommended next actions.** Leave the prototype unchanged until a design is chosen. The three fixes in claim 16 are what would remove the measured mismatches. A later measurement can set a custom size above 3 × 3, and can set the bypass or `0xe1f1` to 1, if those open cases are needed. This task does not choose either.

12. **Deviations from the brief.**

   - q01 and q02 did not reach C1. q01 set `0x5a11[5]` before the direct screen opened. q02 set it while that screen was already open and twelve dials stayed on zone 10. q05 set the same byte on the shooting screen and then opened; the dial was 2, 3, 5, 10, 6. C1 is taken from q05 and q06.
   - q01's left and down walks hit the eight-step cap. q02 walked until the index repeated. The q01 left stop (520) and down stop (988) are not edges.
   - Seeds of `0x88b2` were labelled and ignored by the direct editor. Stock edges are the editor's own walks.
   - The unequal 1 × 2 written while a preset was selected did not step by 1 and 2. The step result is the C1 write in q06.
   - Ghidra was not launched. Static claims use the decompilation already under `ref/analysis/decompiled-main` and the probe returns.
   - One `node26` process failed at import before `runZone` (missing `codec_v4.mjs` beside the copied hook). It is not a start. The codec was copied unchanged and the hook text was not edited. Seven starts were used.
   - `hooks.refresh()` is not part of the prototype's move. q07 calls it through the harness so the cached-link behaviour can be separated from the selector. The call is labelled and writes no image bytes.
