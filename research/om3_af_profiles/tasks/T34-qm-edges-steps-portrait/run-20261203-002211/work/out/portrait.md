# T34 portrait

Orientation Linked is the boot write `0x1db1[0]=1` and `0x1dc1[0]=1` (labelled). It read back 1,1 on every session. `0xe1f1[0]` was 0. Pose trials are labelled. EXIF 6 is pose name `exif6` (pose word 2). EXIF 8 is pose name `exif8` (pose word 4).

Bank indexes follow the selector return. `0x53a` = 1338 is landscape saved (index 0). `0x66e` = 1646 is EXIF 8 saved (index 2). `0x670` = 1648 is EXIF 6 saved (index 4).

## Stock free arrow

q02 (`work/out/qm/q02-stock/rest.json`, `poses`). The zone had been returned to Single (step 3,3). Each `0x5962` index was seeded to 526 so the index that changes is the one the arrow writes. The UI getter `0x603f15b6` was recorded only for this press.

| pose | word | selector return | bank that changed | UI |
| --- | --- | --- | --- | --- |
| exif6 | 2 | 1648 (`0x670`) | index 4, 526 → 529 | `0x2c` 0, `0x3b69` 0, `0x3ba0` 2, `0x217` 0, `0x673` 1 |
| exif8 | 4 | 1646 (`0x66e`) | index 2, 526 → 529 | `0x2c` 0, `0x3b69` 0, `0x3ba0` 1, `0x217` 0, `0x673` 1 |

The bypass bytes `0x2c` and `0x3b69` were 0, so the portrait branches were used. `0x3ba0` was 2 under EXIF 6 and 1 under EXIF 8. `0x217` (`0xe1f1`) was 0, and the return was the saved index rather than the change index (`0x671` / `0x66f`). The free arrow wrote that bank, and the move was one horizontal step of the current zone (+3 on Single).

`STATIC`. `FUN_603f3fee` (`ref/analysis/decompiled-main/functions/603f3fee.c`) reads `0x3ba0`, `0x2c`, and `0x3b69`. If `0x2c` or `0x3b69` is 1 it can return `0x53a` (lines 35–37). Otherwise `0x3ba0` of 1 with the link byte returns `0x66e` or `0x66f` (lines 42–46), and `0x3ba0` of 2 returns `0x670` or `0x671` (lines 48–52). The observed returns are the saved ones, `0x670` and `0x66e`, with the bypass at 0.

## Quick move, `bank()`

`bank()` (`afon_hooks_qm.mjs`) returns 0 unless its cached `link.area` and `link.pos` are both 1. If they are, pose word 2 returns 4 and pose word 4 returns 2. The cache starts at 0,0. The only writer is `refresh()`, which the move path does not call. This session's boot does not call `prepare()`, so nothing else calls it either.

q04 did not call `refresh()`. Link cells were 1,1 and the pose word read 2 and 4 immediately before the hold. The held right moved bank 0, not bank 4 or 2 (`rest.json` `poses`, and `session.jsonl` `qm-move` `bank` 0):

| pose | word before the hold | bank that changed | consumer while AF-ON held | consumer after release |
| --- | --- | --- | --- | --- |
| exif6 | 2 | index 0, 400 → 403 | 403 | 526 |
| exif8 | 4 | index 0, 410 → 413 | 413 | 526 |

While AF-ON was held, the published point was the bank `bank()` had selected (bank 0), which is not the bank stock writes. After release the consumer returned to the standard point 526. The bank kept 403 / 413.

q07 called `observe.hooksRefresh()` first (labelled, no image bytes). The pose word stayed 2 and 4 during the hold (`bank.json`):

| pose | word during the hold | bank that changed | consumer while AF-ON held | consumer after release |
| --- | --- | --- | --- | --- |
| exif6 | 2 | index 4, 800 → 803 | 803 | 526 |
| exif8 | 4 | index 2, 610 → 613 | 613 | 526 |

After `refresh()`, `bank()` selects the same saved banks stock writes, and the published point while AF-ON is held is that bank's new position. After release the consumer is again the standard point 526.

`bank()` does not read `0x2c`, `0x3b69`, or `0xe1f1`. In this session those were 0 and the link was on, so the selector and a refreshed `bank()` agree. A bypass of 1, or `0xe1f1` selecting the change bank (`0x671` / `0x66f`, indexes 5 and 3), was not set.

**Mismatch.** Without `refresh()`, quick move moves bank 0 and publishes bank 0 while stock, with the same link cells and the same pose, writes bank 4 (EXIF 6) and bank 2 (EXIF 8). Calling `refresh()` before the move removes that mismatch for this bypass-0, saved-bank state. The bypass and the saved-versus-change choice stay unimplemented in `bank()`, and they were not exercised at 1.
