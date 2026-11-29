# T15m editor move

Names of the runs, by what was installed:

- **Records, question 1.** T15l trial C (`ref/tasks/T15l-custom-available-editor/run-20261129-025342/work/out/trial-c/traffic.jsonl`), Up down-edge `pbs-exit-open-down`, availability 1, combined AF-ON hook. T15j candidate control (`ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/cand/traffic.jsonl`), `edit-open-down`, availability 1, no combined hook. No emulator was started for this comparison.
- **Trial E, available, stock zone pair** (start 01, `t15m-trial-e`). Candidate image, T8 overlay, combined AF-ON hook, pose path, session `0x120b`. Labelled trial writes: just before `pbs-exit-enter`, live `0x5a11[5]` = 1 through the setter and mirror `0x5a11[5]` = 1 on both aliases; after `seedWork` at that entry, `0x8b54[163]` = 6 and `[240]` = 6 on both aliases. Then Up, Down and OK through `pbs-presave`.
- **Trial F, stock zone pair and `0x5871`** (start 02, `t15m-trial-f`). The trial E writes, plus live `0x5871[0]` = 1 and `[1]` = 1 through the setter after `seedWork` and before Up. `0x5871` is not a `LAYOUT` key, so the setter is not diverted while MODE is 1.
- **Live-only availability** (start 03, `t15m-live-only`). The same hooked replay. The only trial write is live `0x5a11[5]` = 1 just before `pbs-exit-enter`. The getter is unchanged.

Every editor-edge sample keeps both mirror aliases, raw and decoded, the live cells, `0x8b54[163]`, `[240]` and `[1338]` (both aliases and, on these edges, the getter word), both targets, and the stored `0x5b82` cells. On all 8 editor edges of each start, the two mirror aliases are equal.

## 1. The Up edge compared

`OBSERVED-EMU`, from the retained traffic only. The control window is every firmware getter on `edit-open-down` before the first position setter, call 1843, setter `0x5962[0]` = 19, `via` passthrough, return `0x604193c7`. There is no earlier setter of `0x5962[0]`. That window has 1838 firmware getters. Trial C's Up down-edge has 1800 firmware getters.

The sequences of `(key, index, return address)` match for 221 getters, with no value difference. The control then has one extra getter that trial C does not have at that point: call 225, `0xc999[0]` = 0, `via` passthrough, return `0x601f608c`. Skipping that one call, the next 1554 getters match in signature. That is 1775 paired getters. Inside the 1554, 22 values differ. After that pair the tails do not line up again. The control's remaining 62 getters are the ones that lead into call 1843. Trial C's remaining 25 getters are a different tail. `work/out/q1-align.json`.

### Answers that differ

The 22 differences are eleven reads of `0x5871[0]` and eleven of `0x5871[1]`. Every one is control 1, trial C 3. Both sides are `via` passthrough. Both return addresses are `0x6041a202`.

| index | control calls | trial C calls |
|---|---|---|
| 0 | 277, 292, 301, 310, 319, 328, 337, 346, 355, 1084, 1086 | 1316, 1331, 1340, 1349, 1358, 1367, 1376, 1385, 1394, 2123, 2125 |
| 1 | 278, 293, 302, 311, 320, 329, 338, 347, 356, 1085, 1087 | 1317, 1332, 1341, 1350, 1359, 1368, 1377, 1386, 1395, 2124, 2126 |

`STATIC` `afon_hooks_v13.mjs` 78–89: `LAYOUT` does not contain `0x5871`. While MODE is 1 the getter answers a `LAYOUT` key from the mirror and passes every other key through (lines 499–524). Both recorded `via` values are passthrough, so these 22 answers are passthrough of a live cell that differs. They do not come from the mirror, and they are not reads of the working copy `0x8b54`.

No other paired getter in the 1775 differs. In particular the paired reads of `0x5a11`, including index 5, are 1 on both sides (control passthrough, trial C mirror). Paired `0x5962[0]`, `0x99a1[0]` and `0x1dd1` reads are 58, 6 and 3 on both sides. `0x90d1` is not read in either window. `0x8b54[163]` and `[240]` are not read in either window.

### Keys read in one run and not the other

In the control window, before call 1843, and not on trial C's Up edge:

- `0x8b54`, one firmware getter: call 1812, `[1338]` = 19, `via` passthrough, return `0x6041a202`. This is the working copy. `STATIC` `afon_hooks_v13.mjs` 51 and 58: base `0x62952724`, and index 1338 is the landscape position cell seeded from mirror bank 0.
- `0x88b2`, one firmware getter: call 1793, `[0]` = 58, `via` passthrough, return `0x6041a202`.

On trial C's Up edge, and not in the control window before the setter:

- `0x4e8a[0]` = 49152, calls 2840 and 2842, passthrough, return `0x6006d990`.
- `0x4efa[29]` = 8192, calls 2841 and 2843, passthrough, return `0x6006d9ae`.

The control does read `0x4e8a` and `0x4efa` once each after call 1843, so those two keys are outside the aligned window rather than absent from the control's whole down-edge. `0xc999` is read in both runs. The control's extra call 225 is an inserted call of a key trial C reads later (calls 2835 and 2839, value 0, return `0x601f608c`).

`INFERRED`. The control's call 1812 returns the same 19 that call 1843 then stores in `0x5962[0]`. Trial C never reaches that read. The paired difference that precedes the split is `0x5871`.

## 2. Trial E

`OBSERVED-EMU`. Immediately before `pbs-exit-enter`, MODE was 0. The setter made live `0x5a11[5]` 0 → 1, and the direct write made both mirror aliases 1. Zone, kind, dimensions, position and current stayed 6, 7, 3×3, 58, 58. `work/out/trial-e/trial-write.json`.

After `seedWork`, and before the trial write, both aliases and the getter were `[163]` = 1, `[240]` = 1, `[1338]` = 58. The trial then wrote `[163]` = 6 and `[240]` = 6 on both aliases (`0x629529b0` / `0xa29529b0` and `0x62952ae4` / `0xa2952ae4`). `[1338]` stayed 58 (`0x62953c0c` / `0xa2953c0c`). `01-shell.txt` line 129.

`STATIC` `afon_hooks_v13.mjs` 296–310: `seedWork` copies the mirror position into `[1338]` and the carry into `[163]` and `[240]`. The 1, 1 carry and the 58 position are what that function writes for this entry. The 6, 6 write is the labelled trial after that.

Mirror and live cells after each editor edge (`01-shell.txt` 130–137). Live zone, kind, dimensions, position and current stay 6, 7, 3×3, 58 and 58. Availability index 5 stays 1 on the mirror, the cached alias, and the live cell. `[163]` and `[240]` stay 6 until OK restores them.

| op | mirror zone / position / current / kind / dim | work 163 / 240 / 1338 |
|---|---|---|
| `pbs-exit-enter` | 6 / 58 / 58 / 7 / 3×3 | 6 / 6 / 58 |
| `pbs-exit-open-down` (Up) | 6 / 58 / 58 / 7 / 3×3 | 6 / 6 / 58 |
| `pbs-exit-open-up` | 6 / 58 / 58 / 7 / 3×3 | 6 / 6 / 58 |
| `pbs-exit-back-down` (Down) | 6 / 175 / 175 / 7 / 3×3 | 6 / 6 / 175 |
| `pbs-exit-back-up` | 6 / 175 / 175 / 7 / 3×3 | 6 / 6 / 175 |
| `pbs-exit-ok-down` | 6 / 175 / 175 / 7 / 3×3 | 6 / 6 / 175 |
| `pbs-exit-ok-up` | 6 / 175 / 175 / 7 / 3×3 | 2 / 2 / 526 |
| `pbs-presave` | 6 / 175 / 175 / 7 / 3×3 | 2 / 2 / 526 |

Up has no zone, kind, dimension, or position setter. Down's pose-copier return `0x604193c7` writes mirror `0x5962[0]` = 175 (call 3807) and mirror `0x88b2[0]` = 175 (call 3817). `work/out/trial-e/up-focus.json`.

On this Up edge the firmware reads `0x5871[0]` and `[1]` as 3, passthrough, return `0x6041a202`. It does not read or write `0x8b54[1338]`, `[163]` or `[240]`.

The stored record at `pbs-presave` is `[15,167,3,38,2,240,10,7,57,72,68,68,68,68,36,73,34,34,14,0,2,94,1,45,146,0]`. `decode` accepts it. `crc16` of the first 23 bytes is `0x922d`. The decode is zones `[6,2,2]`, positions `[175,526,526]`, size 0, dimensions all 3, steps all 1, kind 7, priority 0, aux 1, current 175.

It is not `encode(fixture B)`. The fixture encoding, from the dry import, is `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]`. The position does not go 58 → 19 → 58. Mirror position stays 58 through Up and becomes 175 on Down. This is the same stored record trial C stored.

## 3. Trial F

`OBSERVED-EMU`. The availability write and the zone-pair write are the same as trial E, including the post-seed readback 1, 1, 58 and the post-write 6, 6, 58. The additional write, after `seedWork` and before Up, is `setKey(0x5871, 0, 1)` and `setKey(0x5871, 1, 1)`. The getter readback is 3, 3 before that write and 1, 1 after it. `02-shell.txt` line 129. `work/out/trial-f/trial-write.json`.

| op | mirror zone / position / current / kind / dim | work 163 / 240 / 1338 |
|---|---|---|
| `pbs-exit-enter` | 6 / 58 / 58 / 7 / 3×3 | 6 / 6 / 58 |
| `pbs-exit-open-down` (Up) | 6 / 19 / 19 / 7 / 3×3 | 6 / 6 / 19 |
| `pbs-exit-open-up` | 6 / 19 / 19 / 7 / 3×3 | 6 / 6 / 19 |
| `pbs-exit-back-down` (Down) | 6 / 58 / 58 / 7 / 3×3 | 6 / 6 / 58 |
| `pbs-exit-back-up` | 6 / 58 / 58 / 7 / 3×3 | 6 / 6 / 58 |
| `pbs-exit-ok-down` | 6 / 58 / 58 / 7 / 3×3 | 6 / 6 / 58 |
| `pbs-exit-ok-up` | 6 / 58 / 58 / 7 / 3×3 | 2 / 2 / 526 |
| `pbs-presave` | 6 / 58 / 58 / 7 / 3×3 | 2 / 2 / 526 |

`02-shell.txt` 130–137. Live zone, kind, dimensions, position and current stay 6, 7, 3×3, 58 and 58. Availability index 5 stays 1 on the mirror, the cached alias, and the live cell.

On Up, `0x5871[0]` and `[1]` return 1, passthrough, return `0x6041a202`, at the same call numbers as trial C's 3s (1316 and 1317, and the ten later pairs). The firmware then writes `0x8b54[1338]` = 19, passthrough, return `0x6041987e`, call 2823, and reads it back as 19, passthrough, return `0x6041a202`, call 2851. The pose-copier return `0x604193c7` writes mirror `0x5962[0]` = 19 (call 2882) and mirror `0x88b2[0]` = 19 (call 2892). No zone, kind, or dimension setter. `[163]` and `[240]` are not read on this edge.

On Down, the same return writes mirror `0x5962[0]` = 58 (call 4030) and mirror `0x88b2[0]` = 58 (call 4040).

The stored record at `pbs-presave` is `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]`. That is `encode(fixture B)` byte for byte. `crc16` of the first 23 bytes is `0x7134`. The decode is zones `[6,2,2]`, positions `[58,526,526]`, size 0, dimensions all 3, steps all 1, kind 7, priority 0, aux 1, current 58.

The mirror position goes 58 → 19 on Up and 19 → 58 on Down. The live position stays 58. Yes: it is `encode(fixture B)`, with 58 → 19 → 58.

`INFERRED`. Trials E and F install the same hook and make the same availability and zone-pair writes. The added write in F is the two `0x5871` bytes. E leaves those answers at 3 and does not take the position path. F returns 1 and does. The working-copy pair `[163]` / `[240]` is written in both and is not what the Up edge reads.

## 4. Live-only availability

`OBSERVED-EMU`. MODE was 0. The setter made live `0x5a11[5]` 0 → 1. Both mirror aliases stayed 0 at index 5. No other trial write. `work/out/live-only/trial-write.json`.

On Up, call 1476 reads `0x5a11[5]` = 0, `via` mirror, return `0x6041a202`, MODE 1. The live byte at the samples is 1. The pose-copier return `0x604193c7` then writes mirror zone `0x99a1[0]` = 1 (call 1504), kind `0x84d1[0]` = 0 (call 1527), and dimensions `0x1dd1[1]` = 1 and `0x1dd1[0]` = 1 (calls 1533 and 1538). There is no position setter on Up. Down writes mirror position 175 (call 4059) and current 175 (call 4069), same return.

| op | mirror zone / position / current / kind / dim | live zone / kind / dim / position | mirror / live `[5]` |
|---|---|---|---|
| `pbs-exit-enter` | 6 / 58 / 58 / 7 / 3×3 | 6 / 7 / 3×3 / 58 | 0 / 1 |
| `pbs-exit-open-down` (Up) | 1 / 58 / 58 / 0 / 1×1 | 6 / 7 / 3×3 / 58 | 0 / 1 |
| `pbs-exit-open-up` | 1 / 58 / 58 / 0 / 1×1 | 6 / 7 / 3×3 / 58 | 0 / 1 |
| `pbs-exit-back-down` (Down) | 1 / 175 / 175 / 0 / 1×1 | 6 / 7 / 3×3 / 58 | 0 / 1 |
| `pbs-exit-back-up` | 1 / 175 / 175 / 0 / 1×1 | 6 / 7 / 3×3 / 58 | 0 / 1 |
| `pbs-exit-ok-down` | 1 / 175 / 175 / 0 / 1×1 | 6 / 7 / 3×3 / 58 | 0 / 1 |
| `pbs-exit-ok-up` | 1 / 175 / 175 / 0 / 1×1 | 6 / 7 / 3×3 / 58 | 0 / 1 |
| `pbs-presave` | 1 / 175 / 175 / 0 / 1×1 | 6 / 7 / 3×3 / 58 | 0 / 1 |

`03-shell.txt` 129–136. The zone does not stay custom. The mirror and the stored record become the single target. The live cells stay zone 6, kind 7, 3×3, position 58, because MODE 1 keeps those setter writes in the mirror.

The stored record is `[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]`. `crc16` is `0x0c8f`. The decode is zones `[1,2,2]`, positions `[175,526,526]`, size 0, dimensions `[1,1,3,3,3,3,3,3,3,3]`, steps all 1, kind 0, priority 0, aux 1, current 175. It is not `encode(fixture B)`.
