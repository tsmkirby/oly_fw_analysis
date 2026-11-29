# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-29 (run-only stage, run 10). Harness `launch_v27.mjs`. Tags `t15r10-*`. Freeze sha256 `2ff87e87fba8e5cb43309a2d64f339e1f634682da85942ba73c24e61d0a61b3c`.

2. **Research baseline used:** `TASK.md`, `brief.md`, `templates/result.md`. EMULATOR-ONLY. No hardware, and no claim about a stock camera.

   Recomputed this run: `inputs/00_0100_50000020.decoded.bin` sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes); `inputs/02_0106_458c0020.decoded.bin` sha256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). The same two hashes are on the child stdout helper-hash line. `work/freeze/freeze_v1.json` sha256 `2ff87e87fba8e5cb43309a2d64f339e1f634682da85942ba73c24e61d0a61b3c` (113157 bytes), equal to the `--freeze-sha` argument and to `work/out/t15r10-identity.launch/inputs.json`.

3. **Work performed:** One harness process, then a stop. Section 0: exit code was not 0, so proof, display-a, display-b, display-k2, display-k1, and persist were not started.

   ```
   node26 work/harness/launch_v27.mjs identity t15r10-identity --freeze-sha 2ff87e87fba8e5cb43309a2d64f339e1f634682da85942ba73c24e61d0a61b3c
   ```

   Exit code **1**. Command-runner elapsed **622924 ms**. Launcher `exit.json` `start` `2026-11-29T15:38:48.738Z` to `end` `2026-11-29T15:49:11.214Z`, duration **622476 ms**.

   `ok` **false**. `valid` **false**. `mode` **real**. `childExit` **1**. `problems`, verbatim:

   ```json
   [
     "child exit 1",
     "completion not ok: Error: p-art session checks named cells change at least once in the control trace",
     "completion plan module differs",
     "completion does not list exactly the plan operations (0/1132)",
     "completion relations",
     "completion has no identity seal",
     "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
     "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
     "run-4 regression not run"
   ]
   ```

   `completion` in `exit.json`:

   ```json
   {
     "executed": 0,
     "expected": 1132,
     "identity": null,
     "recorder": [],
     "nvram": [],
     "run4Rows": null
   }
   ```

   That object has no `relations` key and no `reproduction` key. `run4Rows` is null. `recorder` is `[]`. `nvram` is `[]`.

   `complete.json` `error`, verbatim:

   ```
   Error: p-art session checks named cells change at least once in the control trace
       at runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v21.mjs:349:29)
       at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v27.mjs:155:22
   ```

   `stderr.txt` is that same text without the `Error: ` prefix on the first line. `inventoryProblems` is `[]`.

   The only log row with `"pass": false` is line 1151. No row has `"active": true`. That failing row, verbatim:

   ```json
   {"id":"p-art-session-checks","session":"p-art","pass":false,"problems":["art [named cells change at least once in the control trace] null"],"nvram":{"seed":"69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea","final":"0032fa16ada34570e2bd874a39bcbb0d7dcaf811f6c4798121b0804ec206a20d"}}
   ```

   First failing id: `p-art-session-checks`. Its `problems`, verbatim: `["art [named cells change at least once in the control trace] null"]`. The previous row, line 1150, is `pat-end` with `pass: true` and `problems: []`.

4. **Files examined:** `work/out/t15r10-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (opening helper-hash line), `cmd.json`, `inputs.json`; `work/out/t15r10-identity/complete.json`, `log.jsonl` (1151 lines), `inventory.jsonl` end row, `session-p-a-save.jsonl`, `session-p-art.jsonl`, `session-p-art-k1.jsonl`. Harness reads used only to name the statement after the last log row: `exec_v21.mjs` lines 332–349 (session-checks, including `storeCompare` and `artCompare`), `relations_t15_v9.mjs` `judgeArt` lines 237–247, `plan_v15.mjs` the `p-art` session (`artCompare` with `p-art-k1`), and `afon_hooks_v14.mjs` `T15_NAMED = [5, 12, 13]`.

5. **Files created:** The launcher wrote `work/out/t15r10-identity/` (241 files) and `work/out/t15r10-identity.launch/` (6 files). This report writes `work/result.md` and `work/evidence-manifest.json`. Every launcher file is listed, with sha256 and bytes, in the manifest. Recomputed hashes of the 241 session-directory files match `exit.json` `outputs` (241 compared, 0 mismatches). Implementation-stage copies named in the brief were left unchanged. `identity.json` and `identity.seal.json` are absent.

6. **Findings:**

   1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, `"childExit": 1`. `planSha` is `c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816`. Row 1 of `log.jsonl` names plan `identity`, mode `real`, the same planSha and freezeSha, press reference `k1e-s1-down-halfTarget`, and these 21 sessions: `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`, `p-k1e-x8`, `p-k2-save`, `p-fresh`, `p-a-save`, `p-a-open`, `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, `p-art`.

   2. `OBSERVED-EMU` `log.jsonl` has 1151 rows: 1 `plan` row, 1132 operation rows, 2 writer-call rows, 4 refresh rows, and 12 `*-session-checks` rows. All 1132 operation rows have `pass: true`. The one `pass: false` row is `p-art-session-checks`. `completion.executed` is 0 and `completion.expected` is 1132.

   3. `OBSERVED-EMU` There is no `run4-regression` log row. `completion.run4Rows` is null. `exit.json` `problems` includes `run-4 regression not run`.

   4. `OBSERVED-EMU` `identity.json` and `identity.seal.json` are absent. Inventory end row (`inventory.jsonl` line 712): `count` 711, `chain` `7197a804965b911745b967a4623479e69c80c81d462589ded981192633f161e8`, `exitCode` 1. The same count and chain are in `exit.json` `inventory`.

   5. `OBSERVED-EMU` `completion.recorder` is `[]` and `completion.nvram` is `[]`. The four refresh log rows and the twelve NVRAM files are on disk. Refresh rows, all `pass: true`, `problems: []`:

   | line | id | windows | calls | outside | file bytes | file sha256 |
   |---|---|---|---|---|---|---|
   | 358 | disp-seed-a-refresh | 33 | 41515 | 41336 | 5486068 | `b954b8ef7e39b062ae0564ae7c5e4c0c9e94d2efcc5b58e55562dcecb92129dd` |
   | 389 | disp-seed-b-refresh | 33 | 41509 | 41330 | 5485161 | `27502f6535d25ea95e7312fa4c1414c5747ccd80763b038f61f833e2f5643cb5` |
   | 419 | disp-k2-refresh | 33 | 42456 | 42289 | 5610309 | `04dbe62c5b065a03ba9340855fec793359086eeea53dd79c153ec673a5182141` |
   | 443 | disp-k1-refresh | 33 | 42189 | 42024 | 5580278 | `ec956634ad903d550106c4af58fb9ee94168219ca4c4c41d9874114450eb68a0` |

   6. `OBSERVED-EMU` Every `*-session-checks` row. `final` matches the sha256 of `nvram-<session>.json` in `exit.json` `outputs`.

   | line | id | pass | problems | seed | final |
   |---|---|---|---|---|---|
   | 465 | p-k1e-x8-session-checks | true | `[]` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
   | 534 | p-k2-save-session-checks | true | `[]` | null | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` |
   | 552 | p-fresh-session-checks | true | `[]` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
   | 645 | p-a-save-session-checks | true | `[]` | null | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` |
   | 741 | p-a-open-session-checks | true | `[]` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
   | 759 | p-a-reopen-session-checks | true | `[]` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
   | 948 | p-b-save-session-checks | true | `[]` | null | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` |
   | 966 | p-b-open-session-checks | true | `[]` | `da97a7c1e2957dae2220b639de42ee7009d8fa10cc8684be8e6193fe29f832c3` | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` |
   | 1017 | p-corrupt-session-checks | true | `[]` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` |
   | 1035 | p-corrupt-open-session-checks | true | `[]` | `e9f5db9f7661c26cd342b1de31790cd1d084a72d3b52c4831a541895892dba96` | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` |
   | 1092 | p-art-k1-session-checks | true | `[]` | null | `e8f93772e67a208a71a14d5f843f3f076251125c437b91b8dd11c01fe7e79936` |
   | 1151 | p-art-session-checks | false | `["art [named cells change at least once in the control trace] null"]` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `0032fa16ada34570e2bd874a39bcbb0d7dcaf811f6c4798121b0804ec206a20d` |

   7. `OBSERVED-EMU` `pas-presave` (log line 607, session `p-a-save`) `pass: true`, `problems: []`. Relation sources: `profile` = `fixture A + ref:p-k1e-x8:px8-x8-ok-up (EXIF 8 position, current)`; `mirror71` = `mirrorOf(A')`; `cells` = `codec v3: encode(A')`; `store` = `a completed store`. Compact before and after: `screen` `shooting`, `poseWord` 4, `flag` 0, `owner` 0, `subject` 0, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `edge` `{status:0, enabled:1}`. This row does not include the profile array or the cell array.

   8. `OBSERVED-EMU` `session-p-a-save.jsonl` line 29, the last `afon-store` hook before the menu `nvram-save`, records `after` cells `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`. `session-p-art.jsonl` line 11, `afon-load` with `decoded: true`, records the same cell array. `pat-end` (log line 1150) passed with relation `decode` = `ref:p-a-save:pas-presave:profileOf(mirror71)`.

   9. `OBSERVED-EMU` `pas-live` (log line 608) `pass: true`, `problems: []`. Relation sources: `slots` = `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; `sizeRecord` = `ref:p-k2-save:pk2-presave:sizeRecord`. Compact state matches `pas-presave`. This row does not include the slot bytes or `sizeRecord`.

   10. `OBSERVED-EMU` The log has no row with id `p-a-save-store-compare` and no row with id `p-b-save-store-compare`. `p-a-save-session-checks` and `p-b-save-session-checks` both have `problems: []`.

   11. `INFERRED` `exec_v21.mjs` runs `storeCompare` inside session-checks under the judge name `<session>-store-compare` and puts each failed judge result into that row's `problems`. An empty `problems` array means those comparisons produced no failed result. The byte-diff lists are absent from the rows.

   12. `OBSERVED-EMU` `pao-load` (log line 658, session `p-a-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen` `shooting`, `poseWord` 1, `flag` 255, `owner` 255, `subject` 0, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. This row does not include the mirror or the cell array.

   13. `OBSERVED-EMU` `pbo-load` (log line 961, session `p-b-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-b-save:pbs-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after match `pao-load`. This row does not include the mirror or the cell array.

   14. `OBSERVED-EMU` `pao-rs-yes` (log line 699) `pass: true`, `problems: []`. Relation sources: `cells` = `ref:self:pao-rs-home:cells5b82 (owner: reset keeps the profile)`; `mirror71` = `ref:self:pao-rs-home:mirror71`; `reset` = `ref:self:pao-rs-row:8b54[163] differs from the fresh value (not vacuous)`; `reset` = `ref:p-fresh:pfr-load:8b54[163] after Yes (the reset ran; T15f)`. Compact before and after: `screen` `menu`, `poseWord` 1, `flag` 255, `owner` 0, `subject` 0, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`. This row does not include the cell array, the mirror, or the `0x8b54[163]` numbers.

   15. `OBSERVED-EMU` `pao-rs-back` (log line 700) `pass: true`, `problems: []`. Relation sources: `cells` = `ref:self:pao-rs-home:cells5b82`; `mirror71` = `ref:self:pao-rs-home:mirror71`. Compact before `screen` `menu`; after `screen` `shooting`. `poseWord` 1, `flag` 255, `owner` 0, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`.

   16. `OBSERVED-EMU` `pao-rs-af-down` (log line 703) `pass: true`, `problems: []`, `commit: true`. Relation sources: `edge` = `literal:{status:0,enabled:1} (AF-ON edge health)`; `target` = `ref:p-a-save:pas-l-af-down:target`; `owner` = `literal:2`. Compact after: `owner` 2, `target` `[36,1,3,0,3,0,3,0,0,0]`, `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `readBank` 0, `edge` `{status:0, enabled:1}`.

   17. `OBSERVED-EMU` `par-load` (log line 754, session `p-a-reopen`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after match `pao-load`.

   18. `OBSERVED-EMU` Every `*-sv-seek` row has `pass: true`, `problems: []`, and `result.title` `2.AF`.

   | line | id | session | presses | poseWord | flag | owner | target |
   |---|---|---|---|---|---|---|---|
   | 500 | pk2-sv-seek | p-k2-save | 20 | 4 | 255 | 0 | `[14,2,3,0,3,0,3,0,0,0]` |
   | 611 | pas-sv-seek | p-a-save | 20 | 4 | 0 | 0 | `[14,2,3,0,3,0,3,0,0,0]` |
   | 707 | pao-sv-seek | p-a-open | 25 | 1 | 255 | 0 | `[14,2,3,0,3,0,3,0,0,0]` |
   | 914 | pbs-sv-seek | p-b-save | 20 | 1 | 0 | 0 | `[58,0,7,0,3,0,3,0,0,0]` |
   | 983 | pco-sv-seek | p-corrupt | 20 | 1 | 255 | 255 | `[14,2,2,0,27,0,39,0,0,0]` |

   19. `OBSERVED-EMU` Every `*-sv-cp1` through `*-sv-cp4` row has `pass: true` and `problems: []`. Compact after matches the seek row of the same session. Relation sources beyond `subject`:

   | lines | ids | extra relation sources |
   |---|---|---|
   | 501, 520, 523, 528 | pk2-sv-cp1–cp4 | cp1 `title` `literal:2.AF`; cp2 `row` `literal contains:AF Target Mode`; cp3 and cp4 `screen` `recorded (K2 control)` |
   | 612, 631, 634, 639 | pas-sv-cp1–cp4 | cp1 also `ref:p-k2-save:pk2-sv-cp1:title`; cp2 also `ref:p-k2-save:pk2-sv-cp2:highlight`; cp3 `ref:p-k2-save:pk2-sv-cp3:texts+highlight+screen`; cp4 `ref:p-k2-save:pk2-sv-cp4:texts+highlight+screen` |
   | 708, 727, 730, 735 | pao-sv-cp1–cp4 | same reference sources as `pas-sv-cp*` |
   | 915, 934, 937, 942 | pbs-sv-cp1–cp4 | same reference sources as `pas-sv-cp*` |
   | 984, 1003, 1006, 1011 | pco-sv-cp1–cp4 | same reference sources as `pas-sv-cp*` |

   20. `OBSERVED-EMU` `pco-flip` (log line 980, session `p-corrupt`) `pass: true`, `problems: []`. Relation sources: `decode` = `codec v3: the flipped record decodes as null`; `named` = `preserve named cells`. Compact before and after: `screen` `shooting`, `poseWord` 1, `flag` 255, `owner` 255, `subject` 0, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. This row does not include the cell array.

   21. `OBSERVED-EMU` `pbs-custom-offer` (log line 888) `pass: true`, `problems: []`. Relation source: `slot` = `literal:5a11[5]=1 (readback)`. `pbs-custom-unoffer` (log line 899) `pass: true`, `problems: []`. Relation source: `slot` = `literal:5a11[5]=0 (readback)`. Both compact states: `screen` `shooting`, `poseWord` 1, `flag` 0, `owner` 0, `target` and `halfTarget` `[58,0,7,0,3,0,3,0,0,0]`.

   22. `OBSERVED-EMU` `pbs-presave` (log line 898) `pass: true`, `problems: []`. Relation sources: `cells` = `codec v3: encode(fixture B)`; `store` = `a completed store (not vacuous)`. Compact state matches `pbs-custom-offer`. This row does not include the cell array.

   23. `OBSERVED-EMU` The eight `pbs-live-back-*` rows (log lines 902–909) all have `pass: true` and `problems: []`. Ids, in order: `pbs-live-back-99a1`, `pbs-live-back-84d1`, `pbs-live-back-1dd1`, `pbs-live-back-1dd1#2`, `pbs-live-back-88b2`, `pbs-live-back-5962`, `pbs-live-back-9a41`, `pbs-live-back-1df1`. Each compact after state matches `pbs-presave`. These rows do not include the restored cell values.

   24. `OBSERVED-EMU` `pbs-live` (log line 910) and `pbs-restored` (log line 911) both have `pass: true` and `problems: []`. `pbs-live` sources: `slots` = `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; `sizeRecord` = `ref:p-k2-save:pk2-presave:sizeRecord`. `pbs-restored` sources: `cells` = `codec v3: encode(fixture B)`; `store` = `a completed store (not vacuous)`. Compact states match `pbs-presave`.

   25. `OBSERVED-EMU` Every `pao-c1-*` row has `pass: true` and `problems: []`.

   | line | id | commit | observed after, beyond a passing subject check |
   |---|---|---|---|
   | 674 | pao-c1-v1 | false | relation `slot` `literal:8b54[163]=5 (readback)`; compact `screen` `shooting`, `target` `[14,2,3,0,3,0,3,0,0,0]` |
   | 675 | pao-c1-mode | false | compact unchanged from v1 |
   | 676 | pao-c1-menu-down | true | after `screen` `menu`; ident highlight `Card Formatting` |
   | 677 | pao-c1-menu-up | true | `screen` `menu`; same ident |
   | 678 | pao-c1-seek | false | `screen` `menu` |
   | 679 | pao-c1-custom | false | `screen` `menu` |
   | 680 | pao-c1-c1 | false | `screen` `menu` |
   | 681 | pao-c1-assign | false | `screen` `menu` |
   | 682 | pao-c1-assign-ok | false | `screen` `menu` |
   | 683 | pao-c1-after-assign | false | relations `cells` `ref:self:pao-c1-v1:cells5b82`, `mirror71` `ref:self:pao-c1-v1:mirror71` |
   | 684 | pao-c1-v2 | false | relation `slot` `literal:8b54[163]=10 (readback)` |
   | 685 | pao-c1-recall | false | `screen` `menu` |
   | 686 | pao-c1-recall-ok | false | relation `slot` `literal:8b54[163]=5 (readback)` |
   | 687 | pao-c1-after-recall | false | same cell and mirror sources as after-assign |
   | 688 | pao-c1-home | false | after `screen` `shooting`; same cell and mirror sources |
   | 689 | pao-c1-s1-down | true | after `owner` 1, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`, `readBank` 0 |
   | 690 | pao-c1-s1-up | true | after `owner` 0, same target and halfTarget |
   | 691 | pao-c1-af-down | true | relations `edge` health, `target` `ref:p-a-save:pas-l-af-down:target`, `owner` `literal:2`; after `owner` 2, `target` `[36,1,3,0,3,0,3,0,0,0]`, `halfTarget` `[14,2,3,0,7,0,9,0,1,0]` |
   | 692 | pao-c1-af-up | true | relations `edge` health, `target` and `halfTarget` `ref:self:pao-c1-s1-down:halfTarget`, `owner` `literal:0`; after `owner` 0, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]` |

   26. `OBSERVED-EMU` The log has no row with id `p-art-art-compare`. `p-art-k1-session-checks` passed. `p-art` operation rows through `pat-end` passed. The process then stopped on `p-art-session-checks`. `session-p-art-k1.jsonl` ends at `done` `ok: true` and does not list named-cell arrays. `session-p-art.jsonl` ends at `done` `ok: true`; its load cells are the array in finding 8.

   27. `INFERRED` `plan_v15.mjs` gives `p-art` one after-check, `artCompare` with `p-art-k1`. `exec_v21.mjs` judges that check as `p-art-art-compare` and copies failed judge results into `p-art-session-checks` `problems`. The only problem string is `art [named cells change at least once in the control trace] null`. `judgeArt` calls that predicate last, with detail argument `null`, and the predicate is that some later step of the control trace has named cells different from step 0. Named cells are `T15_NAMED` indices `[5, 12, 13]`. The earlier `judgeArt` results (equal trace length, and named cells and screenshot sha256 at each step) are absent from `problems`, so those results were passing. The named-cell arrays themselves are absent from the log row.

   28. `OBSERVED-EMU` Writer-call rows `candidate-writer-calls` (line 118) and `zcand-writer-calls` (line 327) both have `pass: true` and `problems: []`.

7. **Evidence for each claim:** The claim numbers above cite `work/out/t15r10-identity.launch/exit.json`, `stderr.txt`, `stdout.txt`, `inputs.json`, `work/out/t15r10-identity/complete.json`, `log.jsonl` lines named in each claim, `inventory.jsonl` line 712, `session-p-a-save.jsonl` line 29, `session-p-art.jsonl` line 11, and `session-p-art-k1.jsonl`. File hashes are in `work/evidence-manifest.json`. The inferred claims cite `exec_v21.mjs` lines 332–349, `relations_t15_v9.mjs` lines 237–247, `plan_v15.mjs` lines 481–486, and `afon_hooks_v14.mjs` line 101.

8. **Tests and outcomes:** Identity (`t15r10-identity`): **FAIL** (exit 1, `ok` false, `valid` false, `mode` real). Proof, display-a, display-b, display-k2, display-k1, persist: **not started**.

9. **New versus previously established:** These claims are new for run 10 (`t15r10-identity`). They are emulator observations of this process. They do not speak about a stock camera. Relative to the run 9 result, this process passed `p-art-k1-session-checks` and the `p-art` operation rows through `pat-end`. The stop is `p-art-session-checks`, on the art control-trace named-cell predicate. The run-4 regression row was not written.

10. **Remaining uncertainties.** The failing judge result's detail is `null`, so this report does not contain the control trace's named-cell values or the per-step screenshot hashes. `completion` does not record relations evaluated, relations failed, or a reproduction count. Passing persistence rows omit profile, mirror, and cell arrays; those values are in the log only as relation-source names, except the two cell arrays cited from the session hooks.

11. **Recommended next actions.** The run stopped at the first non-zero exit. The six later processes in §2 were not started. An implementation pass can start from the single failed relation: the `p-art` art comparison's requirement that named cells change at least once in the `p-art-k1` control trace.

12. **Deviations from the brief:** The identity command in §2 was started once and was the only harness process. After it exited, `node26 -e` hashed the evidence files, counted `log.jsonl` rows, recomputed the two input hashes and the freeze hash, and wrote `work/evidence-manifest.json` from those hashes. No helper file was left behind. No other tag was started.
