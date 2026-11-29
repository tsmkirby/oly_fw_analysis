# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-29 (run-only stage, run 8). `brief.md` sha256 `dc690e7eaf1cad615aa1f2e6c9e4e669241a76e30f7950d71ed751aba0228672` (8346 bytes). Section 0 was followed for the harness: one emulator process, then stop.

2. **Research baseline used:** `TASK.md`, `brief.md`, `templates/result.md`. Freeze file `work/freeze/freeze_v1.json` sha256 `de178aa2c87df92d47644d3dbc0c3310b2ea71dff2dace7b63d3b94d24fb95b3` (110466 bytes), equal to the `--freeze-sha` argument. Input hashes, recomputed in this workspace: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes); `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). The same two hashes appear on the child stdout helper-hash line. EMULATOR-ONLY. No hardware claim.

3. **Work performed:** From the workspace root, one process:

```
node26 work/harness/launch_v25.mjs identity t15r8-identity --freeze-sha de178aa2c87df92d47644d3dbc0c3310b2ea71dff2dace7b63d3b94d24fb95b3
```

Exit code **1**. Command-runner elapsed **525803 ms**. Launcher `exit.json` `start` `2026-11-29T12:38:30.300Z` to `end` `2026-11-29T12:47:15.665Z`, duration **525365 ms**.

`exit.json`: `"ok": false`, `"valid": false`, `"mode": "real"`. Stopped. The other six processes were left unstarted: `t15r8-proof`, `t15r8-display-a`, `t15r8-display-b`, `t15r8-display-k2`, `t15r8-display-k1`, `t15r8-persist`.

4. **Files examined:** `work/out/t15r8-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (opening helper-hash line), `cmd.json`, `inputs.json`; `work/out/t15r8-identity/complete.json`, `log.jsonl` (938 lines), `inventory.jsonl` end row, the four `refresh-disp-*.jsonl` end rows, and the seven `nvram-*.json` documents (keys, string lengths, file hashes, and the hash of each file without its trailing newline). Harness reads used only to name fields already in those records: `exec_v19.mjs` (session-checks, `onNvram`, `storeCompare`), `relations_t15_v9.mjs` (`judgeStoreCompare`), `run_v25.mjs` (the error `complete.json`), `exitcheck_v25.mjs` (`checkCompletion`).

5. **Files created:** The launcher wrote `work/out/t15r8-identity/` (163 files) and `work/out/t15r8-identity.launch/` (6 files). This report writes `work/result.md` and `work/evidence-manifest.json`. Every launcher file is listed, with sha256 and bytes, in the manifest. Recomputed hashes of the 163 session-directory files match `exit.json` `outputs` (163 compared, 0 mismatches). Implementation-stage copies named in the brief were left unchanged. `identity.json` and `identity.seal.json` are absent.

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, `"childExit": 1`.
2. `OBSERVED-EMU` `exit.json` `problems`, verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: p-b-save session checks differences only at offsets 2-4 and the unnamed cells (T10 classify; T15b owner decision: offset 4 is the bank generation)",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1122)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

3. `OBSERVED-EMU` `completion` in `exit.json` is `executed` 0, `expected` 1122, `identity` null, `recorder` `[]`, `nvram` `[]`, `run4Rows` null. That object has no `relations` key and no `reproduction` key.
4. `INFERRED` `run_v25.mjs` writes `complete.json` as `{ok:false, plan, mode, error, inventoryProblems}` when `runPlan` throws, and `exitcheck_v25.mjs` counts a missing `executed` array as length 0. The log is the record of what ran before that throw. The `0/1122` figure is that missing list.
5. `OBSERVED-EMU` `complete.json` is `ok: false`, `plan: "identity"`, `mode: "real"`, `inventoryProblems: []`. Its `error`, verbatim:

```
Error: p-b-save session checks differences only at offsets 2-4 and the unnamed cells (T10 classify; T15b owner decision: offset 4 is the bank generation)
    at runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v19.mjs:332:29)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v25.mjs:153:22
```

6. `OBSERVED-EMU` `log.jsonl` has 938 rows. The only row with `"pass": false` is the last row, line 938, id `p-b-save-session-checks`. The log has no row with `"active": true`. Problems verbatim:

```json
["M [differences only at offsets 2-4 and the unnamed cells (T10 classify; T15b owner decision: offset 4 is the bank generation)] {\"extra\":[660,1264,1265,2213,204736,204737,232812]}"]
```

`nvram` on that row is `seed` null and `final` `c7918e510fd073ce54831b3416bc4ab0e9fa04ac8c8931213f53ae9ffb9eca4e`. This is the first failing log id. It is the session-check row for `p-b-save`. The row before it, `pbs-sv-done` (line 937), has `pass: true` and `problems: []`.
7. `OBSERVED-EMU` `stderr.txt` is the same error text as `complete.json` `error`, including the same stack.
8. `OBSERVED-EMU` Row 1 names plan `identity`, mode `real`, planSha `0e4a81a07da57274d9c2692ec8d3a59d60f8a1c30dfcb2bb896f0f1092b537ae`, freezeSha `de178aa2c87df92d47644d3dbc0c3310b2ea71dff2dace7b63d3b94d24fb95b3`, and these 21 sessions: `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`, `p-k1e-x8`, `p-k2-save`, `p-fresh`, `p-a-save`, `p-a-open`, `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, `p-art`. The last row is still inside `p-b-save`.
9. `OBSERVED-EMU` `run4-regression` is absent from the log. `run4Rows` in the completion summary is `null`.
10. `OBSERVED-EMU` The log contains exactly seven `*-session-checks` rows:

| line | id | pass | problems | nvram.seed | nvram.final |
|---|---|---|---|---|---|
| 465 | `p-k1e-x8-session-checks` | true | `[]` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| 534 | `p-k2-save-session-checks` | true | `[]` | null | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` |
| 552 | `p-fresh-session-checks` | true | `[]` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| 645 | `p-a-save-session-checks` | true | `[]` | null | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` |
| 741 | `p-a-open-session-checks` | true | `[]` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
| 759 | `p-a-reopen-session-checks` | true | `[]` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
| 938 | `p-b-save-session-checks` | false | the M `extra` array in finding 6 | null | `c7918e510fd073ce54831b3416bc4ab0e9fa04ac8c8931213f53ae9ffb9eca4e` |

11. `OBSERVED-EMU` Refresh files exist for the four display sessions. Each log `*-refresh` row has `pass: true` and `problems: []`. Counts:

| session | log line | log windows | log calls | log outside | end windows | end outside | end orphans | end samples | end calls |
|---|---|---|---|---|---|---|---|---|---|
| disp-seed-a | 358 | 33 | 41515 | 41336 | 33 | 41336 | 0 | 220 | 179 |
| disp-seed-b | 389 | 33 | 41509 | 41330 | 33 | 41330 | 0 | 220 | 179 |
| disp-k2 | 419 | 33 | 42456 | 42289 | 33 | 42289 | 0 | 223 | 167 |
| disp-k1 | 443 | 33 | 42189 | 42024 | 33 | 42024 | 0 | 223 | 165 |

`OBSERVED-EMU` For each session, log `calls` equals the end-record `calls` plus the end-record `outside`. The completion summary's `recorder` is `[]`.
12. `OBSERVED-EMU` NVRAM files written. File sha256 and bytes were recomputed and equal `exit.json` `outputs`. Each file's last byte is `0x0A`. The sha256 of the bytes without that newline is the `trim` column. Each document's keys are `version` (1), `model` (`E147`), `E` (string, length 262144), `scpu` (object with keys `0`, `8`, `12`, `16`, `20`, `24`, `28`, `32`, `36`, `40`, `44`, `48`, `52`, `56`, `60`), and `M` (string, length 349528). The `E` and `M` strings were left undecoded. Each session-checks `final` equals that file's sha256.

| session | file | bytes | sha256 | trim sha256 | seed on the session-checks row |
|---|---|---|---|---|---|
| p-k1e-x8 | `nvram-p-k1e-x8.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | `8290aee9c3b2fd71e371d7df87728399a4d06c1a44299f3131b97a2dc65c79d4` | null |
| p-k2-save | `nvram-p-k2-save.json` | 611829 | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` | `f49b751c0512740fc157c3fb9784cc92bcb7bea80ca29f98ce8abac3e95c9ade` | null |
| p-fresh | `nvram-p-fresh.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | `8290aee9c3b2fd71e371d7df87728399a4d06c1a44299f3131b97a2dc65c79d4` | null |
| p-a-save | `nvram-p-a-save.json` | 611829 | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | null |
| p-a-open | `nvram-p-a-open.json` | 611829 | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` |
| p-a-reopen | `nvram-p-a-reopen.json` | 611829 | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` |
| p-b-save | `nvram-p-b-save.json` | 611829 | `c7918e510fd073ce54831b3416bc4ab0e9fa04ac8c8931213f53ae9ffb9eca4e` | `498a5c486137002828ed37d9099304f833da7e00645a1e18be545593fec99887` | null |

`OBSERVED-EMU` `p-k1e-x8` and `p-fresh` are the same file hash and the same trim hash. `p-a-open` and `p-a-reopen` are the same file hash and the same trim hash. `p-a-save` trim equals the `p-a-open` seed. `p-a-open` trim equals the `p-a-reopen` seed. The completion summary's `nvram` is `[]`. Sessions `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, and `p-art` have no NVRAM file.
13. `INFERRED` `exec_v19.mjs` writes each NVRAM file as `JSON.stringify(doc)` plus a newline, and records `seedSha256` separately from the file hash. The trim equalities above are that chain: `p-a-open` was seeded with the `p-a-save` document, and `p-a-reopen` was seeded with the `p-a-open` document. The throw happens after `onNvram`, which is why `nvram-p-b-save.json` exists together with a failing `p-b-save-session-checks` row.
14. `OBSERVED-EMU` `pas-presave` (log line 607, session `p-a-save`) `pass: true`, `problems: []`. Relation sources: `profile` = `fixture A + ref:p-k1e-x8:px8-x8-ok-up (EXIF 8 position, current)`; `mirror71` = `mirrorOf(A')`; `cells` = `codec v3: encode(A')`; `store` = `a completed store`. Compact before and after: `screen: "shooting"`, `poseWord: 4`, `flag: 0`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `edge: {status: 0, enabled: 1}`. The profile array and the cell array are absent from this row.
15. `OBSERVED-EMU` `pas-live` (log line 608) `pass: true`, `problems: []`. Relation sources: `slots` = `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; `sizeRecord` = `ref:p-k2-save:pk2-presave:sizeRecord`. Compact state matches `pas-presave`. Slot bytes and `sizeRecord` are absent from this row.
16. `OBSERVED-EMU` The log has no row with id `p-a-save-store-compare`. `p-a-save-session-checks` passed with `problems: []`. `INFERRED` `exec_v19.mjs` runs `storeCompare` inside session-checks under the judge name `<session>-store-compare` and puts failures into that row's `problems`. An empty `problems` array means that comparison passed. The byte-diff list is absent from the row.
17. `OBSERVED-EMU` `pao-load` (log line 658, session `p-a-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. The mirror and cell arrays are absent from this row.
18. `OBSERVED-EMU` The log has no row with id `pbo-load`. Session `p-b-open` did not start.
19. `OBSERVED-EMU` `pao-rs-yes` (log line 699) `pass: true`, `problems: []`. This is the `resetKept` check. Relation sources: `cells` = `ref:self:pao-rs-home:cells5b82 (owner: reset keeps the profile)`; `mirror71` = `ref:self:pao-rs-home:mirror71`; `reset` = `ref:self:pao-rs-row:8b54[163] differs from the fresh value (not vacuous)`; `reset` = `ref:p-fresh:pfr-load:8b54[163] after Yes (the reset ran; T15f)`. Compact before and after: `screen: "menu"`, `poseWord: 1`, `flag: 255`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`. The cell array, the mirror, and the `0x8b54[163]` numbers are absent from this row.
20. `OBSERVED-EMU` `pao-rs-back` (log line 700) `pass: true`, `problems: []`. Relation sources: `cells` and `mirror71` against `pao-rs-home`. Compact after: `screen: "shooting"`, same target `[14,2,3,0,7,0,9,0,1,0]`.
21. `OBSERVED-EMU` `pao-rs-af-down` (log line 703) `pass: true`, `problems: []`, `commit: true`. Relation sources: `edge` = `literal:{status:0,enabled:1} (AF-ON edge health)`; `target` = `ref:p-a-save:pas-l-af-down:target`; `owner` = `literal:2`. Compact after: `screen: "shooting"`, `owner: 2`, `target` `[36,1,3,0,3,0,3,0,0,0]`, `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `readBank: 0`, `edge: {status: 0, enabled: 1}`. `ident.title` `19a0f247d22625e54bb1ea773998e8886a8591151390eb27af9b5d4ac6e3ea69`, `highlight` null, `screen` `shooting`.
22. `OBSERVED-EMU` `par-load` (log line 754, session `p-a-reopen`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`.
23. `OBSERVED-EMU` The log has four `*-sv-seek` rows, each `pass: true`, `problems: []`:

| line | id | session | result.title | result.presses |
|---|---|---|---|---|
| 500 | `pk2-sv-seek` | `p-k2-save` | `2.AF` | 20 |
| 611 | `pas-sv-seek` | `p-a-save` | `2.AF` | 20 |
| 707 | `pao-sv-seek` | `p-a-open` | `2.AF` | 25 |
| 904 | `pbs-sv-seek` | `p-b-save` | `2.AF` | 20 |

There is no `par-sv-seek` row. `p-a-reopen` has no seek row.
24. `OBSERVED-EMU` The `*-sv-cp1` through `*-sv-cp4` rows that exist all have `pass: true` and `problems: []`. They are `pk2-sv-cp1`–`cp4` (lines 501, 520, 523, 528), `pas-sv-cp1`–`cp4` (lines 612, 631, 634, 639), `pao-sv-cp1`–`cp4` (lines 708, 727, 730, 735), and `pbs-sv-cp1`–`cp4` (lines 905, 924, 927, 932). Title sources on each `cp1` include `literal:2.AF`; `pas-sv-cp1`, `pao-sv-cp1`, and `pbs-sv-cp1` also cite `ref:p-k2-save:pk2-sv-cp1:title`. Each `cp2` cites `literal contains:AF Target Mode`. `pk2-sv-cp3` and `pk2-sv-cp4` cite `recorded (K2 control)` for `screen`. `pas`, `pao`, and `pbs` `cp3`/`cp4` cite the matching `pk2-sv-cp3`/`cp4` `texts+highlight+screen`. Compact screen on all sixteen rows is `menu`. There are no `par-sv-cp*` rows. Passing rows store no `got` title string.
25. `OBSERVED-EMU` `pbs-custom-offer` (log line 888) `pass: true`, `problems: []`. Slot source `literal:5a11[5]=1 (readback)`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 0`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[58,0,7,0,3,0,3,0,0,0]`.
26. `OBSERVED-EMU` `pbs-custom-unoffer` (log line 899) `pass: true`, `problems: []`. Slot source `literal:5a11[5]=0 (readback)`. Compact state matches `pbs-custom-offer`.
27. `OBSERVED-EMU` The four step rows between those two also passed with `problems: []` and the same compact target `[58,0,7,0,3,0,3,0,0,0]`: `pbs-custom-step-h` (line 889), `pbs-custom-step-v` (line 890), `pbs-custom-step-v-back` (line 900), `pbs-custom-step-h-back` (line 901). Their relation source on the row is `subject` = `literal:0 (0x1e71[0])`. The step values themselves are absent from the rows.
28. `OBSERVED-EMU` `pbs-presave` (log line 898) `pass: true`, `problems: []`. Relation sources: `cells` = `codec v3: encode(fixture B)`; `store` = `a completed store (not vacuous)`. Compact before and after match `pbs-custom-offer`. The cell array is absent from this row.
29. `OBSERVED-EMU` The log has no row with id `p-b-save-store-compare`. The failing session-check row is the record of that comparison. `INFERRED` `exec_v19.mjs` calls `judgeStoreCompare` as `p-b-save-store-compare`, and `relations_t15_v9.mjs` emits the failing result as field `M` with the source text in finding 6 and detail `{extra}`. The `extra` values are byte offsets. The list has seven offsets. Because the function returns before that result unless `M` lengths are equal and the key image is located once, and because the only problem on the row is that result, the earlier results in the same function passed: `E` identical to the control, `M` equal length, and the key image located exactly once. The following result, `the profile difference is nonempty`, is also absent from `problems`, so it passed. The seven offsets are `660`, `1264`, `1265`, `2213`, `204736`, `204737`, `232812`.
30. `OBSERVED-EMU` The log has no row with id `pco-flip` or `p-art-art-compare`. Sessions `p-corrupt-open` and `p-art` did not start.
31. `OBSERVED-EMU` All 19 `pao-c1-*` rows passed (`problems: []`), log lines 674–692:

| line | id | observed after (compact) and extra recorded fields |
|---|---|---|
| 674 | `pao-c1-v1` | shooting; slot source `literal:8b54[163]=5 (readback)` passed |
| 675 | `pao-c1-mode` | shooting; subject relation only |
| 676 | `pao-c1-menu-down` | menu; ident highlight `Card Formatting`, title `7a997c516349676e62a9ef50817381dabb8aba04505c17732ea04025c82617e3` |
| 677 | `pao-c1-menu-up` | menu; same highlight and title |
| 678 | `pao-c1-seek` | menu |
| 679 | `pao-c1-custom` | menu |
| 680 | `pao-c1-c1` | menu |
| 681 | `pao-c1-assign` | menu |
| 682 | `pao-c1-assign-ok` | menu |
| 683 | `pao-c1-after-assign` | menu; `cells` and `mirror71` sources `ref:self:pao-c1-v1` passed |
| 684 | `pao-c1-v2` | menu; slot source `literal:8b54[163]=10 (readback)` passed |
| 685 | `pao-c1-recall` | menu |
| 686 | `pao-c1-recall-ok` | menu; slot source `literal:8b54[163]=5 (readback)` passed |
| 687 | `pao-c1-after-recall` | menu; `cells` and `mirror71` sources `ref:self:pao-c1-v1` passed |
| 688 | `pao-c1-home` | shooting; `cells` and `mirror71` sources `ref:self:pao-c1-v1` passed |
| 689 | `pao-c1-s1-down` | shooting, `owner: 1`, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`, `readBank: 0` |
| 690 | `pao-c1-s1-up` | shooting, `owner: 0`, same target |
| 691 | `pao-c1-af-down` | shooting, `owner: 2`, `target` `[36,1,3,0,3,0,3,0,0,0]`, `halfTarget` `[14,2,3,0,7,0,9,0,1,0]` |
| 692 | `pao-c1-af-up` | shooting, `owner: 0`, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]` |

Rows whose compact target is not listed above have `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `owner: 0`, `flag: 255`, `subject: 0`. Cell arrays are absent from these rows.
32. `OBSERVED-EMU` Inventory end row (line 712): `count` 711, `chain` `02182921cfeeedd033d1c2993cc54873f21d8b1ed326c40a356fd2daef6af4c9`, `exitCode` 1. The same count and chain are in `exit.json` `inventory`.
33. `OBSERVED-EMU` Runtime recorded in `exit.json`: Node `v26.12.1`, path `C:/Dev/OM3-research/tooling/node-v26.12.1-win-x64/node.exe`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes.

7. **Evidence for each claim:** The claim numbers above cite `work/out/t15r8-identity.launch/exit.json`, `stderr.txt`, `work/out/t15r8-identity/complete.json`, `log.jsonl` lines named in each claim, the `refresh-disp-*.jsonl` end rows, the `nvram-*.json` files, and `inventory.jsonl` line 712. File hashes are in `work/evidence-manifest.json`.

8. **Tests and outcomes:** Identity (`t15r8-identity`): **FAIL** (exit 1, `ok` false, `valid` false, `mode` real). Proof, display-a, display-b, display-k2, display-k1, persist: **not started**.

9. **New versus previously established:** These claims are new for run 8 (`t15r8-identity`). They are emulator observations of this process. They do not speak about a stock camera.

10. **Remaining uncertainties.** Passing persistence rows do not store the profile array, the `0x5b82` cells, the mirror bytes, the `0x5871` step bytes, or the `0x8b54[163]` witness numbers. Those values were judged in the process and then discarded from the log. The `p-b-save-session-checks` problem records seven extra `M` offsets and does not record the differing bytes or the located key-image base. The NVRAM documents store `E`, `scpu`, and `M`, and this report does not decode them. `p-b-open` and every later persistence session did not run. `run4-regression` did not run.

11. **Recommended next actions.** The run stopped at `p-b-save` session checks, on the B store comparison (`M` differences outside offsets 2–4 and the unnamed cells, extra offsets `660`, `1264`, `1265`, `2213`, `204736`, `204737`, `232812`). The six later processes stay unstarted until a later brief says to run them.

12. **Deviations from the brief:** The identity command in §2 was started once and was the only harness process. After it exited, `node26 -e` hashed the evidence files for `work/evidence-manifest.json` and read NVRAM key lengths. No other tag was started.
