# T15k custom-target availability

Emulator only. `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`. Three counted sessions. The value sources for the plan's `valueFrom` sets are the T15j candidate cells `ref/tasks/T15j-editor-area-type-read/run-20261129-002735/work/out/cand/cells.json`. No new candidate session was started.

Controls, named by what was installed:

- **Clean hooked replay** (start 01). Candidate image, T8 overlay, combined AF-ON hook, pose hooks, session `0x120b`. No trial write and no getter divert. Through `pbs-exit-enter`. `work/out/hooked/summary.json`.
- **Trial A, mirror write** (start 02). The same hook, plus one labelled write of mirror `0x5a11[5]` = the live byte, both aliases, immediately before `pbs-exit-enter`. Then Up, Down and OK as the plan, through `pbs-presave`. `work/out/trial-a/summary.json`, `work/out/trial-a/trial-write.json`.
- **Trial B, getter passthrough** (start 03). The same hook, plus a wrapper that makes the getter pass `0x5a11` (every index) through to the live cells instead of answering from the mirror, from hook installation. Every other answer is unchanged. Through `pbs-presave`. `work/out/trial-b/summary.json`.

## 1. Mirror and live `0x5a11[0..10]`

`OBSERVED-EMU`. Start 01. At `pbs-custom-flag-clear` and at `pbs-exit-enter` the mirror, its cached alias, and the live cells are the same eleven bytes: `[1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1]`. Index 5 is 0 on both sides. `work/out/hooked/availability.json` `points`. `work/out/cmd/01-shell.txt` lines 118 and 129 (`m5 0 c5 0 l5 0`).

| index | mirror | cached alias | live | FACTORY | source |
|---|---|---|---|---|---|
| 0 | 1 | 1 | 1 | 1 | initMirror |
| 1 | 1 | 1 | 1 | 1 | initMirror |
| 2 | 1 | 1 | 1 | 1 | initMirror |
| 3 | 0 | 0 | 0 | 0 | initMirror |
| 4 | 1 | 1 | 1 | 1 | initMirror |
| 5 | 0 | 0 | 0 | 0 | initMirror |
| 6 | 0 | 0 | 0 | 0 | initMirror |
| 7 | 0 | 0 | 0 | 0 | initMirror |
| 8 | 0 | 0 | 0 | 0 | initMirror |
| 9 | 1 | 1 | 1 | 1 | initMirror |
| 10 | 1 | 1 | 1 | 1 | initMirror |

`STATIC`. The FACTORY values are `FACTORY_HALF.k5a11` in `lib_map_c1.mjs` line 25. `factorySlots` (lines 61–69) is every index of that row. `afon_hooks_v13.mjs` line 86 places `0x5a11` at mirror offset `0x2c`, 11 bytes. The live address is `state_v1.mjs` line 14, `0x62920c18`. The two mirror aliases are `EXT` `0xa031eeb0` and `EXT_CACHED` `0x6031eeb0` (`afon_hooks_v13.mjs` lines 67–68).

`STATIC`. `p-b-save` does not set `0x5a11`. `PAIRS` (`plan_v13.mjs` lines 62–71) has no `0x5a11` entry. `offer-custom` (`plan_v13.mjs` line 169) sets live `0x5a11[5]` = 1 inside `zk1e` only. The `p-b-save` ops (`plan_v13.mjs` lines 415–419) do not include it. Start 01 recorded no setter of `0x5a11` (`availability.json` `setters` is empty).

`STATIC`. `mirrorOf(null)` returns 71 bytes of `0xFF` and does not apply FACTORY (`afon_hooks_v13.mjs` lines 115–116). The profile FACTORY loop at lines 119–124 runs only for a decoded profile. `initMirror` (lines 235–243) writes each FACTORY slot into a mirror byte that is still `0xFF`, once, when MODE is 1.

`OBSERVED-EMU`. The only load in start 01 is decoded false (`work/out/hooked/session.jsonl` line 15). There is no later `afon-load`. Before the first editor entry the mirror byte is still `0xFF` (`01-shell.txt` line 13, `m5 255`). After `pbs-zcand-enter-z0` it is 0 (`01-shell.txt` line 14, `m5 0`). That is `initMirror` filling the unset byte with the FACTORY slot. The same holds for the other ten indexes: at both report points they equal FACTORY, and nothing in the plan writes them.

The live value in this replay is 0 at index 5. The 1 Sol reported is the `zk1e` candidate after `offer-custom`, which this session does not run.

## 2. Trial A

`OBSERVED-EMU`. Labelled trial. Immediately before `pbs-exit-enter`, MODE was 0 and live `0x5a11[5]` was 0. The write stored 0 at mirror offset `0x31` on both aliases, `0xa031eee1` and `0x6031eee1`. Readback was 0 and 0. The eleven bytes were already the FACTORY row, so the write did not change them. `work/out/trial-a/trial-write.json`.

`OBSERVED-EMU`. Mirror and stored record after each edge (`work/out/trial-a/samples.jsonl`, `work/out/cmd/02-shell.txt` lines 129–136). Live zone, kind and position stay 6, 7 and 58. Live `0x5a11[5]` stays 0.

| op | mirror zone / position / kind / dim[0..1] / aux | stored landscape position / current / priority |
|---|---|---|
| `pbs-exit-enter` | 6 / 58 / 7 / 3×3 / 1 | 58 / 58 / 1 |
| `pbs-exit-open-down` | 1 / 58 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-open-up` | 1 / 58 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-back-down` | 1 / 175 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-back-up` | 1 / 175 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-ok-down` | 1 / 175 / 0 / 1×1 / 1 | unchanged |
| `pbs-exit-ok-up` | 1 / 175 / 0 / 1×1 / 1 | 175 / 175 / 0 |
| `pbs-presave` | 1 / 175 / 0 / 1×1 / 1 | same as the OK up |

On Up, getter call 1476 is `0x5a11[5]` = 0, `via` mirror, `back` `0x6041a202`, MODE 1. The zone, kind and dimension setters from the pose-copier return `0x604193c7` are unchanged from the T15j hooked replay:

| n | call | value | via | back |
|---|---|---|---|---|
| 1476 | getter `0x5a11[5]` | 0 | mirror | `0x6041a202` |
| 1503 | setter `0x8b54[163]` | 1 | passthrough | `0x6041987e` |
| 1504 | setter `0x99a1[0]` | 1 | mirror | `0x604193c7` |
| 1527 | setter `0x84d1[0]` | 0 | mirror | `0x604193c7` |
| 1533 | setter `0x1dd1[1]` | 1 | mirror | `0x604193c7` |
| 1538 | setter `0x1dd1[0]` | 1 | mirror | `0x604193c7` |

`work/out/trial-a/up-focus.json`. `0x604193c7` and `0x6041987e` are the same return addresses as in the T15j decision.

The settled record at `pbs-presave` is `[15, 167, 3, 33, 2, 240, 10, 7, 57, 40, 68, 68, 66, 68, 36, 73, 34, 34, 0, 0, 2, 94, 1, 143, 12, 0]`. Full decode:

- zones `[1, 2, 2]` and positions `[175, 526, 526]` (landscape, EXIF 6, EXIF 8)
- size 0, dimensions `[1, 1, 3, 3, 3, 3, 3, 3, 3, 3]`, steps all 1
- kind 0, priority 0, aux 1, current 175

`encode(fixture B)` from the dry import is `[15, 167, 3, 38, 2, 160, 3, 7, 57, 72, 68, 68, 68, 68, 36, 73, 34, 34, 14, 0, 2, 116, 0, 52, 113, 0]` (`00-shell.txt` line 5). The settled record is not `encode(fixture B)`. The mirror position does not go 58 → 19 → 58. It stays 58 on Up and becomes 175 on Down. The live position stays 58.

## 3. Trial B

`OBSERVED-EMU`. The wrapper is installed with the combined hook, before the first op. When the getter's own finish would answer `0x5a11` from the mirror, and the return site is not `0x60a8f71c`, `0x60a8f757`, `0x60a8f76e` or `0x60a8f789`, the wrapper passes the call through. Other keys, the setter, and those four return sites are unchanged. 318 calls were diverted. In the logged window, 58 of them are `via` passthrough, and every one returned the value the hook was about to give (`divertedFrom` equals `value`). `work/out/trial-b/summary.json`, `work/out/compare.json` `trialBDivertInWindow`.

Call 1476 is again getter `0x5a11[5]`. The value is 0. `via` is passthrough, `divertedFrom` is 0, `back` is `0x6041a202`. The zone, kind and dimension setters are the same calls as trial A: 1503, 1504, 1527, 1533 and 1538, with the same values and return addresses. `work/out/trial-b/up-focus.json`.

The mirror after each edge, the live cells, and the settled record are the same as trial A (`work/out/compare.json` `trialAVersusTrialBDiffs` is empty). The settled decode is the decode in section 2. It is not `encode(fixture B)`. The position does not go 58 → 19 → 58.

`OBSERVED-EMU`. Earlier `pbs-*` rows do not change. Against the T15j hooked replay (`run-20261129-002735/work/out/hooked/samples.jsonl`), 128 ops before `pbs-exit-enter` and the two overlapping exit ops through `pbs-exit-open-down` match on screen, flag, live cells, mirror profile (`land`) and stored record. Difference count: 0. `work/out/compare.json` `earlierDiffs` and `overlapDiffs`.

The T15j samples do not contain `target` or `halfTarget`. Those arrays, the eleven `0x5a11` bytes, and the mirror profile were compared with this task's clean hooked replay for every shared op through `pbs-exit-enter`. Difference count: 0. `compare.json` `trialBVersusCleanHookedDiffs`.
