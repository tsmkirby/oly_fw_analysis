# T15-afon-persistence-stage result

1. **Task identifier and brief version used:** T15-afon-persistence-stage. Brief version 2026-11-29 (run-only stage, run 11). Harness `launch_v28.mjs`. Tags `t15r11-*`. Freeze sha256 `35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c`.

2. **Research baseline used:** `TASK.md`, `brief.md`, `templates/result.md`. EMULATOR-ONLY. No hardware, and no claim about a stock camera.

   Recomputed this run: `inputs/00_0100_50000020.decoded.bin` sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes); `inputs/02_0106_458c0020.decoded.bin` sha256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143523776 bytes). The same two hashes are on the identity child stdout helper-hash line. `work/freeze/freeze_v1.json` sha256 `35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c` (114215 bytes), equal to the `--freeze-sha` argument and to `work/out/t15r11-identity.launch/inputs.json`.

3. **Work performed:** Seven harness processes, in the order of §2, each started once. Every process exited 0, and every `exit.json` has `"ok": true`, `"valid": true`, `"mode": "real"`, and `"problems": []`. `stderr.txt` is 0 bytes for every process.

   **identity**

   ```
   node26 work/harness/launch_v28.mjs identity t15r11-identity --freeze-sha 35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c
   ```

   Exit code **0**. Command-runner elapsed **701191 ms**. Launcher `start` `2026-11-29T17:35:58.648Z` to `end` `2026-11-29T17:47:39.251Z`, duration **700603 ms**.

   `ok` **true**. `valid` **true**. `mode` **real**. `childExit` **0**. `problems`, verbatim: `[]`.

   `completion`: operations executed **1132**, expected **1132**. Relations evaluated **3223**, failed **0**. Reproduction evaluated **0**. `run4Rows` **436**.

   Refresh records (`completion.recorder`):

   | session | file | bytes | sha256 | windows | outside | orphans | samples | calls |
   |---|---|---|---|---|---|---|---|---|
   | disp-seed-a | refresh-disp-seed-a.jsonl | 5486068 | `b954b8ef7e39b062ae0564ae7c5e4c0c9e94d2efcc5b58e55562dcecb92129dd` | 33 | 41336 | 0 | 220 | 179 |
   | disp-seed-b | refresh-disp-seed-b.jsonl | 5485161 | `27502f6535d25ea95e7312fa4c1414c5747ccd80763b038f61f833e2f5643cb5` | 33 | 41330 | 0 | 220 | 179 |
   | disp-k2 | refresh-disp-k2.jsonl | 5610309 | `04dbe62c5b065a03ba9340855fec793359086eeea53dd79c153ec673a5182141` | 33 | 42289 | 0 | 223 | 167 |
   | disp-k1 | refresh-disp-k1.jsonl | 5580278 | `ec956634ad903d550106c4af58fb9ee94168219ca4c4c41d9874114450eb68a0` | 33 | 42024 | 0 | 223 | 165 |

   NVRAM documents (`completion.nvram`):

   | session | sha256 | seedSha256 | bytes |
   |---|---|---|---|
   | p-k1e-x8 | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | null | 611827 |
   | p-k2-save | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` | null | 611829 |
   | p-fresh | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` | null | 611827 |
   | p-a-save | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` | null | 611829 |
   | p-a-open | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | 611829 |
   | p-a-reopen | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | 611829 |
   | p-b-save | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` | null | 611829 |
   | p-b-open | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` | `da97a7c1e2957dae2220b639de42ee7009d8fa10cc8684be8e6193fe29f832c3` | 611829 |
   | p-corrupt | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | 611829 |
   | p-corrupt-open | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` | `e9f5db9f7661c26cd342b1de31790cd1d084a72d3b52c4831a541895892dba96` | 611829 |
   | p-art-k1 | `e8f93772e67a208a71a14d5f843f3f076251125c437b91b8dd11c01fe7e79936` | null | 611829 |
   | p-art | `0032fa16ada34570e2bd874a39bcbb0d7dcaf811f6c4798121b0804ec206a20d` | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | 611829 |

   **proof**

   ```
   node26 work/harness/launch_v28.mjs proof t15r11-proof --freeze-sha 35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c --identity t15r11-identity
   ```

   Exit code **0**. Command-runner elapsed **168228 ms**. Launcher `start` `2026-11-29T17:47:56.846Z` to `end` `2026-11-29T17:50:44.611Z`, duration **167765 ms**.

   `ok` **true**. `valid` **true**. `mode` **real**. `problems` `[]`. Operations executed **324**, expected **324**. Relations evaluated **1096**, failed **0**. Reproduction evaluated **324**. `completion.recorder` `[]`. `completion.nvram` `[]`. `run4Rows` **null**.

   **display-a**

   ```
   node26 work/harness/launch_v28.mjs display-a t15r11-display-a --freeze-sha 35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c --identity t15r11-identity
   ```

   Exit code **0**. Command-runner elapsed **34453 ms**. Launcher `start` `2026-11-29T17:50:53.611Z` to `end` `2026-11-29T17:51:27.639Z`, duration **34028 ms**.

   `ok` **true**. `valid` **true**. `mode` **real**. `problems` `[]`. Operations executed **30**, expected **30**. Relations evaluated **208**, failed **0**. Reproduction evaluated **30**. One refresh record, `disp-seed-a`, bytes 5486068, sha256 `b954b8ef7e39b062ae0564ae7c5e4c0c9e94d2efcc5b58e55562dcecb92129dd`, windows 33, outside 41336, orphans 0, samples 220, calls 179. `nvram` `[]`. `run4Rows` **null**.

   **display-b**

   ```
   node26 work/harness/launch_v28.mjs display-b t15r11-display-b --freeze-sha 35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c --identity t15r11-identity
   ```

   Exit code **0**. Command-runner elapsed **34210 ms**. Launcher `start` `2026-11-29T17:51:36.385Z` to `end` `2026-11-29T17:52:10.174Z`, duration **33789 ms**.

   `ok` **true**. `valid` **true**. `mode` **real**. `problems` `[]`. Operations executed **30**, expected **30**. Relations evaluated **208**, failed **0**. Reproduction evaluated **30**. One refresh record, `disp-seed-b`, bytes 5485161, sha256 `27502f6535d25ea95e7312fa4c1414c5747ccd80763b038f61f833e2f5643cb5`, windows 33, outside 41330, orphans 0, samples 220, calls 179. `nvram` `[]`. `run4Rows` **null**.

   **display-k2**

   ```
   node26 work/harness/launch_v28.mjs display-k2 t15r11-display-k2 --freeze-sha 35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c --identity t15r11-identity
   ```

   Exit code **0**. Command-runner elapsed **34573 ms**. Launcher `start` `2026-11-29T17:52:14.001Z` to `end` `2026-11-29T17:52:48.129Z`, duration **34128 ms**.

   `ok` **true**. `valid` **true**. `mode` **real**. `problems` `[]`. Operations executed **29**, expected **29**. Relations evaluated **199**, failed **0**. Reproduction evaluated **29**. One refresh record, `disp-k2`, bytes 5610309, sha256 `04dbe62c5b065a03ba9340855fec793359086eeea53dd79c153ec673a5182141`, windows 33, outside 42289, orphans 0, samples 223, calls 167. `nvram` `[]`. `run4Rows` **null**.

   **display-k1**

   ```
   node26 work/harness/launch_v28.mjs display-k1 t15r11-display-k1 --freeze-sha 35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c --identity t15r11-identity
   ```

   Exit code **0**. Command-runner elapsed **27459 ms**. Launcher `start` `2026-11-29T17:52:51.940Z` to `end` `2026-11-29T17:53:18.965Z`, duration **27025 ms**.

   `ok` **true**. `valid` **true**. `mode` **real**. `problems` `[]`. Operations executed **23**, expected **23**. Relations evaluated **151**, failed **0**. Reproduction evaluated **23**. One refresh record, `disp-k1`, bytes 5580278, sha256 `ec956634ad903d550106c4af58fb9ee94168219ca4c4c41d9874114450eb68a0`, windows 33, outside 42024, orphans 0, samples 223, calls 165. `nvram` `[]`. `run4Rows` **null**.

   **persist**

   ```
   node26 work/harness/launch_v28.mjs persist t15r11-persist --freeze-sha 35040149ebb0c8676830b8a03b5b8c6a0dbd59282797b3e5389169e146f1e93c --identity t15r11-identity
   ```

   Exit code **0**. Command-runner elapsed **488862 ms**. Launcher `start` `2026-11-29T17:53:26.730Z` to `end` `2026-11-29T18:01:35.169Z`, duration **488439 ms**.

   `ok` **true**. `valid` **true**. `mode` **real**. `problems` `[]`. Operations executed **843**, expected **843**. Relations evaluated **1875**, failed **0**. Reproduction evaluated **843**. `completion.recorder` `[]`. `run4Rows` **null**. The twelve `completion.nvram` documents have the same session, sha256, seedSha256, and bytes as the identity table above.

4. **Files examined:** For each tag, `work/out/<tag>.launch/exit.json`, `inputs.json` (identity), `stdout.txt` (identity opening helper-hash line), and `stderr.txt` size. Identity `complete.json`, `log.jsonl` (1153 lines), `inventory.jsonl` end row, `identity.seal.json`, `session-p-a-save.jsonl` store hooks, `session-p-b-save.jsonl` store hooks, `session-p-art.jsonl` load hook. Harness read used only to name where a passing store comparison is recorded: `exec_v22.mjs` lines 343–351.

5. **Files created:** The launcher wrote `work/out/t15r11-identity/` (243 files), `work/out/t15r11-proof/` (70), `work/out/t15r11-display-a/` (17), `work/out/t15r11-display-b/` (17), `work/out/t15r11-display-k2/` (17), `work/out/t15r11-display-k1/` (17), `work/out/t15r11-persist/` (154), and six files in each `work/out/<tag>.launch/` directory. This report writes `work/result.md` and `work/evidence-manifest.json`. The manifest lists 577 launcher files with sha256 and bytes. Recomputed hashes of the 535 session-directory files match `exit.json` `outputs` (535 compared, 0 mismatches). Implementation-stage copies named in the brief were left unchanged.

6. **Findings:**

   1. `OBSERVED-EMU` All seven processes exited 0. Each `exit.json` has `"ok": true`, `"valid": true`, `"mode": "real"`, `"childExit": 0`, and `"problems": []`. Identity `planSha` is `c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816`. Row 1 of `work/out/t15r11-identity/log.jsonl` names plan `identity`, mode `real`, that planSha, the freeze sha above, press reference `k1e-s1-down-halfTarget`, and these 21 sessions: `k1e`, `k2`, `candidate`, `zk1e`, `zcand`, `disp-seed-a`, `disp-seed-b`, `disp-k2`, `disp-k1`, `p-k1e-x8`, `p-k2-save`, `p-fresh`, `p-a-save`, `p-a-open`, `p-a-reopen`, `p-b-save`, `p-b-open`, `p-corrupt`, `p-corrupt-open`, `p-art-k1`, `p-art`.

   2. `OBSERVED-EMU` Identity `log.jsonl` has 1153 rows: 1 `plan` row, 1132 operation rows, 2 writer-call rows, 4 refresh rows, 12 `*-session-checks` rows, 1 `run4-regression` row, and 1 `identity-done` row. Every row other than `plan` has `pass: true`. No row has `"pass": false`. No row has `"active": true`. `identity-done` (line 1153) is `{"id":"identity-done","pass":true,"relations":{"evaluated":3223,"failed":0},"reproduction":{"evaluated":0}}`. `complete.json` has `"ok": true`, `"inventoryProblems": []`, and no `error` property.

   3. `OBSERVED-EMU` `run4-regression` (log line 1152): `pass` **true**, `rows` **436**, `problems` `[]`. `completion.run4Rows` is 436. `identity.seal.json` records sha256 `6ab8589a3da112eadbd0e5d1b2cf462999f3b2d01e55ece691f70a0b4ec37632`, bytes 7783494, file `identity.json`, the planSha and freezeSha above, and mode `real`. Inventory end row (`inventory.jsonl` line 712): `count` 711, `chain` `dff7ca037f2c6e8ed0a4b15eb1864688070862a8fde1422c5db6b3306b8ab298`, `exitCode` 0. The same count and chain are in identity `exit.json` `inventory`.

   4. `OBSERVED-EMU` The four identity refresh log rows, all `pass: true` and `problems: []`. The log row's `calls` field is the large count. The `completion.recorder` `calls` field is the smaller count in §3.

   | line | id | windows | calls | outside |
   |---|---|---|---|---|
   | 358 | disp-seed-a-refresh | 33 | 41515 | 41336 |
   | 389 | disp-seed-b-refresh | 33 | 41509 | 41330 |
   | 419 | disp-k2-refresh | 33 | 42456 | 42289 |
   | 443 | disp-k1-refresh | 33 | 42189 | 42024 |

   5. `OBSERVED-EMU` Every identity `*-session-checks` row has `pass: true` and `problems: []`. `final` matches the sha256 of `nvram-<session>.json` in `exit.json` `outputs`.

   | line | id | seed | final |
   |---|---|---|---|
   | 465 | p-k1e-x8-session-checks | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
   | 534 | p-k2-save-session-checks | null | `b7aed921c663dc258e6de4d69ff2b3a51dd62eed98e94917646c2d81518d9a97` |
   | 552 | p-fresh-session-checks | null | `2e13563627bdf207a3f376757c8247c1fcd90d3fbaaa12502375e68c8063b56b` |
   | 645 | p-a-save-session-checks | null | `d7e09f4ec8b01890b58c88b09b814b87418b93eff460142936d111d619281326` |
   | 741 | p-a-open-session-checks | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
   | 759 | p-a-reopen-session-checks | `9ea45f9c51b3f11882232678bc17834819c81e2d16fa082feedaf36e655918b2` | `ff72b7ccf65615f52482a62f5b91203d50d734ddd963773a6440b3b98c7692ee` |
   | 948 | p-b-save-session-checks | null | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` |
   | 966 | p-b-open-session-checks | `da97a7c1e2957dae2220b639de42ee7009d8fa10cc8684be8e6193fe29f832c3` | `1f1949e195faf65757292bb2c523f9034f34c7193d1f4abefbba6b8267c39883` |
   | 1017 | p-corrupt-session-checks | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` |
   | 1035 | p-corrupt-open-session-checks | `e9f5db9f7661c26cd342b1de31790cd1d084a72d3b52c4831a541895892dba96` | `c0a48d07a30597e464e9df56a6f138478dd4895f76b36ea346417e55f4d510d6` |
   | 1092 | p-art-k1-session-checks | null | `e8f93772e67a208a71a14d5f843f3f076251125c437b91b8dd11c01fe7e79936` |
   | 1151 | p-art-session-checks | `69b20cfb3c353feffcb4f870c3377fae273b9e6be6d39f54aa0f364b22a70bea` | `0032fa16ada34570e2bd874a39bcbb0d7dcaf811f6c4798121b0804ec206a20d` |

   6. `OBSERVED-EMU` `p-art-session-checks` (line 1151) `boundaries`, verbatim:

   ```json
   [{"op":"p-art-art-compare","source":"BOUNDARY (owner, decision-owner-art.md): named cells change at least once in the control trace (recorded, not required)","detail":{"namedChanged":false,"values":[[3200,3200,3200]]}}]
   ```

   `namedChanged` is false. `values` is `[[3200,3200,3200]]`.

   7. `OBSERVED-EMU` `pas-presave` (log line 607, session `p-a-save`) `pass: true`, `problems: []`. Relation sources: `profile` = `fixture A + ref:p-k1e-x8:px8-x8-ok-up (EXIF 8 position, current)`; `mirror71` = `mirrorOf(A')`; `cells` = `codec v3: encode(A')`; `store` = `a completed store`. Compact before and after: `screen` `shooting`, `poseWord` 4, `flag` 0, `owner` 0, `subject` 0, `target` and `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `edge` `{status:0, enabled:1}`. This row does not include the profile array or the cell array.

   8. `OBSERVED-EMU` `session-p-a-save.jsonl` line 29, the last `afon-store` hook, records `after` cells `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`. `session-p-art.jsonl` line 11, `afon-load` with `decoded: true`, records the same cell array. `pat-end` (log line 1150) passed with relation `decode` = `ref:p-a-save:pas-presave:profileOf(mirror71)`.

   9. `OBSERVED-EMU` `pas-live` (log line 608) `pass: true`, `problems: []`. Relation sources: `slots` = `ref:p-k2-save:pk2-presave:slots (K2 control, no edits)`; `sizeRecord` = `ref:p-k2-save:pk2-presave:sizeRecord`. Compact state matches `pas-presave`. This row does not include the slot bytes or `sizeRecord`.

   10. `OBSERVED-EMU` The identity log has no row with id `p-a-save-store-compare` and no row with id `p-b-save-store-compare`. `p-a-save-session-checks` and `p-b-save-session-checks` both have `problems: []`.

   11. `INFERRED` `exec_v22.mjs` runs `storeCompare` inside session-checks under the judge name `<session>-store-compare` and puts each failed judge result into that row's `problems`. An empty `problems` array means those comparisons produced no failed result. The byte-diff lists are absent from the rows.

   12. `OBSERVED-EMU` `pao-load` (log line 658, session `p-a-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-a-save:pas-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after: `screen` `shooting`, `poseWord` 1, `flag` 255, `owner` 255, `subject` 0, `target` and `halfTarget` `[14,2,2,0,27,0,39,0,0,0]`. This row does not include the mirror or the cell array.

   13. `OBSERVED-EMU` `pbo-load` (log line 961, session `p-b-open`) `pass: true`, `problems: []`. Relation sources: `load` = `literal:decoded=true`; `mirror71` = `ref:p-b-save:pbs-presave:mirror71`; `mirror71` = `codec v3: mirrorOf(decode(cells))`. Compact before and after match `pao-load`.

   14. `OBSERVED-EMU` `pao-rs-yes` (log line 699) `pass: true`, `problems: []`. Relation sources: `cells` = `ref:self:pao-rs-home:cells5b82 (owner: reset keeps the profile)`; `mirror71` = `ref:self:pao-rs-home:mirror71`; `reset` = `ref:self:pao-rs-row:8b54[163] differs from the fresh value (not vacuous)`; `reset` = `ref:p-fresh:pfr-load:8b54[163] after Yes (the reset ran; T15f)`. Compact before and after: `screen` `menu`, `poseWord` 1, `flag` 255, `owner` 0, `subject` 0, `target` and `halfTarget` `[14,2,3,0,7,0,9,0,1,0]`. This row does not include the cell array, the mirror, or the `0x8b54[163]` numbers. The `resetKept` source is the `cells` source above, and that relation passed.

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

   22. `OBSERVED-EMU` `pbs-presave` (log line 898) `pass: true`, `problems: []`. Relation sources: `cells` = `codec v3: encode(fixture B)`; `store` = `a completed store (not vacuous)`. Compact state matches `pbs-custom-offer`. This row does not include the cell array. `session-p-b-save.jsonl` line 45, the last `afon-store` hook, records `after` cells `[42767,9731,40962,1795,18489,3200,17476,17476,18724,8738,14,29698,3200,3200,13312,113]`.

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

   26. `OBSERVED-EMU` Proof, display-a, display-b, display-k2, display-k1, and persist each have zero log rows with `"pass": false` and zero with `"active": true`. Log line counts: proof 329, display-a 34, display-b 34, display-k2 33, display-k1 27, persist 858. Each display refresh sha256 equals the identity refresh sha256 for the same session. Persist's twelve NVRAM sha256 and seedSha256 values equal the identity documents.

   27. `OBSERVED-EMU` Writer-call rows `candidate-writer-calls` (line 118) and `zcand-writer-calls` (line 327) both have `pass: true` and `problems: []`.

7. **Evidence for each claim:** The claim numbers above cite `work/out/t15r11-*/` and `work/out/t15r11-*.launch/exit.json` as named in each claim, including identity `log.jsonl` lines, `complete.json`, `identity.seal.json`, `inventory.jsonl` line 712, `session-p-a-save.jsonl` line 29, `session-p-b-save.jsonl` line 45, and `session-p-art.jsonl` line 11. File hashes are in `work/evidence-manifest.json`. The inferred claim cites `work/harness/exec_v22.mjs` lines 343–351.

8. **Tests and outcomes:**

   | process | outcome |
   |---|---|
   | identity (`t15r11-identity`) | **PASS** (exit 0, `ok` true, `valid` true, `mode` real, 1132/1132 operations, 3223 relations, 0 failed) |
   | proof (`t15r11-proof`) | **PASS** (324/324, 1096 relations, 0 failed, reproduction 324) |
   | display-a (`t15r11-display-a`) | **PASS** (30/30, 208 relations, 0 failed, reproduction 30) |
   | display-b (`t15r11-display-b`) | **PASS** (30/30, 208 relations, 0 failed, reproduction 30) |
   | display-k2 (`t15r11-display-k2`) | **PASS** (29/29, 199 relations, 0 failed, reproduction 29) |
   | display-k1 (`t15r11-display-k1`) | **PASS** (23/23, 151 relations, 0 failed, reproduction 23) |
   | persist (`t15r11-persist`) | **PASS** (843/843, 1875 relations, 0 failed, reproduction 843) |
   | art named-cell non-vacuity (`p-art-art-compare`, `namedChanged: false`, `values: [[3200,3200,3200]]`) | **BOUNDARY** |

   The boundary is recorded on the passing `p-art-session-checks` row. `run4-regression` passed, 436 rows, problems `[]`.

9. **New versus previously established:** These claims are new for run 11 (`t15r11-*`). They are emulator observations of these seven processes. They do not speak about a stock camera. Relative to run 10, which stopped on `p-art-session-checks`, this process records that rule as a boundary with `namedChanged: false` and `values: [[3200,3200,3200]]`, and the session-checks row passes. `run4-regression` ran and passed. Proof, the four display processes, and persist ran and passed against the sealed identity.

10. **Remaining uncertainties.** Passing persistence rows omit the profile, mirror, and cell arrays; those values are in the log as relation-source names, except the cell arrays cited from the session hooks. The store-comparison rows do not contain a byte diff. The control trace's named cells are the single recorded value `[3200,3200,3200]`. The log refresh `calls` counts and the `completion.recorder` `calls` counts are different fields with different numbers; both are reported above.

11. **Recommended next actions.** The seven authorized processes completed with `valid: true`. The named-cell non-vacuity observation remains the recorded boundary from `decision-owner-art.md`.

12. **Deviations from the brief:** The seven commands in §2 were each started once, in order, and all exited 0. After they exited, one `node26 -e` command recomputed sha256 for the evidence files, counted log rows, recomputed the two input hashes and the freeze hash, and wrote `work/evidence-manifest.json`. No helper file was left behind. No other tag was started.
