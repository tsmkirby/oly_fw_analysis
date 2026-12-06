# T45 review brief (Codex Sol, read-only): the third v29 code review

Your T44 review rejected the v29 harness (`ref/tasks/T44-v29-code-recheck/run-*-review/review.md`). The T44 decision
lists the work items W6–W8. Review the corrected build (`ref/tasks/T30-v29-harness/v29/build/`), `PLAN.md` with its new
"Route and fixture amendments" section, and the development evidence (`dev/v29-d30` to `d32`), against your T44
corrections and the T15 bar.

**A. The code:**
1. Is each of your T44 corrections resolved, and would any remaining gap block an acceptance run?
   - **A1, structure.**
     - Plan dependency closure in `validatePlans`.
     - `v29-persist` with `p-k2-save`.
     - Mode-aware commit coverage.
     - The real-only selection from `plan_v16.realOnlyPlan`. A plan whose other sessions are only control dependencies
       counts as real-only.
   - **A2, witnesses.**
     - Consumer byte +9 from `0x1e01`, and the pre-move mirror.
     - Edge start readbacks, and matched edge arms for every zone.
     - `standardZone` readbacks.
     - The R5 K2 holds arm and the orphan pair.
     - The R7 `liveMatch` first delta, with the other banks unchanged.
     - The R8 EVF texts in `uiMatch`, and the sealed page title band.
     - The R10 literal version 3, link false, and the seed-mirror load.
     - The R12 decisive producer pair, and the control's own publication in `s1Std`.
     - The R13 extras exact in order.
   - **A3, evidence rules.**
     - `cells` shapes.
     - Exact link-cache sequences.
     - `bankMatch` publication.
     - `stored` requires the hook's afon-store record.
     - The chooser on screen.
     - The gate commit refusal test.
2. Are the amendments in the new PLAN section acceptable? They cover R2, R5, R9, R10 (the fixture choice) and R8 (the
   baseline).
3. Is there any new defect in the changed code?

**B. Grok's re-check** (`work/result.md`, `work/out/*`): the replay, the runs and the static findings follow from the
outputs.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
