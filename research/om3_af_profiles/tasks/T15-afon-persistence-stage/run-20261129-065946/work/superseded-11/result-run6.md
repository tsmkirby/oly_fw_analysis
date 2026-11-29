# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-28 (run-only stage, run 6). `brief.md` sha256 `1a8c8bce1abb60bdd9d300da87d4b83d768587fc2ddba2a9067218c6757fb705` (7238 bytes). Section 0 was followed: one emulator process, then stop.

2. **Research baseline used:** `TASK.md`, `brief.md`, `templates/result.md`. Freeze file `work/freeze/freeze_v1.json` sha256 `3956eec4932dd7bbe30fd7f30c81c613003adc2632ca435ff9a792476f179659` (105532 bytes), equal to the `--freeze-sha` argument. Input hashes, recomputed in this workspace: `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes); `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). The same two hashes appear in the child stdout helper-hash line. EMULATOR-ONLY. No hardware claim.

3. **Work performed:** From the workspace root, one process:

```
node26 work/harness/launch_v22.mjs identity t15r6-identity --freeze-sha 3956eec4932dd7bbe30fd7f30c81c613003adc2632ca435ff9a792476f179659
```

Exit code **1**. Shell interval `2026-11-28T22:03:07.712Z` to `2026-11-28T22:11:53.877Z`, elapsed **526158 ms**. Launcher `exit.json` `start` `2026-11-28T22:03:08.728Z` to `end` `2026-11-28T22:11:53.788Z`, duration **525060 ms**.

`exit.json`: `"ok": false`, `"valid": false`, `"mode": "real"`. Stopped. The other six processes were not started: `t15r6-proof`, `t15r6-display-a`, `t15r6-display-b`, `t15r6-display-k2`, `t15r6-display-k1`, `t15r6-persist`.

4. **Files examined:** `work/out/t15r6-identity.launch/exit.json`, `stderr.txt`, `stdout.txt` (opening hook lines), `cmd.json`, `inputs.json`; `work/out/t15r6-identity/complete.json`, `log.jsonl` (825 lines), `inventory.jsonl` end row, the four `refresh-disp-*.jsonl` end rows, the five `nvram-*.json` hashes and the key names of `nvram-p-a-save.json`, and the `nvram-seed` hook lines in the five `session-p-*.jsonl` files. Harness reads used only to name fields already in those records: `launch_v22.mjs`, `exitcheck_v22.mjs`, `exec_v16.mjs`, `relations_t15_v8.mjs`, `real_v19.mjs` `refreshProblems`, `session_v4.mjs` `docSha`.

5. **Files created:** The launcher wrote `work/out/t15r6-identity/` and `work/out/t15r6-identity.launch/`. This report writes `work/result.md` and `work/evidence-manifest.json`. Every launcher file is listed, with sha256 and bytes, in the manifest. Implementation-stage copies (`work/result-impl-v22.md`, `work/evidence-manifest-impl-v22.json`, and the earlier impl copies named in the brief) were not edited.

6. **Findings:**

1. `OBSERVED-EMU` The identity process exited 1. `exit.json` has `"ok": false`, `"valid": false`, `"mode": "real"`, `"childExit": 1`.
2. `OBSERVED-EMU` `exit.json` `problems`, verbatim:

```json
[
  "child exit 1",
  "completion not ok: Error: p-a-open Error: p-a-open:pao-sv-cp1 relation title [literal:2.AF] {\"got\":\"7.MF\",\"texts\":[\"7.\",\"MF\",\"MF Assist\",\"Peaking Settings\",\"Preset MF distance\",\"MF Clutch\",\"Focus Ring\",\"Reset Lens\",\"999.9m\",\"Operative\",\"Off\"]} | relation title [ref:p-k2-save:pk2-sv-cp1:title] {\"got\":\"7.MF\"}",
  "completion plan module differs",
  "completion does not list exactly the plan operations (0/1311)",
  "completion relations",
  "completion has no identity seal",
  "refresh records for [], plan needs [\"disp-seed-a\",\"disp-seed-b\",\"disp-k2\",\"disp-k1\"]",
  "NVRAM documents for [], plan needs [\"p-k1e-x8\",\"p-k2-save\",\"p-fresh\",\"p-a-save\",\"p-a-open\",\"p-a-reopen\",\"p-b-save\",\"p-b-open\",\"p-corrupt\",\"p-corrupt-open\",\"p-art-k1\",\"p-art\"]",
  "run-4 regression not run"
]
```

3. `OBSERVED-EMU` `complete.json` is `ok: false`, `plan: "identity"`, `mode: "real"`, `inventoryProblems: []`, and `error` begins `Error: p-a-open Error: p-a-open:pao-sv-cp1 relation title [literal:2.AF] ...`. It has no `planSha`, `executed`, `relations`, `reproduction`, `identity`, `recorder`, `nvram`, or `run4Rows`.
4. `INFERRED` The exit problems after `child exit 1` follow from that error-shaped `complete.json`: `exitcheck_v22.mjs` requires `planSha`, an `executed` list equal to the 1311 plan operations, `relations.failed === 0`, an identity seal, the four recorder sessions, the twelve NVRAM sessions, and `run4Rows > 0`. Those fields are absent, so the summary in `exit.json` is `executed: 0`, `expected: 1311`, `identity: null`, `recorder: []`, `nvram: []`, `run4Rows: null`, with no `relations` and no `reproduction`.
5. `OBSERVED-EMU` The first failing operation is `pao-sv-cp1` in session `p-a-open` (log line 825, the last line). It is the only log row with `"pass": false`. The log has no row with `"active": true`. Problems verbatim:

```json
["relation title [literal:2.AF] {\"got\":\"7.MF\",\"texts\":[\"7.\",\"MF\",\"MF Assist\",\"Peaking Settings\",\"Preset MF distance\",\"MF Clutch\",\"Focus Ring\",\"Reset Lens\",\"999.9m\",\"Operative\",\"Off\"]}","relation title [ref:p-k2-save:pk2-sv-cp1:title] {\"got\":\"7.MF\"}"]
```

The observed title is `"7.MF"`. The observed menu texts are `"7."`, `"MF"`, `"MF Assist"`, `"Peaking Settings"`, `"Preset MF distance"`, `"MF Clutch"`, `"Focus Ring"`, `"Reset Lens"`, `"999.9m"`, `"Operative"`, `"Off"`. Compact before and after are both `screen: "menu"`, `poseWord: 1`, `flag: 255`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `edge: {status: 0, enabled: 1}`.
6. `OBSERVED-EMU` The same checkpoint in the K2 control, `pk2-sv-cp1` (log line 540, session `p-k2-save`), has `pass: true` and `problems: []` for `title` source `literal:2.AF`. A passing row stores no `got` string.
7. `OBSERVED-EMU` `log.jsonl` has 825 rows. Row 1 names plan `identity`, mode `real`, planSha `ef0dd7624082674be092cc5e882c30b194fb3bd2fa4ba024b60c346d4bd04ab8`, freezeSha `3956eec4932dd7bbe30fd7f30c81c613003adc2632ca435ff9a792476f179659`, and these 21 sessions: `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`, `p-k1e-x8`, `p-k2-save`, `p-fresh`, `p-a-save`, `p-a-open`, `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, `p-art`. The last row is the `pao-sv-cp1` failure, still inside `p-a-open`.
8. `OBSERVED-EMU` `run4-regression` is absent from the log. `run4Rows` in the completion summary is `null`.
9. `OBSERVED-EMU` The log contains exactly four `*-session-checks` rows, each `pass: true`, `problems: []`:

| line | id | nvram.seed | nvram.final |
|---|---|---|---|
| 465 | `p-k1e-x8-session-checks` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| 573 | `p-k2-save-session-checks` | null | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` |
| 591 | `p-fresh-session-checks` | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
| 723 | `p-a-save-session-checks` | null | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` |

10. `OBSERVED-EMU` Refresh files exist for the four display sessions. Each log `*-refresh` row has `pass: true` and `problems: []`. Counts:

| session | log line | log windows | log calls | log outside | end windows | end outside | end orphans | end samples | end calls |
|---|---|---|---|---|---|---|---|---|---|
| disp-seed-a | 358 | 33 | 41515 | 41336 | 33 | 41336 | 0 | 220 | 179 |
| disp-seed-b | 389 | 33 | 41509 | 41330 | 33 | 41330 | 0 | 220 | 179 |
| disp-k2 | 419 | 33 | 42456 | 42289 | 33 | 42289 | 0 | 223 | 167 |
| disp-k1 | 443 | 33 | 42189 | 42024 | 33 | 42024 | 0 | 223 | 165 |

`OBSERVED-EMU` For each session, log `calls` equals the end-record `calls` plus the end-record `outside`. The completion summary's `recorder` is `[]` because `complete.json` has no recorder list.
11. `OBSERVED-EMU` NVRAM files written, sha256 recomputed and equal to `exit.json` `outputs`:

| session | file | bytes | sha256 | seed recorded on the session hook |
|---|---|---|---|---|
| p-k1e-x8 | `nvram-p-k1e-x8.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | null |
| p-k2-save | `nvram-p-k2-save.json` | 611829 | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` | null |
| p-fresh | `nvram-p-fresh.json` | 611827 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | null |
| p-a-save | `nvram-p-a-save.json` | 611829 | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` | null |
| p-a-open | `nvram-p-a-open.json` | 611829 | `cf32be692b795cdc360aedd04a65a4aefdba2aac93db07593b76fe0d681f6f2d` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` |

`p-k1e-x8` and `p-fresh` have the same file hash. `nvram-p-a-save.json` is a JSON object with keys `version`, `model`, `E`, `scpu`, `M`. `OBSERVED-EMU` sha256 of those bytes without the trailing newline (611828 bytes) is `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea`, equal to the `p-a-open` hook `seedSha256`. `p-a-open` has no `session-checks` row. The completion summary's `nvram` is `[]`.
12. `OBSERVED-EMU` `pas-presave` (log line 646, session `p-a-save`) `pass: true`, `problems: []`. Relation sources recorded: `profile` = `fixture A + ref:p-k1e-x8:px8-x8-ok-up (EXIF 8 position, current)`; `mirror71` = `mirrorOf(A')`; `cells` = `codec v3: encode(A')`; `store` = `a completed store`. Compact before and after: `screen: "shooting"`, `poseWord: 4`, `flag: 0`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `edge: {status: 0, enabled: 1}`. The profile array and the 16 `cells5b82` values are not fields of this row. Passing relations store a null detail.
13. `OBSERVED-EMU` `pas-live` (log line 647) `pass: true`, `problems: []`. Relation sources: `slots` = `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; `sizeRecord` = `ref:p-k2-save:pk2-presave:sizeRecord`. Compact state matches `pas-presave`. Slot bytes and `sizeRecord` are not fields of this row.
14. `OBSERVED-EMU` There is no log row with id `p-a-save-store-compare`. The store comparison is the session after-check inside `p-a-save-session-checks`, which passed with `problems: []`. The byte-diff list is not in that row.
15. `OBSERVED-EMU` `pao-load` (log line 736, session `p-a-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen: "shooting"`, `poseWord: 1`, `flag: 255`, `owner: 255`, `subject: 0`, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. The mirror and cell arrays are not fields of this row.
16. `OBSERVED-EMU` `pbo-load` has no log row. Session `p-b-open` did not start.
17. `OBSERVED-EMU` `pao-rs-yes` (log line 777) `pass: true`, `problems: []`. This is the `resetKept` check. Relation sources: `cells` = `ref:self:pao-rs-home:cells5b82 (owner: reset keeps the profile)`; `mirror71` = `ref:self:pao-rs-home:mirror71`; `reset` = `ref:self:pao-rs-row:8b54[163] differs from the fresh value (not vacuous)`; `reset` = `ref:p-fresh:pfr-load:8b54[163] after Yes (the reset ran; T15f)`. Compact before and after: `screen: "menu"`, `poseWord: 1`, `flag: 255`, `owner: 0`, `subject: 0`, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`. The cell array, the mirror, and the `0x8b54[163]` numbers are not fields of this row.
18. `OBSERVED-EMU` `pao-rs-back` (log line 778) `pass: true`, `problems: []`. Relation sources: `cells` and `mirror71` against `pao-rs-home`. Compact after: `screen: "shooting"`, same target `[14,2,3,0,7,0,9,0,1,0]`.
19. `OBSERVED-EMU` `pao-rs-af-down` (log line 781) `pass: true`, `problems: []`, `commit: true`. Relation sources: `edge` = `literal:{status:0,enabled:1}`; `target` = `ref:p-a-save:pas-l-af-down:target`; `owner` = `literal:2`. Compact after: `screen: "shooting"`, `owner: 2`, `target` `[36,1,3,0,3,0,3,0,0,0]`, `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `readBank: 0`, `edge: {status: 0, enabled: 1}`. `ident.title` `19a0f247d22625e54bb1ea773998e8886a8591151390eb27af9b5d4ac6e3ea69`, `highlight` null, `screen` `shooting`.
20. `OBSERVED-EMU` `par-load` has no log row. Session `p-a-reopen` did not start.
21. `OBSERVED-EMU` `pco-flip`, `pbs-presave`, `p-b-save-store-compare`, and `p-art-art-compare` have no log rows. Sessions `p-corrupt-open`, `p-b-save`, and `p-art` did not start.
22. `OBSERVED-EMU` All 19 `pao-c1-*` rows passed (`problems: []`), log lines 752–770:

| line | id | observed after (compact) and extra recorded fields |
|---|---|---|
| 752 | `pao-c1-v1` | shooting; slot source `literal:8b54[163]=5 (readback)` passed |
| 753 | `pao-c1-mode` | shooting; subject relation only |
| 754 | `pao-c1-menu-down` | menu; ident highlight `Card Formatting`, title `7a997c516349676e62a9ef50817381dabb8aba04505c17732ea04025c82617e3` |
| 755 | `pao-c1-menu-up` | menu; same highlight and title |
| 756 | `pao-c1-seek` | menu |
| 757 | `pao-c1-custom` | menu |
| 758 | `pao-c1-c1` | menu |
| 759 | `pao-c1-assign` | menu |
| 760 | `pao-c1-assign-ok` | menu |
| 761 | `pao-c1-after-assign` | menu; `cells` and `mirror71` sources `ref:self:pao-c1-v1` passed |
| 762 | `pao-c1-v2` | menu; slot source `literal:8b54[163]=10 (readback)` passed |
| 763 | `pao-c1-recall` | menu |
| 764 | `pao-c1-recall-ok` | menu; slot source `literal:8b54[163]=5 (readback)` passed |
| 765 | `pao-c1-after-recall` | menu; `cells` and `mirror71` sources `ref:self:pao-c1-v1` passed |
| 766 | `pao-c1-home` | shooting; `cells` and `mirror71` sources `ref:self:pao-c1-v1` passed |
| 767 | `pao-c1-s1-down` | shooting, `owner: 1`, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`, `readBank: 0` |
| 768 | `pao-c1-s1-up` | shooting, `owner: 0`, same target |
| 769 | `pao-c1-af-down` | shooting, `owner: 2`, `target` `[36,1,3,0,3,0,3,0,0,0]`, `halfTarget` `[14,2,3,0,7,0,9,0,1,0]` |
| 770 | `pao-c1-af-up` | shooting, `owner: 0`, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]` |

Rows whose compact target is not listed above have `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `owner: 0`, `flag: 255`, `subject: 0`. Cell arrays are not fields of these rows.
23. `OBSERVED-EMU` `stderr.txt` verbatim:

```
Error: p-a-open Error: p-a-open:pao-sv-cp1 relation title [literal:2.AF] {"got":"7.MF","texts":["7.","MF","MF Assist","Peaking Settings","Preset MF distance","MF Clutch","Focus Ring","Reset Lens","999.9m","Operative","Off"]} | relation title [ref:p-k2-save:pk2-sv-cp1:title] {"got":"7.MF"}
    at adapter.runSession.presence.presence (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v16.mjs:255:36)
    at async driveSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v19.mjs:462:3)
    at async drive (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v19.mjs:125:11)
    at async runZone (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/session_v4.mjs:570:5)
    at async Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v19.mjs:109:22)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v16.mjs:175:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v22.mjs:150:22
    at Object.runSession (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/real_v19.mjs:129:29)
    at async runPlan (file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/exec_v16.mjs:175:5)
    at async file:///C:/Dev/OM3-tasks/T15-afon-persistence-stage/ws/work/harness/run_v22.mjs:150:22
```

24. `OBSERVED-EMU` Inventory end row: `count` 707, `chain` `e66e02479fffbcac8076d1a04b0c293e9aa6dc69c562aac39189c358422221fa`, `exitCode` 1. The same count and chain are in `exit.json` `inventory`. No `identity.json` and no `identity.seal.json` were written.
25. `OBSERVED-EMU` Runtime recorded in `exit.json`: Node `v26.12.1`, path `C:/Dev/OM3-research/tooling/node-v26.12.1-win-x64/node.exe`, sha256 `1c63f1417e2e26d83ca9a9ec1d548524ab1305bc7209d90ebca56257ff0d84ed`, 105319752 bytes.

7. **Evidence for each claim:** The claim numbers above cite `work/out/t15r6-identity.launch/exit.json`, `stderr.txt`, `work/out/t15r6-identity/complete.json`, `log.jsonl` lines named in each claim, the `refresh-disp-*.jsonl` end rows, the `nvram-*.json` files, and the `session-p-*.jsonl` seed hooks. File hashes are in `work/evidence-manifest.json`.

8. **Tests and outcomes:** Identity (`t15r6-identity`): **FAIL** (exit 1, `ok` false, `valid` false, `mode` real). Proof, display-a, display-b, display-k2, display-k1, persist: **not started**.

9. **New versus previously established:** These claims are new for run 6 (`t15r6-identity`). They are emulator observations of this process. They do not speak about a stock camera.

10. **Remaining uncertainties.** The passing persistence rows do not store the profile array, the 16 `0x5b82` cells, the mirror bytes, or the `0x8b54[163]` witness numbers. Those values were judged in the process and then discarded from the log. The NVRAM documents store `E`, `scpu`, and `M` blobs, and this report does not decode them. `p-a-reopen` and every later persistence session did not run, so `resetKept` was observed only at `pao-rs-yes` inside `p-a-open`, before the title failure at `pao-sv-cp1`.

11. **Recommended next actions.** The run stopped at `p-a-open` / `pao-sv-cp1`, where the observed menu title was `7.MF` against the literal `2.AF` and against the K2 control title. The six later processes stay unstarted until a later brief says to run them.

12. **Deviations from the brief:** none.
