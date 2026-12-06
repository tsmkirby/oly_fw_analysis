# T44 review brief (Codex Sol, read-only): the second v29 code review

Your T43 review rejected the v29 harness (`ref/tasks/T43-v29-code-check/run-*-review/review.md`). The T43 decision lists
the work items W1–W5. Review the corrected build (`ref/tasks/T30-v29-harness/v29/build/`, including `BUILD.md` and
`diffs/`) against your T43 corrections, `PLAN.md` as amended, and the T15 bar.

**A. The code:**
1. Is each of your T43 corrections A1–A4 resolved? For each, name any remaining gap and say whether it would block an
   acceptance run.
   - **A1, entry points.** Mode-aware operations, real-only refusals, and the capture and fake paths exercised.
   - **A2, witnesses.**
     - R1–R6:
       - start readbacks;
       - the full consumer from the T42 layout;
       - the exact standard publication;
       - the matched edge pair;
       - the Small-to-Mid transition.
     - R7: the K2 arm, with the working-copy difference converging at the next native commit.
     - R8/R14: the full texts, the matched stock EVF route, and the K2 page comparison.
     - R9–R11:
       - `linkSet created`;
       - the factory mirror;
       - the planted readback;
       - the store compare. That compare required removing the direct standard setup; see dev `v29-d26`/`d27`.
     - R12: the producer before and after, and S1 as the standard publication offset by the intended move.
     - R13: exact, ordered extras.
     - Completion boundaries.
   - **A3, malformed evidence.** The schema, exact counts, positive witnesses, the T15 store link, and the budget
     restore.
   - **A4, reproducibility.** The replay.
2. Are the amendments acceptable?
   - R7: the recorded working-copy difference, accepted because it converges.
   - R12: S1 as `s1Std` with a delta of 3.
   - R9: the restructured save session.
3. Is there any new defect in the changed code?

**B. Grok's re-check** (`work/result.md`, `work/out/*`): the replay, the runs and the static findings follow from the
outputs.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
