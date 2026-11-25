# Cells at AF-ON editor entry

Sampled after each operation that takes MODE (`0xa031eef7`) from a value other than 1 to 1. `bank()` is 0 unless link getters `0x1db1[0]` and `0x1dc1[0]` are both 1; then pose word `0xa32c568c` value 2 selects bank 4 and value 4 selects bank 2 (`work/scripts/observe.mjs` lines 303–307; bank numbers from `afon_hooks_v10.mjs` lines 71–72). Mirror base `EXT=0xa031eeb0` (`afon_hooks_v10.mjs` line 45). Zone is the byte at `EXT+bank`. Position is the u16 at `EXT+0x0a+2*bank` (`afon_hooks_v10.mjs` lines 78–82).

A position cell equals its own bank when `0x8b54[1338]` equals the bank-0 position, `[1646]` equals bank 2, and `[1648]` equals bank 4. `163` and `240` are compared with the zone of the bank being edited.

Stock, seen at every first entry and in K2's saved M for the position cells: position 526, zone 2.

## v14 `zcand`

Pose 1, bank 0, links `[1,1]` at every entry. Source: `work/out/obs-v14-zcand/entries.jsonl`.

| Entry | 163 | 240 | 1338 | 1646 | 1648 | Zone of bank 0 | Position of bank 0 | Position cells equal their banks | 163 and 240 equal that zone |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| `zcand-enter-z0` (first) | 2 | 2 | 526 | 526 | 526 | 2 | 526 | yes | yes |
| `zcand-enter-z1` | 2 | 2 | 409 | 526 | 526 | 2 | 409 | yes | yes |
| `zcand-enter-z2` | 3 | 3 | 292 | 526 | 526 | 3 | 292 | yes | yes |
| `zcand-enter-z3` | 5 | 5 | 175 | 526 | 526 | 5 | 175 | yes | yes |
| `zcand-enter-z4` | 10 | 10 | 58 | 526 | 526 | 10 | 58 | yes | yes |
| `zcand-enter-z5` | 0 | 10 | 58 | 526 | 526 | 0 | 58 | yes | 163 yes, 240 no (10 against zone 0) |
| `zcand-enter-custom` | 1 | 1 | 58 | 526 | 526 | 1 | 58 | yes | yes |

Banks 2 and 4 stay at zone 2 and position 526 for the whole session. The first entry is the stock value. Each later entry's position cells still equal their own banks' mirror positions. `1338` carries the previous editor's position: 409, 292, 175, 58.

## v14 `candidate`

Source: `work/out/obs-v14-candidate/entries.jsonl`.

| Entry | Pose | Bank | 163 | 240 | 1338 | 1646 | 1648 | Zone of `bank()` | Position of banks 0 / 2 / 4 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `candidate-enter-land` (first) | 1 landscape | 0 | 2 | 2 | 526 | 526 | 526 | 2 | 526 / 526 / 526 |
| `candidate-enter-exif6` | 2 EXIF 6 | 4 | 2 | 2 | 292 | 526 | 526 | 2 | 292 / 526 / 526 |

The first entry is stock, and every position cell equals its own bank. At the EXIF 6 entry the bank being edited is 4, whose mirror position is 526, and `1648` is 526. `1338` is 292, which equals bank 0, the landscape cell left by the earlier landscape edit. `163` and `240` equal the zone of bank 4.

## v14 `p-a-save`

Source: `work/out/obs-v14-p-a-save/entries.jsonl`.

| Entry | Pose | Bank | 163 | 240 | 1338 | 1646 | 1648 | Zone of `bank()` | Position of banks 0 / 2 / 4 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `pas-enter-land` (first) | 1 landscape | 0 | 2 | 2 | 526 | 526 | 526 | 2 | 526 / 526 / 526 |
| `pas-enter-exif6` | 2 EXIF 6 | 4 | 2 | 2 | 292 | 526 | 526 | 2 | 292 / 526 / 526 |
| `pas-enter-x8` | 4 EXIF 8 | 2 | 2 | 2 | 292 | 526 | 409 | 2 | 292 / 526 / 409 |

The first entry is stock. At each entry every position cell equals its own bank: landscape uses `1338`, EXIF 6 uses `1648` (still 526 at that entry, because the landscape edit wrote `1338`), and EXIF 8 uses `1646` (still 526). `1648` is 409 at the EXIF 8 entry because the EXIF 6 editor wrote it, and that equals bank 4. `163` and `240` stay 2, equal to the zone.

## v15 `zcand`, for the restore contrast

Same seven entries, pose 1, bank 0. Source: `work/out/obs-v15-zcand/entries.jsonl`. The first entry matches v14 and is stock. From `zcand-enter-z1` onward, `1338` is 526 while bank 0's mirror position is the edited value, until `zcand-enter-z5`, where the mirror position has also become 526.

| Entry | 163 | 240 | 1338 | Bank 0 zone | Bank 0 position | `1338` equals bank 0 |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| `zcand-enter-z0` (first) | 2 | 2 | 526 | 2 | 526 | yes |
| `zcand-enter-z1` | 2 | 2 | 526 | 2 | 409 | no |
| `zcand-enter-z2` | 3 | 3 | 526 | 3 | 292 | no |
| `zcand-enter-z3` | 5 | 5 | 526 | 5 | 175 | no |
| `zcand-enter-z4` | 10 | 10 | 526 | 10 | 58 | no |
| `zcand-enter-z5` | 0 | 10 | 526 | 0 | 526 | yes, both 526 |
| `zcand-enter-custom` | 1 | 1 | 526 | 1 | 526 | yes, both 526 |

`1646` and `1648` stay 526, equal to banks 2 and 4. `163` and `240` match v14 at every entry, including the `240` lag at `zcand-enter-z5`.
