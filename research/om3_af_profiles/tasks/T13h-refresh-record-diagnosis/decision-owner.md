# Owner decision on getter calls outside a refresh window (2026-11-24)

**The question as put to the owner.** During the twelve seed-a edges the firmware called the settings getter 40,305
times outside the screen-refresh function. Every one of those calls had a return, and 114 of them read the AF
target/display keys `0x1dd1`, `0x1e01` and `0x1e71`. The recorder rule fails any getter call outside a refresh
window without a declared category, so no real display session can pass. The null returns are a separate harness
defect and are fixed regardless. The options put to the owner were:
1. record these calls under a category without failing;
2. keep the rule strict;
3. stay strict for the AF target/display keys only, which would still fail on firmware reads the harness doesn't
   control.

**Owner's answer: "Record, don't fail".**
- Getter calls during the edges outside a refresh window are kept under the declared category `frame` and listed in
  the result, including the AF target/display reads. They do not fail the run.
- These still fail:
  - an unclosed or unstamped refresh window;
  - a missing return on any recorded getter call or substitution;
  - an uncategorised (orphan) call;
  - a refused return hook;
  - an invalid sample.
- The stock K1 display session's record will show whether unmodified firmware makes the same out-of-window reads.
