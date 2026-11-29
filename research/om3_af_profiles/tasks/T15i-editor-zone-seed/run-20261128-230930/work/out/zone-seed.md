# Zone cells the AF-ON editor is seeded with

Both controls walk the zone-candidate keys from `zoneK1eSession` (`plan_v13.mjs` 159–184) and then open the direct editor with Up, Down, and OK. The hooked replay is `p-b-save` through `pbs-presave` (`plan_v13.mjs` 412–419). Working-copy addresses are `STATIC`: base `0x62952724` (`afon_hooks_v13.mjs` 51), index 163 at `0x629529b0`, index 240 at `0x62952ae4`. The other alias is `+0x40000000` (`afon_hooks_v13.mjs` 197–202): `0xa29529b0` and `0xa2952ae4`. Live cells are `STATIC` `state_v1.mjs` 7–13: `0x99a1` at `0x6295946c`, `0x84d1` at `0x62920fa5`, `0x1dd1` at `0x62920982`, and `0x90d1` at `0x62959355`. The getter is key `0x8b54`. On every sample below, both aliases and the getter word are the same number.

## 1. Stock values per zone

`OBSERVED-EMU`. Start 02 is the no-hooks stock control: `image` stock, `hooks` false, `candidate` false, no overlay row (`work/out/nohook/summary.json`; `work/out/nohook/session.jsonl` line 1 flags and line 7 explanation). `session_v4.mjs` 272–277 still installs the harness `0x120b` UIIN entry. There is no T3a hook row and no combined AF-ON hook.

Start 03 is the candidate-image control without the combined hook: T8 overlay (`session.jsonl` line 2), the T3a value hooks and help row (lines 8–9), `hooks` false so `installCombined` is not called. Screen, both working-copy aliases, the getter, and the live zone, kind, dimension, and position cells match at every row in the table and at the later Up, Down, and OK edges (`work/scripts/peek.mjs`). The separate 10-byte `target` field does not. On the base image it stays `[14,2,2,0,27,0,39,0,0,0]` at `custom-s1-down`. On the candidate image that same op is `[58,0,7,0,3,0,3,0,0,0]`.

The no-hooks image selects every target the sequence uses, including the custom zone. At `seek-3-dial` and `custom-s1-down` the live cells are zone 6, kind 7, dimensions all 3, position 58, the same bytes as the candidate run and as the retained zk1e reference.

The editor showing that target is the direct screen after Up (z0) or after the following dial (z1–z5 and custom). Shooting is the S1 down edge. Samples are `work/out/nohook/samples.jsonl` and `work/out/cand/samples.jsonl` at the same line numbers.

| Zone | Point | Op | Line | Screen | 163 | 240 | `0x99a1[0]` | `0x84d1[0]` | `0x1dd1` | Position |
|---|---|---|---|---:|---:|---:|---:|---:|---|---:|
| z0 | editor | `zk1e-z0-up-down` | 13 | direct | 2 | 2 | 2 | 3 | 3,3,3,3,3,3,3,3,3,3 | 409 |
| z0 | shooting | `zk1e-z0-s1-down` | 17 | shooting | 2 | 2 | 2 | 3 | 3,3,3,3,3,3,3,3,3,3 | 409 |
| z1 | editor | `zk1e-z1-dial` | 21 | direct | 3 | 3 | 3 | 6 | 7,9,3,3,3,3,3,3,3,3 | 292 |
| z1 | shooting | `zk1e-z1-s1-down` | 24 | shooting | 3 | 3 | 3 | 6 | 7,9,3,3,3,3,3,3,3,3 | 292 |
| z2 | editor | `zk1e-z2-dial` | 28 | direct | 5 | 5 | 5 | 3 | 7,9,3,3,3,3,3,3,3,3 | 175 |
| z2 | shooting | `zk1e-z2-s1-down` | 31 | shooting | 5 | 5 | 5 | 3 | 7,9,3,3,3,3,3,3,3,3 | 175 |
| z3 | editor | `zk1e-z3-dial` | 35 | direct | 10 | 10 | 10 | 3 | 11,15,3,3,3,3,3,3,3,3 | 58 |
| z3 | shooting | `zk1e-z3-s1-down` | 38 | shooting | 10 | 10 | 10 | 3 | 11,15,3,3,3,3,3,3,3,3 | 58 |
| z4 | editor | `zk1e-z4-dial` | 42 | direct | 0 | 10 | 0 | 2 | 27,39,3,3,3,3,3,3,3,3 | 58 |
| z4 | shooting | `zk1e-z4-s1-down` | 45 | shooting | 0 | 10 | 0 | 2 | 27,39,3,3,3,3,3,3,3,3 | 58 |
| z5 | editor | `zk1e-z5-dial` | 49 | direct | 1 | 1 | 1 | 0 | 1,1,3,3,3,3,3,3,3,3 | 58 |
| z5 | shooting | `zk1e-z5-s1-down` | 52 | shooting | 1 | 1 | 1 | 0 | 1,1,3,3,3,3,3,3,3,3 | 58 |
| custom | editor | `seek-3-dial` | 77 | direct | 6 | 6 | 6 | 7 | 3,3,3,3,3,3,3,3,3,3 | 58 |
| custom | shooting | `custom-s1-down` | 80 | shooting | 6 | 6 | 6 | 7 | 3,3,3,3,3,3,3,3,3,3 | 58 |

Opening the direct editor again with Up, while those live cells are already the custom zone, does not change 163 or 240. `edit-open-down` (line 82) is screen direct, cells 6 and 6, zone 6, kind 7, dimensions all 3, and position and current 58 → 19. `edit-back-down` (line 84) puts position and current back to 58. `edit-ok-up` (line 87) returns to shooting with the live cells still zone 6, kind 7, dimensions all 3, position 58. This is the 58 → 19 → 58 path, on both controls. The 71-byte mirror stays `0xFF` throughout both controls (shell log `mir 255/65535/255`).

## 2. The mapping

`OBSERVED-EMU` from the table, checked in `work/scripts/shell-copy.mjs`: at each of those points `[163]` equals `0x99a1[0]` and `[240]` equals `0x90d1[0]`. Kind and the dimension bytes are different across zones whose cell pair is still just that zone byte (z0 kind 3 dimensions all 3, versus z2 kind 3 dimensions 7,9; custom kind 7 dimensions all 3). They do not add a separate term.

`[240]` is not always the current zone byte. At z4, `0x99a1[0]` and `[163]` become 0 while `0x90d1[0]` and `[240]` stay 10, the z3 value. That split is still there at `zk1e-z4-s1-down`. The next dial, z5, writes both live cells and both working-copy cells to 1.

`OBSERVED-EMU`. It is not a function of the mirror alone. Both controls leave the mirror at `0xFF`, and the cells still follow the live zone dial. What the pair needs besides a mirror image is the live zone byte for `[163]` and the live area-type save byte `0x90d1[0]` for `[240]`. For fixture B those two live bytes are both 6 (zone 6, kind 7, dimensions all 3), so the stock pair is 6 and 6. The z4 case is the one where `[240]` also depends on the previous area type, which is not the current zone byte.

## 3. The hooked carry

`OBSERVED-EMU`, start 04, `work/out/trial/carry.jsonl`. `workCarry` is recorded in `restoreWork` from the working copy before the stock restore (`afon_hooks_v13.mjs` 327–334). The next `seedWork` writes that pair back (`afon_hooks_v13.mjs` 304–307). The `from` value on a restore, and the `to` value on the following seed, are that carry. Mirror zone is the landscape byte read at the same emit.

| Line | Op | Step | Carry 163 | Carry 240 | Mirror zone | Disagree |
|---|---|---|---:|---:|---:|---|
| 1 | `pbs-zcand-enter-z0` | seed | none (first entry) | none | 2 | no carry |
| 2 | `pbs-zcand-zone-z0-up` | restore `leave-direct-900d` | 2 | 2 | 2 | no |
| 3 | `pbs-zcand-enter-z1` | seed | 2 | 2 | 2 | no |
| 4 | `pbs-zcand-zone-z1-up` | restore | 3 | 3 | 3 | no |
| 5 | `pbs-zcand-enter-z2` | seed | 3 | 3 | 3 | no |
| 6 | `pbs-zcand-zone-z2-up` | restore | 5 | 5 | 5 | no |
| 7 | `pbs-zcand-enter-z3` | seed | 5 | 5 | 5 | no |
| 8 | `pbs-zcand-zone-z3-up` | restore | 10 | 10 | 10 | no |
| 9 | `pbs-zcand-enter-z4` | seed | 10 | 10 | 10 | no |
| 10 | `pbs-zcand-zone-z4-up` | restore | 0 | 10 | 0 | 240 is 10, mirror zone is 0 |
| 11 | `pbs-zcand-enter-z5` | seed | 0 | 10 | 0 | 240 is 10, mirror zone is 0 |
| 12 | `pbs-zcand-zone-z5-up` | restore | 1 | 1 | 1 | no |
| 13 | `pbs-zcand-enter-custom` | seed | 1 | 1 | 1 | no; the mirror is still z5 |
| 14 | `pbs-exit-enter` | restore `mode-clear-before-enter` | 1 | 1 | 6 | both; mirror is fixture B, carry is still 1 |
| 15 | `pbs-exit-enter` | seed | 1 | 1 | 6 | both |
| 16 | `pbs-exit-ok-up` | restore `leave-direct-900d` | 1 | 1 | 1 | no, after the trial; the mirror is no longer fixture B |

Lines 10–11 are the z4 lag, carried into the z5 entry. Lines 14–15 are the custom-zone disagreement: the custom target was written into the mirror by the plan's mirror and live sets, with a raw mode clear and no zone-dial exit, so the carry stays at z5's 1 while the mirror zone is 6. Line 16 is after the trial write and the Up/Down/OK editor session; the cells at leave are 1 again.

## 4. Trial

`OBSERVED-EMU`. Question 2 gives fixture B the pair 6 and 6. Start 04 writes both aliases after `seedWork` at `pbs-exit-enter`, then delivers Up, Down, and OK as the plan does. The write is labelled `trial` in `work/out/trial/trial-write.json`.

Before the write, both aliases and the getter are 1, and the mirror still equals fixture B (zone 6, position 58, kind 7, dimensions all 3, current 58; `samples.jsonl` line 129 `fullEqualsFixture` true). After the write, both aliases and the getter are 6.

Up down (`pbs-exit-open-down`, line 130) puts the cells back to 1 and 1. The mirror leaves fixture B on that edge: zone 6 → 1, kind 7 → 0, the first two dimension bytes 3 → 1. Position and current stay 58. The live target stays `[58,0,7,0,3,0,3,0,0,0]`, zone 6, kind 7, dimensions all 3, position 58.

Up up (line 131) changes nothing further. Down down (line 132) sets mirror position and current to 175. Down up and OK down stay there. OK up (line 135) returns to shooting and the hook restores the working copy to 2 and 2. The stored record changes on that edge.

The settled record at `pbs-exit-ok-up` and still at `pbs-presave` (line 136) is `[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]`. `encode(fixture B)` is `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]`. The settled record is not `encode(fixture B)`. Its decode is zone 1, position 175, dimensions `[1,1,3,3,3,3,3,3,3,3]`, kind 0, current 175, priority 0. EXIF 6 and EXIF 8 stay zone 2, position 526. Size stays 0, the step bytes stay 1, and `aux90d1` stays 1.

The position does not go 58 → 19 → 58. The mirror position goes 58 → 175 on Down and stays 175. The live position stays 58.

Relative to the record already stored at `pbs-exit-enter` (zone 1, position 58, kind 0, current 58, priority 1), the settle changes position 58 → 175, current 58 → 175, and priority 1 → 0. Zone, kind, and the dimension bytes of that stored record were already the single-target values.
