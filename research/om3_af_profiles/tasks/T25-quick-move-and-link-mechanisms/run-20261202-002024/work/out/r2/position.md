# Position, the standard cell, and the owner map (questions 3, 4, 6)

Run-1 `work/out/position.md` still has the ring order and the UI-map check. Two of its claims are withdrawn in `evidence-index.md`: the 14 All detents, and the use of `walk-all` as All. This file is the correction.

## S1-down, not a sample after both edges (OBSERVED-EMU, session 05)

`s1Held` samples the consumer while S1 is still down, counts entries of the writer `0x609b3c79`, and watches stores to `0xa33ca384` and the cached alias `0x633ca384` for that down only. Records: `05-stock/s1-traces.json` and `s1-seq-*.json`, `s1-c1.json`.

| stage | zone `0x99a1[0]` | kind | live `0x88b2[0]` while S1 is down | writer entries | consumer stores | consumer |
| --- | --- | --- | --- | --- | --- | --- |
| Single | 1 | 0 | 424 | 0 | 0 | `14,2,2,0,27,0,39,0,0,0` |
| Large | 10 | 3 | 307 | 0 | 0 | same |
| All | 0 | 2 | 190 | 0 | 0 | same |
| Single again | 1 | 0 | 190 | 0 | 0 | same |
| C1 | 6 | 7 | 74 | 0 | 0 | same |

The first halfword stays 526. S1 down leaves the direct screen (the held sample's screen is `shooting`) and does not enter `0x609b3c79`. The run-1 samples after both edges were the same bytes; they were not a measurement of the down. This is that measurement. The half-press writer still does not run, so the kind-2 rule that would force position 526 inside that writer was not executed.

The same down does commit UI `0x59d`. On every one of these five downs the hits are the same: working copy D0 `0x59d` D1 1, return `0x603f15a4`; cell key `0x8b54` index `0x59d`, return `0x6041987e`; then cell key `0x5a21` index 0, return `0x604193c7`. Live `0x88b2[0]` and the consumer do not change. That commit is not the target position.

C1's step cells are 1,1 (`samples.json` row `c1`). Its S1-down is the same negative result as Single.

## Single → Large → All → Single (OBSERVED-EMU, session 05)

The seek reads `0x99a1` index 0 only. Index 1 is not a stop. `sequence.json`:

| stage | dials until index 0 matched | index 1 | live after the dials | what the re-entry Up did |
| --- | --- | --- | --- | --- |
| Single | 5 | 0 | 412, then four rights to 424 | already on the direct screen |
| Large | 4 | 0 | 307 | 424 → 307, one step of −117 |
| All | 1 | 0 | 190 | 307 → 190, one step of −117 |
| Single | 1 | 0 | 190 | 190 → 190, no step |

All is one detent. Zone index 0 becomes 0. Kind becomes 2 only on that row, and returns to 0 on Single. The index is not cleared and not rescaled: 190 is the All index and the following Single index. `0x5962[0]` matches the live cell; indices 1–5 stay 526 (`seq-single` and `seq-back` in `samples.json`).

The 424 → 307 → 190 steps are the Up that re-opens the direct screen after S1 has returned to shooting. They are not a zone rescale. While the zone is All, that same Up does not move the stored index.

The run-1 ring (`03-ring/ring.json`) is the same one-index result from a single screen, without these re-entry steps and without S1. It is not replaced. It is no longer the only All observation.

## Edge clamp (STATIC and OBSERVED-EMU)

`FUN_603f42e5` (`work/out/r2/disasm.txt`):

- `cmp 0x41c,D0` / `bgt 0x603f46c5` at `0x603f464e`. Index greater than 1052 skips the snap and the function returns the input (`603f42e5.c` tests `uVar8 < 0x41d`, then returns the original halfword at `LAB_603f46c5`).
- `mov 0x27,D2` / `div D2,D3` at `0x603f4666`. `0x27` is 39, the column count. Column is `index % 39`, row is `index / 39`. Centre column `0x13` and row `0x0d` are the offsets added back at the end of the decompiled function.
- Before that divide, the same function loads per-zone limit bytes from `DAT_6035f79c` and `DAT_6035f7f4` and clamps the column and row offsets. A zero size byte takes the bail at `0x603f46bf`.

Session 05 `edge.json`, step 3,3:

| walk | start index | start column | stop index | stop column |
| --- | --- | --- | --- | --- |
| Single | 55 | 16 | 76 | 37 |
| Large | 58 | 19 | 76 | 37 |

Large was not started on the stop. Both stop at column 37, the last column a step of 3 can land on before column 39. The next step would be column 40. Large did not stop further in. The `0x41c` test is the whole-grid bound, not this column stop: 76 is far below 1052. The size-byte tables are in the function and were not the limit that bound this pair. That boundary stays open for a zone whose limit byte is inside the step grid.

## Which cell, and which bank (STATIC, with this session's landscape check)

UI map at `0x6062555c`, word = key in the low half and index in the high half (`static-extract.txt`):

| UI id | key | index | role |
| --- | --- | --- | --- |
| `0x53a` 1338 | `0x5962` | 0 | landscape saved |
| `0x53b` 1339 | `0x5962` | 1 | landscape change |
| `0x66e` 1646 | `0x5962` | 2 | EXIF 8 saved |
| `0x66f` 1647 | `0x5962` | 3 | EXIF 8 change |
| `0x670` 1648 | `0x5962` | 4 | EXIF 6 saved |
| `0x671` 1649 | `0x5962` | 5 | EXIF 6 change |
| `0x55` 85 | `0x88b2` | 0 | live cell |
| `0x217` | `0xe1f1` | 0 | saved-versus-change test |
| `0x53e` | `0x59a1` | 0 | change test on the portrait-closed path |
| `0x822` | `0x59a1` | 1 | change test on the other branch |
| `0x673` | `0x1dc1` | 0 | Orientation Linked AF Target Point |
| `0x3ba0` | map word 0 |  | not a registered key |

`FUN_603f3fee` (`603f3fee.c`, disasm at `0x603f3fee`):

- If the `0x3ba0` read is 1 and `0x1dc1[0]` is 1, it returns `0x66f` when `0xe1f1[0]` and `0x59a1[0]` are both 1, otherwise `0x66e`.
- If the `0x3ba0` read is 2 and `0x1dc1[0]` is 1, it returns `0x671` or `0x670` on that same test.
- Otherwise it returns `0x53b` only when `0xe1f1[0]` is 1 and the matching `0x59a1` byte is 1, and `0x53a` in every other case.

`0x1dc1[0]` is the portrait gate for indices 2/3 and 4/5. It does not by itself choose saved versus change. Saved versus change is `0xe1f1[0]` together with `0x59a1`. What stores 1 or 2 into the `0x3ba0` read is open: the UI-map word at that id is 0, and this landscape session did not vary pose.

That split is the T7 / T8c difference, not a contradiction to be picked:

| source | linked (`0x1db1[0]` = `0x1dc1[0]` = 1) | unlinked |
| --- | --- | --- |
| T7 decision, direct-editor change indices | landscape 1, EXIF 6 = 5, EXIF 8 = 3 | 1 in every pose |
| T8c, saved indices (`AFON-MENU-RESEARCH.md` §8) | landscape 0, EXIF 6 = 4, EXIF 8 = 2 | 0 in every pose |

Change indices are UI `0x53b` / `0x671` / `0x66f`. Saved indices are UI `0x53a` / `0x670` / `0x66e`. T8c's correction run had `0xe1f1[0]` at 0 and wrote the saved set. This session also has `0xe1f1[0]` = 0 and `0x59a1` = 1,1 (`samples.json` row `boot`), and the arrow entered `adjust_53a` rather than `adjust_53b`, writing `0x5962` index 0. The condition that selects the path is the `0xe1f1` test above. The pose half of the portrait gate, the `0x3ba0` value, stays open.

The half-press writer loads `0x88b2` at `0x609b3cc0` (`work/out/disasm.txt` and `work/out/r2/disasm.txt`). It does not read `0x5962`. When it runs, the standard position it publishes is the live cell. It did not run on these S1 downs.

## T3m copies

T3m's accepted result: after an AF-ON move, the shadow `0x62953c10` (writer `0x60063519`), the global record `0x60379d64` (writer `0x6119af20` from object `+0x42`), and the editor-object halfword affect the next stock edit. The restore writes the entry snapshot back so that edit matches the stock point.

This shooting-screen arrow writes `0x88b2[0]` and `0x5962` index 0. In session 05 the shadow word stays 526 while the live cell moves (`samples.json` `shadow` on `boot` and `seq-single`). That does not make the shadow irrelevant to the edit T3m measured. A linked read of the shooting-screen standard position agrees with `0x88b2[0]` and with the saved index the selector names. A linked read that goes through the edit path T3m traced would also have to agree with those three copies. This session did not re-run that edit.

## Owner items 6 and 7 (INFERRED)

No design is chosen. Interception point and where a link flag would be stored stay open. The codec room is unchanged: `work/out/codec-room.md`.

**Item 6, position link.** When the standard zone is a point zone, the position a link would read is the saved cell the selector names, and the live cell `0x88b2[0]` which the same commit writes. In this landscape session that saved cell is `0x5962` index 0. For the other poses the saved cells are indices 4 and 2 when the portrait gate is open, and the change cells are 1, 5 and 3. The gate is `0x1dc1[0]` plus the unresolved `0x3ba0` value; saved versus change is `0xe1f1[0]`.

When the standard zone is All, stock does not delete the index. Kind becomes 2 and the index stays (190 through All and back to Single). All has no point the arrow will move: the re-entry Up left 190 where it was. The owner's fallback, AF-ON using its own saved point while standard is All, and quick move of that point, are not stock behaviour. Stock's kept index is what a later point zone still has, so a link that resumes when standard leaves All has a standard position to read again. Nothing in this session moves an AF-ON saved point, and nothing here decides where the link bit lives.

**Item 7, quick move.** Stock already moves the standard point, by the direct-af path in `arrow-path.md`, when AF-ON is not held. While AF-ON is held, that path does not run for up, down, left or right, on the stock image and on the candidate. The candidate's owner byte is 2 during the hold, and the consumer already shows the AF-ON point, but the arrow press does not read the owner byte and does not write the live cell or the consumer. Stock does not move a separate AF-ON point. Where an intercept would see the hold is open: the path that moves the standard point is not entered, and the owner byte was not an input of the press.
