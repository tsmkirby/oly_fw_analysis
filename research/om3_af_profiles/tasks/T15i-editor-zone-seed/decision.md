# T15i decision (Opus)

**CLOSED-PARTIAL.** Sol's verdict was **REJECT** (`run-20261129-001827-review`, gpt-6.2-sol, model verified; Grok run `run-20261128-230930`). The
first launch, `run-20261128-221110`, was interrupted for low memory before any work and is not counted.

**Why it was rejected.** Start 02 was not the strict no-hooks control the brief asked for:
- it had no overlay and no AF-ON or T3a hooks;
- but it still installed the six pose (accelerometer) hooks of `attachPose` (`real_v21.mjs` 140–143, 280–281;
  `pose.mjs` 83–100), and the `0x120b` override was active.

**What is kept** (Sol: CONFIRMED). These are recorded with Sol's scope limits.
- **The candidate-image control** without the combined hook. The custom zone gives the working-copy pair
  `[163]`/`[240]` = 6/6. Up then Down moves the position 58 → 19 → 58 and keeps zone 6 and kind 7.
- **The observed correspondence.** At the sampled points, `[163]` follows live `0x99a1[0]` and `[240]` follows live
  `0x90d1[0]`, including the z4 split 0/10. This is `OBSERVED-EMU` for this walk only. The general mapping is
  `INFERRED`.
- **The hooked carry trace.** At `pbs-exit-enter` the carry is 1/1 while the mirror's zone is 6.
- **The trial.** It ran in a clean session, writing 6/6 to both aliases after `seedWork`.
  - By Up's down edge, both cells were 1 again.
  - The mirror took zone 1, kind 0 and 1 × 1, and Down moved it to 175.
  - The stored record is the run-7 record.
- **So the stale carry is not, by itself, the cause.** The T15h trigger hypothesis is withdrawn.

**Corrections** (Sol 1–3). They are recorded here, not re-run.
1. Start 02 is a base-image control with the pose hooks and the `0x120b` override active. The strict no-hooks control
   is outstanding.
2. The mapping is limited as described above. The custom `6/6` is a reference value. It is not fixture B's mirror
   byte (`aux90d1` = 1) or the hooked entry's live save byte (2). The mirror comparison covers only the retained profile
   fields.
3. The `*-shell.txt` files for starts 02–04 are reconstructions. **The launching-shell transcripts are absent**,
   again.

**The next lead** (`STATIC`, Opus).
- **Profile B's mirror was built without `0x90d1`.** It was written by the plan's `custom-mirror-*` set operations
  (`plan_v13.mjs` `pairOps` and `PAIRS`). They cover `0x99a1`, `0x84d1`, `0x1dd1` (twice), `0x88b2`, `0x5962`,
  `0x9a41` and `0x1df1`, but not `0x90d1`.
- **So the mirror's saved area type is stale.** `0x90d1[0]` is left at 1 from z5. In the custom-zone controls it is
  6.
- **Why it matters.** In MODE 1, the hook's getter answers `0x90d1` from the mirror (`LAYOUT` offset `0x24`).
- **What may follow (`INFERRED`).** The direct editor may read the saved area type 1 on Up and fall back to that
  single target. If so, the defect is in how the plan constructs profile B, not in the hook.

**Decision.** Open **T15j**, a different approach:
- the getter and setter traffic on the Up edge, hooked and in the controls;
- a trial with the mirror's `0x90d1` set as in the custom-zone control;
- the feasibility of a strict no-hooks control.
