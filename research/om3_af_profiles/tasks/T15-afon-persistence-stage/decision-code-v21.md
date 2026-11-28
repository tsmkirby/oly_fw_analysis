# T15 code decision (Opus): v21

**ACCEPT-CODE-WITH-CHANGES** (`run-20261128-161100-review`, gpt-6.2-sol, model verified). v21 implements the owner's decision
(`tasks/T15f-reset-effect-control/decision-owner.md`): the reset keeps the AF-ON profile.

**Sol's required corrections. Both are applied in v22, the single correction round for this review.**
1. **The reset witness before `Yes`.**
   - **The defect.** v21 took the witness's value before the reset from `pao-rs-home`. A navigation step between
     there and `Yes` that restored the witness would have satisfied the relation.
   - **The v22 fix** (`plan_v11`, `relations_t15_v8`):
     - the witness is taken from `pao-rs-row`, immediately before the `Yes` walk;
     - the profile baseline stays at `pao-rs-home`;
     - the fake fault `resetEarly` is the negative case.
   - **The optional item.** v22 also requires complete snapshots: 16 cells and a 71-byte mirror.
2. **The run brief.** It is reissued for run 6 with the `launch_v22` commands, tags `t15r6-*` and the v22 freeze
   `3956eec4932dd7bbe30fd7f30c81c613003adc2632ca435ff9a792476f179659`. It takes effect only if v22 is accepted.

**v22 is in Sol's re-review** (round 14).
