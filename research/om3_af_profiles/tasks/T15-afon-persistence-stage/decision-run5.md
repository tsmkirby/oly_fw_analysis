# T15 run 5 decision (Opus)

**CLOSED-PARTIAL.** Run 5 (`run-20261128-103646`, Grok, v20, freeze `e969f4f1…226a`, tags `t15r5-*`) stopped in the
identity process in `p-a-open` at `pao-rs-yes`. The relation was
`cells [literal:all 16 cells zero after Initialize All Settings (T10)]`. It got
`[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`: profile A's stored
record, unchanged, with named cells 5, 12 and 13 still `0x0c80`. The other six processes were not started. Of the
log's 777 rows, 775 passed.

**What passed** (`OBSERVED-EMU`):
- **Everything run 4 passed.** That includes the full C1 sequence with the T15d witness.
- **The new `pao-rs-enter`, and `pao-rs-row`.** The run-4 reset-entry defect is fixed.

**Why this is not a fix yet** (`STATIC` and `INFERRED`).
- **Where the expectation comes from.** The relation's literal comes from T10's static finding that
  `FUN_6006398b` zeroes the whole key on reset
  (`tasks/T10-afon-profile-storage-5b82/run-20261119-163743/work/result.md`, line 8). T10's emulator attempt never
  reached the reset confirmation (same file, line 62), so the zeroing has never been observed.
- **T8c's reset run.** T8c waited 1,500 ms after `Yes` (`observe_q2b.mjs`). The plan waits 800 ms and then judges.
- **What the log does not show.** The compact log keeps no slots or texts on passing rows, so the record cannot show
  whether the reset ran at all.
- **The open possibilities:**
  - the reset had not completed when the check ran;
  - another confirmation is needed;
  - this reset does not zero `0x5b82`;
  - something rewrote the cells.

**Decision.** The next step is **T15e**: a Grok emulator trace, reviewed by Sol. It covers what `Initialize All
Settings → Yes` does to `0x5b82`, its timing and screens, and a stock control.
- **If the reset zeroes the key, but later or after another step,** the plan's timing or steps are fixed (Opus, code
  review).
- **If the stock reset does not zero `0x5b82`,** then the requirement that a factory reset clears the AF-ON profile
  is a design question for the owner.
