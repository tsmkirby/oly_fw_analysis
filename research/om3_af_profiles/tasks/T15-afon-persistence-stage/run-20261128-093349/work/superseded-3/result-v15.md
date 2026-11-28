# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-25 (run-only stage), file `brief.md`, sha256 `e201f3c09d5682c12eb6d9d545b4dcdaaad072136521ebbb7329d69f87e5faae` (5989 bytes). Agent: Grok 4.7 High. EMULATOR-ONLY. No claim about stock-camera behaviour or hardware.

2. **Research baseline used:** `brief.md` (section 0 overrides the rest), `TASK.md`, and `templates/result.md`. The freeze file `work/freeze/freeze_v1.json` hashes to `f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725` (94168 bytes), the same value as the `--freeze-sha` argument and as `exit.json` `freezeSha` (`OBSERVED`). Input hashes verified with `Get-FileHash`: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes), `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). No disassembly.

3. **Work performed:** One launcher process, the first of brief §2, started once from the workspace root with `node26` and no added flags and no added variables. It was left running until it exited. The shell exit code was 1 and `work/out/t15r2-identity.launch/exit.json` has `"ok": false`, so the run stopped there. The other six commands were not started.

```
node26 work/harness/launch_v15.mjs identity t15r2-identity --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725
```

- Shell exit code: **1**. `exit.json` `childExit`: **1**.
- Launcher interval: `start` `2026-11-25T22:37:00.393Z` to `end` `2026-11-25T22:39:48.100Z`, duration **167707 ms**. Shell elapsed **168133 ms**.
- `ok` / `valid` / `mode`: **false / false / "real"** (`OBSERVED-EMU`).
- `problems` verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: zcand Error: zcand:zcand-z5-af-down relation target [ref:zk1e:z5:s1-down:target] {\"got\":[14,2,0,0,1,0,1,0,0,0],\"want\":[58,0,0,0,1,0,1,0,0,0]}",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1310)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, and for tag `t15r2-identity`: `work/out/t15r2-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (final rows), and `work/out/t15r2-identity/complete.json` and `log.jsonl`. `work/harness/exitcheck_v15.mjs` `checkCompletion` was read to interpret the completion problem strings. No disassembly.

5. **Files created:** The launcher wrote `work/out/t15r2-identity/` (70 files) and `work/out/t15r2-identity.launch/` (6 files). This report overwrites `work/result.md` and `work/evidence-manifest.json`. `work/result-impl-v15.md`, `work/evidence-manifest-impl-v15.json`, `work/result-impl.md`, and `work/evidence-manifest-impl.json` were left unchanged. Every file under the tag directories is listed in the manifest with path, sha256, and bytes.

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, and the `problems` array in §3. `complete.json` has `"ok": false` and the `error` in §8. `stderr.txt` is that same error and stack (1271 bytes, 10 lines).
2. `OBSERVED-EMU` `log.jsonl` has 305 rows. 303 have `"pass": true`. One has `"pass": false`: `zcand-z5-af-down` (line 305). The plan row (line 1) has no `pass` field. No row has `"active": true`.
3. `OBSERVED-EMU` The failing row's `problems` are `["relation target [ref:zk1e:z5:s1-down:target] {\"got\":[14,2,0,0,1,0,1,0,0,0],\"want\":[58,0,0,0,1,0,1,0,0,0]}"]`. On that row, `after.target` is `[14,2,0,0,1,0,1,0,0,0]` and `after.halfTarget` is `[58,0,0,0,1,0,1,0,0,0]`.
4. `OBSERVED-EMU` Log row `zk1e-z5-s1-down` (line 170) has `"pass": true` and `after.target` `[58,0,0,0,1,0,1,0,0,0]`, the same array as the failing row's `want`.
5. `OBSERVED-EMU` `stdout.txt` line 86 records a writer step whose `bytes` are `[14,2,0,0,1,0,1,0,0,0]`. Line 87 is the observe `done` row with `"ok": false` and the same relation error.
6. `OBSERVED-EMU` The log contains no `run4-regression` row, no `*-session-checks` row, and no row for `pas-presave`, `pas-live`, `p-a-save-store-compare`, `pao-load`, `pbo-load`, `pao-rs-yes`, `pao-rs-back`, `pco-flip`, `pbs-presave`, any `pao-c1-*` id, or `p-art-art-compare`. No log row has `"session"` starting with `disp` or `p-`. Session files on disk are `session-k1e.jsonl`, `session-k2.jsonl`, `session-candidate.jsonl`, `session-zk1e.jsonl`, and `session-zcand.jsonl`.
7. `OBSERVED-EMU` `exit.json` `completion` is `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`. The tag directory has no `identity.json`, no `identity.seal.json`, no `refresh-*.jsonl`, and no `nvram-*.json`.
8. `INFERRED` `complete.json` is the child's error record. It has `ok`, `plan`, `mode`, `error`, and `inventoryProblems`, and it has no `planSha`, `executed`, `relations`, `reproduction`, `identity`, `recorder`, `nvram`, or `run4Rows`. `exitcheck_v15.mjs` `checkCompletion` then reports executed 0/1310, "completion plan module differs", "completion relations", "completion has no identity seal", empty refresh and NVRAM lists, and "run-4 regression not run". The child error that stopped the plan is the `zcand-z5-af-down` target relation.

7. **Evidence for each claim:** `work/out/t15r2-identity.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `completion`, `start`, `end`, `childExit`, `runtime`, `outputs`); `work/out/t15r2-identity/complete.json` (`ok`, `error`); `work/out/t15r2-identity.launch/stderr.txt`; `work/out/t15r2-identity.launch/stdout.txt` lines 86 and 87; `work/out/t15r2-identity/log.jsonl` lines 1, 170, and 305. File hashes are in `work/evidence-manifest.json`. The completion-problem reading is `work/harness/exitcheck_v15.mjs` lines 119–147.

8. **Tests and outcomes:**

| Process | Result |
|---|---|
| identity `t15r2-identity` | **FAIL** |
| proof `t15r2-proof` | not started |
| display-a `t15r2-display-a` | not started |
| display-b `t15r2-display-b` | not started |
| display-k2 `t15r2-display-k2` | not started |
| display-k1 `t15r2-display-k1` | not started |
| persist `t15r2-persist` | not started |

A run is valid when `exit.json` has `"ok": true`, `"valid": true`, and `"mode": "real"`. The identity run has `"mode": "real"` and `"ok": false`, `"valid": false`.

Runtime on `exit.json`: node `v26.12.1`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes (`OBSERVED-EMU`).

### identity `t15r2-identity`

Identity was to run all 21 sessions, the run-4 regression, and the seal. This process stopped in session `zcand` at `zcand-z5-af-down`. The last passing operation row is `zcand-z5-set-1df1` (line 304).

- Command: `node26 work/harness/launch_v15.mjs identity t15r2-identity --freeze-sha f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725`
- Exit code: 1 (`childExit` 1)
- Duration: 167707 ms (`2026-11-25T22:37:00.393Z` to `2026-11-25T22:39:48.100Z`). Shell elapsed 168133 ms.
- `ok` / `valid` / `mode`: false / false / real
- `problems` verbatim: the array in §3
- `completion` verbatim: `{"executed":0,"expected":1310,"identity":null,"recorder":[],"nvram":[],"run4Rows":null}`
- Operations executed / expected (`completion`): 0 / 1310
- Relations evaluated / failed (`completion`): the `completion` object has no `relations` key
- Reproduction count (`completion`): the `completion` object has no `reproduction` key
- `run4Rows` (`completion`): null
- NVRAM documents (`completion.nvram`): `[]` (no session, sha256, or seedSha256)
- Refresh-record counts (`completion.recorder`): `[]`
- Press reference is on log row `plan` (`OBSERVED-EMU`): `k1e-s1-down-halfTarget`. It is not a key of `completion`.

`complete.json` `error` verbatim:

```
Error: zcand Error: zcand:zcand-z5-af-down relation target [ref:zk1e:z5:s1-down:target] {"got":[14,2,0,0,1,0,1,0,0,0],"want":[58,0,0,0,1,0,1,0,0,0]}
    at adapter.runSession.presence.presence (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v9.mjs:248:36)
    at async driveSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v12.mjs:439:3)
    at async drive (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v12.mjs:115:11)
    at async runZone (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/session_v4.mjs:570:5)
    at async Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v12.mjs:99:22)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v9.mjs:168:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v15.mjs:143:22
    at Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v12.mjs:119:29)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v9.mjs:168:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v15.mjs:143:22
```

`stderr.txt` is those ten lines (1271 bytes).

First failing log row: `zcand-z5-af-down` (line 305). Problems verbatim:

```json
["relation target [ref:zk1e:z5:s1-down:target] {\"got\":[14,2,0,0,1,0,1,0,0,0],\"want\":[58,0,0,0,1,0,1,0,0,0]}"]
```

The row in full:

```json
{"id":"zcand-z5-af-down","session":"zcand","pass":false,"problems":["relation target [ref:zk1e:z5:s1-down:target] {\"got\":[14,2,0,0,1,0,1,0,0,0],\"want\":[58,0,0,0,1,0,1,0,0,0]}"],"commit":true,"sourceMap":{"fields":"recorded (identity pass)","relations":[{"field":"subject","source":"literal:0 (0x1e71[0])"},{"field":"target","source":"ref:zk1e:z5:s1-down:target"}]},"settle":null,"before":{"screen":"shooting","poseWord":1,"flag":0,"owner":0,"subject":0,"target":[14,2,2,0,27,0,39,0,0,0],"halfTarget":[14,2,2,0,27,0,39,0,0,0],"readBank":null,"edge":{"status":0,"enabled":1},"frame":null},"after":{"screen":"shooting","poseWord":1,"flag":0,"owner":2,"subject":0,"target":[14,2,0,0,1,0,1,0,0,0],"halfTarget":[58,0,0,0,1,0,1,0,0,0],"readBank":0,"edge":{"status":0,"enabled":1},"frame":null},"ident":{"title":"19a0f247d22625e54bb1ea773998e8886a8591151390eb27af9b5d4ac6e3ea69","highlight":null,"screen":"shooting"}}
```

Log rows: 305 (303 with `"pass": true`, 1 with `"pass": false`, 1 plan row with no `pass`). No `"active": true` row.

#### `run4-regression`

No log row has id `run4-regression`. `completion.run4Rows` is null. `problems` includes `run-4 regression not run`.

#### `*-session-checks`

The log contains no row whose id contains `session-checks`. There is no pass, problems, or nvram value to quote for those rows.

#### Persistence relations requested by the brief

None of these operation ids appear in `log.jsonl`. The process stopped in core session `zcand` before any persistence session.

| Operation | In `log.jsonl` |
|---|---|
| `pas-presave` | absent |
| `pas-live` | absent |
| `p-a-save-store-compare` | absent |
| `pao-load` | absent |
| `pbo-load` | absent |
| `pao-rs-yes` | absent |
| `pao-rs-back` | absent |
| `pco-flip` | absent |
| `pbs-presave` | absent |
| `pao-c1-*` | absent |
| `p-art-art-compare` | absent |

9. **New versus previously established:**

1. new. This is the first real `launch_v15` identity run on freeze `f5952a7273b840963afc3e53d11b124be0a8045ce001374034df11ed4a630725`. It fails at `zcand-z5-af-down`.
2. new. The recorded v14 real identity (`work/result-impl-v15.md`, tag `t15r1-identity`) failed later, at `p-a-save-session-checks`. This v15 run does not reach that operation.
3. confirms brief §1. A run is valid only with `ok`, `valid`, and `mode` `"real"`. This run is `"mode": "real"` and is not valid.

10. **Remaining uncertainties.** Later sessions, the run-4 regression, the identity seal, the display refresh records, and the persistence NVRAM documents were not produced, because the child threw at `zcand-z5-af-down`. Whether those later checks would pass is not determined by this run. No statement is made about stock-camera behaviour or hardware.

11. **Recommended next actions.** Section 0 stops the stage at this process. The child error to take to a code stage is the `zcand-z5-af-down` target relation: got `[14,2,0,0,1,0,1,0,0,0]`, want `[58,0,0,0,1,0,1,0,0,0]` from `ref:zk1e:z5:s1-down:target`. The six later commands were not started and were not retried.

12. **Deviations from the brief:** none.
