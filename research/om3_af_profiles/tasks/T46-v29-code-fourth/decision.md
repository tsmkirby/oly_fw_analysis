# T46 decision (Opus)

**Verdict: CLOSED. Code (A) REJECT; Grok's re-check (B) ACCEPT-WITH-CORRECTIONS. The corrections are W10, done before
a fifth code review (T47).** Date: 2026-12-06.

Run `run-20261206-140354` was reviewed in `run-20261206-142714-review` (gpt-6.2-sol, model verified).

## Sol: resolved

- The launcher's refusal from `plan_v16`.
- The native release witness.
- The post-skip delta.
- The R7 write orders.
- **The R5 orphan BOUNDARY: accepted.**

## W10

1. **Edge starts.** Every arm checks the selected zone and the start on both sides before the first arrow: the
   candidate's mirror zone byte and its AF-ON publication against the control's start. This includes Small
   (`v-q-edgem` against `v-k-edges` `vke-start`).
2. **R13 rows.** The adapter reads each candidate row record's label id and its GetString text (`q.ui.rowLabels`). The
   extras in the genuine-stock and K2 comparisons are derived from the rows the reference lacks: their label texts,
   then the `0x3D70` value text `Off`. `rowLabel` asserts the returned text of `0x3D70`'s label.
3. **EVF and negatives.**
   - `uiMatch` requires the chooser on screen on both arms.
   - Each EVF confirm asserts closure (no two-box chooser drawn) and the committed `0x4671[0]`.
   - The R12 equality branch requires integer counts.
   - The cache negatives in `test_v30` must fail only on the cache relation.
   - Direct cases for a zero-delta `bankMatch` and a move-conflicting `free`; the W9 test is renamed.
4. **Documents.** `SESSIONS.md` is rewritten as built (draft 3), consistent with `PLAN.md`: the routes, the fixture,
   the producer pair, the R13 split, the ordered boundaries, the orphan witness as the absence of the release code,
   the 436-row regression and all real reproductions.

## B corrections, recorded

Findings 11 and 16 and the summary should state the producer predicate, separate the non-emulator checks from
acceptance readiness, list the blockers, and qualify the W9 test as its three invocations.
