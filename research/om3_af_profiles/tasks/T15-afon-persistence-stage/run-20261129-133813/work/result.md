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

   Correction round (brief §4): no harness process, launcher, or emulator was started. Findings 28–35 were read from the existing `work/out/t15r11-identity/` evidence with the read-only `node26 -e` commands in §12.

4. **Files examined:** For each tag, `work/out/<tag>.launch/exit.json`, `inputs.json` (identity), `stdout.txt` (identity opening helper-hash line), and `stderr.txt` size. Identity `complete.json`, `log.jsonl` (1153 lines), `inventory.jsonl` end row, `identity.seal.json`, `session-p-a-save.jsonl` store hooks, `session-p-b-save.jsonl` store hooks, `session-p-art.jsonl` load hook. Harness read used only to name where a passing store comparison is recorded: `exec_v22.mjs` lines 343–351. Correction-round reads: `identity.json` rows named in findings 28–35, `log.jsonl` lines 645 and 948, `nvram-p-a-save.json`, `nvram-p-b-save.json`, `nvram-p-k2-save.json`, and the `afon-load` / `afon-store` lines of `session-p-a-save.jsonl`, `session-p-a-open.jsonl`, `session-p-a-reopen.jsonl`, `session-p-b-save.jsonl`, `session-p-b-open.jsonl`, `session-p-corrupt.jsonl`, `session-p-corrupt-open.jsonl`, and `session-p-fresh.jsonl`.

5. **Files created:** The launcher wrote `work/out/t15r11-identity/` (243 files), `work/out/t15r11-proof/` (70), `work/out/t15r11-display-a/` (17), `work/out/t15r11-display-b/` (17), `work/out/t15r11-display-k2/` (17), `work/out/t15r11-display-k1/` (17), `work/out/t15r11-persist/` (154), and six files in each `work/out/<tag>.launch/` directory. This report writes `work/result.md` and `work/evidence-manifest.json`. The manifest lists 577 launcher files with sha256 and bytes. Recomputed hashes of the 535 session-directory files match `exit.json` `outputs` (535 compared, 0 mismatches). Implementation-stage copies named in the brief were left unchanged. The correction round rewrites this report and `work/evidence-manifest.json`, and rehashes `brief.md` there.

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

   Findings 28–35 add the observed persistence values from the sealed identity. Identity row keys are `c8042ed6ace880e9fa051292e1233b52e5696b44afb10acbef41f35d1d701816:<session>:<op>` in `work/out/t15r11-identity/identity.json`, field `after` unless a finding names `before`. The sealed state holds the profile as `mirror71` (71 bytes) and the 16 `cells5b82` words. Profile fields below are `INFERRED`: the correction command applied the `profileOf` offsets in `work/harness/afon_hooks_v14.mjs` (lines 103–116) to the recorded `mirror71`.

   28. `OBSERVED-EMU` `pas-presave` (`p-a-save`) records profile A' as this `mirror71` and these 16 `0x5b82` cells. `persist.lastRecord` is the 26-byte unnamed record. `session-p-a-save.jsonl` line 29, `afon-store` `why` `editor-exit`, records the same cells.

   `cells5b82`: `[42767,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`

   `mirror71`: `[2,0,2,0,2,0,5,5,0,1,36,1,14,2,14,2,14,2,153,1,14,2,3,3,3,3,3,3,3,3,3,3,3,255,14,2,2,2,2,2,2,2,5,5,1,1,1,0,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0]`

   `persist.lastRecord`: `[15,167,3,34,2,64,146,204,56,72,68,68,68,68,36,73,34,34,6,2,4,28,4,55,162,0]`

   `INFERRED` profile fields of that mirror: zone landscape 2, EXIF 6 2, EXIF 8 2; size 0; position landscape 292, EXIF 6 409, EXIF 8 526; dim ten 3s; step eight 1s; kind 3; priority 1; aux90d1 2; current 526. Named cells at indexes 5, 12, and 13 are 3200, 3200, 3200.

   29. `OBSERVED-EMU` `pas-live` (`p-a-save`), `pbs-live` (`p-b-save`), and `pk2-presave` (`p-k2-save`) record the same live slots, the same `sizeRecord`, and the same `half`. A JSON comparison in the correction command found the three `after.slots` arrays equal, the three `after.sizeRecord` arrays equal, and the three `after.half` objects equal.

   `sizeRecord` (72 bytes): `[3,0,0,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,0,0,3,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0]`

   `slots` is 63 `{key,index,value}` entries. Grouped by key, in the recorded order, the values are `half`:

   | key | values, index 0 onward |
   |---|---|
   | `0x99a1` (39329) | 2, 0, 2, 0, 2, 0, 5, 5 |
   | `0x9a41` (39489) | 0, 1 |
   | `0x5962` (22882) | 526, 526, 526, 526, 526, 526 |
   | `0x1dd1` (7633) | 3, 3, 3, 3, 3, 3, 3, 3, 3, 3 |
   | `0x84d1` (34001) | 3 |
   | `0x88b2` (34994) | 526 |
   | `0x90d1` (37073) | 2, 2, 2, 2, 2, 2, 5, 5 |
   | `0x5a11` (23057) | 1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1 |
   | `0x1de1` (7649) | 1, 1, 1, 1, 1, 1, 1, 1 |
   | `0x1df1` (7665) | 1, 1, 1, 1, 0, 0, 0, 0 |

   30. `OBSERVED-EMU` `pao-load` (`p-a-open`), `par-load` (`p-a-reopen`), and `pbo-load` (`p-b-open`) record the loaded cells and mirror. A JSON comparison found `pao-load` and `par-load` `cells5b82` and `mirror71` equal to `pas-presave`, and `pbo-load` `cells5b82` and `mirror71` equal to `pbs-presave`. The A' arrays are finding 28. The B arrays are finding 33. Hook lines, each `afon-load` with `decoded` true and the same cells: `session-p-a-open.jsonl` line 11, `session-p-a-reopen.jsonl` line 11, `session-p-b-open.jsonl` line 11.

   31. `OBSERVED-EMU` Reset witness `work["163"]` (`0x8b54[163]`): `pao-rs-home` 5, `pao-rs-row` 5, `pao-rs-yes` 2, `pao-rs-back` 2, `pfr-load` (`p-fresh`) 2. After Yes the witness equals the fresh-boot value 2. `pao-rs-row`, `pao-rs-yes`, and `pao-rs-back` `cells5b82` and `mirror71` equal `pao-rs-home`, and those equal `pas-presave` (finding 28). The cells and the mirror stay on profile A' through the reset.

   32. `OBSERVED-EMU` `pco-flip` (`p-corrupt`) `before.cells5b82` is the A' cell array. `after.cells5b82` is `[42766,8707,16386,52370,18488,3200,17476,17476,18724,8738,518,7172,3200,3200,14084,162]`. Word 0 changes from 42767 to 42766. Words at indexes 5, 12, and 13 stay 3200, 3200, 3200. `session-p-corrupt.jsonl` line 12, `afon-load` `why` `record-changed`, records `decoded` false and the flipped cells. `pcx-load` (`p-corrupt-open`) records the same flipped cells and a `mirror71` of 71 bytes of 255. `session-p-corrupt-open.jsonl` line 11, `afon-load` `why` `load-op`, records `decoded` false and those cells. The fallback press `pcx-l-af-down` matches `pfr-l-af-down`: `target` `[14,2,2,0,1,0,1,0,0,0]`, `halfTarget` `[14,2,3,0,3,0,3,0,0,0]`, `owner` 2, `edge` `{status:0, enabled:1}`.

   33. `OBSERVED-EMU` `pbs-presave` (`p-b-save`) records profile B. `pbs-restored` `cells5b82` and `mirror71` equal `pbs-presave`, and `pbs-live` equals `pbs-presave` on those two fields. `session-p-b-save.jsonl` line 45, the last `afon-store`, records the same cells.

   `cells5b82`: `[42767,9731,40962,1795,18489,3200,17476,17476,18724,8738,14,29698,3200,3200,13312,113]`

   `mirror71`: `[6,0,2,0,2,0,5,5,0,1,58,0,14,2,14,2,14,2,14,2,14,2,3,3,3,3,3,3,3,3,3,3,7,255,58,0,1,2,2,2,2,2,5,5,1,1,1,0,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,1,1,1,0,0,0,0]`

   `persist.lastRecord`: `[15,167,3,38,2,160,3,7,57,72,68,68,68,68,36,73,34,34,14,0,2,116,0,52,113,0]`

   `INFERRED` profile fields of that mirror: zone landscape 6, EXIF 6 2, EXIF 8 2; size 0; position landscape 58, EXIF 6 526, EXIF 8 526; dim ten 3s; step eight 1s; kind 7; priority 0; aux90d1 1; current 58.

   The eight `pbs-live-back-*` rows restore one live slot each. Cells and `mirror71` stay unchanged on every row. The `after` value equals the `pk2-presave` `half` source. Decimal keys are the slot `key` field.

   | op | key | index | before | after | `pk2-presave` source |
   |---|---|---|---|---|---|
   | `pbs-live-back-99a1` | `0x99a1` | 0 | 6 | 2 | `k99a1[0]` 2 |
   | `pbs-live-back-84d1` | `0x84d1` | 0 | 7 | 3 | `k84d1[0]` 3 |
   | `pbs-live-back-1dd1` | `0x1dd1` | 0 | 3 | 3 | `k1dd1[0]` 3 |
   | `pbs-live-back-1dd1#2` | `0x1dd1` | 1 | 3 | 3 | `k1dd1[1]` 3 |
   | `pbs-live-back-88b2` | `0x88b2` | 0 | 58 | 526 | `k88b2[0]` 526 |
   | `pbs-live-back-5962` | `0x5962` | 0 | 58 | 526 | `k88b2[0]` 526 |
   | `pbs-live-back-9a41` | `0x9a41` | 0 | 0 | 0 | `k9a41[0]` 0 |
   | `pbs-live-back-1df1` | `0x1df1` | 0 | 0 | 1 | `k1df1[0]` 1 |

   34. `OBSERVED-EMU` `p-a-save-store-compare` and `p-b-save-store-compare` are the store comparisons inside the session checks. `log.jsonl` line 645 `p-a-save-session-checks` and line 948 `p-b-save-session-checks` both have `pass` true and `problems` `[]`.

   `INFERRED` Byte offsets were computed by the correction command from `nvram-p-a-save.json` and `nvram-p-b-save.json` against `nvram-p-k2-save.json`, using `pas-presave` cells and `pbs-presave` cells to locate the key image. The offset list is that command's computation (`INFERRED`). `E` is 196608 bytes in each document and the buffers are equal, so `E` has no differing offset. `M` is 262144 bytes in each document. The 32-byte key image occurs once, at offset 1446, in both candidates. `M` differing bytes, candidate then K2:

   Profile A, 28 bytes. Header: offset 2 is 188 vs 25, offset 3 is 178 vs 26, offset 4 is 3 vs 2. Unnamed-cell bytes, each versus K2 0: 1446=15, 1447=167, 1448=3, 1449=34, 1450=2, 1451=64, 1452=146, 1453=204, 1454=56, 1455=72, 1458=68, 1459=68, 1460=68, 1461=68, 1462=36, 1463=73, 1464=34, 1465=34, 1466=6, 1467=2, 1468=4, 1469=28, 1474=4, 1475=55, 1476=162. Those bytes are the 13 unnamed words `[42767,8707,16386,52370,18488,17476,17476,18724,8738,518,7172,14084,162]` against K2 0. Named indexes 5, 12, and 13 contribute no differing byte.

   Profile B, 25 bytes. Header: offset 2 is 122 vs 25, offset 3 is 193 vs 26. Offset 4 is 2 in both documents. Unnamed-cell bytes, each versus K2 0: 1446=15, 1447=167, 1448=3, 1449=38, 1450=2, 1451=160, 1452=3, 1453=7, 1454=57, 1455=72, 1458=68, 1459=68, 1460=68, 1461=68, 1462=36, 1463=73, 1464=34, 1465=34, 1466=14, 1468=2, 1469=116, 1475=52, 1476=113. Those bytes are the 13 unnamed words `[42767,9731,40962,1795,18489,17476,17476,18724,8738,14,29698,13312,113]` against K2 0. Word 10's high byte and word 14's low byte are 0 in both documents (offsets 1467 and 1474). Named indexes 5, 12, and 13 contribute no differing byte.

   35. `OBSERVED-EMU` C1 witness `work["163"]` on `p-a-open`: `pao-c1-v1` 5, `pao-c1-v2` 10, `pao-c1-recall-ok` 5. `pao-c1-v1`, `pao-c1-mode`, `pao-c1-assign-ok`, `pao-c1-after-assign`, `pao-c1-v2`, `pao-c1-recall-ok`, `pao-c1-after-recall`, and `pao-c1-home` keep `cells5b82` and `mirror71` equal to `pas-presave` (finding 28).

7. **Evidence for each claim:** The claim numbers above cite `work/out/t15r11-*/` and `work/out/t15r11-*.launch/exit.json` as named in each claim, including identity `log.jsonl` lines, `complete.json`, `identity.seal.json`, `inventory.jsonl` line 712, `session-p-a-save.jsonl` line 29, `session-p-b-save.jsonl` line 45, and `session-p-art.jsonl` line 11. File hashes are in `work/evidence-manifest.json`. The inferred claim cites `work/harness/exec_v22.mjs` lines 343–351. Findings 28–35 cite the `identity.json` keys, session jsonl lines, and NVRAM documents named in those findings. The profile-field decode and the `E`/`M` byte offsets are the correction commands in §12.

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

9. **New versus previously established:** These claims are new for run 11 (`t15r11-*`). They are emulator observations of these seven processes. They do not speak about a stock camera. Relative to run 10, which stopped on `p-art-session-checks`, this process records that rule as a boundary with `namedChanged: false` and `values: [[3200,3200,3200]]`, and the session-checks row passes. `run4-regression` ran and passed. Proof, the four display processes, and persist ran and passed against the sealed identity. Findings 28–35 add the observed persistence values from that same run-11 evidence.

10. **Remaining uncertainties.** Passing persistence rows omit the profile, mirror, and cell arrays; those values are in the log as relation-source names, except the cell arrays cited from the session hooks. The store-comparison rows do not contain a byte diff. The control trace's named cells are the single recorded value `[3200,3200,3200]`. The log refresh `calls` counts and the `completion.recorder` `calls` counts are different fields with different numbers; both are reported above. Findings 28–35 record the mirror, cells, live slots, reset witness, corruption result, B restoration values, and the computed NVRAM byte differences. The log rows still carry the relation-source names reported in findings 7–25.

11. **Recommended next actions.** The seven authorized processes completed with `valid: true`. The named-cell non-vacuity observation remains the recorded boundary from `decision-owner-art.md`.

12. **Deviations from the brief:** The seven commands in §2 were each started once, in order, and all exited 0. After they exited, one `node26 -e` command recomputed sha256 for the evidence files, counted log rows, recomputed the two input hashes and the freeze hash, and wrote `work/evidence-manifest.json`. No helper file was left behind. No other tag was started.

   Correction round (brief §4): run 11 was left in place. The added commands are read-only `node26 -e` from the workspace root. `brief.md` on disk hashes to `0be5c853395e4abf89f0b9369ee5bd187ac46a8a209c6698a435ae7ff3522397` (11856 bytes). The manifest previously recorded `af830154b9a0e9976ba6411f002f21e6f11e05091e8b4a0c2b691698f7ec0916` (9364 bytes). `TASK.md`, `templates/result.md`, and `work/freeze/freeze_v1.json` match the hashes already in the manifest. The same command strings are the correction entries in `work/evidence-manifest.json`.

   1. Exit code 1. The shell removed the double quotes before Node evaluated the script, so this command read no evidence.

   ```
   node26 -e @'
   const fs = require("fs");
   const crypto = require("crypto");
   const id = JSON.parse(fs.readFileSync("work/out/t15r11-identity/identity.json","utf8"));
   const plan = id.planSha;
   const st = id.rows[plan + ":p-a-save:pas-presave"].after;
   const sha = (p) => { const b = fs.readFileSync(p); return crypto.createHash("sha256").update(b).digest("hex") + " " + b.length; };
   console.log("TOP", JSON.stringify(Object.keys(id)));
   console.log("PLAN", plan);
   console.log("NROWS", Object.keys(id.rows).length);
   console.log("AFTER_KEYS", JSON.stringify(Object.keys(st)));
   console.log("SLOT0", JSON.stringify(st.slots && st.slots[0]), "nslots", st.slots && st.slots.length);
   console.log("SIZE_N", st.sizeRecord && st.sizeRecord.length, "MIRROR_N", st.mirror71 && st.mirror71.length, "CELLS_N", st.cells5b82 && st.cells5b82.length);
   console.log("WORK", JSON.stringify(st.work));
   console.log("PERSIST", JSON.stringify(st.persist));
   console.log("HALF_KEYS", st.half ? Object.keys(st.half) : null);
   console.log("HASH brief", sha("brief.md"));
   console.log("HASH TASK", sha("TASK.md"));
   console.log("HASH template", sha("templates/result.md"));
   console.log("HASH freeze", sha("work/freeze/freeze_v1.json"));
   '@
   ```

   2. Exit code 0. State-field shape and the source hashes.

   ```
   node26 -e "const fs = require('fs'); const crypto = require('crypto'); const id = JSON.parse(fs.readFileSync('work/out/t15r11-identity/identity.json','utf8')); const plan = id.planSha; const st = id.rows[plan + ':p-a-save:pas-presave'].after; const sha = (p) => { const b = fs.readFileSync(p); return crypto.createHash('sha256').update(b).digest('hex') + ' ' + b.length; }; console.log('PLAN', plan); console.log('NROWS', Object.keys(id.rows).length); console.log('AFTER_KEYS', Object.keys(st).join(',')); console.log('SLOT0', JSON.stringify(st.slots[0]), 'n', st.slots.length); console.log('SIZE_N', st.sizeRecord.length, 'MIRROR_N', st.mirror71.length, 'CELLS_N', st.cells5b82.length); console.log('WORK', JSON.stringify(st.work)); console.log('PERSIST', JSON.stringify(st.persist)); console.log('HALF', st.half ? Object.keys(st.half).join(',') : 'none'); console.log('HASH brief', sha('brief.md')); console.log('HASH TASK', sha('TASK.md')); console.log('HASH template', sha('templates/result.md')); console.log('HASH freeze', sha('work/freeze/freeze_v1.json'));"
   ```

   3. Exit code 0. Sealed identity values for findings 28–33 and 35, including the live-slot comparison and the profile-field decode.

   ```
   node26 -e "const fs = require('fs'); const dir = 'work/out/t15r11-identity'; const id = JSON.parse(fs.readFileSync(dir + '/identity.json','utf8')); const plan = id.planSha; const R = (s,o) => { const k = plan + ':' + s + ':' + o; const row = id.rows[k]; if (!row) throw new Error('missing ' + k); return row; }; const same = (a,b) => JSON.stringify(a) === JSON.stringify(b); function u16at(m,o){ return m[o] | (m[o+1] << 8); } function profileOf(m){ const pos = (bank) => u16at(m, 0x0a + 2 * bank); return { zone: { landscape: m[0], exif6: m[4], exif8: m[2] }, size: m[8], position: { landscape: pos(0), exif6: pos(4), exif8: pos(2) }, dim: m.slice(0x16, 0x20), step: m.slice(0x37, 0x3f), kind: m[0x20], priority: m[0x3f], aux90d1: m[0x24], current: u16at(m, 0x22) }; } function brief(st){ return { cells: st.cells5b82, mirror71: st.mirror71, profile: st.mirror71 ? profileOf(st.mirror71) : null, work: st.work, persist: st.persist, screen: st.screen, poseWord: st.poseWord, flag: st.flag, owner: st.owner, subject: st.subject, target: st.target, halfTarget: st.halfTarget, edge: st.edge, readBank: st.readBank, mirrorN: st.mirror && st.mirror.length, mirrorEq71: same(st.mirror, st.mirror71), savesN: Array.isArray(st.saves) ? st.saves.length : st.saves }; } const ops = [['p-a-save','pas-presave'],['p-a-save','pas-live'],['p-b-save','pbs-live'],['p-k2-save','pk2-presave'],['p-a-open','pao-load'],['p-b-open','pbo-load'],['p-a-reopen','par-load'],['p-a-open','pao-rs-home'],['p-a-open','pao-rs-row'],['p-a-open','pao-rs-yes'],['p-a-open','pao-rs-back'],['p-fresh','pfr-load'],['p-corrupt','pco-flip'],['p-b-save','pbs-presave'],['p-b-save','pbs-restored'],['p-corrupt-open','pcx-load'],['p-corrupt-open','pcx-l-af-down'],['p-fresh','pfr-l-af-down'],['p-a-open','pao-c1-v1'],['p-a-open','pao-c1-v2'],['p-a-open','pao-c1-recall-ok'],['p-a-open','pao-c1-after-assign'],['p-a-open','pao-c1-after-recall'],['p-a-open','pao-c1-home']]; for (const [s,o] of ops) { const row = R(s,o); console.log('OP', s, o); console.log(' AFTER', JSON.stringify(brief(row.after))); if (o === 'pco-flip' || o.indexOf('live-back') >= 0 || o === 'pao-rs-row' || o === 'pao-rs-yes') console.log(' BEFORE', JSON.stringify(brief(row.before))); } const pk = R('p-k2-save','pk2-presave').after; const pas = R('p-a-save','pas-live').after; const pbs = R('p-b-save','pbs-live').after; console.log('LIVE_EQ slots pas', same(pas.slots, pk.slots), 'pbs', same(pbs.slots, pk.slots)); console.log('LIVE_EQ size pas', same(pas.sizeRecord, pk.sizeRecord), 'pbs', same(pbs.sizeRecord, pk.sizeRecord)); console.log('LIVE_EQ half pas', same(pas.half, pk.half), 'pbs', same(pbs.half, pk.half)); console.log('SIZE', JSON.stringify(pk.sizeRecord)); console.log('SLOTS', JSON.stringify(pk.slots)); console.log('HALF_PK2', JSON.stringify(pk.half)); console.log('HALF_PAS_LIVE', JSON.stringify(pas.half)); console.log('HALF_PBS_LIVE', JSON.stringify(pbs.half)); const pres = R('p-a-save','pas-presave').after; const pao = R('p-a-open','pao-load').after; const par = R('p-a-reopen','par-load').after; const pbsp = R('p-b-save','pbs-presave').after; const pbo = R('p-b-open','pbo-load').after; const pbsr = R('p-b-save','pbs-restored').after; console.log('LOAD_EQ pao cells', same(pao.cells5b82, pres.cells5b82), 'mirror', same(pao.mirror71, pres.mirror71)); console.log('LOAD_EQ par cells', same(par.cells5b82, pres.cells5b82), 'mirror', same(par.mirror71, pres.mirror71)); console.log('LOAD_EQ pbo cells', same(pbo.cells5b82, pbsp.cells5b82), 'mirror', same(pbo.mirror71, pbsp.mirror71)); console.log('REST_EQ cells', same(pbsr.cells5b82, pbsp.cells5b82), 'mirror', same(pbsr.mirror71, pbsp.mirror71)); const home = R('p-a-open','pao-rs-home').after; const rsrow = R('p-a-open','pao-rs-row').after; const rsyes = R('p-a-open','pao-rs-yes').after; const rsback = R('p-a-open','pao-rs-back').after; const fresh = R('p-fresh','pfr-load').after; console.log('RESET work home', home.work['163'], 'row', rsrow.work['163'], 'yes', rsyes.work['163'], 'back', rsback.work['163'], 'fresh', fresh.work['163']); console.log('RESET cells row', same(rsrow.cells5b82, home.cells5b82), 'yes', same(rsyes.cells5b82, home.cells5b82), 'back', same(rsback.cells5b82, home.cells5b82)); console.log('RESET mirror row', same(rsrow.mirror71, home.mirror71), 'yes', same(rsyes.mirror71, home.mirror71), 'back', same(rsback.mirror71, home.mirror71)); const v1 = R('p-a-open','pao-c1-v1').after; const c1ops = ['pao-c1-v1','pao-c1-v2','pao-c1-recall-ok','pao-c1-after-assign','pao-c1-after-recall','pao-c1-home','pao-c1-mode','pao-c1-assign-ok']; for (const o of c1ops) { const a = R('p-a-open', o).after; console.log('C1', o, 'w', a.work && a.work['163'], 'cells', same(a.cells5b82, v1.cells5b82), 'mirror', same(a.mirror71, v1.mirror71)); } const backs = [['pbs-live-back-99a1', 0x99a1, 0, 'k99a1', 0], ['pbs-live-back-84d1', 0x84d1, 0, 'k84d1', 0], ['pbs-live-back-1dd1', 0x1dd1, 0, 'k1dd1', 0], ['pbs-live-back-1dd1#2', 0x1dd1, 1, 'k1dd1', 1], ['pbs-live-back-88b2', 0x88b2, 0, 'k88b2', 0], ['pbs-live-back-5962', 0x5962, 0, 'k88b2', 0], ['pbs-live-back-9a41', 0x9a41, 0, 'k9a41', 0], ['pbs-live-back-1df1', 0x1df1, 0, 'k1df1', 0]]; for (const [op, key, index, cell, ix] of backs) { const row = R('p-b-save', op); const find = (st) => st.slots.find((x) => x.key === key && x.index === index); const b = find(row.before); const a = find(row.after); const changed = row.before.slots.filter((s,i) => !same(s, row.after.slots[i])).map((s) => s.key.toString(16) + ':' + s.index); console.log('BACK', op, 'before', JSON.stringify(b), 'after', JSON.stringify(a), 'src', pk.half[cell][ix], 'slotChanges', changed.join(','), 'cellsSame', same(row.before.cells5b82, row.after.cells5b82), 'mirrorSame', same(row.before.mirror71, row.after.mirror71)); } const flip = R('p-corrupt','pco-flip'); console.log('FLIP_BEFORE', JSON.stringify(flip.before.cells5b82)); console.log('FLIP_AFTER', JSON.stringify(flip.after.cells5b82)); console.log('FLIP_NAMED', JSON.stringify({ b: [5,12,13].map((i)=>flip.before.cells5b82[i]), a: [5,12,13].map((i)=>flip.after.cells5b82[i]) })); const pcx = R('p-corrupt-open','pcx-load').after; console.log('PCX_MIRROR_FF', pcx.mirror71.every((v) => v === 255), 'cells', JSON.stringify(pcx.cells5b82)); const pcxp = R('p-corrupt-open','pcx-l-af-down').after; const pfrp = R('p-fresh','pfr-l-af-down').after; console.log('FALLBACK pcx', JSON.stringify({target: pcxp.target, half: pcxp.halfTarget, owner: pcxp.owner, edge: pcxp.edge})); console.log('FALLBACK pfr', JSON.stringify({target: pfrp.target, half: pfrp.halfTarget, owner: pfrp.owner, edge: pfrp.edge})); console.log('FALLBACK_EQ target', same(pcxp.target, pfrp.target), 'half', same(pcxp.halfTarget, pfrp.halfTarget), 'owner', pcxp.owner === pfrp.owner);"
   ```

   4. Exit code 0. NVRAM `E` and `M` byte differences, hook line numbers, and the session-check rows. This is the command cited by finding 34.

   ```
   node26 -e "const fs = require('fs'); const dir = 'work/out/t15r11-identity'; const id = JSON.parse(fs.readFileSync(dir + '/identity.json','utf8')); const plan = id.planSha; const R = (s,o) => id.rows[plan + ':' + s + ':' + o]; const same = (a,b) => JSON.stringify(a) === JSON.stringify(b); const pres = R('p-a-save','pas-presave').after; const pbsp = R('p-b-save','pbs-presave').after; const v1 = R('p-a-open','pao-c1-v1').after; const home = R('p-a-open','pao-rs-home').after; const live = R('p-b-save','pbs-live').after; console.log('PBS_PRE_EQ_LIVE cells', same(pbsp.cells5b82, live.cells5b82), 'mirror', same(pbsp.mirror71, live.mirror71)); console.log('C1_VS_A cells', same(v1.cells5b82, pres.cells5b82), 'mirror', same(v1.mirror71, pres.mirror71)); console.log('HOME_VS_A cells', same(home.cells5b82, pres.cells5b82), 'mirror', same(home.mirror71, pres.mirror71)); console.log('MIRROR55_A', JSON.stringify(pres.mirror)); console.log('MIRROR55_B', JSON.stringify(pbsp.mirror)); function loadNv(name){ const o = JSON.parse(fs.readFileSync(dir + '/nvram-' + name + '.json','utf8')); return { keys: Object.keys(o), E: Buffer.from(o.E, 'base64'), M: Buffer.from(o.M, 'base64') }; } const k2 = loadNv('p-k2-save'); const a = loadNv('p-a-save'); const b = loadNv('p-b-save'); console.log('NV_KEYS', a.keys.join(',')); console.log('LEN E', a.E.length, b.E.length, k2.E.length, 'M', a.M.length, b.M.length, k2.M.length); console.log('E_EQ a', a.E.equals(k2.E), 'b', b.E.equals(k2.E)); function diffs(c, k){ const out = []; const n = Math.max(c.length, k.length); for (let i = 0; i < n; i++){ const cv = i < c.length ? c[i] : null; const kv = i < k.length ? k[i] : null; if (cv !== kv) out.push([i, cv, kv]); } return out; } console.log('E_DIFFS_A', JSON.stringify(diffs(a.E, k2.E))); console.log('E_DIFFS_B', JSON.stringify(diffs(b.E, k2.E))); const UNNAMED = [0,1,2,3,4,6,7,8,9,10,11,14,15]; function locate(doc, cells){ const pat = Buffer.alloc(32); cells.forEach((v,i) => pat.writeUInt16LE(v & 0xffff, i*2)); const bases = []; for (let from = 0;;){ const at = doc.M.indexOf(pat, from); if (at < 0) break; bases.push(at); from = at + 2; } return bases; } const baseA = locate(a, pres.cells5b82); const baseB = locate(b, pbsp.cells5b82); console.log('BASES', JSON.stringify({a: baseA, b: baseB})); function classify(base, off){ if (off === 2 || off === 3 || off === 4) return 'header-2-4'; for (const i of UNNAMED){ if (off === base + i*2 || off === base + i*2 + 1) return 'unnamed-cell-' + i; } return 'other'; } function report(tag, cand, cells, bases){ const d = diffs(cand.M, k2.M); const base = bases[0]; console.log(tag, 'M_DIFF_COUNT', d.length); console.log(tag, 'M_DIFFS', JSON.stringify(d.map(([i,cv,kv]) => ({off:i, cand:cv, k2:kv, class: bases.length===1 ? classify(base, i) : 'noloc'})))); if (bases.length === 1){ const words = []; for (let i = 0; i < 16; i++){ const cw = cand.M.readUInt16LE(base + i*2); const kw = k2.M.readUInt16LE(base + i*2); if (cw !== kw) words.push({i, cand:cw, k2:kw, unnamed: UNNAMED.indexOf(i) >= 0}); } console.log(tag, 'WORD_DIFFS', JSON.stringify(words)); console.log(tag, 'HDR', JSON.stringify({cand: [...cand.M.subarray(0,8)], k2: [...k2.M.subarray(0,8)]})); } } report('A', a, pres.cells5b82, baseA); report('B', b, pbsp.cells5b82, baseB); function scan(file){ const lines = fs.readFileSync(dir + '/' + file,'utf8').split(/\n/); lines.forEach((line, i) => { if (!line) return; let o; try { o = JSON.parse(line); } catch (e) { return; } const step = o.step || ''; if (step === 'afon-load' || step === 'afon-store' || String(step).indexOf('flip') >= 0 || (o.hook && String(o.hook).indexOf('flip') >= 0)) { console.log('HOOK', file, i+1, step, 'decoded', o.decoded, 'why', o.why, 'cells', JSON.stringify(o.cells || o.after || null)); } }); } ['session-p-a-save.jsonl','session-p-a-open.jsonl','session-p-a-reopen.jsonl','session-p-b-save.jsonl','session-p-b-open.jsonl','session-p-corrupt.jsonl','session-p-corrupt-open.jsonl','session-p-fresh.jsonl'].forEach(scan); const log = fs.readFileSync(dir + '/log.jsonl','utf8').split(/\n/); log.forEach((line, i) => { if (!line) return; if (line.indexOf('p-a-save-session-checks') >= 0 || line.indexOf('p-b-save-session-checks') >= 0) { const o = JSON.parse(line); console.log('LOG', i+1, o.id, o.pass, JSON.stringify(o.problems), JSON.stringify(o.nvram)); } });"
   ```

   5. Exit code 0. Confirmed `pbs-presave` `persist.lastRecord` equals `pbs-live` and `pbs-restored`, and `pas-presave` `persist` equals `pas-live`.

   ```
   node26 -e "const fs = require('fs'); const id = JSON.parse(fs.readFileSync('work/out/t15r11-identity/identity.json','utf8')); const plan = id.planSha; const R = (s,o) => id.rows[plan+':'+s+':'+o].after; const a = R('p-b-save','pbs-presave'); const b = R('p-b-save','pbs-live'); const c = R('p-b-save','pbs-restored'); console.log('PRE', JSON.stringify(a.persist)); console.log('LIVE_EQ', JSON.stringify(a.persist)===JSON.stringify(b.persist)); console.log('REST_EQ', JSON.stringify(a.persist)===JSON.stringify(c.persist)); console.log('A_PRE_PERSIST', JSON.stringify(R('p-a-save','pas-presave').persist)); console.log('A_LIVE_EQ', JSON.stringify(R('p-a-save','pas-presave').persist)===JSON.stringify(R('p-a-save','pas-live').persist));"
   ```

   6. Exit code 0. Parsed `work/evidence-manifest.json` after the correction entries were written: 12 commands, brief sha256 `0be5c853395e4abf89f0b9369ee5bd187ac46a8a209c6698a435ae7ff3522397`, brief bytes 11856.

   ```
   node26 -e "const fs = require('fs'); const j = JSON.parse(fs.readFileSync('work/evidence-manifest.json','utf8')); console.log('ok', j.commands.length, j.brief_sha256, j.sources[0].bytes); const c = j.commands.slice(7); c.forEach((x,i) => console.log('CMD', i, 'exit', x.exit_code, 'len', x.command.length, 'hasNL', x.command.includes('\n'), 'split', x.command.includes('split(/'), x.command.includes('split(/\\n/'), x.command.includes('split(/\n/)')));"
   ```

   7. Exit code 0. Printed the parsed manifest command count (13) and the text of the last command, confirming the JSON command strings round-trip.

   ```
   node26 -e "const fs = require('fs'); const j = JSON.parse(fs.readFileSync('work/evidence-manifest.json','utf8')); console.log('commands', j.commands.length); console.log(j.commands[j.commands.length-1].command);"
   ```
