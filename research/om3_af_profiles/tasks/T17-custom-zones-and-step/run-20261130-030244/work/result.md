# T17 result

1. **Task identifier and brief version used:** T17-custom-zones-and-step, brief version 2026-11-30. Section 0 of `brief.md` governed the run.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; `ref/tasks/T15n-editor-5871-source/decision.md` and run `run-20261129-051350` (`work/out/source.md`, `work/scripts/static.mjs`, `work/scripts/trace.mjs`); `ref/tasks/T15m-custom-editor-move/decision.md`; `ref/tasks/T15-afon-persistence-stage/decision-close.md`; run-11 harness `plan_v15.mjs`, `afon_hooks_v14.mjs`, `codec_v3.mjs`, `real_v24.mjs`, `session_v5.mjs`, `gate_v16.mjs`, `state_v1.mjs`; `ref/analysis/button-af/FEATURE-SPEC.md` items 2 and 3. Item 3's C1–C4 are custom shooting modes, not the AF zones in this task. Input hashes were recomputed by the session before each start and match the dry-import print: main `inputs/00_0100_50000020.decoded.bin` `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, resource `inputs/02_0106_458c0020.decoded.bin` `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. Ghidra was not opened. The bank-7 map was walked from the decoded image.

3. **Work performed:**
   - Dry import, not a counted start: `cmd /c work\out\cmd\run-00.cmd` runs `node26 work\scripts\zones.mjs --dry 00`. It checks the bank-7 registrations, the codec round trip for zones 6, 7, 8, and 9, and exits before `runZone`. `work/out/cmd/00-script-exit.txt` is `0`.
   - Counted start 01, stock, customs not enabled: `cmd /c work\out\cmd\run-01.cmd` runs `node26 work\scripts\zones.mjs stock 01`. `01-script-exit.txt` is `0`. Process exit 0. The shell file has no `LASTEXITCODE` line; see deviations.
   - Counted start 02, stock control: `cmd /c work\out\cmd\run-02.cmd` runs `node26 work\scripts\zones.mjs stock 02`. `02-shell.txt` ends `LASTEXITCODE=0`.
   - Counted start 03, candidate plus the step trial: `cmd /c work\out\cmd\run-03.cmd` runs `node26 work\scripts\zones.mjs cand 03`. `03-shell.txt` ends `LASTEXITCODE=0`.
   - Counted start 04, reopen: `cmd /c work\out\cmd\run-04.cmd` runs `node26 work\scripts\zones.mjs reopen 04`. `04-shell.txt` ends `LASTEXITCODE=0`.
   - Four counted starts. The cap is eight. `OM_EMU_NVRAM=off` and `OM_EMU_MODEL=E147` are set inside the script. The checkout argument is `om-emu`. `node26` is invoked by name.

4. **Files examined:** the brief, the template, the three decisions, the run-11 harness files named above, `FEATURE-SPEC.md`, and the decoded image through the bank-7 walk. No disassembly session. Addresses cited are the live and ROM addresses in `work/out/static-map.json` and the setter return addresses in the passthrough log.

5. **Files created:** `work/scripts/zones.mjs`, `work/out/static-map.json`, `work/out/zones.md`, `work/out/cmd/` (ledger, launchers, and the raw captures), `work/out/01-stock/`, `work/out/02-stock/`, `work/out/03-cand/`, `work/out/04-reopen/`, `work/out/screens/`, `work/out/cand-nvram.json`, and this file. The manifest lists every file under `work/` except itself.

6. **Findings:**
   1. `STATIC` `0x5871` is one bank-7 key, count 2, width 1, live `0x62920be4`. It is not one record per custom zone.
   2. `STATIC` C1–C4 zone values are 6, 7, 8, 9 in `0x99a1` and `0x90d1` index 0. Sizes are `0x1dd1` indices 2/3, 4/5, 6/7, 8/9. Availability is `0x5a11` indices 5, 6, 7, 8. Per-zone steps in the custom table are `0x1de1` indices 0–7.
   3. `OBSERVED-EMU` Each availability OK sets one of those four indices, through setter `0x60063431`, return `0x604193c7`. Index 5 alone does not enable C2–C4.
   4. `OBSERVED-EMU` With the four bits off, the dial never reaches zones 6–9. With them on, the order is 2, 3, 5, 10, 6, 7, 8, 9.
   5. `OBSERVED-EMU` Only the dial that first reaches C1 writes `0x5871` to `1,1` (index 1 then index 0, return `0x604193c7`). C2, C3, and C4 do not write it again.
   6. `OBSERVED-EMU` At step `1,1`, stock C1 moves live position 58→19→58 vertically and 58→57→58 horizontally. C2, C3, and C4 do the same once the selection Up has already stepped 58→19. The vertical quantum is 39. The horizontal quantum is 1.
   7. `STATIC` Codec v3 can store zones 6, 7, 8, and 9 in each of the three pose banks, all ten dim bytes, and all eight `0x1de1` step bytes. It has no availability field and no `0x5871` field.
   8. `STATIC` The hook mirrors the layout keys and passes `0x5a11` through. `0x5871` is not in the layout, so it always passes through.
   9. `OBSERVED-EMU` In the AF-ON editor the mirror zone becomes 6, 7, 8, then 9, and the mirror position moves by the same 39 and 1 as stock. Live `0x99a1` stays 2 and the live position stays 526.
   10. `OBSERVED-EMU` Each exit stores a decoded landscape zone 6, 7, 8, or 9 with position 58, kind 7, dim all 3s, and step all 1s. The press writer emits `58 00 07 00 03 00 03 00 00 00` for all four. The live zone byte is not changed by the press.
   11. `OBSERVED-EMU` The second session loads the last stored record (zone 7, position 643). The writer emits `131 02 07 00 03 00 03 00 00 00`, which is position 643, kind 7, size 3. Live zone stays 8.
   12. `OBSERVED-EMU` With live step forced to `3,3`, the AF-ON vertical move is 117, three times the step-1 quantum. The stored `0x1de1` step stays all 1s. The measured editor zone is 7, because the eight-step dial from zone 9 stopped on 7.
   13. `OBSERVED-EMU` After the shooting position was 643, the AF-ON Up stepped from 643 rather than from the profile position 19. Down's quantum was still 39.
   14. `OBSERVED-EMU` INFO, Right, the main dial, and the sub-dial did not change `0x1dd1`. The main dial and the sub-dial changed the live zone. The stored record bytes did not change.
   15. `INFERRED` The step difference is the live `0x5871` pair, which the profile does not store. The position jump is the live position. Availability is the live `0x5a11` row. The hook and the codec are why those three stay outside the record.

7. **Evidence for each claim:**
   1. `work/out/static-map.json` registration `0x5871`, count 2, live `0x62920be4`, ROM `0x600e571c`.
   2. Same file, UI rows 1653–1674 and the `0x99a1` / `0x90d1` registrations. Codec zone list: `codec_v3.mjs` line 21.
   3. `work/out/02-stock/setters.json` ops `en-C1-ok-down` through `en-C4-ok-down`. Stdout `enable C1` … `enable C4` in `work/out/cmd/02-stdout.txt`.
   4. Start 01 stdout dial cycle, and start 02 stdout `sweep` lines through zone 9.
   5. Start 02 setters: `sel-4-dial` writes `0x5871`; `sel-5-dial`, `sel-6-dial`, `sel-8-dial` do not.
   6. Start 02 stdout ops `c6-up` through `c9-right`, and the matching setters.
   7. `codec_v3.mjs` lines 21, 49–52, and 133–156.
   8. `afon_hooks_v14.mjs` lines 81–95 and `profileOf` at lines 103–116.
   9. `work/out/03-cand/zones.json` move blocks for keys `6`, `7`, `8`, `9`.
   10. Same file, `afterAf.stored.decoded`, and stdout `step":"writer"` rows with bytes `[58,0,7,0,3,0,3,0,0,0]`.
   11. `work/out/04-reopen/reopen.json` and the writer row in `work/out/cmd/04-stdout.txt`.
   12. `work/out/03-cand/trial-write.json` and `zones.json` key `mismatch`.
   13. `zones.json` `mismatch.natural`: mirror 19 → 604 → 643 while live position is 643.
   14. `zones.json` `mismatch.sizeProbe`: one record byte string before and after. Start 02 `c3-info` has no setters; `c3-sub` writes the zone to 7.
   15. Claims 7, 8, 12, and 13.

8. **Tests and outcomes:**
   - Dry import: PASS. Registrations match, codec zones 6–9 round-trip, `runZone-called false`.
   - Start 01: BOUNDARY. The checkbox page was reached and photographed. The text API does not name the rows, so no custom zone was enabled.
   - Start 02: PASS for selection and movement of C1–C4. BOUNDARY for size: INFO and the sub-dial did not write `0x1dd1`.
   - Start 03: PASS for storing and pressing each of C1–C4. BOUNDARY for the mismatch target: the editor zone was 7, not 8. BOUNDARY for size: the tried keys did not change the custom size slots, and the stored record did not change.
   - Start 04: PASS. The last record loaded, and the writer used its position.

9. **New versus previously established:**
   1. Confirms T15n: `0x5871` is one shared live step.
   2. Confirms the UI map used by T8d and T15n, on this image.
   3. New. Indices 6, 7, and 8 are separate enables. Index 5 does not cover C2–C4.
   4. New for the four-bit dial order. The preset order confirms the zk1e order.
   5. Confirms T15n: custom selection writes `1,1`. New: later custom zones do not write the step again.
   6. Confirms T15m for C1 (58↔19 at step 1). New for C2, C3, and C4, and new for the horizontal quantum of 1.
   7. Confirms codec v3. New as a checked statement that 9 is in the domain and that `0x5a11` and `0x5871` are absent.
   8. Confirms `afon_hooks_v14` as shipped.
   9. New. The mirror follows stock's distances for all four zones while live `0x99a1` stays 2.
   10. New. The writer bytes match the old C1 shape for C2, C3, and C4 when position and size match.
   11. New session. Confirms T15 persistence of the unnamed `0x5b82` cells, here for zone 7 and position 643.
   12. Confirms the T15n note that a different shooting step would change the AF-ON move. The factor is the live step (3 × 39).
   13. New. The next AF-ON Up can step from the live position after a shooting dial.
   14. New boundary. Those keys are not the custom-size editor.
   15. `INFERRED` from 7, 8, 12, and 13. No new mechanism.

10. **Remaining uncertainties.** The custom-size editor that writes `0x1dd1` indices 6 and 7 was not opened. Right on the position screen did not open it. Whether a successful size edit would change a stored profile is unmeasured. The mismatch editor was zone 7, not zone 8; the stock distances for C2 and C3 were the same, and a dial that stops on zone 8 was not re-run. EXIF 6 and EXIF 8 were not edited. The mode byte reads 255 in the stock session because the AF-ON flag is not initialised there; active zone was taken from live `0x99a1`.

11. **Recommended next actions.** Open the custom-size editor from the C3 row's submenu, change indices 6 and 7, and read the stored record before and after, in a session that does not settle the AF-ON editor in between. Repeat the step trial with the mirror zone held at 8. Decide, outside this task, whether `0x5871` and the four availability bits belong in the profile.

12. **Deviations from the brief.**
    - Start 01 is a counted start that did not select the custom zones. The checkbox rows are visible in the screenshots and absent from `screen()`. Start 02 uses the photographed down-counts and is the stock control.
    - The step-mismatch editor is mirror zone 7. The eight-step dial from zone 9 stopped one zone before 8.
    - The size probe did not change `0x1dd1`. The report says so. No substitute write was made.
    - Ghidra was not used. The key map is the decoded-image walk.
    - Start 01's shell file has no `LASTEXITCODE` line. `echo LASTEXITCODE=%ERRORLEVEL%>>file` with exit code 0 is parsed as a stdin redirect. `01-script-exit.txt` is `0`, and the process exit is 0. Later launchers parenthesise the echo. The dry shell's last line is the leftover from the first broken launcher (`LASTEXITCODE=work\out\cmd\run-00.cmd`); `00-script-exit.txt` is `0` and `00-stdout.txt` records `runZone-called false`.
    - Stock and candidate both use the candidate image, the T8 overlay, the pose path, and session `0x120b`, which is the accepted T15n control. Stock does not install `afon_hooks_v14`. The combined hook is installed only for starts 03 and 04.
    - The only trial write is live `0x5871` = `3,3` in start 03, labelled in `trial-write.json`. The zk1e boot sets of `0x1db1` and `0x1dc1` are the copied boot prefix, not a zone trial.
