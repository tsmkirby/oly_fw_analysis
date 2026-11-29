# T15n source: where `0x5871` comes from

Brief version 2026-11-29. Four counted emulator starts, plus dry import 00 which does not call `runZone`. The ledger is `work/out/cmd/ledger.md`. Ghidra's launcher `tools\bin\run-ghidra.cmd` is not in this workspace (`tools\bin` has `node26.cmd` only). Addresses below are bytes of `inputs/00_0100_50000020.decoded.bin`, image base `0x60021020`, decoded with the instruction lengths in `om-emu/emu/src/core/cpu.mjs`. A window is cited only where a scanned call or an observed return address fixes the alignment.

## 1. Writers of `0x5871`

The live cell is `0x62920be4`, two bytes, indexes 0 and 1 (`work/out/static-key.json`). Samples read the getter `0x60063380` and the same two memory bytes. They match on every row of both watches.

### Hooked `p-b-save`, session start through `pbs-exit-enter` (start 01)

Installed: candidate image, T8 overlay, combined AF-ON hook, pose path, session `0x120b`. Passthrough only.

`OBSERVED-EMU` There is no setter of `0x5871` in this window. `work/out/watch-pbs/setters.json` is `[]`. `summary.json` has `setterCount` 0 and `calls` 0. `samples.jsonl` has 130 rows (session-start plus 129 ops) and every row is `3,3` for both the getter and memory.

`OBSERVED-EMU` The first sample is already `3,3`, before op 1 (`work/out/cmd/01-stdout.txt` line 13). The last sample, `pbs-exit-enter`, is still `3,3`, with live zone 6, kind 7, position 58, current 58 (`01-stdout.txt` line 173).

`STATIC` No plan op sets this key. `PAIRS` in `plan_v13.mjs` lines 62–71 is `0x99a1`, `0x84d1`, `0x1dd1`, `0x88b2`, `0x5962`, `0x9a41`, `0x1df1`. Dry import 00 printed `plan-5871-writes pbs 0 zk1e 0` (`00-stdout.txt` line 4).

`STATIC` The combined hook does not answer this key. `LAYOUT` (`afon_hooks_v13.mjs` lines 78–89) has no `0x5871` entry. The getter passthroughs when the key is absent (lines 499–520) and the setter passthroughs when the key is absent (lines 560–561). Dry import printed `layout-has-5871 no` (`00-stdout.txt` line 13).

`OBSERVED-EMU` The value `3,3` is therefore not set by a plan `set` op, by the hook, or by any setter after the watch was installed. The watch is installed at the start of `drive()`, which is after `runZone` has opened the session and idled. The ROM registration default for the key is `00 00` (`static-key.json`, record `0x600e571c`). The bytes are already `3,3` at the first sample. The writer of that `3` is outside this window. No further start was spent to hook the boot path.

### T15j candidate control, session start through `edit-open-down` (start 02)

Installed: candidate image, T8 overlay, pose hooks, session `0x120b`. No combined hook. The ops are `zoneK1eSession` plus `edit-open-down`.

`OBSERVED-EMU` Session-start is `3,3` (`02-stdout.txt` line 11). It stays `3,3` through `zk1e-z5-s1-up` (line 66: live zone 1, kind 0, position 58) and through every later op until `seek-3-dial`. `samples.jsonl` has 83 rows. The rows that are not `3,3` are `seek-3-dial`, `zk1e-zone-custom-down`, `zk1e-zone-custom-up`, `custom-s1-down`, `custom-s1-up`, and `edit-open-down`, all `1,1`.

`OBSERVED-EMU` The only setters are on `seek-3-dial`. `work/out/watch-cand/setters.json`:

| n | index | value | via | return | op | MODE at `0xa031eef7` | caller |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | passthrough | `0x604193c7` | `seek-3-dial` | 255 | firmware |
| 2 | 0 | 1 | passthrough | `0x604193c7` | `seek-3-dial` | 255 | firmware |

Index 1 is written first, then index 0. Both values are 1. `summary.json` has `setterCount` 2. `edit-open-down` does not write the key; it still reads `1,1` (`02-stdout.txt` line 95) while live position and current move to 19.

`STATIC` `0x604193c7` is the instruction after the setter call. Bytes at `0x604193c0` are `dd 71 a0 c4 ff f0 28`, a 7-byte `call 0x60063431` (mask `0xf0`, size `0x28`), and `0x604193c7` is `df e0 14` (`ret`). `work/out/pose-align.txt` lines 185–186. The hook names this return the pose copier (`afon_hooks_v13.mjs` lines 28 and 217). This control does not install that hook, and the recorded `via` is passthrough, so the write is the stock setter.

`STATIC` The routine that contains that call begins at `0x6041937f` on the same aligned walk (a `ret` at `0x6041937c`, then this routine, then the setter call, then `ret`). Direct calls that reach `0x604193c0` without an intervening `ret` are `cd` at `0x60419377`, `0x60419cae`, `0x60419cf5`, and `0x60419d3e`, each targeting `0x6041937f` (`work/out/pose-callers.txt`). The setter's own return address does not say which of those four entered the routine on `seek-3-dial`.

`INFERRED` The op that sets this session's value to `1,1` is `seek-3-dial`. The writer is the stock pose-copier setter call at `0x604193c0`, not a plan `set` op and not a hook path. The `3,3` that the session starts with is the same pre-plan value as in `p-b-save`, and no op before `seek-3-dial` changes it.

## 2. What `0x5871` is

`STATIC` Key `0x5871` is slot `0x587`, type nibble 1, so the width rule `(key & 3) || 4` gives one byte. It is registered once, in bank 7. Record ROM `0x600e571c`, count 2, width 1, live `0x62920be4` (live offset 1252), ROM defaults `00 00`. The bank-7 walk that produced this also reproduces the known cells `0x5962` at `0x62920bf0`, `0x5a11` at `0x62920c18`, `0x84d1` at `0x62920fa5`, `0x88b2` at `0x629526c0`, and `0x99a1` at `0x6295946c` (`static-key.json`). There are 1215 bank-7 records; the zero key is at `0x6011fe20`.

`STATIC` Two UI-id map rows bind the key. Below-2256 map, four bytes each (`u16` key, `u16` index):

| UI id | address | bytes | index | label |
| --- | --- | --- | --- | --- |
| 1987 | `0x60627468` | `71 58 00 00` | 0 | `MODE_AF_AREA_STEP_VERTICAL` |
| 1988 | `0x6062746c` | `71 58 01 00` | 1 | `MODE_AF_AREA_STEP_HORIZONTAL` |

The labels are the fixed-width names for those ids (`ref/analysis/review/setting-name-candidates.json` lines 7956 and 7960, stride 52). The map scan found no other UI id, in the below-2256 map or the 3000, 10000, or 15000 maps, whose key halfword is `0x5871`.

`STATIC` The descriptor table at `0x6061912c`, stride 20, gives each id a value list:

| UI id | descriptor | value table | count | stride | values |
| --- | --- | --- | --- | --- | --- |
| 1987 | `0x606204b8` | `0x60618180` | 5 | 1 | 1, 2, 3, 4, 5 |
| 1988 | `0x606204cc` | `0x60618185` | 8 | 1 | 1, 2, 3, 4, 5, 6, 7, 8 |

`STATIC` The tables store those values themselves. 1 and 3 both occur in the vertical list and in the horizontal list. The registration default `0` occurs in neither list. The image has no `mov` immediate of `0x5871` (`static-key.json` `movImm16` and `movImm32` are empty). A raw halfword `71 58` occurs 159 times; two of those are the map rows above. The others are not key immediates at an instruction boundary. The checked sites `0x6041f98b` and `0x60421239` fall inside neighbouring instructions (`decode-windows.txt`).

`STATIC` `0x6041a202` is not a `0x5871` caller. The bytes at `0x6041a1f9` are `1c`, `1d`, `dd 85 91 c4 ff c0 0c` (`call 0x60063380`, mask `0xc0`, size `0x0c`), then `df 00 04` (`ret`) at `0x6041a202` (`decode-windows.txt` lines 8–11). The call scan finds 52 call sites of `0x6041a1f9` (line 2 of that file). They share this wrapper. The key is in a register at the call, which is why a getter return of `0x6041a202` does not name the key.

`STATIC` The writer found in question 1 calls the setter, not this getter wrapper. Its callers are the four `cd` sites in section 1. `LAYOUT` does contain a different step key, `0x1de1` (`afon_hooks_v13.mjs` line 87). That entry is not `0x5871`, and the hook's setter routes only `LAYOUT` keys into the mirror (lines 560–568).

`INFERRED` As far as these bytes show, `0x5871[0]` holds the vertical AF-area step and `0x5871[1]` the horizontal step, and 1 and 3 are two of the listed step values. The stock custom-zone dial writes 1 into both indexes. The value 3 is the pair present before the first plan op. The only menu bindings of this key are UI 1987 and UI 1988.

## 3. Zone sequence

`p-b-save` runs the filtered zone-candidate ops (`plan_v13.mjs` lines 412–418): `ZONE_NAV` is z0 through z5 (lines 53–60), then the custom construction is `pairOps` of the custom S1 state (lines 187–191 and 204–209). `0x5871` is not in `PAIRS`.

`OBSERVED-EMU` No op of that sequence changes the key. It is `3,3` at session-start and `3,3` after z5 and after the custom pair sets. After the last pre-custom zone, `pbs-zcand-z5-af-up`, the sample is `3,3` with live zone 1, kind 0 (`01-stdout.txt` line 148). The next op, `pbs-zcand-enter-custom`, is still `3,3` (line 150). `pbs-custom-live-99a1` sets the live zone to 6 and leaves the step at `3,3` (line 160). `pbs-exit-enter` is still `3,3` (line 173).

`OBSERVED-EMU` The stock `zk1e` sequence has the same `3,3` at that point. `zk1e-z5-s1-up` is `3,3`, live zone 1, kind 0, position 58 (`02-stdout.txt` line 66). It is also `3,3` after every earlier zone in that sequence, and after `seek-0` through `seek-2`. The next change is `seek-3-dial`, which selects live zone 6, kind 7, and the pose copier writes the step to `1,1` (line 90). `p-b-save` does not run `seek-3-dial`. Its custom construction copies zone, kind, dimensions, and position, and leaves the step at the `3,3` it started with.

`INFERRED` 3 is the value the stock sequence still holds after z5, the last `ZONE_NAV` zone before the custom block, and it is the same value held after every earlier zone. z5 does not store it. The stock value written when the custom zone is selected is 1, by `seek-3-dial`.

## 4. Trial G and Trial G0

Both are clean hooked replays of `p-b-save` through `pbs-presave`. Installed: candidate image, T8 overlay, combined AF-ON hook, pose path, session `0x120b`. The trial writes are the only non-passthrough instrumentation.

Before `pbs-exit-enter`, while the mode byte at `0xa031eef7` was 0, the setter wrote live `0x5a11[5]` = 1 and the two mirror aliases were written to 1. Readback: `avail.after.liveMem[5]` is 1, and `avail.mirror.mirror5` and `cached5` are 1 at `0xa031eee1` and `0x6031eee1` (`work/out/trial-g/trial-write.json`; Trial G0's file matches). After `seedWork` on that enter, Trial G called the setter for `0x5871` index 0 and index 1. Trial G0 called it for index 0 only. The trial compared `0x8b54[163]` and `[240]` before and after those calls and threw if they changed. They stayed 1 and 1 (`03-stdout.txt` line 173; `04-stdout.txt` line 173).

`OBSERVED-EMU` The `0x5871` setters in these sessions are only those trial calls. Both return `0xa2100007`, `via` passthrough, MODE 1, caller `harness`, `trial` `trial-g` or `trial-g0` (`work/out/trial-g/setters.json`, `work/out/trial-g0/setters.json`). That is `setKey` in `work/scripts/trace.mjs` after `gate.perform` of `pbs-exit-enter` returns. The setter passthroughs because the key is not in `LAYOUT` (`afon_hooks_v13.mjs` lines 560–561).

### Cells on each edge

Live cells are the half-press keys. Mirror cells are the landscape profile. `0x5a11[5]` stays 1 on the mirror and in the live availability array. `0x5871` stays at the trial value. Full rows are in each run's `edges.json`.

Trial G, live `0x5871` = `1,1`:

| op | live zone, kind, dim, pos, cur | mirror zone, kind, dim, pos, cur, step | `0x8b54` 163, 240, 1338 |
| --- | --- | --- | --- |
| `pbs-exit-enter` | 6, 7, all 3, 58, 58 | 6, 7, all 3, 58, 58, all 1 | 1, 1, 58 |
| `pbs-exit-open-down` (Up) | 6, 7, all 3, 58, 58 | 6, 7, all 3, 19, 19, all 1 | 1, 1, 19 |
| `pbs-exit-open-up` | 6, 7, all 3, 58, 58 | 6, 7, all 3, 19, 19, all 1 | 1, 1, 19 |
| `pbs-exit-back-down` (Down) | 6, 7, all 3, 58, 58 | 6, 7, all 3, 58, 58, all 1 | 1, 1, 58 |
| `pbs-exit-back-up` | 6, 7, all 3, 58, 58 | 6, 7, all 3, 58, 58, all 1 | 1, 1, 58 |
| `pbs-exit-ok-down` | 6, 7, all 3, 58, 58 | 6, 7, all 3, 58, 58, all 1 | 1, 1, 58 |
| `pbs-exit-ok-up` | 6, 7, all 3, 58, 58 | 6, 7, all 3, 58, 58, all 1 | 2, 2, 526 |
| `pbs-presave` | 6, 7, all 3, 58, 58 | 6, 7, all 3, 58, 58, all 1 | 2, 2, 526 |

Trial G0 is the same table with live `0x5871` = `1,3` on every one of those edges. Mirror step stays all 1s. Live position and current stay 58. Mirror position and current go 58, then 19 on Up, then 58 on Down.

`OBSERVED-EMU` Up's position setters, on `pbs-exit-open-down`, from `focus-setters.json` in both trials:

| key | value | via | return | MODE | caller |
| --- | --- | --- | --- | --- | --- |
| `0x8b54[1338]` | 19 | passthrough | `0x6041987e` | 1 | firmware |
| `0x5962[0]` | 19 | finish | `0x604193c7` | 1 | firmware |
| `0x88b2[0]` | 19 | finish | `0x604193c7` | 1 | firmware |

Down's position setters, on `pbs-exit-back-down`, are the same three sites with value 58. `via` finish is the combined hook storing a `LAYOUT` key into the mirror (`afon_hooks_v13.mjs` lines 560–568). The working-copy write at `0x6041987e` passthroughs.

`OBSERVED-EMU` At OK-up the existing leave path restores `0x8b54[163]` from 1 to 2, `[240]` from 1 to 2, and `[1338]` from 58 to 526 (`work/out/trial-g/session.jsonl` line 44, `why` `leave-direct-900d`; the same line in `work/out/trial-g0/session.jsonl`). That restore is the hook already in the replay. The trial did not write those cells, and they are still 1, 1, 58 on OK-down.

### Stored record

`OBSERVED-EMU` At `pbs-exit-ok-up` and at `pbs-presave`, both trials store the same record, and it is `encode(fixture B)` byte for byte. The dry import printed that encoding (`00-stdout.txt` line 2). The stored bytes are:

`15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0`

CRC of the used prefix is 28980, which is `0x7134`. `recordEqualsEncodeB` is true (`03-stdout.txt` lines 182–183, `04-stdout.txt` lines 182–183).

Full decode, both trials, at `pbs-presave`:

| field | value |
| --- | --- |
| zone | landscape 6, EXIF 6 = 2, EXIF 8 = 2 |
| position | landscape 58, EXIF 6 = 526, EXIF 8 = 526 |
| current | 58 |
| size | 0 |
| dim | 3, 3, 3, 3, 3, 3, 3, 3, 3, 3 |
| step | 1, 1, 1, 1, 1, 1, 1, 1 |
| kind | 7 |
| priority | 0 |
| aux `0x90d1` | 1 |

`OBSERVED-EMU` The mirror and the working copy go 58 → 19 on Up and 19 → 58 on Down. Live position and current stay 58. The stored landscape position and current are 58. That holds for Trial G (`0x5871` = `1,1`) and for Trial G0 (`0x5871` = `1,3`).

`INFERRED` With the pair left at the `seedWork` values 1 and 1, and with availability 1, both of these step writes are followed by `encode(fixture B)` and by that 58 → 19 → 58 mirror path. This task did not also run the pair at 1,1 with the step left at `3,3`, so these two trials do not separate index 0 from the availability write.
