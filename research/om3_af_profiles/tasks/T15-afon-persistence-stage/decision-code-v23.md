# T15 code decision (Opus): v23

**ACCEPT-CODE-WITH-CHANGES** (`run-20261128-190605-review`, gpt-6.2-sol, model verified).
- **What was confirmed.** The bounded `2.AF` title seek, and the plan's five save sequences, the gate, the real and
  fake adapters, the cascade and the run-7 brief, for the frozen plan.
- **What was not.** Sol found a validation gap:
  - the validator accepted a `seekTitle` with `key: 'ok'`, an empty title, a bound outside 0–40, or negative or
    non-finite waits;
  - the gate's commit-presence check applies only to `action: 'key'`.

  So a malformed seek could have delivered OK edges without that check.

**Sol's required correction. It is applied in v24, the single correction round for this review.**
1. **The fix** (`plan_v13` `seekTitleProblems`, `gate_v14`).
   - **The rule.** A `seekTitle` must have:
     - the key Left;
     - a nonempty title;
     - an integer bound from 0 through 40;
     - finite, nonnegative waits.
   - **Where it is enforced.** In the validator, and in the gate before capture and delivery.
   - **The tests.** Negative tests cover an OK seek and the invalid values. An OK seek is refused before any edge.
   - **The records.** The validation records and the freeze (`4171fbc5ddf7971bceeca582da3e75764765d07555dff8a84dd1c5d32ce7545c`) are regenerated. The seven run-7 commands are
     bound to that pin.

**Sol's notes for run 7.** These are alternative explanations, not corrections.
- Screen reads can advance emulator time to a frame boundary.
- v23 delivers the seek's edges inside one gate operation, where the T15g trial used one operation per edge.
- So the fresh 20-pair stop and the composed path still need confirmation in the real run.
- An M comparison failure could reflect stock menu memory. The comparison stays strict.

**v24 is in Sol's re-review** (round 16).
