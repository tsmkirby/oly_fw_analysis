# T17 result

1. **Task identifier and brief version used:** T17-custom-zones-and-step, brief version 2026-11-30, including section 4. Section 0 governed both rounds. This file is the correction after review `run-20261130-050549-review` (REJECT). Run 1 records under `work/out/cmd/`, `work/out/01-stock/` through `work/out/04-reopen/` stay as they were. Corrected measurements are under `work/out/r2/`.

2. **Research baseline used:** `brief.md` (section 4 included); `TASK.md`; `templates/result.md`; the review above, section 8; `ref/tasks/T15n-editor-5871-source/decision.md` and run `run-20261129-051350` (`work/out/source.md`, `work/scripts/static.mjs`, `work/scripts/trace.mjs`); `ref/tasks/T15m-custom-editor-move/decision.md`; `ref/tasks/T15-afon-persistence-stage/decision-close.md`; `ref/tasks/T15c-afon-editor-cursor-cells/decision.md` (“The fix decided”); `ref/tasks/T8d-afon-target-record-reconcile/decision.md` (“Accepted”); `ref/tasks/T3m-afon-editor-state-leak/run-20261119-112342/work/out/design.md` (“Exit handling”); run-11 harness `plan_v15.mjs`, `afon_hooks_v14.mjs`, `codec_v3.mjs`, `real_v24.mjs`, `session_v5.mjs`, `gate_v16.mjs`, `state_v1.mjs`; `ref/analysis/button-af/FEATURE-SPEC.md` items 2 and 3; `ref/analysis/review/setting-name-candidates.json`. Item 3’s C1–C4 are custom shooting modes, a different setting from these AF zones. Input hashes were recomputed by the session before each start and match the dry-import print: main `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, resource `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. Ghidra was not opened. The bank-7 map is the decoded-image walk in `work/out/static-map.json`.

3. **Work performed:**
   - Run 1, kept: dry `cmd /c work\out\cmd\run-00.cmd`; counted starts `run-01.cmd` through `run-04.cmd` (`node26 work\scripts\zones.mjs`). Four counted starts. Cap was eight. Run 1 starts 00 and 01 keep their malformed `LASTEXITCODE` lines.
   - Correction dry import, not a process start: `cmd /c work\out\r2\cmd\run-00.cmd` runs `node26 work/scripts/r2.mjs --dry 00`. `work/out/r2/cmd/00-exit.txt` is `LASTEXITCODE=0`. It does not call `runZone`.
   - Correction process start 1 of 6: `cmd /c work\out\r2\cmd\run-01.cmd` runs `node26 work/scripts/r2.mjs stock 01`. Exit 0. The menu search did not read screen text, so no custom zone was enabled. Counted. Kept. Not the stock control.
   - Process start 2 of 6, stock control: `cmd /c work\out\r2\cmd\run-05.cmd` runs `node26 work/scripts/r2.mjs stock 05`. Exit 0.
   - Process start 3 of 6: `cmd /c work\out\r2\cmd\run-02.cmd` runs `node26 work/scripts/r2.mjs save 02`. Exit 1. C1–C3 saved. C4 faulted on `c9-s1-down`.
   - Process start 4 of 6: `cmd /c work\out\r2\cmd\run-06.cmd` runs `node26 work/scripts/r2.mjs tail 06`. Exit 0. C4 record, then the C3 step trial.
   - Process start 5 of 6: `cmd /c work\out\r2\cmd\run-03.cmd` runs `node26 work/scripts/r2.mjs size 03`. Exit 0. Stock C3 size edit.
   - Process start 6 of 6: `cmd /c work\out\r2\cmd\run-04.cmd` runs `node26 work/scripts/r2.mjs reopen 04`. Exit 0. One process, four session opens: C1, C2, C4, then C3 from the post-size save.
   - Six process starts. Nine session opens. One dry import. Ledger: `work/out/r2/cmd/ledger.md`. `OM_EMU_NVRAM=off` and `OM_EMU_MODEL=E147` are set inside the script. The checkout argument is `om-emu`. `node26` is invoked by name.
   - Offline decode, not a process start: `node26 work/scripts/digest.mjs`.

4. **Files examined:** the brief including section 4, the template, the review, the decisions and harness files named above, `FEATURE-SPEC.md`, `setting-name-candidates.json`, and the decoded image through the bank-7 walk. No disassembly session. Addresses cited are the live and ROM addresses in `work/out/static-map.json` and the setter and getter return addresses in the passthrough logs.

5. **Files created:** run 1 files listed in the previous result, plus `work/scripts/r2.mjs`, `work/scripts/digest.mjs`, `work/scripts/manifest.mjs`, `work/out/r2/` (ledger, launchers, raw captures, stock, save, tail, size, four reopens, NVRAM checkpoints, `setup-writes.md`), and this file. `work/out/zones.md` was updated in place. The manifest lists every file under `work/` except itself.

6. **Findings:**
   1. `STATIC` `0x5871` is one bank-7 key, count 2, width 1, live `0x62920be4`. It is one shared step.
   2. `STATIC` C1–C4 zone values are 6, 7, 8, 9 in `0x99a1` and `0x90d1` index 0. Sizes are `0x1dd1` indices 2/3, 4/5, 6/7, 8/9. Availability is `0x5a11` indices 5, 6, 7, 8. Per-zone steps in the custom table are `0x1de1` indices 0–7.
   3. `OBSERVED-EMU` Each availability OK sets one of those four indices, through setter `0x60063431`, return `0x604193c7`. Index 5 alone does not enable C2–C4.
   4. `OBSERVED-EMU` With the four bits off, the dial never reaches zones 6–9. With them on, the order is 2, 3, 5, 10, 6, 7, 8, 9.
   5. `OBSERVED-EMU` Only the dial that first reaches C1 writes `0x5871` to `1,1` (index 1 then index 0, return `0x604193c7`). C2, C3, and C4 do not write it again.
   6. `OBSERVED-EMU` At step `1,1`, stock C1 moves live position 58→19→58 vertically and 58→57→58 horizontally. C2, C3, and C4 are already at 19, so Up stays 19, then Down 19→58, Left 58→57, Right 57→58. The vertical quantum is 39. The horizontal quantum is 1. In the r2 stock control, C3 is still zone 8 at confirm, before and after, position 58, kind 7.
   7. `STATIC` Codec v3 can store zones 6, 7, 8, and 9 in each of the three pose banks, all ten dim bytes, and all eight `0x1de1` step bytes. The record has no availability field and no `0x5871` field.
   8. `STATIC` The hook mirrors the layout keys and passes `0x5a11` through. `0x5871` is absent from the layout, so it passes through.
   9. `OBSERVED-EMU` In the AF-ON editor at step `1,1` the mirror zone becomes 6, 7, 8, then 9, and the mirror position moves by the same 39 and 1 as stock. Live `0x99a1` stays 2 and the live position stays 526.
   10. `OBSERVED-EMU` Each stored record decodes to landscape zone 6, 7, 8, or 9 with position 58, kind 7, dim all 3s, and step all 1s. The AF-down writer bytes, decimal, are 58, 0, 7, 0, 3, 0, 3, 0, 0, 0 for all four: position 58, kind 7, dimensions 3 and 3. The live zone byte stays 2.
   11. `OBSERVED-EMU` Run 1’s second session loaded the last stored record of that run (zone 7, position 643). The writer emitted 131, 2, 7, 0, 3, 0, 3, 0, 0, 0, which is position 643, kind 7, size 3. Live zone stayed 8.
   12. `OBSERVED-EMU` The run-1 trial file records editor zone 7, which is C2. The r2 trial `c3-step-3-3` records editor zone 8 (C3), shooting zone 6 (C1), and live step `3,3` after one labelled write of both `0x5871` bytes. Vertical moves change the mirror by 117. Horizontal moves change it by 3. Stored `0x1de1` stays eight 1s.
   13. `OBSERVED-EMU` On that C3 Up the samples show mirror position 19 and live position 643 before the key, and mirror position 526 after it. 526 equals 643 minus 117. On that key, `0x5962[0]` returned 19, 19, 19, then 526, all back at `0x6041a202`. `0x8b54[1338]` was read via passthrough at `0x6041a202` and the return value was not captured. No getter on that key returned 643. The read that supplied the starting position is unidentified.
   14. `OBSERVED-EMU` The stock C3 size editor stays on menu state `0x0b02`. OK wrote `0x1dd1[6]=19` and `[7]=27`, return `0x604193c7`. The other dim bytes stayed 3. The stored AF-ON record is the same before and after: zone 8, position 58, dim all 3s. The next AF-ON press, loaded from that save, still publishes 58, 0, 7, 0, 3, 0, 3, 0, 0, 0. Live `0x1dd1[6]` and `[7]` in that later session are 19 and 27.
   15. `INFERRED` The step the editor moves by is the live `0x5871` pair. The profile stores `0x1de1`. Selecting C1 in the AF-ON editor writes live `0x5871` from `3,3` to `1,1`, and after editor exit the pair is still `1,1`. Stock’s first arrival on C1 writes the same pair. Availability is the live `0x5a11` row. The profile stores the position, and the AF-ON press publishes that stored position. Claim 13 leaves the C3 Up’s starting read open.
   16. `OBSERVED-EMU` A later session for each of C1, C2, C4, and post-size C3 loads that zone’s own record (zones 6, 7, 9, and 8; position 58; kind 7; dim all 3s). AF-down is 58, 0, 7, 0, 3, 0, 3, 0, 0, 0 for all four. Release for C1, C2, and C4 is 14, 2, 3, 0, 3, 0, 3, 0, 0, 0 (position 526, kind 3, dimensions 3 and 3). C3’s S1 and its release are 58, 0, 3, 0, 3, 0, 3, 0, 0, 0 (position 58, kind 3, dimensions 3 and 3). Live zone stays 2. Stock at confirm, same zone, is position 58, kind 7, dimensions 3 and 3. The writer fields that match stock are position, kind, and dimensions. The 10 bytes have no zone id. After the size edit, C3’s writer dimensions match the stored 3 and 3, while the live custom size is 19 by 27.

7. **Evidence for each claim:**
   1. `work/out/static-map.json` registration `0x5871`, count 2, live `0x62920be4`, ROM `0x600e571c`.
   2. Same file, UI rows 1653–1674 and the `0x99a1` / `0x90d1` registrations. Codec zone list: `codec_v3.mjs` line 21. Names: `setting-name-candidates.json`.
   3. `work/out/02-stock/setters.json` ops `en-C1-ok-down` through `en-C4-ok-down`, and the same path in `work/out/r2/05-stock/setters.json`.
   4. Run 1 start 01 stdout dial cycle, and r2 `work/out/r2/05-stock` sweep through zone 9.
   5. `work/out/r2/05-stock/setters.json` `sel-4-dial` writes `0x5871` index 1 then index 0, both value 1, back `0x604193c7`. No later `0x5871` setter in that file. Run 1 start 02 has the same single pair.
   6. `work/out/r2/05-stock/zones.json` move blocks for keys `6`, `7`, `8`, `9`. Key `8` has `stillSelected` true and `confirmZone` before 8, after 8, with `beforeConfirm` and `afterConfirm` position 58 and kind 7. Run 1 start 02 measured the same distances, and its later sub-dial on C3 wrote the zone to 7.
   7. `codec_v3.mjs` lines 21, 49–52, and 133–156.
   8. `afon_hooks_v14.mjs` lines 81–95 and `profileOf` at lines 103–116.
   9. `work/out/r2/02-save/zones.json` move blocks for keys `6`, `7`, `8`, and `work/out/r2/06-tail/zones.json` key `9`. Live zone 2 and live position 526 during those moves. Run 1 `work/out/03-cand/zones.json` matches.
   10. `work/out/r2/nvram/c1.record.json` through `c4.record.json`, decoded by `codec_v3.mjs`. AF-down bytes: `work/out/r2/02-save` for C1–C3 and `work/out/r2/04-reopen-c1` through `04-reopen-c4` `extra.json` `afterAfDown.consumer.bytes`.
   11. `work/out/04-reopen/reopen.json` and the writer row in `work/out/cmd/04-stdout.txt`.
   12. Run 1: `work/out/03-cand/trial-write.json` editor zone 7. R2: `work/out/r2/06-tail/trial-write.json` label `c3-step-3-3`, `landedEditorZone` 8, `shooting.zoneLive` 6, `moves.up` mirror 19→526, `moves.down` 526→643, `moves.left` 643→640, `moves.right` 640→643. `entered.step1de1` is eight 1s.
   13. Same trial file, `moves.up.before` (`mirrorPos` 19, `pos` 643, `work1338` 19) and `moves.up.after` (`mirrorPos` 526). Getters: `work/out/r2/06-tail/getters.json` op `mm-trial-up-down`, entries n 33, 34, 36 (`0x5962[0]` ret 19) and n 40 (ret 526); n 37 is `0x8b54[1338]`, `via` passthrough, `ret` null. T15c `decision.md` lines 48–50 seeds cells 1338, 1646, and 1648 from the mirror positions at editor entry. Entry here has `work1338` 19, the mirror position.
   14. `work/out/r2/03-size/size.json` and `setters.json` op `sz-ok-down`, key `0x1dd1` indices 6 and 7, values 19 and 27, back `0x604193c7`. GUI `0x0b02` matches T3m `design.md` lines 12 and 21–28. Next press: `work/out/r2/04-reopen-c3/extra.json` `afterAfDown.consumer` and `loaded.dim`.
   15. Claims 5, 7, 8, 12, 13, and 16. AF-ON exit: `work/out/r2/02-save/zones.json` key `6` `afterExit.step5871` is `[1, 1]`, flag 0, and the only `0x5871` setters in `02-save/setters.json` are `sel-4-dial` n 192 and n 193. Boot step in `02-save/extra.json` is `[3, 3]`. Stock comparison is claim 5.
   16. `work/out/r2/04-reopen-c1/extra.json`, `04-reopen-c2/extra.json`, `04-reopen-c4/extra.json`, and `04-reopen-c3/extra.json`: `loaded.stored.record` decodes to zones 6, 7, 9, and 8; `afterAfDown.consumer.bytes`; `afterAfUp.consumer.bytes`; `afterS1.consumer.bytes`. Stock confirm fields: `work/out/r2/05-stock/zones.json` keys `6`, `7`, `8`, `9`. Writer scope: T8d `decision.md` lines 15–17, the writer does not read `0x99a1`.

8. **Tests and outcomes:**
   - Run 1 dry import and starts 02, 03, and 04: PASS on the points the review confirmed (claims 1, 2, 7, 8, and the shared step-1 distances). Run 1 start 01: BOUNDARY, checkboxes not enabled. Run 1 start 03 trial: BOUNDARY, editor zone 7. Run 1 size probe: BOUNDARY, `0x1dd1` unchanged.
   - R2 dry import: PASS. Registrations match and `runZone` is not called.
   - R2 start 01: BOUNDARY. Counted. Zones not selected.
   - R2 start 05: PASS. C1–C4 selected and moved at step `1,1`. C3 still selected through confirm.
   - R2 start 02: BOUNDARY. C1–C3 stored and pressed. C4 faulted before its press.
   - R2 start 06: PASS. C4 stored. C3 step trial at `3,3` reports both axes.
   - R2 start 03: PASS. Size editor on `0x0b02` changed `0x1dd1[6–7]` to 19 and 27. The stored record stayed the same.
   - R2 start 04: PASS. Four later sessions. Each AF-down publishes the stored position, kind, and dimensions. C3’s press stays 3 by 3 after the live size became 19 by 27.

9. **New versus previously established:**
   1. Confirms T15n: `0x5871` is one shared live step.
   2. Confirms the UI map used by T8d and T15n, on this image.
   3. New in run 1. Indices 6, 7, and 8 are separate enables. R2 start 05 repeats the four OKs.
   4. New in run 1 for the four-bit dial order. R2 start 05 repeats it.
   5. Confirms T15n: custom selection writes `1,1`. Later custom zones do not write the step again. R2 stock and the AF-ON editor both show a single pair, on `sel-4-dial`.
   6. Confirms T15m for C1 (58↔19 at step 1). R2 start 05 adds C2–C4 and the horizontal quantum of 1, and adds C3 held through confirm.
   7. Confirms codec v3. Zone 9 is in the domain. `0x5a11` and `0x5871` are absent from the record.
   8. Confirms `afon_hooks_v14` as shipped.
   9. New in run 1. R2 repeats it for C1–C3 in start 02 and C4 in start 06.
   10. New in run 1. R2 repeats the same writer bytes for all four zones, with C4’s press in the later session.
   11. Run 1 session. Confirms T15 persistence of the unnamed `0x5b82` cells, there for zone 7 and position 643.
   12. The run-1 file is C2. The r2 trial is C3 and confirms the T15n note that a different shooting step changes the AF-ON move, on both axes: 3 × 39 vertical and 3 × 1 horizontal.
   13. Corrects the run-1 position sentence. The samples are the before and after positions and the getter returns. The supplying read stays open. This leaves T15c’s seed of cell 1338 from the mirror in place: entry `work1338` is 19.
   14. Confirms T3m: the custom-size editor is menu `0x0b02` and OK commits. New: the stored record and the next press keep dimensions 3 and 3 after live indices 6 and 7 become 19 and 27.
   15. Corrects the run-1 inference. The step difference is live `0x5871`. The position is stored and published. The C1 selection write survives AF-ON exit, which stock also does on first arrival at C1.
   16. New sessions. Confirms the writer comparison on the fields the writer publishes. Confirms T8d: the payload has no zone id. C3 after the size edit is the case where live size and published size differ.

10. **Remaining uncertainties.** The read that supplied the starting position of the C3 step-`3,3` Up was not captured. `0x5962[0]` returned 19 and then 526. `0x8b54[1338]` was read and its return was not logged. No getter on that key returned 643. After the C3 size edit, S1 and the AF release publish position 58 and kind 3; the mechanism of that shooting record was not traced. EXIF 6 and EXIF 8 were not edited. A size change made while the AF-ON flag is 1 was not measured; the measured size edit is a stock edit after the profile had been saved.

11. **Recommended next actions.** Design choices, none taken here:
    - Store `0x5871` in the profile, or keep stepping by the live shooting step. Selecting C1 in the AF-ON editor writes that live pair from `3,3` to `1,1`, and the pair is still `1,1` after the editor exits. Stock writes the same pair on the dial that first reaches C1.
    - Keep the size captured when the AF-ON editor saves, or refresh it when a later stock size edit changes `0x1dd1`. The measured stock OK wrote 19 and 27 into indices 6 and 7. The stored record stayed all 3s, and the next press still published 3 and 3.
    - Keep the four availability bits as the live `0x5a11` row. The codec has no field for them.
    - The press publishes the stored position. The step-`3,3` Up’s starting read is still open, so that sample is not a basis for choosing a start position.

12. **Deviations from the brief.**
    - R2 start 01 is a counted process start that did not select the custom zones. Start 05 is the stock control. Start 01’s files are kept.
    - R2 start 02 faulted on C4’s S1 (`FirmwareError`, S-CPU3 ring, function `0x608418fe`). C4’s record was saved in start 06 without an in-session S1 or AF. Start 04’s C4 session is the AF-down and the release.
    - Six r2 process starts, the cap. Nine session opens. One dry import.
    - Run 1 starts 00 and 01 keep their malformed `LASTEXITCODE` lines. They were not edited. R2 exit files are `LASTEXITCODE=` plus the shell’s `ERRORLEVEL`.
    - Ghidra was not used. The key map is the decoded-image walk.
    - Stock sessions are `zoneK1eSession`: candidate image, T8 overlay, help, row label, hooks false. `afon_hooks_v14` is not installed. The only harness setup writes are `0x1db1[0]=1` and `0x1dc1[0]=1`, return `0xa2100007`, listed in `work/out/r2/setup-writes.md`. The size session’s boot repeats those two sets (`work/out/r2/03-size/setters.json`, caller `harness`, two rows; the other 85 setters are firmware). Later setters are firmware. The candidate sessions install `afon_hooks_v14` unchanged.
    - Start 02’s checkpoint JSON stores `decoded: null`. The record bytes are in those files and decode with `codec_v3.mjs`.
