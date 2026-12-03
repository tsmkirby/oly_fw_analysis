# T34 decision (Opus)

**Verdict: CLOSED, ACCEPT-WITH-CORRECTIONS on the record; corrections recorded here. The three mismatches are fixed in
the T30 dev hook and re-checked with T34's own driver.** Date: 2026-12-03.

Run `run-20261203-002211` (seven emulator starts) was reviewed in `run-20261203-011944-review` (gpt-6.2-sol, model
verified; isolation clean).

## Established (`OBSERVED-EMU` unless marked; Sol: confirmed within the corrections)

- **Preset stops.** At step 3,3, Single, Small, Cross, Mid and Large stop at column 1, column 37, row 1 and row 25.
- **Preset bound** (`STATIC`). `0x603f42e5` rewrites outer-ring cells onto columns 1..37 and rows 1..25 for presets.
  Its index cutoff is `0x41d`. `0x603f4223` adjusts only custom zone types 6–9.
- **C1** (zone 6, step 1,1) reaches the full grid: column 0, column 38, row 0 and row 26.
- **Unequal custom step.** After a labelled write of C1's step to 1,2, stock moves C1 by its own step (q06).
- **Portrait.** Stock's free arrow writes `0x5962` index 4 under EXIF 6 and index 2 under EXIF 8, with the bypass
  cells `0x2c`/`0x3b69` at 0 (q02). `FUN_603f3fee` selects by `0x3ba0` and the link test.
- **The prototype as it was.** Quick move:
  - entered the preset outer ring when its step landed there;
  - used the live (standard-zone) step for a custom AF-ON zone;
  - stayed on bank 0 under portrait poses until `refresh()` ran.

## Sol's corrections, recorded here (the run files are not edited)

1. Scope the edge rule to the evidence:
   - Small's four rewrites and Large's two row rewrites are observed; other per-preset rewrites stay open;
   - C1's down press was already on row 26 (an outward press);
   - `0x41d` is the bound calculation's cutoff.
2. q02's `step-v`/`step-h` belong to **Large**, not C1. The unequal-step evidence is q06. The prototype's axis
   mapping is static. The first-press timing and the step policy for a shared position stay open.
3. Bypass-zero reads are cited from q02 and q04, and the refreshed bank and consumer from q07. Bypass-on and the
   change bank are unmeasured. Selector parity includes T25's landscape saved/change rule.
4. Records: add `sum-edges.mjs`, `templates/result.md` and the cited sources to the manifest; reconcile the
   `peek-zones.mjs` reference; document driver revisions; keep the preflight stderr disclosure.

## Fixes, made in the T30 dev hook (`tasks/T30-v29-harness/dev/t34fix/`, Opus, 2026-12-03)

**What changed in `applyQuickMoves`.**
1. **Bank.** It calls `refresh()` before `bank()`, and the stale claim-time bank check is removed.
2. **Step.** It uses the step of the zone being moved:
   - unlinked AF-ON on C1–C4: the profile's step pair (V `0x37+2n`, H `0x38+2n`);
   - AF-ON on a preset, or an unset byte: the live step;
   - linked: the live step.
3. **Bound.** On a preset (AF-ON's own zone, or the standard zone `0x99a1[bank]` when linked), a step that stays on
   the grid is pulled onto columns 1..37 and rows 1..25. Custom zones keep the full grid.

**Checks** (T34's `t34.mjs`, run unchanged against the fixed hook: q71 edges, q72 rest, q73 more).
- q71 and q73: quick-move events identical to T34's q03 and q07.
- q72 against q04:
  - **step:** AF-ON on C1 with step 1,2 moves +2 right (526 → 528) and −1 row up (526 → 487), where it was 3,3;
  - **ring:** stops at 508 (column 1), 994 (row 25) and 544 (column 37), with no entry to row 0, column 0, row 26 or
    column 38;
  - **portrait without a prior refresh:** bank 4 under EXIF 6 (800 → 803) and bank 2 under EXIF 8 (610 → 613),
    matching stock.
- Regressions: unlinked and linked identical to T29 r1 (q60 = q06, q61 = q05), and the edge sequence unchanged (q62).

**Still open (for acceptance).**
- Per-preset rewrite cases not observed.
- Bypass-on (`0x2c`/`0x3b69` = 1) and the change bank.
- The step policy when linked and the zones differ.
