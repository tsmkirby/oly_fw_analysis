# T36 result

1. **Task identifier and brief version used:** T36, how to show the owner's text for the Position Link row. Brief version 2026-12-03. Section 0 overrides the template's `DATA` and `HYPOTHESIS` labels; every claim below is `OBSERVED-EMU`, `STATIC`, or `INFERRED`.

2. **Research baseline used:** `brief.md`; `TASK.md`; `templates/result.md`; `ref/tasks/OWNER-2026-12-03/decision-owner.md` (label `AF-ON Position Link`, help `Use the AF target position for AF-ON. AF-ON keeps its own target mode.`); T31 `decision.md` and `strings-verified.txt` (0101 has no `Position Link`; placeholder label `0x122b`); `T3i-help.md` for the help-record shape; `ref/tasks/T26-image-tail-past-section-10/decision.md` (container sum, tail gap); `om-emu/emu/src/fw/olyfw.mjs` `readBlock`; `om-emu/docs/firmware-container.md`; the copied `session_v6.mjs`. Input hashes are in `work/evidence-manifest.json`. Main `inputs/00_0100_50000020.decoded.bin` and the unpacked `blk00000000` body share sha256 `5e8d376e9111a44ac0352f26030d7c1b17026d42c45f3600cfa02a0e8c5b7d59` (33,554,368 bytes). 0101 body sha256 `6d2bef74b4b2fa089f271529482f96505a170b91e79ab9b1a13f3ce8f7918226` (60,817,344). 0106 sha256 `3d9fd4426b45fbe4b715599422af38c6d22392c08543a69f63c28291c5a0b059` (143,523,776). The session recorded those three hashes before run 02 (`work/out/cmd/02-stdout.txt` line 1). OM-Emu was not patched.

3. **Work performed:**
   - `python -I work/scripts/static_t36.py` read the 0101 index, the 18 language tables, the owner needles in 0101, 0106, and the main image, and the `CD`/`DD` callers of `GetString`. Exit 0. `work/out/static-scan.txt`.
   - `python -I work/scripts/static_t36b.py` measured per-language slack, the lookup immediates, and the slot-load bytes. Exit 0. `work/out/static-tail.txt`.
   - `python -I work/scripts/static_t36c.py` listed callers of `GetString`, `FUN_610cb9e2`, `FUN_610e1694`, and the two decoders. Exit 0. `work/out/static-calls.txt`.
   - Copied `ref/tasks/T30-v29-harness/v29/session_v6.mjs` to `work/scripts/session_v6.mjs` (sha256 `77ebf49b009e3702328a62808ad573aed211b929b995c0ac66c136032b44997f`, 35,020 bytes).
   - `node26 work/scripts/t36.mjs 01`. Exit 0. Navigation stopped on the AF tab. Boundary. Ledger `work/out/cmd/ledger.md`.
   - `node26 work/scripts/t36.mjs 02`. Exit 0. AF Button page, then the AF Target Mode chooser. `work/out/lookup-obs.json`.
   - `python -I work/scripts/static_t36d.py` confirmed the `0xff` gap, the call at `0x610e1cad`, and the zero index slots. Exit 0. `work/out/tail-gap.txt`.
   Ghidra was not started. The existing decompilation and these byte scans answered the static questions.

4. **Files examined:** `brief.md`; the owner decision; T31 `decision.md` and `strings-verified.txt`; `T3i-help.md`; T26 `decision.md`; `olyfw.mjs`; `firmware-container.md`; `resources.mjs` `layout()`; `work/scripts/session_v6.mjs` lines 74–83 and 196–239; decompiled `610f56a6.c`, `610f56bd.c`, `610e1bc4.c`, `610e1694.c`, `610cb9e2.c`, `601d6ef3.c`, `6129fe16.c`, `6129ff76.c`. Addresses: `GetString` `0x610f56a6`, painter call `0x610e1cad`, language map `0x61600e54`, string slot `0xa5125600` loaded at `0x601d6f57`, limit word `0x6037949c`, tail gap `0x61aa4800`–`0x61aad000`.

5. **Files created:** everything under `work/` listed in `work/evidence-manifest.json`. Records: `work/result.md`, `work/out/lookup.md`, `work/out/resource.md`, `work/out/substitution.md`, `work/out/cmd/ledger.md`, `work/evidence-manifest.json`.

6. **Findings:**
   1. `STATIC` `FUN_610f56a6` returns the pointer at `(&DAT_603794a0)[slot][id & 0xffff]`. The slot byte is `DAT_6036f980`. The function does not compare the id with `0x12ef`.
   2. `OBSERVED-EMU` On the AF Button page, `GetString(0x0dd2)` ran once from `0x610e1cb4` and returned `@A040@AF Target Mode` at `0xa5152994`. On the chooser, `GetString(0x01a8)` ran once from the same address and returned `Choose the AF target area.` at `0xa5128328`. The page title `0x1279` used that same call. `DrawTextById` ran 0 times.
   3. `STATIC` The return `0x610e1cb4` is the `DD` at `0x610e1cad` inside `FUN_610e1bc4`, which calls `GetString(widget+0x82)` when `widget+0x9c` is 0.
   4. `STATIC` The strings are 0101 records 1–18, each 4848 packed UTF-16LE strings with a `u32` pointer array and a 16-bit NUL terminator. 0106 has no language table. English is setting `0x1`, record 5. Run 02's base `0xa516c0cc` is that record's pointer array.
   5. `INFERRED` The session language was English, because the resident base equals the English pointer array and the resolved text is the English text.
   6. `STATIC` English has 224 zero bytes after its two font descriptors. Appending two strings in place takes 190 bytes (8 for the new pointers, 40 and 142 for the UTF-16). German, Russian, Italian, Portuguese, Dutch, and Thai are short of 190. Records are packed against each other. After the last indexed record, `0x30465e0` file bytes are zero, and index slots 38–125 are zero.
   7. `STATIC` The container check is the word sum of head + descrambled body + tail, required to be 0 (`olyfw.mjs` `readBlock`). `FUN_601d6ef3` checks the size against `0x5fc00` and does not sum the payload. The 0101 head and tail are not in this workspace.
   8. `STATIC` Neither owner sentence, nor `Position Link`, nor `keeps its own`, exists in any of the 18 tables, in 0106, or in the main image. No two English strings concatenate to either sentence.
   9. `INFERRED` A hook at `FUN_610f56a6` can return UTF-16LE pointers in the `0x61aa4800` gap for two private ids. The gap is 34,816 bytes of `0xff`. The painter already calls `GetString` for the label and the help. The trial was not run.
   10. `INFERRED` The routes that the bytes allow are the five in section 11. This task chooses none of them.

7. **Evidence for each claim:**
   1. `ref/analysis/decompiled-main/functions/610f56a6.c`; bytes in `work/out/static-tail.txt` lines 64–65; the limit word is read at `0x610cb9f7` only (`work/out/static-tail.txt` line 59).
   2. `work/out/lookup-obs.json`; `work/out/cmd/02-stdout.txt` lines 38, 41, and 42; pointers match `work/out/static-scan.txt` lines 101–104.
   3. `work/out/tail-gap.txt` line 2; `610e1bc4.c` lines 110–117; caller edge `work/out/static-calls.txt` line 24.
   4. `work/out/static-scan.txt` lines 8–28 and 85–129; `6129fe16.c` lines 95–96; `6129ff76.c`.
   5. Base `0xa516c0cc = 0xa5125600 + 0x46acc` (`work/out/static-scan.txt` line 13) and the texts in claim 2.
   6. `work/out/static-tail.txt` lines 1–2 and 11–30; `work/out/tail-gap.txt` lines 5–7; internal gap 0 in `work/out/static-scan.txt` lines 46–47.
   7. `om-emu/emu/src/fw/olyfw.mjs` lines 72–85; `601d6ef3.c` lines 29–35; T26 decision lines 29–32.
   8. `work/out/static-scan.txt` lines 56–96.
   9. `work/out/tail-gap.txt` line 1; T26 decision lines 18–28; the call site in claim 2. `work/out/substitution.md`.
   10. `work/out/resource.md` and `work/out/substitution.md`. No image byte was written.

8. **Tests and outcomes:**
   - `STATIC` scans: PASS. Exit 0. Counts, pointers, and the call at `0x610e1cad` agree across the scan files and the decompilation.
   - Emulator 01: BOUNDARY. Exit 0. The driver opened Subject Detection on the AF tab (`work/out/cmd/01-stdout.txt` line 36, `downs: 0`). `0x0dd2` and `0x01a8` were not requested. `GetString` 192, `DrawTextById` 0.
   - Emulator 02: PASS for the lookup observation. Exit 0. Page texts include `@A040@AF Target Mode`. Chooser text is `Choose the AF target area.` One `GetString` of each id, both from `0x610e1cb4`, both from the English table.
   - Substitution trial: not run. Section 0.

9. **New versus previously established:**
   - Claim 1 confirms the E143 `GetString` shape in `om-emu/docs/om1-text-spec.md`, at the E147 address `0x610f56a6`. The "no bounds compare" is read from these 23 bytes.
   - Claim 2 is new. T31 and T3i named the ids and the English text; this run watched the call that resolves them.
   - Claim 3 is new as the paint site. The kind-4 apply chain `FUN_6128b0fd` → `FUN_610e1694` confirms T3i's kind-4 description.
   - Claim 4 confirms T31's string-table read (count 4848, English record 5, `0x0dd2` and `0x01a8` text).
   - Claim 6 is new (the per-language slack and the zero file tail measured on this body).
   - Claim 7 confirms T26's container sum and confirms the 0101 loader's size check on this image.
   - Claim 8 confirms T31: 0101 has no `Position Link`. The two-string concatenation search is new.
   - Claim 9 confirms T26's gap bytes on this image. The hook site is new, and it was not executed.

10. **Remaining uncertainties.**
    - Whether any firmware path compares the 18 language counts. The lab's `layout()` does. `FUN_6129ff76` does not.
    - Whether the firmware walker requires exactly 38 index entries. The lab's `layout()` requires `2n+2`.
    - Which of the 72 empty English ids are unreferenced.
    - Two-part concatenation was searched in English only. `Position Link` and `keeps its own` are absent from every record.
    - T26's open questions on the gap (unlisted references, DMA, the secondary CPU, the record at `0x61aae600`, region writes) were not re-derived.
    - The 0101 fixing word cannot be recomputed here: the head and tail are not in the workspace.
    - Run 02's screen log stores the lab's UTF-16, including `@A040@`. A later icon pass, if one runs after that log, was not separately hooked.

11. **Recommended next actions.** No route is chosen. The bytes allow these, with the cost and the risk named so a later task can pick:
    - English-only in-place append in the 224-byte tail (190 bytes used, 34 left). Cost: the English header word `pFontsList`, an 8-byte slide of the 148-byte font-name block, 182 bytes of UTF-16, and the 0101 fixing word. Risk: the other 17 languages still have 4848 ids, so the new ids read font-name bytes there. The lab `layout()` rejects unequal counts. `FUN_610cb9e2` rejects an id above `0x12ef` until that main-image word moves, which is a second fixing word. The painter observed here does not call that function.
    - The same append in all 18 records. Six records are short of 190 bytes (German 136, Russian 156, Italian 96, Portuguese 96, Dutch 76, Thai 56). Growing a packed record shifts later records and their index addresses. Same container sum. Largest record `0x53800` is still under the slot limit `0x5fc00`.
    - A new index entry in the `0x30465e0` zero file tail: a copy of one language table plus the two strings, and the language-map halfword aimed at it. Existing records stay. Cost includes the main-image map and both fixing words. Unknown: the 38-entry walker, and the lab `2n+2` check.
    - Retarget two empty English ids at 182 bytes in the English tail. No new id, no font-block slide, count stays 4848. Unknown: which empty ids are free. Other languages would still show the empty string for those ids.
    - A hook at `FUN_610f56a6` for two private ids, UTF-16LE in the `0x61aa4800` gap, row and help halfwords naming those ids. Cost is code in the main image on the T26 route, plus the main fixing word. Risk is T26's open questions. `FUN_610cb9e2` still refuses the ids; the painter does not.

12. **Deviations from the brief:**
    - The first start did not reach the AF Target Mode row. The stop was corrected and the second start did. Two starts of the four allowed.
    - `qm_row_v2.mjs` was not copied. Its navigation stop (title `2.AF` and highlight containing `Subject Detection`, then down to `AF Button`) was written into `work/scripts/t36.mjs`. The file's imports point at a scratch path, and it installs QM behaviour, which this task does not run.
    - The passthrough-free substitution trial was not run. Section 0 requires passthrough observers, and that rule wins.
    - Ghidra was not started.
    - The copied `session_v6.mjs` installs its own behaviour hooks and the overlay that places `0x0dd2` and `0x01a8` on the row. The hooks added by `t36.mjs` are `observe()` only. No observer wrote string bytes.
