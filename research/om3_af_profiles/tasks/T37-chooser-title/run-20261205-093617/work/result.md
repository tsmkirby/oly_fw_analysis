# T37 result

1. **Task identifier and brief version used:** T37-chooser-title, brief version 2026-12-03. Section 0 of `brief.md` was followed. One emulator start of the four allowed. Ghidra was read-only (`-noanalysis -readOnly`). Writes are under `work\`.

2. **Research baseline used:** `brief.md`, `TASK.md`, `templates/result.md`, the T36 decision (correction 2 and the built substitution), the T32 decision (binding +`0x10` is the face key; class `0x42` constructs `FUN_611f7f01`), `T3i-design.md` and `T3i-help.md`, the T3h decision (face table, stride, the hook at `0x611f7f42`), and T4 `packaging.md` §3 for the immediate and the bytes after the table. The image is `inputs/00_0100_50000020.decoded.bin` and the English strings are OE `0101` entry 5. Hashes are in `work/evidence-manifest.json`.

3. **Work performed:**
   - `python -I work/scripts/static_face.py`
   - `python -I work/scripts/static_extra.py`
   - `tools\bin\run-ghidra.cmd -postScript T37List.java -log work\out\cmd\ghidra-t37.log`
   - `tools\bin\run-ghidra.cmd -postScript T37Kind.java -log work\out\cmd\ghidra-t37-kind.log`
   - `node26 work/scripts/t37.mjs 01` (exit 0)

4. **Files examined:** the sources listed in the manifest. Disassembly in `work/out/listings/`: `611f7f01`, `611c782f`, `611c85b5`, `611c8567`, `6128b0fd`, `6128b1c9`, `6128ab86`, `610e1694`, `610e1c80`, `610f56a6`. Addresses: face table `0x6037bedc`, title record `0x61574874`, title load `0x611c7856`, title store `0x611f7f67`–`0x611f7f6a`, painter call `0x610e1cad`, GetString `0x610f56a6`.

5. **Files created:** everything under `work/` listed in `work/evidence-manifest.json`. The narrative files are `work/result.md`, `work/out/title-path.md`, `work/out/face-table.md`, `work/out/options.md`, and `work/out/cmd/ledger.md`.

6. **Findings:**
   1. `STATIC`. Face key 0 is the record at `0x6037bedc`. Its +4 is `0x61574874`, a kind-4 record whose id halfword is `0x0cac`. English `0x0cac` is `EVF Auto Switch`.
   2. `STATIC`. `FUN_611f7f01` matches that record by the face key. `0x611f7f67` loads the +4 pointer from the matched record in A2, and `0x611f7f6a` stores it at the chooser +`0x28`. The hook at `0x611f7f42` replaces the pointer at +`0xdb8` and leaves A2 on the stock record.
   3. `OBSERVED-EMU`. On the link chooser (parent UI `0x3d70`), D0 at `0x611f7f6a` was `0x61574874` (kind 4, id `0x0cac`) while +`0xdb8` was the private face `0x6032283c`, whose own +4 was `0x60322880` with id `0x12f0`.
   4. `STATIC` and `OBSERVED-EMU`. The id is read from that record by `FUN_611c782f` at `0x611c7856` `movhu (0x2,A2),D0`. Run 01 took that instruction with A2 = `0x61574874` and the halfword `0x0cac`, called from `0x611c85db` inside `FUN_611c85b5`, which loads the chooser +`0x28`.
   5. `STATIC` and `OBSERVED-EMU`. Kind 4 of `FUN_6128b0fd` (`0x6128b1d0`) passes the id to `FUN_610e1694`, which stores it at widget +`0x82`. The painter calls `GetString` at `0x610e1cad`. Both observed calls returned to `0x610e1cb4` with id `0x0cac`, and the chooser texts included `EVF Auto Switch`, `Off`, and `On`.
   6. `STATIC`. The record is found by face key, from the binding word at +`0x10`. The UI selects the face-pointer hook. The descriptor selects the Off/On values.
   7. `STATIC`. The face table has base `0x6037bedc`, stride `0x24`, count `0x60`, searched by key compare. The base immediate and the count immediate are in `FUN_611f7f01` at `0x611f7f35` and `0x611f7f47`. The base immediate occurs once.
   8. `STATIC`. The only gaps in keys 0..98 are 48, 49, and 97. All 96 keys are used, including by a class-`0x42` binding. Keys 48 and 49 are binding face keys with no record. Key 97 is in no binding array. The bytes at `0x6037cc5c` are a live pointer table.
   9. `INFERRED`. A private key needs a relocated table (3,492 bytes, the base immediate, and the count byte). The hook at `0x611f7f42` does not supply the title. A hook that replaces D0 at `0x611f7f6a` for UI `0x3d70` does, and it leaves UI `0x7b7` on the stock header. Rewriting `0x61574874`, or answering `GetString(0x0cac)` for every caller, changes the EVF Auto Switch chooser; the GetString form also changes the EVF label id.

7. **Evidence for each claim:** (1) `work/out/static-face.txt` lines 9–10, 22, 317. (2) `work/out/listings/611f7f01.txt` lines 25–48; `work/out/title-path.md`. (3) `work/out/cmd/01-stdout.txt` `TITLE-SUMMARY`; `work/out/session/session-01.jsonl` step `title-obs`. (4) `work/out/listings/611c782f.txt` lines 20–21; `work/out/listings/611c85b5.txt` lines 11–18; the same summary, `idLoads`. (5) `work/out/listings/6128b1c9.txt`; `work/out/listings/610e1694.txt`; `work/out/listings/610e1c80.txt` lines 17–19; summary `paints` and `newTitles`; chooser texts in step `nav-chooser`. (6) `title-path.md`; T32 decision on +`0x10` and class `0x42`. (7) `static-face.txt` lines 1–3 and 16–19; `face-table.md`. (8) `static-face.txt` line 3 and lines 14–15; `work/out/static-extra.txt`. (9) `work/out/options.md` and `face-table.md`.

8. **Tests and outcomes:** PASS. Run 01 exited 0, opened the link chooser, and the screen texts contained `EVF Auto Switch` together with the owner's help and Off/On. The title-pointer store, the id load, and `GetString(0x0cac)` were each observed on that open. BOUNDARY: the caller that entered `FUN_611c8567` was not recorded. `FUN_611c85b5` did run, which is enough for the load from the chooser +`0x28`. No second start.

9. **New versus previously established:**
   - Claim 1 confirms T36 correction 2 and names the record and the address. New as the byte-level record.
   - Claim 2 confirms T3h's walk and separates the +`0xdb8` store from the +`0x28` store. The separation is new.
   - Claim 3 is new. It is the T36 private-title rewrite, observed at the instruction that feeds the header.
   - Claims 4 and 5 are new. T36 had the painter call and left the title's lookup path open.
   - Claim 6 confirms T32's face key and applies it to this record.
   - Claim 7 confirms T3h and T3i (base, stride, count) and T4's single immediate.
   - Claim 8 confirms T31's holes 48, 49, and 97, and T3h's "every key is selected." The split between 48/49 (named, no record) and 97 (unnamed) is the T31 correction, remeasured here. The 26 binding keys with no record confirm T4.
   - Claim 9 is new. It takes no decision.

10. **Remaining uncertainties.** `FUN_611c8567` has 87 references (`work/out/xrefs.txt`). The forty that are printed are unconditional calls, and the caller that entered it on this open was not recorded. Registers were not taken at `0x6128b1d0`, so the handoff from the decoded record at chooser +`0x794` to that instruction is the static kind-4 arm, while the id was checked at the painter. Where a 3,492-byte table would live, beside the runtime strings in the section-10 run, is open. The 12-byte UI `0x7b7` records are identified by their id and their text id; their menu page was not walked.

11. **Recommended next actions.** A later task can try one of the three routes in `options.md`. The scoped store at `0x611f7f6a` is the smallest change that uses the header run 01 already built. A private key is a relocation, not a free slot. Either one should be checked against UI `0x7b7` as well as the link row.

12. **Deviations from the brief:** none. `qm_row_v2.mjs` was not copied; the driver is new and the difference is in `work/out/cmd/copies.md`. One emulator start was used.
