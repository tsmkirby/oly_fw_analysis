# T37-chooser-title review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, the evidence manifest, the command records, logs, listings, scripts, screenshots, and isolation audit. I checked the decoded main and English OE `0101` against the title and face-table claims. The research baseline included T36’s lookup findings, correction 2 and built substitution, T32’s binding and dispatch findings, T31’s face-key correction, T3h’s accepted face-source findings, `T3i-design.md`, `T3i-help.md`, T4 `packaging.md` §§1–3, T26’s section-10 bounds, and the v29 session, `qm_row_v2.mjs`, and `check/out/t4` results and screenshots.

3. **Hash verification:** All 64 file entries and the separate `brief_sha256` field were recomputed. Every listed output size also matched. The audit’s harvest hashes matched all 39 files under `work/`, including the manifest.

   - Manifest field `brief_sha256` — MATCH.
   - `inputs/00_0100_50000020.decoded.bin`, `inputs/02_0106_458c0020.decoded.bin` — each MATCH.
   - Under `om-emu/unpacked/E147/`, `OLY_E_147_1100_0000_0000.BIN.blk00000000.OE.0100.bin`, `OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin` — each MATCH.
   - `brief.md`, `TASK.md`, `templates/result.md` — each MATCH.
   - Under `ref/tasks/`, `T36-menu-strings/decision.md`, `T32-free-chooser-editor-id/decision.md`, `T31-link-menu-row/decision.md`, `T3h-afon-zone-faces/decision.md`, `T30-v29-harness/v29/session_v6.mjs`, `T30-v29-harness/v29/check/qm_row_v2.mjs`, `T3a-afon-zone-row/run-20261118-053855/work/out/overlay-changed-bytes.csv` — each MATCH.
   - Under `ref/analysis/button-af/readiness/`, `t3-afon-zone-row/design/T3i-design.md`, `t3-afon-zone-row/design/T3i-help.md`, `t4-afon-packaging/out/packaging.md` — each MATCH.
   - Under `ref/analysis/decompiled-main/functions/`, `611f7f01.c`, `611c782f.c`, `611c85b5.c`, `611c8567.c`, `6128b0fd.c`, `6128ab86.c`, `610e1694.c`, `610e1bc4.c`, `610f56a6.c` — each MATCH.
   - Under `work/out/cmd/`, `01-command.txt`, `01-exit.txt`, `01-stderr.txt`, `01-stdout.txt`, `copies.md`, `ghidra-t37-kind.log`, `ghidra-t37.log`, `ledger.md`, `starts.log` — each MATCH.
   - Under `work/out/listings/`, `610e1694.txt`, `610e1c80.txt`, `610f56a6.txt`, `611c782f.txt`, `611c8567.txt`, `611c85b5.txt`, `611f7ee1.txt`, `611f7f01.txt`, `6128ab86.txt`, `6128b0fd.txt`, `6128b1c9.txt` — each MATCH.
   - Under `work/out/session/`, `overlay-title-01.csv`, `session-01.jsonl`, `title-01-chooser.png`, `title-01-row.png` — each MATCH.
   - Under `work/out/`, `face-table.md`, `options.md`, `static-extra.txt`, `static-face.txt`, `title-path.md`, `xrefs.txt` — each MATCH.
   - `work/result.md` — MATCH.
   - Under `work/scripts/`, `session_v6.mjs`, `static_extra.py`, `static_face.py`, `t37.mjs`, `T37Kind.java`, `T37List.java`, `write_manifest.py` — each MATCH.

4. **Claim-by-claim:**

   1. **OVERSTATED.** The records support one emulator start and two Ghidra invocations that opened the project read-only. Ghidra produced cache and compilation files under `state/` and updated project index metadata under `projects/`. The claim that writes were confined to `work/` needs that qualification.
   2. **CONFIRMED.** The cited decisions, design notes and packaging section support the stated baseline. The decoded main contains the record, and English entry 5 of OE `0101` resolves `0x0cac` to `EVF Auto Switch`.
   3. **SUPPORTED-NOT-INDEPENDENT.** The scripts, Ghidra logs, start ledger and archived session support the reported work. The recorded emulator status is `0`. I did not rerun those programs.
   4. **CONFIRMED.** All 398 byte-bearing listing rows match the decoded main. The cited addresses match the instructions and records.
   5. **CONFIRMED.** All listed deliverables are present, and the manifest covers every other file under `work/`.
   6. **Findings**
      1. **CONFIRMED.** The decoded record at `0x6037bedc` has key 0 and `+4 = 0x61574874`. That target starts `04 00 ac 0c 70 48 57 61`, and the English resource resolves the id as reported.
      2. **CONFIRMED.** The constructor matches on the key halfword. The copied hook changes the pointer at chooser `+0xdb8` and preserves A2. The stock code reads `[A2+4]` at `0x611f7f67` and stores it to chooser `+0x28` at `0x611f7f6a`.
      3. **SUPPORTED-NOT-INDEPENDENT.** The archived register record shows UI `0x3d70`, stock title pointer `0x61574874`, private face `0x6032283c`, and private title pointer `0x60322880` with id `0x12f0`. I checked the observer and the recorded values.
      4. **CONFIRMED** for the static instructions and **SUPPORTED-NOT-INDEPENDENT** for the recorded execution. `FUN_611c85b5` loads chooser `+0x28` and calls the decoder at `0x611c85d6`. The recorded MDR `0x611c85db` is the return address. The decoder reads the id at `0x611c7856`.
      5. **OVERSTATED** if read as an unbroken observed value chain. The kind-4 arm’s transfer through `FUN_6128ab86` to widget `+0x82` and the painter’s call at `0x610e1cad` are **STATIC**. The two painter and GetString observations agree on widget, id `0x0cac`, and GetString return address `0x610e1cb4`. The evidence does not tie the renderer’s input pointer to this chooser’s decoded record at `+0x794`.
      6. **CONFIRMED.** The copied harness sets the binding’s `+0x10` word to 0. Its low halfword selects the stock face and title. The UI gates the face substitution, and the descriptor supplies the Off/On values.
      7. **CONFIRMED.** The decoded bytes and linear loop support base `0x6037bedc`, stride `0x24`, and count `0x60`. The base immediate is in the instruction at `0x611f7f35`, and the count is in the compare at `0x611f7f47`.
      8. **CONFIRMED** for the table and 14 counted binding arrays. The independent scan found the three holes, found 48 and 49 in bindings and no 97, and found a class-`0x42` binding for each table key. The constructor’s callback code reads the pointer table immediately after the face table at `0x6037cc5c`.
      9. **OVERSTATED.** Relocation is the bounded route for adding a 97th on-table record to the stock walker. A hook that handles a private key before or on lookup failure is a separate, untested route. The UI-gated title override and shared-key effects are **INFERRED**. The EVF bindings statically share key 0, and the proposed changes were never exercised on UI `0x7b7`.
   7. **CONFIRMED.** The referenced records support the title source and lookup result, subject to the decoder-to-renderer gap and the option qualifications above.
   8. **SUPPORTED-NOT-INDEPENDENT.** The recorded run completed and the screenshot shows the donor title, Off/On and the owner’s help. Both T37 screenshots are byte-identical to the corresponding v29 `t4` screenshots. The T37 register log is the new evidence.
   9. **CONFIRMED** for the distinction between the prior findings and the new address-level evidence. The kind-4 renderer handoff remains partly inferred.
   10. **CONFIRMED.** The unrecorded entry into `FUN_611c8567`, the renderer input, relocation placement and the unvisited EVF menu page are genuine limits of this run.
   11. **OVERSTATED.** The scoped store is a plausible candidate. Its implementation cost was not measured, and the private-key recommendation needs to distinguish table extension from a lookup hook.
   12. **OVERSTATED.** The one-start record and documented passthrough changes are supported. The blanket “none” omits incidental files outside `work/`, reconstructed command records and the manifest coverage gap.

5. **Contradictions with established findings** No contradiction in the core title or face-table findings. The relocation notes require T26’s bound from **Established**. `0x61aa4800` is the stock section-10 end, so the following `0xff` run establishes decoded-file capacity. It does not establish a loaded or owned destination for a relocated table.

6. **Alternative explanations** The matching `0x0cac` observations leave open whether an intermediate path copies or reconstructs the decoded title before the kind-4 renderer consumes it. The run also leaves open which caller entered `FUN_611c8567`. The two UI `0x7b7` byte patterns support a shared label-id risk, while the live EVF row’s label source was not exercised.

7. **Scope and safety:** The isolation audit records zero violations, and the archived OM-Emu diff matches the pinned baseline after line-ending normalization. The project was opened read-only in both Ghidra logs. Its index files and the Ghidra state files have run-time timestamps, so the literal “nothing outside `work/` changed” check is not met. These are tool metadata, with no evidence of a saved program edit or an unapproved OM-Emu change. The one recorded `node26` start has all four command files and a well-formed `0` status. The ledger discloses console reconstruction, and the stdout body matches the JSONL plus `TITLE-SUMMARY`. The evidence supports a reported exit status and reconstructed streams. The copied session differs only by the documented comments and logging additions. The driver uses passthrough observers and a disclosed settings stub. The inherited overlay was assembled in memory for emulation. No firmware image was emitted, and no hardware action was recommended or performed. This review used read-only inspection and did not rerun the task programs.

8. **Required corrections**

   1. Qualify the writes and deviations claims. Identify Ghidra’s `state/` files and `projects/` index metadata, distinguish these from the read-only program, and describe the emulator command bundle as reconstructed with a reported exit status.
   2. In Q1, cite `0x611c85d6` as the decoder call and `0x611c85db` as its return address. Mark the handoff from chooser `+0x794` to the kind-4 renderer as inferred unless supported by a data-flow trace. Keep the recorded decoder, painter and GetString observations labelled separately.
   3. In Q2–Q4, limit the relocation requirement to extending the stock table. Explain that the existing match-only hook is bypassed on a missing key, and distinguish a hypothetical private-key lookup hook from the title-only override. Describe the `0xff` run as file capacity with runtime placement unresolved. At `0x611f7f67`, an override must account for the original load overwriting D0. Remove the unverified claim that the title hook is the same size as the existing hook.
   4. Correct the different-donor paragraph. Choosing key 0 alone reproduces the current shared-title behavior. Changing the shared header affects the EVF chooser title, and a global `GetString(0x0cac)` substitution would also affect any label that uses that id. Keep the unvisited EVF row’s label effect conditional and leave the route choice open.
   5. Add the v29 `t4` comparison artifacts used as evidence to the manifest. Include or explicitly cross-reference the run-time helper hashes, and account for the imported `nvramdoc.mjs`, which the helper-hash record omits.

   **Optional improvements:** Describe the 33 `04 00 ac 0c` occurrences as byte-pattern candidates. In `copies.md`, document that T37 uses the copied session’s default overlay and a settings stub, while the v29 `t4` driver provides the T8 overlay and persistence harness.