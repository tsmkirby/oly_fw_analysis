# T42 result

1. **Task identifier and brief version used:** T42, brief version 2026-12-05. Emulator and Ghidra only. No decision is taken.

2. **Research baseline used:** `TASK.md`, `brief.md` §0–§3, `templates/result.md`. External gate: `ref/external-research/README.md`, `RESEARCH-GAPS.md` item 6, `DISCOVERY-REGISTER.md` (X1-D09), `TRANSFER-MATRIX.md` (X1-D09), `EVIDENCE-MATRIX.md` (X1-D09). None of those files implements the 10-byte consumer at `0xa33ca384`, the `0x5a11` availability cells, or the OM-3 direct editor. Item 6 records that no inspected source implements the AF-ON profile (quick move, position link, the Position Link row and title, codec v4, portrait banks, the hold producer). That material was not used as a measurement.

   Prior records read as context, not as this task's measurements: T41 decision and probe, T33 decision and `qm_v1.mjs` edge sequence, T17 zone codes, T34 edge stops, `afon_hooks_v15.mjs` (the mode-skip and claim sites), `session_v6.mjs`. Firmware image E147 1.1, main `inputs/00_0100_50000020.decoded.bin` sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (same bytes as unpacked block 0100). Resource 0106 sha256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`. NAND block 0101 sha256 `6d2bef74b4b2fa089f271529482f96505a170b91e79ab9b1a13f3ce8f7918226`.

3. **Work performed:**
   - Ghidra read-only: `tools\bin\run-ghidra.cmd -postScript OM3ConsumerRefs.java work\out\ghidra-consumer.txt -log work\out\ghidra-consumer.log` (exit 0).
   - Stock boots: `node26 work/scripts/probe.mjs stock b1` and `stock b2` (both exit 0). Digests: `node26 work/scripts/digest.mjs b1` and `b2`.
   - Skip boots, free Right then AF-ON then held Right: `skip cand b1`, `skip cand b2`, `skip stock b1`, `skip stock b2` (all exit 0).
   - Position Link: `link b1` and `link b2` (both exit 0).
   - Custom-edge second walk: `cedge b1` (exit 0).
   - `node26` v26.12.1. Ghidra 12.2 PUBLIC. `OM_EMU_NVRAM=off`, model E147.

4. **Files examined:** `brief.md`, `TASK.md`, `templates/result.md`, the external-research files in §2, `ref/tasks/T30-v29-harness/v29/session_v6.mjs`, `afon_hooks_v15.mjs`, `ref/tasks/T33-arrow-mode-producer/decision.md` and `run-20261202-220838/work/scripts/qm_v1.mjs`. Disassembly in `work/out/ghidra-consumer.txt`: `FUN_60902d06` at `0x60902d06`, `FUN_60903e55` at `0x60903e55`, `FUN_609b3bb2` at `0x609b3bb2`, `FUN_609b3c79` at `0x609b3c79`.

5. **Files created:** under `work/scripts/` (`probe.mjs`, `digest.mjs`, `OM3ConsumerRefs.java`, `hash-manifest.mjs`) and `work/out/` (Ghidra text and log, `digest-b1.json`, `digest-b2.json`, `stock/b1`, `stock/b2`, `skip/cand-b1`, `skip/cand-b2`, `skip/stock-b1`, `skip/stock-b2`, `link/b1`, `link/b2`, `cedge/b1`, `smoke/b1`, and the `loaded-*.json` module lists). `smoke/b1` is a debug boot and is not cited. Every file is hashed in `work/evidence-manifest.json`.

6. **Findings:**

   1. STATIC. The 10 bytes are position u16 at +0, kind u8 at +2, size key u8 at +3, vertical u16 at +4, horizontal u16 at +6, priority u8 at +8, and the `0x1e01` byte at +9. `FUN_609b3c79` reads `0x9a41[0]`, `0x1dd1[0]`, `0x1dd1[1]`, `0x84d1[0]`, `0x88b2[0]`, `0x1df1[0]`, `0x1e01[0]` through getter `0x60063380` and stores them at `0xa33f2ce0`..`0xa33f2ce9` (`0x609b3d37`–`0x609b3d67`). Kind 2 forces the position halfword to `0x20e` (526) at `0x609b3d1a`. Priority is cleared at `0x609b3d33` when kind is 2, kind is 0, or kind is 3 and the vertical halfword is 3. `FUN_609b3bb2` calls that writer when `0xa33f2cea` is 1 and returns `0xa33f2ce0`. `FUN_60903e55` copies +0, +2, +3, +4, +6, +8, +9 from that buffer into the caller's A0. `FUN_60902d06` returns `0xa33ca384`.

   2. OBSERVED-EMU. On both stock boots the consumer and the half buffer at bring-up are `0e 02 02 00 1b 00 27 00 00 00`: position 526 (row 13, column 19), kind 2, size key 0, vertical 27, horizontal 39, priority 0, byte +9 = 0. The live zone is Small (2), live kind 3, live size 3×3, live priority 1, dirty byte 1. An S1 down/up leaves those ten bytes unchanged and enters none of `0x609b3c79`, `0x609b3bb2`, `0x60903e55`, or `0x608fe2f5` (`s1-boot` hits are empty on both boots).

   3. OBSERVED-EMU. Calling `FUN_60903e55` with A0 = `0xa33ca384` and frame `[0x20, 8]` writes the consumer from the live cells. Both stock boots, twelve editor points (Single, Small, Mid, C1; three points each), produced the same records. Position follows `0x88b2[0]`. Kind, vertical, and horizontal follow `0x84d1[0]` and `0x1dd1`. Size key and byte +9 stay 0. Priority stays 1 on Mid (kind 3, vertical 7) and is 0 on Single (kind 0), Small (kind 3, vertical 3), and C1 (kind 7).

   | zone | point | live index | record |
   |---|---|---|---|
   | Single 1, kind 0, 1×1 | 175, 64, 298 | same | kind 0, 1×1, priority 0 |
   | Small 2, kind 3, 3×3 | 181, 70, 304 | same | kind 3, 3×3, priority 0 |
   | Mid 5, kind 3, 7×9 | 187, 76, 310 | same | kind 3, 7×9, priority 1 |
   | C1 6, kind 7, 3×3 | 193, 155, 194 | same | kind 7, 3×3, priority 0 |

   The same call on All (kind 2, live priority 1) writes position 526 and priority 0 while the live point is 415. That pair is `skip/stock-b1` and `skip/stock-b2`. `cedge/b1` repeats the position force from live 409.

   4. INFERRED. Given this editor setup, the ten bytes are a function of `0x88b2[0]`, `0x84d1[0]`, `0x9a41[0]`, `0x1dd1[0]`, `0x1dd1[1]`, `0x1df1[0]`, and `0x1e01[0]`, with the kind-2 position force and the priority clear. They are not a function of the zone id by itself. The dial writes a stable side-effect tuple per zone (both stock boots): Single kind 0, 1×1, step 3,3; Small kind 3, 3×3, step 3,3; Cross kind 6, 7×9, step 3,3; Mid kind 3, 7×9, step 3,3; Large kind 3, 11×15, step 3,3; All kind 2, 27×39, step 3,3; C1–C4 kind 7, 3×3, step 1,1. Limits: size key and byte +9 stayed 0, so those two fields were not varied. The S1 key does not publish the record. The publication measured here is the stock copy.

   5. OBSERVED-EMU. A free arrow on the direct screen is the point route. On every arrow in R7, both stock boots, the setter `0x60063431` writes in this order: `0x8b54[1338]`, then `0x5962[0]`, then `0x88b2[0]`, to the new index. The `0x8b54` caller mdr is `0x6041987e`. The other two share mdr `0x604193c7`. `0x5962[1]` through `[5]` stay 526. The three cells already hold the new point while the screen is still `direct`. OK then writes only `0x8b54[1437] = 1`, leaves the three cells, and the screen is `shooting`. Leave and idle add no setter hits and do not change the cells. The absolute index differs between the boots (b1 moved 898→899, b2 moved 975→976) because the earlier edge walk had left a different point. The order and the commit point agree. The S1 key does not change the consumer, so this route is verified by `0x88b2[0]`, `0x5962[0]`, and `0x8b54[1338]`, and by the stock copy in finding 3, which then matches `0x88b2[0]` except when kind is 2.

   6. OBSERVED-EMU. Before `0x5a11[5..8]` is set, the main dial is 2, 3, 5, 10, 0, 1 on both stock boots. `setKey` of those four cells to 1 reads back 1, 1, 1, 1, and the dial becomes 2, 3, 5, 10, 6, 7, 8, 9, 0, 1. After each of C1–C4 the live `0x5871` pair is 1,1. Preset zones leave it 3,3. There is one shared pair. `0x1de1` stays eight 1s across that dial. `setKey` of `0x5871` to (1,2), (2,4), (4,1), and (5,3) reads back each pair on both boots. The following Right is not a pure horizontal step of the written horizontal value on both boots: (1,2) moved +2 columns on b1 and +3 on b2; (4,1) moved +1 column on b1 and also changed row on b2. With `0x1de1` set to 5,5 and `0x5871` set back to 1,1, the next Right moved +1 column on both boots.

   7. OBSERVED-EMU. The editor walk reaches the T34 stops. Preset zones, step 3,3, both stock boots, stop at column 37, column 1, row 1, and row 25. The cell one step earlier is column 34, column 4, row 4, and row 22 for Small, Cross, Mid, and Large. Single's right and up walks were already on column 37 and row 1. Custom zones, step 1,1, stop at column 38, column 0, row 0, and row 26, with the previous cell at column 37, column 1, row 1, and row 25. That pair is `stock/b2` and `cedge/b1`, and `stopped` is true on every C1–C4 direction. The orthogonal coordinate follows the point the walk started from, which differs between those two boots. `stock/b1` custom walks used a 24-press cap and are not cited.

   8. OBSERVED-EMU. On a custom standard zone the arrow itself is the commit of `0x88b2[0]`, `0x5962[0]`, and `0x8b54[1338]`. OK closes the screen and does not change those three values. See finding 5. Both stock boots.

   9. OBSERVED-EMU. Saved point 400 was written at mirror `0xa031eeb0+0x0a` (six u16s; they were `0xffff` before the write). A free Right down reaches `0x610a2553` once (mdr `0x610a2527`), enters `FUN_610b43f9` once (mdr `0x610a255a`), and enters `FUN_61086a44` once (mdr `0x610b4582`). The screen becomes `direct` and `0x88b2[0]` is 532. Owner `0xa031ed04` is 255. `_DAT_62b7f9b8` reads `00 00 00 00`. This is the same on stock and on the candidate, both boots. AF-ON down then leaves the screen `shooting`. Stock owner stays 255. The candidate owner becomes 2. Both arms enter `FUN_61086a44` once more, at mdr `0x610a5f1e`, and do not enter `0x610a2553`. The following Right down, with AF-ON still down, enters neither `0x610a2553` nor `FUN_610b43f9` on either arm. `_DAT_62b7f9b8` stays `00 00 00 00`. `FUN_61086a44` is not entered on that Right. The candidate emits two `qm-claim` events, at `0x61081e41` and `0x61081e59`, d0 `0x01000016`, owner 2, mode 255, and a move of the saved point 400→403. It does not emit `qm-mode-skip`. The candidate's Right up then raises `RangeError: dim 0` in the profile store; the Right-down counts above were recorded before that.

   10. INFERRED. The difference on the Right after AF-ON is the candidate's wrapper claim and the saved-point move. It is not the skipped call at `0x610a2553`, because that call is not executed on that key in either arm. The call that is executed is the free Right that opens the direct screen, and at that moment the owner byte is 255, so both arms enter `FUN_610b43f9`.

   11. OBSERVED-EMU. On the open Position Link chooser (v29 link row; title id 4848 / `0x12F0`; rows Off, On) both boots agree. The drawn help id at object +`0xca8` is 4849 (`0x12F1`) on Off and on On. The help face holds two records, both id 4849, values 1 and 0, on every open. Object +4 is 0 when the chooser opens, becomes 1 after Right, and is 0 again on the next open, including the open after On was committed. The UI getter `0x603f15b6` of d0 `0x3d70` is 0 on the factory Off open and stays 0 while Right moves the cursor. After Right and OK, the next open has cursor index 0 and the getter returns 1. A further OK on that first row, then another open, still returns 1, with cursor index 0. A Right and menu cancel also leaves the getter at 1.

   12. INFERRED. No read in this pass tells Off from On in both directions, independently of cursor history. Object +4 is the cursor. The drawn help id is shared by both rows. The getter `0x3d70` distinguishes the factory Off open from a later open after On was committed, with the cursor at 0 both times, and it stays 1 after OK on the first row, so it does not show Off again.

   13. INFERRED. Routes to use, with no design chosen. For the ten-byte record, set the zone and the point with the direct editor, then read the record from the stock copy `FUN_60903e55`. Do not treat an S1 key press as that publication on this bring-up. For a named point, use a free arrow on the direct screen and read `0x88b2[0]` (it is already final before OK). For C2–C4, set `0x5a11[5..8]` and dial; the live step pair is the one shared `0x5871`, 1,1 on those zones and 3,3 on the presets. For the T34 edges, walk that editor route; the stops in finding 7 are what it reaches. For R7, the commit is the arrow, in the write order in finding 5. For the T33 skip, the Right after AF-ON does not reach `0x610a2553` here, and the mode-skip event is absent, so that route is not a witness of the skipped call. For Position Link, no Off/On read in this pass is reliable.

7. **Evidence for each claim:**
   - Finding 1: `work/out/ghidra-consumer.txt` disassembly of `0x60903e55`, `0x609b3bb2`, and `0x609b3c79` (stores and the `mov 0x20e` at `0x609b3d1a`).
   - Findings 2–3 and 5–8: `work/out/stock/b1/summary.json`, `work/out/stock/b2/summary.json`, condensed in `work/out/digest-b1.json` and `work/out/digest-b2.json` (steps `boot`, `s1-boot`, `writer-boot`, `s1-Single|Small|Mid|C1-P0|P1|P2`, `cycle-before-avail`, `avail-set`, `cycle-after-avail`, `edge-*`, `r7`, `step-pairs`).
   - Kind 2 force: `work/out/skip/stock-b1/summary.json` and `skip/stock-b2` step `kind2-all` (live 415, priority 1, output position 526, priority 0); `work/out/cedge/b1/summary.json` step `kind2-all` (live 409, output position 526).
   - Finding 7 custom stops: `stock/b2` steps `edge-C1`..`edge-C4` and `cedge/b1` steps `edge-C1`..`edge-C4` (`stopped` true, step pair 1,1).
   - Findings 9–10: `work/out/skip/{cand,stock}-{b1,b2}/summary.json` step `skip` phases, and the `qm` step on the candidate boots.
   - Findings 11–12: `work/out/link/b1/summary.json` and `link/b2/summary.json` steps `open-off`, `cursor-on`, `reopen-on`, `reopen-off`, `reopen-after-cancel`.

8. **Tests and outcomes:**
   - Consumer field layout on two stock boots, and the kind-2 force on two stock skip boots: PASS.
   - S1 key as the publication of `0xa33ca384`: BOUNDARY. The key leaves the ten bytes unchanged.
   - Editor point route, verified by `0x88b2[0]`, `0x5962[0]`, and `0x8b54[1338]`, two boots: PASS.
   - C2–C4 enable cells and the live `0x5871` pair after each C zone, two boots: PASS.
   - `setKey` of distinct `0x5871` pairs reads back, two boots: PASS. The next Right as a pure step of that pair: BOUNDARY. The two boots disagree.
   - Preset edge stops, two stock boots: PASS. Custom edge stops, `stock/b2` and `cedge/b1`: PASS. `stock/b1` custom walks are not a result.
   - R7 write order and the arrow as the commit, two boots: PASS.
   - T33 mode-skip on the Right after AF-ON: BOUNDARY. That key does not reach `0x610a2553` on either arm, and the event is absent. The free Right does reach the call and enters `FUN_610b43f9` on both arms.
   - Position Link Off/On read: BOUNDARY. The getter changes 0→1 and does not return to 0. The drawn help id and object +4 do not separate the committed value from the cursor.

9. **New versus previously established:**
   - Finding 1 confirms the half-press writer field rule already stated for `FUN_609b3c79` (T8d / T14) and locates the stores and the kind-2 force in this image.
   - Finding 2 confirms the T41 boot bytes `0e 02 02 00 1b 00 27 00 00 00`.
   - Finding 4 is new as a measured formula on this editor path. It confirms T41's conclusion that a `setKey` seed is not what an S1 key publishes.
   - Finding 6 confirms T17's `0x5a11[5..8]` enable and T41's report that index 5 alone was not the whole custom range. The four-cell set is new for this task. The shared `0x5871` pair going to 1,1 on C1–C4 confirms the earlier zone table.
   - Finding 7 confirms the T34 stop columns and rows (preset 1/37 and 1/25, custom 0/38 and 0/26) by the editor route.
   - Findings 9–10: the free-Right entry of `FUN_610b43f9` from `0x610a2553` confirms the T33 call site. The absence of that call on the following held Right, and the absence of `qm-mode-skip`, are new for this bring-up.
   - Findings 11–12 confirm T41: object +4 is cursor movement, and both link help records are id `0x12F1`. The getter's one-way 0→1 is new, and it is not a usable Off/On read.

10. **Remaining uncertainties.** The size-key byte and byte +9 were 0 for the whole frozen setup, so their formulas are the static getter reads only. `setKey` of `0x5871` sticks in the cell, and the next Right is not a stable pure step; the bound rewrite that produces the extra row change was not isolated. The Position Link getter may be the stored value and the OK on the first row may have failed to select Off, or the getter may be a one-way flag. This pass cannot tell those apart. The candidate Right-up `dim 0` error is in the hook's profile encoder after the measured press.

11. **Recommended next actions.** A later session can decide which of the routes in finding 13 to adopt. If it wants an S1-key publication, it needs a bring-up on which S1 enters `FUN_60903e55`. If it wants the mode-skip event, it needs a key on which `0x610a2553` runs while the owner byte is 2. If it wants an Off/On read, the next measurement is a value that returns to the Off state after a confirmed Off commit.

12. **Deviations from the brief.** The S1 key does not publish `0xa33ca384` on this bring-up, so the layout was measured by calling the stock copy the writer feeds, after the editor had set the cells. The first custom-edge walk capped each direction at 24 presses; those walks are not cited, and the cited custom pair is `stock/b2` plus `cedge/b1`. The Right after AF-ON does not reach `0x610a2553`; the free Right that opens the direct screen does, with the owner byte still 255. No decision is taken.
