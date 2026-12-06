# T48 decision (Opus)

**Verdict: CLOSED. Code (A) REJECT; Grok's re-check (B) ACCEPT-WITH-CORRECTIONS. The corrections are W12, done before
a seventh code review (T49).** Date: 2026-12-06.

Run `run-20261206-163845` was reviewed in `run-20261206-170123-review` (gpt-6.2-sol, model verified).

**Sol: resolved.** The five K2 start assertions. The documents preserve the acceptance bar.

## W12

1. **EVF closure, positive.** "EVF Auto Switch" is both the chooser title and the settings row, so the text alone is
   ambiguous. `closed` now requires the settings list's own observation:
   - the list highlight (`after.highlight`, which an open chooser does not have) is the row;
   - a sibling row that the chooser never shows ("Behavior when switched") is in the drawn texts;
   - a valid frame, `pick` null, and the menu screen.

   This applies at both confirms of `v-k-evf`, `v-p-row` and `v-p-row-map`. The literal 0/1 commits are kept. A direct
   negative covers a drawn chooser with an ambiguous pick.
2. **Normative text.**
   - `PLAN.md` §§R5, R9, R12 and R13 are rewritten to the implemented pass conditions.
   - The `SESSIONS.md` release rule is qualified: real releases need the release code; an orphan release needs its
     absence, as a BOUNDARY.
   - The boundary order, the 436-row regression and the 15 real reproductions are kept.
3. **Optional, adopted.** The `SESSIONS.md` header references W11 and W12, and a direct `bindRows` negative uses the
   same ids in the wrong order.

## B corrections, recorded

Finding 19 and the summary should name the EVF false-pass path and the conflicting requirements as pre-run
corrections.
