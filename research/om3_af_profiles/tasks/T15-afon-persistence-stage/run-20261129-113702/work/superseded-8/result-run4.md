# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-28 (run-only stage), file `brief.md`, sha256 `f0d3139ee97c8f2b595c66904817de53059a69e04285b0e13620b4be03fc94c6` (6537 bytes). Agent: Grok 4.7 High. EMULATOR-ONLY. No claim about stock-camera behaviour or hardware.

2. **Research baseline used:** `brief.md` (section 0 overrides the rest), `TASK.md`, and `templates/result.md`. The freeze file `work/freeze/freeze_v1.json` hashes to `9d7de0f61dac1494389f3351b1b7549b74be7c157d389f824dc080ed9bb709b6` (100748 bytes), the same value as the `--freeze-sha` argument and as `exit.json` `freezeSha` (`OBSERVED-EMU`). Input hashes: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes), `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). The same two input hashes and byte counts are on the `helper-hashes` row of `session-p-a-save.jsonl` and `session-p-a-open.jsonl` (`OBSERVED-EMU`). No disassembly.

3. **Work performed:** One launcher process, the first of brief §2, started once from the workspace root with `node26` and no added flags and no added variables. It was left running until it exited. The shell exit code was 1 and `work/out/t15r4-identity.launch/exit.json` has `"ok": false`, so the run stopped there. The other six commands were not started.

```
node26 work/harness/launch_v19.mjs identity t15r4-identity --freeze-sha 9d7de0f61dac1494389f3351b1b7549b74be7c157d389f824dc080ed9bb709b6
```

- Shell exit code: **1**. `exit.json` `childExit`: **1**.
- Launcher interval: `start` `2026-11-28T14:55:10.858Z` to `end` `2026-11-28T15:06:57.415Z`, duration **706557 ms**. The command runner reported **707113 ms**.
- `ok` / `valid` / `mode`: **false / false / "real"** (`OBSERVED-EMU`).
- `problems` verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: p-a-open Error: walk: no row matches ^Initialize All Settings$",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1310)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, and for tag `t15r4-identity`: `work/out/t15r4-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (the failing observe row), `inputs.json`, and `work/out/t15r4-identity/complete.json`, `log.jsonl`, `session-p-a-save.jsonl`, and `session-p-a-open.jsonl`. `work/harness/exitcheck_v19.mjs` `checkCompletion` and `work/harness/exec_v13.mjs` `compact` were read to interpret the completion problem strings and which fields a passing log row keeps. No disassembly.

5. **Files created:** The launcher wrote `work/out/t15r4-identity/` (159 files) and `work/out/t15r4-identity.launch/` (6 files). This report overwrites `work/result.md` and `work/evidence-manifest.json`. `work/result-impl-v19.md`, `work/evidence-manifest-impl-v19.json`, `work/result-impl-v17.md`, `work/evidence-manifest-impl-v17.json`, `work/result-impl-v15.md`, `work/evidence-manifest-impl-v15.json`, `work/result-impl.md`, and `work/evidence-manifest-impl.json` were left unchanged. Every file under the tag directories is listed in the manifest with path, sha256, and bytes (165 outputs).

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, and the `problems` array in §3. `complete.json` has `"ok": false` and the `error` in §8. `stderr.txt` is that same error and stack (1520 bytes, 15 lines). `stdout.txt` (121090 bytes) ends with the observe `done` row for `p-a-open` with `"ok": false` and the same error.
2. `OBSERVED-EMU` `log.jsonl` has 775 rows. 773 have `"pass": true`. One has `"pass": false`: `pao-rs-row` (line 775), and that same row is the only row with `"active": true`. The plan row (line 1) has no `pass` field.
3. `OBSERVED-EMU` The failing row's `problems` are `["walk: no row matches ^Initialize All Settings$"]`. `executedSoFar` is 763 and `relationsSoFar` is 2617. The preceding row, `pao-rs-seek` (line 774), has `"pass": true`.
4. `OBSERVED-EMU` The C1 Recall check that stopped the previous real identity passed here. `pao-c1-recall-ok` (line 764) has `"pass": true`, `"problems": []`, and slot source `literal:8b54[163]=5 (readback)`. `pao-c1-v1` (line 752) names that same source, and `pao-c1-v2` (line 762) names `literal:8b54[163]=10 (readback)`. Both passed.
5. `OBSERVED-EMU` `p-a-save-session-checks` (line 723) has `"pass": true`, `"problems": []`, and `nvram.final` `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326`. The log has no row whose id is `p-a-save-store-compare` and no row whose id contains `run4`.
6. `OBSERVED-EMU` `exit.json` `completion` is `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`. The tag directory has no `identity.json` and no `identity.seal.json`. It does have four `refresh-disp-*.jsonl` files and five `nvram-p-*.json` files. The log has four `*-refresh` rows and four `*-session-checks` rows, all with `"pass": true`.
7. `INFERRED` `complete.json` is the child's error record. It has `ok`, `plan`, `mode`, `error`, and `inventoryProblems`, and it has no `planSha`, `executed`, `relations`, `reproduction`, `identity`, `recorder`, `nvram`, or `run4Rows`. `exitcheck_v19.mjs` `checkCompletion` then reports executed 0/1310, "completion plan module differs", "completion relations", "completion has no identity seal", empty refresh and NVRAM lists, and "run-4 regression not run". The child error that stopped the plan is the `pao-rs-row` walk. Passing persistence detail (profile, cells, store-compare byte diffs, slot readback) is not copied onto a passing log row: `exec_v13.mjs` `compact` keeps screen, pose, flag, owner, subject, target, halfTarget, readBank, edge, and frame.

7. **Evidence for each claim:** `work/out/t15r4-identity.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`, `start`, `end`, `childExit`, `runtime`, `outputs`); `work/out/t15r4-identity/complete.json` (`ok`, `error`); `work/out/t15r4-identity.launch/stderr.txt`; `work/out/t15r4-identity.launch/stdout.txt` (last row); `work/out/t15r4-identity/log.jsonl` lines 1, 358, 389, 419, 443, 462, 465, 573, 591, 646, 647, 723, 736, and 752–775; `work/out/t15r4-identity/session-p-a-save.jsonl` lines 4, 15, 18, 19, 22, 25, 29, 30, and 33; `work/out/t15r4-identity/session-p-a-open.jsonl` lines 4, 11, 12, 13, 14, and 31. File hashes are in `work/evidence-manifest.json`. The completion-problem reading is `work/harness/exitcheck_v19.mjs` lines 127–155. The compact-field reading is `work/harness/exec_v13.mjs` lines 86–92.

8. **Tests and outcomes:**

| Process | Result |
|---|---|
| identity `t15r4-identity` | **FAIL** |
| proof `t15r4-proof` | not started |
| display-a `t15r4-display-a` | not started |
| display-b `t15r4-display-b` | not started |
| display-k2 `t15r4-display-k2` | not started |
| display-k1 `t15r4-display-k1` | not started |
| persist `t15r4-persist` | not started |

A run is valid when `exit.json` has `"ok": true`, `"valid": true`, and `"mode": "real"`. The identity run has `"mode": "real"` and `"ok": false`, `"valid": false`.

Runtime on `exit.json`: node `v26.12.1`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes (`OBSERVED-EMU`).

### identity `t15r4-identity`

Identity was to run all 21 sessions, 1,310 operations, the run-4 regression, and the seal. The plan row names the 21 sessions (`OBSERVED-EMU`, line 1). This process stopped in session `p-a-open` at `pao-rs-row`. The last passing operation row is `pao-rs-seek` (line 774).

- Command: `node26 work/harness/launch_v19.mjs identity t15r4-identity --freeze-sha 9d7de0f61dac1494389f3351b1b7549b74be7c157d389f824dc080ed9bb709b6`
- Exit code: 1 (`childExit` 1)
- Duration: 706557 ms (`2026-11-28T14:55:10.858Z` to `2026-11-28T15:06:57.415Z`). Command-runner elapsed 707113 ms.
- `ok` / `valid` / `mode`: false / false / real
- `problems` verbatim: the array in §3
- `completion` verbatim: `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`
- Operations executed / expected (`completion`): 0 / 1310. The failing log row separately records `executedSoFar` 763 (`OBSERVED-EMU`).
- Relations evaluated / failed (`completion`): the `completion` object has no `relations` key. The failing log row records `relationsSoFar` 2617 (`OBSERVED-EMU`).
- Reproduction count (`completion`): the `completion` object has no `reproduction` key
- `run4Rows` (`completion`): null
- NVRAM documents (`completion.nvram`): `[]` (no session, sha256, or seedSha256 on the completion object)
- Refresh-record counts (`completion.recorder`): `[]`
- Press reference is on log row `plan` (`OBSERVED-EMU`): `k1e-s1-down-halfTarget`. It is absent from `completion`.

`complete.json` `error` verbatim:

```
Error: p-a-open Error: walk: no row matches ^Initialize All Settings$
    at Object.walk (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v16.mjs:328:65)
    at dispatch (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/gate_v9.mjs:100:35)
    at Object.perform (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/gate_v9.mjs:66:16)
    at adapter.runSession.presence.presence (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v13.mjs:187:26)
    at async driveSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v16.mjs:459:3)
    at async drive (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v16.mjs:122:11)
    at async runZone (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/session_v4.mjs:570:5)
    at async Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v16.mjs:106:22)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v13.mjs:172:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v19.mjs:147:22
    at Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v16.mjs:126:29)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v13.mjs:172:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v19.mjs:147:22
```

`stderr.txt` is those fifteen lines (1520 bytes).

First failing log row: `pao-rs-row` (line 775). Problems verbatim:

```json
["walk: no row matches ^Initialize All Settings$"]
```

The row in full:

```json
{"id":"pao-rs-row","session":"p-a-open","pass":false,"active":true,"problems":["walk: no row matches ^Initialize All Settings$"],"executedSoFar":763,"relationsSoFar":2617}
```

Log rows: 775 (773 with `"pass": true`, 1 with `"pass": false`, 1 plan row with no `pass`). One `"active": true` row, the same failing row.

The four display refresh rows are in the log (`OBSERVED-EMU`). `completion.recorder` is still `[]`.

| id | line | pass | problems | windows | calls | outside |
|---|---|---|---|---|---|---|
| `disp-seed-a-refresh` | 358 | true | `[]` | 33 | 41515 | 41336 |
| `disp-seed-b-refresh` | 389 | true | `[]` | 33 | 41509 | 41330 |
| `disp-k2-refresh` | 419 | true | `[]` | 33 | 42456 | 42289 |
| `disp-k1-refresh` | 443 | true | `[]` | 33 | 42189 | 42024 |

#### `run4-regression`

No log row has id `run4-regression`, and no log row contains `run4`. `completion.run4Rows` is null. `problems` includes `run-4 regression not run`.

#### `*-session-checks`

Four rows. Each has `"pass": true`, `"problems": []`, and `nvram.seed` null. No other row id contains `session-checks`. There is no `p-a-open-session-checks` row.

| id | line | final sha256 |
|---|---|---|
| `p-k1e-x8-session-checks` | 465 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| `p-k2-save-session-checks` | 573 | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` |
| `p-fresh-session-checks` | 591 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| `p-a-save-session-checks` | 723 | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` |

Those four final hashes are also the sha256 of the matching `nvram-*.json` files (`OBSERVED-EMU`): `nvram-p-k1e-x8.json` and `nvram-p-fresh.json` are each 611827 bytes; `nvram-p-k2-save.json` and `nvram-p-a-save.json` are each 611829 bytes. `nvram-p-a-open.json` is also present (611829 bytes, sha256 `f57538803dc1601f7064a34a79f4a85769cb0913632437749fd861125a60d080`). Its digest is not on a session-checks row, because that row was not written. The NVRAM JSON text does not contain a `seedSha256` field. The session-trace `nvram-seed` step does (`OBSERVED-EMU`): null for `p-k1e-x8`, `p-k2-save`, `p-fresh`, and `p-a-save`; `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` for `p-a-open`.

#### Persistence relations requested by the brief

`pas-presave` (line 646), session `p-a-save`, `"pass": true`, `"problems": []`. Compact `after`: `screen` `shooting`, `poseWord` 4, `flag` 0, `owner` 0, `subject` 0, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`. The row's relation sources name `profile` (fixture A + `ref:p-k1e-x8:px8-x8-ok-up`), `mirror71` (`mirrorOf(A')`), `cells` (`codec v3: encode(A')`), and `store` (a completed store). The compact row does not carry the profile object or the cell array. The referenced EXIF 8 row `px8-x8-ok-up` (line 462) passed, and its compact `after.target` is `[14,2,2,0,27,0,39,0,0,0]` (`OBSERVED-EMU`). The session trace records the cell writes (`OBSERVED-EMU`, `session-p-a-save.jsonl`):

- line 15, `afon-load`, `decoded` false, `cells` `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]`
- line 18, `afon-store` `editor-exit`, `after` `[42767,8707,16386,1810,18489,3200,17476,17476,18724,8738,518,18436,3200,3200,15874,239]`
- line 22, `afon-store` `editor-exit`, `after` `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,12804,3200,3200,27395,192]`
- line 29, `afon-store` `editor-exit`, `after` `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`

Line 33 is `done` with `"ok": true`. No later `afon-store` row is in that file. The trace also records three AF-ON writer records: bank 0 `[36,1,3,0,3,0,3,0,0,0]` (line 19), bank 4 `[153,1,3,0,3,0,3,0,0,0]` (line 25), and bank 2 `[14,2,3,0,3,0,3,0,0,0]` (line 30, after the last store). `INFERRED` The last of those `after` arrays is the cell record still in place when `pas-presave` passed, because the check passed with an empty `problems` array and the trace has no later store. The profile object itself is not written on the passing row.

`pas-live` (line 647), session `p-a-save`, `"pass": true`, `"problems": []`. Compact `after` matches `pas-presave`. Relation sources: `slots` from `ref:p-k2-save:pk2-presave:slots` and `sizeRecord` from `ref:p-k2-save:pk2-presave:sizeRecord`. The compact row does not include `slots` or `sizeRecord`.

`p-a-save-store-compare`: no log row with that id. The store comparison is the session-level check on `p-a-save`. That row (line 723) passed with `"problems": []`, so the comparison added no failing judge result (`INFERRED` from `exitcheck` reporting relations only through `complete.json`, and from the empty `problems` array on the session-checks row). The byte differences are not written on a pass. The two final documents differ as files: `nvram-p-a-save.json` sha256 `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326`, `nvram-p-k2-save.json` sha256 `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` (`OBSERVED-EMU`).

`pao-load` (line 736), session `p-a-open`, `"pass": true`, `"problems": []`. Relation sources: `load` `literal:decoded=true`, `mirror71` `ref:p-a-save:pas-presave:mirror71`, and `mirror71` `codec v3: mirrorOf(decode(cells))`. Compact `after`: `screen` `shooting`, `poseWord` 1, `flag` 255, `owner` 255, `subject` 0, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. The session trace (`session-p-a-open.jsonl` line 11) records `afon-load` `decoded` true and `cells` `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`, the same array as the last `p-a-save` `afon-store` `after` (`OBSERVED-EMU`). The same file's writer records are bank 0 `[36,1,3,0,3,0,3,0,0,0]`, bank 4 `[153,1,3,0,3,0,3,0,0,0]`, and bank 2 `[14,2,3,0,3,0,3,0,0,0]` (lines 12–14).

`pbo-load`: absent. `pao-rs-yes`: absent. `pao-rs-back`: absent. `pco-flip`: absent. `pbs-presave`: absent. `p-b-save-store-compare`: absent. `p-art-art-compare`: absent. The process stopped in `p-a-open` at `pao-rs-row`, before those operations. The reset rows that did run, all `"pass": true` with `"problems": []`, are `pao-rs-home` (line 771), `pao-rs-menu-down` (line 772, `ident.highlight` `@A02C@Custom Mode`), `pao-rs-menu-up` (line 773, the same highlight), and `pao-rs-seek` (line 774).

`pao-c1-*` rows that are in the log, all in session `p-a-open`. Each has `"pass": true` and `"problems": []`. The slot rows do not carry a separate readback number; the relation source is the observed source string.

| line | id | observed relation |
|---|---|---|
| 752 | `pao-c1-v1` | `slot` source `literal:8b54[163]=5 (readback)` |
| 753 | `pao-c1-mode` | subject literal only |
| 754 | `pao-c1-menu-down` | `commit` true; `after.screen` `menu`; `ident.highlight` `Card Formatting` |
| 755 | `pao-c1-menu-up` | `commit` true; `ident.highlight` `Card Formatting` |
| 756 | `pao-c1-seek` | subject literal only |
| 757 | `pao-c1-custom` | subject literal only |
| 758 | `pao-c1-c1` | subject literal only |
| 759 | `pao-c1-assign` | subject literal only |
| 760 | `pao-c1-assign-ok` | subject literal only |
| 761 | `pao-c1-after-assign` | `cells` source `ref:self:pao-c1-v1:cells5b82`; `mirror71` source `ref:self:pao-c1-v1:mirror71` |
| 762 | `pao-c1-v2` | `slot` source `literal:8b54[163]=10 (readback)` |
| 763 | `pao-c1-recall` | subject literal only |
| 764 | `pao-c1-recall-ok` | `slot` source `literal:8b54[163]=5 (readback)` |
| 765 | `pao-c1-after-recall` | `cells` and `mirror71` sources as on `pao-c1-after-assign` |
| 766 | `pao-c1-home` | same cell and mirror sources; `after.screen` `shooting` |
| 767 | `pao-c1-s1-down` | `commit` true; `after.owner` 1; `after.target` `[14,2,3,0,7,0,9,0,1,0]` |
| 768 | `pao-c1-s1-up` | `commit` true; `after.owner` 0; same target |
| 769 | `pao-c1-af-down` | `edge` source `literal:{status:0,enabled:1}`; `after.owner` 2; `after.target` `[36,1,3,0,3,0,3,0,0,0]` |
| 770 | `pao-c1-af-up` | `after.owner` 0; `after.target` `[14,2,3,0,7,0,9,0,1,0]` |

9. **New versus previously established:**

1. new. This is the first real `launch_v19` identity run on freeze `9d7de0f61dac1494389f3351b1b7549b74be7c157d389f824dc080ed9bb709b6`. It fails at `pao-rs-row` with `walk: no row matches ^Initialize All Settings$`.
2. new. The recorded v17 real identity (`ref/tasks/T15-afon-persistence-stage/run-20261127-101437/work/result.md`, tag `t15r3-identity`) failed at `pao-c1-recall-ok` with slot `99a1[0]` read back 2. This v19 log's `pao-c1-recall-ok` passed, with slot source `literal:8b54[163]=5 (readback)`, and the only `"pass": false` row is `pao-rs-row`.
3. confirms brief §1. A run is valid only with `ok`, `valid`, and `mode` `"real"`. This run is `"mode": "real"` and is not valid.

10. **Remaining uncertainties.** `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, and `p-art` were not run. The run-4 regression and the identity seal were not produced. The passing `pas-presave` and `pas-live` rows do not record the profile object, the cell array, the slot table, or the size record; the cells are in the session trace, and the profile object is not. The store comparison's offset list is not in the log. The passing C1 slot rows do not record a separate readback integer. No statement is made about stock-camera behaviour or hardware.

11. **Recommended next actions.** Section 0 stops the stage at this process. The child error to take to a code stage is `pao-rs-row`: the menu walk found no row matching `^Initialize All Settings$`. The reset menu rows immediately before it passed with highlight `@A02C@Custom Mode`. `pao-c1-recall-ok` had already passed, with slot source `literal:8b54[163]=5 (readback)`. The six later commands were not started and were not retried.

12. **Deviations from the brief:** The seven harness commands were not all started: identity exited 1, and section 0 stops the stage. Digests for this report were computed with read-only `node26 -e` invocations that wrote only `work/evidence-manifest.json`. No other harness tag was started.
