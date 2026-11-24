# T13d result (run-only)

1. **Task identifier and brief version used:**
   - **Task:** T13d-display-proof.
   - **Brief:** `brief.md`, version 2026-11-21 (run-only stage). SHA-256 `ee8c8eadb5f0f1d6258ae83f74adabe0c4c87fd82c35a666d77d1c382b304505` (3881 bytes, `python -I` `hashlib.sha256`).
   - **Stage:** run the display stage of the AF-ON acceptance harness. The brief states that Opus wrote the harness and Sol accepted it (`run-20261121-082734-review`, ACCEPT-CODE). This report replaces the implementation-stage `work/result.md`. That earlier text is kept as `work/result-impl.md`. `work/evidence-manifest-impl.json` is the implementation-stage manifest. Neither impl file was edited.
   - **Scope:** EMULATOR-ONLY. These findings are emulator records. Stock-camera behaviour and hardware are outside this report.

2. **Research baseline used:**
   - Documents read: `TASK.md`, `brief.md` (section 0 overrides the rest), `templates/result.md`.
   - Freeze digest supplied by the brief and passed as `--freeze-sha`: `8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac`.
   - `OBSERVED-EMU`: `work/out/t13d-identity.launch/exit.json` stores that `freezeSha`, `mode` `"real"`, `planSha` `6c92c876200f20f1836f16c47c0e81742c55d7e8b1bbff71f940bbf1057d7d9f`, `extensionSha` `ff650dd617888d1ce0ab9f8d46f52f8f018120d07ef9fdb3b1b681ad0abe2f9c`, and runtime Node `v26.12.1` at `C:/Dev/OM3-research/tooling/node-v26.12.1-win-x64/node.exe` (105319752 bytes, SHA-256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`).
   - The decoded main image, resource 0106, and the OM-Emu patch were not re-hashed as separate files in this run. Each of the six `helper-hashes` lines in `work/out/t13d-identity.launch/stdout.txt` (lines 2, 17, 30, 52, 65, and 85) records the same five resource entries. Those entries include `inputs/00_0100_50000020.decoded.bin` SHA-256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes) and `inputs/02_0106_458c0020.decoded.bin` SHA-256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes).

3. **Work performed:**
   - One process, from the workspace root, the first command in the brief's order, started once. No flags were added and no variables were set for the command. The shell waited until the process exited. Section 0 requires a stop when the exit code is not 0, so the other five commands were not started.
   - **Identity**

     `node26 work/harness/launch_v7.mjs identity t13d-identity --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac`

     - **Exit code:** 1 (`OBSERVED`, shell). `childExit` in `exit.json` is 1.
     - **Duration:** launcher `start` `2026-11-21T13:41:58.918Z`, `end` `2026-11-21T13:46:26.101Z`, which is 267183 ms (`OBSERVED-EMU`, `exit.json`). The shell reported the command elapsed as 267668 ms (`OBSERVED`).
     - `exit.json`: `"ok": false`, `"valid": false`, `"mode": "real"`. `plan` is `"identity"`. `tag` is `"t13d-identity"`. `identityTag` is null.
     - **`problems`, verbatim:**

       ```json
       [
         "child exit 1",
         "completion not ok: Error: disp-seed-a Error: disp-seed-a:seed-a-e1 relation deadline [display_v5 bound (ref boundMs): every sample within t0 + bound] {\"late\":[617.26434],\"boundMs\":599.60794}",
         "completion plan module differs",
         "completion does not list exactly the plan operations (0/436)",
         "completion relations",
         "completion has no identity seal",
         "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]"
       ]
       ```

     - **From `completion` in `exit.json`:** the object keys are `executed`, `expected`, `identity`, and `recorder`. Operations executed 0, expected 436. `identity` is null. `recorder` is `[]`, so this completion has no refresh-record windows, calls, or samples. The object has no `relations` field, no `reproduction` field, and no `pressReference` field.
     - **Press reference recorded on the plan row:** `log.jsonl` line 1 has `"pressReference": "k1e-s1-down-halfTarget"` (`OBSERVED-EMU`). That field is the log plan row, not the `completion` object.
     - **First failing operation:** `seed-a-e1` in session `disp-seed-a`, `log.jsonl` line 347, the last line of the file and the only row with `"pass": false`. The `complete.json` error and `stderr.txt` name it `disp-seed-a:seed-a-e1`. **`problems` on that row, verbatim:**

       ```json
       [
         "relation deadline [display_v5 bound (ref boundMs): every sample within t0 + bound] {\"late\":[617.26434],\"boundMs\":599.60794}"
       ]
       ```

     - **`complete.json` `error`, verbatim:**

       ```text
       Error: disp-seed-a Error: disp-seed-a:seed-a-e1 relation deadline [display_v5 bound (ref boundMs): every sample within t0 + bound] {"late":[617.26434],"boundMs":599.60794}
           at adapter.runSession.presence.presence (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/exec_v3.mjs:170:36)
           at async driveSession (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/real_v5.mjs:335:3)
           at async drive (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/real_v5.mjs:91:11)
           at async runZone (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/session_v2.mjs:502:5)
           at async Object.runSession (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/real_v5.mjs:78:22)
           at async runPlan (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/exec_v3.mjs:98:5)
           at async file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/run_v7.mjs:133:22
           at Object.runSession (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/real_v5.mjs:94:29)
           at async runPlan (file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/exec_v3.mjs:98:5)
           at async file:///C:/Dev/OM3-tasks/T13d-display-proof/ws/work/harness/run_v7.mjs:133:22
       ```

     - **`stderr.txt`:** the same text as that `error` value, plus a trailing newline (1204 bytes; the `error` string is 1203 characters). `OBSERVED`.
   - **Not started** (section 0 stop after exit code 1). No `work/out/` tag was created for these:

     `node26 work/harness/launch_v7.mjs proof t13d-proof --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity`

     `node26 work/harness/launch_v7.mjs display-a t13d-display-a --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity`

     `node26 work/harness/launch_v7.mjs display-b t13d-display-b --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity`

     `node26 work/harness/launch_v7.mjs display-k2 t13d-display-k2 --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity`

     `node26 work/harness/launch_v7.mjs display-k1 t13d-display-k1 --freeze-sha 8ddd458701677393a716914ed2578015af619f34394572b21592d5a7739c11ac --identity t13d-identity`

   - After the identity process had exited 1, `python -I` `hashlib.sha256` hashed every file under `work/out/t13d-identity/` and `work/out/t13d-identity.launch/` for `work/evidence-manifest.json`. That hash command is the section 3 manifest. It is not another harness tag.

4. **Files examined:**
   - `TASK.md`, `brief.md`, `templates/result.md`.
   - `work/out/t13d-identity.launch/exit.json`, `stderr.txt`, `stdout.txt`.
   - `work/out/t13d-identity/complete.json`, `log.jsonl`.
   - `work/harness/exitcheck_v7.mjs` lines 109–129, read to connect the `exit.json` problem strings with the keys present on `complete.json`.
   - `work/result-impl.md` (implementation-stage text, read for the prior limit that no emulator run had been made; not edited).

5. **Files created:**
   - The launcher wrote `work/out/t13d-identity/` (73 files) and `work/out/t13d-identity.launch/` (6 files).
   - This run wrote `work/result.md` and `work/evidence-manifest.json`.
   - Every file under those two launcher directories, and `work/result.md`, is listed in `work/evidence-manifest.json`.

6. **Findings:**
   1. `OBSERVED`. The identity process exited 1. The shell reported elapsed time 267668 ms.
   2. `OBSERVED-EMU`. `work/out/t13d-identity.launch/exit.json` has `ok` false, `valid` false, `mode` `"real"`, `childExit` 1, `plan` `"identity"`, `tag` `"t13d-identity"`, `identityTag` null, and the seven `problems` strings in section 3. Launcher duration 267183 ms. `inventory.count` is 654 and `inventory.chain` is `a112a72317ba91380b7d2a86fbe3352c2ddd4b45c465da767c520d6d2378f288`.
   3. `OBSERVED-EMU`. Identity `completion` has executed 0, expected 436, `identity` null, and `recorder` `[]`. It has no `relations`, `reproduction`, or `pressReference` field, and therefore no relation evaluated/failed counts, no reproduction count, and no refresh-record windows, calls, or samples.
   4. `OBSERVED-EMU`. `work/out/t13d-identity/complete.json` keys are `ok`, `plan`, `mode`, `error`, and `inventoryProblems`. `ok` is false, `plan` is `"identity"`, `mode` is `"real"`, and `inventoryProblems` is `[]`. The `error` text is the block in section 3. The file has no `executed`, `planSha`, `relations`, `reproduction`, `pressReference`, `identity`, or `recorder` field.
   5. `OBSERVED-EMU`. `work/out/t13d-identity/log.jsonl` has 347 lines and a trailing newline. Line 1 is the plan record (`id` `"plan"`, `plan` `"identity"`, `mode` `"real"`, `planSha` and `freezeSha` equal to `exit.json`, sessions `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`, press reference `k1e-s1-down-halfTarget`). That plan row has no `pass` field. 346 rows are operation rows. 345 rows have `"pass": true`. One row has `"pass": false`: line 347, `id` `"seed-a-e1"`, `session` `"disp-seed-a"`, with the problems array in section 3. Line 347 is the only row whose `problems` array is non-empty. Zero rows have `"active": true`.
   6. `OBSERVED-EMU`. `stderr.txt` is the `complete.json` `error` text followed by a newline. `stdout.txt` has 97 lines. `"step": "done"` rows: `k1e` line 16 `"ok": true`, `k2` line 29 `"ok": true`, `candidate` line 51 `"ok": true`, `zk1e` line 64 `"ok": true`, `zcand` line 84 `"ok": true`, `disp-seed-a` line 97 `"ok": false` with the same deadline error on its first line. The file ends on that line. There is no `done` row for `disp-seed-b`, `disp-k2`, or `disp-k1`.
   7. `OBSERVED-EMU`. The 73 paths in `exit.json` `outputs` are exactly the files in `work/out/t13d-identity/`. That list contains `complete.json` and `log.jsonl`. It contains no `identity.json`, no `identity.seal.json`, and no `refresh-*.jsonl` file.
   8. `OBSERVED`. `python -I` `hashlib.sha256` of those 73 files matches `exit.json` `outputs` for path, SHA-256, and byte length. Launch-directory hashes are in `work/evidence-manifest.json`.
   9. `INFERRED`. `work/harness/exitcheck_v7.mjs` lines 114–124 produce the `exit.json` problem strings from this `complete.json`: line 114 uses the first line of `error` when `ok` is not true; line 116 reports a plan-module difference when `planSha` is absent; line 118 reports `(c.executed || []).length` over the plan length, here 0/436, when `executed` is absent; line 119 reports `completion relations` when `relations` is absent; line 121 reports a missing identity seal on an identity plan when `identity.sha256` is absent; line 124 reports refresh records for `[]` when `recorder` is absent, against the plan's four display sessions. The recorded `problems` array matches those branches.
   10. `INFERRED`. A run is valid when `exit.json` has `ok` true, `valid` true, and `mode` `"real"`. This identity record has `mode` `"real"` with `ok` false and `valid` false, so it is not a valid run. Section 0 stops the sequence on exit code 1. Proof and the four display processes were not started. The figures above are the harness records from this emulator run.

7. **Evidence for each claim:**
   - Finding 1: shell exit code 1, elapsed 267668 ms.
   - Finding 2: `work/out/t13d-identity.launch/exit.json` (`ok`, `valid`, `mode`, `childExit`, `plan`, `tag`, `identityTag`, `problems`, `start`, `end`, `inventory`).
   - Finding 3: the same file, `completion`.
   - Finding 4: `work/out/t13d-identity/complete.json`.
   - Finding 5: `work/out/t13d-identity/log.jsonl` line 1 and line 347. Row counts from a full parse: 347 lines, 346 operation rows, 345 rows with `"pass": true`, one row with `"pass": false`, zero rows with `"active": true`, one non-empty `problems` array.
   - Finding 6: `work/out/t13d-identity.launch/stderr.txt` (1204 bytes, SHA-256 `4cc2db177631bf622425f97e75a4b86ea4584826dc4112f991479deb669cec68`); `stdout.txt` lines 16, 29, 51, 64, 84, and 97.
   - Finding 7: `exit.json` `outputs` (73 entries) compared with the directory listing.
   - Finding 8: `python -I` `hashlib.sha256` compared with `exit.json` `outputs`. Launch-file hashes are in `work/evidence-manifest.json`.
   - Finding 9: `work/harness/exitcheck_v7.mjs` lines 114–124, applied to the keys of `complete.json`.
   - Finding 10: brief section 1 validity condition and section 0 stop rule, applied to this exit code and this `exit.json`.

8. **Tests and outcomes:**
   - **FAIL.** `identity` / `t13d-identity`. Exit code 1, `ok` false, `valid` false, `mode` `"real"`. Completion reports executed 0 and expected 436. The first failing operation id is `seed-a-e1`. Its problem is the deadline relation `{"late":[617.26434],"boundMs":599.60794}`.
   - **Not started.** `proof` / `t13d-proof`, `display-a` / `t13d-display-a`, `display-b` / `t13d-display-b`, `display-k2` / `t13d-display-k2`, and `display-k1` / `t13d-display-k1`. Section 0 stops at the first process whose exit code is not 0.

9. **New versus previously established:**
   - Findings 1–8 are new real-mode records for the display-stage identity in this workspace. `work/result-impl.md` section 4 states that no emulator run had been made and that display behaviour was unproven until the emulator ran it. This run is that emulator record, and the identity did not finish.
   - `work/result-impl.md` reports a fake identity (`mode` `"fake"`, `ok` true, `valid` false) at 436/436 operations. This real `completion` reports executed 0 and expected 436, with `ok` false. The fake count is a different mode. This run does not reproduce it as a real completion.
   - Finding 10 applies the brief's validity condition and the section 0 stop. The five later processes have no real-mode record from this run.

10. **Remaining uncertainties.**
    - The decoded main image, resource 0106, and the OM-Emu patch were not recomputed by a separate hash in this run. The launcher recorded `freezeSha` equal to the brief digest. The six `helper-hashes` lines record the resource hashes in section 2, and those five resource triples are identical across the six lines.
    - Relation evaluated/failed totals and a reproduction count are absent from `complete.json` and from `exit.json` `completion`. This run did not re-evaluate each relation outside those records. The log rows were counted; their individual relation arrays were not summed.
    - `completion.executed` is 0 because `complete.json` has no `executed` array (`exitcheck_v7.mjs` line 118). The log still contains 346 operation rows written before the child stopped on `seed-a-e1`. Those are different records.
    - The five `"step": "done"` hooks with `"ok": true` are stdout rows inside this identity process. This process wrote no identity seal.
    - Shell elapsed time includes wrapper time around the launcher `start`/`end` interval.

11. **Recommended next actions.**
    - Results review of this run. The identity process exited 1 on `disp-seed-a:seed-a-e1` with the deadline problem in section 3. This brief says not to retry and not to start another tag after that exit.

12. **Deviations from the brief:** none. The section 2 identity process was started once. Its exit code was 1 and its `exit.json` has `"ok": false`, so section 0 stopped the sequence before proof and the four display processes.
