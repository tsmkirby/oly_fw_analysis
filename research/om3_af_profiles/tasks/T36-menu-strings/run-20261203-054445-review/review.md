# T36-menu-strings review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md`, `work/result.md`, the evidence manifest, the output records and screenshots, the work scripts, and the isolation and run audits. Research checked included the owner’s text decision, T31’s decision and string scans, T3i’s help-record format and chooser evidence, T26’s gap and container findings, the firmware-container notes, the OM-1 text specification, and the cited E147 decompilation and emulator sources. I read the decoded `0100`, `0101`, and `0106` bytes directly and checked the original `0101` container framing in the catalog firmware.

3. **Hash verification:** 58 of 60 listed files matched. All 34 output sizes matched. The separate `brief_sha256` field matched `brief.md`, and the manifest file itself matched the audit’s harvested hash.

   - MATCH `inputs/00_0100_50000020.decoded.bin`
   - MATCH `inputs/02_0106_458c0020.decoded.bin`
   - MATCH `om-emu/unpacked/E147/OLY_E_147_1100_0000_0000.BIN.blk02000000.OE.0101.bin`
   - MATCH `brief.md`
   - MATCH `TASK.md`
   - MATCH `templates/result.md`
   - MATCH `ref/tasks/OWNER-2026-12-03/decision-owner.md`
   - MATCH `ref/tasks/T31-link-menu-row/decision.md`
   - MATCH `ref/tasks/T31-link-menu-row/run-20261202-172509/work/out/strings-verified.txt`
   - MATCH `ref/analysis/button-af/readiness/t3-afon-zone-row/design/T3i-help.md`
   - MATCH `ref/tasks/T26-image-tail-past-section-10/decision.md`
   - MISMATCH `ref/tasks/T30-v29-harness/v29/session_v6.mjs` — recomputed `1fd10a6f97d2a2d87b2fb21a7faf295d739ac221949289d9c70c8109c661c54d`
   - MISMATCH `ref/tasks/T30-v29-harness/v29/check/qm_row_v2.mjs` — recomputed `4ea2c3406a67dc57b9d1bc0ba63531b2930f503b92d79bc803e00b74bf466505`
   - MATCH `ref/tasks/T3a-afon-zone-row/run-20261118-053855/work/out/overlay-changed-bytes.csv`
   - MATCH `om-emu/docs/firmware-container.md`
   - MATCH `om-emu/docs/om1-text-spec.md`
   - MATCH `om-emu/emu/src/fw/olyfw.mjs`
   - MATCH `om-emu/emu/src/lab/resources.mjs`
   - MATCH `ref/analysis/decompiled-main/functions/610f56a6.c`
   - MATCH `ref/analysis/decompiled-main/functions/610f56bd.c`
   - MATCH `ref/analysis/decompiled-main/functions/610e1bc4.c`
   - MATCH `ref/analysis/decompiled-main/functions/610e1694.c`
   - MATCH `ref/analysis/decompiled-main/functions/610cb9e2.c`
   - MATCH `ref/analysis/decompiled-main/functions/601d6ef3.c`
   - MATCH `ref/analysis/decompiled-main/functions/6129fe16.c`
   - MATCH `ref/analysis/decompiled-main/functions/6129ff76.c`
   - MATCH `work/out/cmd/01-command.txt`
   - MATCH `work/out/cmd/01-exit.txt`
   - MATCH `work/out/cmd/01-stderr.txt`
   - MATCH `work/out/cmd/01-stdout.txt`
   - MATCH `work/out/cmd/02-command.txt`
   - MATCH `work/out/cmd/02-exit.txt`
   - MATCH `work/out/cmd/02-stderr.txt`
   - MATCH `work/out/cmd/02-stdout.txt`
   - MATCH `work/out/cmd/ledger.md`
   - MATCH `work/out/cmd/starts.log`
   - MATCH `work/out/lookup-obs.json`
   - MATCH `work/out/lookup.md`
   - MATCH `work/out/resource.md`
   - MATCH `work/out/session/overlay-strings-01.csv`
   - MATCH `work/out/session/overlay-strings-02.csv`
   - MATCH `work/out/session/session-01.jsonl`
   - MATCH `work/out/session/session-02.jsonl`
   - MATCH `work/out/session/strings-01-chooser.png`
   - MATCH `work/out/session/strings-01-page27.png`
   - MATCH `work/out/session/strings-02-chooser.png`
   - MATCH `work/out/session/strings-02-page27.png`
   - MATCH `work/out/static-calls.txt`
   - MATCH `work/out/static-scan.txt`
   - MATCH `work/out/static-tail.txt`
   - MATCH `work/out/substitution.md`
   - MATCH `work/out/tail-gap.txt`
   - MATCH `work/result.md`
   - MATCH `work/scripts/session_v6.mjs`
   - MATCH `work/scripts/static_t36.py`
   - MATCH `work/scripts/static_t36b.py`
   - MATCH `work/scripts/static_t36c.py`
   - MATCH `work/scripts/static_t36d.py`
   - MATCH `work/scripts/t36.mjs`
   - MATCH `work/scripts/write_manifest.py`

   The two reference mismatches include substantive changes to the Position Link text setup. The work copy of `session_v6.mjs` matches the manifest’s expected source hash and both runs’ startup logs. The current reference files provide no evidence of a substitution trial in either recorded run.

4. **Claim-by-claim:**

   1. **CONFIRMED** — The decoded function bytes and decompilation show that `FUN_610f56a6` masks the id to 16 bits, selects the pointer array using the byte at `0x6036f980`, and reads the indexed pointer without a count check. `FUN_610cb9e2` has the separate limit check. The literal-address scan only establishes one occurrence of the limit word’s address in the scanned image.
   2. **OVERSTATED** — `OBSERVED-EMU` at function entry. The driver captured the call and read the expected pointer and text from the table. It sampled no return register. The run 02 JSONL and screenshots corroborate one lookup each for the row label `0x0dd2` and chooser help `0x01a8`. The `0x1279` hits all fall in the logged page phase and identify the AF Button text. The chooser header is a glyph, so run 02 leaves a textual chooser-title lookup unobserved.
   3. **CONFIRMED** — The decoded `DD` at `0x610e1cad` targets `0x610f56a6` and returns to `0x610e1cb4`. The painter decompilation confirms the `widget+0x82` id path when `widget+0x9c` is zero and the direct-pointer path otherwise.
   4. **OVERSTATED** — `STATIC` for the E147 menu language tables. Direct reads confirm 18 records in `0101`, 4,848 absolute 32-bit pointers per record, the header-derived count, NUL-terminated UTF-16LE, and the mapping of setting `1` to record `5`. The English array is at `0xa516c0cc`. The loader and mapping establish where these menus get their strings. The `0106` scan establishes absence of the known table marker and searched text in the decoded bytes. The detailed packing scan in the submitted script covers English and record 1.
   5. **CONFIRMED** — The inference for run 02 is supported. The recorded slot and base select the English array, and the three watched pointers and strings agree with independent reads from that record.
   6. **CONFIRMED** — The English record has 224 zero bytes after the two descriptors. The two terminated strings and two pointers need 190 bytes. The six reported short records, packed index entries, zero slots 38–125, and `0x30465e0`-byte zero file tail agree with direct reads. The measurements establish byte capacity. Loader compatibility remains an inference.
   7. **WRONG** in part — The sum and the string loader’s local size check are correct. The `0101` head and tail are available in `ref/firmware/catalog/OLY_E_147_1100_0000_0000.BIN`. I read them at the block beginning at `0x02000000` and independently recomputed the sum with the decoded body. It is zero, with stock tail word `0x6c78d4eb`. `readBlock` reports the checksum status and `labBlocks` enforces it. `FUN_601d6ef3` has no local payload sum. Its size check alone leaves downstream validation open.
   8. **CONFIRMED** — Independent raw UTF-16LE searches found neither complete owner string, `Position Link`, nor `keeps its own` in the three decoded files. The submitted block-wide search omitted `keeps its own`, which I checked separately. I decoded all 4,848 English entries and found no literal or space-separated pair and no longer literal or space-separated partition. This leaves other languages’ combinations and rendering transformations outside the result.
   9. **SUPPORTED-NOT-INDEPENDENT** — GetString interception is a plausible `INFERRED` route for the observed label and help paths. I independently verified the 34,816 `0xff` bytes and the call edge. The records contain no substitution trial. Native use remains conditional on private ids reaching the painter and on the section-10 mapping and region effects identified by T26.
   10. **OVERSTATED** — The five routes are `INFERRED` candidates with byte-budget evidence. Section 11 makes no route selection. Successful native loading, lookup and rendering remain open, particularly for a 39th index entry, unequal language counts, and strings placed after the font descriptors.

5. **Contradictions with established findings:** T26’s “Established” container finding requires a fixing-word adjustment when edits change the aggregate word sum. `resource.md` states this as a requirement for any body edit. T3i’s “The list that was added” establishes `0x01a8` as chooser help. Its appearance on the chooser provides no evidence for a textual title.

6. **Alternative explanations:** The AF Target Mode chooser can draw its header from an image record while resolving the help through GetString. The decoded source face at `0x6037c98c` points to a kind-12 first title record, consistent with the screenshot. The Position Link donor face at `0x6037bedc` has a separate kind-4 title record with id `0x0cac`. An English-only table extension could change lookup behavior after a language switch. A global hook could also miss a widget using a direct pointer or an earlier setter that rejects the private id. The zero resource tail and all-`ff` image gap do not establish safe use by the respective loaders.

7. **Scope and safety:** The isolation audit reports zero violations and the run audit records unchanged workspace and inputs. The archived OM-Emu diff matches the baseline pin after LF normalization. The ledger and start log record two `node26` starts, each with four files and a parseable zero exit status. The stdout files are transcriptions of the captured console, as disclosed in the ledger, and their session lines match the corresponding JSONL. Run 01 is a navigation boundary, and the retained driver reflects run 02’s corrected navigation. Ghidra was unused. The retained driver adds passthrough observers, and the copied session installs the disclosed in-memory behavior overlay and hooks. The records show no substitution trial, persistent firmware image construction, or hardware recommendation. I used read-only checks and did not run the research scripts, emulator, or Ghidra.

8. **Required corrections** and **optional improvements:**

   1. Reconcile the two reference hash mismatches with run-time provenance. Keep the matching work copy pinned as the executed session and distinguish it from the current reference files. List the unpacked `0100` body actually used by the emulator as an input alias.
   2. Describe the lookup evidence as entry-time table reads corroborated by the screenshots. Separate the AF Button page title, the glyph header, and the chooser help. For Q1, identify the separate kind-4 donor title record and state the evidence limit on its lookup path.
   3. Correct the checksum record to cite the accessible catalog head and tail and the verified stock `0101` zero sum. Limit the no-payload-sum statement to the inspected function and the fixing-word requirement to a changed aggregate sum.
   4. Qualify the resource and hook routes as candidates. State the raw-search limits for `0106`, the language and loader constraints on resource changes, and the unresolved native mapping and caller constraints on substitution.

   **Optional improvements:** Preserve a versioned driver and per-id observation file for each emulator start. Report counters by exact id so the `a8` field cannot be read as six calls to `0x01a8`.