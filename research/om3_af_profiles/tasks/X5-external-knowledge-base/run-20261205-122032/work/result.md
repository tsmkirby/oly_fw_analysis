# X5 result

1. **Task identifier and brief version used:** X5-external-knowledge-base. Brief version 2026-12-05, file `brief.md`. Section 0 overrides. No emulator, Ghidra, external build, or network. Writes are under `work\`.

2. **Research baseline used:** `brief.md`, `TASK.md`, `templates/result.md`, `ref/tasks/X0-external-audit/owner-instructions.md` §§7–14, `ref/PROJECT-STATE.md` §§1 and 4–6. For each of X1–X4: `decision.md`, the review’s §8 (and the claim sections those corrections cite), `work/result.md`, and `work/out/` (`projects.md`, `discoveries.md`, `areas.md`, `task-impact.md`, `to-fetch.md`). Pass pins: `external/MANIFEST.tsv`, `external/MANIFEST-pass2.tsv`. Correction sources opened in this run are listed in §4. Input image hashes were not recomputed: this task did not open `inputs\`. `FEATURE-SPEC.md`, the T22–T37 decision files, `ref/tasks/T30-v29-harness/README.md`, and `v29/PLAN.md` were not re-opened. Sentences about those decisions are taken from the accepted reviews and from the PROJECT-STATE task table, and they are marked `INFERRED` in the knowledge base.

3. **Work performed:**
   - Read `TASK.md`, `brief.md`, and `templates/result.md`.
   - Read owner instructions §§7–14, PROJECT-STATE §§1 and 4–6, the four decisions, and the four reviews.
   - Read the X1–X4 `work/out` records and `work/result.md` files. Review runs were not used as findings, only as the §8 corrections.
   - Re-read the sources a correction required: E-P7 `docs/PLUGINS.md`; EPM2Mod `design.md` §9.2.2; the Ax72864 precomputed diff (`RECOVERY.md`, `FLASH_WORKFLOW.md`); the RoyKittrell precomputed diff (stock PTP record); Caduceus row note L45 (six dispatch tables); base-patch L178–L190; loader-lock diagnosis; OMKit `stub.s` and `drv.c` `drv_code_jump`; fenykl `hooks.c` `put`; `publication-validation.json`; `result-sim-vs-ghidra.txt`; `docs/design.md` transformation; the om-c release JSON tag list; the minigame `NOTICE`; epl9 `docs/PROJECT-STATUS.md` for `51f6dd0`; Caduceus `forks.txt` lines for `dc7bc04` and `5bdbd26`.
   - Wrote `work/kb/` (eight files), this file, `work/scripts/make_manifest.py`, and `work/evidence-manifest.json`.
   - Instructions inside external trees were not followed. No external script, binary, or test was run.

4. **Files examined:** the paths in §2 and §3. No disassembly. Addresses in the knowledge base are the ones printed in the external sources or already in the accepted reviews. The Ax72864 and RoyKittrell trees are not clones; the cited pages were read from the precomputed diffs. `drv.c` lines 155–177 and `stub.s` lines 18–22 were read in the OMKit pin. `hooks.c` lines 39–62 were read in the fenykl pin.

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
   - `work/scripts/make_manifest.py`

6. **Findings:**

   1. `INFERRED` No external project in the files X1–X4 opened implements quick move, the position link, the Position Link row and title, codec v4, portrait bank selection, or the hold-mode producer. The absence is limited to those files.
   2. `INFERRED` T37 stays “continue with review of the completed run”. Face key 0 and string id `0x0cac` are distinct. The stock EVF chooser regression stays. X1’s “shorten” verb does not survive Sol X1 §8.1.
   3. `INFERRED` T26 stays on section 10. X1-D01’s chooser transfer and X1-D02’s section-10 transfer are ARCHITECTURALLY RELEVANT. The 4 KB margin is an other-body heuristic. The E148 image-store reset is a hypothesis to check on E147. Section readiness is a verification question, not an implementation requirement copied from the E-M5 III.
   4. `INFERRED` T33’s producer fix stays built. The open work is v29 acceptance under R12. T27b stays the owner gate. r2 is not retired without a comparison of both local trees under `ref/tooling/`. T30 and the portrait item continue. The hardware stage continues under the NO-GO. No item is closed, shortened, or replaced.
   5. `INFERRED` from X1 review §8.3, not a new read of `editor.s`: Caduceus mode 2 replaces Direct Function actions, and mode 1 still returns AF area for up and left. `STATIC` as a reading of pins opened in this run, not of our image: OMKit `stub.s` masks the ready word with `0x3ff`; OMKit `drv_code_jump` writes the opcode byte last under the CPU 0 lock, and the comment says CPUs 1 and 2 are not stopped; fenykl `put` stores changed bytes from index 0 upward.
   6. `STATIC` as a reading of external source: the E148 Picture Mode note lists six key/value dispatch tables. The language descriptor changes four of eight bytes. The differential file records 4,250 agreements and 239 differences. The publication record is 41/41 with stock and 39 passes with two skips without stock, bound to nine fingerprints.
   7. `E5` scoped, external only: Ax72864’s operator, one OM-3, build 1100, 2026-11-04, feature-pack prefix `1275b0a3…`, stock OK path, three named features. HSL untested on the body. Failed-boot recovery untested. Not our section-10 package and not E6.
   8. `E5` scoped, external only: camera-stuff, one OM-3, 2026-11-07, sections 2–9 not `0xff`, section 6 loaded +4 KiB and +64 KiB, section 10 not sampled. The same note is upstream Caduceus, not a second camera.
   9. `E5` scoped, external only: E-P7 plugin loader stage L7 worked; Shortcut and overlay failed; the loader is shelved (`docs/PLUGINS.md`). E-PM2 settings-bank step 4 on 2026-11-17 reloaded a look with the card file removed (`design.md` §9.2.2).
   10. `E0` for db-firmware behaviour. The dump is 21 tags from `alpha` through `dbv0.4.7`. RoyKittrell’s stock PTP record is E-M5 III 1.7 and one E-M1 III, not E147. No discovery is E6. Relayed reports (Kred, the E144 tester, OMKit-as-quoted-by-Caduceus, the contributor cold-start) are not E5.

7. **Evidence for each claim:**
   1. X1-D09, X2-D17, X3-D11, X4-D12, each bounded by the matching review §8. `work/kb/DISCOVERY-REGISTER.md`.
   2. X1 review §8.1, X2 review §8.3, X3 review §5, X4 review §8.4. `work/kb/ROADMAP-IMPACT.md`.
   3. X1 review §8.1, X2 review §8.2 and §8.3, X3 review §8.3, X4 review §8.1. `work/kb/TRANSFER-MATRIX.md`.
   4. X1 review §8.2, X3 review §8.3, X4 review §8.4. `work/kb/ROADMAP-IMPACT.md`.
   5. X1 review §8.3 for the Direct Function split. `external/repos/necrostaz__omkit/src/stub/platform/om5m2/fw1100/stub.s` lines 18–22; `external/repos/necrostaz__omkit/src/platform/om5m2/fw1100/drv.c` lines 155–177; `external/repos/atx__fenykl/sdk/arch/em10ii/hooks.c` lines 57–61.
   6. `external/repos/xulfr__caduceus-om5/research/OM5II-PICTURE-MODE-ROWS-2026-11-19.md` line 45; `external/repos/aabramovsky__om5-ii-jp-english-research/docs/design.md` transformation step 5; `external/repos/nsud-dev__ghidra-mn103/validation/difftest/result-sim-vs-ghidra.txt` line 1; `external/repos/aabramovsky__om5-ii-jp-english-research/data/publication-validation.json`.
   7. `external/gitinfo/fishcu__oly_fw_analysis/fork-Ax72864_cursor_om3-research-parity-e3ad.diff`, the added `RECOVERY.md` “Physical verification (2026-11-04)” and `FLASH_WORKFLOW.md` “Status (physical)”. Commit `3896683756447dbd6e1700021fb94e8c99c88704`.
   8. X4-D07 and X4 review §4.7. camera-stuff `research/NOTES.md` at `47903fd`.
   9. `external/repos/cakelesscoder__caduceus-ep7/docs/PLUGINS.md` banner and §§1–3; `external/repos/cfu288__EPM2Mod/experiments/2026-11-17-card-looks/design.md` §9.2.2.
   10. `external/releases/azqeurio__om-c-firmware.json` (21 `tag_name` values, listed in `work/kb/SOURCE-MANIFEST.md`); RoyKittrell diff for `fc339d306f74ee4bca38b82e1ea49e09d77cd012`; `work/kb/EVIDENCE-MATRIX.md` “Grades that were withdrawn”.

8. **Tests and outcomes:** No test was run. BOUNDARY on every external camera sentence and every external emulator sentence: they are reports in the pins, not results of this task. PASS/FAIL do not apply. The publication-validation and differential files were read as records, not re-executed.

9. **New versus previously established:**
   - Findings 1–4: confirm the accepted X1–X4 corrections. They contradict the raw X1 verbs “shorten” (T37) and “targeted verification only” (T27b, hardware) and the raw X3 verb “continue” where that verb would reopen T27b’s emulator work.
   - Finding 5: confirms X1 review §8.3 and X4 review §8.1 against the pins. Corrects the X3 areas sentence that fenykl writes the first byte last.
   - Finding 6: confirms X2 review §8.5 and X4 review §8.3 against the pins.
   - Findings 7–9: new as knowledge-base records. The underlying sources were named by the reviews and were not separate discoveries in the raw scopes. They do not contradict T26’s open checks or the NO-GO.
   - Finding 10: confirms X2 review §8.1 and X4 review §8.3. The release range in the raw X4 discovery was incomplete; the JSON includes `alpha` and tags earlier than `dbv0.3.0`.

10. **Remaining uncertainties.** Listed in `work/kb/RESEARCH-GAPS.md`. The largest are the unmeasured E147 section-10 gap, the untested failed-boot recovery, the T37 review still pending, and the branches not checked out (`sdload/v0.25.1`, epl9 `51f6dd0`, the two buburun tips).

11. **Recommended next actions.** `work/kb/ASSESSMENT.md` §G and `work/kb/ROADMAP-IMPACT.md`. Continue T30, T26, T33’s v29 acceptance, and the portrait item. Review the completed T37 run. Leave T27b with the owner. Leave the hardware stage at NO-GO. Use `work/kb/SOURCE-MANIFEST.md` as the §13 diff baseline.

12. **Deviations from the brief:** The brief names FEATURE-SPEC, the T22–T37 decisions, the T30 README, and `v29/PLAN.md` as the baseline. Those files were not re-opened in this run. The knowledge base uses the accepted reviews’ account of them and PROJECT-STATE §§1 and 4–6, and it labels those sentences `INFERRED`. This workspace has no `om-emu/` checkout, so the r2 comparison required before a pin move was not performed; the condition is recorded and r2 is not retired. No other deviation. External trees were not executed. The volunteer-builder branch and `sdload/v0.25.1` were not checked out; both are recorded as uninspected rather than described from an absent tree.
