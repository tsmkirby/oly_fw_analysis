# T15 run 4 decision (Opus)

**CLOSED-PARTIAL.** Run 4 (`run-20261128-093349`, Grok, v19, freeze `9d7de0f6…09b6`, tags `t15r4-*`) stopped in the
identity process in `p-a-open` at `pao-rs-row`:
`walk: no row matches ^Initialize All Settings$` (`active: true`; 763 operations executed). The other six processes
were not started, as the brief requires. Of the log's 775 rows, 773 passed.

**What passed** (`OBSERVED-EMU`, `work/out/t15r4-identity/log.jsonl`):
- **Everything run 3 passed.** That is the core and display sessions with their refresh checks, and the four
  persistence sessions before `p-a-open`, including `p-a-save`'s full M comparison with K2.
- **The whole C1 sequence of `p-a-open`, with the T15d witness** `0x8b54[163]` (`pao-c1-v1` through
  `pao-c1-after-recall`, `pao-c1-home`, and the C1 presses). Recall restored 5 after the change to 10, and the cells
  and mirror were unchanged after Assign, after Recall and at home. The run-3 failure is fixed.
- **The reset steps up to the failure:** `pao-rs-home`, `pao-rs-menu` and `pao-rs-seek`.

**Cause** (`STATIC`, `INFERRED` for this run).
- **The plan.** `plan_v8` `resetOps` seeks until a `Reset/Initialize` row is visible, then walks to
  `Initialize All Settings` on the same screen.
- **T8c's accepted reset path.** `tasks/T8c-afon-bank-and-init-reconcile/run-20261119-163743/work/scripts/
  observe_q2b.mjs` lines 190–230 and `decision.md` §Initialization. The path commits the `Reset/Initialize Settings`
  row first, which opens its page, then chooses `Initialize All Settings`, then `Yes`.
- **The gap.** The plan has no step that enters the `Reset/Initialize Settings` page.
- **Why it went unseen.** The fake's flat toy menu shows every row at once. No earlier run reached the reset: runs 1
  and 2 stopped before `p-a-open`, and run 3 stopped in its C1 sequence.

**Decision.** This is a plan defect, established from the accepted T8c path, so no trace is needed. The fix is T15 v20:
- `resetOps` gains `<p>-rs-enter`, which walks the `Reset/Initialize Settings` row after the seek;
- the fake's toy menu shows `Initialize All Settings` only after that row is entered, so the fake catches a missing
  entry.

The reset relations are unchanged. Then a Sol code review, then run 5.
