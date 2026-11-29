# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-29 (run-only stage, run 9). `brief.md` sha256 `f07f8cb8e9eaf2d465877a6d755a68f5a7a1523106ad88347e0ce365b1df2238` (8630 bytes). Section 0 was followed for the harness: one emulator process, then stop.

2. **Research baseline used:** `TASK.md`, `brief.md`, `templates/result.md`. Freeze file `work/freeze/freeze_v1.json` sha256 `662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757` (111958 bytes), equal to the `--freeze-sha` argument. Input hashes, recomputed in this workspace: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes); `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). The same two hashes appear on the child stdout helper-hash line. EMULATOR-ONLY. No hardware claim.

3. **Work performed:** From the workspace root, one process:

```
node26 work/harness/launch_v26.mjs identity t15r9-identity --freeze-sha 662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757
```

Exit code **1**. Command-runner elapsed **579884 ms**. Launcher `exit.json` `start` `2026-11-29T14:04:20.642Z` to `end` `2026-11-29T14:14:00.051Z`, duration **579409 ms**.

`exit.json`: `"ok": false`, `"valid": false`, `"mode": "real"`. Stopped. The other six processes were left unstarted: `t15r9-proof`, `t15r9-display-a`, `t15r9-display-b`, `t15r9-display-k2`, `t15r9-display-k1`, `t15r9-persist`.

4. **Files examined:** `work/out/t15r9-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (opening helper-hash line), `cmd.json`; `work/out/t15r9-identity/complete.json`, `log.jsonl` (1048 lines), `inventory.jsonl` end row, the four `refresh-disp-*.jsonl` end rows, the eleven `nvram-*.json` documents (keys, string lengths, file hashes, and the hash of each file without its trailing newline), and `session-p-art-k1.jsonl` (the `done` row). Harness reads used only to name the statement after the last log row: `exec_v20.mjs` lines 259–266 (`log`, then `shotAfter` / `existsSync` when `persistCheck.kind === 'art'`) and lines 327–334 (session-checks, including `storeCompare` and `artCompare`).

5. **Files created:** The launcher wrote `work/out/t15r9-identity/` (172 files) and `work/out/t15r9-identity.launch/` (6 files). This report writes `work/result.md` and `work/evidence-manifest.json`. Every launcher file is listed, with sha256 and bytes, in the manifest. Recomputed hashes of the 172 session-directory files match `exit.json` `outputs` (172 compared, 0 mismatches). Implementation-stage copies named in the brief were left unchanged. `identity.json` and `identity.seal.json` are absent.

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, `"childExit": 1`.
2. `OBSERVED-EMU` `exit.json` `problems`, verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: p-art-k1 Error: Access to this API has been restricted. Use --allow-fs-read to manage permissions.",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1132)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

3. `OBSERVED-EMU` `completion` in `exit.json` is `executed` 0, `expected` 1132, `identity` null, `recorder` `[]`, `nvram` `[]`, `run4Rows` null. That object has no `relations` key and no `reproduction` key.
4. `OBSERVED-EMU` `complete.json` is `ok: false`, `plan: "identity"`, `mode: "real"`, `inventoryProblems: []`. Its `error`, verbatim:

```
Error: p-art-k1 Error: Access to this API has been restricted. Use --allow-fs-read to manage permissions.
    at Object.existsSync (node:fs:337:18)
    at Object.metaSync [as existsSync] (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/inventory_v3.mjs:179:81)
    at adapter.runSession.presence.presence (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v20.mjs:265:100)
    at async driveSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v23.mjs:473:3)
    at async drive (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v23.mjs:130:11)
    at async runZone (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/session_v4.mjs:570:5)
    at async Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v23.mjs:114:22)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v20.mjs:179:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v26.mjs:154:22
    at Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v23.mjs:134:29)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v20.mjs:179:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v26.mjs:154:22
```

5. `OBSERVED-EMU` `stderr.txt` is that same error text, including the same stack. `session-p-art-k1.jsonl` ends with `step: "done"`, `ok: false`, and the same `existsSync` error.
6. `OBSERVED-EMU` `log.jsonl` has 1048 rows. Row 1 has no `pass` field. The other 1047 rows have `"pass": true`. The log has zero rows with `"pass": false` and zero rows with `"active": true`. The last row, line 1048, is `pak-art-creative` in session `p-art-k1`, `pass: true`, `problems: []`. That is the operation in progress when the process threw. Its log problems are `[]`. The failure is the `existsSync` error above, which is not stored on the row.
7. `INFERRED` `exec_v20.mjs` writes the operation log row, and then, when the operation has `shotAfter` and `persistCheck.kind === 'art'`, calls `fs.existsSync` on the shot file. The stack points at that call. `p-art-k1-pak-art-creative.png` exists (13834 bytes, sha256 `f6c74d836921cf0b8c43cc2694b5daacbfe6df23f4c459923b32db0eb53b498c`). `cmd.json` grants `--allow-fs-write` on `work/out/t15r9-identity\` and the `--allow-fs-read` list in that file does not include that directory. The error text does not name the path.
8. `OBSERVED-EMU` Row 1 names plan `identity`, mode `real`, planSha `c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816`, freezeSha `662990bf9ae90b6c45e6b8891397be8fa1e2d3f2cc27d8aa7f6e32417ed41757`, press reference `k1e-s1-down-halfTarget`, and these 21 sessions: `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`, `p-k1e-x8`, `p-k2-save`, `p-fresh`, `p-a-save`, `p-a-open`, `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, `p-art`. The log reaches `p-art-k1` and has no row for `p-art`.
9. `OBSERVED-EMU` `run4-regression` is absent from the log. `run4Rows` in the completion summary is `null`.
10. `OBSERVED-EMU` The log contains exactly ten `*-session-checks` rows, each `pass: true` and `problems: []`:

| line | id | nvram.seed | nvram.final |
|---|---|---|---|
| 465 | `p-k1e-x8-session-checks` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| 534 | `p-k2-save-session-checks` | null | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` |
| 552 | `p-fresh-session-checks` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| 645 | `p-a-save-session-checks` | null | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` |
| 741 | `p-a-open-session-checks` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
| 759 | `p-a-reopen-session-checks` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
| 948 | `p-b-save-session-checks` | null | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` |
| 966 | `p-b-open-session-checks` | `da97a7c1e2957dae2220b639de42ee7009d8fa10cc8684be8e6193fe29f832c3` | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` |
| 1017 | `p-corrupt-session-checks` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` |
| 1035 | `p-corrupt-open-session-checks` | `e9f5db9f7661c26cd342b1de31790cd1d084a72d3b52c4831a541895892dba96` | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` |

There is no `p-art-k1-session-checks` row and no `p-art-session-checks` row.
11. `OBSERVED-EMU` Refresh files exist for the four display sessions. Each log `*-refresh` row has `pass: true` and `problems: []`. Counts:

| session | log line | log windows | log calls | log outside | end windows | end outside | end orphans | end samples | end calls |
|---|---|---|---|---|---|---|---|---|---|
| disp-seed-a | 358 | 33 | 41515 | 41336 | 33 | 41336 | 0 | 220 | 179 |
| disp-seed-b | 389 | 33 | 41509 | 41330 | 33 | 41330 | 0 | 220 | 179 |
| disp-k2 | 419 | 33 | 42456 | 42289 | 33 | 42289 | 0 | 223 | 167 |
| disp-k1 | 443 | 33 | 42189 | 42024 | 33 | 42024 | 0 | 223 | 165 |

For each session, log `calls` equals the end-record `calls` plus the end-record `outside`. The completion summary's `recorder` is `[]`.
12. `OBSERVED-EMU` NVRAM files written. File sha256 and bytes were recomputed and equal `exit.json` `outputs`. Each file's last byte is `0x0A`. The sha256 of the bytes without that newline is the `trim` column. Each document's keys are `version` (1), `model` (`E147`), `E` (string, length 262144), `scpu` (object with keys `0`, `8`, `12`, `16`, `20`, `24`, `28`, `32`, `36`, `40`, `44`, `48`, `52`, `56`, `60`), and `M` (string, length 349528). The `E` and `M` strings were left undecoded. Each session-checks `final` equals that file's sha256. The completion summary's `nvram` is `[]`.

| session | file | bytes | sha256 | trim sha256 | seed on the session-checks row |
|---|---|---|---|---|---|
| p-k1e-x8 | `nvram-p-k1e-x8.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | `8290aee9c3b2fd71e371d7df87728399a4d06c1a44299f3131b97a2dc65c79d4` | null |
| p-k2-save | `nvram-p-k2-save.json` | 611829 | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` | `f49b751c0512740fc157c3fb9784cc92bcb7bea80ca29f98ce8abac3e95c9ade` | null |
| p-fresh | `nvram-p-fresh.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | `8290aee9c3b2fd71e371d7df87728399a4d06c1a44299f3131b97a2dc65c79d4` | null |
| p-a-save | `nvram-p-a-save.json` | 611829 | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | null |
| p-a-open | `nvram-p-a-open.json` | 611829 | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` |
| p-a-reopen | `nvram-p-a-reopen.json` | 611829 | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` |
| p-b-save | `nvram-p-b-save.json` | 611829 | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` | `da97a7c1e2957dae2220b639de42ee7009d8fa10cc8684be8e6193fe29f832c3` | null |
| p-b-open | `nvram-p-b-open.json` | 611829 | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` | `da97a7c1e2957dae2220b639de42ee7009d8fa10cc8684be8e6193fe29f832c3` | `da97a7c1e2957dae2220b639de42ee7009d8fa10cc8684be8e6193fe29f832c3` |
| p-corrupt | `nvram-p-corrupt.json` | 611829 | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` | `e9f5db9f7661c26cd342b1de31790cd1d084a72d3b52c4831a541895892dba96` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` |
| p-corrupt-open | `nvram-p-corrupt-open.json` | 611829 | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` | `e9f5db9f7661c26cd342b1de31790cd1d084a72d3b52c4831a541895892dba96` | `e9f5db9f7661c26cd342b1de31790cd1d084a72d3b52c4831a541895892dba96` |
| p-art-k1 | `nvram-p-art-k1.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | `8290aee9c3b2fd71e371d7df87728399a4d06c1a44299f3131b97a2dc65c79d4` | no session-checks row |

`p-k1e-x8`, `p-fresh`, and `p-art-k1` are the same file hash and the same trim hash. `p-a-open` and `p-a-reopen` are the same file hash. `p-b-save` and `p-b-open` are the same file hash. `p-corrupt` and `p-corrupt-open` are the same file hash. `p-a-save` trim equals the `p-a-open` seed and the `p-corrupt` seed. `p-a-open` trim equals the `p-a-reopen` seed. `p-b-save` trim equals the `p-b-open` seed. `p-corrupt` trim equals the `p-corrupt-open` seed. Session `p-art` has no NVRAM file.
13. `OBSERVED-EMU` `pas-presave` (log line 607, session `p-a-save`) `pass: true`, `problems: []`. Relation sources: `profile` = `fixture A + ref:p-k1e-x8:px8-x8-ok-up (EXIF 8 position, current)`; `mirror71` = `mirrorOf(A')`; `cells` = `codec v3: encode(A')`; `store` = `a completed store`. Compact before and after: `screen: "shooting"`, `poseWord: 4`, `flag: 0`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `edge: {status: 0, enabled: 1}`. The profile array and the cell array are absent from this row.
14. `OBSERVED-EMU` `pas-live` (log line 608) `pass: true`, `problems: []`. Relation sources: `slots` = `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; `sizeRecord` = `ref:p-k2-save:pk2-presave:sizeRecord`. Compact state matches `pas-presave`. Slot bytes and `sizeRecord` are absent from this row.
15. `OBSERVED-EMU` The log has no row with id `p-a-save-store-compare`. `p-a-save-session-checks` passed with `problems: []`. `INFERRED` `exec_v20.mjs` runs `storeCompare` inside session-checks under the judge name `<session>-store-compare` and puts failures into that row's `problems`. An empty `problems` array means that comparison passed. The byte-diff list is absent from the row.
16. `OBSERVED-EMU` `pao-load` (log line 658, session `p-a-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. The mirror and cell arrays are absent from this row.
17. `OBSERVED-EMU` `pbo-load` (log line 961, session `p-b-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-b-save:pbs-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. The mirror and cell arrays are absent from this row.
18. `OBSERVED-EMU` `pao-rs-yes` (log line 699) `pass: true`, `problems: []`. This is the `resetKept` check. Relation sources: `cells` = `ref:self:pao-rs-home:cells5b82 (owner: reset keeps the profile)`; `mirror71` = `ref:self:pao-rs-home:mirror71`; `reset` = `ref:self:pao-rs-row:8b54[163] differs from the fresh value (not vacuous)`; `reset` = `ref:p-fresh:pfr-load:8b54[163] after Yes (the reset ran; T15f)`. Compact before and after: `screen: "menu"`, `poseWord: 1`, `flag: 255`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`. The cell array, the mirror, and the `0x8b54[163]` numbers are absent from this row.
19. `OBSERVED-EMU` `pao-rs-back` (log line 700) `pass: true`, `problems: []`. Relation sources: `cells` and `mirror71` against `pao-rs-home`. Compact after: `screen: "shooting"`, same target `[14,2,3,0,7,0,9,0,1,0]`.
20. `OBSERVED-EMU` `pao-rs-af-down` (log line 703) `pass: true`, `problems: []`, `commit: true`. Relation sources: `edge` = `literal:{status:0,enabled:1} (AF-ON edge health)`; `target` = `ref:p-a-save:pas-l-af-down:target`; `owner` = `literal:2`. Compact after: `screen: "shooting"`, `owner: 2`, `target` `[36,1,3,0,3,0,3,0,0,0]`, `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `readBank: 0`, `edge: {status: 0, enabled: 1}`. `ident.title` `19a0f247d22625e54bb1ea773998e8886a8591151390eb27af9b5d4ac6e3ea69`, `highlight` null, `screen` `shooting`.
21. `OBSERVED-EMU` `par-load` (log line 754, session `p-a-reopen`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`.
22. `OBSERVED-EMU` The log has five `*-sv-seek` rows, each `pass: true`, `problems: []`:

| line | id | session | result.title | result.presses |
|---|---|---|---|---|
| 500 | `pk2-sv-seek` | `p-k2-save` | `2.AF` | 20 |
| 611 | `pas-sv-seek` | `p-a-save` | `2.AF` | 20 |
| 707 | `pao-sv-seek` | `p-a-open` | `2.AF` | 25 |
| 914 | `pbs-sv-seek` | `p-b-save` | `2.AF` | 20 |
| 983 | `pco-sv-seek` | `p-corrupt` | `2.AF` | 20 |

There is no `par-sv-seek` row and no seek row in `p-corrupt-open` or `p-art-k1`.
23. `OBSERVED-EMU` The `*-sv-cp1` through `*-sv-cp4` rows that exist all have `pass: true` and `problems: []`. They are `pk2-sv-cp1`–`cp4` (lines 501, 520, 523, 528), `pas-sv-cp1`–`cp4` (lines 612, 631, 634, 639), `pao-sv-cp1`–`cp4` (lines 708, 727, 730, 735), `pbs-sv-cp1`–`cp4` (lines 915, 934, 937, 942), and `pco-sv-cp1`–`cp4` (lines 984, 1003, 1006, 1011). Title sources on each `cp1` include `literal:2.AF`; `pas-sv-cp1`, `pao-sv-cp1`, `pbs-sv-cp1`, and `pco-sv-cp1` also cite `ref:p-k2-save:pk2-sv-cp1:title`. Each `cp2` cites `literal contains:AF Target Mode`. `pk2-sv-cp3` and `pk2-sv-cp4` cite `recorded (K2 control)` for `screen`. The other `cp3`/`cp4` rows cite the matching `pk2-sv-cp3`/`cp4` `texts+highlight+screen`. Compact screen on all twenty rows is `menu`. Passing rows store no `got` title string.
24. `OBSERVED-EMU` `pco-flip` (log line 980, session `p-corrupt`) `pass: true`, `problems: []`. Relation sources: `decode` = `codec v3: the flipped record decodes as null`; `named` = `preserve named cells`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`.
25. `OBSERVED-EMU` `pbs-custom-offer` (log line 888) `pass: true`, `problems: []`. Slot source `literal:5a11[5]=1 (readback)`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 0`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[58,0,7,0,3,0,3,0,0,0]`.
26. `OBSERVED-EMU` `pbs-custom-unoffer` (log line 899) `pass: true`, `problems: []`. Slot source `literal:5a11[5]=0 (readback)`. Compact state matches `pbs-custom-offer`. The `0x5a11` byte itself is absent from both rows; the readback is the relation source.
27. `OBSERVED-EMU` Eight `pbs-live-back-*` rows (lines 902–909) all have `pass: true` and `problems: []`: `pbs-live-back-99a1`, `pbs-live-back-84d1`, `pbs-live-back-1dd1`, `pbs-live-back-1dd1#2`, `pbs-live-back-88b2`, `pbs-live-back-5962`, `pbs-live-back-9a41`, `pbs-live-back-1df1`. The only relation source on each of those rows is `subject` = `literal:0 (0x1e71[0])`. The restored pair-cell values are absent from the rows.
28. `OBSERVED-EMU` `pbs-presave` (log line 898) `pass: true`, `problems: []`. Relation sources: `cells` = `codec v3: encode(fixture B)`; `store` = `a completed store (not vacuous)`. Compact before and after match `pbs-custom-offer`. The cell array is absent from this row.
29. `OBSERVED-EMU` `pbs-live` (log line 910) `pass: true`, `problems: []`. Relation sources: `slots` = `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; `sizeRecord` = `ref:p-k2-save:pk2-presave:sizeRecord`. Compact before and after match `pbs-custom-offer` (`target` and `halfTarget` `[58,0,7,0,3,0,3,0,0,0]`). Slot bytes and `sizeRecord` are absent from this row.
30. `OBSERVED-EMU` `pbs-restored` (log line 911) `pass: true`, `problems: []`. Relation sources: `cells` = `codec v3: encode(fixture B)`; `store` = `a completed store (not vacuous)`. Compact before and after match `pbs-presave`. The cell array is absent from this row.
31. `OBSERVED-EMU` The log has no row with id `p-b-save-store-compare`. `p-b-save-session-checks` passed with `problems: []`. `INFERRED` The same session-checks path as finding 15 recorded no store-compare problem for `p-b-save`.
32. `OBSERVED-EMU` All 19 `pao-c1-*` rows passed (`problems: []`), log lines 674–692:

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

Rows whose compact target is not listed above have `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `owner: 0`, `flag: 255`, `subject: 0`, `poseWord: 1`. Cell arrays are absent from these rows.
33. `OBSERVED-EMU` The log has no row with id `p-art-art-compare`. Session `p-art` did not start. `p-art-k1` logged 13 passing rows (lines 1036–1048) and stopped at `pak-art-creative` before a session-checks row.
34. `OBSERVED-EMU` Inventory end row (line 712): `count` 711, `chain` `bbf7dc5782bd1e579b9d54a801022bb9dfc85faf1e1b186cb7c78fe56ce10de9`, `exitCode` 1. The same count and chain are in `exit.json` `inventory`.
35. `OBSERVED-EMU` Runtime recorded in `exit.json`: Node `v26.12.1`, path `C:/Dev/OM3-research/tooling/node-v26.12.1-win-x64/node.exe`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes.

7. **Evidence for each claim:** The claim numbers above cite `work/out/t15r9-identity.launch/exit.json`, `stderr.txt`, `cmd.json`, `work/out/t15r9-identity/complete.json`, `log.jsonl` lines named in each claim, `session-p-art-k1.jsonl`, the `refresh-disp-*.jsonl` end rows, the `nvram-*.json` files, and `inventory.jsonl` line 712. File hashes are in `work/evidence-manifest.json`.

8. **Tests and outcomes:** Identity (`t15r9-identity`): **FAIL** (exit 1, `ok` false, `valid` false, `mode` real). Proof, display-a, display-b, display-k2, display-k1, persist: **not started**.

9. **New versus previously established:** These claims are new for run 9 (`t15r9-identity`). They are emulator observations of this process. They do not speak about a stock camera. Relative to the run 8 result, this process passed `p-b-save-session-checks` and continued through `p-corrupt-open`; `pbs-live`, `pbs-restored`, and the eight `pbs-live-back-*` rows passed; the process then stopped in `p-art-k1`.

10. **Remaining uncertainties.** Passing persistence rows do not store the profile array, the `0x5b82` cells, the mirror bytes, the `0x5871` step bytes, the `0x5a11` readback byte, the restored pair-cell bytes, or the `0x8b54[163]` witness numbers. Those values were judged in the process and then discarded from the log. The `existsSync` error does not name the path. `p-art` did not run. `run4-regression` did not run. The completion summary's zero counts are the error-path summary; the log is the record of the rows written before the throw.

11. **Recommended next actions.** The run stopped in `p-art-k1` at `pak-art-creative`, after that row was logged with `pass: true` and `problems: []`, on `fs.existsSync` (`Access to this API has been restricted. Use --allow-fs-read to manage permissions.`). The six later processes stay unstarted until a later brief says to run them.

12. **Deviations from the brief:** The identity command in §2 was started once and was the only harness process. After it exited, `node26 -e` hashed the evidence files for `work/evidence-manifest.json` and printed selected `log.jsonl` fields. No other tag was started. No helper file was left behind.
