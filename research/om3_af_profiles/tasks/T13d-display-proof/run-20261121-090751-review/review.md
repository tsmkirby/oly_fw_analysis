# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-CODE-WITH-CHANGES**.

   V9 correctly retains unexpected late samples and preserves the strict deadline check. It does not close the previously identified screenshot-time prediction gap. Another six-process run is not yet ready.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md`, `work/result.md`, and `audit/previous-review.md` completely.

   Inspected the six v9 modules, their predecessor differences, retained test results, scratch fingerprints, current manifest and freeze, fake-launch records, and the preserved failed run’s deadline records.

   Consulted both contextual T13 reviews, T13b’s decision, T13c’s decision and final review, particularly §4 findings 6.1–6.4, 6.11 and 6.27–6.28. Independently inspected the pinned emulator’s boundary, frame, scheduler and scene-loading implementations.

3. **Hash verification:** Using zero-based current manifest indices:

   - `inputs[0]` through `inputs[407]`: each **MATCH**.
   - `sources[0]` through `sources[81]`: each **MATCH**.
   - `outputs[0]` through `outputs[491]`: each **MATCH**.
   - `brief_sha256`, `result_sha256`, and `freeze_sha256`: each **MATCH**.

   All **982 manifest file entries** match their hashes and declared lengths where provided. All **490 frozen files** match hashes and lengths; all four frozen directories contain exactly their listed files.

   External freeze digest **MATCH**:

   `14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b`

   All **82 test-source fingerprints** match submitted and scratch copies. Both fixture fingerprints match. Final test-result copies are identical. All **58 declared reused files** match T13. All **76 predecessor frozen harness files** remain unchanged.

4. **Claim-by-claim:**

   - **V9 item 1 — CONFIRMED for retention and diagnostics; UNSUPPORTED for closing the prediction gap.** `real_v7.mjs:310–325` retains actual timestamps, logs prediction mismatches, keeps an over-deadline sample and stops. `relations_v2.mjs:301–305` still rejects every actual sample beyond the bound. No false acceptance was identified.

     However, the pre-shot decision still uses the same prediction. Detecting an overshoot afterward does not establish an upper bound on the shot’s return time.

   - **V9 item 1, invariant evidence — CONFIRMED arithmetic; UNSUPPORTED inference.** The retained 22 samples have successive gaps, including the initial gaps, of exactly 3, 4 or 5 × 16.68282 ms. Those records contain actual timestamps but no corresponding post-idle, pre-shot `next_boundary()` predictions. Grid alignment therefore cannot establish `actual = predicted`: advancement by additional whole frames also preserves grid alignment.

     The pinned `play.mjs:1743–1760` still enters `idle_slice`, scene processing and composition. `idle_slice` runs scheduling and `camapp.tick`; `kernel.mjs:342–350` explicitly accommodates returning past the requested target. V9 supplies no applicable invariant excluding that advancement.

   - **V9 item 2 — CONFIRMED for regenerated artifacts; SUPPORTED-NOT-INDEPENDENT for execution.** Retained results report **53/53 PASS**, six fake launches with `ok:true`, `valid:false`, and refusal of real proof using fake identity with `identity mode fake != real`. Operation counts are **436/324/30/30/29/23**.

     The new test exercises the actual adapter loop with controlled late returns. It checks emitted diagnostics, retained actual times and deadline failure at **610.05 ms**. This validates failure handling, not prevention of real boundary overshoot. The proximity assertion is tightened to 50 ms, and the regression comment now describes reproduction of the mechanism.

     `lateReturns` is exposed in the in-memory refresh record. The unchanged serializer at `exec_v3.mjs:182–191` does not persist that field in refresh JSONL.

   - **Previous required correction 1 — NOT DONE.** The late-return regression and truthful timestamp handling are present, but the required advancement bound or applicable invariant remains unestablished.

   - **Previous required correction 2 — DONE.** Versioning, tests, fingerprints, freeze, manifest and external digest are regenerated consistently. The test wording is corrected.

   - **Historical numbered item 1 — CONFIRMED as historical context.**
   - **Historical numbered item 2 — CONFIRMED for preserved implementation and reuse.** The v9 differences do not alter passive sampling, getter separation, core construction, preparation waits or installation order.
   - **Historical numbered item 3 — SUPPORTED-NOT-INDEPENDENT as historical execution evidence.** Current artifacts independently match their declared fingerprints.
   - **Historical numbered item 4 — CONFIRMED with its historical qualification.** Display acceptance remains outstanding; “no emulator run yet” is superseded by the explicitly retained failed run.
   - **Historical numbered item 5 — UNSUPPORTED as current readiness.** Another run remains contingent on the outstanding correction and an updated run-only brief.

5. **Contradictions with established findings**:

   Treating frame-grid observations as a timing invariant does not resolve the advancing paths retained in **T13c decision, accepted finding 4**, and **T13c final review §4, findings 6.2 and 6.11**.

   No regression against accepted passive sampling, getter separation or T13b core behavior was identified.

6. **Alternative explanations** not excluded by the evidence.

   Native scheduling or post-boundary processing may advance by whole frames while leaving actual samples on the frame grid. The retained timestamps cannot separate idle advancement from screenshot advancement.

   Controlled and fake successes do not establish real timing, successful display identity sealing or reproduction across the remaining processes.

7. **Scope and safety:** This review made no writes and ran no tests, launcher, freeze maker or OM-Emu. A read-only `node26` inspection could not start because the command was unavailable; verification continued with PowerShell.

   No new emulator modification, installable-image construction or hardware recommendation was identified. Reviewed output destinations remain under `work/`; inherited image construction remains in-memory and emulator-only.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. Close the original timing gap: account for advancement throughout the pinned screenshot path, or establish an applicable upper-bound invariant. Actual-only frame-grid records are insufficient. Preserve actual timestamps, late samples and the strict deadline relation.
   2. Correct the invariant claim in the result and adapter comments, then regenerate affected tests, fingerprints, freeze, manifest and external digest after the substantive correction.

   Optional improvements: persist `lateReturns` in refresh JSONL and assert refresh-sample retention in the controlled late-return test.