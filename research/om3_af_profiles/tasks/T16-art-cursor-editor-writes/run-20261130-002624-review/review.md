# T16 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md` including §4, the previous review, the corrected result, editors report, ledger, and manifest. I checked the original and correction-round inventories, retained scripts and command captures, all five JSONL traces and NVRAM records, and the screenshots for the claimed routes. Research checked includes T2’s “Established” section and C1 readback, T2b’s replay and ownership findings, T15’s run-10 art diagnosis and its correction, the owner’s art safety assessment, `decision-close.md`’s “Limits, carried forward,” and the run-11 harness, codec, and `pas-presave` identity. I also checked the relevant firmware bytes, commit and replay listings, and OM-Emu touch and compositor code.

3. **Hash verification:** **MATCH** for both inputs, all 25 listed sources, and all 507 outputs, including every declared output size. The outputs comprise `work/result.md`, all five scripts, all 25 command-directory files, eight files directly under `work/out/`, all five NVRAM files, and all 463 PNGs. The four newly listed sources (`functions.tsv`, `600634ee.c`, `600630a3.c`, and `play.mjs`) all match. **MISMATCH** for `brief.md`. The manifest records the original execution brief’s digest, `0bb173410741d02e54c918721fdd3e066817da2aaef5a6ed84669f56ed254e8d`. The current brief, including §4, hashes to `d9ef7dc0f2f7793bd1c4e4ce1a7e1b319c87db9c13dbcab6a42dbb0f24e6abad`, which matches the correction-round run log. Total verified: 534 matches and one mismatch.

4. **Claim-by-claim:**

   1. **CONFIRMED.** I read the three resource slots and firmware map words directly. UI IDs 2017, 2031, and 2034 map to `0x5b82` indices 5, 12, and 13.
   2. **CONFIRMED.** I checked the descriptor records and the link records through their sentinels. All three IDs are absent from both tables.
   3. **CONFIRMED.** The binding bytes, pointer slots, and fields equal to 15 match. A literal-address search found no references to the three group bases. The revised claim leaves field semantics, dispatch, and editor callers open.
   4. **CONFIRMED.** The stock watch samples show 3200 for all three IDs. Run 01’s M/E reopen records the fresh 16-word pattern and has no mapped-getter sample.
   5. **CONFIRMED.** The traces and PNGs show Pop Art I on entry and Pin Hole III, Vintage III, and Partial Color III at detents 10, 24, and 27. The revised claim scopes these to filter selection.
   6. **CONFIRMED.** The PNGs show Add Effects for Pin Hole III and Vintage III. Partial Color III Up and SCP OK retain the ART GUI identifier and produce `PLANC_UNOBSERVED` at channel 2, offset `0x0624`, value `0x1100`. `partial-ok` returns to shooting, and `scp-up` renders Add Effects. The uncomposed surface’s identity and editor entry remain unresolved.
   7. **CONFIRMED.** Across both `writes` and `side` in runs 01–04, I found zero `0x5b82` indexed-setter calls, zero mapped calls for the three IDs, and zero recorded whole-key or span calls. All 342 stock snapshots match the fresh pattern. Hooks begin after `open_session`, omit `0x600634ee`, and provide no storage-range trace. The replay listing confirms the alternate call from `0x600630a3`. Move, confirm, cancel, reset, other-key effects, and persistence of editor writes remain open.
   8. **CONFIRMED.** All 18 touch attempts returned `touch is off (--touch off)`. E147’s model configuration and the `play.mjs` guard account for the result.
   9. **CONFIRMED.** Four pre-seed samples have the fresh words. The 13 labelled setter calls match the run-11 `pas-presave` unnamed cells. All 159 post-seed samples retain the seeded words, including both M/E reopens. The recorded decodes agree, and I independently verified CRC `0xa237`. `trial-boot-compare` compares words. The reopen rows have `decoded` and `wantDecoded` and no `same` field. `main-27` shows Partial Color III, while `idx-27-up` shows Add Effects after Vintage II. The seeded trial omits run 04’s dedicated Partial Color Up and SCP route. The codec input excludes the three named words.
   10. **CONFIRMED** as arithmetic and **UNSUPPORTED** as an encoding determination. `0x0C80` splits into bytes 12 and 8. The field meanings, valid range, and movement inputs remain unresolved, as the revised inference states.
   11. **CONFIRMED** as a narrow association. Resource 0106 identifies the internal Toy Photo type-3 cursor, and the frame shows ART 6 III as Pin Hole III. The association leaves handler dispatch open. The earlier T15 correction is in `run-20261129-112457-review/review.md` §5.

5. **Contradictions with established findings:** None in the corrected findings. T2’s “Established” section still records a ROM-zero whole-key default, and T2b’s “Established” section leaves general ownership unresolved. T16 shows that profile A survived the sampled navigation and reopens. The codec’s exclusion of named words agrees with T15’s `decision-owner-art.md`, “The safety assessment given to the owner before proceeding.” The cursor-editor safety condition in `decision-close.md`, “Limits, carried forward,” remains open.

6. **Alternative explanations** not excluded by the evidence. The uncomposed Partial Color surface could contain a cursor editor or another Color surface. A transient, same-value, direct, or replayed write could escape the selected entry hooks and post-step samples. A pre-existing NVRAM file containing the fresh pattern could account for the first trial reads.

7. **Scope and safety:** Comparing both 508-file inventories shows exactly four changed files: `work/result.md`, `work/out/editors.md`, `work/out/cmd/ledger.md`, and `work/evidence-manifest.json`. The isolation audit reports zero violations, the OM-Emu diff is identical across rounds, and all retained traces and scripts are byte-identical. The records show no correction-round emulator, Ghidra, or probe launch. The original records account for five emulator-bearing process launches, eight session opens, and two dry imports, one uncaptured. All five decoded raw stdout captures reproduce their traces. The assembled shell copies have the disclosed encoding damage. The probe uses native inputs, passthrough observers, and the single labelled seed step. I found no image construction or hardware testing recommendation. This review used read-only inspection and hashing.

8. **Required corrections** and **optional improvements**.

   **Required corrections**

   1. Update the manifest to identify and hash the §4 correction brief. Preserve the original brief digest under an explicitly labelled execution-baseline field if needed. Cite and hash the actual T15 Pin Hole correction used for claim 11, `run-20261129-112457-review/review.md` §5.
   2. In the ledger, distinguish the brief’s process-start cap from `open_session` counts. Report five emulator-bearing launches, eight session opens, and two dry imports, with the earlier import identified as uncaptured.
   3. In `editors.md` §3, distinguish UI IDs in `writes.mapped` from firmware keys in `writes.otherKeys`. The latter tallies other indexed-setter calls by key. Neither bucket attributes those calls to cursor-editor code. Refresh the hashes of any edited report files.

   **Optional improvements**

   - In the future emulator configuration, spell out that `play.mjs` gates `touch_on` on model support and `D.HAS_TOUCH`. A touch command-line setting alone cannot enable touch for the pinned E147 configuration.