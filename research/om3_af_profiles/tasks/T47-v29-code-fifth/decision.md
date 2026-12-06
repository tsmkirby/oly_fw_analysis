# T47 decision (Opus)

**Verdict: CLOSED. Code (A) REJECT; Grok's re-check (B) ACCEPT-WITH-CORRECTIONS. The corrections are W11, done before
a sixth code review (T48).** Date: 2026-12-06.

Run `run-20261206-152923` was reviewed in `run-20261206-155603-review` (gpt-6.2-sol, model verified).

## W11

1. **The dialled K2 control starts.** Each of the five arms reads back live `0x88b2[0] = 529` after its setup and
   before the first walk arrow. The candidate comparison is kept.
2. **Positive EVF closure.** At both confirms on both arms, `closed` requires a valid frame and the EVF Auto Switch
   row visible again in the drawn texts (the confirm ops capture texts), as well as no two-box chooser. The 0 and 1
   commits are kept. `test_v30` adds negatives for an absent frame and for the row not being visible.
3. **Documents.**
   - `PLAN.md` lists the boundaries in the enforced order.
   - `SESSIONS.md` records the R5, R9, R12 and R13 requirements as implemented, the C2 seed, the producer pair and the
     R13 split.
   - Both keep the 436-row regression and the 15 real reproductions: six T15 plans and nine v29 plans.
4. **Optional, adopted.**
   - Row labels are bound only where the rows include `0x3D70`.
   - `bindRows` checks that the record ids equal the displayed row ids in order.
   - A missing-producer-count negative.

## B corrections, recorded

Findings 11, 17 and 19 and the summary should state what the closure predicate observes and list the code and document
gaps with the pending real-run evidence.
