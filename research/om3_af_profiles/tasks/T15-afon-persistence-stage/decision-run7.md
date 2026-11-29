# T15 run 7 decision (Opus)

**CLOSED-PARTIAL.** Run 7 (`run-20261128-193013`, Grok, v24, freeze `4171fbc5…545c`, tags `t15r7-*`) stopped in the
identity process, in `p-b-save`, at `pbs-presave`:
- **What failed.** The stored-fixture check expects the 26-byte record in the unnamed `0x5b82` cells to equal
  `encode(fixture B)`. It got `[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]`.
- **How far it got.** Of the log's 895 rows, 894 passed. The other six processes were not started.

**What passed** (`OBSERVED-EMU`):
- **The menu save path (v23/v24).** The bounded `2.AF` title seek reached `2.AF` in 20 presses in `p-k2-save` and
  `p-a-save`, and in 25 in `p-a-open`, as T15g predicted. All twelve `*-sv-cp1`–`cp4` rows passed.
- **Profile A, end to end.** The save, the store comparison with K2, the reopen (`pao-load`), the presses in all
  three poses, C1, the reset (`resetKept`), the AF-ON press after the reset, the second save, and the reopen after
  the reset (`par-load`).
- **Profile B up to the editor exit.** The zone-candidate sequence, including `pbs-custom-flag-clear` (the mirror
  equals fixture B), and the custom-zone AF-ON press.

**What the stored record is** (`OBSERVED-EMU` by Opus, from `codec_v3.decode` of the `got` array).
- **Stored:** landscape zone 1, position 175, dimensions 1 × 1, kind 0, current 175. The EXIF 6 and EXIF 8 banks
  (zone 2, position 526) are fixture B's.
- **Fixture B:** landscape zone 6, position 58, dimensions 3 × 3, kind 7, current 58.
- **So only the landscape bank changed.** It looks like a single target rather than the custom zone.

**The cause, as far as the records go** (`STATIC` and `INFERRED`).
- **When the store happens.** `afon_hooks_v13` stores `encode(profileOf(mirror))` at the settle after an AF-ON
  editor exit. `pbs-exit-ok-up` passed its store relation (cells = the encoding of the mirror then).
- **So the mirror itself changed.** It equalled fixture B at `pbs-custom-flag-clear`. By the store it held the
  values above. Between those points the plan does `pbs-exit-enter` (the editor flag set), then Up, Down and OK in the
  direct editor.
- **What does not explain it.** The hook's `initMirror` only fills unset (`0xFF`) slots.
- **Not known.** Which step rewrote the landscape bank: the entry, Up, Down or OK. Also whether stock does the same
  from a custom zone, i.e. whether this is the stock direct editor's behaviour on a custom-zone target, a hook defect,
  or a wrong expectation in the plan. The log keeps no mirror bytes.
- **No profile A step did this.** Profile A's editor exit (`pas-enter-x8`, Up, Down, OK in EXIF 8) stored the
  expected `encode(A')`. Profile A is not a custom zone.

**Decision.** Open **T15h**, a Grok emulator trace of the profile B editor exit, with the mirror and cells per step and
a stock control, reviewed by Sol. Then either a plan or hook change (Opus, code review) and run 8, or, if the stock
behaviour makes the expectation itself the question, an owner decision.
