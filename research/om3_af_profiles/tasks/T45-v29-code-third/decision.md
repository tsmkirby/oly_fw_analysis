# T45 decision (Opus)

**Verdict: CLOSED. Code (A) REJECT; Grok's re-check (B) ACCEPT-WITH-CORRECTIONS. The corrections are W9, done before
a fourth code review (T46).** Date: 2026-12-06.

Run `run-20261206-124107` was reviewed in `run-20261206-130929-review` (gpt-6.2-sol, model verified).

**Sol: resolved.**
- The `v29-persist` control, and most of W6–W8.
- The non-emulator re-check: replay 17/17, tests 19/19, freeze and capture.

## W9

1. **One plan policy.** The launcher's pre-child refusal calls `plan_v16.realOnlyPlan`; the literal list is removed.
   `test_v30` runs the launcher with `--fake` on `v29-persist` (real-only through its control dependency) and expects
   the refusal with exit 2.
2. **Witnesses:**
   - **Edges.** The selected zone is read back on each control arm.
   - **Releases.** `releaseClaimless` requires the native release handling: the sendEvent wrapper `0x610c7fa9` entered
     with the release code, through an observe-only probe at the wrapper entry.
   - **The post-skip free Right** is matched to the control by its delta (`freeDelta`).
   - **R7.** The setter write order is captured on both arms, through an observe-only probe at the setter `0x60063431`,
     and judged against the literal orders (T42).
   - **R13.** The added row's label is bound to its row record: `0x3D70` names label `0x12F0`, whose GetString text is
     the extra label.
   - **EVF.** `uiMatch` requires successful string reads.
   - **Evidence.** A zero-delta `bankMatch` and a `free` op with a move event are refused. The cache negatives in
     `test_v30` are isolated.
3. **Documents.**
   - `PLAN.md` folds in the R8–R10 routes and fixture, the R12 producer pair and the R13 stock/K2 split.
   - Its acceptance conditions keep the authenticated 436-row run-4 regression and the reproduction of the six original
     T15 plans.
4. **Records.** The `pk2-sv-ok2-up` comment and the `BUILD.md` order.

## B corrections, recorded

The manifest should add the sealed T15 log that `test_v30` reads, with its digest. Finding 15 and the closing summary
should state the remaining blockers and the full scope of the real run.
