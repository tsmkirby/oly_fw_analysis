# T28 result

1. **Task identifier and brief version used:** T28, brief version 2026-12-02. Correction round after `ref/tasks/T28-arrow-event-hook-site/run-20261202-020426-review/review.md` (REJECT). Section 0 of the brief, including the four-start limit for this round, overrides the earlier six-start cap.

2. **Research baseline used:** Sol's review §§6–8; T25 `decision.md` and `run-20261202-002024/work/out/r2/arrow-path.md`; T24 `decision.md` (event map `0x6150088c`); `om-emu/docs/om1-input-spec.md`; `om-emu/emu/src/lab/playui.mjs` and `play.mjs`; `facts.mjs` call encodings (lines 15–19); `afon_hooks_v14.mjs`, `session_v5.mjs`, `real_v24.mjs`, `plan_v15.mjs`, `pose.mjs`. Run 1 records were kept and not overwritten. Resource block `0101`. Input hashes are in `work/evidence-manifest.json`. The emulator `0100` (`om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin`) matches `inputs/00_0100_50000020.decoded.bin` (sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59`, recorded in `04-stdout.txt` line 2).

3. **Work performed:**
   - Read the review and the run-1 records. Kept `work/out/key-path.md`, `held.md`, `sites.md`, `s1-publish.md`, and `work/out/cmd/`.
   - `node26 work/scripts/r2static.mjs` wrote `work/out/r2/static-bytes.txt` (image spans, event map, caller rows). Not an emulator start.
   - `tools\bin\run-ghidra.cmd -postScript T28R2.java work\out\r2\ghidra-r2.txt -log work\out\r2\ghidra-r2.log` (read-only, exit 0).
   - `tools\bin\run-ghidra.cmd -postScript T28R2b.java work\out\r2\ghidra-r2b.txt -log work\out\r2\ghidra-r2b.log` (read-only, exit 0).
   - Session 04: `cmd /c work\out\r2\cmd\run-04.cmd` → `node26 work/scripts/t28-r2.mjs stock 04`. Exit file `0`, shell `0`.
   - Session 05: `cmd /c work\out\r2\cmd\run-05.cmd` → `node26 work/scripts/t28-r2.mjs cand 05`. Exit file `0`, shell `0`. Same script revision as 04.
   - Wrote `work/out/r2/key-path.md`, `held.md`, `sites.md`, `s1-publish.md`, and `work/out/r2/cmd/ledger.md`. Q4 uses run 1 session 02; no third start.

4. **Files examined:** `brief.md`, `TASK.md`, the review, run-1 `work/result.md` sources (`work/out/02-k1e/s1.json`, `work/out/cmd/02-stdout.txt`, `work/out/cmd/ledger.md`), `facts.mjs`, `calls.tsv`, `session_v5.mjs`, `plan_v15.mjs`, `real_v24.mjs`, `pose.mjs`, `afon_hooks_v14.mjs`, `functions/6119a2c3.c`. Disassembly addresses are listed in `work/out/r2/ghidra-r2.txt` and `ghidra-r2b.txt`: forwarder `0x601785a4`, full code `0x600460ff`, ring gate `0x60047195`, table `0x601777a4`, module `0x6002551e`, wrapper `0x610c7fa9`, call sites `0x61081e41` and `0x61081e59`, dispatch `0x610fd05c`, actuator caller `0x6119a51c`, lookup caller `0x6108306a`.

5. **Files created:** under `work/scripts/` (`r2static.mjs`, `t28-r2.mjs`, `T28R2.java`, `T28R2b.java`) and `work/out/r2/` (session dumps, screens, cmd files, the four records, listings). `work/result.md` and `work/evidence-manifest.json` are updated. The manifest lists every output.

6. **Findings:**

   1. `OBSERVED-EMU` A free Right down is delivered as D0 `0x02000008` to `0x600460ff`, return `0x601785d0`. The forwarder then calls `0x601777a4`. Both calls run. (`key-path.md`.)
   2. `STATIC` At `0x60046108` the byte `0xa31f1cca` is compared with `0x77`. `OBSERVED-EMU` That byte is `0x77` on the free Right and on every held sample. The return at `0x6004610c` has no count. `0x60046167` calls `0x60047195`.
   3. `STATIC` `0x60047195` copies an 8-byte record at `0x6004728c` only when the halfword `0x6038705c` is nonzero (`0x6004719d`). `OBSERVED-EMU` `0x6004728c` has no count on the free Right or on any held press. The halfword was not read. The ring is not the GUI queue.
   4. `OBSERVED-EMU` `0x6002551e` is an observed entry. Mode byte `0xa340bf0c` is 0, and the status at `0x601777d6` is 2, on the free Right and on all four held downs. The stores at `0x60025563` and `0x60025576` have no count. Success at this function was not verified.
   5. `OBSERVED-EMU` The free Right's GUI sends are index `0x9f` (message `0x9713`) and index `0xaf` (message `0x9749`), from wrapper returns `0x61081e48` and `0x61081e60`, with `sendEvent` `0x611998ec` returning to `0x610c8013`. A nominal direction index of 0 counts only index `0x11` / message `0x900a`, which this press does not send. The candidate free Right, after AF-ON release, repeats the two sends.
   6. `OBSERVED-EMU` Dispatch `0x610fd05c` logs the transition at return `0x610fd13f`. `0x9713` moves `0x0108` to `0x0201`. `0x9749` stays in `0x0201`. `0x9ab9` then moves `0x0201` to `0x0405`. The live point goes 526 → 529 and the screen goes shooting → direct.
   7. `OBSERVED-EMU` The actuator `0x6119bed3` is entered with D0 `0x900a` and MDR `0x6119a51e`, the instruction after `calls (A1)` at `0x6119a51c` (virtual `[A0+0x4c]`). `right_direct_af` `0x6119bf12` is entered with D0 `0x900a` and MDR `0x6119beed`. `0x6119c01d` and `0x61257424` have no count.
   8. `OBSERVED-EMU` On every held down, stock and candidate, the same forwarder calls, the full-code call, the table, the module entry (status 2), and the lookup (return `0x3b`) all run. The GUI stays `0x0108` `SS_COMMON/ID_ST_CA_REQ_DISP`, the screen stays shooting, and the live point does not change. Stock owner stays 255. Candidate owner is 2 while AF-ON is held. The byte `0xa31f1cca` stays `0x77` and the mode byte stays 0 through the hold, including the samples between presses.
   9. `OBSERVED-EMU` The last stage that still sees the held press with a direction-correlated register is wrapper `0x610c7fa9`, called from `0x61081e41` and `0x61081e59`. D0 is `0x100000a` / `0x100000e` / `0x1000012` / `0x1000016`. The word at A1 is 1. `[A0+0x44]` is `0x624566b0`.
   10. `STATIC` `0x610c7faa` compares D1 with 1 and `0x610c7fae` returns when equal. `OBSERVED-EMU` Both sessions take that return on all four held downs. The return at `0x610c7fbc` (`[A0+0x44] == 0`) has no count. The free Right at the same sites has `*A1` `0x9f` then `0xaf` and does call `sendEvent`. The entry `0x6108166e` has no count.
   11. `OBSERVED-EMU` Index `0xb0` (event-map message `0xf001`) is sent on AF-ON down, before any arrow, and on the held up and down presses. The state log in those windows is `0xf000` with both states `0x0108`. Held left and right downs have no `sendEvent` and no state log. No held down sends `0x9f` or `0xaf`, and none enters the actuator.
   12. `STATIC` Transfer encodings are the seven-byte `call` (`0xdd`), the six-byte `calls` (`0xfc 0xff`), and the five-byte `jmp` (`0xdc`). Complete spans, REL32 reach to `0x61aa4800`, direction registers, and stock continuation are in `sites.md`. Table `0x601777a4` and module `0x6002551e` are downstream of the full-code call.
   13. `OBSERVED-EMU` The lookup at `0x610831e6` returns `0x3b` for every direction, free and held. `STATIC` The caller at `0x6108306a` returns that value with no compare. The lookup stays an observed site.
   14. `OBSERVED-EMU` The file `work/out/screens/t28-02-k1e-s1-held.png` was captured after S1 up (`02-stdout.txt` lines 40–41). The down-window sample (`pressed ["s1"]`, live 529) is line 39. During that window the staging store at `0x609b3d3d` writes 529 to `0xa33f2ce0`, and the consumer store at `0x60903e5f` writes 529 to `0xa33ca384`. The point publishes.
   15. `STATIC` The K1e session is the T8 overlay, the H construction (`session_v5.mjs` candidate branch, because `image` is `'candidate'`), and `attachPose`. `hooks` is false, so `afon_hooks_v14` is not installed. Pose buffer writes and the candidate publication writes are inventoried in `s1-publish.md`.
   16. `INFERRED` A held arrow is translated and both forwarder calls run. It is not posted as a direction GUI message, because the wrapper returns at `0x610c7fae` when the word at A1 is 1. The sites that can claim the press while the owner byte is 2 are the translate, post, forwarder, and wrapper entries in `sites.md`, with the costs given there. No quick-move design is chosen.

7. **Evidence for each claim:**
   1. `work/out/r2/04-stock/hits.json` (`free-right-down` / `fullcode`, MDR `0x601785d0`); `work/out/r2/static-bytes.txt` lines 497–498; `work/out/r2/key-path.md`.
   2. `work/out/r2/ghidra-r2b.txt` lines 196–208; samples in `04-stdout.txt` lines 13–41 and `05-stdout.txt` lines 16–40; absence of `fullcode_early` in both `counts.json` files.
   3. `ghidra-r2b.txt` lines 200–204; absence of `ring_copy` in both `counts.json` files.
   4. `static-bytes.txt` line 419; `module_status` D0 2 in both `hits.json` files; absence of `module_zero` and `module_count`.
   5. `04-stock/hits.json` and `05-cand/hits.json`, `free-right-down` / `wrap_entry` and `send`; `ghidra-r2.txt` lines 270–280.
   6. `ghidra-r2b.txt` lines 124–143; state-log rows in both `hits.json` files; `04-stdout.txt` lines 15–17; `05-stdout.txt` lines 38–40.
   7. `ghidra-r2b.txt` lines 175–186; actuator and `right_direct` hits; absence of `act_caller` and `handler`.
   8. `04-stdout.txt` lines 23–41; `05-stdout.txt` lines 19–37; `held.md`.
   9. `held-*-down` / `wrap_entry` in both `hits.json` files; `ghidra-r2b.txt` lines 70–83.
   10. `ghidra-r2.txt` lines 270–280; `wrap_a1` hits; absence of `wrap_slot` and `poster`.
   11. `afon-down` and `held-*-down` / `send` and `state_log` in both `hits.json` files; `ghidra-r2b.txt` lines 116–119.
   12. `facts.mjs` lines 15–19; `static-bytes.txt` lines 421–491; `sites.md`.
   13. `lookup_ret` D0 `0x3b` in `04-stock/hits.json`; `ghidra-r2.txt` lines 352–355.
   14. `work/out/cmd/02-stdout.txt` lines 39–41; `work/out/02-k1e/s1.json` lines 105–110 and 147–152.
   15. `plan_v15.mjs` lines 184–188; `work/scripts/t28.mjs` line 436; `session_v5.mjs` lines 207–253 and 349–369; `pose.mjs` lines 87–99; `afon_hooks_v14.mjs` lines 674–676; `05-cand/watches.json` window `afon-down`; `s1-publish.md`.
   16. Findings 8–13. `sites.md` states the remaining gaps.

8. **Tests and outcomes:** BOUNDARY. Sessions 04 and 05 exited 0, and the held-press condition at `0x610c7faa` matches in stock and in the candidate for all four directions. The free-Right chain through `sendEvent`, the state log, and the actuator is observed. These are not a clean pass. `0x6002551e` did not take its success stores. The ring copy did not run, and the enable halfword was not sampled. The store that writes 1 into the wrapper argument was not isolated. The pose destination register A0 was not captured.

9. **New versus previously established:**
   - Findings 1–7 extend T25's free-Right actuator result with the two forwarder calls, the `0x9713` / `0x9749` sends, and the `0x9ab9` transition. They contradict the run-1 claim that `0x6002551e` published the indexed event on this press.
   - Findings 8–11 confirm T25's observation that a held arrow does not reach the actuator, and they replace the run-1 attribution of that drop to a compare inside `0x6108166e`. The entry was watched and did not execute. The condition is `*A1 == 1` at `0x610c7faa`.
   - Finding 11 contradicts a reading that no substitute traffic exists. Index `0xb0` is real and is not the arrow's direction send.
   - Finding 12 replaces the run-1 span bytes, which were first instructions, with the whole-instruction spans for `0xdd`, `0xfc 0xff`, and `0xdc`.
   - Finding 14 corrects the run-1 screenshot label.
   - Finding 15 replaces the run-1 `DATA` label. The omitted pose writes and candidate publication writes are now in the inventory.
   - The dry import is counted separately in `work/out/r2/cmd/ledger.md`. Run 1's ledger left it uncounted.

10. **Remaining uncertainties:**
    - What stores 1 into the block whose pointer `0x610b9ea1` / `0x610b9ea6` return to the wrapper call sites.
    - The value of halfword `0x6038705c` when `0x60047195` skips `0x6004728c`. The skip also happens on a free Right, so it does not explain the hold.
    - Whether any caller of `0x6002551e` other than this arrow path takes the mode-8 success stores. This press does not.
    - The A0 buffer address of each pose `ASYNC_READ` / `SYNC_READ` write. Hooking those sites would replace the stand-in.
    - `0x9ab9` is logged after the two `sendEvent` calls and was not matched to a third `sendEvent` entry in the free-Right window.
    - The function that contains `0x6119a51c` has no decompiled entry of its own between `FUN_6119a2c3` (560 bytes from `0x6119a2c3`) and `0x6119ac9f`. The observed caller is the `calls` instruction, not a named function entry.

11. **Recommended next actions:** Read the block returned by `0x610b9ea1` far enough to name the store of the value 1, if a later task needs the producer. Sample `0x6038705c` only if the ring post itself becomes the question. Build nothing from these sites in this task.

12. **Deviations from the brief:** The module-success path and the ring-copy path are unresolved, as section 8 records. The producer of the wrapper word 1 is unresolved. Pose destination addresses were not captured. Two of the four allowed starts were used (04 and 05). No quick-move design was chosen. Run-1 records were not overwritten. `OM_EMU_NVRAM` was left off. `OM_EMU_MODEL` is E147.
