# T47 review brief (Codex Sol, read-only): the fifth v29 code review

Your T46 review rejected the v29 harness (`ref/tasks/T46-v29-code-fourth/run-*-review/review.md`). The T46 decision
lists W10. Review the corrected build (`ref/tasks/T30-v29-harness/v29/build/`), `SESSIONS.md` (draft 3, as built),
`PLAN.md`, and the development evidence (`dev/v29-d35`, `d36`), against your T46 corrections and the T15 bar.

**A. The code:**
1. Is each of your T46 corrections resolved, and would any remaining gap block an acceptance run?
   - **A1, edge starts.**
     - The mirror zone byte and the AF-ON start (`edgeMatch` against the control's start) on every arm.
     - Small included (`v-q-edgem` against `vke-start`).
     - The control zone and start readbacks.
   - **A2, R13 rows.**
     - `q.ui.rowLabels` from the candidate's row records, with GetString texts.
     - `pair bindRows`: the extras equal the added rows' label texts in row order, then the value texts.
     - `rowLabel` asserts the returned text.
   - **A3, EVF and negatives.**
     - `uiMatch` with a drawn chooser on both arms while open.
     - On confirms (`closed: true`), the closure on both arms and the committed `0x4671[0]`, plus the `closed` kind.
     - Integer producer counts.
     - Isolated cache negatives.
     - The zero-delta `bankMatch` and move-conflicting `free` cases.
   - **A4, documents.** `SESSIONS.md` draft 3 against `PLAN.md`.
2. Is there any new defect in the changed code?

**B. Grok's re-check** (`work/result.md`, `work/out/*`): the replay, the runs and the static findings follow from the
outputs.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
