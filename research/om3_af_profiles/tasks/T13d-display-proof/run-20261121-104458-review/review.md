# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT — **ACCEPT-CODE**.

   Unchanged v9 satisfies the owner’s actual-time deadline reading. It is ready for a new six-process run with an updated run-only brief and new tags. Display acceptance remains outstanding.

2. **Baseline checked:** Read `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md`, `work/result.md`, `audit/previous-review.md`, `audit/decision-owner-deadline.md` and `audit/t13e-decision.md` completely.

   Inspected the actual-time capture, settle loop, gate, deadline relation, executor logging, refresh sampling, child completion and launcher checks; the v9 regression test and retained results; manifest, freeze and scratch fingerprints; and the preserved failed run’s deadline records.

   Consulted T13b’s decision, T13c’s decision sections “Accepted” and “Remaining corrections,” and the contextual T13 reviews. Inspected the pinned emulator’s boundary and frame implementations.

3. **Hash verification:** Using zero-based manifest indices:

   - `inputs[0]` through `inputs[407]`: each **MATCH**.
   - `sources[0]` through `sources[81]`: each **MATCH**.
   - `outputs[0]` through `outputs[491]`: each **MATCH**.
   - `brief_sha256`, `result_sha256` and `freeze_sha256`: each **MATCH**.

   All **982 manifest file entries** match their hashes and declared lengths where provided. All **490 frozen files** match hashes and lengths; all four frozen directories contain exactly their listed files.

   External freeze digest **MATCH**: `14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b`.

   All **82 test-source fingerprints** match submitted and scratch copies. Both fixture fingerprints match. The two retained final test-result copies match. All **58 declared reused files** match T13.

4. **Claim-by-claim:**

   - **V9 item 1 — CONFIRMED for actual-time handling.** `real_v7.mjs:169–175` reads `lab_time()` after the boundary shot returns. Lines 311–324 append every shot’s actual time before checking lateness, retain the late refresh sample and stop without discarding it. The gate carries the complete time array to the judge.
   - **V9 item 1, late samples cannot pass — CONFIRMED.** `relations_v2.mjs:301–305` rejects any sample beyond `t0 + boundNs`. `exec_v3.mjs` logs that failed relation and throws; child and parent completion checks prevent successful acceptance.
   - **V9 item 1, visible late returns — CONFIRMED.** Prediction mismatches immediately emit `settle-late-return` with predicted time, actual time, excess and cap. The session emitter persists these diagnostics. The operation log additionally preserves `t0`, every actual sample time, `boundNs` and the deadline failure.
   - **V9 item 1, invariant evidence — UNSUPPORTED historical inference.** The 22 retained shots have frame-gap multiples of 3, 4 and 5, but those records lack paired predictions. Grid alignment does not prove `actual = predicted`. Under the owner’s decision, that inference is unnecessary for correctness.
   - **V9 item 2 — CONFIRMED for test logic and artifact consistency; SUPPORTED-NOT-INDEPENDENT for execution.** Retained results report **53/53 PASS**. The new test drives the adapter loop, checks actual-time retention and diagnostics, and requires deadline failure for the retained **610.05 ms** sample. Six fake launches report `ok:true`, `valid:false`; real proof using fake identity is refused.
   - **Historical numbered item 1 — CONFIRMED as context.**
   - **Historical numbered item 2 — CONFIRMED for preserved implementation and reuse.** The deadline reading introduces no code change to passive sampling, getter separation, preparation or core sessions.
   - **Historical numbered item 3 — SUPPORTED-NOT-INDEPENDENT as historical execution evidence.**
   - **Historical numbered item 4 — CONFIRMED with historical qualification.** Display success remains unproven; the retained failed run supersedes “no emulator run yet.”
   - **Historical numbered item 5 — CONFIRMED as the proposed workflow**, using v9, the verified freeze and new tags.

5. **Contradictions with established findings:** The adapter’s `actual = predicted` comment remains unsupported, as explained in `audit/previous-review.md` §4. It is not used by the deadline check.

   The missing return-time bound remains consistent with `audit/t13e-decision.md`. Its former blocking status is explicitly superseded by `audit/decision-owner-deadline.md`, “What follows from that reading.”

6. **Alternative explanations** not excluded by the evidence.

   Scheduling or screenshot processing may advance beyond the prediction and cause another failing run. Controlled tests and fake launches do not establish successful real display identity or reproduction.

7. **Scope and safety:** This review made no writes and ran no tests, launcher, freeze maker or OM-Emu. Verification used read-only PowerShell inspection and hashing.

   No new emulator modification, installable-image construction or hardware recommendation was identified. Inherited firmware construction remains in-memory and emulator-only.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections: none to the frozen code.

   Previous correction 1 is superseded by the owner’s decision. Previous correction 2 remains unedited in the adapter comment, but can be addressed in the new run brief: explicitly identify the invariant statement as unsupported historical commentary and the prediction as an efficiency measure. No source change or freeze regeneration is needed before the run.

   Optional improvements: persist `lateReturns` in refresh JSONL and assert refresh-sample retention directly in the controlled late-return test.