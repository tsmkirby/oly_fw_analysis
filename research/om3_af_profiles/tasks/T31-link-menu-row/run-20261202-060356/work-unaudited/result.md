# T31 result

1. **Task identifier and brief version used:** T31, brief version 2026-12-02. Design inputs for an AF-ON Position Link menu row. No row was built. The overlay, the harness, OM-Emu, and `ref` were not modified.

2. **Research baseline used:** `brief.md`. `design/T3i-design.md` (the row recipe). `ref/tasks/T30-v29-harness/dev/codec_v4.mjs` (link bit 180). `ref/tasks/T19-settings-export-import/decision.md` lines 19–20 and 41–46. `ref/tasks/T21-reenable-and-tail-reset/decision.md` lines 21–26 and 55. Run-11 harness `session_v5.mjs`, `afon_hooks_v14.mjs`, `plan_v15.mjs`, `real_v24.mjs`. T8 overlay `overlay-combined-t8.csv`. Decompilation `60405865.c`, `604058bc.c`, `60419696.c`, `61203696.c`, `6124f4e5.c`. Image `inputs/00_0100_50000020.decoded.bin`, resource 0106, resource 0101. Hashes are in `work/evidence-manifest.json`. The session's own helper line records the image sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` and the full 0101 sha256 `6d2bef74b4b2fa089f271529482f96505a170b91e79ab9b1a13f3ce8f7918226`; the manifest recomputes them.

3. **Work performed:**
   - `python -I work/scripts/static_t31.py` (exit 0). Wrote `work/out/static-scan.txt`.
   - `python -I work/scripts/strings_t31.py` (exit 0). Its string texts are not used. The structural scan in `static-scan.txt` is.
   - `python -I work/scripts/strtable_t31.py` once against the unmapped address `0x615A16A0` (exit 1, map did not terminate), then against the E147 port `0x61600E54` (exit 0). Wrote `work/out/strings-verified.txt` (the string record).
   - `python -I work/scripts/donor_t31.py` (exit 0). Captured as `work/out/donor.txt`.
   - `node26 work/scripts/t31.mjs 01` before the resolve hook (exit 1). Import failed. No `runZone`.
   - `node26 work/scripts/t31.mjs 01 --import-check` (exit 0). Stopped before `starts.log` and before `runZone`.
   - `node26 work/scripts/t31.mjs 01` (exit 0). The one emulator start. Ledger: `work/out/cmd/ledger.md`.
   - `node26` v26.12.1. Ghidra was not started.

4. **Files examined:** the sources listed in the manifest. Addresses used from the decompilation are in the claims below. `work/out/static-scan.txt` face and label texts are from a walk that did not stop on an empty UTF-16 string. Those texts are discarded. English strings in the claims come from `strings-verified.txt` and `donor.txt`.

5. **Files created:** everything under `work/` listed in the manifest, including this file. The manifest file is not an entry in its own outputs list.

6. **Findings:**

   1. STATIC. The row-making overlay is 364 bytes in six ranges: source list plus relocated rows `0x6031E928..0x6031E978` (80), the kind-4 row `0x6031E978..0x6031E99C` (36), descriptor `0x6031E9A0..0x6031E9B4` (20), action table `0x6031EA00..0x6031EA48` (72), face `0x6031EA48..0x6031EA6C` (36), help `0x6031EA6C..0x6031EAE4` (120). Detail in `work/out/row-recipe.md`.
   2. STATIC. UI id `0x3D6F`. Label string `0x0DD2` = `@A040@AF Target Mode`. Help string `0x01A8` = `Choose the AF target area.`
   3. STATIC. Hash registration of `0x3D6F` is a runtime node at `0x6031E9B8` prepended to bucket `0x62A84B2C`. The ROM builder chains exactly 1712 descriptors and has no spare node (`60405865.c` lines 14–43). Lookup matches the id and has no length cap (`604058bc.c` lines 10–18).
   4. STATIC. The menu UI id is answered in `session_v5.mjs` lines 352–358: value getter `0x6041931E` returns the byte at `0xA031E920`, setter `0x6041937F` writes that byte and `0x6031E920`, mapped getter `0x60419446` returns `0xA70F`, index getter `0x60419696` returns 0. Any other id passes through. `afon_hooks_v14.mjs` does not test `0x3D6F`. It stores the profile with codec v3 into the unnamed `0x5B82` cells (`afon_hooks_v14.mjs` lines 41 and 379–396) and copies key `0x99A1` index 0 or 1 onto the same zone byte (lines 574–576).
   5. OBSERVED-EMU. Session 01, candidate overlay, page-27 pointer `0x6031E930`, count 3, three rows `0x086A`, `0x086B`, `0x3D6F`. Screenshot `work/out/screens/page27-01-page27.png` shows all three on one screen, with empty space under the third. `work/out/page27.md`.
   6. OBSERVED-EMU. Getter probe, registers restored, no trial write. `0x3D6F` mapped `0xA70F`, index 0, value 0. `0x3D70` and `0x3D71` mapped 0, index 0, value 0.
   7. STATIC. Stock page 27 has 2 rows. The constructor loops at most 66 pages and reads the matched entry's count (`61203696.c` lines 32–45). The same viewer draws a page of 24 rows (page 41, entry `0x6158F210`). No row-count cap was found in that function.
   8. STATIC. The relocated array cannot grow in place. Four stock `FF` bytes sit between `0x6031E99C` and the descriptor.
   9. STATIC. The Off/On donor is UI `0x50` at row `0x6158DC20` (page 26, kind 4, count 2, options `0x6158B0C8`: value 0 = `0x05B4` Off, value 1 = `0x00C6` On). Descriptor `0x6061ABD0`, values `00 01`, count 2, stride 1. Face key 0, record `0x6037BEDC`, count 2, list `0x61574B44` (On `0x00C6`, Off `0x05B4`). Bindings `0x615C6624` editor `0x7C` and `0x615C663C` editor `0x23E`. The shared help on that face record is the eye-sensor pair `0x063D` / `0x0CB0`. `work/out/two-choice.md`.
   10. STATIC. `0x3D70` is absent from the descriptor table, the binding UI fields, the overlay, the three T19 backup lists, and My Menu, and it is above the index-getter ceiling `0x3C5F`. Editor `0x20A` is absent from the 416 binding records. `0x1E6` is absent in the stock image and is the zone row's editor in the candidate session.
   11. INFERRED. A Position Link row adds 328 overlay bytes at `0x60322730..0x60322878`: source list 8, row array 144, descriptor 20, action table 96, face 36, help 24. Runtime writes follow the Q1 pattern: page count 4, source count 4, action count 4, binding count 418 with editor `0x20A`, and a hash node on bucket `0x62A84B30`. `work/out/link-row.md`.
   12. INFERRED. The value getter and setter for `0x3D70` read and write codec v4 bit 180 (byte 22, bit 4) of the 26-byte record in the unnamed `0x5B82` cells. The mapped getter stays at its observed 0, so it does not return the `0xA70F` sentinel. The index getter needs no hook. `storeProfile` has to encode with codec v4 or the bit does not survive. That harness change was not made.
   13. INFERRED. Appending at index 3 leaves indexes 0–2 in place and makes Down from AF Target Mode land on the new row. The hash insert is a different bucket from `0x3D6F` and does not extend the 1712-record ROM loop. T19: the unnamed `0x5B82` record is not exported, and `0x3D70` is on none of the backup lists; leave it off them. T21: Initialize All Settings does not clear that record, so the bit survives a reset.
   14. STATIC. Resource 0101 contains no `Position Link` string. The row label and the help sentence are not chosen.

7. **Evidence for each claim:** claim 1, `static-scan.txt` lines 8–15 and 213–235, and `row-recipe.md`. Claim 2, `strings-verified.txt` lines 4–5. Claim 3, `60405865.c` lines 14–43, `604058bc.c` lines 10–18, `session_v5.mjs` lines 367–369. Claim 4, `session_v5.mjs` lines 352–358, `afon_hooks_v14.mjs` lines 41, 379–396, 574–576. Claim 5, `01-stdout.txt` steps `page-struct` and `page27-shot`, and the PNG. Claim 6, `01-stdout.txt` step `ui-probe`. Claim 7, `static-scan.txt` lines 242–249, `61203696.c` lines 32–45. Claim 8, `static-scan.txt` line 239. Claim 9, `donor.txt` and `two-choice.md`. Claim 10, `static-scan.txt` lines 257, 312, 855–861, `donor.txt` line 31. Claims 11–13, `link-row.md`, with the addresses in that table. Claim 14, UTF-16 and ASCII search of the 0101 file, no match (`two-choice.md`).

8. **Tests and outcomes:**
   - Overlay against the image, stock mismatches 0. PASS.
   - English anchors `0x124F`, `0x1279`, `0x0DD2`, `0x01A8` match the known strings. PASS.
   - Session 01 exit 0, screenshot written, page count 3. PASS.
   - `0x3D70` getter probe returns 0 and does not take the `0x3D6F` branch. PASS.
   - A fourth row was not added, and page 41 was not opened, so the scroll step is not an observation. BOUNDARY.
   - `Position Link` is absent from 0101, so no label string was selected. BOUNDARY.

9. **New versus previously established:** Claims 1–4 confirm `T3i-design.md` (action, binding, descriptor, row, face, help, the four hooks, the section-7 redirects). The placement of those bytes inside the T8 combined CSV, and the 4-byte gap that blocks an in-place fourth row, are new relative to T3i, because central-edge now occupies `0x6031E9B4..0x6031EA00`. Claim 4 locates the UI-id hooks in `session_v5.mjs`; T3i describes the hooks and does not name that file. Claims 5–6 are new observations. Claim 7 confirms the page table in `static-scan.txt` and the constructor. Claim 9 is new. Claims 10–14 are new, and 13 is grounded in the T19 and T21 decisions rather than a new measurement of backup or reset.

10. **Remaining uncertainties:** The two Priority rows extract as the same string, so the Down log does not by itself name which stock row is highlighted. The visible window's scroll, as opposed to its capacity, was not observed. No image-wide search was made for a second stored copy of page 27's count. The label and help sentence for Position Link do not exist in 0101. The stock mapped getter's fall-through for an id above `0x3C5F` was observed to return 0 for `0x3D70` and `0x3D71` in this session; the decompilation of that fall-through was not used as the evidence.

11. **Recommended next actions:** Add the 328 bytes and the runtime redirects in `link-row.md` only when a label string and a help sentence have been chosen. Point the store at codec v4 in the same change as the setter. Keep `0x3D70` off the T19 lists. Decide whether a reset should leave the bit, which is what T21 already does for the rest of the record.

12. **Deviations from the brief:** The harness import `../../ref/...` does not resolve in this checkout, because the run directory has no `ref` junction. `work/scripts/t31.mjs` resolves those specifiers onto this workspace `ref`. No harness file was edited. One node process that only reads 0101 (`lang_t31.mjs`) was started and did not return; it never called `runZone` and is not one of the three starts. If it returns, it writes `work/out/strings-enu.txt`. That write is not the string record. The record is `work/out/strings-verified.txt`. Shell redirection of the session command was rejected by the runner, so `01-stdout.txt` is the process stream as captured for that command, `01-stderr.txt` is empty, and `01-exit.txt` is 0. Ghidra was not started; the claims use the existing decompilation and the image bytes.
