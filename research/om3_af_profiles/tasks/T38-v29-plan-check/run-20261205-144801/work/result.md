# T38 result

1. **Task identifier and brief version used:** T38-v29-plan-check, brief version 2026-12-05 (`brief.md`).

2. **Research baseline used:** Sealed T15 v28 harness at `ref/tasks/T15-afon-persistence-stage/run-20261129-113702/work/harness/` (`plan_v15.mjs`, `gate_v16.mjs`, `gate_v15.mjs`, `real_v24.mjs`, `session_v5.mjs`, `exec_v22.mjs`, `exitcheck_v28.mjs`, `make_freeze_v28.mjs`, `launch_v28.mjs`, `run_v28.mjs`, `state_v1.mjs`, `relations_t15_v10.mjs`, `refresh_v5.mjs`, `afon_hooks_v14.mjs`, `table_v2.mjs`, `common_v1.mjs`, `test_v29.mjs`). v29 modules `ref/tasks/T30-v29-harness/v29/PLAN.md`, `afon_hooks_v15.mjs`, `session_v6.mjs`, `codec_v4.mjs`, `check/qm_v1_v15.mjs`, and `ref/tasks/T30-v29-harness/README.md`. Decisions: T15 `decision-code.md`, `decision-code-v21.md`, `decision-code-v23.md`, `decision-code-v25.md`, `decision-code-v28.md`; T29, T31, T32, T33, T34, T35, T36, T37; `ref/tasks/OWNER-2026-12-03/decision-owner.md`. `ref/PROJECT-STATE.md` was read and not used as evidence. No container, main image, resource 0106 or OM-Emu patch was read. This brief is static and names none of them as inputs. Their hashes were not verified.

3. **Work performed:** Read the brief and the files in section 2. Compared the sealed plan, gate, adapter, session, executor, relations, exit check and freeze with the v29 modules and with R1–R14. Wrote `work/out/vocabulary.md`, `work/out/mapping.md`, `work/out/wiring.md` and `work/out/risks.md`. Hashed every file read and every output with `node26 work/scripts/hash-manifest.mjs`. No emulator, no Ghidra, no harness run.

4. **Files examined:** The files in section 2. No disassembly and no addresses beyond the addresses those files already name.

5. **Files created:** `work/result.md`, `work/out/vocabulary.md`, `work/out/mapping.md`, `work/out/wiring.md`, `work/out/risks.md`, `work/scripts/hash-manifest.mjs`, `work/evidence-manifest.json`. The manifest lists every created file except itself.

6. **Findings:**

   1. `STATIC` The sealed actions are the nineteen names in `plan_v15.mjs:548`. The live gate is `gate_v16.mjs` (import at line 20, dispatch at lines 99–120). Real mode must load it and must not load `gate_v15.mjs` (`exitcheck_v28.mjs:36-39`). The brief names `gate_v15.mjs`. That file imports `plan_v14.mjs` (`gate_v15.mjs:19`).

   2. `STATIC` A persistence session receives the earlier session's final NVRAM document through `nvramFrom` (`plan_v15.mjs:610-614`, `exec_v22.mjs:319-330`, `real_v24.mjs:127-134`, `session_v5.mjs:85-100`). There is no operation that plants a document from a file.

   3. `STATIC` The capture keeps `0x88b2`, `0x5962`, the 71-byte mirror, the two targets, `screen` and `poseWord`. It does not keep `0x5871`, `0x8b54[1338]`, `0x2c` or `0x3b69` (`state_v1.mjs:6-17`, `real_v24.mjs:166-167`). `log.jsonl` keeps only the compact view (`exec_v22.mjs:101-107`). Every operation requires `0x1e71[0] === 0` (`exec_v22.mjs:224`). Every new store must equal codec v3 `encode(profileOf(mirror71))` (`relations_t15_v10.mjs:202-206`).

   4. `INFERRED` R1, R2, R3, R4's bank half, R5's sequences (a) and (b), R6, and R7's shared-point half are expressible with existing `key`, `dial`, `pose` and `set` operations. They are not judged by any existing `persistCheck` kind. Detail: `work/out/mapping.md`.

   5. `STATIC` An arrow hold, a main-dial step and a pose while a key stays down do not need a new action. The development driver already uses gate `key` edges (`qm_v1_v15.mjs:518-536`). Moves apply inside `ctx.s.settle` (`afon_hooks_v15.mjs:708-718`). A menu walk exists only on a persistence session and only by text (`plan_v15.mjs:550-551`, `635-644`). There is no page-number operation.

   6. `STATIC` The linked move writes `0x88b2[0]` and `0x5962[bank]` and does not write `0x8b54[1338]` (`afon_hooks_v15.mjs:905-913`). R7's working-copy half is not in any record the harness keeps.

   7. `STATIC` `reload` drops and hold-epoch drops are pushed to `qm.log` and not emitted (`afon_hooks_v15.mjs:713-717`). The executor never reads `qmLog()` (`real_v24.mjs:448-475`). `set-link`'s `created` flag is also only on `qm.log` (`afon_hooks_v15.mjs:953`).

   8. `INFERRED` R5's "no queued move" and R9's reopen can pass when the move never happened or never stored. The store runs at the start of the next settle, and the move sets `storeOwed` after that (`afon_hooks_v15.mjs:711`, `919`). A trailing `check` does not settle (`gate_v16.mjs:109`).

   9. `STATIC` Codec v4 always writes version 4 and requires `link` to be boolean (`codec_v4.mjs:175-180`). `profileOf` does not include `link` (`afon_hooks_v15.mjs:106-119`). v15 stores v4 (`afon_hooks_v15.mjs:386-399`). The sealed store relation still requires v3 bytes. The identity, proof and persist plans cannot pass on this hook until that relation changes.

   10. `STATIC` The row, the owner strings and the title override run only when `runZone` is given `linkRow` and `linkText` (`session_v6.mjs:356-363`, `415-425`, `445-453`). `PLAN.md` lines 37–38 name `linkLabel`, `linkHelp` and `linkMap`, and do not name `linkText`. Without `linkText` the title hook does not run. `ctx.bindAfon` must be called with the object `installCombined` returns, after that call and before `body` (`session_v6.mjs:372`, `real_v24.mjs:283-285`). `session_v5.mjs:563-568` has no `bindAfon`.

   11. `STATIC` `afon_hooks_v15.mjs:40-42` imports three modules by absolute `file:///C:/Dev/OM3-research/...` URLs. v14 imports the same modules by relative path (`afon_hooks_v14.mjs:38-40`). The sealed child rewrites only the workspace `ref` mount (`run_v28.mjs:83-94`).

   12. `INFERRED` R8's visible strings are measurable from `screenText` once `linkText` is passed. Byte identity of `0x3D6F` and the stock rows is not in the capture. R10 has no way to plant a v3 record. R11's mirror fill is measurable from `mirror71` once the v4 store relation exists. R12 contradicts finding 3 and has no setup for C-AF. R13 needs a text compare that ignores one row, and a per-session `linkRow`. R14 can be recorded and cannot be a pass until a policy is named.

   13. `INFERRED` Adding the missing bytes to `captureState`, or widening `armWatches`, changes the nine run-4 sessions. `decision-code-v25.md` already refused that shape of change. `compareRun4` compares those rows field for field and compares their relation lists (`exec_v22.mjs:70-74`).

   14. `STATIC` Only the plan named `identity` writes the seal (`exec_v22.mjs:134`, `366`). New sessions are judged against that seal on every later plan (`exec_v22.mjs:217-221`). They have to be on the identity plan, or their first run has nothing to reproduce.

7. **Evidence for each claim:** Findings 1–3, 5–7, 9–11 and 14 cite the lines in the finding. Findings 4, 8, 12 and 13 are the conclusions in `work/out/mapping.md`, `work/out/wiring.md` and `work/out/risks.md` drawn from those lines. Hashes of every file read are in `work/evidence-manifest.json`.

8. **Tests and outcomes:** BOUNDARY. No harness test, no emulator, no freeze, no seal. The brief forbids those runs. `test_v29.mjs` was read and not executed. Nothing here is a pass or a fail of R1–R14.

9. **New versus previously established:** Findings 1–3, 6, 7, 9 and 11 are new as a mapping; they confirm the sealed files and the v29 modules, and they contradict `PLAN.md`'s construction list (finding 10) and its statement that the T15 plans still pass on these modules (finding 9). Finding 12 confirms `T35` decision A2 (working copy, v3 upgrade, new-session persistence and the T33 side effects are still open) and `T31` decision correction 3 (`profileOf` still does not carry `link`). Finding 5 confirms the development driver, not a new mechanism. No claim contradicts a T15 run decision about behaviour that was actually run.

10. **Remaining uncertainties.** Whether any accepted operation meets the quick-move claim predicate (owner 2, mode not 1, arrow code). The table rows that were read do not (`table_v2.mjs:38-39`, `47-48`). Only `compareRun4` would prove the nine sessions. Whether the EVF Auto Switch row is within a Left seek of 40. Whether `setPose` is safe while AF-ON is still down. The mapped-key policy for `0x3D70`, which R14 leaves to the result. What C-AF's setter key is. It was not in the files read.

11. **Recommended next actions.** No decision is taken. The build order that matches the dependencies:

    1. Copy v15, v6 and v4 into the harness with v14's relative imports. Pass `linkText` as the two owner sentences. Do not import the development tree.
    2. Change the store relation to v4, with `link` stated, before any persistence session runs. Keep `captureState` and the watch ranges. Keep the run-4 nine byte-identical.
    3. Add the session fields the runner reads (`link`, `linkRow`, `linkText`, `linkMap`, `testHooks`), one table, checked by `validatePlans`. `testHooks` false on acceptance sessions. `bindAfon` immediately after `installCombined`.
    4. Exit check and freeze: require v15, v6 and v4, forbid v14, v5 and v3 in real mode, enumerate the new harness files, keep the run-4 inputs. New observations go in session JSONL lines, not in the capture.
    5. Export the move arithmetic, the epoch drop and the claim predicate, and point the pure tests at those exports.
    6. Sessions, after the nine still match: R1, then R2, R3, R4, R5 with the drop events emitted and required; R6 then R7's shared point only; R8 then R13's menu exception; R11; a v3 fixture then R10; R9 with a named flush operation; R14 recorded, not passed. R7's working-copy write, R12, and R14's policy stay open in the plan until each has a behaviour and a record.

    Plan changes that go with that order: say the old sessions store v4 with link false; name `linkText`; stop describing R7's working copy, R10's seed and R12's bytes as records the current harness keeps; mark R5 and R9 so a missing event fails; mark R14 as a record.

12. **Deviations from the brief:** none. The live gate is reported as `gate_v16.mjs` because that is what the sealed real path loads. The brief's name `gate_v15.mjs` is finding 1, not a change to the task.
