# T15 result (Opus): v21, the owner's factory-reset decision

v21 is v20 with the reset relations changed by the owner's decision,
`ref/tasks/T15f-reset-effect-control/decision-owner.md`: `Initialize All Settings` keeps the AF-ON profile, as the stock
reset keeps `0x5b82` (T15e, T15f). The hook (`afon_hooks_v13`) and the reproduction (`expect_v3`) are unchanged. v20's
validation records, the t15r5 run outputs and Grok's run-5 report are in `work/superseded-9/`. EMULATOR-ONLY. No
emulator run in this stage.

## Changes

1. **`plan_v10`: the reset checks.**
   - **`pao-rs-yes`.** It now waits 1,500 ms, as T8c did, and checks `resetKept`:
     - against `pao-rs-home`, the state just before the reset;
     - the C1 witness `0x8b54[163]` against `p-fresh`'s `pfr-load`.
     It replaces `resetCells` (all 16 cells zero, T10's static reading).
   - **`pao-rs-back`.** It checks `unchangedSince` `pao-rs-home`, replacing `unset`.
   - **The AF-ON press after the reset** (`pao-rs-af-down`). It expects profile A's landscape target (`p-a-save`
     `pas-l-af-down`), replacing the literal `ALL`.
   - **`p-a-reopen`.** This is the reboot from `p-a-open`'s NVRAM. `par-load` checks `reload` against `p-a-save`
     `pas-presave`, replacing "no profile". Its press expects profile A's target, replacing the fresh press.
   - **The schema.** A new string key, `freshOp`.
2. **`relations_t15_v7`: `resetKept`.** It passes only when all four of these hold:
   1. **Cells.** The cells equal the reference op's cells.
   2. **Mirror.** The mirror equals the reference op's mirror.
   3. **The reset ran.** The witness equals its value in the fresh session (T15f: the stock reset restores it).
   4. **Not vacuous.** The witness before the reset differs from that fresh value. C1 Recall leaves it at 5, and the
      fresh value is 2.
3. **`fake_v13`: the toy reset now models T15e and T15f.**
   - **What it keeps and restores.** It keeps the cells and the half-press slots, and sets the working-copy witness to
     2. Before, it zeroed the cells and restored the factory half-press image.
   - **Two new faults.** `resetZero` zeroes the cells, which was the old expectation. `resetNoop` is a reset that does
     nothing.
4. **Cascade:** `gate_v11`, `real_v18` (gate_v11 only), `exec_v15` (plan_v10 and relations_t15_v7), `run_v21`,
   `exitcheck_v21` (real mode forbids the v20-only modules), `launch_v21`, `make_freeze_v21`, `test_v22`. Generated
   from v20 by `make_v21.cjs` and `make_test_v22.cjs`.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v22.mjs u-final`: 105/105 PASS, the 101 `test_v21` tests plus 4 new ones:
  1. **The plan.** The `pao-rs-yes` and `pao-rs-back` checks, the single reset press expecting profile A, no `ALL`
     literal left in the reset ops, `p-a-reopen`'s reload, and the plan validation.
  2. **`resetKept` on synthetic states.** It passes on a kept state. It fails on six cases:
     - zeroed cells;
     - an unset mirror;
     - a reset that did not run;
     - a witness already at its fresh value (vacuous);
     - an absent fresh reference;
     - absent `work`.
  3. **The real `fake_v13` on the whole identity plan.**
     - `resetZero` fails at `pao-rs-yes` on `cells`.
     - `resetNoop` fails at `pao-rs-yes` on `reset` (got 5, want 2).
  4. **The v21 parent checks.**
- **Development runs.**
  - `n-dev2` (105/105) and `n-dev3` (105/105) are kept.
  - An earlier development run, `n-dev1`, failed. The plan validator refused the nested `fresh` key, which v21 now
    flattens into `session` and `freshOp`. I deleted it before regenerating, so it is not kept.
- **Freeze.** `8703dc1351ca7024ae46ef2d26fa350b62cff15746eead79d1ddc8207f66bafd` (646 files).
- **Fake launches** (`launch_v21`). All seven plans give `ok:true`, `valid:false` with 0 failed relations.
  - **Identity:** 1,311 operations and 3,377 relations, +4 relations against v20.
  - **Persist:** 1,022 operations and 2,043 relations.
  - **Proof:** 324 operations.
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## What the emulator run will test that the fake cannot (`INFERRED`)

- **The witness's fresh value.** That the candidate's fresh-boot value of `0x8b54[163]` (`pfr-load`) equals the value
  the candidate's reset restores. T15f showed 2 for both, on stock.
- **The AF-ON press after the reset.** That it still gives profile A's target once the reset has restored AF Mode and
  the working copy.

## Next

Sol's code review (gpt-6.2-sol). If accepted, run 6 of seven processes on `launch_v21`.

# T15 result (Opus): v20, the reset entry after run 4

v20 is v19 plus the reset-entry fix of `ref/tasks/T15-afon-persistence-stage/decision-run4.md`. The hook
(`afon_hooks_v13`), the relations and the reproduction (`expect_v3`) are unchanged. v19's validation records, the
t15r4 run outputs and Grok's run-4 report are in `work/superseded-8/`. EMULATOR-ONLY. No emulator run in this stage.

## Changes

1. **`plan_v9`: the reset entry.**
   - **The new step.** `resetOps` gains `<p>-rs-enter` (`walk` `^Reset/Initialize Settings`, idle 500 ms) between
     `<p>-rs-seek` and `<p>-rs-row`. This is T8c's accepted reset path: commit the `Reset/Initialize Settings` row,
     then `Initialize All Settings`, then `Yes`.
   - **What does not change.** The reset relations (`resetCells` and `unset`). Only `p-a-open` uses `resetOps`.
2. **`fake_v12`: a nested toy menu.**
   - **The page.** The toy menu lists `Initialize All Settings` only after `Reset/Initialize Settings` has been
     walked. The toy text was `Reset/Initialize` before.
   - **Closing it.** `home` closes the page.
   - **Why.** With this, a plan without the entry fails on the fake with the emulator's error.
3. **Cascade:** `gate_v10`, `real_v17` (gate_v10 only), `exec_v14`, `run_v20`, `exitcheck_v20` (real mode forbids the
   v19-only modules), `launch_v20`, `make_freeze_v20`, `test_v21`.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v21.mjs u-final`: 101/101 PASS, the 98 `test_v20` tests plus 3 new ones:
  1. The order and pattern of the new step.
  2. The real `fake_v12` adapter driving `p-a-open` through `pao-rs-yes`:
     - with the entry, every operation through `pao-rs-yes` runs;
     - without it, the run fails with `walk: no row matches ^Initialize All Settings$`, the run-4 error.
  3. The v20 parent checks.
- **Development run.** `u-dev1`: 101/101 (kept).
- **Freeze.** `e969f4f190293c1555efc3ba263ba1621f1bbf66e4e88b099e2bbd6b5c1e226a` (635 files).
- **Fake launches** (`launch_v20`): all seven plans give `ok:true`, `valid:false` with 0 failed relations. The new
  step adds one operation and one relation to identity (1,311 operations, 3,373 relations) and to persist (1,022 and
  2,039). The other plans are unchanged.
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's code review (gpt-6.2-sol). If accepted, run 5 of seven processes on `launch_v20`.

**History.** The section below is v19 as reviewed.

# T15 result (Opus): v19, the correction round for code review run-20261128-091539-review

v19 is v18 with Sol's two required corrections. The hook (`afon_hooks_v13`) and the plan (`plan_v8`) are unchanged.
Each changed file is a new version. v18's validation records are in `work/superseded-7/`. EMULATOR-ONLY. No emulator
run in this stage.

## Corrections

1. **The 32-bit witness (`real_v16`).**
   - **The defect.** The firmware getter returns the 32-bit working-copy cell in `D0`. The hook's `readGetter` masks
     the result with `0xffff`, so v18 dropped the high half.
   - **The fix.** `real_v16` captures the witness with `captureWork` → `readGetterWord`. It is the same call as
     `readGetter` (same entry `GETTER`, registers, budget 200000 and register restore) without the mask: `d0 >>> 0`.
     The 16 `0x5b82` cells and every other read keep the 16-bit `readGetter`.
   - **Test.** `captureWork` on a stubbed call that returns `0x00010005` gives `{163: 65541}`, and the slot relation
     expecting 5 fails on it. The exact 5 passes. The call arguments and the register restore are checked, the hook's
     `readGetter` still gives 5 for the same word, and a source check confirms the capture site.
2. **Sealed reproduction (`expect_v3`).**
   - **The fix.** `work` joins `PERSIST_FIELDS`, so the proof and persist reproductions compare it with the sealed
     identity row at every endpoint that carries it, not only at the three literal checks.
   - **Test.** Equal passes. A changed `work` (2→7) at an operation without a literal check fails, and a missing
     `work` fails.

**Cascade:** `exec_v13` (expect_v3), `run_v19` (exec_v13, real_v16), `exitcheck_v19` (requires exec_v13, expect_v3
and real_v16; real mode forbids real_v15, exec_v12 and expect_v2), `launch_v19`, `make_freeze_v19`, `test_v20`.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v20.mjs t-final`: 98/98 PASS, the 95 `test_v19` tests plus 3 new ones. Development run `t-dev1`:
  98/98 (kept).
- **Freeze.** `9d7de0f61dac1494389f3351b1b7549b74be7c157d389f824dc080ed9bb709b6` (625 files).
- **Fake launches** (`launch_v19`): all seven plans give `ok:true`, `valid:false`, 0 failed relations, with v18's
  counts (identity 1,310 operations and 3,372 relations; persist 1,021 and 2,038).
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's re-review (gpt-6.2-sol). If accepted, run 4 of seven processes on `launch_v19`.

**History.** The section below is v18 as reviewed.

# T15 result (Opus): v18, the C1 witness after run 3 (T15d)

v18 is v17 plus the T15d change to the C1 witness. The hook is unchanged (`afon_hooks_v13`). Each changed file is a new
version. v17's validation records, the t15r3 run outputs and Grok's run-3 report are in `work/superseded-6/`.
EMULATOR-ONLY. No emulator run in this stage.

**Sources.**
- `ref/tasks/T15-afon-persistence-stage/decision-run3.md`: run 3 stopped at `pao-c1-recall-ok`.
- `ref/tasks/T15d-c1-witness-trace/decision.md`: Sol accepted round 2. Stock C1 saves and restores the working-copy
  cell `0x8b54[163]`, but not the live key `0x99a1[0]`.

## Changes

1. **`plan_v8`: the witness.** `C1_WITNESS` is `{ key: 0x8b54, index: 163, v1: 5, v2: 10 }`.
   - **The writes.** `<p>-c1-v1` and `<p>-c1-v2` write the cell through the setter with key `0x8b54`.
   - **The readbacks.** The `slot` checks of `-c1-v1`, `-c1-v2` and `-c1-recall-ok` require 5, 10 and 5 in that cell.
   - **Kept.** The profile-cell and mirror checks (`unchangedSince` after Assign, after Recall and at home).
2. **`real_v15`: the capture.** The persistence state also captures `work: { 163: getter(0x8b54, 163) }`, through
   the firmware getter, as the `0x5b82` cells are. Only persistence sessions capture it. The accepted sessions' state
   and their `slots` are unchanged.
3. **`relations_t15_v6`: the relation.** `slot` with key `0x8b54` reads `state.work[index]`. A `slots` entry cannot
   stand in for it (test). Other keys still read `slots`.
4. **`fake_v11`: the fake.** A toy working-copy witness that Assign saves and Recall restores, together with the toy
   half-press state.
5. **Cascade.** `gate_v9`, `exec_v12`, `run_v18`, `launch_v18`, `make_freeze_v18` and `test_v19`. `exitcheck_v18`
   keeps `afon_hooks_v13` required, and forbids the v17-only real path in real mode.

**Why the owner is not needed.** The relation checks a value that stock C1 does save and restore (T15d stock session
06). The old witness was never saved by stock C1. This corrects an invalid witness; nothing is relaxed.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v19.mjs s-final`: 95/95 PASS. That is the 91 `test_v18` tests (the versioned tests on their own
  modules) plus 4 new ones:
  1. The plan witness and its three slot checks, with the kept profile and mirror checks.
  2. The relation: the cell at 5 passes; 2 fails; an absent `work` fails even when a `slots` entry is present; the
     live-key path still works.
  3. The source checks of the `real_v15` capture (inside the persistence block) and of the `fake_v11` toy C1.
  4. The v18 parent checks.
- **Development run.** `s-dev1`: 95/95 (kept).
- **Freeze.** `9422171b76d36e2324775211bf0bba1e383724b19228d5cce47118ec8acff0af` (617 files).
- **Fake launches** (`launch_v18`): all seven plans give `ok:true`, `valid:false` with 0 failed relations, with the
  same counts as v17 (identity 1,310 operations and 3,372 relations; persist 1,021 and 2,038). The fake C1 Recall
  check passes with the toy witness.
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's code review of v18, now on `gpt-6.2-sol`. If accepted, run 4 of seven processes on `launch_v18`.

**History.** The section below is v17 as reviewed.

# T15 result (Opus): v18, the C1 witness fix after run 3 (T15d)

v18 is v17 with the C1 witness corrected. The AF-ON hook (`afon_hooks_v13`) is unchanged. Each changed file is a new
version. The v17 validation records, the t15r3 outputs and Grok's run-3 report are in `work/superseded-6/`.
EMULATOR-ONLY. No emulator run in this stage.

**Sources.**
- `ref/tasks/T15-afon-persistence-stage/decision-run3.md`: run 3 stopped at `pao-c1-recall-ok`.
- `ref/tasks/T15d-c1-witness-trace/decision.md`, from which:
  - the old witness, the live key `0x99a1[0]`, is not saved by C1, and the stock firmware recalls 2 as well;
  - stock C1 saves and restores the working-copy cell `0x8b54[163]` (5 survived a change to 10);
  - the profile cells and the mirror were unchanged through C1 with profile A loaded.

## Changes

1. **`plan_v8`.** `C1_WITNESS` is `{ key: 0x8b54, index: 163, v1: 5, v2: 10 }`.
   - The `<p>-c1-v1` and `-c1-v2` sets go through the setter with key `0x8b54`.
   - Their `slot` checks, and `-c1-recall-ok`'s (which wants 5), check that cell.
   - The `unchangedSince` checks of the profile cells and the mirror (after Assign, after Recall and at home) are
     kept.
2. **`real_v15`.** The persistence state also captures `work: { 163: getter(0x8b54, 163) }`, through the firmware
   getter, the same way as the `0x5b82` cells. Only persistence sessions capture it, so the identity rows of the
   accepted sessions do not change.
3. **`relations_t15_v6`.** The `slot` relation reads key `0x8b54` from `state.work`. A `slots` entry cannot stand
   in for it (test). Other keys are read as before.
4. **`fake_v11`.** The toy has a working-copy witness that the toy C1 Assign saves and Recall restores.
5. **Cascade.** `gate_v9`, `exec_v12`, `run_v18`, `exitcheck_v18` (the hook stays v13; real mode forbids the v17-only
   modules), `launch_v18`, `make_freeze_v18` and `test_v19`.

**Why this is not a relaxation.** The old relation checked a value that stock C1 never saves, so it could not pass on
stock firmware. The new one checks a value that stock C1 saves and restores. The profile and mirror checks are
unchanged.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v19.mjs s-final`: 95/95 PASS, the 91 `test_v18` tests plus 4 new ones:
  1. the plan's witness and checks;
  2. the relation reads `state.work` and fails on a wrong or absent value;
  3. the real capture lies inside the persistence block, and the toy C1 saves and restores the witness;
  4. the parent checks.

  Development run `s-dev1`: 95/95 (kept).
- **Freeze.** `9422171b76d36e2324775211bf0bba1e383724b19228d5cce47118ec8acff0af` (617 files).
- **Fake launches** (`launch_v18`): all seven plans give `ok:true`, `valid:false`, 0 failed relations, with v17's
  counts (identity 1,310 operations and 3,372 relations; persist 1,021 and 2,038).
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's code review of v18. If accepted, a Grok run-only stage of seven processes on `launch_v18` (tags `t15r4-*`).

**History.** The section below is v17 as reviewed.

# T15 result (Opus): the test-only round for code review run-20261125-190839-review (v17 code, test_v18)

The production modules are v17's, unchanged. This round adds `test_v18.mjs`: `test_v17` plus one test, which is
Sol's required correction 1. The owner allowed this test-only round on 2026-11-27, as an exception to the
one-correction-round rule (`ref/tasks/T15-afon-persistence-stage/decision-owner-testround.md`). v17's validation
records are in `work/superseded-5/`. EMULATOR-ONLY. No emulator run in this stage.

## Correction 1: the armed B sequence through the deferred store

The test runs on the real `afon_hooks_v13` in the controlled lab. The five stock cells have distinct values (521,
522, 523, 2 and 4).
1. **The load.** The load operation arms persistence; the cells hold no stored profile. Profile B's mirror is then
   set.
2. **An ordinary editor session.** The zone cells change to 1 and 1, the editor exits normally, and the settle runs
   store 1. All five stock cells are back to their values on both aliases.
3. **B's custom entry.** It is seeded from the mirror (the B landscape position) and the carry (1 and 1). Then a raw
   `writeMode(ctx, 0)`, followed by a settle: no store is owed.
4. **B's exit entry and ordinary exit.**
   - Before the store, the stock values are back on both aliases.
   - The settle then runs store 2. The stock values survive it on both aliases.
5. **The checks.**
   - **Order.** The recorded order is the `mode-clear-before-enter` restore, then the `leave-*` restore, then
     `afon-store`. The exit restore was recorded before any store setter call.
   - **The cells.** The 13 unnamed cells hold `encode(profileOf(mirror))`, and the named cells 5, 12 and 13 are still
     `0x0c80`.

v17's comparator negatives (offsets 205488, 205796 and 210188) are kept.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v18.mjs r-final`: 91/91 PASS, the 90 v17 tests plus this one. Development run `r-dev1`: 91/91
  (kept).
- **Freeze.** `54266d1aebcbfb1539b6a5ca660f436ede0687ab73e3a39e64480a5ad0b476e3` (606 files, which is v17's 605 plus `test_v18.mjs`).
- **Fake launches** (`launch_v17`): all seven plans give `ok:true`, `valid:false`, 0 failed relations, with the same
  counts as v17 (identity 1,310 operations and 3,372 relations; persist 1,021 and 2,038).
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's narrow re-check of correction 1. If it finds a production defect, T15 closes partial. If accepted, the Grok
run-only stage on `launch_v17` (tags `t15r3-*`).

**History.** The section below is v17 as reviewed.

# T15 result (Opus): v17, the correction round for code review run-20261125-185744-review

v17 is v16 with Sol's two required corrections. Each changed file is a new version; v16's files are unchanged, and its
outputs are in `work/superseded-4/`. EMULATOR-ONLY. No emulator run in this stage.

## Corrections

1. **A raw MODE clear (`afon_hooks_v13`).**
   - **The defect.** The plan's `mode` delivery, for example `custom-flag-clear` in `zcand` and `p-b-save`, clears
     the flag without `leave`. The working-copy snapshot of that editor entry was therefore still pending, and v16's
     next `enter` discarded it. The new entry then snapshotted the seeded values as if they were stock.
   - **The fix: `flushWork`.** If a snapshot is pending and MODE is not 1, `flushWork` records the carry, restores the
     five cells to that original snapshot on both aliases (a `work-restore` row), and drops the snapshot. It is
     called:
     - at the start of `enter`, before the entry's reset and new snapshot (`mode-clear-before-enter`);
     - in the session-end shutdown observer, after `leave('session-end')`.
   - **What stays as before.** Between a raw clear and the next entry, the cells keep what the editor left. This is
     the accepted sessions' state there: in `zcand`, the `custom-live` setter calls and the custom AF-ON press run in
     that window. The decided store order and the strict K2 comparison are unchanged.
2. **Tests.**
   - **The B-like sequence on the real v13 module.** The stock values are distinct (521, 522, 523, 2 and 4). The
     sequence:
     1. an ordinary session creates a carry of 1 and 1;
     2. an entry with mirror position 58 seeds 58, 1 and 1;
     3. a raw `writeMode(ctx, 0)` leaves those values in place;
     4. the next `enter` produces one `mode-clear-before-enter` restore, to the original stock values, and its new
        snapshot is that original stock;
     5. the ordinary exit leaves all five cells at the original stock values, on both aliases.
   - **The comparator.** A leaked value at M offset 205488 (163), 205796 (240) or 210188 (1338) fails the K2 store
     comparison. The same images without the leak pass.
   - **Also:** v13 is v12 plus exactly the correction blocks, and the v17 parent checks are covered.
   - **Regenerated:** the validation records, the freeze and the manifest.

**Cascade:** `relations_t15_v5`, `plan_v7` (the hook description only), `gate_v8`, `real_v14`, `fake_v10`, `exec_v11`,
`run_v17`, `exitcheck_v17` (real mode forbids `afon_hooks_v12` and the other v16-only modules), `launch_v17`,
`make_freeze_v17`, `test_v17`.

**Optional items.**
- **Distinct stock values:** applied in the new test.
- **Explicit failure on an alias write:** not applied. Write results are still recorded in the rows.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v17.mjs q-final`: 90/90 PASS. That is the 86 v16 tests (the v15 and v16 tests on their own modules)
  plus 4 new ones. Development run `q-dev1`: 90/90 (kept).
- **Freeze.** `91e252b2fdfefe557d4b7291e81ccda8777d777bf8587efb13bbda92883a616e` (605 files, which is v16's 593 plus
  the 12 new modules).
- **Fake launches** (`launch_v17`): all seven plans give `ok:true`, `valid:false` with 0 failed relations, with the
  same operation and relation counts as v16:

  | Plan | Operations |
  |---|---|
  | identity | 1,310 |
  | proof | 324 |
  | display-a | 30 |
  | display-b | 30 |
  | display-k2 | 29 |
  | display-k1 | 23 |
  | persist | 1,021 |
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's re-review of the corrections. If accepted, a Grok run-only stage of seven processes on `launch_v17` (tags
`t15r3-*`).

**History.** The section below is v16 as reviewed.

# T15 result (Opus): v16, the fix after run 2 (T15c)

v16 is v15 plus the T15c fix. Each changed file is a new version; v15's files are unchanged. v15's outputs, the t15r2
run outputs and Grok's run-2 report are in `work/superseded-3/`. EMULATOR-ONLY. No emulator run in this stage.

**Sources.**
- `ref/tasks/T15-afon-persistence-stage/decision-run2.md`: run 2 stopped in `zcand` because the v15 exit restore
  removed the editor's memory between sessions.
- `ref/tasks/T15c-afon-editor-cursor-cells/decision.md`: the measured cells, Sol's corrections, and the fix decided.

## Changes

1. **`afon_hooks_v12`: seed at entry, stock restore at exit.**
   - **At the editor entry.** `noteEntry` first takes the whole-working-copy stock snapshot, as in v11. `seedWork`
     then runs:
     - `0x8b54[1338]`, `[1646]` and `[1648]` take the mirror positions of banks 0, 2 and 4. An unset position
       (`0xFFFF`) is skipped.
     - `[163]` and `[240]` take their values at the last AF-ON exit (`workCarry`), if there was one.
     - Both aliases are written. A `work-seed` behaviour row lists each cell's stock value, new value and write
       results.
   - **At the editor exit, only in `leave`.** `restoreWork` records `workCarry` (163 and 240 as the editor left them),
     then restores all five cells, on both aliases, to the pre-entry stock snapshot. Its `other` field lists the
     remaining working-copy differences after `restoreLeaks`.
   - **Unchanged.** There is still one `seedWork` call site and one `restoreWork` call site (test). Everything else
     is the v11 text (test).
   - **Why it reproduces the accepted sessions (`INFERRED`).** T15c measured that, in v14, every later entry's
     position cell equals its bank's mirror position, and 163 and 240 equal their values at the previous exit. No
     traced native write of these cells occurs while MODE is 0. So the cells the editor sees while MODE is 1 are v14's
     values, and after every exit they are stock.
2. **`plan_v6`: p-b-save store comparison.** `p-b-save`'s final store is compared with the K2 control, in the same
   way as `p-a-save`'s. This is T15c review correction 5: a changed-zone save, compared over the full M image.
3. **Cascade.**
   - **Imports.** `relations_t15_v4` (afon_hooks_v12), `gate_v7`, `real_v13`, `fake_v9`, `exec_v10`, `run_v16`,
     `launch_v16`, `make_freeze_v16` and `test_v16`.
   - **`exitcheck_v16`.** Real mode now forbids `afon_hooks_v11` and the other v15-only modules.

**Unchanged:** `codec_v3`, `session_v4`, `expect_v2`, `relations_v4`, `run4_v1`, the fixtures and `references_v2.json`.

**Effect on the accepted sessions (`INFERRED`, untested until run 3).** The seed and the restore change memory only
at an editor entry and exit, and only in these five cells. The run-4 regression and the `zcand` targets are the test.
The persistence sessions after a reload are new behaviour: there, the editor's first entry takes the loaded profile's
positions.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v16.mjs p-final`: 86/86 PASS.
  - **Old tests.** The 82 v15 tests run on the v16 modules, except the four v15 tests, which keep testing the v15
    modules. The controlled lab now honours its `hooks` option: v15's test passed the option, but the lab ignored it.
    v15's default was v11, so v15's result is unaffected.
  - **Four new tests:**
    1. v12 is v11 plus exactly the T15c blocks, with one seed call site and one restore call site.
    2. The controlled lab on the real v12 module:
       - the entry seeds 409, 301 and 207 from banks 0, 2 and 4;
       - simulated editor stores, then the exit: all five cells are back to stock on both aliases, and index 1500 is
         reported in `other`, not restored;
       - the second entry seeds 292 and carries 163=5 and 240=3;
       - the second exit: stock again;
       - an unset bank-0 position is not seeded.
    3. `plan_v6`'s `p-b-save` compares its store with `p-k2-save`.
    4. The v16 parent checks require v12 and relations v4, and forbid v11 in real mode.
- **Development run.** `p-dev1`: 86/86 (kept in `work/test-scratch/`).
- **Freeze.** `68fb5654951b88d0a931ee391f99a02acdb5adff5174701dd184548987faff25` (593 files, which is v15's 581 plus
  the 12 new modules).
- **Fake launches** (`launch_v16`): all seven plans give `ok:true`, `valid:false` with 0 failed relations. Identity
  and persist each evaluate 5 relations more than v15 (3,372 and 2,038). That matches the five results of the new
  `p-b-save` store comparison (`INFERRED` from the counts).

  | Plan | Operations |
  |---|---|
  | identity | 1,310 |
  | proof | 324 |
  | display-a | 30 |
  | display-b | 30 |
  | display-k2 | 29 |
  | display-k1 | 23 |
  | persist | 1,021 |
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's code review of v16. If accepted, a Grok run-only stage of seven processes on `launch_v16` (tags `t15r3-*`).

**History.** The section below is v15 as reviewed.

# T15 result (Opus): v15, the fix for the run-1 store leak (T15b)

v15 is v14 plus the T15b fix and the T15b owner decision. Each changed file is a new version; v14's files are unchanged
and its outputs are in `work/superseded-2/`. EMULATOR-ONLY. No emulator run in this stage.

**Sources.** `ref/tasks/T15-afon-persistence-stage/decision-run1.md` (run 1 CLOSED-PARTIAL at the store comparison),
`ref/tasks/T15b-afon-editor-store-leak/decision.md` (the leaked keys, writers and restores; Sol's corrections 2–3 as
fix constraints) and `decision-owner.md` (offset 4 allowed).

## Changes

1. **`afon_hooks_v11`: the working-copy restore.**
   - **What leaked.** While MODE is 1, the native setter writes the editor positions into the settings working copy
     `0x8b54` (2300 dwords at `0x62952724`) at indexes 1338 (MODE_AF_FRAME_POS), 1646 (EXIF 8) and 1648
     (MODE_AF_FRAME_POS_CW). The v10 restores missed them, and the stock menu save persisted 292 and 409.
   - **The snapshot.** `noteEntry` (the first hooked getter or setter call with MODE 1, before any native setter body
     runs) also copies the whole working copy (`st.workSnap`, 9,200 bytes).
   - **The restore.** `restoreWork`, called **only from `leave`**, right after `restoreLeaks` and before the flag
     state is cleared. It is not called from the editor-copy returns (`copy-while-flag`, `copy-after-leave`; Sol's
     T15b correction 2). It writes the three entry dwords back on both address aliases.
   - **The report.** It emits one behaviour row `work-restore`:
     - each restored index with the value it replaced;
     - the write results;
     - every other working-copy index that changed while the editor was open, reported but not restored. 1339 is
       flagged `shadow`, since the T3m shadow restore covers it.
   - **The order.** The deferred profile store still runs later, in the settle wrapper. So the profile store runs
     after the working-copy restore.
   - **The rest.** `enter` clears the snapshot, and `leave` drops it after the restore. Everything else is the v10
     text (test).
2. **`relations_t15_v3`: offset 4.**
   - **The rule.** The store comparison allows M offset 4, the settings bank generation, together with offsets 2–3 and
     the unnamed cells (owner decision).
   - **The nonempty check.** The "profile difference is nonempty" check ignores offsets 2–4.
   - **The hook import.** It imports `afon_hooks_v11`.
3. **Cascade.**
   - **Imports.** `plan_v5` (the hook description string only), `gate_v6`, `real_v12` (afon_hooks_v11), `fake_v8`
     (afon_hooks_v11), `exec_v9` (plan_v5, relations_t15_v3), `run_v15`, `launch_v15`, `make_freeze_v15` and
     `test_v15`.
   - **`exitcheck_v15`.** Real mode now forbids `afon_hooks_v10` and the other v14-only modules.

**Unchanged:** `codec_v3`, `session_v4`, `expect_v2`, `relations_v4`, `run4_v1`, the fixtures and `references_v2.json`.

**Effect on the accepted sessions (`INFERRED`, untested until the run).**
- **The new writes.** The restore writes only at an editor exit, and only into the three working-copy dwords.
- **The run-4 regression is the test.** Firmware reads of `0x8b54[1338]` after the exit now see the entry value, which
  is the stock state, instead of the edit position. T15b recorded five such getter calls at MODE 0 in `p-a-save`. If
  any accepted display or editor session depends on that read, the run-4 regression in the identity process shows it.
- **Session logs.** The `work-restore` row is a behaviour row in the session JSONL. The run-4 comparator reads only
  the settle late-return rows from that file, plus the identity and log rows, which do not carry behaviour rows.

## Validation (`OBSERVED`, pure Node)

- **Tests.** `test_v15.mjs n-final`: 82/82 PASS, the 78 v14 tests (now on the v15 modules) plus 4 new tests:
  1. v11 is v10 plus exactly the T15b blocks, and `restoreWork` has one call site, in `leave`.
  2. The controlled lab on the real v11 module:
     - entry snapshot, then simulated native stores of 292, 409 and 409→526, and a change at index 1500;
     - the exit restores the three cells on both aliases to 526;
     - 1500 is reported, not restored;
     - a second exit without a new entry restores nothing.
  3. The store comparison: an offset-4 difference passes; offset 5 or offset 1 fails; an offset-4-only difference
     does not count as the profile difference.
  4. The v15 parent checks require v11 and relations v3, and forbid v10 in real mode.
- **Development runs, both kept** (`work/test-scratch/`):
  - `n-dev1`: 81/82, because the new source check counted the call sites wrongly (2 instead of 1). The test was
    corrected, and `test_v15` regenerated before any review.
  - `n-dev2`: 82/82.
- **Freeze.** `f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725` (581 files, which is v14's 569 plus
  the 12 new modules).
  - **The first attempt** (`make-freeze-refused.*`, prefix `freeze-cap`) ran its seven captures. It then refused to
    overwrite the v14 freeze, which had not been moved. The v14 freeze was then removed from `work/freeze/`; its copy
    is in `superseded-2/freeze/`.
  - **The second attempt** used the prefix `freeze-cap2`. The first attempt's captures are kept in `work/out/`.
- **Fake launches** (`launch_v15`): all seven plans give `ok:true`, `valid:false` with 0 failed relations.

  | Plan | Operations |
  |---|---|
  | identity | 1,310 |
  | proof | 324 |
  | display-a | 30 |
  | display-b | 30 |
  | display-k2 | 29 |
  | display-k1 | 23 |
  | persist | 1,021 |
- **Refused.** The real proof given the fake identity is refused (`identity mode fake != real`).

## Next

Sol's code review of v15. If accepted, a Grok run-only stage of seven processes on `launch_v15` (tags `t15r2-*`).

**History.** The section below is v14 as reviewed.

# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-25 (run-only stage), file `brief.md`, sha256 `4905b136a83674ccef7f43df106aed0706dc41270223f5b44ae790cc823820cc`. Agent: Grok 4.7 High. EMULATOR-ONLY. No claim about stock-camera behaviour or hardware.

2. **Research baseline used:** `brief.md` (section 0 overrides the rest), `TASK.md`, and `templates/result.md`. The freeze file `work/freeze/freeze_v1.json` hashes to `785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0` (92364 bytes), the same value as the `--freeze-sha` argument (`OBSERVED`). Input hashes are in `work/evidence-manifest.json`: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes), `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes).

3. **Work performed:** One launcher process, the first of brief §2, started once from the workspace root with `node26` and no added flags and no added variables. It was left running until it exited. The shell exit code was 1 and `work/out/t15r1-identity.launch/exit.json` has `"ok": false`, so the run stopped there. The other six commands were not started.

```
node26 work/harness/launch_v14.mjs identity t15r1-identity --freeze-sha 785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0
```

- Shell exit code: **1**. `exit.json` `childExit`: **1**.
- Launcher interval: `start` `2026-11-25T19:40:57.021Z` to `end` `2026-11-25T19:47:08.340Z`, duration **371319 ms**. Shell elapsed **371761 ms** (shell `started_at` `2026-11-25T19:40:56.641Z`, `ended_at` `2026-11-25T19:47:08.408Z`).
- `ok` / `valid` / `mode`: **false / false / "real"** (`OBSERVED-EMU`).
- `problems` verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: p-a-save session checks differences only at offsets 2-3 and the unnamed cells (T10 classify)",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1310)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, and for tag `t15r1-identity`: `work/out/t15r1-identity.launch/exit.json`, `stderr.txt`, and `work/out/t15r1-identity/complete.json`, `log.jsonl`, the four `refresh-disp-*.jsonl` end rows, and `nvram-p-a-save.json` with `nvram-p-k2-save.json` (M and E bytes only). Harness sources read to interpret those records: `launch_v14.mjs`, `exitcheck_v14.mjs`, `exec_v8.mjs`, `plan_v4.mjs`, `relations_t15_v2.mjs`, `afon_hooks_v10.mjs`, `codec_v3.mjs`. No disassembly.

5. **Files created:** The launcher wrote `work/out/t15r1-identity/` and `work/out/t15r1-identity.launch/` (163 files). This report overwrites `work/result.md` and `work/evidence-manifest.json`. `work/result-impl.md` and `work/evidence-manifest-impl.json` were left unchanged. Every file under the tag directories is listed in the manifest with path, sha256, and bytes.

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, and the `problems` array in §3. `complete.json` has `"ok": false` and the `error` in §8. `stderr.txt` is that same error and stack (304 bytes).
2. `OBSERVED-EMU` `log.jsonl` has 723 rows. 721 have `"pass": true`. One has `"pass": false`: `p-a-save-session-checks`. The plan row has no `pass` field. No row has `"active": true`.
3. `OBSERVED-EMU` The failing row's `problems` are `["M [differences only at offsets 2-3 and the unnamed cells (T10 classify)] {\"extra\":[4,210188,210189,211428,211429]}"]`. There is no log row whose id is `p-a-save-store-compare`.
4. `OBSERVED-EMU` The final NVRAM documents `nvram-p-a-save.json` and `nvram-p-k2-save.json` both have `version` 1 and `model` `"E147"`. M is 262144 bytes in both. E is 196608 bytes in both and the two E buffers are byte-equal. M differs at 32 offsets: `2,3,4,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1474,1475,1476,210188,210189,211428,211429`.
5. `OBSERVED-EMU` At those M offsets the bytes are: offset 2 is 27 in `p-a-save` and 25 in `p-k2-save`; offset 3 is 180 and 26; offset 4 is 3 and 2; offset 210188 is 36 and 14; offset 210189 is 1 and 2; offset 211428 is 153 and 14; offset 211429 is 1 and 2.
6. `INFERRED` The 25 differing offsets from 1446 through 1476 are the unnamed-cell bytes of a 16-cell image based at 1446 (`T15_UNNAMED` in `afon_hooks_v10.mjs`). The five offsets in the log's `extra` array are the M differences outside offsets 2–3 and that image. The 32-byte sequence at 1446 occurs once in `p-a-save` M. The relation that passed with an empty detail, "the key image is located exactly once", is the reason those 25 offsets are absent from `extra`.
7. `OBSERVED-EMU` `pas-presave` and `pas-live` both have `"pass": true` and `"problems": []`. The compact `after` state on both rows is screen `shooting`, poseWord 4, flag 0, owner 0, subject 0, target `[14,2,3,0,3,0,3,0,0,0]`, halfTarget the same, edge `{status:0,enabled:1}`. The log rows do not contain `mirror71`, `cells5b82`, `slots`, `sizeRecord`, or a profile object.
8. `INFERRED` Reading the unique image at M offset 1446 as 16 little-endian uint16 cells, then `decode(recordOfCells(cells))` from codec v3, yields the profile in §8. That is the stored image the store comparison located. The passing `pas-presave` relations name that profile as fixture A plus the K1e EXIF 8 position and current, and they do not embed the value.
9. `OBSERVED-EMU` The log contains four `*-session-checks` rows, quoted in §8. It contains no `run4-regression` row. It contains no row for `pao-load`, `pbo-load`, `pao-rs-yes`, `pao-rs-back`, `pco-flip`, `pbs-presave`, any `pao-c1-*` id, or `p-art-art-compare`. The last passing operation row is `pas-sv-done`.
10. `OBSERVED-EMU` `exit.json` `completion` is `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`. The four refresh files' `kind:end` rows and the four NVRAM files are on disk; their counts and hashes are in §8. `identity.json` and `identity.seal.json` are not among the 163 tag files.
11. `INFERRED` `complete.json` is the child's error record, so it has no `executed`, `relations`, `reproduction`, `recorder`, `nvram`, or `run4Rows`. `exitcheck_v14.checkCompletion` then reports executed 0, empty recorder, empty nvram, and "run-4 regression not run", and appends those strings to `problems`. The child error that stopped the plan is the `p-a-save` session-check failure.

7. **Evidence for each claim:** `work/out/t15r1-identity.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`, `start`, `end`, `childExit`, `runtime`); `work/out/t15r1-identity/complete.json` (`ok`, `error`); `work/out/t15r1-identity.launch/stderr.txt`; `work/out/t15r1-identity/log.jsonl` lines 1, 465, 573, 591, 646, 647, 722, and 723; `work/out/t15r1-identity/refresh-disp-*.jsonl` end rows; `work/out/t15r1-identity/nvram-p-a-save.json` and `nvram-p-k2-save.json` (M and E). File hashes are in `work/evidence-manifest.json`.

8. **Tests and outcomes:**

| Process | Result |
|---|---|
| identity `t15r1-identity` | **FAIL** |
| proof `t15r1-proof` | not started |
| display-a `t15r1-display-a` | not started |
| display-b `t15r1-display-b` | not started |
| display-k2 `t15r1-display-k2` | not started |
| display-k1 `t15r1-display-k1` | not started |
| persist `t15r1-persist` | not started |

A run is valid when `exit.json` has `"ok": true`, `"valid": true`, and `"mode": "real"`. The identity run has `"mode": "real"` and `"ok": false`, `"valid": false`.

Runtime on `exit.json`: node `v26.12.1`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes (`OBSERVED-EMU`).

### identity `t15r1-identity`

Identity runs all 21 sessions, the run-4 regression, and the seal. This process stopped in the `p-a-save` session checks, after `pas-sv-done`.

- Command: `node26 work/harness/launch_v14.mjs identity t15r1-identity --freeze-sha 785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0`
- Exit code: 1 (`childExit` 1)
- Duration: 371319 ms (`2026-11-25T19:40:57.021Z` to `2026-11-25T19:47:08.340Z`). Shell elapsed 371761 ms.
- `ok` / `valid` / `mode`: false / false / real
- `problems` verbatim: the array in §3
- `completion` verbatim: `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`
- Operations executed / expected (`completion`): 0 / 1310
- Relations evaluated / failed (`completion`): the `completion` object has no `relations` key
- Reproduction count (`completion`): the `completion` object has no `reproduction` key
- `run4Rows` (`completion`): null
- NVRAM documents (`completion.nvram`): `[]`
- Refresh-record counts (`completion.recorder`): `[]`
- Press reference is on log row `plan` (`OBSERVED-EMU`): `k1e-s1-down-halfTarget`. It is not a key of `completion`.

`complete.json` `error` verbatim:

```
Error: p-a-save session checks differences only at offsets 2-3 and the unnamed cells (T10 classify)
    at runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v8.mjs:321:29)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v14.mjs:142:22
```

`stderr.txt` is those three lines (304 bytes).

First failing log row: `p-a-save-session-checks` (line 723). Problems verbatim:

```json
["M [differences only at offsets 2-3 and the unnamed cells (T10 classify)] {\"extra\":[4,210188,210189,211428,211429]}"]
```

The row in full:

```json
{"id":"p-a-save-session-checks","session":"p-a-save","pass":false,"problems":["M [differences only at offsets 2-3 and the unnamed cells (T10 classify)] {\"extra\":[4,210188,210189,211428,211429]}"],"nvram":{"seed":null,"final":"228f2699fbce25c38a7048edba5c685b723326acc144e838f4f0584c686f4199"}}
```

Log rows: 723 (721 with `"pass": true`, 1 with `"pass": false`, 1 plan row with no `pass`). No `"active": true` row.

#### Refresh end rows on disk

`completion.recorder` is `[]`. The four refresh files each end with (`OBSERVED-EMU`):

| session | file | windows | calls | samples | outside | orphans |
|---|---|---:|---:|---:|---:|---:|
| `disp-seed-a` | `refresh-disp-seed-a.jsonl` line 41590 | 33 | 179 | 220 | 41336 | 0 |
| `disp-seed-b` | `refresh-disp-seed-b.jsonl` line 41584 | 33 | 179 | 220 | 41330 | 0 |
| `disp-k2` | `refresh-disp-k2.jsonl` line 42546 | 33 | 167 | 223 | 42289 | 0 |
| `disp-k1` | `refresh-disp-k1.jsonl` line 42281 | 33 | 165 | 223 | 42024 | 0 |

#### NVRAM files on disk

`completion.nvram` is `[]`. The session-check rows and the files (`OBSERVED-EMU`):

| session | file | sha256 | bytes | seedSha256 |
|---|---|---|---:|---|
| `p-k1e-x8` | `nvram-p-k1e-x8.json` | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | 611827 | null |
| `p-k2-save` | `nvram-p-k2-save.json` | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` | 611829 | null |
| `p-fresh` | `nvram-p-fresh.json` | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | 611827 | null |
| `p-a-save` | `nvram-p-a-save.json` | `228f2699fbce25c38a7048edba5c685b723326acc144e838f4f0584c686f4199` | 611829 | null |

`p-k1e-x8` and `p-fresh` have the same sha256.

#### `run4-regression`

No log row has id `run4-regression`. `completion.run4Rows` is null. `problems` includes `"run-4 regression not run"`.

#### `*-session-checks` rows

Four rows. Verbatim:

```json
{"id":"p-k1e-x8-session-checks","session":"p-k1e-x8","pass":true,"problems":[],"nvram":{"seed":null,"final":"2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b"}}
{"id":"p-k2-save-session-checks","session":"p-k2-save","pass":true,"problems":[],"nvram":{"seed":null,"final":"b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97"}}
{"id":"p-fresh-session-checks","session":"p-fresh","pass":true,"problems":[],"nvram":{"seed":null,"final":"2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b"}}
{"id":"p-a-save-session-checks","session":"p-a-save","pass":false,"problems":["M [differences only at offsets 2-3 and the unnamed cells (T10 classify)] {\"extra\":[4,210188,210189,211428,211429]}"],"nvram":{"seed":null,"final":"228f2699fbce25c38a7048edba5c685b723326acc144e838f4f0584c686f4199"}}
```

#### `pas-presave` (profile A' and cells)

Log line 646, `"pass": true`, `"problems": []`. Relations recorded on the row: subject `literal:0 (0x1e71[0])`; profile `fixture A + ref:p-k1e-x8:px8-x8-ok-up (EXIF 8 position, current)`; mirror71 `mirrorOf(A')`; cells `codec v3: encode(A')`; store `a completed store`. Compact `after`: screen `shooting`, poseWord 4, flag 0, owner 0, subject 0, target and halfTarget `[14,2,3,0,3,0,3,0,0,0]`, edge `{"status":0,"enabled":1}`, frame null.

The row does not contain the profile object or the cell array. The unique 32-byte image at M offset 1446 in `nvram-p-a-save.json`, as 16 little-endian uint16 values (`OBSERVED` bytes; the identification of this image with the located key is `INFERRED`, finding 6):

| index | p-a-save | p-k2-save |
|---:|---:|---:|
| 0 | 42767 | 0 |
| 1 | 8707 | 0 |
| 2 | 16386 | 0 |
| 3 | 52370 | 0 |
| 4 | 18488 | 0 |
| 5 | 3200 | 3200 |
| 6 | 17476 | 0 |
| 7 | 17476 | 0 |
| 8 | 18724 | 0 |
| 9 | 8738 | 0 |
| 10 | 518 | 0 |
| 11 | 7172 | 0 |
| 12 | 3200 | 3200 |
| 13 | 3200 | 3200 |
| 14 | 14084 | 0 |
| 15 | 162 | 0 |

`INFERRED` codec v3 `decode(recordOfCells(...))` of the `p-a-save` column:

```json
{"zone":{"landscape":2,"exif6":2,"exif8":2},"size":0,"position":{"landscape":292,"exif6":409,"exif8":526},"dim":[3,3,3,3,3,3,3,3,3,3],"step":[1,1,1,1,1,1,1,1],"kind":3,"priority":1,"aux90d1":2,"current":526}
```

#### `pas-live`

Log line 647, `"pass": true`, `"problems": []`. Relations recorded: subject `literal:0 (0x1e71[0])`; slots `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; sizeRecord `ref:p-k2-save:pk2-presave:sizeRecord`. Compact `after` is the same object as `pas-presave`. The row does not contain the slot array or `sizeRecord`.

#### Store comparison (`p-a-save-store-compare`)

No log row uses that id. The failing relation is the `M` problem on `p-a-save-session-checks`, quoted above. Observed M and E values are findings 4 and 5. E is byte-equal. M length is 262144 on both documents. The logged `extra` offsets are 4, 210188, 210189, 211428, and 211429, with the byte pairs in finding 5.

#### Operations with no log row

The process stopped at `p-a-save-session-checks`. These ids do not appear in `log.jsonl`: `pao-load`, `pbo-load`, `pao-rs-yes`, `pao-rs-back`, `pco-flip`, `pbs-presave`, every `pao-c1-*` id, and `p-art-art-compare`.

9. **New versus previously established:** Each finding above is new for this run. The identity seal was not written. The run-4 regression did not run.

10. **Remaining uncertainties.** The passing `pas-presave` row does not embed profile A' or the cells; the profile in §8 is the codec decode of the NVRAM image at offset 1446. The log does not record the key-image base; that base is inferred from the diff mask. The meaning of M offsets 4, 210188–210189, and 211428–211429 is not stated in the log. Sessions after `p-a-save` did not run.

11. **Recommended next actions.** Review the five extra M offsets in the `p-a-save` store comparison before another emulator process. This stage stopped after the identity failure, as section 0 requires.

12. **Deviations from the brief.** The identity launch was the only harness process. After it exited 1, the other six processes were not started. Console-only `node26` commands hashed the evidence files and read the two NVRAM documents; they wrote no files other than this report and `work/evidence-manifest.json`.
