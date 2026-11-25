# T15c result

1. **Task identifier and brief version used:** T15c, brief version 2026-11-25. Emulator trace of how the AF-ON editor initializes from working-copy cells `0x8b54[1338]`, `[1646]`, `[1648]`, `[163]` and `[240]`.

2. **Research baseline used:** `ref/tasks/T15b-afon-editor-store-leak/decision.md`; `ref/tasks/T15-afon-persistence-stage/decision-run1.md` and `decision-run2.md`; v14 harness `afon_hooks_v10.mjs` in `run-20261125-142809`; v15 harness `afon_hooks_v11.mjs` in `run-20261125-172132`; T15b `run-20261125-145956` scripts and disassembly; retained v14 and v15 `log.jsonl`; retained `nvram-p-a-save.json` and `nvram-p-k2-save.json`; T13d real `identity.json` for the `valueFrom` half cells. Main image SHA-256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33554368 bytes) and resource image SHA-256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059`, both recorded in `work/out/cmd/01-stdout.txt` line 2 and matching `inputs/00_0100_50000020.decoded.bin` and `inputs/02_0106_458c0020.decoded.bin`. No OM-Emu patch was applied. `OM_EMU_MODEL=E147`, `OM_EMU_NVRAM=off`. Node was `node26`.

3. **Work performed:**
   - `node26 work/scripts/static.mjs`. No emulator. Walked the UI registration, compared the retained M images, compared the retained v14 and v15 `zcand` targets, and checked the T13d zk1e targets against the T15 v14 log. Wrote `work/out/static.json` and `work/out/value-from.json`. Not a counted start.
   - `node26 work/scripts/observe.mjs --dry`. Imports the v14 and v15 harnesses, builds the session environment, checks every `valueFrom` op, and exits without `runZone`. Stdout ended in `dry-ok`. Not a counted start.
   - Counted start 1: `node26 work/scripts/observe.mjs v14 zcand`. Exit 0. `work/out/cmd/01-*.txt`. Session ok, 48895 ms, 7 entries.
   - Counted start 2: `node26 work/scripts/observe.mjs v14 candidate`. Exit 0. `work/out/cmd/02-*.txt`. Session ok, 43003 ms, 2 entries.
   - Counted start 3: `node26 work/scripts/observe.mjs v14 p-a-save`. Exit 0. `work/out/cmd/03-*.txt`. Session ok, 75618 ms, 3 entries.
   - Counted start 4: `node26 work/scripts/observe.mjs v15 zcand`. Exit 0. `work/out/cmd/04-*.txt`. Session ok, 55954 ms, 7 entries.
   - Four counted starts. The cap is five. Instrumentation was memory watches and getter/setter notes that call the installed hook afterwards. No hook answer was changed.

4. **Files examined:**
   - Harness: `afon_hooks_v10.mjs` (mirror `0xa031eeb0`, pose `0xa32c568c`, banks at lines 45–82), `afon_hooks_v11.mjs` (`restoreWork` lines 271–294, `WORK_LEAK` line 48, `noteEntry` lines 233–245), `plan_v4.mjs`, `plan_v5.mjs`, `real_v11.mjs`, `real_v12.mjs`.
   - Disassembly: `disasm-setter-b1.txt` lines 103–108 (`0x60063511`–`0x6006351B`); `disasm-reader-b1.txt` lines 160–162 (`0x60063A58`); `listings-5b82.txt` line 788 (`0x60062E60`).
   - Call sites, bytes dumped from `inputs/00_0100_50000020.decoded.bin`: `0x60419877` `dd ba 9b c4 ff f0 28`; `0x6041A1FB` `dd 85 91 c4 ff c0 0c`.
   - Retained logs and NVRAM under the two run records, and `ref/tasks/T13d-display-proof/run-20261124-192825/work/out/t13d4-identity/identity.json`.
   - Traces written this task: `work/out/obs-v14-zcand/`, `obs-v14-candidate/`, `obs-v14-p-a-save/`, `obs-v15-zcand/`.

5. **Files created:** `work/scripts/static.mjs`, `work/scripts/observe.mjs`, `work/scripts/make-manifest.mjs`, `work/out/static.json`, `work/out/value-from.json`, `work/out/entry-cells.md`, `work/out/readers.md`, `work/out/cmd/01` through `04` command, exit, stdout and stderr, the four `obs-*` session directories, `work/result.md`, `work/evidence-manifest.json`. Every path is listed in the manifest.

6. **Findings:**

   1. `OBSERVED-EMU` The first AF-ON entry of v14 `zcand`, `candidate` and `p-a-save` is the stock value: `163=2`, `240=2`, `1338=1646=1648=526`, and the mirror zone of banks 0, 2 and 4 is 2 and their position is 526. Each position cell equals its own bank. `163` and `240` equal the zone of `bank()`.

   2. `OBSERVED-EMU` At every later v14 entry the three position cells still equal their own banks' mirror positions. Landscape carries the position in `1338` (409, 292, 175, 58). EXIF 6 carries it in `1648`. EXIF 8 carries it in `1646`. `163` and `240` equal the edited bank's zone except at `zcand-enter-z5`, where `163=0` equals zone 0 and `240` is still 10.

   3. `OBSERVED-EMU` While MODE is 1 the move writes one index: landscape (pose 1, bank 0) writes `1338`, EXIF 6 (pose 2, bank 4) writes `1648`, EXIF 8 (pose 4, bank 2) writes `1646`. The zone dial, landscape only, writes `163` and then `240` through the same setter.

   4. `STATIC` The setter body reads the old cell at `0x60063511` (`76`, `mov (A2),D1`), compares it with the new value, and stores at `0x60063519` (`f0 1e`, `mov A3,(A2)`) and `0x6006351B` (`f3 f8`). The getter loads the cell at `0x60063A58` (`f3 08`, `mov (D2,A0),D0`).

   5. `OBSERVED-EMU` On a MODE 1 move the first read of the cell is that setter load, and the setter's caller return is `0x6041987E`. The getter then reads the stored value back and returns to `0x6041A202`. The up-key's new position is already the setter argument: v15 z1–z3 stored 409, 292, 175 and 58 while the cell at the call was 526.

   6. `OBSERVED-EMU` v15's cell state first differs at `zcand-enter-z1`: `1338` is 526 and bank 0's mirror position is 409. v14 has both at 409. `163` and `240` match v14 at every entry.

   7. `OBSERVED-EMU` The published 10-byte target first differs at `zcand-z5-af-down`. v14 after is `[58,0,0,0,1,0,1,0,0,0]`. v15 after is `[14,2,0,0,1,0,1,0,0,0]`. The position word is the little-endian u16: 58 in v14, 526 in v15. Bytes 14, 2 are 526, the stock value the restore writes. `163` and `240` are 1 in both.

   8. `OBSERVED-EMU` Through `zcand-z4-up-up`, v15's bank-0 mirror position is still 58 while `1338` is 526. During `zcand-z4-dial` the mirror position becomes 526. There is no setter of `1338` on that operation. The getter of `1338` returns 526. The target record after the dial still matches v14. z4's press then publishes 526 in both versions. z5 publishes the mirror position it inherited: 58 in v14, 526 in v15.

   9. `INFERRED` The z4 dial is the step that copies the cell the getter just returned into the bank-0 mirror. That is why the z5 press publishes 526 after the restore and 58 in the accepted session. The up keys of z1–z3 do not depend on the cell, which is why their targets still match.

   10. `STATIC` The decision's mechanism holds: `restoreWork` puts `1338`, `1646` and `1648` back to the entry snapshot on leave (`afon_hooks_v11.mjs` lines 274–284), the next entry therefore sees 526, and z5 publishes that 526. The decision's phrase "position 14" is the first byte of that u16.

   11. `STATIC` Index 163 is UI id 163, `MODE_AF_AREA_TYPE`, registration `0x606257e8` bytes `a1 99 00 00`, live key `0x99a1[0]`, working-copy address `0x629529b0`, M offset 205488. Index 240 is UI id 240, `MODE_AF_AREA_TYPE_SAVE`, registration `0x6062591c` bytes `d1 90 00 00`, live key `0x90d1[0]`, address `0x62952ae4`, M offset 205796. Index 1338 is `MODE_AF_FRAME_POS` (`0x5962[0]`), 1646 is `MODE_AF_FRAME_POS_CCW` (`0x5962[2]`), 1648 is `MODE_AF_FRAME_POS_CW` (`0x5962[4]`).

   12. `OBSERVED-EMU` Before the drive loop, MODE 255, `0x60062E60` writes 0 to all five cells and the setter store writes the stock 2 and 526. In `p-a-save` and `candidate` those are the only writes of `163` and `240`. In `zcand` the dial writes them again while MODE is 1. No traced session writes them while MODE is 0.

   13. `DATA` In the retained M images, indexes 163 and 240 are 2 in both `p-a-save` and `p-k2-save`. The only `0x8b54` differences are 1338 (292 against 526, offset 210188) and 1648 (409 against 526, offset 211428). 1646 is 526 in both, because the EXIF 8 editor writes 409 and then 526.

   14. `INFERRED` Run 1's store comparison did not list 163 and 240 because `p-a-save` never changes them from the stock 2, which is also K2's saved value. The zone sequence that changes them is `zcand`, and `zcand` is not the compared save.

   15. `INFERRED` The smallest change that keeps the stock cells at the K2 value after editor exit, and gives the editor the accepted cursor, is: at entry, write `0x8b54[1338]` from the bank-0 mirror position, `[1646]` from bank 2, and `[1648]` from bank 4; at leave only, write 526 back into those three dwords on both aliases. Leave `163` and `240` unrestored. The value restored at leave is the stock 526, including when the entry snapshot would also have been 526. v15 restored the entry snapshot, so after the first leave every later snapshot was already 526 and the seed from the mirror never happened.

   16. `INFERRED` Seeding works on the observed timeline. At v15 z1–z4 entry the mirror still holds 409, 292, 175 and 58 while the cell is 526. Writing the mirror into the cell before `0x60063511` restores the v14 entry value. At v15 z4 entry the mirror is still 58, so the seed keeps the z4 dial from publishing 526 into the mirror, and z5 starts from 58. Routing only the getter is late: the getter on a move runs after the store.

   17. `INFERRED` Routing the getter and the setter of these indexes to the mirror while MODE is 1 answers the calls, and the native load at `0x60063511` still reads the working-copy cell unless that load is redirected too. The z4 dial changed the mirror with no setter call of `1338`, so a setter-only route does not cover the read that carried 526 into the mirror.

7. **Evidence for each claim:**

   1. `work/out/obs-v14-zcand/entries.jsonl` line 1; `obs-v14-candidate/entries.jsonl` line 1; `obs-v14-p-a-save/entries.jsonl` line 1. K2 position 526: `work/out/static.json` lines 98–131.
   2. `entries.jsonl` lines 2–7 in the three v14 sessions. The z5 lag is `obs-v14-zcand/entries.jsonl` line 6 (`equalZone` 240 false).
   3. `work/out/obs-v14-p-a-save/calls.jsonl` lines 10–13, 17–18, 25–28. Zone sequence: `obs-v14-zcand/entries.jsonl` lines 1–7 and the setter hits at `0x60063511` in `hits.jsonl`.
   4. `disasm-setter-b1.txt` lines 103–108; `disasm-reader-b1.txt` lines 160–162. Bytes at those addresses in `inputs/00_0100_50000020.decoded.bin`.
   5. `obs-v14-zcand/hits.jsonl` lines 16–19. Setter return `0x6041987E` and getter return `0x6041A202` on `obs-v14-p-a-save/calls.jsonl` lines 10–11. v15 absolute stores: `obs-v15-zcand/calls.jsonl` lines 12, 24, 36.
   6. `obs-v14-zcand/ops.jsonl` line 29 against `obs-v15-zcand/ops.jsonl` line 29. v15 entries: `obs-v15-zcand/entries.jsonl` lines 2–6.
   7. `obs-v14-zcand/ops.jsonl` line 107 against `obs-v15-zcand/ops.jsonl` line 107. Retained logs: `work/out/static.json` lines 150–219, same got and want as `decision-run2.md` lines 3–5.
   8. `obs-v15-zcand/ops.jsonl` lines 79–80 and 107. Getter: `obs-v15-zcand/calls.jsonl` line 49. v14 mirror stays 58: `obs-v14-zcand/ops.jsonl` line 107.
   9. From claims 5 and 8. No separate run of a patched hook.
   10. `afon_hooks_v11.mjs` lines 48 and 271–294. `decision-run2.md` lines 9–16. The byte split is claim 7.
   11. `work/out/static.json` lines 11–31 and 78–132.
   12. `obs-v14-zcand/hits.jsonl` lines 1–15. `listings-5b82.txt` line 788. `p-a-save` summary `agg` has one setter store of `163` and of `240`, the boot store. Candidate MODE 0 writes are of `1338` only (`obs-v14-candidate/calls.jsonl` lines 22–25).
   13. `work/out/static.json` lines 78–148.
   14. From claims 12 and 13.
   15. From claims 6, 8 and 10, and from v15 leaving `163` and `240` unrestored while they still match v14 (claim 6). Description only. Not implemented.
   16. v15 entry mirror values: `obs-v15-zcand/entries.jsonl` lines 2–5. The init read is claim 5.
   17. The native load is claim 4. The dial has no setter and still moves the mirror: claim 8.

8. **Tests and outcomes:**
   - v14 `zcand`: PASS. Exit 0, `summary.json` `ok: true`. Targets match the retained v14 identity log through z4 and through the accepted z5 record `[58,0,0,0,1,0,1,0,0,0]`.
   - v14 `candidate`: PASS. Exit 0, `ok: true`, two editor entries.
   - v14 `p-a-save`: PASS. Exit 0, `ok: true`, three editor entries. Stderr of all four starts is empty.
   - v15 `zcand`: the session exited 0 and `ok: true` because this trace does not stop on a failed relation. The target comparison FAIL at `zcand-z5-af-down` reproduces `decision-run2.md`: got `[14,2,0,0,1,0,1,0,0,0]`, want `[58,0,0,0,1,0,1,0,0,0]`. 125 operations have identical before and after targets; the press is the first whose after-target differs. `zcand-z5-af-up` differs in its before-target and its after-target matches.
   - Process cap: PASS. Four counted starts, all exit 0. Dry import and `static.mjs` started no emulator session.
   - Fix options: BOUNDARY. Described and not run.

9. **New versus previously established:**
   1. Confirms the stock cursor used by `decision-run2.md` §"What the restore did" (entry value 526) and T15b's leaked cells.
   2. New. The per-entry equality, including the `240` lag at z5, was not in the decisions.
   3. New. Pose-to-index for the MODE 1 editor, measured in `candidate` and `p-a-save`.
   4. Confirms the T9b setter and getter listings at those addresses.
   5. New. The initializing read is the setter compare-load, and the up-key value does not come from the cell.
   6. New measurement of the cell-versus-mirror split that `decision-run2.md` inferred.
   7. Confirms `decision-run2.md` lines 3–5. Corrects the wording "position 14": the published position is 526.
   8. New. The mirror is rewritten on `zcand-z4-dial`, before the z5 press.
   9. `INFERRED` from 5 and 8. Extends the decision's mechanism.
   10. Confirms `decision-run2.md` lines 9–16 in substance.
   11. New names for 163 and 240. The decision said their identity was unknown (`decision-run2.md` line 18). Confirms T15b's names for 1338, 1646 and 1648.
   12. New. Who writes 163 and 240, and at which MODE.
   13. Confirms T15b's store diff (1338 and 1648) and adds that 163, 240 and 1646 compare equal.
   14. New answer to why run 1 missed 163 and 240. `decision-run1.md` compared the `p-a-save` store.
   15. New, `INFERRED`. The brief asked for this description and forbade implementing it.
   16. `INFERRED` from the v15 entry rows. New.
   17. `INFERRED`. New bound on the getter-and-setter option.

10. **Remaining uncertainties.**
    - The z4 dial's copy from the cell into the mirror is inferred from the getter return and the mirror change on that operation. The firmware store into the mirror was not given its own watch.
    - Whether seeding at entry and restoring 526 at leave reproduces the nine accepted sessions is untested. This task did not implement it.
    - `zcand-z5-af-up` was not in the retained v15 log, because that run stopped at the press. Its after-target matched here while the cell still differed. That is one operation past the failure.
    - The MODE-not-1 halfword read at `0x6006143A` was counted and not decoded in place. It is outside the editor.

11. **Recommended next actions.**
    - One identity run, after a harness change that is not part of this task: seed `1338`, `1646` and `1648` from mirror banks 0, 2 and 4 at entry, and restore 526 on both aliases only in `leave`. Compare `zcand` targets with the v14 log, and compare a `p-a-save` M image with K2 at offsets 210188, 211420 and 211428.
    - Leave `163` and `240` out of that restore. A run that restores them to 2 would show whether the zone carry in `zcand` depends on them.
    - Watch the mirror position of bank 0 across `zcand-z4-dial` in that seeded run. The accepted result is that it stays 58.

12. **Deviations from the brief.** The four counted starts each ran one plan session with passthrough notes. Two method notes: `zcand`'s `valueFrom` numbers were read from the retained T13d real identity after those zk1e targets matched the T15 v14 log, because a start may run only one plan session; the v15 session was not stopped at the failing relation, and the hook answers were unchanged. The first differing target is the operation the retained run stopped on. No harness file, no file under `ref/`, and no OM-Emu file was modified. The fix was not implemented.
