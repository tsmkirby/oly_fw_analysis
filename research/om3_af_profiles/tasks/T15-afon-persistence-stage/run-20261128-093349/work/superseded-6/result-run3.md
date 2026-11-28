# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-27 (run-only stage), file `brief.md`, sha256 `cd7a4a9159ff9ea418537de2ac4ed56abc0fb04235f159791a75835a0e65cc24` (6284 bytes). Agent: Grok 4.7 High. EMULATOR-ONLY. No claim about stock-camera behaviour or hardware.

2. **Research baseline used:** `brief.md` (section 0 overrides the rest), `TASK.md`, and `templates/result.md`. The freeze file `work/freeze/freeze_v1.json` hashes to `54266d1aebcbfb1539b6a5ca660f436ede0687ab73e3a39e64480a5ad0b476e3` (97907 bytes), the same value as the `--freeze-sha` argument and as `exit.json` `freezeSha` (`OBSERVED-EMU`). Input hashes: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes), `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). No disassembly.

3. **Work performed:** One launcher process, the first of brief §2, started once from the workspace root with `node26` and no added flags and no added variables. It was left running until it exited. The shell exit code was 1 and `work/out/t15r3-identity.launch/exit.json` has `"ok": false`, so the run stopped there. The other six commands were not started.

```
node26 work/harness/launch_v17.mjs identity t15r3-identity --freeze-sha 54266d1aebcbfb1539b6a5ca660f436ede0687ab73e3a39e64480a5ad0b476e3
```

- Shell exit code: **1**. `exit.json` `childExit`: **1**.
- Launcher interval: `start` `2026-11-27T15:31:56.306Z` to `end` `2026-11-27T15:39:44.230Z`, duration **467924 ms**. The command runner reported **468414 ms**.
- `ok` / `valid` / `mode`: **false / false / "real"** (`OBSERVED-EMU`).
- `problems` verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: p-a-open Error: p-a-open:pao-c1-recall-ok relation slot [literal:99a1[0]=5 (readback)] {\"got\":2}",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1310)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, and for tag `t15r3-identity`: `work/out/t15r3-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (the failing observe row), and `work/out/t15r3-identity/complete.json`, `log.jsonl`, `session-p-a-save.jsonl`, and `session-p-a-open.jsonl`. `work/harness/exitcheck_v17.mjs` `checkCompletion` and `work/harness/exec_v11.mjs` were read to interpret the completion problem strings and which fields a passing log row keeps. No disassembly.

5. **Files created:** The launcher wrote `work/out/t15r3-identity/` (159 files) and `work/out/t15r3-identity.launch/` (6 files). This report overwrites `work/result.md` and `work/evidence-manifest.json`. `work/result-impl-v17.md`, `work/evidence-manifest-impl-v17.json`, `work/result-impl-v15.md`, `work/evidence-manifest-impl-v15.json`, `work/result-impl.md`, and `work/evidence-manifest-impl.json` were left unchanged. Every file under the tag directories is listed in the manifest with path, sha256, and bytes (165 outputs).

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, and the `problems` array in §3. `complete.json` has `"ok": false` and the `error` in §8. `stderr.txt` is that same error and stack (1230 bytes, 11 lines). `stdout.txt` has 342 lines; line 342 is the observe `done` row for `p-a-open` with `"ok": false` and the same error.
2. `OBSERVED-EMU` `log.jsonl` has 764 rows. 762 have `"pass": true`. One has `"pass": false`: `pao-c1-recall-ok` (line 764). The plan row (line 1) has no `pass` field. No row has `"active": true`.
3. `OBSERVED-EMU` The failing row's `problems` are `["relation slot [literal:99a1[0]=5 (readback)] {\"got\":2}"]`. `after.screen` on that row is `"menu"`.
4. `OBSERVED-EMU` The same session's earlier C1 slot rows passed: `pao-c1-v1` (line 752) names `literal:99a1[0]=5 (readback)` and `pao-c1-v2` (line 762) names `literal:99a1[0]=10 (readback)`. Both have `"pass": true` and `"problems": []`.
5. `OBSERVED-EMU` `p-a-save-session-checks` (line 723) has `"pass": true`, `"problems": []`, and `nvram.final` `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326`. The log has no row whose id is `p-a-save-store-compare`.
6. `OBSERVED-EMU` `exit.json` `completion` is `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`. The tag directory has no `identity.json` and no `identity.seal.json`. It does have four `refresh-disp-*.jsonl` files and five `nvram-p-*.json` files. The log has four `*-refresh` rows and four `*-session-checks` rows, all with `"pass": true`.
7. `INFERRED` `complete.json` is the child's error record. It has `ok`, `plan`, `mode`, `error`, and `inventoryProblems`, and it has no `planSha`, `executed`, `relations`, `reproduction`, `identity`, `recorder`, `nvram`, or `run4Rows`. `exitcheck_v17.mjs` `checkCompletion` then reports executed 0/1310, "completion plan module differs", "completion relations", "completion has no identity seal", empty refresh and NVRAM lists, and "run-4 regression not run". The child error that stopped the plan is the `pao-c1-recall-ok` slot relation. Passing persistence detail (profile, cells, store-compare byte diffs) is written into the log only when a relation fails (`exec_v11.mjs` logs `problems` from failing judge results, and `compact` omits `mirror71`, `cells5b82`, `slots`, and `persist`).

7. **Evidence for each claim:** `work/out/t15r3-identity.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`, `start`, `end`, `childExit`, `runtime`, `outputs`); `work/out/t15r3-identity/complete.json` (`ok`, `error`); `work/out/t15r3-identity.launch/stderr.txt`; `work/out/t15r3-identity.launch/stdout.txt` line 342; `work/out/t15r3-identity/log.jsonl` lines 1, 358, 389, 419, 443, 465, 573, 591, 646, 647, 723, 736, and 752–764; `work/out/t15r3-identity/session-p-a-save.jsonl` lines 15, 18, 22, 29, and 33; `work/out/t15r3-identity/session-p-a-open.jsonl` lines 11 and 27. File hashes are in `work/evidence-manifest.json`. The completion-problem reading is `work/harness/exitcheck_v17.mjs` lines 123–151.

8. **Tests and outcomes:**

| Process | Result |
|---|---|
| identity `t15r3-identity` | **FAIL** |
| proof `t15r3-proof` | not started |
| display-a `t15r3-display-a` | not started |
| display-b `t15r3-display-b` | not started |
| display-k2 `t15r3-display-k2` | not started |
| display-k1 `t15r3-display-k1` | not started |
| persist `t15r3-persist` | not started |

A run is valid when `exit.json` has `"ok": true`, `"valid": true`, and `"mode": "real"`. The identity run has `"mode": "real"` and `"ok": false`, `"valid": false`.

Runtime on `exit.json`: node `v26.12.1`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes (`OBSERVED-EMU`).

### identity `t15r3-identity`

Identity was to run all 21 sessions, 1,310 operations, the run-4 regression, and the seal. This process stopped in session `p-a-open` at `pao-c1-recall-ok`. The last passing operation row is `pao-c1-recall` (line 763).

- Command: `node26 work/harness/launch_v17.mjs identity t15r3-identity --freeze-sha 54266d1aebcbfb1539b6a5ca660f436ede0687ab73e3a39e64480a5ad0b476e3`
- Exit code: 1 (`childExit` 1)
- Duration: 467924 ms (`2026-11-27T15:31:56.306Z` to `2026-11-27T15:39:44.230Z`). Command-runner elapsed 468414 ms.
- `ok` / `valid` / `mode`: false / false / real
- `problems` verbatim: the array in §3
- `completion` verbatim: `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`
- Operations executed / expected (`completion`): 0 / 1310
- Relations evaluated / failed (`completion`): the `completion` object has no `relations` key
- Reproduction count (`completion`): the `completion` object has no `reproduction` key
- `run4Rows` (`completion`): null
- NVRAM documents (`completion.nvram`): `[]` (no session, sha256, or seedSha256 on the completion object)
- Refresh-record counts (`completion.recorder`): `[]`
- Press reference is on log row `plan` (`OBSERVED-EMU`): `k1e-s1-down-halfTarget`. It is also absent from `completion`.

`complete.json` `error` verbatim:

```
Error: p-a-open Error: p-a-open:pao-c1-recall-ok relation slot [literal:99a1[0]=5 (readback)] {"got":2}
    at adapter.runSession.presence.presence (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v11.mjs:250:36)
    at async driveSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v14.mjs:441:3)
    at async drive (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v14.mjs:117:11)
    at async runZone (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/session_v4.mjs:570:5)
    at async Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v14.mjs:101:22)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v11.mjs:170:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v17.mjs:145:22
    at Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v14.mjs:121:29)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v11.mjs:170:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v17.mjs:145:22
```

`stderr.txt` is those eleven lines (1230 bytes).

First failing log row: `pao-c1-recall-ok` (line 764). Problems verbatim:

```json
["relation slot [literal:99a1[0]=5 (readback)] {\"got\":2}"]
```

The row in full:

```json
{"id":"pao-c1-recall-ok","session":"p-a-open","pass":false,"problems":["relation slot [literal:99a1[0]=5 (readback)] {\"got\":2}"],"commit":false,"sourceMap":{"fields":"recorded (identity pass)","relations":[{"field":"subject","source":"literal:0 (0x1e71[0])"},{"field":"slot","source":"literal:99a1[0]=5 (readback)"}]},"settle":null,"before":{"screen":"menu","poseWord":1,"flag":255,"owner":0,"subject":0,"target":[14,2,3,0,3,0,3,0,0,0],"halfTarget":[14,2,3,0,3,0,3,0,0,0],"readBank":null,"edge":{"status":0,"enabled":1},"frame":null},"after":{"screen":"menu","poseWord":1,"flag":255,"owner":0,"subject":0,"target":[14,2,3,0,3,0,3,0,0,0],"halfTarget":[14,2,3,0,3,0,3,0,0,0],"readBank":null,"edge":{"status":0,"enabled":1},"frame":null},"ident":null}
```

Log rows: 764 (762 with `"pass": true`, 1 with `"pass": false`, 1 plan row with no `pass`). No `"active": true` row.

The four display refresh rows are in the log (`OBSERVED-EMU`). `completion.recorder` is still `[]`.

| id | line | pass | problems | windows | calls | outside |
|---|---|---|---|---|---|---|
| `disp-seed-a-refresh` | 358 | true | `[]` | 33 | 41515 | 41336 |
| `disp-seed-b-refresh` | 389 | true | `[]` | 33 | 41509 | 41330 |
| `disp-k2-refresh` | 419 | true | `[]` | 33 | 42456 | 42289 |
| `disp-k1-refresh` | 443 | true | `[]` | 33 | 42189 | 42024 |

#### `run4-regression`

No log row has id `run4-regression`. `completion.run4Rows` is null. `problems` includes `run-4 regression not run`.

#### `*-session-checks`

Four rows. Each has `"pass": true` and `"problems": []`. `seed` is null on each. No other row id contains `session-checks`. There is no `p-a-open-session-checks` row.

| id | line | final sha256 |
|---|---|---|
| `p-k1e-x8-session-checks` | 465 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| `p-k2-save-session-checks` | 573 | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` |
| `p-fresh-session-checks` | 591 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| `p-a-save-session-checks` | 723 | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` |

Those four final hashes are also the sha256 of the matching `nvram-*.json` files (`OBSERVED-EMU`): `nvram-p-k1e-x8.json` and `nvram-p-fresh.json` are each 611827 bytes; `nvram-p-k2-save.json` and `nvram-p-a-save.json` are each 611829 bytes. `nvram-p-a-open.json` is also present (611829 bytes, sha256 `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326`, the same digest as `nvram-p-a-save.json`). Its `seedSha256` is not on a session-checks row, because that row was not written.

#### Persistence relations requested by the brief

`pas-presave` (line 646), session `p-a-save`, `"pass": true`, `"problems": []`. Compact `after`: `screen` `shooting`, `poseWord` 4, `flag` 0, `owner` 0, `subject` 0, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`. The row's relation sources name `profile` (fixture A + `ref:p-k1e-x8:px8-x8-ok-up`), `mirror71` (`mirrorOf(A')`), `cells` (`codec v3: encode(A')`), and `store` (a completed store). The compact row does not carry the profile object or the cell array. The session trace records the cell writes (`OBSERVED-EMU`, `session-p-a-save.jsonl`):

- line 15, `afon-load`, `decoded` false, `cells` `[0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0]`
- line 18, `afon-store` `editor-exit`, `after` `[42767,8707,16386,1810,18489,3200,17476,17476,18724,8738,518,18436,3200,3200,15874,239]`
- line 22, `afon-store` `editor-exit`, `after` `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,12804,3200,3200,27395,192]`
- line 29, `afon-store` `editor-exit`, `after` `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`

Line 33 is `done` with `"ok": true`. No later `afon-store` row is in that file. `INFERRED` The last of those `after` arrays is the cell record still in place when `pas-presave` passed, because the check passed with an empty `problems` array and the trace has no later store.

`pas-live` (line 647), session `p-a-save`, `"pass": true`, `"problems": []`. Compact `after` matches `pas-presave`. Relation sources: `slots` from `ref:p-k2-save:pk2-presave:slots` and `sizeRecord` from `ref:p-k2-save:pk2-presave:sizeRecord`. The compact row does not include `slots` or `sizeRecord`. `pk2-presave` (line 497) also has `"pass": true` and `"problems": []`; its compact `after` has `flag` 255 and the same `target` `[14,2,3,0,3,0,3,0,0,0]`.

`p-a-save-store-compare`: no log row with that id. The store comparison is the session-level check on `p-a-save`. That row (line 723) passed with `"problems": []`, so the comparison added no failing judge result (`INFERRED` from `exec_v11.mjs`, which puts failing store-compare results into `p-a-save-session-checks` `problems`). The byte differences are not written on a pass. The two final documents differ as files: `nvram-p-a-save.json` sha256 `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326`, `nvram-p-k2-save.json` sha256 `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` (`OBSERVED-EMU`).

`pao-load` (line 736), session `p-a-open`, `"pass": true`, `"problems": []`. Relation sources: `load` `literal:decoded=true`, `mirror71` `ref:p-a-save:pas-presave:mirror71`, and `mirror71` `codec v3: mirrorOf(decode(cells))`. Compact `after`: `screen` `shooting`, `poseWord` 1, `flag` 255, `owner` 255, `subject` 0, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. The session trace (`session-p-a-open.jsonl` line 11) records `afon-load` `decoded` true and `cells` `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`, the same array as the last `p-a-save` `afon-store` `after` (`OBSERVED-EMU`).

`pbo-load`: absent. `pao-rs-yes`: absent. `pao-rs-back`: absent. `pco-flip`: absent. `pbs-presave`: absent. `p-b-save-store-compare`: absent. `p-art-art-compare`: absent. The process stopped in `p-a-open` before those operations.

`pao-c1-*` rows that are in the log, all in session `p-a-open`:

| line | id | pass | observed relation |
|---|---|---|---|
| 752 | `pao-c1-v1` | true | `slot` source `literal:99a1[0]=5 (readback)`; `problems` `[]` |
| 753 | `pao-c1-mode` | true | `problems` `[]` |
| 754 | `pao-c1-menu-down` | true | `commit` true; `after.screen` `menu`; `ident.highlight` `Card Formatting` |
| 755 | `pao-c1-menu-up` | true | `commit` true; `ident.highlight` `Card Formatting` |
| 756 | `pao-c1-seek` | true | `problems` `[]` |
| 757 | `pao-c1-custom` | true | `problems` `[]` |
| 758 | `pao-c1-c1` | true | `problems` `[]` |
| 759 | `pao-c1-assign` | true | `problems` `[]` |
| 760 | `pao-c1-assign-ok` | true | `problems` `[]` |
| 761 | `pao-c1-after-assign` | true | `cells` source `ref:self:pao-c1-v1:cells5b82`; `mirror71` source `ref:self:pao-c1-v1:mirror71`; `problems` `[]` |
| 762 | `pao-c1-v2` | true | `slot` source `literal:99a1[0]=10 (readback)`; `problems` `[]` |
| 763 | `pao-c1-recall` | true | `problems` `[]` |
| 764 | `pao-c1-recall-ok` | false | `slot` got **2**; the relation source is `literal:99a1[0]=5 (readback)` |

`pao-c1-after-recall` and `pao-c1-home` are absent. The throw is at `pao-c1-recall-ok`.

9. **New versus previously established:**

1. new. This is the first real `launch_v17` identity run on freeze `54266d1aebcbfb1539b6a5ca660f436ede0687ab73e3a39e64480a5ad0b476e3`. It fails at `pao-c1-recall-ok` with slot readback `{"got":2}` against `literal:99a1[0]=5`.
2. new. The recorded v15 real identity (`ref/tasks/T15-afon-persistence-stage/run-20261125-172132/work/result.md`, tag `t15r2-identity`) failed in `zcand` at `zcand-z5-af-down`. This v17 log's only `"pass": false` row is `pao-c1-recall-ok`, after passing `p-a-save-session-checks`.
3. confirms brief §1. A run is valid only with `ok`, `valid`, and `mode` `"real"`. This run is `"mode": "real"` and is not valid.

10. **Remaining uncertainties.** `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, and `p-art` were not run. The run-4 regression and the identity seal were not produced. The passing `pas-presave` and `pas-live` rows do not record the profile object, the cell array, the slot table, or the size record; those values are in the session trace for the cells and are omitted from the compact log when the relation passes. The store comparison's offset list is not in the log. No statement is made about stock-camera behaviour or hardware.

11. **Recommended next actions.** Section 0 stops the stage at this process. The child error to take to a code stage is `pao-c1-recall-ok`: slot `99a1[0]` read back `2`, and the relation source required `5`. `pao-c1-v1` had passed that same `=5` readback, and `pao-c1-v2` had passed `=10`, both earlier in `p-a-open`. The six later commands were not started and were not retried.

12. **Deviations from the brief:** The seven harness commands were not all started: identity exited 1, and section 0 stops the stage. Digests for this report were computed with read-only `node26 -e` invocations that wrote only `work/evidence-manifest.json`. No other harness tag was started.
