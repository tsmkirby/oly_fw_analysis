# T31 result

1. **Task identifier and brief version used:** T31-link-menu-row. Brief version 2026-12-02, file `brief.md`. Section 0 was followed. OM-Emu, the run-11 harness, the T8 overlay and `ref\` were not modified. One `node26` emulator start. Ghidra was not started.

2. **Research baseline used:** `brief.md`. `design/T3i-design.md`. `AFON-MENU-RESEARCH.md` §8, "How a page-27 row opens its editor". `ref/tasks/T30-v29-harness/dev/codec_v4.mjs` (link bit 180). Run-11 `codec_v3.mjs`. `ref/tasks/T19-settings-export-import/decision.md` lines 19–20 and 41–46. `ref/tasks/T21-reenable-and-tail-reset/decision.md` lines 21–26 and 55. Run-11 harness `session_v5.mjs`, `afon_hooks_v14.mjs`, `plan_v15.mjs`, `real_v24.mjs`. T8 overlay `overlay-combined-t8.csv`. Decompilation `60405865.c`, `604058bc.c`, `60419696.c`, `61203696.c`, `6124f4e5.c`. Image `inputs/00_0100_50000020.decoded.bin`, resource 0106, resource 0101. Hashes are in `work/evidence-manifest.json`.

3. **Work performed:**
   - `python -I work/scripts/static_t31.py` (exit 0). Overlay ranges, page table, descriptors, bindings, UI-id scans.
   - `python -I work/scripts/strtable_t31.py` (exit 0, run twice; the second adds Reset and Hold). English string table.
   - `python -I work/scripts/donor_t31.py` (exit 1 on the first run, a zone-list decode past the record; exit 0 on the rewrite). Donor bytes and the Off/On row list.
   - `node26 work/scripts/t31.mjs 01 --import-check` (exit 0). Imports only. No `runZone`.
   - `node26 work/scripts/t31.mjs 01` (exit 0). The one emulator start. Ledger in `work/out/cmd/ledger.md`.

4. **Files examined:** the brief, `T3i-design.md`, `AFON-MENU-RESEARCH.md` §8, the T8 overlay CSV, the run-11 modules named above, codec v3 and v4, the T19 and T21 decisions, and the five decompiled functions. Addresses used from those files and from the image: page entry `0x6158F0F8`, row table `0x6158CEE8`, descriptors `0x6061912C`, bindings `0x615C540C`, directory `0x615CC934`, face table `0x6037BEDC`, donor descriptor `0x6061ABD0`, donor row `0x6158DC20`, hash buckets `0x62A84970`. No new disassembly.

5. **Files created:** under `work/` only. Every one is listed in `work/evidence-manifest.json`.

6. **Findings:**
   1. STATIC. The T8 overlay's row pieces are the 80-byte relocated list and two stock rows at `0x6031E928`, the 36-byte kind-4 row at `0x6031E978` (id `0x3D6F`, label `0x0DD2`, options `0x6158BA1C`, count 10), the 20-byte UI-238 clone at `0x6031E9A0`, the 72-byte action table at `0x6031EA00` (third record editor `0x1E6`), the 36-byte face record at `0x6031EA48`, and the 120-byte help list at `0x6031EA6C`. 364 bytes. Confirms `T3i-design.md`.
   2. STATIC. English `0x0DD2` is `@A040@AF Target Mode` and `0x01A8` is `Choose the AF target area.`
   3. STATIC. `session_v5.mjs` lines 349–378, when `candidate` is true, redirect the page, source, action and binding pointers and prepend the hash node for `0x3D6F`. The four value hooks answer only that id.
   4. STATIC. `afon_hooks_v14.mjs` does not test `0x3D6F`. It stores the profile with codec v3 into the unnamed `0x5B82` cells and copies key `0x99A1` index 0 or 1 onto the zone byte.
   5. OBSERVED-EMU. With the candidate overlay the page-27 entry has count 3 and the three ids `0x086A`, `0x086B`, `0x3D6F`. The screenshot shows AF Button, two Priority rows, and AF Target Mode with the All glyph, and empty space under the third row.
   6. OBSERVED-EMU. Four Downs from the top Priority row go Priority, AF Target Mode, Priority, Priority. The text list never gains a fourth row. The reading that fits the RAM order is a wrap after index 2.
   7. STATIC. The page table has 66 entries. Page 27's stock count is 2. The same viewer is given count 24 on page 41. `FUN_61203696` caps the page walk at `0x42` and has no row cap. The relocated array has 4 free bytes before the descriptor, so a fourth row does not fit there.
   8. STATIC. UI `0x50` on page 26 is a kind-4 count-2 row on that same viewer. Its descriptor `0x6061ABD0` has values `00 01`. Its face record, key 0 at `0x6037BEDC`, shows On (`0x00C6`) and Off (`0x05B4`). Its help text is the eye-sensor pair.
   9. STATIC. `0x3D70` is absent from the 1712 descriptors, the 416 binding UI fields, the row-table ids, the T8 overlay, and the three backup lists and the My Menu list. It is above the index-getter ceiling `0x3C5F`. Editor `0x20A` is absent from the 416. `0x1E6` is also absent in the stock image and is the zone row's editor at runtime.
   10. OBSERVED-EMU. After the candidate hooks, `0x3D70` and `0x3D71` return mapped 0, index 0, value 0. `0x3D6F` returns mapped `0xA70F`, index 0, value 0.
   11. INFERRED. A Position Link row is the Q1 recipe with UI `0x3D70`, editor `0x20A`, the `0x50` descriptor, and the key-0 Off/On faces. The relocated array cannot grow in place, so the page, source and action tables move. 328 new overlay bytes fit at `0x60322730`, the first free byte after a 418-record binding copy. The label and the help sentence are not chosen: 0101 has no `Position Link`.
   12. INFERRED. The value is codec v4 bit 180, byte 22 bit 4 of the 26-byte record, not the zone byte. The getter and setter gain a second id branch. `storeProfile` has to encode with codec v4 or the bit does not survive.
   13. INFERRED. A second row changes this page's cursor order and its own count. It adds one hash node on bucket `0x70` (14 ROM nodes today; the fullest bucket has 19). It does not by itself enter the T19 backup lists or the My Menu list. T21's reset leaves the unnamed `0x5B82` words, so the bit survives Initialize All Settings. Reusing face key 0 without a private help pointer would show the eye-sensor sentences.

7. **Evidence for each claim:** claim 1, `static-scan.txt` lines 7–15 and 214–235, and `row-recipe.md`. Claim 2, `strings-verified.txt` lines 10–11. Claim 3, `session_v5.mjs` lines 349–378. Claim 4, `afon_hooks_v14.mjs` lines 41, 43–44, 379–396 and 574–576, and `codec_v3.mjs` line 16. Claim 5, `page27-obs.json`, `01-stdout.txt` steps `page-struct` and `page27-shot`, and the PNG. Claim 6, `01-stdout.txt` step `page27-downs`. Claim 7, `static-scan.txt` lines 214, 218, 239 and 242–253, and `61203696.c` lines 32–45. Claim 8, `donor.txt` and `two-choice.md`. Claim 9, `static-scan.txt` lines 257, 322–323, 740, 754 and 782–788. Claim 10, `page27-obs.json` probes. Claims 11–13, `link-row.md`.

8. **Tests and outcomes:** The static scan, the string table and the rewritten donor dump are PASS against the image bytes they print. The emulator session is PASS: exit 0, page count 3, the AF Button screenshot shows three rows. BOUNDARY: the scroll step of the 24-row page was not opened, and no fourth row was added. A boundary is not a failure.

9. **New versus previously established:** Claims 1–4 confirm `T3i-design.md` and `AFON-MENU-RESEARCH.md` §8. Claim 12 confirms codec v4's link bit and that run-11 still encodes with codec v3. Claim 13 confirms T19 and T21 on the unnamed `0x5B82` words. Claims 5–11 and the 328-byte placement are new for this task.

10. **Remaining uncertainties.** The label halfword and the help string id are not chosen. The 143 even halfword hits of `0x3D70` were classed only as not a descriptor id, not a binding field and not a row id. No second stored copy of page 27's count was searched for outside the page table. Page 41 was not opened, so the scroll step is inferred from its count and from the empty space on this screenshot. Face-key values 48 and 49 are used by bindings and are missing from the 96 face-table key fields; they were not proposed as a new key.

11. **Recommended next actions.** Build the row in the harness from `link-row.md`, with `storeProfile` moved to codec v4, and leave `0x3D70` off the T19 lists. Choose the label and the help sentence before a resource edit. Do not expect Initialize All Settings to return the bit to Off.

12. **Deviations from the brief:** none.
