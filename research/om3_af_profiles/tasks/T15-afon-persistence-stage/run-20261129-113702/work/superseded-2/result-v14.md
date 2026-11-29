# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-25 (run-only stage), file `brief.md`, sha256 `4905b136a83674ccef7f43df106aed0706dc41270223f5b44ae790cc823820cc`. Agent: Grok 4.7 High. EMULATOR-ONLY. No claim about stock-camera behaviour or hardware.

2. **Research baseline used:** `brief.md` (section 0 overrides the rest), `TASK.md`, and `templates/result.md`. The freeze file `work/freeze/freeze_v1.json` hashes to `785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0` (92364 bytes), the same value as the `--freeze-sha` argument (`OBSERVED`). Input hashes are in `work/evidence-manifest.json`: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes), `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes).

3. **Work performed:** One launcher process, the first of brief §2, started once from the workspace root with `node26` and no added flags and no added variables. It was left running until it exited. The shell exit code was 1 and `work/out/t15r1-identity.launch/exit.json` has `"ok": false`, so the run stopped there. The other six commands were not started.

```
node26 work/harness/launch_v14.mjs identity t15r1-identity --freeze-sha 785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0
```

- Shell exit code: **1**. `exit.json` `childExit`: **1**.
- Launcher interval: `start` `2026-11-25T19:40:57.021Z` to `end` `2026-11-25T19:47:08.340Z`, duration **371319 ms**. Shell elapsed **371761 ms** (shell `started_at` `2026-11-25T19:40:56.641Z`, `ended_at` `2026-11-25T19:47:08.408Z`).
- `ok` / `valid` / `mode`: **false / false / "real"** (`OBSERVED-EMU`).
- `problems` verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: p-a-save session checks differences only at offsets 2-3 and the unnamed cells (T10 classify)",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1310)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, and for tag `t15r1-identity`: `work/out/t15r1-identity.launch/exit.json`, `stderr.txt`, and `work/out/t15r1-identity/complete.json`, `log.jsonl`, the four `refresh-disp-*.jsonl` end rows, and `nvram-p-a-save.json` with `nvram-p-k2-save.json` (M and E bytes only). Harness sources read to interpret those records: `launch_v14.mjs`, `exitcheck_v14.mjs`, `exec_v8.mjs`, `plan_v4.mjs`, `relations_t15_v2.mjs`, `afon_hooks_v10.mjs`, `codec_v3.mjs`. No disassembly.

5. **Files created:** The launcher wrote `work/out/t15r1-identity/` and `work/out/t15r1-identity.launch/` (163 files). This report overwrites `work/result.md` and `work/evidence-manifest.json`. `work/result-impl.md` and `work/evidence-manifest-impl.json` were left unchanged. Every file under the tag directories is listed in the manifest with path, sha256, and bytes.

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, and the `problems` array in §3. `complete.json` has `"ok": false` and the `error` in §8. `stderr.txt` is that same error and stack (304 bytes).
2. `OBSERVED-EMU` `log.jsonl` has 723 rows. 721 have `"pass": true`. One has `"pass": false`: `p-a-save-session-checks`. The plan row has no `pass` field. No row has `"active": true`.
3. `OBSERVED-EMU` The failing row's `problems` are `["M [differences only at offsets 2-3 and the unnamed cells (T10 classify)] {\"extra\":[4,210188,210189,211428,211429]}"]`. There is no log row whose id is `p-a-save-store-compare`.
4. `OBSERVED-EMU` The final NVRAM documents `nvram-p-a-save.json` and `nvram-p-k2-save.json` both have `version` 1 and `model` `"E147"`. M is 262144 bytes in both. E is 196608 bytes in both and the two E buffers are byte-equal. M differs at 32 offsets: `2,3,4,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1474,1475,1476,210188,210189,211428,211429`.
5. `OBSERVED-EMU` At those M offsets the bytes are: offset 2 is 27 in `p-a-save` and 25 in `p-k2-save`; offset 3 is 180 and 26; offset 4 is 3 and 2; offset 210188 is 36 and 14; offset 210189 is 1 and 2; offset 211428 is 153 and 14; offset 211429 is 1 and 2.
6. `INFERRED` The 25 differing offsets from 1446 through 1476 are the unnamed-cell bytes of a 16-cell image based at 1446 (`T15_UNNAMED` in `afon_hooks_v10.mjs`). The five offsets in the log's `extra` array are the M differences outside offsets 2–3 and that image. The 32-byte sequence at 1446 occurs once in `p-a-save` M. The relation that passed with an empty detail, "the key image is located exactly once", is the reason those 25 offsets are absent from `extra`.
7. `OBSERVED-EMU` `pas-presave` and `pas-live` both have `"pass": true` and `"problems": []`. The compact `after` state on both rows is screen `shooting`, poseWord 4, flag 0, owner 0, subject 0, target `[14,2,3,0,3,0,3,0,0,0]`, halfTarget the same, edge `{status:0,enabled:1}`. The log rows do not contain `mirror71`, `cells5b82`, `slots`, `sizeRecord`, or a profile object.
8. `INFERRED` Reading the unique image at M offset 1446 as 16 little-endian uint16 cells, then `decode(recordOfCells(cells))` from codec v3, yields the profile in §8. That is the stored image the store comparison located. The passing `pas-presave` relations name that profile as fixture A plus the K1e EXIF 8 position and current, and they do not embed the value.
9. `OBSERVED-EMU` The log contains four `*-session-checks` rows, quoted in §8. It contains no `run4-regression` row. It contains no row for `pao-load`, `pbo-load`, `pao-rs-yes`, `pao-rs-back`, `pco-flip`, `pbs-presave`, any `pao-c1-*` id, or `p-art-art-compare`. The last passing operation row is `pas-sv-done`.
10. `OBSERVED-EMU` `exit.json` `completion` is `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`. The four refresh files' `kind:end` rows and the four NVRAM files are on disk; their counts and hashes are in §8. `identity.json` and `identity.seal.json` are not among the 163 tag files.
11. `INFERRED` `complete.json` is the child's error record, so it has no `executed`, `relations`, `reproduction`, `recorder`, `nvram`, or `run4Rows`. `exitcheck_v14.checkCompletion` then reports executed 0, empty recorder, empty nvram, and "run-4 regression not run", and appends those strings to `problems`. The child error that stopped the plan is the `p-a-save` session-check failure.

7. **Evidence for each claim:** `work/out/t15r1-identity.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`, `start`, `end`, `childExit`, `runtime`); `work/out/t15r1-identity/complete.json` (`ok`, `error`); `work/out/t15r1-identity.launch/stderr.txt`; `work/out/t15r1-identity/log.jsonl` lines 1, 465, 573, 591, 646, 647, 722, and 723; `work/out/t15r1-identity/refresh-disp-*.jsonl` end rows; `work/out/t15r1-identity/nvram-p-a-save.json` and `nvram-p-k2-save.json` (M and E). File hashes are in `work/evidence-manifest.json`.

8. **Tests and outcomes:**

| Process | Result |
|---|---|
| identity `t15r1-identity` | **FAIL** |
| proof `t15r1-proof` | not started |
| display-a `t15r1-display-a` | not started |
| display-b `t15r1-display-b` | not started |
| display-k2 `t15r1-display-k2` | not started |
| display-k1 `t15r1-display-k1` | not started |
| persist `t15r1-persist` | not started |

A run is valid when `exit.json` has `"ok": true`, `"valid": true`, and `"mode": "real"`. The identity run has `"mode": "real"` and `"ok": false`, `"valid": false`.

Runtime on `exit.json`: node `v26.12.1`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes (`OBSERVED-EMU`).

### identity `t15r1-identity`

Identity runs all 21 sessions, the run-4 regression, and the seal. This process stopped in the `p-a-save` session checks, after `pas-sv-done`.

- Command: `node26 work/harness/launch_v14.mjs identity t15r1-identity --freeze-sha 785cabb9c775a942ac66f337e25bcb2bbae1a262530af5f1d8d3b7ce3c823ef0`
- Exit code: 1 (`childExit` 1)
- Duration: 371319 ms (`2026-11-25T19:40:57.021Z` to `2026-11-25T19:47:08.340Z`). Shell elapsed 371761 ms.
- `ok` / `valid` / `mode`: false / false / real
- `problems` verbatim: the array in §3
- `completion` verbatim: `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`
- Operations executed / expected (`completion`): 0 / 1310
- Relations evaluated / failed (`completion`): the `completion` object has no `relations` key
- Reproduction count (`completion`): the `completion` object has no `reproduction` key
- `run4Rows` (`completion`): null
- NVRAM documents (`completion.nvram`): `[]`
- Refresh-record counts (`completion.recorder`): `[]`
- Press reference is on log row `plan` (`OBSERVED-EMU`): `k1e-s1-down-halfTarget`. It is not a key of `completion`.

`complete.json` `error` verbatim:

```
Error: p-a-save session checks differences only at offsets 2-3 and the unnamed cells (T10 classify)
    at runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v8.mjs:321:29)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v14.mjs:142:22
```

`stderr.txt` is those three lines (304 bytes).

First failing log row: `p-a-save-session-checks` (line 723). Problems verbatim:

```json
["M [differences only at offsets 2-3 and the unnamed cells (T10 classify)] {\"extra\":[4,210188,210189,211428,211429]}"]
```

The row in full:

```json
{"id":"p-a-save-session-checks","session":"p-a-save","pass":false,"problems":["M [differences only at offsets 2-3 and the unnamed cells (T10 classify)] {\"extra\":[4,210188,210189,211428,211429]}"],"nvram":{"seed":null,"final":"228f2699fbce25c38a7048edba5c685b723326acc144e838f4f0584c686f4199"}}
```

Log rows: 723 (721 with `"pass": true`, 1 with `"pass": false`, 1 plan row with no `pass`). No `"active": true` row.

#### Refresh end rows on disk

`completion.recorder` is `[]`. The four refresh files each end with (`OBSERVED-EMU`):

| session | file | windows | calls | samples | outside | orphans |
|---|---|---:|---:|---:|---:|---:|
| `disp-seed-a` | `refresh-disp-seed-a.jsonl` line 41590 | 33 | 179 | 220 | 41336 | 0 |
| `disp-seed-b` | `refresh-disp-seed-b.jsonl` line 41584 | 33 | 179 | 220 | 41330 | 0 |
| `disp-k2` | `refresh-disp-k2.jsonl` line 42546 | 33 | 167 | 223 | 42289 | 0 |
| `disp-k1` | `refresh-disp-k1.jsonl` line 42281 | 33 | 165 | 223 | 42024 | 0 |

#### NVRAM files on disk

`completion.nvram` is `[]`. The session-check rows and the files (`OBSERVED-EMU`):

| session | file | sha256 | bytes | seedSha256 |
|---|---|---|---:|---|
| `p-k1e-x8` | `nvram-p-k1e-x8.json` | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | 611827 | null |
| `p-k2-save` | `nvram-p-k2-save.json` | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` | 611829 | null |
| `p-fresh` | `nvram-p-fresh.json` | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | 611827 | null |
| `p-a-save` | `nvram-p-a-save.json` | `228f2699fbce25c38a7048edba5c685b723326acc144e838f4f0584c686f4199` | 611829 | null |

`p-k1e-x8` and `p-fresh` have the same sha256.

#### `run4-regression`

No log row has id `run4-regression`. `completion.run4Rows` is null. `problems` includes `"run-4 regression not run"`.

#### `*-session-checks` rows

Four rows. Verbatim:

```json
{"id":"p-k1e-x8-session-checks","session":"p-k1e-x8","pass":true,"problems":[],"nvram":{"seed":null,"final":"2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b"}}
{"id":"p-k2-save-session-checks","session":"p-k2-save","pass":true,"problems":[],"nvram":{"seed":null,"final":"b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97"}}
{"id":"p-fresh-session-checks","session":"p-fresh","pass":true,"problems":[],"nvram":{"seed":null,"final":"2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b"}}
{"id":"p-a-save-session-checks","session":"p-a-save","pass":false,"problems":["M [differences only at offsets 2-3 and the unnamed cells (T10 classify)] {\"extra\":[4,210188,210189,211428,211429]}"],"nvram":{"seed":null,"final":"228f2699fbce25c38a7048edba5c685b723326acc144e838f4f0584c686f4199"}}
```

#### `pas-presave` (profile A' and cells)

Log line 646, `"pass": true`, `"problems": []`. Relations recorded on the row: subject `literal:0 (0x1e71[0])`; profile `fixture A + ref:p-k1e-x8:px8-x8-ok-up (EXIF 8 position, current)`; mirror71 `mirrorOf(A')`; cells `codec v3: encode(A')`; store `a completed store`. Compact `after`: screen `shooting`, poseWord 4, flag 0, owner 0, subject 0, target and halfTarget `[14,2,3,0,3,0,3,0,0,0]`, edge `{"status":0,"enabled":1}`, frame null.

The row does not contain the profile object or the cell array. The unique 32-byte image at M offset 1446 in `nvram-p-a-save.json`, as 16 little-endian uint16 values (`OBSERVED` bytes; the identification of this image with the located key is `INFERRED`, finding 6):

| index | p-a-save | p-k2-save |
|---:|---:|---:|
| 0 | 42767 | 0 |
| 1 | 8707 | 0 |
| 2 | 16386 | 0 |
| 3 | 52370 | 0 |
| 4 | 18488 | 0 |
| 5 | 3200 | 3200 |
| 6 | 17476 | 0 |
| 7 | 17476 | 0 |
| 8 | 18724 | 0 |
| 9 | 8738 | 0 |
| 10 | 518 | 0 |
| 11 | 7172 | 0 |
| 12 | 3200 | 3200 |
| 13 | 3200 | 3200 |
| 14 | 14084 | 0 |
| 15 | 162 | 0 |

`INFERRED` codec v3 `decode(recordOfCells(...))` of the `p-a-save` column:

```json
{"zone":{"landscape":2,"exif6":2,"exif8":2},"size":0,"position":{"landscape":292,"exif6":409,"exif8":526},"dim":[3,3,3,3,3,3,3,3,3,3],"step":[1,1,1,1,1,1,1,1],"kind":3,"priority":1,"aux90d1":2,"current":526}
```

#### `pas-live`

Log line 647, `"pass": true`, `"problems": []`. Relations recorded: subject `literal:0 (0x1e71[0])`; slots `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; sizeRecord `ref:p-k2-save:pk2-presave:sizeRecord`. Compact `after` is the same object as `pas-presave`. The row does not contain the slot array or `sizeRecord`.

#### Store comparison (`p-a-save-store-compare`)

No log row uses that id. The failing relation is the `M` problem on `p-a-save-session-checks`, quoted above. Observed M and E values are findings 4 and 5. E is byte-equal. M length is 262144 on both documents. The logged `extra` offsets are 4, 210188, 210189, 211428, and 211429, with the byte pairs in finding 5.

#### Operations with no log row

The process stopped at `p-a-save-session-checks`. These ids do not appear in `log.jsonl`: `pao-load`, `pbo-load`, `pao-rs-yes`, `pao-rs-back`, `pco-flip`, `pbs-presave`, every `pao-c1-*` id, and `p-art-art-compare`.

9. **New versus previously established:** Each finding above is new for this run. The identity seal was not written. The run-4 regression did not run.

10. **Remaining uncertainties.** The passing `pas-presave` row does not embed profile A' or the cells; the profile in §8 is the codec decode of the NVRAM image at offset 1446. The log does not record the key-image base; that base is inferred from the diff mask. The meaning of M offsets 4, 210188–210189, and 211428–211429 is not stated in the log. Sessions after `p-a-save` did not run.

11. **Recommended next actions.** Review the five extra M offsets in the `p-a-save` store comparison before another emulator process. This stage stopped after the identity failure, as section 0 requires.

12. **Deviations from the brief.** The identity launch was the only harness process. After it exited 1, the other six processes were not started. Console-only `node26` commands hashed the evidence files and read the two NVRAM documents; they wrote no files other than this report and `work/evidence-manifest.json`.
