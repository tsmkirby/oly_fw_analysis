# T49 review brief (Codex Sol, read-only): the seventh v29 code review

Your T48 review rejected the v29 harness (`ref/tasks/T48-v29-code-sixth/run-*-review/review.md`). The T48 decision
lists W12. Review the corrected build (`ref/tasks/T30-v29-harness/v29/build/`), `PLAN.md` (R5 and R9–R13 now normative
as built), `SESSIONS.md`, and the development evidence (`dev/v29-d38`, `d39`), against your T48 corrections and the T15
bar.

**A. The code:**
1. Is each of your T48 corrections resolved, and would any remaining gap block an acceptance run?
   - **A1, positive EVF closure.** At both confirms of all three EVF sessions, `closed { row, sibling }` requires:
     - the settings list's own highlight on the row (an open chooser has none);
     - the sibling row "Behavior when switched", which the chooser never shows;
     - a valid frame, no two-box chooser, and the menu.

     The 0 and 1 commits are kept. There is a direct negative for a drawn chooser with an ambiguous pick.
   - **A2, normative text.**
     - `PLAN.md` R5, R9, R10, R11, R12 and R13 state the implemented pass conditions, without the superseded ones.
     - The `SESSIONS.md` release rule distinguishes real releases from the orphan BOUNDARY.
     - The boundary order, the 436-row regression and the 15 real reproductions are kept.
   - **Optional items adopted.** The `SESSIONS.md` header, and a `bindRows` negative with the right ids in the wrong
     order.
2. Is there any new defect in the changed code?

**B. Grok's re-check** (`work/result.md`, `work/out/*`): the replay, the runs and the static findings follow from the
outputs.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
