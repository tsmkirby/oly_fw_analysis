# X5 review (Codex Sol, read-only)

1. **Verdict:** ACCEPT-WITH-CORRECTIONS

2. **Baseline checked:** `TASK.md`, `review-brief.md`, `brief.md`, `templates/review.md`, `work/result.md`, `work/evidence-manifest.json`, all eight `work/kb/` records, and the manifest script. Compared the X1–X4 runs, decisions, and review §8 corrections against the consolidation. Checked owner instructions §§7–14, `PROJECT-STATE.md` §§1 and 4–6, the AF-ON feature and installation requirements, the relevant T22/T23/T26/T27b/T33/T34 decisions, the T30 README and v29 acceptance plan, and the completed T37 run and options. All 41 local checkout heads match the two pass manifests and appear in `SOURCE-MANIFEST.md`. Source verification used the supplied checkouts and fork artifacts.

3. **Hash verification:** All 68 file entries matched SHA-256 and byte count. The top-level `brief_sha256` also matched. Paths in braces share the preceding directory.

   - **MATCH** — `brief.md`, `TASK.md`, `templates/result.md`, `ref/PROJECT-STATE.md`, and `ref/tasks/X0-external-audit/owner-instructions.md`.
   - **MATCH** — For each X1–X4 task, its `decision.md`, its review run’s `review.md`, and its execution run’s `work/result.md` and `work/out/{projects,discoveries,areas,task-impact,to-fetch}.md`.
   - **MATCH** — `external/{MANIFEST.tsv,MANIFEST-pass2.tsv}` and `external/releases/azqeurio__om-c-firmware.json`.
   - **MATCH** — Both Ax72864 and RoyKittrell `.diff` and `.log.txt` entries under `external/gitinfo/fishcu__oly_fw_analysis/`, and `external/gitinfo/androidfanman__caduceus-om3/forks.txt`.
   - **MATCH** — The pinned E-P7 `docs/PLUGINS.md`, EPM2Mod card-looks `design.md`, all three xulfr research notes, OMKit `stub.s` and `drv.c`, fenykl `hooks.c`, the language project’s `docs/design.md` and `data/publication-validation.json`, the ghidra-mn103 differential result, the minigame `NOTICE`, and epl9 `docs/PROJECT-STATUS.md`.
   - **MATCH** — `work/result.md`, all eight `work/kb/` files, and `work/scripts/make_manifest.py`. `work/evidence-manifest.json` also matched the separate harvest digest in `audit/run-log.json`.

4. **Claim-by-claim:**

   1. **CONFIRMED** as a bounded finding about the AF-ON features listed in `result.md`. X1-D09’s wider wording about any AF-zone or AF-target feature still exceeds that finding.
   2. **CONFIRMED.** T37’s completed run §§6–8 distinguishes face key 0 from string ID `0x0cac`. Review of that run is still pending, and the stock EVF chooser regression stays.
   3. **CONFIRMED.** T26’s decision retains section 10 and its open checks. Both X1 transfer downgrades are correct. The 4 KB figure is an other-body heuristic. Image-store behavior and section readiness remain E147 verification questions.
   4. **CONFIRMED.** The decisions and v29 plan support T33 R12 acceptance, continued T30 and portrait work, the T27b owner gate, and the hardware NO-GO. The r2 comparison remains pending.
   5. **CONFIRMED.** Checked Caduceus’s mode branches, OMKit’s masked readiness and CPU 0 lock, and fenykl’s ascending store order in the pinned sources.
   6. **CONFIRMED.** The row note lists six dispatch tables, and four of the eight language descriptor bytes change. The differential record gives 4,250 agreements and 239 differences. All nine publication fingerprints match, and the JSON records both test totals. The runs were read as records.
   7. **SUPPORTED-NOT-INDEPENDENT.** The Ax72864 fork records one operator’s successful build-1100 feature-pack installation and three feature checks. The HSL package was untested on the body, and the restore tree was staged. This supports scoped E5 for the feature pack.
   8. **SUPPORTED-NOT-INDEPENDENT.** The 2026-11-07 GX1/GX2 notebook supports the stated E5 scope for one OM-3. Its upstream copy is the same evidence. The separate GX4 conflation in the knowledge base needs correction.
   9. **SUPPORTED-NOT-INDEPENDENT.** The E-P7 owner record supports the loader success and the failed Shortcut and overlay work. EPM2Mod §9.2.2 supports the named owner’s card-free reload on the persistence probe. Each merits E5 within its documented scope.
   10. **CONFIRMED** for the 21 release tags, E0 for db-firmware behavior, the two stock PTP sessions, and the exclusion of relayed reports from E5. No E6 is supported. The pointer to a full tag list in `SOURCE-MANIFEST.md` is incorrect. The tag list is in `PROJECT-INDEX.md`.

5. **Contradictions with established findings:** X1-D02 in the register and evidence matrix, and the GX4 row in `RESEARCH-GAPS.md`, conflate the 2026-11-12 GX4 observations with X4-D07’s 2026-11-07 GX1/GX2 observations. Caduceus `research/NOTES.md` lines 2955–2978 and camera-stuff’s “Firmware-space probe GX1/GX2” sections distinguish them. `ASSESSMENT.md` §D also calls X5-A04 **RESEARCH LEAD ONLY**, while the transfer matrix and discovery register classify it **NOT APPLICABLE** to E147 AF-ON. The roadmap preserves the accepted dispositions and claims no external blocker closure.

6. **Alternative explanations:** The GX1/GX2 section-2 sums differed across both builds and boots, so the source of the RAM contents and the contribution of each change remain open. The E148 dev1 no-store failure shows that an image write was unnecessary for that failure. The distinct E148 image-store reset hypothesis and the E-P7 Test 7 restart cause remain unverified.

7. **Scope and safety:** This review was read-only. The isolation audit records zero violations. The manifest script’s write target is under `work/`. I found no evidence of external execution, image construction, or unapproved emulator changes. The roadmap retains offline probe design and stock-restore planning under the existing owner-controlled NO-GO.

8. **Required corrections** and **optional improvements**.

   1. Separate GX4 from GX1/GX2 in X1-D02 and `RESEARCH-GAPS.md`, with the date, build, reporter, and source for each. Narrow X1-D09 to the specific AF-ON feature search. Align X5-A04’s transfer class across the assessment and matrices.
   2. Finish the high-grade evidence rows. Give X4-D04 the installed build hash and exact camera observations. Spell out the b4 and wheel observations for X4-D08 and the reported t1 outcomes for X4-D09. Bind X3-D02 and X3-D12 to their actual dated records and builds. Label X5-A01 and X5-A03 explicitly and consistently as scoped E5.
   3. Carry the remaining roadmap corrections into the durable record. State T27b’s last-collected-watch-sample cutoff and faulted-session limit. Record T37’s still-open title options and EVF regression, and cite the existing E147 reset precedent. Keep E147 readiness and image-store behavior framed as verification questions throughout.
   4. Complete the file-level evidence ledger required by X1 §8.4, X2 §8.4, X3 §8.4, and X4 §8.5. Include the cited loader and E144 records, versioned E-P7 tests and failures, fork logs and diffs with anchors, the xulfr comparison and nsud gap attribution, licence and NOTICE files, and the internal decisions and v29 plan. Record unavailable material in `RESEARCH-GAPS.md`, including fenykl’s uninspected `feat-dsp` branch. Refresh the hashes.
   5. Add the cited historical pins and exact artifact locations needed for the §13 gate, including Caduceus `e32363a`. Correct the release-tag cross-reference and mark X4’s inherited extraction command as abbreviated if the exact command is unavailable. Record the CC0-1.0 dedication for RoyKittrell’s contributor-owned additions alongside upstream Apache-2.0.

   **Optional improvements:** Use the same build identifier in the evidence matrix and discovery register whenever the source supplies one. Distinguish a contemporaneous installed-image digest from a later workspace hash or recorded prefix.