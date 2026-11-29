# T15 code decision (Opus): v26

**ACCEPT-CODE** (`run-20261129-081004-review`, gpt-6.2-sol, model verified, round 18). No required corrections.

**What Sol confirmed.**
- **The run-8 diagnosis.** Sol decoded `M` from the K2, B and A save documents itself. The seven extra bytes are the
  five bank-0 live cells: K2 and A hold 1, 526, 3, 526, 2, and B holds 0, 58, 7, 58, 6. `E` is identical, and the
  `M` lengths match. The plan's own `pbs-custom-live-*` writes explain the differences, and the records support no
  more likely cause.
- **The plan.** `plan_v15` adds exactly the ten ops in the stated positions. Each restore reads its own key and index
  from `pk2-presave`. K2 is the right source, because its unedited shooting settings define the save control; a
  snapshot of B's own starting state would need a separate equality check against K2.
- **The guards.** `pbs-live` compares all captured slots and the full size record. `pbs-restored` checks the
  unnamed cells against `encode(fixture B)` and checks the recorded store.
- **The rest.**
  - `exec_v20` and the validator.
  - The cascade. `afon_hooks_v14`, `relations_t15_v9`, the store comparison and `storedFixture` B are byte-identical
    to v25.
  - The tests (129/129), the fake launches, the refused real launch, every hash, and the run-9 brief (exactly seven
    `launch_v26` commands, `t15r9-*`, this freeze).

**Sol's notes for run 9.** These are alternative explanations, not corrections.
- **Cells outside the slots.** A native setter could change a working-copy cell outside the slots, even if
  `pbs-live` passes. The final store comparison and `p-b-open` check the persisted result.
- **What `pbs-restored` cannot see.** A redundant store of identical bytes would pass it.

**Optional improvement (not adopted).** An executor test where the recorded K2 `k5962[0]` and `k88b2[0]` differ.
Not adopted: the plan test already pins each restore's own cell name, and the executor reads the cell it is given.

**Run 9 is approved.** It is the seven `launch_v26` processes in `brief.md` (run-only stage, run 9), with tags
`t15r9-*` and freeze `662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757`.
