# X5 result

1. **Task identifier and brief version used:** X5-external-knowledge-base. Brief version 2026-12-05, file `brief.md`. Section 0 overrides. Section 4 is this correction round, after Sol’s review `run-20261205-124924-review` (ACCEPT-WITH-CORRECTIONS). No emulator, Ghidra, external build, or network. Writes are under `work\`.

2. **Research baseline used:** `brief.md`, `TASK.md`, `templates/result.md`, `ref/tasks/X0-external-audit/owner-instructions.md` §§7–14, `ref/PROJECT-STATE.md` §§1 and 4–6, and Sol’s X5 review. Run 1’s `work/kb/` was the record being corrected. For the roadmap corrections this round opened `FEATURE-SPEC.md`, the T21, T26, T27b, and T33 decisions, the T30 README, `v29/PLAN.md` (R1–R14, including R12), and T37 `run-20261205-093617` `work/result.md` §§6–8 and `work/out/options.md`. Input image hashes were not recomputed: this task did not open `inputs\`. Sentences about our firmware remain `INFERRED` from those decisions. This round did not re-decode the image.

3. **Work performed:**
   - Read `TASK.md`, `brief.md` including section 4, and Sol’s review §8 items 1–5.
   - Re-read the passages the corrections name: Caduceus `research/NOTES.md` lines 795–827 and 2955–2978; camera-stuff’s GX1 and GX2 headings; OMKit `patch.md` §§6–8 and `memory.md` §2; `BUTTONS.md` §§4b–4d and the README wheel row; `ASPECT.md` §1i; fenykl `fnfunc.md`, `ui.md`, and the README status table; the E-P5 RC2 JSON, Ilia’s README table, Josh Murray’s 2026-12-04 log, and Dfeldt’s custom-text sentence; the RoyKittrell diff lines 780–828; nsud `gotchas-technical.md` line 50 and footnote cam12; the ghidra-mn103 README lines 123–127.
   - Opened the internal decisions and the v29 plan listed in §2.
   - Corrected the eight files under `work/kb/`. Wrote `work/out/r2-changes.md`. Refreshed `work/evidence-manifest.json` with `python -I work/scripts/make_manifest.py`.
   - Instructions inside external trees were not followed. No external script, binary, or test was run. X4’s release extraction was not repeated: the exact command is not in that run.

4. **Files examined:** the paths in §2 and §3, plus the file-level ledger in `work/kb/SOURCE-MANIFEST.md`. No disassembly. Addresses are the ones printed in the external sources or in the accepted decisions. The Ax72864 and RoyKittrell trees are not clones; the cited pages were read from the precomputed diffs. Recorded installed-image digests were not recomputed.

5. **Files created:**
   - `work/result.md`
   - `work/evidence-manifest.json`
   - `work/kb/PROJECT-INDEX.md`
   - `work/kb/DISCOVERY-REGISTER.md`
   - `work/kb/EVIDENCE-MATRIX.md`
   - `work/kb/TRANSFER-MATRIX.md`
   - `work/kb/RESEARCH-GAPS.md`
   - `work/kb/ROADMAP-IMPACT.md`
   - `work/kb/SOURCE-MANIFEST.md`
   - `work/kb/ASSESSMENT.md`
   - `work/out/r2-changes.md`
   - `work/scripts/make_manifest.py`

6. **Findings:**

   1. `INFERRED` No external project in the files X1–X4 opened implements the AF-ON profile: quick move, the position link, the Position Link row and title, codec v4, portrait bank selection, or the hold-mode producer. X1-D09 is that feature search. It is not a finding that no AF-zone or AF-target feature exists.
   2. `INFERRED` T37 stays “continue with review of the completed run”. Face key 0 and string id `0x0cac` (`EVF Auto Switch`) are distinct. The three title options in `options.md` stay open. The stock EVF chooser regression stays. X1’s “shorten” verb does not survive Sol X1 §8.1.
   3. `INFERRED` T26 stays on section 10. GX1 (2026-11-07, `0c936df9…`), GX2 (2026-11-07, `3e154b3c…`), and GX4 (2026-11-12, `6b7ac10f…`) are three section-6 probes on one OM-3. GX4 is not X4-D07. The E147 reset precedent is T26’s reset-head copy of 4 KiB from `0x51a8c000` to `0xa1aad000`. The 4 KB margin is an other-body heuristic. E147 image-store behaviour and section readiness are verification questions.
   4. `INFERRED` T33’s producer fix stays built. The open work is v29 acceptance under R12. T27b stays the owner gate. Claims end at the last collected watch sample. Seven sessions faulted without a final drain. r2 is not retired without a comparison of both local trees under `ref/tooling/`. T30 and the portrait item continue. The hardware stage continues under the NO-GO. No item is closed, shortened, or replaced.
   5. `STATIC` as a reading of pins opened in this run: OMKit `patch.md` §7 records installed digest `548098cd3d62a534360bb9a5385e20e0c79f6d2f477f97ad20c92a3f5c8f990c`. `BUTTONS.md` §4d records the b4 clock, icon, and 15130 observations. `ASPECT.md` §1i states the t1 outcomes named in X4-D09. nsud footnote cam12 attributes leftover gap RAM to the 2026-11-07 GX1/GX2 probe, not to GX4.
   6. `STATIC` as a reading of external source: the E148 Picture Mode note lists six key/value dispatch tables. The language descriptor changes four of eight bytes. The differential file records 4,250 agreements and 239 differences, and the README attributes most of the 239 to simulator bugs. The publication record is 41/41 with stock and 39 passes with two skips without stock, bound to nine fingerprints.
   7. `E5` scoped, external only: Ax72864’s operator, one OM-3, build 1100, 2026-11-04, feature-pack prefix `1275b0a3…`, stock OK path, three named features. HSL untested on the body. Failed-boot recovery untested. The full digest `8c133084…` is the staged stock tree, not the installed feature pack. Not our section-10 package and not E6. X5-A01 is the same grade, scoped to the E-P7 v0.32 banner: loader stage L7 worked; Shortcut and overlay failed.
   8. `E5` scoped, external only: camera-stuff and Caduceus, one OM-3, 2026-11-07, GX1 and GX2, sections 2–9 not `0xff`, section 6 loaded +4 KiB and +64 KiB, section 10 not sampled. GX4 on 2026-11-12 is a later Caduceus-only probe of a larger section-6 range. It is not a second camera and not a section-10 sample.
   9. `E5` scoped, external only: E-P7 plugin loader stage L7 worked; Shortcut and overlay failed; the loader is shelved (`docs/PLUGINS.md`). E-PM2 settings-bank step 4 on 2026-11-17 reloaded a look with the card file removed (`design.md` §9.2.2). X3-D02’s E5 rows are the 2026-10-23, 2026-11-19, and 2026-11-20 sentences, E-M10 II 1.4.
   10. `E0` for db-firmware behaviour. The dump is 21 tags from `alpha` through `dbv0.4.7`, listed in `work/kb/PROJECT-INDEX.md`. RoyKittrell’s stock PTP record is E-M5 III 1.7 and one E-M1 III, not E147. Contributor-held additions in that commit are CC0-1.0; upstream stays Apache-2.0. Transfer class is NOT APPLICABLE. No discovery is E6. Relayed reports (Kred, the E144 tester, OMKit-as-quoted-by-Caduceus, the contributor cold-start) are not E5.

7. **Evidence for each claim:**
   1. X1-D09 as narrowed, X2-D17, X3-D11, X4-D12. `work/kb/DISCOVERY-REGISTER.md`. `ref/analysis/button-af/FEATURE-SPEC.md` names the profile.
   2. T37 `work/result.md` §§6–8 and `work/out/options.md`. X1 review §8.1. `work/kb/ROADMAP-IMPACT.md`.
   3. T26 decision, Established. Caduceus NOTES lines 795–827 and 2955–2978. X4-D07. `work/kb/RESEARCH-GAPS.md` items 1–4.
   4. T27b decision, Sol correction 3. T33 decision, “Option 1, built”. `v29/PLAN.md` R12. `work/kb/ROADMAP-IMPACT.md`.
   5. `external/repos/necrostaz__omkit/docs/platform/om5m2/fw1100/patch.md` §§6–8; `memory.md` §2; `external/repos/tadejs__caduceus-om5/docs/BUTTONS.md` §§4b–4d and `README.md` line 37; `docs/ASPECT.md` §1i; `external/repos/nsud-dev__olympus-firmware-notes/docs/reference/gotchas-technical.md` lines 50 and 366.
   6. `external/repos/xulfr__caduceus-om5/research/OM5II-PICTURE-MODE-ROWS-2026-11-19.md` line 45; `external/repos/aabramovsky__om5-ii-jp-english-research/docs/design.md`; `external/repos/nsud-dev__ghidra-mn103/validation/difftest/result-sim-vs-ghidra.txt` line 1 and `README.md` lines 123–127; `data/publication-validation.json`.
   7. Ax72864 diff, `RECOVERY.md` “Physical verification (2026-11-04)” and `FLASH_WORKFLOW.md` “Status (physical)”, commit `3896683756447dbd6e1700021fb94e8c99c88704`. `docs/PLUGINS.md` banner.
   8. camera-stuff and Caduceus `research/NOTES.md`, GX1 and GX2 headings, and Caduceus lines 2955–2978 for GX4.
   9. `docs/PLUGINS.md`; EPM2Mod `design.md` §9.2.2; fenykl `sdk/README.md` status table, `sdk/docs/fnfunc.md` lines 3–6 and 113–121, `sdk/docs/ui.md`.
   10. `external/releases/azqeurio__om-c-firmware.json`, names listed in `work/kb/PROJECT-INDEX.md`. RoyKittrell diff lines 780–828 for the CC0-1.0 dedication. `work/kb/TRANSFER-MATRIX.md` X5-A04.

8. **Tests and outcomes:** No test was run. BOUNDARY on every external camera sentence and every external emulator sentence: they are reports in the pins, not results of this task. PASS/FAIL do not apply. The publication-validation and differential files were read as records, not re-executed.

9. **New versus previously established:**
   - Findings 1–4: confirm the accepted X1–X4 corrections and apply X5 review §8.1 and §8.3. They contradict run 1 where run 1 folded GX4 into X4-D07, widened X1-D09 past the AF-ON search, and left T37’s options and T27b’s watch cutoff out of the durable record.
   - Finding 5: new as spelled-out observations. The underlying notes were already cited. Run 1 named the hash and the b4 and t1 notes without writing the observations.
   - Findings 6–10: confirm run 1, with the release-tag list pointed at `PROJECT-INDEX.md`, X5-A01 labelled scoped E5, and X5-A04’s transfer class aligned to NOT APPLICABLE.

10. **Remaining uncertainties.** Listed in `work/kb/RESEARCH-GAPS.md`. The largest are the unmeasured E147 section-10 gap, the untested failed-boot recovery, the T37 review still pending, and the branches not checked out (`sdload/v0.25.1`, epl9 `51f6dd0`, the two buburun tips, fenykl `feat-dsp` at `c67bb61`). The exact X4 extraction command is unavailable and is marked abbreviated.

11. **Recommended next actions.** `work/kb/ASSESSMENT.md` §G and `work/kb/ROADMAP-IMPACT.md`. Continue T30, T26, T33’s v29 acceptance, and the portrait item. Review the completed T37 run without closing its three title options, and keep the EVF regression. Leave T27b with the owner, including the last-collected-watch-sample cutoff. Leave the hardware stage at NO-GO. Use `work/kb/SOURCE-MANIFEST.md` as the §13 diff baseline. The change list is `work/out/r2-changes.md`.

12. **Deviations from the brief:** none. Section 4 required this correction round, and the §0 rules still hold. Run 1 had not re-opened FEATURE-SPEC, the T-decisions, the T30 README, or `v29/PLAN.md`. This round opened the ones the roadmap corrections cite, and hashed them. This workspace has no `om-emu/` checkout, so the r2 comparison required before a pin move was not performed; the condition is recorded and r2 is not retired. External trees were not executed. `feat-dsp`, the volunteer-builder branch, and `sdload/v0.25.1` were not checked out. X4’s extraction command was not reconstructed.
