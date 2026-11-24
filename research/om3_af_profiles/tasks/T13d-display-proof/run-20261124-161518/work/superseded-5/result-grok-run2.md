# T13d-display-proof result

Run-only stage, second run. Tag prefix `t13d2`. EMULATOR-ONLY. Every claim below is about this emulator run.

1. **Task identifier and brief version used:**
   - Task: `T13d-display-proof`.
   - Brief: `brief.md`, version line "2026-11-21 (run-only stage, second run)". SHA-256 of `brief.md`: `47a9db6b445258912c84bf042501acfbf354c5d0bbfe221b345e9cb17e8353ac` (4776 bytes).
   - `TASK.md` SHA-256: `589343f9c8063d2c3c705ae985b2006b860fc842c2a4e7c4d0c0c4778c9e9f32` (2327 bytes).
   - Result template: `templates/result.md`.

2. **Research baseline used:**
   - Read `TASK.md`, `brief.md`, and `templates/result.md`.
   - `work/superseded-*` was left unread.
   - Freeze digest required by the brief and recorded by the launcher in `work/out/t13d2-identity.launch/exit.json` `freezeSha`: `14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b`. The launcher accepted that digest. This report does not recompute the freeze tree.
   - Input binaries, recomputed while writing this report, match the `helper-hashes` resources row the identity process wrote to `work/out/t13d2-identity.launch/stdout.txt`:
     - `inputs/00_0100_50000020.decoded.bin`: 33554368 bytes, SHA-256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`.
     - `inputs/02_0106_458c0020.decoded.bin`: 143523776 bytes, SHA-256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`.
   - Runtime recorded in `exit.json`: `node26` `v26.12.1` at `C:/Dev/OM3-research/tooling/node-v26.12.1-win-x64/node.exe`, 105319752 bytes, SHA-256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`.

3. **Work performed:**
   - One harness process, from the workspace root, then stop. The process exited 1 and `exit.json` has `"ok": false`, so processes 2–6 were not started.
   - Command:

     `node26 work/harness/launch_v9.mjs identity t13d2-identity --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b`

   - Exit code: **1**.
   - Duration: `exit.json` `start` `2026-11-21T15:56:44.298Z`, `end` `2026-11-21T15:59:43.002Z`, interval **178704 ms**. The shell that waited for the same process reported **179106 ms**.
   - `ok`: **false**. `valid`: **false**. `mode`: **"real"**. `childExit`: **1**.
   - `problems` verbatim from `work/out/t13d2-identity.launch/exit.json`:

     ```
     [
       "child exit 1",
       "completion not ok: Error: disp-seed-a Error: disp-seed-a:seed-a-e9 relation target [literal:T9d record for owner 2] {\"got\":[17,2,3,0,1,0,1,0,0,0],\"want\":[17,2,3,0,3,0,3,0,0,0]}",
       "completion plan module differs",
       "completion does not list exactly the plan operations (0/436)",
       "completion relations",
       "completion has no identity seal",
       "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]"
     ]
     ```

   - `completion` object verbatim (the keys present in `exit.json`):

     ```
     {
       "executed": 0,
       "expected": 436,
       "identity": null,
       "recorder": []
     }
     ```

     That object has no `relations`, `reproduction`, or `pressReference` key. From `completion`, operations are 0 executed / 436 expected, the relations counter is absent, the reproduction count is absent, the refresh-record list is empty (so windows, calls, and samples are absent), and the press reference is absent.
   - `work/out/t13d2-identity/complete.json` `error` verbatim:

     ```
     Error: disp-seed-a Error: disp-seed-a:seed-a-e9 relation target [literal:T9d record for owner 2] {"got":[17,2,3,0,1,0,1,0,0,0],"want":[17,2,3,0,3,0,3,0,0,0]}
         at adapter.runSession.presence.presence (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/exec_v3.mjs:170:36)
         at async driveSession (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/real_v7.mjs:361:3)
         at async drive (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/real_v7.mjs:102:11)
         at async runZone (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/session_v2.mjs:502:5)
         at async Object.runSession (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/real_v7.mjs:89:22)
         at async runPlan (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/exec_v3.mjs:98:5)
         at async file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/run_v9.mjs:133:22
         at Object.runSession (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/real_v7.mjs:105:29)
         at async runPlan (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/exec_v3.mjs:98:5)
         at async file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/run_v9.mjs:133:22
     ```

     `complete.json` also has `"ok": false`, `"plan": "identity"`, `"mode": "real"`, `"inventoryProblems": []`. It has no `executed`, `relations`, `reproduction`, `pressReference`, `planSha`, or `identity` field.
   - `work/out/t13d2-identity.launch/stderr.txt` is the same error text through the first `run_v9.mjs:133:22` frame (1192 bytes).
   - Log rows with `"pass": false` or `"active": true`: `log.jsonl` has one `"pass": false` row, line 355, id `seed-a-e9`. It has no `"active"` field. No row has `"active": true`.
   - First failing operation id: **`seed-a-e9`** (session `disp-seed-a`). Problems verbatim:

     `relation target [literal:T9d record for owner 2] {"got":[17,2,3,0,1,0,1,0,0,0],"want":[17,2,3,0,3,0,3,0,0,0]}`

   - Not started, because section 0 requires a stop here:
     - `node26 work/harness/launch_v9.mjs proof t13d2-proof --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity`
     - `node26 work/harness/launch_v9.mjs display-a t13d2-display-a --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity`
     - `node26 work/harness/launch_v9.mjs display-b t13d2-display-b --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity`
     - `node26 work/harness/launch_v9.mjs display-k2 t13d2-display-k2 --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity`
     - `node26 work/harness/launch_v9.mjs display-k1 t13d2-display-k1 --freeze-sha 14414d46dc03b477bfdbeb4513375cff98f08f46be9d48372f5624a14106df5b --identity t13d2-identity`

4. **Files examined:**
   - `brief.md`, `TASK.md`, `templates/result.md`.
   - `work/out/t13d2-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (settle-late-return lines compared with the session log).
   - `work/out/t13d2-identity/complete.json`, `log.jsonl`, `session-k1e.jsonl`, `session-k2.jsonl`, `session-candidate.jsonl`, `session-zk1e.jsonl`, `session-zcand.jsonl`, `session-disp-seed-a.jsonl`.
   - Harness sources read only to name fields already present in those outputs: `launch_v9.mjs`, `exitcheck_v9.mjs`, `exec_v3.mjs`, `real_v7.mjs`, `session_v2.mjs`.

5. **Files created:**
   - The launcher wrote `work/out/t13d2-identity/` (81 files) and `work/out/t13d2-identity.launch/` (6 files). Every one is listed in `work/evidence-manifest.json`. Recomputed SHA-256 and byte length of the 81 child files match `exit.json` `outputs`.
   - This report writes `work/result.md` and `work/evidence-manifest.json`.
   - A 2-byte file `work/out/_hash_list.json` containing the bytes `no` was created while preparing hashes. It is outside both tag directories. Removal was refused. See section 12.

6. **Findings:**

   1. `OBSERVED-EMU` The identity process exited 1. `exit.json` records `ok` false, `valid` false, `mode` `"real"`, `childExit` 1, and the seven `problems` strings in section 3. A valid run requires `ok` true, `valid` true, and `mode` `"real"`. This run is not valid.
   2. `OBSERVED-EMU` `completion.executed` is 0 and `completion.expected` is 436. `completion.identity` is null. `completion.recorder` is `[]`. The completion object omits relations, reproduction, and press reference. The tag directory contains no `identity.json`, no `identity.seal.json`, and no `refresh-*.jsonl`.
   3. `OBSERVED-EMU` `log.jsonl` has 355 lines. Line 1 is the plan row: sessions `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`, and `pressReference` `k1e-s1-down-halfTarget`. The other 354 lines are operation rows. Pass counts: `k1e` 30, `k2` 36, `candidate` 51, `zk1e` 81, `zcand` 128, `disp-seed-a` 27. Fail count: `disp-seed-a` 1 (`seed-a-e9`). Those 354 rows carry 1279 `sourceMap.relations` entries. One problem string begins with `relation`, on `seed-a-e9`.
   4. `OBSERVED-EMU` Session logs `session-k1e.jsonl`, `session-k2.jsonl`, `session-candidate.jsonl`, `session-zk1e.jsonl`, and `session-zcand.jsonl` each end with `step` `done` and `ok` true, and contain zero `settle-late-return` rows. `session-disp-seed-a.jsonl` line 36 is `step` `done`, `ok` false, with the `seed-a-e9` target error. There is no `session-disp-seed-b.jsonl`, `session-disp-k2.jsonl`, or `session-disp-k1.jsonl`, and `log.jsonl` has no row for those three sessions.
   5. `OBSERVED-EMU` The only `"pass": false` operation is `disp-seed-a` / `seed-a-e9` (`log.jsonl` line 355). Its single problem is the target relation quoted in section 3. On that row, `before.target` is `[17,2,3,0,3,0,3,0,0,0]`, `after.target` is `[17,2,3,0,1,0,1,0,0,0]`, and `owner` is 2 both before and after. The want array in the problem equals `before.target`. The deadline relation is listed in `sourceMap.relations` and is absent from `problems`.
   6. `OBSERVED-EMU` Settle samples exist only for `disp-seed-a` edges `seed-a-e0` through `seed-a-e9` (`log.jsonl` lines 346–355). Each `boundNs` is 599607940. Every sample time is within `t0 + boundNs` (`over` count 0 on each edge). Largest actual sample time relative to `t0` (`max(times) - t0`):

      | edge | log line | samples | max(actual − t0) ns | same in ms | within bound |
      |---|---:|---:|---:|---:|---|
      | seed-a-e0 | 346 | 10 | 583898700 | 583.898700 | yes |
      | seed-a-e1 | 347 | 11 | 567215880 | 567.215880 | yes |
      | seed-a-e2 | 348 | 16 | 567215880 | 567.215880 | yes |
      | seed-a-e3 | 349 | 17 | 583898700 | 583.898700 | yes |
      | seed-a-e4 | 350 | 17 | 583898700 | 583.898700 | yes |
      | seed-a-e5 | 351 | 16 | 583898700 | 583.898700 | yes |
      | seed-a-e6 | 352 | 17 | 567215880 | 567.215880 | yes |
      | seed-a-e7 | 353 | 17 | 583898700 | 583.898700 | yes |
      | seed-a-e8 | 354 | 17 | 583898700 | 583.898700 | yes |
      | seed-a-e9 | 355 | 16 | 567215880 | 567.215880 | yes |

      `disp-seed-b`, `disp-k2`, and `disp-k1` produced no edge samples in this run.
   7. `OBSERVED-EMU` `settle-late-return` rows are 20, all in `session-disp-seed-a.jsonl`. The same 20 `(op, predicted, actual, overNs)` tuples, in the same order, are echoed in `work/out/t13d2-identity.launch/stdout.txt`. `log.jsonl` and the five core session logs contain none. `overNs` is 16682820 on 18 rows and 33365640 on two rows (session lines 17 and 29).

      | session line | op | predicted | actual | overNs |
      |---:|---|---:|---:|---:|
      | 13 | seed-a-e0 | 4856700620 | 4873383440 | 16682820 |
      | 14 | seed-a-e0 | 4906749080 | 4923431900 | 16682820 |
      | 15 | seed-a-e0 | 4956797540 | 4973480360 | 16682820 |
      | 16 | seed-a-e0 | 5006846000 | 5023528820 | 16682820 |
      | 17 | seed-a-e0 | 5056894460 | 5090260100 | 33365640 |
      | 18 | seed-a-e0 | 5123625740 | 5140308560 | 16682820 |
      | 19 | seed-a-e0 | 5173674200 | 5190357020 | 16682820 |
      | 20 | seed-a-e1 | 5373868040 | 5390550860 | 16682820 |
      | 21 | seed-a-e1 | 5423916500 | 5440599320 | 16682820 |
      | 22 | seed-a-e1 | 5473964960 | 5490647780 | 16682820 |
      | 23 | seed-a-e1 | 5524013420 | 5540696240 | 16682820 |
      | 24 | seed-a-e1 | 5574061880 | 5590744700 | 16682820 |
      | 25 | seed-a-e1 | 5624110340 | 5640793160 | 16682820 |
      | 26 | seed-a-e1 | 5674158800 | 5690841620 | 16682820 |
      | 27 | seed-a-e1 | 5724207260 | 5740890080 | 16682820 |
      | 28 | seed-a-e1 | 5774255720 | 5790938540 | 16682820 |
      | 29 | seed-a-e1 | 5824304180 | 5857669820 | 33365640 |
      | 31 | seed-a-e2 | 6274740320 | 6291423140 | 16682820 |
      | 33 | seed-a-e7 | 9461158940 | 9477841760 | 16682820 |
      | 35 | seed-a-e9 | 10562225060 | 10578907880 | 16682820 |

   8. `INFERRED` `33365640 = 2 × 16682820`, and `16682820` ns is `16.682820` ms. This is arithmetic on the recorded `overNs` values.
   9. `INFERRED` The completion problems after `"child exit 1"` and the `"completion not ok: ..."` line follow from `complete.json` being an error record: it has no `planSha`, no `executed` array, no `relations`, no `identity`, and no `recorder`. The operation that failed inside the emulator session is `seed-a-e9` on the target relation. The deadline samples for that edge stayed inside `t0 + boundNs`.

7. **Evidence for each claim:**
   - Claim 1: `work/out/t13d2-identity.launch/exit.json` (`ok`, `valid`, `mode`, `problems`, `childExit`, `start`, `end`). Shell wall time 179106 ms for that process.
   - Claim 2: `exit.json` `completion`; absence of `identity.json`, `identity.seal.json`, and `refresh-*.jsonl` under `work/out/t13d2-identity/` (81 files, hashes in the manifest, matching `exit.json` `outputs`).
   - Claim 3: `work/out/t13d2-identity/log.jsonl` line 1 and the 354 following operation rows. SHA-256 `4262c6bd9b83dbd92f0fda7a05c56243a1c102f07dae3ae5d1d5ac09a16ba5b8`, 293857 bytes.
   - Claim 4: the six `session-*.jsonl` files under `work/out/t13d2-identity/`. `session-disp-seed-a.jsonl` line 36.
   - Claim 5: `log.jsonl` line 355.
   - Claim 6: `log.jsonl` lines 346–355, fields `settle.t0`, `settle.times`, `settle.boundNs`.
   - Claim 7: `session-disp-seed-a.jsonl` lines listed in the table; the same tuples in `work/out/t13d2-identity.launch/stdout.txt`.
   - Claim 8: the `overNs` column of claim 7.
   - Claim 9: `complete.json` fields together with `exit.json` `problems`, and `log.jsonl` line 355 `problems` versus `settle`.

8. **Tests and outcomes:**
   - **FAIL.** Identity, tag `t13d2-identity`, exit code 1, `ok` false, `valid` false, `mode` `"real"`. Failing operation `seed-a-e9`, target relation as quoted in section 3.
   - Proof and the four display processes were not run.

9. **New versus previously established:**
   - New for this tag: the `t13d2-identity` real run and its stop at `seed-a-e9`.
   - The brief states that the first run stopped at `seed-a-e1` on the deadline. In this run, `seed-a-e1` is a passing log row (line 347): 11 samples, largest actual−t0 `567215880` ns, bound `599607940` ns. That sentence about the first run is the brief's statement; `work/superseded-*` was not read.

10. **Remaining uncertainties.**
    - Proof, `display-a`, `display-b`, `display-k2`, and `display-k1` have no output in this run.
    - Refresh-record windows, calls, and samples were not written; the identity session stopped inside `disp-seed-a` before a refresh file existed.
    - The freeze tree was not rehashed here. The launcher's recorded `freezeSha` equals the digest on the command line.
    - No second identity run was made.

11. **Recommended next actions.**
    - Review the `seed-a-e9` target mismatch recorded in section 3. Section 0 stops this workspace at the first non-zero exit.

12. **Deviations from the brief.**
    - While hashing evidence for the manifest, a 2-byte file `work/out/_hash_list.json` (contents `no`) was created. It is not under `t13d2-identity/` or `t13d2-identity.launch/`. Deletion was refused, so the file remains. It is not harness output.
    - `python -I` was used to count log rows, compare `settle-late-return` tuples, recompute SHA-256 of the tag files and of the two input binaries, and write `work/evidence-manifest.json`. No further `launch_v9.mjs` process was started.
