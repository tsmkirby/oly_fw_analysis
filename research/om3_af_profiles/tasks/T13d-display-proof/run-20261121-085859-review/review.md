# T13d review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS — **ACCEPT-CODE-WITH-CHANGES**.

   The failed run supports the deadline diagnosis and compliance with the stop rule. V8 preserves the strict deadline relation, but its prediction does not establish an upper bound on the actual screenshot time. Correct and validate that remaining gap before another six-process run.

2. **Baseline checked:** Read `TASK.md` and `review-brief.md` completely, followed by `brief.md`, `templates/review.md`, `work/result.md`, and `audit/previous-review.md`.

   Inspected the six v8 modules and their predecessor differences, retained tests and fingerprints, current and preserved freezes/manifests, fake completions, and the failed run’s log, completion, launcher records, inventory, stdout and stderr.

   Consulted both contextual T13 reviews, T13b decision and promoted README, and T13c decision/review findings concerning advancing paths, passive composition, diagnostics and getter separation. Independently inspected the relevant emulator boundary, scheduler, composition, scene-loading and native-wait implementations.

3. **Hash verification:** Using zero-based manifest indices:

   - Current `inputs[0]` through `inputs[407]`: each **MATCH**.
   - Current `sources[0]` through `sources[75]`: each **MATCH**.
   - Current `outputs[0]` through `outputs[485]`: each **MATCH**.
   - Current `brief_sha256`, `result_sha256` and `freeze_sha256`: each **MATCH**.

   All **970 current manifest entries** match hashes and declared lengths. All **484 frozen files** match; the four frozen directories contain exactly their listed files. External freeze digest **MATCH**:

   `0d6b745b9ebc073f1e8a784ce946ab1f35905aa1dc77ec493accfe9c28ea3943`

   Preserved Grok manifest `inputs[0]` and `outputs[0]` through `outputs[79]`: each **MATCH**, resolving the relocated report entry to `work/superseded-3/result-grok-run.md`; `sources` is empty.

   The preserved freeze matches `8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac`; all **478** listed files still match. All **73** exit-listed outputs match. The **654-entry inventory chain** matches its terminator and launcher record.

   All **76 test-source fingerprints** match submitted and scratch copies; both fixture fingerprints match. Final test-result copies are identical. All **58 declared reused files** match T13.

4. **Claim-by-claim:**

   - **V8 run account — CONFIRMED, with counting qualification:** five core sessions passed, followed by 19 passing display operations and failing `seed-a-e1`. Core operations are **30/36/50/81/127**, totaling **324**, plus two passing writer summaries. The reported 51 and 128 include those summaries.

     `seed-a-e0` has 10 samples ending at **583.89870 ms**. `seed-a-e1` has 12 samples ending at **617.26434 ms**, exceeding **599.60794 ms**. Its sole reported problem is the deadline relation.

   - **V8 cause — CONFIRMED as the immediate static explanation:** v5 checks time before the 25 ms idle, then calls an advancing boundary frame. That guard cannot ensure the resulting sample remains within the deadline. The records show no additional failed relation or separate exception indicating another immediate failure.

   - **V8 correction — CONFIRMED as minimal; UNSUPPORTED as a complete timing guarantee:** `real_v6.mjs:296–305` adds the post-idle boundary prediction. Other adapter behavior remains unchanged.

     However, `PlaySession.to_boundary()` calls `idle_slice(nb)` (`play.mjs:1743–1745`). That executes native scheduling and then `camapp.tick()` (`:1726–1732`). `LabTask.elapse_until()` explicitly accommodates time returning past its target (`kernel.mjs:342–350`); native display waits can themselves advance frames. Therefore `next_boundary()` identifies a requested boundary, rather than a proven upper bound on the time returned by `frame('boundary')`.

     The unchanged deadline relation still rejects an actual late sample. No false acceptance was identified, but recurrence of the run failure remains possible.

   - **V8 effect — OVERSTATED:** the implementation does not establish that the last actual sample always falls within one frame step below the deadline.

   - **V8 tests — SUPPORTED-NOT-INDEPENDENT / CONFIRMED for inspected coverage:** retained records report **52/52 PASS**. The new test exercises the actual adapter loop against a controlled clock and detects v5 overshoot. Its frame stub sets time exactly to the predicted boundary; it cannot detect advancement beyond that prediction.

     The fixed 50 ms grid reproduces the failure mechanism, rather than the recorded sequence: the real samples have variable spacing, and the old-loop test does not reproduce the recorded **617.26434 ms** endpoint. Its proximity assertion permits **75 ms**, despite the “one frame” wording.

   - **V8 freeze, versions and fake runs — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** artifacts are consistent. Six fake launches report `ok:true`, `valid:false`, with operation counts **436/324/30/30/29/23**. Real proof using fake identity is refused with `identity mode fake != real`. Executions were not repeated.

   - **V7 corrections 1–3 — DONE:** registration forwarding, controlled hook/recorder coverage and regenerated artifacts remain present and unchanged by the timing correction.

   - **Historical numbered result items 1–2 — CONFIRMED:** accepted passive sampling/getter separation and core construction remain unchanged. Display preparation, waits and installation order retain the previously reviewed behavior.

   - **Historical items 3–5 — CONFIRMED with historical qualifications:** their old versions/counts describe earlier stages. “No emulator run yet” is superseded by the v8 account. The proposed new run remains contingent on this review’s corrections and a new run-only brief.

   - **Preserved Grok report items 1–12 — CONFIRMED / SUPPORTED-NOT-INDEPENDENT:** retained records support the command, failure, missing completion fields, secondary exit-check problems and stop. Shell duration and assertions about complete command history remain reported evidence. The 346 non-plan rows comprise **344 planned operations and two writer summaries**, including the failing operation.

5. **Contradictions with established findings**:

   The complete screenshot-time prediction is not established against the advancing paths expressly retained in **T13c decision, accepted finding 4**, and **T13c review §4, findings 6.2 and 6.11**.

   No regression against the accepted passive-sampling or getter-separation findings was identified. The failed identity does not supersede T13b’s accepted core proof or establish display acceptance.

6. **Alternative explanations** not excluded by the evidence.

   Native scheduling, display waits or post-idle processing may add time beyond the predicted boundary. The retained samples do not isolate their individual contributions.

   Partial success cannot establish complete refresh coverage, the remaining display sessions, identity sealing or reproduction. Fake and controlled success cannot establish real timing or determinism.

7. **Scope and safety:** This review made no writes and ran no tests, launcher, freeze maker or OM-Emu. Inspection used PowerShell reads, comparisons, parsing and hashing. An attempted read-only Python inspection could not start because `python` was unavailable.

   Reviewed destinations remain under `work/`. No new emulator modification, installable-image construction or hardware recommendation was identified. Inherited image construction remains in-memory and emulator-only.

8. **Required corrections** (numbered, minimal) and **optional improvements**.

   Required corrections:

   1. **Close the screenshot-time prediction gap.** Account for advancement inside the pinned `frame('boundary')` path, or establish an applicable invariant that bounds its actual return time. Add a regression where boundary advancement returns later than `next_boundary()` predicts. Preserve actual timestamps and the strict deadline relation; do not discard late samples to obtain a pass.
   2. **Regenerate affected evidence.** Version the correction and refresh tests, fingerprints, freeze, manifest and external digest. Describe the controlled test as reproducing the overshoot mechanism unless it reproduces the retained timing sequence.

   Optional improvements: distinguish planned operations from writer summaries; tighten the proximity assertion to its stated bound; mark inherited pre-run narrative explicitly historical.