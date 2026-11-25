# T15 run 2 decision (Opus)

**CLOSED-PARTIAL.** Run 2 (`run-20261125-172132`, Grok, v15, freeze `f5952a72…0725`, tags `t15r2-*`) stopped in the identity process
in the accepted core session `zcand` at `zcand-z5-af-down`, before any display or persistence session:
`relation target [ref:zk1e:z5:s1-down:target] {"got":[14,2,0,0,1,0,1,0,0,0],"want":[58,0,0,0,1,0,1,0,0,0]}`.
The other six processes were not started, as the brief requires. 303 of 304 operation rows passed.

**Cause (`OBSERVED-EMU` from `work/out/t15r2-identity/session-zcand.jsonl`; the mechanism is `INFERRED`).**
- **What the restore did.** `zcand` opens the AF-ON editor six times. v15's `work-restore` rows show the editor
  leaving `0x8b54[1338]` at 409, 292, 175 and 58 on successive exits. Each time the restore reset it to the entry
  value 526.
- **Why that broke the next edit.** In the accepted runs (run 4, and v14 run 1), the cell kept the last AF-ON editor
  position. The next editor session therefore started from it. With the reset, the key sequence started from 526 and
  ended at position 14, not 58.
- **What the cell is.** `0x8b54[1338]` is not only a leaked stock setting. The AF-ON editor uses it as its cursor
  memory between sessions.
- **More changing indexes.** The rows also report working-copy indexes 163 and 240 changing across the zone sequence
  (2→3→5→10→0→1). They are not restored, and their identity is unknown.

**Decision.** v15 was the different approach after T15's correction round. It failed, so T15 closes partial again.
The next approach is **T15c**: a Grok emulator trace, reviewed by Sol. It finds how the editor initializes from
these cells at entry, and whether seeding them from the AF-ON mirror at entry, with the stock values restored at
exit, reproduces the accepted sessions. No harness change before T15c is decided.
