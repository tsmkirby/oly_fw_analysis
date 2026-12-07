# T50 decision (Opus)

**Verdict: CLOSED. ACCEPT-WITH-CORRECTIONS. The v29 emulator acceptance is accepted: the run meets all five acceptance
conditions in `PLAN.md`.** Date: 2026-12-06.

Run `run-20261206-182333` was reviewed in `run-20261206-200902-review` (gpt-6.2-sol, model verified). No harness rerun is required.

## Accepted evidence

- **Build.** Replay 17/17, assembled as the sealed harness plus 17 modules (0 changed), `test_v30` 21/21.
- **Freeze.** `2b63bed87f34b7b5a2c6a8939f4395616b8600786bde6542697c55332ff49139`.
- **Real identity `t50-identity`.** 3825/3825 operations executed; 9482 relations, 0 failed; the 436-row run-4
  regression is equal.
- **The 15 real reproductions** (six T15 plans, nine v29 plans) are valid against that freeze and identity.
- **`V29_BOUNDARIES`** is exact and in order in all ten completions that run a v29 session.

## Report corrections (recorded here; run files are not edited)

1. **`result.md` §§3 and 12** should disclose:
   - the denied agent CLI PATH update and the three reconnect attempts;
   - the 38 planned capture-only skips;
   - that the three expected unit-test refusals were refusals in tests, not in acceptance launches.
2. **Manifest.**
   - Its command history omits the failed pin-check attempt and its `TypeError`.
   - The helper's Git executable identity was not captured, so the completeness claim is qualified accordingly.
3. **Finding 5** conflates `identity.json` and `identity.seal.json`. The 26,322,941-byte digest must be attributed to
   the file it describes before it is cited.

## What remains

These are left for the **owner hardware stage**, which needs the owner's explicit approval:
- OPEN R4: the `0x2c` cases;
- OPEN R7: the direct editor entered from the menu before any free arrow;
- Subject Detect Human with the active T33 skip (an OM-Emu CPU3 BOUNDARY).

No hardware operation is authorised by this decision.
