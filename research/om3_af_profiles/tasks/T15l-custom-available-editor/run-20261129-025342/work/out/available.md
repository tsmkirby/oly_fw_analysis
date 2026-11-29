# T15l available editor

Names of the runs, by what was installed:

- **Trial C, available, mirror at 1** (start 01, `t15l-trial-c`). Candidate image, T8 overlay, combined AF-ON hook, pose path, session `0x120b`. Labelled trial writes, just before `pbs-exit-enter`: live `0x5a11[5]` = 1 through the setter, as `offer-custom` does, and mirror `0x5a11[5]` = 1 on both aliases. Then the plan's Up, Down and OK through `pbs-presave`.
- **Trial D, available, passthrough** (start 02, `t15l-trial-d`). The same hooked replay. From hook installation the getter passes `0x5a11`, every index, through to the live cells. The only trial write is live `0x5a11[5]` = 1 at the same point.
- **Control, unavailable** (start 03, `t15l-control`). The T15j candidate control. No combined AF-ON hook. The other hooks, from this run's `session.jsonl`, are the T8 overlay (line 2), the session `0x120b` override (line 3), the candidate-image hooks "T3a value hooks, descriptor link, binding copy, section-7 redirects, face-record hook" (line 8), and the help list at `0x6031ea6c` with the face record at `0x6031ea48` (line 9). `STATIC` `real_v21.mjs` 141–143 and 281: the pose path is installed because the kind is `zone`, not `display`. A passthrough log covers the editor keys only. `deliver.enter` throws without the combined hook (`real_v21.mjs` 320), so the editor is opened with the Up key, as the T15j control opened it, and Down and OK use the plan's pair timing (down 80 ms, up 400 ms).

Every sample keeps both mirror aliases, raw and decoded, the live cells, both targets, and the stored `0x5b82` cells. `work/scripts/peek.mjs` found none of the 136 trial-C samples, 136 trial-D samples, or 87 control samples missing those fields. On the editor edges below, the two mirror aliases are equal.

## 1. Trial C: available, mirror at 1

`OBSERVED-EMU`. Immediately before `pbs-exit-enter`, MODE was 0. Live `0x5a11[5]` was 0 and both mirror aliases held the factory row `[1,1,1,0,1,0,0,0,0,1,1]`. The setter write, the same `set` `offer-custom` uses (`plan_v13.mjs` 169; `real_v21.mjs` 317), made the live byte 1. The direct write then made both aliases 1, at `0xa031eee1` and `0x6031eee1`. Zone, kind, dimensions, position and current were unchanged by the write: live and mirror were zone 6, kind 7, dimensions 3×3, position 58, current 58. `work/out/trial-c/trial-write.json`.

Mirror and live cells after each editor edge (`work/out/cmd/01-shell.txt` 129–135; `work/out/trial-c/samples.jsonl`). Live zone, kind, dimensions, position and current stay 6, 7, 3×3, 58 and 58 on every row. Availability index 5 stays 1 on the mirror, the cached alias, and the live cell.

| op | mirror zone / position / current / kind / dim[0]×dim[1] | live zone / kind / dim / position |
|---|---|---|
| `pbs-exit-enter` | 6 / 58 / 58 / 7 / 3×3 | 6 / 7 / 3×3 / 58 |
| `pbs-exit-open-down` (Up) | 6 / 58 / 58 / 7 / 3×3 | 6 / 7 / 3×3 / 58 |
| `pbs-exit-open-up` | 6 / 58 / 58 / 7 / 3×3 | 6 / 7 / 3×3 / 58 |
| `pbs-exit-back-down` (Down) | 6 / 175 / 175 / 7 / 3×3 | 6 / 7 / 3×3 / 58 |
| `pbs-exit-back-up` | 6 / 175 / 175 / 7 / 3×3 | 6 / 7 / 3×3 / 58 |
| `pbs-exit-ok-down` | 6 / 175 / 175 / 7 / 3×3 | 6 / 7 / 3×3 / 58 |
| `pbs-exit-ok-up` | 6 / 175 / 175 / 7 / 3×3 | 6 / 7 / 3×3 / 58 |
| `pbs-presave` | 6 / 175 / 175 / 7 / 3×3 | 6 / 7 / 3×3 / 58 |

The full dimension array stays `[3,3,3,3,3,3,3,3,3,3]`. `work/out/compare.json` `cEdges`.

On Up, the getter read of `0x5a11[5]` is call 1476. It returns 1, `via` mirror, return address `0x6041a202`, MODE 1. `work/out/trial-c/up-focus.json` lines 8–24. Five later reads on the same down edge (calls 1988, 2048, 2204, 2751, 2811) also return 1 from the mirror at the same return address. There is no zone, kind, dimension, or position setter on Up or on the Up release.

On Down, the pose-copier return `0x604193c7` writes mirror position `0x5962[0]` = 175 (call 3807) and mirror current `0x88b2[0]` = 175 (call 3817), both `via` mirror. No zone, kind, or dimension setter. `work/out/trial-c/up-focus.json` lines 187–225.

The stored record after the settle is the `pbs-presave` cells. The last `afon-store` (`work/out/trial-c/session.jsonl` line 45, `why` editor-exit) has the same `after` words. The record bytes are `[15,167,3,38,2,240,10,7,57,72,68,68,68,68,36,73,34,34,14,0,2,94,1,45,146,0]`. `decode` accepts them, so the codec CRC matches; `crc16` of the first 23 bytes is `0x922d`. The decode is zones `[6,2,2]`, positions `[175,526,526]`, size 0, dimensions `[3,3,3,3,3,3,3,3,3,3]`, steps all 1, kind 7, priority 0, aux 1, current 175.

It is not `encode(fixture B)`. The fixture encoding, from the dry import, is `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]`. Six bytes differ (indices 5, 6, 21, 22, 23, 24). The decoded difference from fixture B is landscape position 175 instead of 58, and current 175 instead of 58.

The position does not go 58 → 19 → 58. Mirror position stays 58 through Up and becomes 175 on Down. Live position stays 58. No logged setter writes 19.

## 2. Trial D: available, passthrough

`OBSERVED-EMU`. The same point, MODE 0, writes only the live byte. After the write, live `0x5a11[5]` is 1 and both mirror aliases are still 0. `work/out/trial-d/trial-write.json`. From hook installation, every eligible `0x5a11` getter was passed through. All 321 diverted calls are in `work/out/trial-d/diverts.jsonl`, each with its returned `value`. None is null. Every one was captured by a return hook (`retNote` `return-hook`). 260 are outside the editor window and 61 are inside it.

The returned values match the mirror answer the hook would have given, except the nine in-window reads of index 5. Those nine return 1 (`liveAtCall` 1) while `divertedFrom` is 0. The 18 index-5 reads outside the window, before the live write, return 0.

Call 1476, on Up, is one of those nine: value 1, `via` passthrough, `divertedFrom` 0, return address `0x6041a202`, MODE 1, `divertN` 268. `work/out/trial-d/up-focus.json`. Up has no zone, kind, dimension, or position setter. Down writes mirror position 175 and current 175 from `0x604193c7`, calls 3807 and 3817, the same calls as trial C.

The edge table matches trial C except that mirror and cached index 5 stay 0 while live index 5 is 1 (`work/out/cmd/02-shell.txt` 129–135). The settled record is byte-for-byte trial C's record, including CRC `0x922d` and the same decode. It is not `encode(fixture B)`. The position does not go 58 → 19 → 58.

## 3. Control: unavailable

`OBSERVED-EMU`. The control reached the custom zone the T15j control selects. At `custom-s1-down` and `custom-s1-up`, live zone 6, kind 7, dimensions 3×3, position 58, current 58, and live `0x5a11[5]` is 1, the `offer-custom` value. The mirror aliases are still unset (`255`). `work/out/cmd/03-shell.txt` 80–81.

Just before the editor Up, MODE at `0xa031eef7` was `0xFF` (the combined hook is not installed, so this is not the editor flag). The setter write of 0 still landed: the live readback is 0, and zone, kind, dimensions, position and current are unchanged. `customZoneSelected` is true. `work/out/control/trial-write.json`.

Live cells after each edge (`03-shell.txt` 82–87):

| op | live zone | kind | dimensions | position | current | live `0x5a11[5]` |
|---|---|---|---|---|---|---|
| `edit-up-down` | 1 | 0 | 1×1 | 58 | 58 | 0 |
| `edit-up-up` | 1 | 0 | 1×1 | 58 | 58 | 0 |
| `edit-down-down` | 1 | 0 | 1×1 | 175 | 175 | 0 |
| `edit-down-up` | 1 | 0 | 1×1 | 175 | 175 | 0 |
| `edit-ok-down` | 1 | 0 | 1×1 | 175 | 175 | 0 |
| `edit-ok-up` | 1 | 0 | 1×1 | 175 | 175 | 0 |

Yes. The stock editor turns an unavailable custom target into a single target. On Up, call 437 reads `0x5a11[5]` = 0, `via` passthrough, return address `0x6041a202`. The pose-copier return `0x604193c7` then writes, all passthrough, zone `0x99a1[0]` = 1 (call 465), kind `0x84d1[0]` = 0 (call 488), and dimensions `0x1dd1[1]` = 1 and `0x1dd1[0]` = 1 (calls 494 and 499). `work/out/compare.json` `ctrlAvail5` and `ctrlUpSetters`. No logged setter writes position 19 anywhere in the control traffic. On Down, the same return address writes live position 175 (call 2959) and current 175 (call 2969).

There is no combined-hook store. `decode` of the `0x5b82` cells at `edit-ok-up` is null. The cells are in the samples.

## 4. Summary

The records support both of the two statements, the second as `INFERRED`.

- `OBSERVED-EMU` The single target is stock behaviour for an unavailable custom target. The candidate control, with the custom zone selected and live `0x5a11[5]` then set to 0, has its live zone, kind and dimensions replaced by 1, 0 and 1×1 on Up.
- `INFERRED` The hook's mirror answer for `0x5a11` is what makes the hooked editor do that. Trial C presents 1 from the mirror and the hooked editor keeps zone 6, kind 7 and 3×3. Trial D leaves the mirror byte at 0, but the getter returns the live 1 instead of that 0, and the hooked editor again keeps the custom zone. T15k already observed the hooked single target when this same getter returns the mirror's 0 (call 1476, return address `0x6041a202`). The return address is the same here. Answering 0 is the condition; the mirror byte being 0 is not, by itself, once the getter no longer answers from it.
