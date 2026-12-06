# T45-v29-code-third result

1. **Task identifier and brief version used:** T45-v29-code-third. Brief version 2026-12-06 (`brief.md`, SHA-256 `6d6d4f798c6fc6b66436447d4d9a9f7b6e5bdb256111f55ceb313ebf919aad19`). Section 0 governed the run: no emulator session and no hardware. The Node binary was `node26`, which is `C:\Dev\OM3-research\tooling\node-v26.12.1-win-x64\node.exe`, version v26.12.1, SHA-256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes. The same digest is the freeze entry `ref/tooling/node-v26.12.1-win-x64/node.exe`.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; `ref/tasks/T43-v29-code-check/decision.md` (W1–W5); `ref/tasks/T44-v29-code-recheck/decision.md` (W6–W8); `ref/tasks/T44-v29-code-recheck/run-20261206-103900-review/review.md` (the prior rejection, read so this conclusion would not repeat its overstated readiness claim); `ref/tasks/T44-v29-code-recheck/run-20261206-100737/work/result.md`; `ref/tasks/T30-v29-harness/v29/build/BUILD.md`; `ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs`; `ref/tasks/T30-v29-harness/v29/build/SHA256SUMS`; `ref/tasks/T30-v29-harness/v29/PLAN.md` (Evidence rules, R4, R5, R7, the route and fixture amendments, R8, R9, R12). The sealed harness is `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness` (289 files). The assembled harness is `work/harness` (306 files). `om-emu/.git/HEAD` is `ref: refs/heads/main` and `om-emu/.git/refs/heads/main` is `4e4ec4ef084542a7e30eecce56970c7e09c123c9`, the revision the freeze records. The freeze's `omEmuDiffDigest` was not recomputed. The freeze records the decoded images it read: `inputs/00_0100_50000020.decoded.bin` SHA-256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes) and `inputs/02_0106_458c0020.decoded.bin` SHA-256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). `ref` is a junction to `C:\Dev\OM3-research`. `om-emu` and `inputs` are real directories.

3. **Work performed:** steps from the workspace root.
   - `node26 ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay`. Exit 0. Transcript: `work/out/replay.txt`.
   - `node26 work/scripts/assemble.mjs`. Exit 0. Report: `work/out/assemble.txt`.
   - `node26 work/harness/test_v30.mjs`. Exit 0. Transcript: `work/out/test_v30.txt`. A second run, `node26 --import ./work/scripts/register-loads.mjs work/harness/test_v30.mjs`, also exited 0 (`work/out/test_v30-traced.txt`) and wrote `work/out/loads-test.txt`.
   - `node26 work/scripts/static-w.mjs`. Exit 0. Transcript: `work/out/static.txt`.
   - `node26 work/scripts/link-scan.mjs`. Exit 0. Transcript: `work/out/link-scan.txt`.
   - `node26 work/harness/make_freeze_v29.mjs t45`. Exit 0. Transcript: `work/out/make_freeze.txt`. Capture tags `t45-identity`, `t45-proof`, `t45-display-a`, `t45-display-b`, `t45-display-k2`, `t45-display-k1`, `t45-persist`. Summary: `work/out/captures.txt`.
   - Fake launches, freeze SHA-256 `563902ff2416069edb47e4d5107b45caa5b48d537c6dd237fe867b27b75b0960`:
     - `node26 work/harness/launch_v29.mjs identity t45f-identity --freeze-sha 563902ff2416069edb47e4d5107b45caa5b48d537c6dd237fe867b27b75b0960 --fake` (exit 0)
     - `node26 work/harness/launch_v29.mjs persist t45f-persist --freeze-sha 563902ff2416069edb47e4d5107b45caa5b48d537c6dd237fe867b27b75b0960 --identity t45f-identity --fake` (exit 0)
     - `node26 work/harness/launch_v29.mjs proof t45f-proof --freeze-sha 563902ff2416069edb47e4d5107b45caa5b48d537c6dd237fe867b27b75b0960 --identity t45f-identity --fake` (exit 0)
     - Summary: `work/out/fake-launches.txt`.
   - Real-only refusals, each exit 2. Record: `work/out/refusals.json`.
     - `node26 work/harness/launch_v29.mjs v29-row t45-refuse-row --fake`
     - `node26 work/harness/launch_v29.mjs v29-caf t45-refuse-caf --capture`

4. **Files examined:** the sealed parents named in `replay_v29.mjs`; `v29/build` (`SHA256SUMS`, `replay_v29.mjs`, `BUILD.md`, the diffs, the sources, the published modules); the assembled `work/harness` modules cited below; `om-emu/emu`, `om-emu/unpacked`, `om-emu/artifacts` and `inputs` (link scan); `om-emu/.git/HEAD` and `om-emu/.git/refs/heads/main`; PLAN.md sections named in §2. No disassembly. Addresses appear only as constants inside the harness sources.

5. **Files created:** everything under `work/`. Principal paths: `work/replay/` (17 modules), `work/harness/` (306 files), `work/freeze/freeze_v1.json`, `work/out/replay.txt`, `work/out/assemble.txt`, `work/out/assemble.json`, `work/out/test_v30.txt`, `work/out/test_v30-traced.txt`, `work/out/loads-test.txt`, `work/out/static.txt`, `work/out/link-scan.txt`, `work/out/make_freeze.txt`, `work/out/captures.txt`, `work/out/fake-launches.txt`, `work/out/fake-identity-summary.json`, `work/out/refusals.json`, `work/out/t45-*` (seven capture runs), `work/out/t45f-identity`, `work/out/t45f-persist`, `work/out/t45f-proof` and their `.launch` directories, `work/scripts/`, `work/result.md`. `work/evidence-manifest.json` lists every file this run read and every other file written under `work/`.

6. **Findings:**

   1. OBSERVED-RUN. The replay wrote 17 modules and exited 0. Each line, then the total (`work/out/replay.txt`):
      - MATCH codec_v4.mjs ae927851a6a5d4ba3e5376edcdb1f217f84cc755fa6287a3ff789973d5543a97
      - MATCH afon_hooks_v15.mjs 7b98195b35b1502d93fec5a8445c8c35702c9ca5703ecfcd90e1ea63c4fee09c
      - MATCH session_v6.mjs e7428d5cc94d94f7db451aafe3d552aa90504d80ddefd77ee8ea96ddb8571d55
      - MATCH relations_t29_v1.mjs 11c1045878703e11d18740e88a6f94045e156574dfff5b15deabcb57020ad87b
      - MATCH plan_v16.mjs e0a6422d568833e83d5ee42d80f917c61c2d3daf12d1a32371314b64ecae60d4
      - MATCH gate_v17.mjs 3aab744e16b3a913ccb7529246ab491726be951c310f47b43c9910e73b24fbc0
      - MATCH exec_v23.mjs b325ccfa8f3cf7e27ec2262871b42c8ab98f08e1cdeb578f322a60bb893fc1d1
      - MATCH real_v25.mjs bf280346fee8b04aa5180f63a48d6e08e29915ca282c78aa04641d25651327e4
      - MATCH fake_v19.mjs 03cab8136567f8582d6e2936bf54e3969cab7238b86a6bd33e64f79598e1ac40
      - MATCH run_v29.mjs 989d9858b9cc3386be019bc3e96cd14faf75530f3a6c01e6a3c2fbc071bc3ad6
      - MATCH launch_v29.mjs 9c9d983c98922bb444b516b8f990be412043cf356be19ac363662bee50c32a66
      - MATCH exitcheck_v29.mjs ba59ae222432b098c9ba477bd4480016f1a534d85ea85548e61e0e84125b90c2
      - MATCH make_freeze_v29.mjs f23e58309e36582aed5b08615dafe2860a2ccaf78eadb9bb5c04b250e3f99350
      - MATCH grid_v29.mjs a78d08acf40d5f9d03094b519e0a8403e5ffb1a3673b8f0c3b1555b666a4a9a9
      - MATCH relations_v29_v1.mjs 00e408613d894606ef1be3e65cdbbca17e05caf0ff3f1ff512413dee0ea03929
      - MATCH v29_fixtures.mjs 29921d5423d24f31407f3a7027f9f3490955b8f6fa431a976d1654d7a95b0210
      - MATCH test_v30.mjs 0db695c68c916e52b7e6b5bcd4a72beb6adb0342ba0f1bbc7268e4b4e4e29135
      - 17/17 match

   2. OBSERVED-RUN. Against the sealed copy, the assembled harness has 289 unchanged files, 17 added files, 0 changed files and 0 removed files. The 17 added names are the replay modules, and each hash equals the MATCH line. `work/out/assemble.txt`.

   3. OBSERVED-RUN. `test_v30.mjs` passed 19/19 and exited 0, including the three drop cases, the W1 mode-list case, the W3 schema case, the W6 plan-closure case, the W7 sealed-page case and the W8 cache, cells, chooser and commit-refusal case. The W1 case reports identity fake 1132 operations and identity real 3824. The traced rerun also passed 19/19. `work/out/test_v30.txt`.

   4. OBSERVED-RUN. `om-emu/emu` (388 files), `om-emu/unpacked` (2), `om-emu/artifacts` (1), `inputs` (2) and `work/harness` (306) contain 0 links and 0 non-regular files. `make_freeze_v29.mjs t45` then exited 0. The freeze link check did not refuse. `work/out/link-scan.txt`, `work/out/make_freeze.txt`.

   5. OBSERVED-RUN. The freeze is `work/freeze/freeze_v1.json`, SHA-256 `563902ff2416069edb47e4d5107b45caa5b48d537c6dd237fe867b27b75b0960`, 116719 bytes, 732 files. Captures: identity, proof, display-a, display-b, display-k2, display-k1, persist. Each has `captureComplete: true`, child exit 0, relations failed 0, and `boundaries: []`. Executed/expected: identity 1132/1132 (evaluated 3224), proof 324/324 (1096), display-a 30/30 (208), display-b 30/30 (208), display-k2 29/29 (199), display-k1 23/23 (151), persist 843/843 (1890). Identity lists 38 `realOnlySkipped` session ids. The other six list none. Each exit record's only problem is `capture mode: fake-only freeze bootstrap, never a valid run`, and `ok` is false for that reason. `work/out/captures.txt`.

   6. OBSERVED-RUN. Fake launches against that freeze exited 0 with `ok: true`, `problems` length 0 and relations failed 0. `valid` is false on each, because the launcher sets `valid` only when `ok` is true and the mode is `real` (`work/harness/launch_v29.mjs` line 54). Identity executed 1132/1132 (evaluated 3224, reproduction 0, 38 skipped sessions, `boundaries: []`). Persist executed 843/843 (evaluated 1890, reproduction 843, `boundaries: []`). Proof executed 324/324 (evaluated 1096, reproduction 324, `boundaries: []`). `work/out/fake-launches.txt` and each `complete.json`.

   7. OBSERVED-RUN. `v29-row --fake` and `v29-caf --capture` each exited 2. Stderr: `refused: plan v29-row is real-only (v29 sessions need the emulator records)` and `refused: plan v29-caf is real-only (v29 sessions need the emulator records)`. `work/out/refusals.json`.

   8. OBSERVED-RUN. `validatePlans()` returns 0 problems. The plan holds 609 `v29Check` values, 343 refs, and 0 `v29CheckProblems`. All 25 `V29_KINDS` occur in the plan. `V29_KINDS` and `Object.keys(V29_SCHEMA)` are the same 25 names. The launcher literal `V29_REAL_ONLY` and `realOnlyPlan()` are the same nine names. `v29-persist` is `["p-k2-save","v-p-save","v-p-open","v-p-v3","v-p-v3-open","v-p-new","v-p-new-open"]` and `realOnlyPlan("v29-persist")` is true. Its fake-mode operation list has 68 ids, all from `p-k2-save`; its real-mode list has 392. `commitOpsFor` for every plan and both modes is inside `expectedOpsFor` for that mode (0 ids outside). `work/out/static.txt`.

   9. STATIC. Every `v29Check` is validated against `V29_SCHEMA`. `v29CheckProblems` (`work/harness/plan_v16.mjs` lines 1241–1259) calls `v29Schema` when the kind is in `V29_KINDS`. `v29Schema` (`work/harness/relations_v29_v1.mjs` lines 76–85) looks the kind up in `V29_SCHEMA` and checks required fields, optional fields and unknown fields. `validatePlans` (`plan_v16.mjs` line 1316) calls `v29CheckProblems` for every op that has `v29Check`. The published plan's 609 checks produce 0 problems (finding 8).

   10. STATIC. Refs are ordered. `v29CheckProblems` (`plan_v16.mjs` lines 1250–1256) accepts a ref only when it names an earlier op of the same session, or an op of a session that appears earlier in `plan.plans.identity`. The 343 plan refs satisfy that rule (finding 8). `validatePlans` also requires every plan to contain, earlier in that plan, the sessions a session reads (`plan_v16.mjs` lines 1287–1293). `planDependencies` (`plan_v16.mjs` lines 1394–1404) collects `nvramFrom`, `after.with`, `valueFrom.session`, `persistCheck.session` and every `v29Check` ref session. `validatePlans()` returns 0, so that closure holds for every plan, including `v29-persist` and `p-k2-save`. The W3 test refuses a `zoneRef` that points at a later session, and the W6 test refuses `v29-persist` with `p-k2-save` removed (`work/out/test_v30.txt`).

   11. STATIC. Event counts in `judgeV29` (`work/harness/relations_v29_v1.mjs`). `events` (line 15) returns null when `q.qm` is missing.
       - Exact qm counts: `move` and `moveLinked` require one event of their type and zero of the other (lines 111–114). `noMove` requires a present `q.qm` and zero move events (lines 141–143) and, for `releaseClaimless` and `free`, zero claims (lines 144–145). `skip` requires one `mode-skip`, two claims, and one claim at each site (lines 163–168). `free` requires zero claims and zero `mode-skip`s (lines 173–175). `linkPub` and `linkAll` require one `link-cache` when `negate` is absent (line 202) and zero `link-cache` events with the array present when `negate` is set (line 203). `edge` requires one `edge` and zero move events (lines 248–251). `linkSet` requires one `set-link` (lines 288–290). `bankMatch` requires one `move` and zero `move-linked` (lines 341–342). `stored` requires the completed-store counter to rise by 1 (line 208) and exactly one completed `afon-store` record in `q.stores` (lines 211–213).
       - `producer` with `count` true requires the `FUN_61086a44` entry count to equal the reference (line 240). With `count` false it requires the candidate/control pair to equal the literal `calls` pair (line 241). The schema rejects `count: false` without `calls` (line 84).
       - These checks do not assert a qm length: `noMove` with trigger `afonUp` does not assert a claim count (lines 147–156). `free` does not assert a move-event count. `edge`'s zero-move clause uses `events(...) || []`, so a missing `q.qm` counts as zero moves there; the one-edge clause then fails because the missing array has length 0. `cells`, `rowIds`, `chooser`, `pick`, `pair`, `strings`, `uiMatch`, `mirror`, `planted`, `s1Std`, `liveMatch`, `titleBand` and `edgeMatch` compare state or text. `chooser` requires a chooser on screen (`pick` of `on` or `off`) and, when `fresh` is set, `chooserSeen` true (lines 231–232). `edgeMatch` requires owner 2 (line 333).

   12. STATIC and OBSERVED-RUN. Sessions and operations.
       - `run_v29.mjs` calls `exec_v23.runPlan` (lines 119 and 157). `runPlan` sets the session list from `sessionsFor(planName, mode)` and the operation list from `expectedOpsFor(planName, mode)` (`exec_v23.mjs` lines 140–142). The identity-coverage preflight uses `commitOpsFor(planName, mode)` and `expectedOpsFor(planName, mode)` (lines 162–170). `commitOps(` is not called. `run_v29.mjs` does not name `sessionsFor` or `expectedOpsFor`.
       - The launcher passes `expectedOpsFor`, `sessionsFor` recorder ids, `sessionsFor` persist ids, and boundaries from `sessionsFor` into `checkCompletion` (`launch_v29.mjs` lines 272–274). Before the child, a fake or capture launch of a name in the literal `V29_REAL_ONLY` exits 2 (lines 36 and 129). After the child, the launcher compares that literal with `realOnlyPlan` (lines 268–270). The two lists are equal (finding 8). The refusals in finding 7 leave before the comparison.
       - `exitcheck_v29.mjs` does not call `sessionsFor` or `expectedOpsFor`. It compares the completion's `executed` list with `want.expected` (line 148) and the boundary list with `want.boundaries` (line 165). The launcher fills those `want` fields from the plan functions.
       - `make_freeze_v29.mjs` does not call `sessionsFor` or `expectedOpsFor`. It captures plans for which `realOnlyPlan` is false (`make_freeze_v29.mjs` lines 79–85). The capture child then uses `sessionsFor`. The seven capture counts in finding 5 are the fake-mode `expectedOpsFor` counts in `work/out/static.txt`.

   13. STATIC. `V29_BOUNDARIES` (`plan_v16.mjs` lines 1173–1178) is four strings: BOUNDARY R5, BOUNDARY R12, OPEN R4, OPEN R7. `runPlan` writes `boundaries` on the completion: a copy of `V29_BOUNDARIES` when any executed session has `s.v29`, otherwise `[]` (`exec_v23.mjs` line 407). The launcher asks the exit check for the same condition on `sessionsFor` (`launch_v29.mjs` line 274). The exit check rejects a completion whose `boundaries` differ (`exitcheck_v29.mjs` line 165). The run-4 comparison is required only for identity in real mode (`exitcheck_v29.mjs` line 163; `exec_v23.mjs` lines 393–398).

   14. OBSERVED-RUN. The three fake completions list `boundaries: []`. Identity lists 38 `realOnlySkipped` session ids. Persist and proof list none. Each fake launch has `problems` length 0, so the exit check accepted that empty boundary list. No completion that lists the four `V29_BOUNDARIES` strings was produced, because no run executed a v29 session.

   15. INFERRED. The replay, `test_v30`, the freeze, the fake identity, persist and proof launches, and the two real-only refusals completed as the brief required. `validatePlans()` is clean, and `v29-persist` contains `p-k2-save` ahead of the sessions that read it. An acceptance run is still unfinished until identity runs in real mode, with the run-4 regression, and until the nine real-only plans run in real mode. Those runs are the ones that must list the four `V29_BOUNDARIES` strings. OPEN R4 and OPEN R7 stay unmeasured. `noMove` with trigger `afonUp` can pass with any number of claims. `free` does not constrain move events. No acceptance decision is taken.

7. **Evidence for each claim:** the `work/out` file named in the claim, plus the line citations in the assembled copies. Those copies hash-equal `v29/build/SHA256SUMS` (findings 1 and 2). Runtime and image hashes are in §1 and §2 and in `work/freeze/freeze_v1.json`. Each capture and fake child inventory records a nonce preread; `work/evidence-manifest.json` lists those paths with the other files read.

8. **Tests and outcomes:**
   - Replay: PASS (17/17 MATCH, exit 0).
   - Assemble: PASS (added 17, changed 0, removed 0).
   - `test_v30.mjs`: PASS (19/19, exit 0). Traced rerun: PASS (19/19, exit 0).
   - `validatePlans()`: PASS (0 problems).
   - `make_freeze_v29.mjs t45`: PASS (exit 0, 732 files). Each capture has `captureComplete: true` and relations failed 0. Capture `ok: false` is the launcher's rule for capture mode.
   - Fake identity, persist and proof: PASS (exit 0, `ok: true`, relations failed 0). `valid: false` follows from mode `fake`.
   - `v29-row --fake` and `v29-caf --capture`: PASS as refusals (each exit 2).
   - Freeze link check: PASS. This workspace's `om-emu` and `inputs` are real copies, and the freeze did not refuse them.
   - Real-mode identity, the run-4 regression, and the nine real-only plans: BOUNDARY of this brief. They were not run.

9. **New versus previously established:** The 17 hashes confirm `v29/build/SHA256SUMS` and the W4 replay. The fake operation counts 1132, 843 and 324 confirm the counts in the T44 result. Identity's real-mode operation count is 3824, from `expectedOpsFor('identity','real')`; the T44 result recorded 2634. The four `V29_BOUNDARIES` strings confirm PLAN.md R4, R5, R7 and R12 and the text in `plan_v16.mjs`. `v29-persist` containing `p-k2-save`, with `validatePlans()` returning 0, is new relative to the T44 review's finding that the plan omitted that session. The passing `test_v30` (19 cases), the freeze and the fake launches are new executions in this workspace.

10. **Remaining uncertainties.** No real-mode run was made, so a completion that lists the four `V29_BOUNDARIES` strings, the run-4 regression, and `v29-persist`'s store comparison against `p-k2-save` were not observed. The freeze records `omEmuDiffDigest` `61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702` as a prior pin; this run checked the revision ref and did not recompute that digest. `noMove` trigger `afonUp` does not assert a claim count. `free` does not assert a move-event count. `edge`'s zero-move clause treats a missing `q.qm` as empty, and the one-edge clause fails in that case.

11. **Recommended next actions.** A real acceptance run can use this replay and this freeze procedure. It still has to execute identity in real mode, with the run-4 inputs, and the nine real-only plans in real mode. The completion of any run that includes a v29 session has to list the four `V29_BOUNDARIES` strings. No acceptance decision is taken here.

12. **Deviations from the brief.** Commands used `node26` (v26.12.1), the workspace-pinned runtime. The brief's command examples say `node`. The harness refuses any other runtime version (`common_v1.mjs` `NODE_VERSION`, checked by `launch_v29.mjs`). A second `test_v30` run used `--import ./work/scripts/register-loads.mjs` so the manifest could hash the modules that test loaded. The tracer is not part of the harness. The parent shell had `NODE_DISABLE_COMPILE_CACHE=1`. The launcher builds the child environment as `OM_EMU_MODEL`, `OM_EMU_NVRAM=off`, `SystemRoot` and `PATH` (`launch_v29.mjs` line 231), and the children exited 0.

**What would still block an acceptance run (no decision).** These non-emulator checks do not show a replay, plan-closure, freeze or fake-launch failure. Acceptance is still blocked from being completed until a real-mode identity run, including the run-4 regression, and the nine real-only plans have been executed. OPEN R4 and OPEN R7 are recorded in `V29_BOUNDARIES` and were not measured. `noMove` with trigger `afonUp` does not require an exact claim count, and `free` does not require an exact move-event count.
