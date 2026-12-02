# T25 result

1. **Task identifier and brief version used:** T25, stock mechanisms for AF-ON quick move and the position link. Brief version 2026-12-01. Agent Grok 4.7 High. Section 0 governs the labels: OBSERVED-EMU, STATIC, INFERRED. Section 4 is the correction round after Sol's review `run-20261201-235800-review`.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; Sol's review; `ref/tasks/OWNER-2026-12-01/decision-owner.md` items 6 and 7; `ref/analysis/button-af/FEATURE-SPEC.md`; T6 and T3m readiness notes; T7 `decision.md` and `orientation-producer` material cited there; T8c `decision.md` (saved indices 0/4/2 linked, 0 unlinked); T17 `decision.md` (step); T27 `decision.md` correction B1; harness `afon_hooks_v14.mjs`, `codec_v3.mjs`, `session_v5.mjs`, `plan_v15.mjs` (`zoneK1eSession`), `real_v24.mjs`, imported read-only. Image `inputs/00_0100_50000020.decoded.bin` (base `0x60021020`). The emulator's E147 resource is `om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin` (`models.mjs` `res_block` for OM-3). Its sha256 is `6d2bef74b4b2fa089f271529482f96505a170b91e79ab9b1a13f3ce8f7918226`. The 10,197,472-byte prefix hashes to `119370d5dab0d5fc9b1e58357f3fd60595603076127ab60199a4c2bc5712d724`. `inputs/02_0106_458c0020.decoded.bin` is the research input and is a different file. OM-Emu is the pinned checkout, touch off, `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`. Hashes are in `work/evidence-manifest.json`.

3. **Work performed:**
   - Run 1, kept as recorded in `work/out/cmd/ledger.md`: byte scan, Ghidra `T25Disasm.java`, dry 00 (two attempts, only 00b's quartet survives), counted starts 01 (exit 1), 02, 03, 04 (exit 0).
   - `python -I work/scripts/r2static.py` → `work/out/r2/static-extract.txt`.
   - Ghidra read-only: `tools\bin\run-ghidra.cmd -readOnly -noanalysis -postScript T25R2.java` writing `work/out/r2/disasm.txt` (319 lines; log `work/out/r2/ghidra.log`, "T25R2 wrote 319 lines").
   - Dry `node26 work/scripts/t25r2.mjs --dry 05`. Not counted. Exit 0. `runZone` not called.
   - Counted `node26 work/scripts/t25r2.mjs stock 05`. Exit 0. One `runZone`.
   - Counted `node26 work/scripts/t25r2.mjs cand 06`. Exit 0. One `runZone`, `afon_hooks_v14` unchanged, save witness off.

4. **Files examined:** the baseline above; `om-emu/emu/src/lab/play.mjs`, `playui.mjs`, `player.mjs`; `om-emu/emu/src/fw/models.mjs`; decompiled `603f3fee.c`, `603f42e5.c`, `603f46cb.c`, `603f1f9d.c`, `603fc320.c`, `6119bed3.c`, `6119bf12.c`, `6119c0c0.c`; `calls.tsv`. Disasm addresses in `work/out/r2/disasm.txt`: `0x603f3fee`, `0x603f42e5` (the `cmp 0x41c` at `0x603f464e` and `div` by `0x27` at `0x603f466b`), `0x603f46cb`, `0x6119b920`, `0x6119c0c0`. Run-1 disasm at `0x609b3cc0` (`mov 0x88b2,D0`) still stands.

5. **Files created:** everything under `work/` listed in `work/evidence-manifest.json`. Run-1 files were not overwritten. Correction records are under `work/out/r2/`. Nothing was written under `ref`, `om-emu`, or the harness. `work/scripts/t25.mjs` was not edited.

6. **Findings:**

   Withdrawn from the run-1 text, and replaced by the findings below: the sentence "14 All-seek detents"; the use of `work/out/02-stock` rows `walk-all` and `walk-all-s1` as All (those captures are still Large; see `work/out/r2/evidence-index.md`); treating a consumer sample taken after both S1 edges as the down; treating owner value 2 as a value the arrow path reads; and treating the shadow `0x62953c10` as irrelevant to a later stock edit.

   1. OBSERVED-EMU. On the stock image, with stills and mode dial P, each of right, left, down and up from the shooting screen enters the direct target screen and moves the point in that same press. There is no earlier selection step. No button-function cell was written. Step 3,3 moves by 3 and by 117. The boot zone index 0 is Small (2).

   2. OBSERVED-EMU and STATIC. The right press is GUI message `0x900A` into `AF_Target_Actuator::right` at `0x6119bed3`, which calls the virtual at object `+0x74`. The callee is `right_direct_af` at `0x6119bf12` (method-table word at `0x61502aec`). That reaches `0x603fc320`, wrapper `0x603f4ccb`, adjuster `0x603f46cb` (because `FUN_603f3fee` returns `0x53a`), then commit `0x603f1f9d`, mapped setter `0x6041937f` (return `0x6041937c`), and cell setter `0x60063431`. The position writes are key `0x5962` index 0 and key `0x88b2` index 0, both returning to `0x604193c7`, and working-copy key `0x8b54` index `0x53a`, returning to `0x6041987e`. The commit's D1 is 529 and the live cell reads 529. The consumer `0xa33ca384` is not stored by this chain. The direct screen is the display update. Key-up enters `0x6119c0c0` with D0 `0x900B`.

   3. STATIC. Arrow keys have fixed GUI indices and fixed event-map messages, and no button-setting sid (`playui.mjs`). `FUN_603f3fee` reads UI `0x673`, `0x3ba0`, `0x217`, `0x53e` and `0x822`. It does not read a button-function id. This run did not change a button assignment.

   4. OBSERVED-EMU. While AF-ON is held, up, down, left and right leave the screen on shooting and leave the live cell unchanged, on the stock image and on the candidate. None of the direct-af methods, the `0x53a` adjuster, or the two setter wrappers run. Watches on `0xa031ed04` and `0x6031ed04` record no access during those eight presses.

   5. OBSERVED-EMU. On the candidate, AF-ON down sets `0xa031ed04` to 2, enters `0x609b3c79`, and sets the consumer to `144,1,0,0,255,0,255,0,0,0` (halfword 400, the seeded mirror point). The four held arrows leave that publication in place. Release sets the owner byte to 0 and the consumer halfword back to 526. A free right then follows finding 2 and moves 526 → 529. Owner value 2 is the observed hold. It is a separate fact from the watches, which show the arrow press does not read that byte. The display getter `0x6041935b` in `afon_hooks_v14.mjs` is where the hook reads it.

   6. OBSERVED-EMU. At actual S1-down, for Single (live 424), Large (307), All (190), Single again (190), and C1 (74), `0x609b3c79` is not entered and there are no stores to `0xa33ca384` or `0x633ca384`. The consumer stays `14,2,2,0,27,0,39,0,0,0`. The sample is taken while S1 is still down; the screen at that sample is shooting. The same down commits UI `0x59d` (cell key `0x5a21` index 0) and does not change `0x88b2[0]`.

   7. OBSERVED-EMU. Single → Large → All → Single, reading `0x99a1` index 0 only, is 5 dials, 4, 1 and 1. All is zone index 0 = 0, kind 2, one detent. The index stays 190 from All back to Single, and kind returns to 0. The steps 424 → 307 → 190 are the Up that re-opens the direct screen after S1. While the zone is All, that Up leaves 190 where it is. Run-1 `03-ring/ring.json` is the same one-index result (live 409 through All) from a single screen, without S1.

   8. STATIC and OBSERVED-EMU. `FUN_603f42e5` compares the index with `0x41c` and, below that, divides by `0x27` (39). It also loads per-zone limit bytes. Single started at index 55 (column 16) and Large at index 58 (column 19). Both stopped at index 76, column 37, the last column a step of 3 can land on. Large did not stop further in. The size-byte tables were not the limit that bound this pair. That boundary stays open for a zone whose limit byte is inside the step grid.

   9. STATIC. `FUN_603f3fee` returns the EXIF 8 pair (`0x66e`/`0x66f`, indices 2/3) when the `0x3ba0` read is 1 and `0x1dc1[0]` is 1, the EXIF 6 pair (`0x670`/`0x671`, indices 4/5) when that read is 2 and `0x1dc1[0]` is 1, and otherwise `0x53a` or `0x53b` (indices 0/1). Saved versus change is `0xe1f1[0]` together with `0x59a1`. `0x1dc1[0]` is the portrait gate for indices 2–5. What stores 1 or 2 into the `0x3ba0` read is open: its UI-map word is 0. T7's linked change indices are 1, 5 and 3, and 1 in every pose when unlinked. T8c's linked saved indices are 0, 4 and 2, and 0 when unlinked. This landscape session has `0xe1f1[0]` = 0 and both link cells 1, and the arrow entered `adjust_53a`, writing index 0.

   10. STATIC. The half-press writer loads `0x88b2` at `0x609b3cc0`. It does not read `0x5962`. When it runs, the standard position it publishes is the live cell. It did not run on the stock S1 downs in finding 6, including All, so the kind-2 rule inside the writer was not executed. The stored index during All stayed 190.

   11. STATIC. T3m's three copies affect a later stock edit: shadow `0x62953c10` written by `0x60063519`, global record `0x60379d64` written by `0x6119af20` from object `+0x42`, and the editor-object halfword. In session 05 the shadow word stays 526 while `0x88b2[0]` moves. A linked read of the shooting-screen standard position agrees with `0x88b2[0]` and with the saved index the selector names. A linked read that goes through the edit T3m traced would also have to agree with those three copies. This session did not re-run that edit. `0x62954108` is custom-size settings.

   12. STATIC. `codec_v3.mjs`: 26-byte record, version field accepts only 3, 200 of 208 bits used, 8 spare bits in byte 25 outside the CRC. `decode` returns null if that byte is non-zero. A one-bit flag fits in that byte without growing the record or changing the CRC calculation, and a stored 1 is the current null fallback. The pad bits are covered and must be zero. Accepting the bit would change the decoder's validation. See `work/out/codec-room.md`.

   13. INFERRED. Item 7, quick move. Stock already moves the standard point, by the path in finding 2, when AF-ON is not held. While AF-ON is held, that path does not run for any of the four directions, on either image, and the press does not read the owner byte. The candidate's consumer already shows the AF-ON point because AF-ON down published it. Stock does not move a separate AF-ON point. Where an intercept would see the hold is open.

   14. INFERRED. Item 6, position link. The standard position a link would read is the cell the selector names, and the live cell `0x88b2[0]` which the same commit writes. In this landscape session that saved cell is `0x5962` index 0. The other saved cells are indices 4 and 2 when the portrait gate is open; the change cells are 1, 5 and 3. When the standard zone is All, stock keeps the index and sets kind to 2, and the arrow does not move it. The owner's All fallback (AF-ON uses its own saved point, and quick move moves that point) is not stock behaviour. The kept index is what a later point zone still has, so a link that resumes when standard leaves All has a standard position to read again. Where the link bit is stored, and where a quick-move intercept would sit, stay open. No design is chosen.

7. **Evidence for each claim:**

   1. `work/out/02-stock/samples.json` rows `pre-right` through `bare-up`. Screens `work/out/screens/t25-02-bare-right.png`, `bare-left`, `bare-down`, `bare-up`. `playui.mjs` arrow rows.

   2. `work/out/r2/05-stock/hits.json` op `free-right-down` and `free-right-up`; `work/out/r2/06-cand/hits.json` op `cand-free-right-down` (same D0 and MDR on the observed rows). `6119bed3.c`. Method table words at `0x61502ae0`: `0x6119b920`, `0x6119bd22`, `0x6119be1a`, `0x6119bf12`. `work/out/r2/arrow-path.md`. `work/out/r2/static-extract.txt`.

   3. `playui.mjs` arrow and AF-ON rows. `603f3fee.c`. Event-map messages in `work/out/r2/static-extract.txt`.

   4. `work/out/r2/05-stock/held.json` and `work/out/r2/06-cand/held.json`: `handlers` empty, `ownerAccessesDuringPress` empty, live unchanged. Screens `work/out/r2/screens/t25r2-05-held-*.png` and `t25r2-06-held-*.png`.

   5. `work/out/r2/06-cand/samples.json` rows `cand-afon-held`, `cand-held-*-after`, `cand-afon-up`, `cand-free-right`. Hits `cand-afon-down` name `halfpress_writer`. `afon_hooks_v14.mjs` lines 757–761. Trial write in `06-cand/trial-writes.json`.

   6. `work/out/r2/05-stock/s1-traces.json`: `writerEntriesWhileDown` 0, `consumerStoresWhileDown` empty, `screenHeld` shooting. Hits on `seq-single-down`, `seq-large-down`, `seq-all-down`, `seq-back-down`, `c1-down`: UI `0x59d`, no `halfpress_writer`.

   7. `work/out/r2/05-stock/sequence.json`. `samples.json` rows `seq-single`, `seq-large`, `seq-all`, `seq-back`. `work/out/03-ring/ring.json`. `work/out/r2/evidence-index.md`.

   8. `work/out/r2/disasm.txt` at `0x603f464e` and `0x603f4666`. `603f42e5.c`. `work/out/r2/05-stock/edge.json`: single rows 55…76, large rows 58…76.

   9. `603f3fee.c`. UI map in `work/out/r2/static-extract.txt`. T7 `decision.md` (indices 1, 5, 3 linked; 1 unlinked). T8c `decision.md` (indices 0, 4, 2 linked; 0 unlinked). Session 05 `samples.json` row `boot`: `e1f1` 0, `link` [1, 1], `s59a1` [1, 1].

   10. Run-1 `work/out/disasm.txt` at `0x609b3cc0`, repeated in `work/out/r2/disasm.txt`. Finding 6 for the missed entries.

   11. T3m `README.md`. Session 05 `samples.json` field `shadow` is 526 on `boot` and on `seq-single`, while `live` is 424 on `seq-single`.

   12. `codec_v3.mjs`. `work/out/codec-room.md`. `work/out/r2/codec-room.md` points at that file.

   13. Findings 2, 4 and 5. `work/out/r2/arrow-path.md`.

   14. Findings 7, 9, 10 and 11. `work/out/r2/position.md`.

8. **Tests and outcomes:**

   - PASS. Dry 00b and dry 05 print spare 8, used 200, record 26, version 3, and do not call `runZone`.
   - PASS. Session 02: one free move per direction from the shooting screen, Single and C1, with screenshots.
   - PASS. Session 05: the right dispatcher in finding 2, four held directions, and the S1-down traces in finding 6.
   - PASS. Session 05: All is one detent on index 0, and the index is kept.
   - PASS. Session 06: four held directions with owner 2, no owner-byte access, then a free right on the stock path.
   - BOUNDARY. Stock S1-down does not enter `0x609b3c79` and does not store the consumer. The kind-2 publish rule was not executed.
   - BOUNDARY. Large and Single stop at the same column. The size-byte inset was not the binding limit.
   - FAIL. Session 01 exited 1. It is a counted start. Its script revision is not on disk.
   - PASS. Exit files for 00b, 02, 03, 04, 05, 06 and the round-2 dry are the integer 0 and match shell `LASTEXITCODE=0`. Exit file 01 is 1 and matches its shell.

9. **New versus previously established:**

   - Finding 1 confirms the run-1 shooting-screen arrows. The dispatcher above the two setter returns is new (`work/out/r2/arrow-path.md`).
   - Finding 9 confirms T8c's saved indices and T7's change indices as the two outputs of `FUN_603f3fee`. This session's `0xe1f1[0]` = 0 selects the saved index. The run-1 line that treated index 0 as a contradiction of T7 is withdrawn.
   - Finding 3 confirms T17 for step 3,3 and for C1 step 1,1 (`c1` sample, step [1, 1]).
   - Finding 7 confirms the run-1 ring (one index through All) and replaces the inactive-bank seek.
   - Finding 11 confirms T3m: the three copies affect a later stock edit. The shooting-screen cell that moved is `0x88b2[0]`.
   - Finding 12 confirms `codec_v3.mjs` and is unchanged from the run Sol confirmed.
   - Findings 4 and 5 confirm the run-1 hold result for all four directions, and separate the owner value from a read.

10. **Remaining uncertainties.**

    - The function that consumes the arrow while AF-ON is held was not named. The direct-af path does not run, and neither owner alias is accessed.
    - The producer of the `0x3ba0` value (1, 2, or other) is open. Pose stayed landscape, so indices 2–5 were not written by an arrow.
    - A GUI state other than the fixed event map was not changed, so a rebinding of the arrows was not tested.
    - The kind-2 rule inside `0x609b3c79` was not executed.
    - The size-byte tables in `FUN_603f42e5` can inset a zone. They did not bind Large against Single at step 3,3.
    - The edit path T3m measured was not re-run, so this session does not show the shadow, the global record, and the editor object taking the new shooting-screen index.
    - Where a quick-move intercept would sit, and where a link flag would be stored, stay open. A stored 1 in codec byte 25 is the current null fallback.

11. **Recommended next actions.** None chosen. The brief stops at the mechanisms. A later design would start from findings 13 and 14, and from finding 12's statement that accepting a spare bit changes `decode`.

12. **Deviations from the brief.**

    - Round 2 used 2 of the 4 further counted starts (05 and 06). The round-2 dry is not counted. Two further starts were not used.
    - The failed run-1 script revision is not recoverable. `t25.mjs` on disk is the post-fix revision and was left as it is.
    - Observers record and then single-step. `0x603f3fee`, `0x603f42e5` and `0x603f4223` are probes. On the candidate, `0x6041937f` and `0x60063431` are probes as well, so the existing hooks stay. Watchpoints cover the measured press and are cleared after it.
    - `still_movie` 2 and `mode_dial` 2 are set on the open session before `driveSession`. Both sessions reported those positions.
    - Stock sessions use the stock image with `zoneK1eSession` setup and boot, hooks off. The candidate session uses `T8_OVERLAY` and `afon_hooks_v14`. Save witness is off.
