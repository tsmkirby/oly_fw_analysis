# T15 run 3 decision (Opus)

**CLOSED-PARTIAL.** Run 3 (`run-20261127-101437`, Grok, v17 with `test_v18`, freeze `54266d1a…76e3`, tags `t15r3-*`)
stopped in the identity process in `p-a-open` at `pao-c1-recall-ok`. The relation was `slot`: `0x99a1[0]` read back
2, where its source is `literal:99a1[0]=5 (readback)`. The other six processes were not started, as the brief
requires. The log has 764 rows.

**What passed** (`OBSERVED-EMU`, `work/out/t15r3-identity/log.jsonl`):
- **The core and display sessions.** Every operation of the five core sessions (including `zcand`, where run 2
  failed) and of the four display sessions. The four display refresh checks passed too. The run-4 regression
  comparison runs only at the end of the identity plan, so it was not reached.
- **The four persistence sessions before `p-a-open`.** The session checks of `p-k1e-x8`, `p-k2-save`, `p-fresh` and
  `p-a-save` passed. `p-a-save`'s include its full M comparison with the K2 control. So the run-1 leak at offsets
  210188 and 211428 is gone with hook v13 (`INFERRED` from the passing check: the log keeps byte differences only on
  failure).
- **`p-a-open` up to the failure**, including `pao-load` and the C1 checks through `pao-c1-recall`:
  - `pao-c1-v1` read back 5 and `pao-c1-v2` read back 10;
  - `pao-c1-after-assign` found the cells and the mirror unchanged.

**The failure (`INFERRED`, to be traced).**
- **The witness.** The C1 witness is set with a direct setter call (`0x99a1[0]` = 5, then 10), while MODE is 0.
  T15c identified `0x99a1[0]` as the live key of working-copy index 163 (`MODE_AF_AREA_TYPE`).
- **What Recall did.** It brought back 2, the stock value, not the 5 set before Assign.
- **The likely reading.** C1 Assign may save from the `0x8b54` settings table, which the direct live-key setter call
  does not update.
- **Why the AF-ON fix is not the suspect.** `p-a-open` has no AF-ON editor entry, so the v12/v13 seed and restore did
  not run there.
- **The open question.** The C1 check may not be a valid witness for the stock firmware either. There is no stock
  control session for C1.

**Decision.** The next step is **T15d**: a Grok emulator trace, reviewed by Sol. It finds:
- what C1 Assign reads and what Recall writes for the witness;
- whether a stock-only C1 sequence gives the same result;
- what a valid C1 witness would be.

No harness change before T15d is decided. Any change to the C1 relation that weakens what it checks goes to the owner.
