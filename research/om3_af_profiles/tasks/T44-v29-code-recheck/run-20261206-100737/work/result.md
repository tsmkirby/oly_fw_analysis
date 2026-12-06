# T44-v29-code-recheck result

1. **Task identifier and brief version used:** T44-v29-code-recheck. Brief version 2026-12-06 (`brief.md`, SHA-256 `d06384dbfb60376528738fe376519996c2a731b988527877f0cd44e52364f25f`). Section 0 governed the run: no emulator session and no hardware. The Node binary was `node26`, which is `C:\Dev\OM3-research\tooling\node-v26.12.1-win-x64\node.exe`, version v26.12.1, SHA-256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; `review-brief.md` (the reviewer's brief, not executed); `ref/tasks/T43-v29-code-check/decision.md` (W1–W5); `ref/tasks/T30-v29-harness/v29/build/BUILD.md`; `ref/tasks/T30-v29-harness/v29/build/SHA256SUMS`; `ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs`; `ref/tasks/T30-v29-harness/v29/PLAN.md` (searched for the R4, R5, R7 and R12 amendments). The sealed harness is `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness` (289 files). The assembled harness is `work/harness` (306 files). `om-emu/.git/refs/heads/main` is `4e4ec4ef084542a7e30eecce56970c7e09c123c9`, the same revision string `make_freeze_v29.mjs` writes into the freeze. The freeze's diff digest was not recomputed. The freeze read the decoded images: `inputs/00_0100_50000020.decoded.bin` SHA-256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes) and `inputs/02_0106_458c0020.decoded.bin` SHA-256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). `ref` is a junction to `C:\Dev\OM3-research`. `om-emu` and `inputs` are real directories in this workspace.

3. **Work performed:**
   - `node26 ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay` from the workspace root. Exit 0. Transcript: `work/out/replay.txt`.
   - `node26 work/scripts/assemble.mjs` copied the sealed harness to `work/harness` and copied the 17 replayed modules over it. Report: `work/out/assemble.txt`.
   - `node26 work/harness/test_v30.mjs` from the workspace root. Exit 0. Transcript: `work/out/test_v30.txt`. A second run with `--import ./work/scripts/register-loads.mjs` also exited 0 and wrote `work/out/loads-test.jsonl`.
   - `node26 work/scripts/static-w.mjs`. Exit 0. Transcript: `work/out/static.txt`.
   - `node26 work/harness/make_freeze_v29.mjs t44` from the workspace root. Exit 0. Transcript: `work/out/make_freeze.txt`. Capture tags `t44-identity`, `t44-proof`, `t44-display-a`, `t44-display-b`, `t44-display-k2`, `t44-display-k1`, `t44-persist`.
   - Fake launches, same runtime, freeze SHA-256 `a84132fdebb4687c7876e987a78b143c888a1bdb2ef999e9793d2371c400ccf9`:
     - `node26 work/harness/launch_v29.mjs identity t44f-identity --freeze-sha a84132fdebb4687c7876e987a78b143c888a1bdb2ef999e9793d2371c400ccf9 --fake`
     - `node26 work/harness/launch_v29.mjs persist t44f-persist --freeze-sha a84132fdebb4687c7876e987a78b143c888a1bdb2ef999e9793d2371c400ccf9 --identity t44f-identity --fake`
     - `node26 work/harness/launch_v29.mjs proof t44f-proof --freeze-sha a84132fdebb4687c7876e987a78b143c888a1bdb2ef999e9793d2371c400ccf9 --identity t44f-identity --fake`
     - Summary: `work/out/fake-launches.txt`.
   - Real-only refusals:
     - `node26 work/harness/launch_v29.mjs v29-row t44-refuse-row --fake`
     - `node26 work/harness/launch_v29.mjs v29-caf t44-refuse-caf --capture`
     - Record: `work/out/refusals.json`.

4. **Files examined:** the sealed harness parents named in `replay_v29.mjs`; `v29/build` (`SHA256SUMS`, `replay_v29.mjs`, the 13 diffs, the 4 sources, the 17 modules); the assembled `work/harness` modules cited below; `om-emu/emu`, `om-emu/unpacked`, `om-emu/artifacts` and `inputs` (link scan); `om-emu/.git/HEAD` and `om-emu/.git/refs/heads/main`. No disassembly. Addresses appear only as constants inside the harness sources.

5. **Files created:** everything under `work/`. Principal paths: `work/replay/` (17 modules), `work/harness/` (306 files), `work/freeze/freeze_v1.json`, `work/out/replay.txt`, `work/out/assemble.txt`, `work/out/assemble.json`, `work/out/test_v30.txt`, `work/out/test_v30-traced.txt`, `work/out/loads-test.jsonl`, `work/out/static.txt`, `work/out/make_freeze.txt`, `work/out/fake-launches.txt`, `work/out/refusals.json`, `work/out/t44-*` (seven capture runs), `work/out/t44f-identity`, `work/out/t44f-persist`, `work/out/t44f-proof` and their `.launch` directories, `work/scripts/`, `work/result.md`. `work/evidence-manifest.json` lists every file.

6. **Findings:**

   1. OBSERVED-RUN. The replay wrote 17 modules and printed MATCH for each, then `17/17 match`. Exit 0. `work/out/replay.txt`.

   2. OBSERVED-RUN. Against the sealed copy, the assembled harness has 289 unchanged files, 17 added files, 0 changed files and 0 removed files. The 17 added names are the replay modules, and each hash equals the MATCH line. `work/out/assemble.txt`.

   3. OBSERVED-RUN. `test_v30.mjs` passed 16/16 and exited 0, including the three drop cases, the W1 mode-list case, the W3 schema case and the confirm-budget restore case. `work/out/test_v30.txt`. The traced rerun also passed 16/16.

   4. OBSERVED-RUN. `om-emu`, `inputs`, `om-emu/emu`, `om-emu/unpacked` and `om-emu/artifacts` are real directories (not junctions). A walk of those four trees plus `inputs` found 393 files, 0 links and 0 non-regular files. `make_freeze_v29.mjs t44` then exited 0. The freeze link check did not refuse.

   5. OBSERVED-RUN. The freeze is `work/freeze/freeze_v1.json`, SHA-256 `a84132fdebb4687c7876e987a78b143c888a1bdb2ef999e9793d2371c400ccf9`, 116718 bytes, 732 files. Each of the seven capture runs has `captureComplete: true`, child exit 0, and relations failed 0. Executed/expected: identity 1132/1132 (evaluated 3224), persist 843/843 (1890), proof 324/324 (1096), display-a 30/30 (208), display-b 30/30 (208), display-k2 29/29 (199), display-k1 23/23 (151). Each exit record's only problem is the launcher's capture marker `capture mode: fake-only freeze bootstrap, never a valid run`, and `ok` is false for that reason.

   6. OBSERVED-RUN. Fake launches against that freeze exited 0 with `ok: true` and relations failed 0. Identity executed 1132/1132 (evaluated 3224). Persist executed 843/843 (evaluated 1890, reproduction 843). Proof executed 324/324 (evaluated 1096, reproduction 324). `work/out/fake-launches.txt` and each `complete.json`.

   7. OBSERVED-RUN. `v29-row --fake` and `v29-caf --capture` each exited 2. Stderr: `refused: plan v29-row is real-only (v29 sessions need the emulator records)` and `refused: plan v29-caf is real-only (v29 sessions need the emulator records)`. `work/out/refusals.json`.

   8. OBSERVED-RUN. `validatePlans()` returns 0 problems. The plan holds 353 `v29Check` values, 96 refs, and 0 `v29CheckProblems`. All 23 `V29_KINDS` occur in the plan. `V29_KINDS` and `Object.keys(V29_SCHEMA)` are the same 23 names. `work/out/static.txt`.

   9. STATIC. Every `v29Check` is validated against `V29_SCHEMA`. `v29CheckProblems` (`work/harness/plan_v16.mjs` lines 1175–1193) calls `v29Schema` when the kind is in `V29_KINDS`. `v29Schema` (`work/harness/relations_v29_v1.mjs` lines 69–78) looks the kind up in `V29_SCHEMA` and checks required fields, optional fields and unknown fields. `validatePlans` (`plan_v16.mjs` line 1242) calls `v29CheckProblems` for every op that has `v29Check`.

   10. STATIC. Refs are ordered by `v29CheckProblems` (`plan_v16.mjs` lines 1184–1190). A ref must name an earlier op of the same session, or an op of an identity session that appears earlier than this session in `plan.plans.identity`. The 96 plan refs satisfy that rule (finding 8). The W3 test refuses a `zoneRef` that points at a later session (`work/out/test_v30.txt`, the W3 schema case).

   11. STATIC. Event counts in `judgeV29` (`work/harness/relations_v29_v1.mjs`):
       - Exact: `move` and `moveLinked` require one event of their type and zero of the other (lines 105–106). `noMove` requires zero move events (lines 132–133) and, for `releaseClaimless` and `free`, zero claims (line 135). `skip` requires one `mode-skip` and two claims, one at each site (lines 153–158). `free` requires zero claims and zero `mode-skip`s (line 165). `edge` requires one `edge` and zero move events (lines 234–235). `linkSet` requires one `set-link` (line 274). `bankMatch` requires one `move` (line 312). `stored` requires the completed-store counter to rise by exactly 1 (line 196). `linkPub`/`linkAll` with `negate` require zero `link-cache` events (line 191).
       - Not an exact event count: `linkPub`/`linkAll` without `negate` require `link-cache` length at least 1 and judge the last event (line 190). `producer` with `count` true requires the `FUN_61086a44` entry count to equal the reference; with `count` false it records the count and does not judge it (lines 225–226). `noMove` with trigger `afonUp` does not assert a claim count. `edgeMatch` asserts owner 2 and does not count events (line 303). `cells`, `rowIds`, `chooser`, `pick`, `strings`, `uiMatch`, `mirror`, `planted`, `s1Std` and `pair` compare state or text, not a `q.qm` event length.

   12. STATIC and OBSERVED-RUN. Sessions and operations:
       - The runner's child is `exec_v23.runPlan`. It sets the session list from `sessionsFor(planName, mode)` and the operation list from `expectedOpsFor(planName, mode)` (`exec_v23.mjs` lines 140–142). `run_v29.mjs` has no call of those names; it imports `runPlan` (`run_v29.mjs` line 119).
       - The identity-coverage preflight (`exec_v23.mjs` lines 160–170) runs only when the plan is not identity. Its state rows use `expectedOpsFor(planName, mode)`. Its commit rows use `commitOps(planName)`, which is `sessionsOf`, so it is not filtered by mode (`plan_v16.mjs` lines 1309–1310). Calling the functions (`work/out/static.txt` `MODE` lines): identity fake and capture have 414 commit ids outside `sessionsFor`; every other non-real-only plan has 0 such ids. Real-only plans have commit ids outside fake/capture `sessionsFor`, and the launcher refuses those plans before the child (finding 7).
       - The launcher passes `expectedOpsFor`, `sessionsFor` recorder ids, `sessionsFor` persist ids, and boundaries from `sessionsFor` into `checkCompletion` (`launch_v29.mjs` lines 267–271). Its real-only refusal uses the literal `V29_REAL_ONLY` (`launch_v29.mjs` lines 36 and 129). That literal and `realOnlyPlan()` are the same nine names (`work/out/static.txt`: `literal-not-function` empty, `function-not-literal` empty). The W1 test in `test_v30` asserts the same equality and reports identity fake 1132 operations and identity real 2634 (`work/out/test_v30.txt`).
       - `exitcheck_v29.mjs` does not call `sessionsFor` or `expectedOpsFor`. It compares the completion's `executed` list with `want.expected` (line 148) and the boundary list with `want.boundaries` (line 165). The launcher fills those `want` fields from the plan functions.
       - `make_freeze_v29.mjs` does not call `sessionsFor` or `expectedOpsFor`. It captures plans whose names do not start with `v29-` (line 82). That skipped set equals `realOnlyPlan()` (`work/out/static.txt`, `freeze-skip-equals-realOnly true`). The capture child then uses `sessionsFor`. The seven capture counts in finding 5 are the fake-mode `expectedOpsFor` counts.

   13. STATIC. `V29_BOUNDARIES` (`plan_v16.mjs` lines 1107–1112) is four strings: BOUNDARY R5, BOUNDARY R12, OPEN R4, OPEN R7. `runPlan` writes `boundaries` to the completion: a copy of `V29_BOUNDARIES` when any executed session has `s.v29`, otherwise `[]` (`exec_v23.mjs` line 407). The launcher asks the exit check for the same condition on `sessionsFor` (`launch_v29.mjs` line 271). The exit check rejects a completion whose `boundaries` differ (`exitcheck_v29.mjs` line 165).

   14. OBSERVED-RUN. The three fake completions list `boundaries: []`. Identity lists 25 `realOnlySkipped` session ids, the v29 sessions. Persist and proof list none. Each fake launch has `problems` length 0, so the exit check accepted that empty boundary list. `work/out/t44f-identity/complete.json`, `work/out/t44f-persist/complete.json`, `work/out/t44f-proof/complete.json`.

   15. INFERRED. Nothing in these runs stops an acceptance run from being started. A real-mode identity run, including the run-4 regression (`exitcheck_v29.mjs` line 163, required only for identity in real mode), was not executed; the brief forbids an emulator session. OPEN R4 and OPEN R7 are written into `V29_BOUNDARIES` and are not measured here. `linkPub` and `linkAll` without `negate` still accept more than one `link-cache` event. No acceptance decision is taken.

7. **Evidence for each claim:** the `work/out` file named in the claim. Line citations are in the assembled copies, which the replay hashed equal to `v29/build/SHA256SUMS`. Runtime and image hashes are in finding 1's header and in `work/freeze/freeze_v1.json`.

8. **Tests and outcomes:**
   - Replay: PASS (17/17 MATCH, exit 0).
   - Assemble: PASS (added 17, changed 0, removed 0).
   - `test_v30.mjs`: PASS (16/16, exit 0).
   - `validatePlans()`: PASS (0 problems).
   - `make_freeze_v29.mjs t44`: PASS (exit 0, 732 files). Each capture has `captureComplete: true` and relations failed 0. Capture `ok: false` is the launcher's rule for capture mode.
   - Fake identity, persist and proof: PASS (exit 0, `ok: true`, relations failed 0).
   - `v29-row --fake` and `v29-caf --capture`: PASS as refusals (each exit 2).
   - Freeze link check: PASS. This workspace's `om-emu` and `inputs` are real copies, and the freeze did not refuse them.

9. **New versus previously established:** The 17 hashes confirm `v29/build/SHA256SUMS` and the W4 replay. The fake operation counts 1132, 843 and 324 confirm the counts recorded as development in `ref/tasks/T30-v29-harness/dev/w1-launch/README.txt` and `dev/w2-launch/README.txt`. The four `V29_BOUNDARIES` strings confirm the R4, R5, R7 and R12 text carried in `plan_v16.mjs`. The passing `test_v30`, the freeze and the fake launches are new executions in this workspace.

10. **Remaining uncertainties.** No real-mode run was made, so a completion that lists the four `V29_BOUNDARIES` strings, and the run-4 regression, were not observed. The freeze records `omEmuDiffDigest` `61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702` as a prior pin; this run checked the revision ref and did not recompute that digest. `linkPub`/`linkAll` without `negate` judge the last `link-cache` event after requiring at least one. `producer` with `count: false` does not judge the entry count.

11. **Recommended next actions.** A real acceptance run can use this replay and this freeze procedure. It still has to execute identity in real mode, with the run-4 inputs, and the v29 plans in real mode. The completion of any run that includes a v29 session has to list the four `V29_BOUNDARIES` strings. No acceptance decision is taken here.

12. **Deviations from the brief.** Commands used `node26` (v26.12.1), the workspace-pinned runtime, rather than the command name `node`. A few of those commands were spawned as `process.execPath` plus the same arguments, so stdout could be saved as the bytes Node wrote; `process.execPath` is the `node26` binary above. An extra traced `test_v30` run loaded `work/scripts/register-loads.mjs` to hash imported modules. The first attempt at that tracer exited before the test because `register-loads.mjs` passed a URL to `pathToFileURL`; the script was corrected and the traced run passed 16/16. The tracer is not part of the harness.

**What would still block an acceptance run (no decision).** These checks do not show a blocker to starting one. The replay matches, `test_v30` passes, the freeze is written from real `om-emu` and `inputs` copies, fake identity, persist and proof pass, and the two real-only refusals exit 2. A real-mode run was not performed. OPEN R4 and OPEN R7 stay unmeasured and are required text in `V29_BOUNDARIES`. `linkPub` and `linkAll` without `negate` do not require an exact `link-cache` count.
