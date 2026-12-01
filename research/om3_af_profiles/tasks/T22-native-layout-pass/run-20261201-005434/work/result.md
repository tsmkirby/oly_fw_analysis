# T22 result

1. **Task identifier and brief version used:** T22-native-layout-pass, brief version 2026-11-30, including section 4 (the correction after Sol's review `run-20261130-221205-review`). Section 0 was followed: static only, no emulator start, Ghidra was not started, nothing under `ref\`, `om-emu\` or the harness was modified. Labels in the findings are `STATIC` or `INFERRED`. Run 1's files under `work/out/` were left in place. The corrected records are `work/out/r2/`.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; Sol's review `ref/tasks/T22-native-layout-pass/run-20261130-221205-review/review.md`; `ref/PROJECT-STATE.md`; `ref/tasks/T4-afon-packaging/decision.md`, `ref/analysis/button-af/readiness/t4-afon-packaging/out/packaging.md` and `out/packaging-c1.md`, `out/listings/head.txt`; `ref/tasks/T4b-afon-boot-order/decision.md` and the T4b README; `ref/HARDWARE-STAGE0-RECORD.md` Findings 2 and 5 and the task-context repair; `ref/HARDWARE-STAGE1-2-LOG.md` (empty owner-log template); the 3,617-row CSV `ref/analysis/button-af/readiness/om-emu-af-acceptance1/proposed-changed-bytes.csv` and the 3,612-row CSV `ref/analysis/button-af/readiness/task-context-placement1/proposed-changed-bytes.csv`; `ref/tasks/T15-afon-persistence-stage/decision-close.md` and the run-11 harness `afon_hooks_v14.mjs`, `codec_v3.mjs`, `session_v5.mjs`, `plan_v15.mjs`, `predicates_v3.mjs`; readiness READMEs and designs named in the inventory, including `T3i-design.md`, `build_overlay_v2.py`, and the T3m README; decisions T17, T18, T19, T20 and the T21 result. Input hashes are in `work/evidence-manifest.json`. Both decoded inputs match the lengths run 1 recorded, and neither contains `olycompress`.

3. **Work performed:**
   - Read Sol's review and the harness, packaging, and stage-0 passages the corrections name.
   - `python -I work\scripts\measure_r2.py`. The first run wrote the overlap, capacity, and profile-read figures. The script was then extended with the helper-byte compare, the four installer holes, and the `olycompress` search. The second run rewrote `work/out/r2/measure.txt` and `work/out/r2/sites.txt`. A third run renamed the 1,792-byte window label and rewrote those same two files.
   - Wrote `work/out/r2/inventory.md` and `work/out/r2/layout.md`.
   - No emulator. No Ghidra. Run 1's `work/out/inventory.md`, `layout.md`, `measure.txt`, and `sites.txt` were not overwritten. Run 1's `sites.txt` still has the wrong proposed byte at `0x60a8f70b`. The corrected dump is `work/out/r2/sites.txt`.

4. **Files examined:** the paths in section 2. Addresses read from `inputs/00_0100_50000020.decoded.bin` are the sites in `work/out/r2/measure.txt` lines 683–708 and the `ff` runs in lines 659–668. The section table itself was not reread; run 1's table stands, and the review confirmed it.

5. **Files created:** `work/result.md`, `work/evidence-manifest.json`, `work/out/r2/inventory.md`, `work/out/r2/layout.md`, `work/out/r2/measure.txt`, `work/out/r2/sites.txt`, `work/scripts/measure_r2.py`. `work/scripts/write_manifest.py` was updated to hash the additional sources. Run 1's files remain. Each file under `work/` is listed in `work/evidence-manifest.json`.

6. **Findings:**
   1. `STATIC` — The decoded main is 33,554,368 bytes and resource 0106 is 143,523,776 bytes. Neither contains `olycompress`.
   2. `STATIC` — `overlay-combined-t8.csv` has 3,262 rows, the same addresses and the same proposed bytes as the T6 overlay. Stock bytes match the decoded main. Two rows propose the stock byte (`0x6031ecbd` and `0x60a8f719`), so 3,260 bytes change. Sources: Z 368, central-edge 2,161, new 718, profile-read 15.
   3. `STATIC` — Both overlays propose `99` at `0x60a8f70b` and `a1` at `0x60a8f70a`. The little-endian immediate is `0x99a1`. The 3,617-row archive and the 3,612-row proposal both propose `9f` at `0x60a8f70b`, so their immediate is `0x9fa1`. The difference from either archive is the high byte. Thirteen other profile-read rows match both archives. `0x60a8f719` proposes stock `ff` and is in neither archive.
   4. `STATIC` — Against the 3,617-row CSV: 3,214 shared addresses, 2,289 the same proposed byte, 925 different, 48 overlay-only, 403 archive-only. Against the 3,612-row CSV: 3,208 shared, 2,320 the same, 888 different, 54 overlay-only, 404 stage-only. Z is 349 shared and 182 different against each. The two archives also differ from each other (37 only in the 3,617-row file, 32 only in the 3,612-row file, 931 shared addresses with a different byte).
   5. `STATIC` — In the section-1 `ff` run `[0x6031e910, 0x6031f000)`, free stock-`ff` bytes are 468 (overlay), 114 (3,617-row archive), and 70 (union). Largest windows: 336, 32, and 32. In the section-4 run `[0x60a8f088, 0x60a8f800)` the same three counts are 61, 62, and 61, and each largest window is `[0x60a8f7d5, 0x60a8f800)` of 43. The 3,612-row proposal is a separate occupancy: 119 and 62 alone, 69 and 61 in union with the overlay.
   6. `STATIC` — Z's 368 bytes split as 4 (profile byte and three leading bytes), 8 (provider halfwords 2154, 2155, `0x3D6F`, 0), 72 (two copied page rows), 36 (kind-4 row), 20 (descriptor), 72 (action table), 36 (face), and 120 (help). The eight bytes at `[0x6031e9b8, 0x6031e9c0)` are central-edge zeros in all three CSVs, not Z. The session replaces them at runtime with the node.
   7. `STATIC` — The recorded installer sizes are 66 bytes of ENSURE at `0x6031ead0` and 105 bytes of IRQ installer at `0x6031eb12`. Both current CSVs name that body and list 167 changed rows in the 176-byte gap. Four addresses inside the 171-byte span are stock `ff` and are in neither CSV. The older 174-byte consolidated installer is a different, superseded body. The overlay does not patch `0x6017a5fc`.
   8. `STATIC` — T4's default-writer site `0x604193ca` is 7 bytes beginning `04 46 04 1c 24 70 17`. The pose-copier return address `0x604193c7` is the preceding bytes `df e0 14`. Run-11 does not hook `0x604193ca`. It tests `0x604193c7` inside the setter hook at `0x60063431`. Getter `0x6041931e` is 5 bytes and setter `0x6041937f` is 6 bytes, as T4 counted. Mapped `0x60419446`, index `0x60419696`, the profile getter and setter, both display calls, and the editor-copy entry `0x6119af02` do not have an established displaced length in this pass.
   9. `INFERRED` — The harness behaviour a native image keeps, beyond the image rows, is the lifecycle in `work/out/r2/inventory.md`: MODE set and clear, the direct exit and the size-menu exit, copy-return restoration, the five working-copy cells and the two carried values, pose-gate termination on key or dial input, a refresh of both `0x1db1` and `0x1dc1`, and settle order (RAM store of the thirteen unnamed words, then reload, then the writer). The thirteen setter calls are not the stock settings save. The state-log address, the key and dial sites, and the refresh call site are unresolved.
   10. `INFERRED` — The two layouts conflict as drawn. A reconciled native layout is not established. The incomplete code sketch, with no I-cache allowance, is 862–1,696 bytes and still omits the lifecycle in finding 9. No listed tail is as long as the high end. The section-5 tail of 608 bytes is shorter than the low end. The union's largest holes are 32 and 43 bytes, and the 48-byte helper has no free window in the three tails. I-cache length for a runtime code store, including the editor-copy case, is open.

7. **Evidence for each claim:**
   1. `work/out/r2/measure.txt` lines 2 and 739.
   2. `work/out/r2/measure.txt` lines 3–13.
   3. `work/out/r2/sites.txt` and `work/out/r2/measure.txt` lines 115–131.
   4. `work/out/r2/measure.txt` lines 150–233.
   5. `work/out/r2/measure.txt` lines 297–424 and 553–668. The intervals are in `work/out/r2/layout.md` section 1.
   6. `work/out/r2/measure.txt` lines 16–147 and 105–113. Builder match: `build_overlay_v2.py` lines 10–11 and 24–25. T3i line 3. Session node write: `session_v5.mjs` lines 367–369.
   7. `HARDWARE-STAGE0-RECORD.md` lines 436–440 and 701–705; `work/out/r2/measure.txt` lines 275–294 and 724–736.
   8. `packaging.md` lines 114–126; `work/out/r2/sites.txt`; `afon_hooks_v14.mjs` lines 546–568; `session_v5.mjs` lines 352–358.
   9. `work/out/r2/inventory.md`, the lifecycle section, with the harness lines cited there. T15 close lines 18–22; T19 decision lines 19–20; T20 decision lines 38–40.
   10. `work/out/r2/layout.md` sections 3 and 6; `work/out/r2/inventory.md` sizes section; `work/out/r2/measure.txt` lines 660–673.

8. **Tests and outcomes:**
   - Overlay stock bytes against the decoded main: PASS. 0 mismatches (`measure.txt` line 8). Both archives: 0 stock mismatches (line 722).
   - T8 and T6 proposed bytes: PASS. 0 mismatches (line 7).
   - Profile byte `0x60a8f70b`: both overlays `99`, both archives `9f` (lines 119 and `sites.txt`). This corrects run 1's finding 10.
   - Overlap with the 3,612-row CSV: 3,208 shared and 888 different (lines 156–161). Z overlap 349 holds for both archives.
   - Capacity: 468 / 114 / 70 in the section-1 run, and 61 / 62 / 61 in the section-4 tail, largest window 43 (lines 299, 315, 392, 555, 574, 614).
   - No emulator run was started. No Ghidra run.

9. **New versus previously established:**
   - Findings 1 and the section bounds confirm T4 and run 1.
   - Finding 3 corrects run 1's finding 10 and `work/out/sites.txt`. The immediate `0x99a1` is produced by the high byte.
   - Finding 4's 3,617-row half confirms run 1. The 3,612-row half is the separate stage-0 proposal Sol counted (3,208 and 888).
   - Finding 5 replaces run 1's single 113-byte remainder with a count per placement.
   - Finding 6 corrects run 1's treatment of the 84-byte T3a span as one provider list, and takes the node out of Z. The eight zeros were already central-edge rows.
   - Finding 7 corrects run 1's use of the 174-byte body as the budget for a CSV whose reason is the task-context installer. T4b's hook-point executions stay stock executions.
   - Finding 8 reconciles T4's `0x604193ca` with the run-11 setter. Run-11 follows T4 in not patching it, and goes past T4 by still hooking the mapped and index getters.
   - Findings 9 and 10 replace run 1's findings 15, 16, and 19 where those treated host wrappers and the 2,300-dword snapshot as having no native behaviour, and where the conclusion said a native layout was not feasible inside a 113-byte remainder. The corrected conclusion is the conflict and the missing reconciliation. T4 and T4b's binding coverage gaps are restated, not closed.

10. **Remaining uncertainties.** Whether either `0x216` record is unread, including walks 2 and 3, a scan past index 151, indexed readers, page 28, and the editor routes T4 and T4b did not run. Physical reset order, per consumer, of the descriptor build, the hook point, the first bucket read, the first directory walk, and, for a new key only, the settings registry. Whether section 7's word2 means a transform, an integrity check, or a particular physical order. Q6 for every tail, including section 10. Displaced lengths at the unresolved sites. I-cache length. The lifecycle code that the 862–1,696 sketch does not contain. The cursor-editor boundary in the T15 close remains outside this layout.

11. **Recommended next actions.** Keep the three installer baselines distinct in any later budget. A static reader search that ties or excludes the remaining multiply-by-24 sites, and a reference check of any tail before it is treated as free. Finish or bound the flash-callee walk for mode `0x10200`. A physical-reset watch is hardware evidence, and a one-byte section-7 survival probe would not by itself close the loader question. Do not assemble an image from the sketch.

12. **Deviations from the brief:** none. Section 4's new records are under `work/out/r2/`. Run 1's records were kept.
