# T46 review brief (Codex Sol, read-only): the fourth v29 code review

Your T45 review rejected the v29 harness (`ref/tasks/T45-v29-code-third/run-*-review/review.md`). The T45 decision lists
W9. Review the corrected build (`ref/tasks/T30-v29-harness/v29/build/`), `PLAN.md` (R12 and R13 additions, and the new
"Acceptance conditions" section) and the development evidence (`dev/v29-d33`, `d34`), against your T45 corrections and
the T15 bar.

**A. The code:**
1. Is each of your T45 corrections resolved, and would any remaining gap block an acceptance run?
   - **A1.** The launcher's refusal from `plan_v16.realOnlyPlan`, with no literal, tested on `v29-persist` through the
     actual refusal path.
   - **A2.**
     - The control edge-zone readbacks.
     - The native release witness (an observe-only probe at the sendEvent wrapper entry `0x610c7fa9`).
     - The post-skip `freeDelta`.
     - The R7 write orders (an observe-only probe at the setter's second instruction `0x60063432`; the hook owns the
       entry).
     - `rowLabel`.
     - The EVF string-read success.
     - The zero-delta `bankMatch` and the `free` conflict refusals.
   - **A3.** The documents: the routes, the fixture, the producer pair, the R13 split, and the acceptance conditions.
2. **The new R5 orphan BOUNDARY** (`d33`). OM-Emu's `PlaySession.key` skips an edge whose key is already in that state,
   so an orphan release posts nothing. The check now records that nothing reached the wrapper. Is that disposition
   acceptable?
3. Is there any new defect in the changed code?

**B. Grok's re-check** (`work/result.md`, `work/out/*`): the replay, the runs and the static findings follow from the
outputs.

Rules: read-only; do not run anything. Verdict in the structure of `templates\review.md`: ACCEPT,
ACCEPT-WITH-CORRECTIONS (numbered), or REJECT, for A and for B.
