# T50-v29-acceptance result

1. **Task identifier and brief version used:** T50-v29-acceptance. Brief version 2026-12-06. `brief.md` SHA-256 `091b46b84aa8022ed9b180416a151776ea0e501ff326b5fe821ca05e4fc8390d` (2837 bytes), recorded again in `work/evidence-manifest.json`.

2. **Research baseline used:** `brief.md` (section 0 is the rule for this run); `TASK.md`; `templates/result.md`; `ref/tasks/T30-v29-harness/v29/build/BUILD.md`; `ref/tasks/T30-v29-harness/v29/PLAN.md` (Acceptance conditions, T45 decision); `ref/tasks/T30-v29-harness/v29/SESSIONS.md` (sessions, boundaries, acceptance conditions); `ref/tasks/T49-v29-code-seventh/decision.md` (the accepted build is `v29/build/`); `ref/tasks/T50-v29-acceptance/run-20261206-182333/pins.txt` and `manifest-in.json`. The sealed harness is `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness` (289 files). The assembled harness is `work/harness` (306 files).

   Input pins, recomputed in `work/out/pins-check.txt`:
   - `inputs/00_0100_50000020.decoded.bin` SHA-256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, 33554368 bytes.
   - `inputs/02_0106_458c0020.decoded.bin` SHA-256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`, 143523776 bytes.
   - OM-Emu HEAD `4e4ec4ef084542a7e30eecce56970c7e09c123c9` (`om-emu/.git/HEAD` is `ref: refs/heads/main`).
   - OM-Emu local diff, CR-stripped `git diff` hashed as in `ref/orchestration/Test-Pins.ps1`, SHA-256 `61cd13270e82f9bc5236c36c945783defda4c97a2e99f93b75f11da521877702` (5558 bytes).
   - Node runtime `v26.12.1`, `C:\Dev\OM3-research\tooling\node-v26.12.1-win-x64\node.exe`, SHA-256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes. `work/out/node.json`.
   - `ref` is a junction to `C:\Dev\OM3-research`. `om-emu` and `inputs` are real directories.

3. **Work performed:** steps in order, from the workspace root. Every harness command used `node26` (v26.12.1). Exit 0 unless noted.

   - `node26 work/scripts/node-info.mjs`. Record: `work/out/node.json`.
   - `node26 work/scripts/capture.mjs ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs work/out/replay.txt ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness ref/tasks/T30-v29-harness/v29/build work/replay`. The child is `node26 ref/tasks/T30-v29-harness/v29/build/replay_v29.mjs` with those three arguments. Transcript: `work/out/replay.txt`.
   - `node26 work/scripts/assemble.mjs`. Report: `work/out/assemble.txt`, `work/out/assemble.json`.
   - `node26 work/scripts/capture.mjs work/harness/test_v30.mjs work/out/test_v30.txt`. The child is `node26 work/harness/test_v30.mjs`. Transcript: `work/out/test_v30.txt`.
   - `node26 work/scripts/link-scan.mjs`. Report: `work/out/link-scan.txt`.
   - `node26 work/scripts/capture.mjs work/harness/make_freeze_v29.mjs work/out/make_freeze.txt t50c`. The child is `node26 work/harness/make_freeze_v29.mjs t50c`. Transcript: `work/out/make_freeze.txt`. Freeze SHA-256 `2b63bed87f34b7b5a2c6a8939f4395616b8600786bde6542697c55332ff49139`.
   - `node26 work/scripts/capture.mjs work/harness/launch_v29.mjs work/out/launch-t50-identity.txt identity t50-identity --freeze-sha 2b63bed87f34b7b5a2c6a8939f4395616b8600786bde6542697c55332ff49139`. The child is the real-mode identity launch. Launcher `start` `2026-12-06T23:30:47.453Z`, `end` `2026-12-07T00:10:56.298Z`, 2408845 ms. Exit record: `work/out/t50-identity.launch/exit.json`. Completion: `work/out/t50-identity/complete.json`.
   - `node26 work/scripts/run-repros.mjs 2b63bed87f34b7b5a2c6a8939f4395616b8600786bde6542697c55332ff49139 t50-identity`. This ran the 15 real launches below, in order, and stopped on a non-zero exit. None was non-zero. Log: `work/out/repros.jsonl`. Each child is `node26 work/harness/launch_v29.mjs <plan> <tag> --freeze-sha 2b63bed87f34b7b5a2c6a8939f4395616b8600786bde6542697c55332ff49139 --identity t50-identity`.
     - proof `t50-proof`
     - display-a `t50-display-a`
     - display-b `t50-display-b`
     - display-k2 `t50-display-k2`
     - display-k1 `t50-display-k1`
     - persist `t50-persist`
     - v29-holds `t50-v29-holds`
     - v29-edges `t50-v29-edges`
     - v29-steps `t50-v29-steps`
     - v29-pose `t50-v29-pose`
     - v29-link `t50-v29-link`
     - v29-persist `t50-v29-persist`
     - v29-row `t50-v29-row`
     - v29-caf `t50-v29-caf`
     - v29-reg `t50-v29-reg`
   - `node26 work/scripts/report.mjs` over the seven capture tags and the sixteen real tags. Tables: `work/out/real-report.txt`, `work/out/real-report.json`.
   - `node26 work/scripts/boundaries.mjs` over the sixteen real tags. Report: `work/out/boundaries.txt`.
   - `node26 work/scripts/durations.mjs`. Report: `work/out/durations.txt`.
   - `node26 work/scripts/pins-check.mjs`. The retained `work/out/pins-check.txt` is the last run. An earlier invocation threw `TypeError` in the script before it wrote that file; the script was corrected and rerun. It does not launch the harness.
   - `node26 work/scripts/show-identity.mjs`. Record: `work/out/identity-record.json`.
   - While identity was running, `node26 work/scripts/progress.mjs t50-identity` read `work/out/t50-identity/log.jsonl` (2499 lines, session `v-q-steps`, `pass` true, 0 lines containing `"pass":false`).

4. **Files examined:** the sealed T15 harness; `v29/build` (`SHA256SUMS`, `replay_v29.mjs`, `BUILD.md`, `diffs/`, `sources/`, the 17 published modules); the assembled `work/harness` modules the launcher loaded; `work/harness/fixtures/references_v2.json` (`run4.sessions`); `ref/orchestration/Test-Pins.ps1` (the diff-hash method); `om-emu/.git/HEAD` and `om-emu/.git/refs/heads/main`; the two decoded images; the Node executable. No disassembly. Addresses appear only as constants inside the harness sources. `om-emu` and `inputs` were scanned for links (`work/out/link-scan.txt`).

5. **Files created:** everything under `work/`. Principal paths: `work/replay/` (17 modules); `work/harness/` (306 files); `work/freeze/freeze_v1.json`; `work/out/replay.txt`; `work/out/assemble.txt`; `work/out/test_v30.txt`; `work/out/link-scan.txt`; `work/out/make_freeze.txt`; `work/out/pins-check.txt`; `work/out/real-report.txt`; `work/out/boundaries.txt`; `work/out/durations.txt`; `work/out/t50c-*` (seven capture runs and their `.launch` directories); `work/out/t50-identity` and `work/out/t50-identity.launch`; `work/out/t50-proof`, `work/out/t50-display-a`, `work/out/t50-display-b`, `work/out/t50-display-k2`, `work/out/t50-display-k1`, `work/out/t50-persist`, and `work/out/t50-v29-holds`, `t50-v29-edges`, `t50-v29-steps`, `t50-v29-pose`, `t50-v29-link`, `t50-v29-persist`, `t50-v29-row`, `t50-v29-caf`, `t50-v29-reg`, each with its `.launch` directory; `work/scripts/`; `work/result.md`. `work/evidence-manifest.json` lists every other file written under `work/`. It records 1131 inputs, 31 sources, 169 executed modules, 1253 outputs, 39 prereads and 0 digest mismatches. The freeze digest and the Node SHA-256 in that file match the values above.

   Each real tag's `exit.json` is `work/out/<tag>.launch/exit.json`. Each completion is `work/out/<tag>/complete.json`. Logs are `log.jsonl`. `qmrec.jsonl` is present for `t50-identity` and the nine `t50-v29-*` tags. NVRAM documents `nvram-*.json` are present for the plans that persist, including `t50-identity` (40 documents). The identity seal is `work/out/t50-identity/identity.seal.json`.

6. **Findings:**

   1. OBSERVED-RUN. The replay wrote 17 modules and exited 0. `work/out/replay.txt` ends `17/17 match`. Each line is `MATCH` and the digest equals `v29/build/SHA256SUMS`. The module digests are in that transcript.

   2. OBSERVED-RUN. Against the sealed copy, the assembled harness has 289 unchanged files, 17 added files, 0 changed files and 0 removed files (306 files). The 17 added names are the replay modules, and each hash equals the MATCH line. `work/out/assemble.txt`.

   3. OBSERVED-RUN. `test_v30.mjs` passed 21/21 and exited 0. The transcript includes identity fake 1132 operations and identity real 3825. `work/out/test_v30.txt`.

   4. OBSERVED-RUN. `om-emu/emu` (388 files), `om-emu/unpacked` (2), `om-emu/artifacts` (1), `inputs` (2) and `work/harness` (306) contain 0 links and 0 non-regular files. `make_freeze_v29.mjs t50c` then exited 0. The freeze file is `work/freeze/freeze_v1.json`, SHA-256 `2b63bed87f34b7b5a2c6a8939f4395616b8600786bde6542697c55332ff49139`, 116726 bytes, 732 files. `work/out/link-scan.txt`, `work/out/make_freeze.txt`. The seven capture runs (`t50c-identity`, `t50c-proof`, `t50c-display-a`, `t50c-display-b`, `t50c-display-k2`, `t50c-display-k1`, `t50c-persist`) have `captureComplete: true`, child exit 0, and one problem, the launcher's capture sentence `capture mode: fake-only freeze bootstrap, never a valid run`. `work/out/real-report.txt`.

   5. OBSERVED-RUN. Real identity `t50-identity` exited 0 with `ok: true`, `valid: true`, `mode: real`, `problems` length 0, child exit 0, executed 3825/3825, relations evaluated 9482 and failed 0, reproduction evaluated 0, `run4Rows` 436, 38 v29 sessions, 5 boundary strings. Launcher interval above. `work/out/t50-identity.launch/exit.json`, `work/out/t50-identity/complete.json`. The identity document and the seal are the same record: SHA-256 `84474bb573d5c95a09e7dee48d584c70d8e73ab7ccb677572c9aa5f32f8c05e7`, 26322941 bytes, `planSha` `4e6ac2d02738af78901f13e6b8a5c41f34d267d1703c66870c87022aa81c0175`, `freezeSha` the freeze above, `mode` `real`. `work/out/t50-identity/identity.seal.json`. The identity log has 3874 lines and 0 lines containing `"pass":false`. The `run4-regression` row is `pass: true`, `rows: 436`, `problems: []`. `work/out/real-report.json`.

   6. OBSERVED-RUN. The nine session ids in `work/harness/fixtures/references_v2.json` `run4.sessions` (`k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`) have 436 operations in `plan_v16`. `work/out/pins-check.txt` (`run4 session ops 436`).

   7. OBSERVED-RUN. The 15 real reproductions exited 0 with `ok: true`, `valid: true`, `problems` length 0, and relations failed 0. Reproduction evaluated equals executed on each. Wall times are in `work/out/durations.txt`.

      | Plan | Tag | Executed | Relations failed | Reproduction | v29 sessions | Boundaries |
      |---|---|---|---|---|---|---|
      | proof | t50-proof | 324/324 | 0 | 324 | 0 | 0 |
      | display-a | t50-display-a | 30/30 | 0 | 30 | 0 | 0 |
      | display-b | t50-display-b | 30/30 | 0 | 30 | 0 | 0 |
      | display-k2 | t50-display-k2 | 29/29 | 0 | 29 | 0 | 0 |
      | display-k1 | t50-display-k1 | 23/23 | 0 | 23 | 0 | 0 |
      | persist | t50-persist | 843/843 | 0 | 843 | 0 | 0 |
      | v29-holds | t50-v29-holds | 90/90 | 0 | 90 | 4 | 5 |
      | v29-edges | t50-v29-edges | 1576/1576 | 0 | 1576 | 13 | 5 |
      | v29-steps | t50-v29-steps | 113/113 | 0 | 113 | 1 | 5 |
      | v29-pose | t50-v29-pose | 80/80 | 0 | 80 | 3 | 5 |
      | v29-link | t50-v29-link | 169/169 | 0 | 169 | 3 | 5 |
      | v29-persist | t50-v29-persist | 392/392 | 0 | 392 | 6 | 5 |
      | v29-row | t50-v29-row | 166/166 | 0 | 166 | 3 | 5 |
      | v29-caf | t50-v29-caf | 76/76 | 0 | 76 | 2 | 5 |
      | v29-reg | t50-v29-reg | 99/99 | 0 | 99 | 3 | 5 |

   8. OBSERVED-RUN. `boundaries.mjs` compared each real completion's `boundaries` with `plan_v16` `V29_BOUNDARIES` when that plan's sessions for real mode include a v29 session, and with an empty list otherwise. 16/16 match. `work/out/boundaries.txt`. The ten completions that run a v29 session (identity and the nine v29 plans) list these five strings, in this order:

      1. `BOUNDARY R5: the hold-ended, earlier-hold and record-reloaded drops are not produced by key delivery (every key edge settles); tested in test_v30 through the production settle wrapper`
      2. `BOUNDARY R12: Subject Detect Human stops both arms at the first AF-ON release (OM-Emu S-CPU3, dev d11/d12); R12 runs with C-AF and Subject Detect Off`
      3. `BOUNDARY R5: an orphan release (an arrow up with the arrow not pressed) is not producible: OM-Emu posts nothing for an edge already in that state (play.mjs PlaySession.key); the check records that nothing reached the sendEvent wrapper`
      4. `OPEN R4: 0x2c takes no setter write; its cases and the change-bank selection are not measured`
      5. `OPEN R7: a direct-editor entry that reads the working copy before any free arrow is left for the owner hardware stage`

      The six T15 reproductions have 0 v29 sessions and list an empty boundary array.

   9. INFERRED. On these records, this run meets each acceptance condition in `PLAN.md`:
      1. Real identity completed through `launch_v29` (`valid: true`, 3825/3825). Relations failed 0 on that completion, and the identity plan in real mode includes the 38 v29 sessions, so every v29 session's relations on that plan passed. The identity log has no `"pass":false` line.
      2. The run-4 regression ran inside that identity completion. `run4Rows` is 436, the `run4-regression` log row passed with an empty problem list, and the nine fixture sessions contain 436 operations.
      3. The six T15 plans and the nine v29 plans each completed `valid: true` against freeze `2b63bed87f34b7b5a2c6a8939f4395616b8600786bde6542697c55332ff49139` and identity tag `t50-identity`, with reproduction evaluated equal to executed and relations failed 0.
      4. Every completion that runs a v29 session lists `V29_BOUNDARIES` in the order above.
      5. `test_v30` passed 21/21, and the replay reproduced all 17 published modules.

      This result records those checks. The acceptance decision is left to the review path in `PLAN.md`.

7. **Evidence for each claim:** the `work/out` file named in the claim, plus `work/out/<tag>.launch/exit.json` and `work/out/<tag>/complete.json` for each tag in findings 4, 5 and 7. The replay digests match `ref/tasks/T30-v29-harness/v29/build/SHA256SUMS`. The freeze digest is the SHA-256 of `work/freeze/freeze_v1.json`. Runtime, image and OM-Emu diff hashes are in `work/out/pins-check.txt` and `work/out/node.json`. The manifest re-reads every freeze entry and every inventory path and compares them with the recorded digests.

8. **Tests and outcomes:**
   - Replay 17/17: PASS.
   - Assemble, 289 unchanged, 17 added, 0 changed: PASS.
   - `test_v30` 21/21: PASS.
   - Link scan and freeze: PASS. Freeze SHA-256 `2b63bed87f34b7b5a2c6a8939f4395616b8600786bde6542697c55332ff49139`.
   - Real identity, including the 436-row run-4 regression: PASS.
   - Fifteen real reproductions: PASS.
   - Boundary list on the ten completions that run a v29 session: PASS.
   - The two OPEN lines and the three BOUNDARY lines are the text the plan requires those completions to list. They stay recorded as OPEN and BOUNDARY.

9. **New versus previously established:** The 17 module hashes confirm `v29/build/SHA256SUMS` and the T49 decision's accepted build. The image hashes, OM-Emu revision and local-diff hash confirm `run-20261206-182333/pins.txt`. The real-mode identity completion, the 436-row run-4 pass, the 15 real reproductions, and the five boundary strings on the v29 completions are new executions in this workspace. They are the run `PLAN.md` names as the acceptance evidence. The capture-mode counts (identity 1132, proof 324, persist 843) confirm the fake-mode counts recorded in the T49 result.

10. **Remaining uncertainties.** OPEN R4 and OPEN R7 are listed in the completions and, by that text, were not measured. The three BOUNDARY lines record limits of key delivery, the orphan release, and Subject Detect Human; this run's evidence for them is that the completions list that text and that `test_v30` passed, which covers the three drop paths through the production settle wrapper. No physical camera was used.

11. **Recommended next actions.** `PLAN.md` sends this run to Sol for review. This result does not take the acceptance decision.

12. **Deviations from the brief.** Commands used `node26` (v26.12.1). The brief's command examples say `node`. `TASK.md` requires `node26`, and the harness checks `NODE_VERSION` `v26.12.1`. Transcripts of the replay, `test_v30`, the freeze and the identity launch were written by `work/scripts/capture.mjs`, which spawns that same runtime on the brief's script. The 15 reproductions were spawned by `work/scripts/run-repros.mjs`; each child is the brief's launch command, and the script stops at the first non-zero exit. `link-scan.mjs`, `report.mjs`, `boundaries.mjs`, `durations.mjs`, `show-identity.mjs`, `progress.mjs` and `pins-check.mjs` read outputs and write reports under `work/out`. No file under `ref\` or `om-emu\` was modified. No harness file was edited. The capture prefix is `t50c` so those tags stay distinct from the real tags `t50-*`.
