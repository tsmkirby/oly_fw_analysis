# T15 code decision (Opus): v22

Code ACCEPTED: v22 (`run-20261128-162229-review`, gpt-6.2-sol, model verified, ACCEPT-CODE, no required corrections). Sol checked both v21
corrections:
- the reset witness is taken immediately before `Yes` (`pao-rs-row`);
- the snapshots must be complete;
- the `resetEarly` negative fails as intended;
- the run-6 brief.

- **What v22 implements.** The owner's decision that the factory reset keeps the AF-ON profile
  (`tasks/T15f-reset-effect-control/decision-owner.md`). After `Yes`, `resetKept` requires two things:
  - the profile cells and the mirror are unchanged;
  - the reset ran: the C1 witness `0x8b54[163]` is back at its fresh value.
  `p-a-reopen` expects profile A.
- **Unchanged.** The hook (`afon_hooks_v13`) and `expect_v3`.
- **Freeze.** `3956eec4932dd7bbe30fd7f30c81c613003adc2632ca435ff9a792476f179659` (657 files).

Next: run 6, the seven processes on `launch_v22`, tags `t15r6-*`, authorized in `brief.md`.
