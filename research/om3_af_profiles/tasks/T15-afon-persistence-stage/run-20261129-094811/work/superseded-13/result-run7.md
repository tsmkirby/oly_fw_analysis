# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-28 (run-only stage, run 7). `brief.md` sha256 `44919bf3b73c56001923192f292a9be3624bcf65f85e5cf18eea26417cd966fb` (7832 bytes). Section 0 was followed: one emulator process, then stop.

2. **Research baseline used:** `TASK.md`, `brief.md`, `templates/result.md`. Freeze file `work/freeze/freeze_v1.json` sha256 `4171fbc5ddf7971bceeca582da3e75764765d07555dff8a84dd1c5d32ce7545c` (108664 bytes), equal to the `--freeze-sha` argument and to `work/out/t15r7-identity.launch/inputs.json`. Input hashes, recomputed in this workspace: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes); `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). The same two hashes appear on the child stdout helper-hash line. EMULATOR-ONLY. No hardware claim.

3. **Work performed:** From the workspace root, one process:

```
node26 work/harness/launch_v24.mjs identity t15r7-identity --freeze-sha 4171fbc5ddf7971bceeca582da3e75764765d07555dff8a84dd1c5d32ce7545c
```

Exit code **1**. Command-runner elapsed **861512 ms**. Launcher `exit.json` `start` `2026-11-29T01:11:32.795Z` to `end` `2026-11-29T01:25:53.742Z`, duration **860947 ms**.

`exit.json`: `"ok": false`, `"valid": false`, `"mode": "real"`. Stopped. The other six processes were not started: `t15r7-proof`, `t15r7-display-a`, `t15r7-display-b`, `t15r7-display-k2`, `t15r7-display-k1`, `t15r7-persist`.

4. **Files examined:** `work/out/t15r7-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (opening helper-hash lines), `cmd.json`, `inputs.json`; `work/out/t15r7-identity/complete.json`, `log.jsonl` (895 lines), `inventory.jsonl` end row, the four `refresh-disp-*.jsonl` end rows, and the seven `nvram-*.json` documents (keys, file hashes, and the hash of each file without its trailing newline). Harness reads used only to name fields already in those records: `exec_v18.mjs` (relation problems, session-checks, `onNvram`, `storeCompare`), `real_v21.mjs` (`onNvram` before the failure throw), `session_v4.mjs` (`docSha`).

5. **Files created:** The launcher wrote `work/out/t15r7-identity/` (163 files) and `work/out/t15r7-identity.launch/` (6 files). This report writes `work/result.md` and `work/evidence-manifest.json`. Every launcher file is listed, with sha256 and bytes, in the manifest. Recomputed hashes of the 163 session-directory files match `exit.json` `outputs` (163 compared, 0 mismatches). Implementation-stage copies named in the brief were not edited.

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, `"childExit": 1`.
2. `OBSERVED-EMU` `exit.json` `problems`, verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: p-b-save Error: p-b-save:pbs-presave relation cells [codec v3: encode(fixture B)] {\"got\":[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]}",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1116)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

3. `OBSERVED-EMU` `completion` in `exit.json` is `executed` 0, `expected` 1116, `identity` null, `recorder` `[]`, `nvram` `[]`, `run4Rows` null. That object has no `relations` field and no `reproduction` field.
4. `OBSERVED-EMU` `complete.json` is `ok: false`, `plan: "identity"`, `mode: "real"`, `inventoryProblems: []`. Its `error`, verbatim:

```
Error: p-b-save Error: p-b-save:pbs-presave relation cells [codec v3: encode(fixture B)] {"got":[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]}
    at adapter.runSession.presence.presence (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v18.mjs:257:36)
    at async driveSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v21.mjs:471:3)
    at async drive (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v21.mjs:128:11)
    at async runZone (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/session_v4.mjs:570:5)
    at async Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v21.mjs:112:22)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v18.mjs:177:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v24.mjs:152:22
    at Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v21.mjs:132:29)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v18.mjs:177:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v24.mjs:152:22
```

5. `OBSERVED-EMU` The first failing operation is `pbs-presave` in session `p-b-save` (log line 895, the last line). It is the only log row with `"pass": false`. The log has no row with `"active": true`. Problems verbatim:

```json
["relation cells [codec v3: encode(fixture B)] {\"got\":[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]}"]
```

The observed `got` array has 26 values: `[15,167,3,33,2,240,10,7,57,40,68,68,66,68,36,73,34,34,0,0,2,94,1,143,12,0]`. The problem text contains no expected array. Compact before and after are both `screen: "shooting"`, `poseWord: 1`, `flag: 0`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[58,0,7,0,3,0,3,0,0,0]`, `edge: {status: 0, enabled: 1}`. Relation sources on the row: `subject` = `literal:0 (0x1e71[0])`; `cells` = `codec v3: encode(fixture B)`; `store` = `a completed store (not vacuous)`.
6. `INFERRED` `exec_v18.mjs` appends a problem for every relation whose `ok` is false, and this row's `problems` lists only the cells relation. The subject relation and the store relation on `pbs-presave` were ok.
7. `OBSERVED-EMU` `stderr.txt` is the same error text as `complete.json` `error`, including the same stack.
8. `OBSERVED-EMU` `log.jsonl` has 895 rows. Row 1 names plan `identity`, mode `real`, planSha `5a3c145bb4acdd203cdbd47bb7628243a7b25f7e3d0e24f071ad0af1db686f62`, freezeSha `4171fbc5ddf7971bceeca582da3e75764765d07555dff8a84dd1c5d32ce7545c`, and these 21 sessions: `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`, `p-k1e-x8`, `p-k2-save`, `p-fresh`, `p-a-save`, `p-a-open`, `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, `p-art`. The last row is the `pbs-presave` failure, still inside `p-b-save`.
9. `OBSERVED-EMU` `run4-regression` is absent from the log. `run4Rows` in the completion summary is `null`.
10. `OBSERVED-EMU` The log contains exactly six `*-session-checks` rows, each `pass: true`, `problems: []`:

| line | id | nvram.seed | nvram.final |
|---|---|---|---|
| 465 | `p-k1e-x8-session-checks` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| 534 | `p-k2-save-session-checks` | null | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` |
| 552 | `p-fresh-session-checks` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| 645 | `p-a-save-session-checks` | null | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` |
| 741 | `p-a-open-session-checks` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
| 759 | `p-a-reopen-session-checks` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |

There is no `p-b-save-session-checks` row.
11. `OBSERVED-EMU` Refresh files exist for the four display sessions. Each log `*-refresh` row has `pass: true` and `problems: []`. Counts:

| session | log line | log windows | log calls | log outside | end line | end windows | end outside | end orphans | end samples | end calls |
|---|---|---|---|---|---|---|---|---|---|---|
| disp-seed-a | 358 | 33 | 41515 | 41336 | 41590 | 33 | 41336 | 0 | 220 | 179 |
| disp-seed-b | 389 | 33 | 41509 | 41330 | 41584 | 33 | 41330 | 0 | 220 | 179 |
| disp-k2 | 419 | 33 | 42456 | 42289 | 42546 | 33 | 42289 | 0 | 223 | 167 |
| disp-k1 | 443 | 33 | 42189 | 42024 | 42281 | 33 | 42024 | 0 | 223 | 165 |

`OBSERVED-EMU` For each session, log `calls` equals the end-record `calls` plus the end-record `outside`. The completion summary's `recorder` is `[]`.
12. `OBSERVED-EMU` NVRAM files written. File sha256 and bytes were recomputed and equal `exit.json` `outputs`. Each file's last byte is `0x0A`. The sha256 of the bytes without that newline is the `trim` column. Each document's keys are `version` (1), `model` (`E147`), `E` (string, length 262144), `scpu` (object with keys `0`, `8`, `12`, `16`, `20`, `24`, `28`, `32`, `36`, `40`, `44`, `48`, `52`, `56`, `60`), and `M` (string, length 349528). The `E` and `M` strings were not decoded.

| session | file | bytes | sha256 | trim sha256 | seed on the session-checks row |
|---|---|---|---|---|---|
| p-k1e-x8 | `nvram-p-k1e-x8.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | `8290aee9c3b2fd71e371d7df87728399a4d06c1a44299f3131b97a2dc65c79d4` | null |
| p-k2-save | `nvram-p-k2-save.json` | 611829 | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` | `f49b751c0512740fc157c3fb9784cc92bcb7bea80ca29f98ce8abac3e95c9ade` | null |
| p-fresh | `nvram-p-fresh.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | `8290aee9c3b2fd71e371d7df87728399a4d06c1a44299f3131b97a2dc65c79d4` | null |
| p-a-save | `nvram-p-a-save.json` | 611829 | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | null |
| p-a-open | `nvram-p-a-open.json` | 611829 | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` |
| p-a-reopen | `nvram-p-a-reopen.json` | 611829 | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` |
| p-b-save | `nvram-p-b-save.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | `8290aee9c3b2fd71e371d7df87728399a4d06c1a44299f3131b97a2dc65c79d4` | no session-checks row |

`OBSERVED-EMU` `p-k1e-x8`, `p-fresh`, and `p-b-save` are the same file hash. `p-a-open` and `p-a-reopen` are the same file hash. `p-a-save` trim equals the `p-a-open` seed. `p-a-open` trim equals the `p-a-reopen` seed. The completion summary's `nvram` is `[]`. Sessions `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, and `p-art` have no NVRAM file.
13. `INFERRED` `exec_v18.mjs` writes each NVRAM file as `JSON.stringify(doc)` plus a newline, and `session_v4.mjs` defines the seed hash as sha256 of `JSON.stringify` of the seed document. The trim equalities above are that chain: `p-a-open` was seeded with the `p-a-save` document, and `p-a-reopen` was seeded with the `p-a-open` document. `real_v21.mjs` calls `onNvram` and then throws when the session result is not ok, which is why `nvram-p-b-save.json` exists without a `p-b-save-session-checks` row.
14. `OBSERVED-EMU` `pas-presave` (log line 607, session `p-a-save`) `pass: true`, `problems: []`. Relation sources: `profile` = `fixture A + ref:p-k1e-x8:px8-x8-ok-up (EXIF 8 position, current)`; `mirror71` = `mirrorOf(A')`; `cells` = `codec v3: encode(A')`; `store` = `a completed store`. Compact before and after: `screen: "shooting"`, `poseWord: 4`, `flag: 0`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `edge: {status: 0, enabled: 1}`. The profile array and the cell array are not fields of this row.
15. `OBSERVED-EMU` `pas-live` (log line 608) `pass: true`, `problems: []`. Relation sources: `slots` = `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; `sizeRecord` = `ref:p-k2-save:pk2-presave:sizeRecord`. Compact state matches `pas-presave`. Slot bytes and `sizeRecord` are not fields of this row.
16. `OBSERVED-EMU` The log has no row with id `p-a-save-store-compare`. `p-a-save-session-checks` passed with `problems: []`. `INFERRED` `exec_v18.mjs` runs `storeCompare` inside session-checks under the judge name `<session>-store-compare` and puts failures into that row's `problems`. An empty `problems` array means that comparison passed. The byte-diff list is not in the row.
17. `OBSERVED-EMU` `pao-load` (log line 658, session `p-a-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. The mirror and cell arrays are not fields of this row.
18. `OBSERVED-EMU` The log has no row with id `pbo-load`. Session `p-b-open` did not start.
19. `OBSERVED-EMU` `pao-rs-yes` (log line 699) `pass: true`, `problems: []`. This is the `resetKept` check. Relation sources: `cells` = `ref:self:pao-rs-home:cells5b82 (owner: reset keeps the profile)`; `mirror71` = `ref:self:pao-rs-home:mirror71`; `reset` = `ref:self:pao-rs-row:8b54[163] differs from the fresh value (not vacuous)`; `reset` = `ref:p-fresh:pfr-load:8b54[163] after Yes (the reset ran; T15f)`. Compact before and after: `screen: "menu"`, `poseWord: 1`, `flag: 255`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`. The cell array, the mirror, and the `0x8b54[163]` numbers are not fields of this row.
20. `OBSERVED-EMU` `pao-rs-back` (log line 700) `pass: true`, `problems: []`. Relation sources: `cells` and `mirror71` against `pao-rs-home`. Compact after: `screen: "shooting"`, same target `[14,2,3,0,7,0,9,0,1,0]`.
21. `OBSERVED-EMU` `pao-rs-af-down` (log line 703) `pass: true`, `problems: []`, `commit: true`. Relation sources: `edge` = `literal:{status:0,enabled:1} (AF-ON edge health)`; `target` = `ref:p-a-save:pas-l-af-down:target`; `owner` = `literal:2`. Compact after: `screen: "shooting"`, `owner: 2`, `target` `[36,1,3,0,3,0,3,0,0,0]`, `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `readBank: 0`, `edge: {status: 0, enabled: 1}`. `ident.title` `19a0f247d22625e54bb1ea773998e8886a8591151390eb27af9b5d4ac6e3ea69`, `highlight` null, `screen` `shooting`.
22. `OBSERVED-EMU` `par-load` (log line 754, session `p-a-reopen`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`.
23. `OBSERVED-EMU` The log has three `*-sv-seek` rows, each `pass: true`, `problems: []`:

| line | id | session | result.title | result.presses |
|---|---|---|---|---|
| 500 | `pk2-sv-seek` | `p-k2-save` | `2.AF` | 20 |
| 611 | `pas-sv-seek` | `p-a-save` | `2.AF` | 20 |
| 707 | `pao-sv-seek` | `p-a-open` | `2.AF` | 25 |

There is no `par-sv-seek` row and no `pbs-sv-seek` row. `p-a-reopen` has no seek row. `p-b-save` failed at `pbs-presave` before a seek row.
24. `OBSERVED-EMU` The `*-sv-cp1` through `*-sv-cp4` rows that exist all have `pass: true` and `problems: []`. They are `pk2-sv-cp1`–`cp4` (lines 501, 520, 523, 528), `pas-sv-cp1`–`cp4` (lines 612, 631, 634, 639), and `pao-sv-cp1`–`cp4` (lines 708, 727, 730, 735). Title sources on each `cp1` include `literal:2.AF`; `pas-sv-cp1` and `pao-sv-cp1` also cite `ref:p-k2-save:pk2-sv-cp1:title`. Each `cp2` cites `literal contains:AF Target Mode`. `pk2-sv-cp3` and `pk2-sv-cp4` cite `recorded (K2 control)` for `screen`. `pas` and `pao` `cp3`/`cp4` cite the matching `pk2-sv-cp3`/`cp4` `texts+highlight+screen`. Compact screen on all twelve rows is `menu`. There are no `par-sv-cp*` rows and no `pbs-sv-cp*` rows. Passing rows store no `got` title string.
25. `OBSERVED-EMU` The log has no row with id `pco-flip`, `p-b-save-store-compare`, or `p-art-art-compare`. Sessions `p-corrupt-open`, `p-b-open`, and `p-art` did not start. `p-b-save` did not reach session-checks, so the B store comparison did not run.
26. `OBSERVED-EMU` The row before the failure, `pbs-exit-ok-up` (log line 894), `pass: true`, `problems: []`, `commit: true`. Relation sources include `store` = `codec v3: cells = encode(profileOf(mirror71))`, `store` = `hook record = cells`, and `named` = `preserve named cells 5, 12, 13`. Compact after: `screen: "shooting"`, `poseWord: 1`, `flag: 0`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[58,0,7,0,3,0,3,0,0,0]`.
27. `OBSERVED-EMU` All 19 `pao-c1-*` rows passed (`problems: []`), log lines 674–692:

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

Rows whose compact target is not listed above have `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `owner: 0`, `flag: 255`, `subject: 0`. Cell arrays are not fields of these rows.
28. `OBSERVED-EMU` Inventory end row: `count` 711, `chain` `24dcb74befb306ff075ef55966ed15d24b501550719f363e0e6a09310a290e8d`, `exitCode` 1. The same count and chain are in `exit.json` `inventory`. No `identity.json` and no `identity.seal.json` were written.
29. `OBSERVED-EMU` Runtime recorded in `exit.json`: Node `v26.12.1`, path `C:/Dev/OM3-research/tooling/node-v26.12.1-win-x64/node.exe`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes.

7. **Evidence for each claim:** The claim numbers above cite `work/out/t15r7-identity.launch/exit.json`, `stderr.txt`, `work/out/t15r7-identity/complete.json`, `log.jsonl` lines named in each claim, the `refresh-disp-*.jsonl` end rows, the `nvram-*.json` files, and `inventory.jsonl` line 712. File hashes are in `work/evidence-manifest.json`.

8. **Tests and outcomes:** Identity (`t15r7-identity`): **FAIL** (exit 1, `ok` false, `valid` false, `mode` real). Proof, display-a, display-b, display-k2, display-k1, persist: **not started**.

9. **New versus previously established:** These claims are new for run 7 (`t15r7-identity`). They are emulator observations of this process. They do not speak about a stock camera.

10. **Remaining uncertainties.** Passing persistence rows do not store the profile array, the `0x5b82` cells, the mirror bytes, or the `0x8b54[163]` witness numbers. Those values were judged in the process and then discarded from the log. The `pbs-presave` problem records the observed cells and does not record the expected `encode(fixture B)` array. The NVRAM documents store `E`, `scpu`, and `M`, and this report does not decode them. `p-b-open` and every later persistence session did not run. `run4-regression` did not run.

11. **Recommended next actions.** The run stopped at `p-b-save` / `pbs-presave`, where the observed cells differed from `codec v3: encode(fixture B)`. The six later processes stay unstarted until a later brief says to run them.

12. **Deviations from the brief:** none.
