# Readers of the working-copy cells while MODE is 1

Addresses are firmware addresses. Decimal values in the traces convert as setter entry `1611019313 = 0x60063431`, setter return `1614911614 = 0x6041987E`, compare-load `1611019537 = 0x60063511`, store `1611019545 = 0x60063519`, alias store `1611019547 = 0x6006351B`, getter entry `1611019136 = 0x60063380`, getter return `1614914050 = 0x6041A202`, getter load `1611020888 = 0x60063A58`.

## Which pose writes which index

MODE is 1. The setter is `0x60063431` and its caller return is `0x6041987E`. The call site immediately before that return is `dd ba 9b c4 ff f0 28` at `0x60419877`. The getter is `0x60063380` and its caller return is `0x6041A202`. The call site immediately before that return is `dd 85 91 c4 ff c0 0c` at `0x6041A1FB`.

| Pose | Pose word | Bank | Index written by the move | Observed operation |
| --- | ---: | ---: | --- | --- |
| Landscape | 1 | 0 | `0x8b54[1338]` | `pas-e-open-down` 526→409, `pas-e-up-down` 409→292 (`obs-v14-p-a-save/calls.jsonl` lines 10–13). `zcand` up-down writes 409, 292, 175, 58 on z0–z3. |
| EXIF 6 | 2 | 4 | `0x8b54[1648]` | `pas-p-up-down` 526→409 (calls.jsonl lines 17–18). |
| EXIF 8 | 4 | 2 | `0x8b54[1646]` | `pas-x8-open-down` 526→409, `pas-x8-down-down` 409→526 (calls.jsonl lines 25–28). |
| Landscape zone dial | 1 | 0 | `0x8b54[163]`, then `[240]` | `zcand` dials. `163` goes 2→3→5→10→0→1. `240` goes 2→3→5→10, stays 10 across the z4 dial, then 10→1 on the z5 dial. |

The same setter and the same return address serve all five indexes. The getter of the index just stored runs on the same operation and returns the new value.

`candidate` also writes `1338` through this setter while MODE is 0, on `candidate-n-open-down` (292→409) and `candidate-n-up-down` (409→292) (`obs-v14-candidate/calls.jsonl` lines 22–25). `p-a-save` has no MODE 0 setter of these cells. No session writes `163` or `240` while MODE is 0.

## The read that sees the carried cursor

On the move, before the store, the setter body loads the old dword:

```103:108:ref/tasks/T9b-afon-display-coordinate-path/run-20261119-153249/work/out/disasm-setter-b1.txt
60063511	76	mov (A2),D1
60063512	f19d	cmp A3,D1
60063514	c905	bne 0x60063519
60063516	dff014	ret [d2,d3,a2,a3],0x14
60063519	f01e	mov A3,(A2)
6006351b	f3f8	mov A3,(D2,A0)
```

`0x60063511` bytes `76` (`STATIC`, image offset `0x60063511 - 0x60021020`). The load compares the cell (`D1`) with the new value already in `A3`. If they differ, `0x60063519` stores `A3` and `0x6006351B` stores the uncached alias.

Observed on `zcand-z0-up-down`, MODE 1 (`obs-v14-zcand/hits.jsonl` lines 16–18): read `1338` value 526 at pc `0x60063511`, then write 409 at `0x60063519` and the alias at `0x6006351B`. The same pc reads `163` and `240` on the dial (`hits.jsonl` lines 24 and 30): old zone 2, then the store of the new zone.

The new position is the setter argument. z1–z3 in v15 still stored 409, 292, 175 and 58 while the cell at the setter call was the restored 526 (`obs-v15-zcand/calls.jsonl` lines 12, 24, 36). Those up-key results do not come from the cell. The cell is the value the setter compares, and the value a later step publishes when it does not store a new position.

## The getter read-back

After the store, getter `0x60063380` loads the cell:

```160:162:ref/tasks/T9b-afon-display-coordinate-path/run-20261119-153249/work/out/disasm-reader-b1.txt
60063a56	1e	exthu D2
60063a57	56	asl2 D2
60063a58	f308	mov (D2,A0),D0
```

`0x60063A58` bytes `f3 08`. On `zcand-z0-up-down` this load reads 409, the value just stored (`hits.jsonl` line 19), and the getter returns to `0x6041A202`.

The same getter reads `1338` on `zcand-z4-dial` when there is no setter of `1338`. In v14 it returns 58. In v15 it returns 526 (`obs-v15-zcand/calls.jsonl` line 49). That is the MODE 1 read present on the operation where v15's bank-0 mirror position changes from 58 to 526 (`obs-v15-zcand/ops.jsonl` lines 79–80).

Getters of `1646` and `1648` also run during the landscape editor. Their setter stores in `zcand` are the single boot store of 526. The pose's own index is the one the move writes.

## Boot, MODE 255

Before the drive loop, `0x60062E60` writes 0 to all five cells (`obs-v14-zcand/hits.jsonl` lines 1–5). The instruction is `63`, `mov D0,(A3)` (`ref/tasks/T2-cell-ownership/run-20261117-211410/work/out/listings-5b82.txt` line 788). The setter store `0x60063519` then writes 2 into `163` and `240` and 526 into `1338`, `1646` and `1648`, both aliases (`hits.jsonl` lines 6–15). Getters of these indexes during `*-lever` and `*-focus-289` are MODE 255 and return to `0x6041A202`.

A further read of each cell, pc `0x6006143A` bytes `f0 64`, is counted twice per cell in v14 `zcand` and is absent from the MODE 1 hit log, so it runs while MODE is not 1. The same encoding is listed as `movhu (A0),D1` at `ref/tasks/T9d-afon-display-size-inputs/run-20261119-202459/work/out/disasm-producer-r2.txt` line 108. It is not the editor's initializing read.
