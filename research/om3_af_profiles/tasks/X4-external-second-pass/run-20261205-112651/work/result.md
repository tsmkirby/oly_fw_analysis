# X4 result

1. **Task identifier and brief version used:** X4-external-second-pass, brief version 2026-12-05. Section 0 of `brief.md` governed. Agent: Grok 4.7.

2. **Research baseline used:** `ref/PROJECT-STATE.md` continuation point ("Now") and the task table through the T30 hand-off. `ref/analysis/button-af/FEATURE-SPEC.md` (independent AF-ON profile, quick move, position link, SD install constraint). `ref/tasks/T30-v29-harness/README.md` and `v29/PLAN.md` (R1–R14, chooser title still `0x0cac`). Decisions as already recorded for T22 and T23 (tails short), T26 (section-10 end at `0x60045ecb`, below `0x61aad000`), T31 T32 T36 (row, free editor, string substitution; T37 open), T25 T28 T33 (arrow path and hold producer), T15 T19 T21 (persistence), T24 T27 T27b (touch and the cursor-editor BOUNDARY). Openings of `ref/tooling/om-emu/analysis/caduceus-om3/README.md` (study at `4e829b0`, not repeated), `oly-fw-analysis/README.md` (study at `539fcf1`), and `om-c-firmware/README.md` (0.3.2 study, not repeated). `ref/tooling/MN10300-NOTES.md` and the Ghidra-Rare MN10300 README, language list, and AM33-2 compiler-spec header. X1, X2, and X3 decisions and their task-impact files, so this pass could say whether a disposition moves. `ref/tasks/X0-external-audit/owner-instructions.md` opening. Decoded main, resource 0106, and OM-Emu were not opened. Their hashes were not recomputed.

3. **Work performed:**
   - Read `TASK.md`, `brief.md`, and `templates/result.md`.
   - Read the baseline documents in item 2, without re-doing those investigations.
   - Read the pass-2 pins from `external/MANIFEST-pass2.tsv` and the precomputed logs under `external/gitinfo`. No git command was available, and none was required.
   - Read OMKit's loader, cache, memory, UI, and picture-mode notes, plus `spec.json` and `gen.py`. Did not build or run the tree.
   - Read nsud-dev/ghidra-mn103's README, language definition, call constructors, `MN103FixCallFrames.java`, and `MN103SectionBlocks.java`, and compared them with the installed Ghidra-Rare module. Did not run Ghidra.
   - Read camera-stuff `FORK.md`, `NOTICE`, and the gap-probe sections of `research/NOTES.md`. Confirmed the same sentence in the upstream caduceus-om3 notebook. Did not run probes.
   - Read the E-P7 firmware guide, button notes, aspect AF-selector section, bodies table, and changelog in tadejs/caduceus-om5. Did not run verifiers.
   - Read aabramovsky's README, design, hardware report, credits, and licence notices.
   - Extracted the 21 release bodies from `external/releases/azqeurio__om-c-firmware.json` with the Python command in item 12. Did not download or run the release binaries.
   - Wrote the records under `work/`.

4. **Files examined:** The baseline paths in item 2. External pins and the files named in `work/out/discoveries.md`. High-value paths: OMKit `README.md`, `docs/platform/om5m2/fw1100/patch.md`, `docs/platform/om5m2/hardware.md`, `docs/platform/om5m2/memory.md`, `docs/platform/om5m2/ui.md`, `docs/platform/om5m2/picture-modes.md`, `src/stub/platform/om5m2/fw1100/spec.json`, `gen.py`; ghidra-mn103 `README.md`, `LICENSE.md`, `mn103.ldefs`, `mn103.slaspec` (call constructors), `MN103FixCallFrames.java`, `MN103SectionBlocks.java`; camera-stuff `research/NOTES.md`, `FORK.md`, `docs/FILM_SIMULATION_ROADMAP.md`; tadejs `README.md`, `CHANGELOG.md`, `docs/FIRMWARE_GUIDE.md`, `docs/BUTTONS.md`, `docs/ASPECT.md`, `docs/BODIES.md`, `docs/OMC_FEATURES.md`, `docs/SD_BUNDLES_V2.md`; aabramovsky `README.md`, `docs/design.md`, `docs/hardware-result.md`, `docs/credits.md`; `external/releases/azqeurio__om-c-firmware.json`. No disassembly of our image was opened. Addresses in the findings are the external projects' addresses, or addresses already established in the baseline.

5. **Files created:** `work/result.md`, `work/evidence-manifest.json`, `work/out/projects.md`, `work/out/discoveries.md`, `work/out/areas.md`, `work/out/task-impact.md`, `work/out/to-fetch.md`, `work/out/omc-release-notes.txt`. Every one is listed in `work/evidence-manifest.json`.

6. **Findings:**
   1. `INFERRED` from external E1 (X4-D01). The OMKit loader in this pin targets E148 1.1 only. `gen()` can move the hook site and cannot retarget the body, the buffer, or the model string. There is no E147 platform.
   2. `INFERRED` from external E1 (X4-D02). Code enters through a 5-byte hook at `FastEndCb` `0x601b1362`, a trampoline and a 312-byte body in the loaded section-2 tail, and a card file read into DRAM `0xa345a000` and called at `0x6345a010`. It does not raise a section end.
   3. `INFERRED` from external E1, with two maintainer camera failures at E5 (X4-D03). Coherency rules: uncached alias `+0x40000000`, 16-byte data lines, no cross-CPU coherence, a hook must sit inside one 16-byte line, and the firmware is described as never invalidating the I-cache at run time. The I-cache line size is their assumption.
   4. `INFERRED` from the project's own split (X4-D04). The emulator suite did not run `FastEndCb`. The camera account from 2026-10-30 is one OM-5 II on 1.1. It is E5 for the bullets they list, not E6, and not a test of our section 10.
   5. `INFERRED` from external E1 (X4-D05). OMKit's menus reuse the stock picture-mode column and a settings-object method table. They do not add the page-27 row or the chooser title.
   6. `INFERRED` from external E2 plus our compiler spec (X4-D06). ghidra-mn103's new capability, relative to the installed Ghidra-Rare module, is the Panasonic callee-frame context and the `ptrregs` spec. The decode and decompile counts are the maintainer's report (E0). The module is GPL-3.0-or-later and is not a replacement for the installed Apache module.
   7. `INFERRED` from external E5, one OM-3, 2026-11-07 (X4-D07). Unloaded gap RAM for sections 2–9 did not hold the file's `0xff`. Two boots gave different s2 sums. Moving section 6's end immediate loaded 4 KiB and 64 KiB. Section 10 was not summed. The notebook says to leave it alone because of data at `0x61aad000`. The emulator maps the whole image and hides the unloaded gap.
   8. `INFERRED` from external E1 (X4-D08). The tadejs pin is Caduceus for the E-P7, not an OM-5 port. It adds menu, settings, and button-list detail that xulfr's OM-5 II tree does not contain. It adds no settings ids. It does not address the E147 face table.
   9. `INFERRED` from external E1 and their camera account (X4-D09). The E-P7 look loader crashed on a store into section RAM. AF Home is an existing button code. The AF-selector fix maps new aspect ids onto 16:9 geometry. None of that is quick move, the position link, or portrait banks.
   10. `INFERRED` from external E1 and one owner report at E5 (X4-D10). aabramovsky changes eight bytes of an E148 Japanese string descriptor so it selects an appended English table. Recovery after a bad resource is unknown. It is not our string substitution and not our chooser title.
   11. `INFERRED` from external E0 (X4-D11). The 21 release notes add a custom-key hold-plus-dial for a LUT, power-cycle claims for that LUT and for hybrid shutter, "new UI" ports, and an OM-5 II-on-OM-5 port whose 0.4.4 boot fix is described as emulator-only. No addresses. No licence.
   12. `INFERRED` (X4-D12). No X1, X2, or X3 disposition verb changes. The OMKit fetch, the camera-stuff lead, and the db-firmware notes are now read, and each confirms the existing verb.

7. **Evidence for each claim:** The path and line for each claim are in `work/out/discoveries.md` under the matching id. Our comparison addresses (`0x60045ecb`, `0x61aad000`, `0x0cac`, `0x5b82`, the sendEvent wrapper) are the baseline's, not new measurements from this task. Hashes of the files read are in `work/evidence-manifest.json`.

8. **Tests and outcomes:** No emulator session and no Ghidra run were in this brief. External programs were not executed. That is the required boundary of the task, not a pass or a fail of an AF-ON session. The audit questions are answered by findings 1–12.

9. **New versus previously established:**
   - Findings 1–4 confirm X2's decision not to adopt the E148 card loader, and they replace that task's "fetch OMKit" lead with the primary note. They do not contradict T26.
   - Finding 5 is new detail on an E148 picture-mode column. It does not move T31 or T37.
   - Finding 6 is new relative to `ref/tooling/MN10300-NOTES.md`. It does not contradict the installed module's smoke test.
   - Finding 7 confirms the section-6 precedent X1 recorded, and it upgrades X3's camera-stuff citation from a lead to the notebook. The section-10 unknowns stay open. The `0x61aad000` bound confirms T26's ceiling.
   - Findings 8–9 are new relative to X2, which read xulfr's OM-5 II tree and a different E-P7 README. They do not contradict FEATURE-SPEC's separation of AF Home from the AF-ON profile.
   - Finding 10 is new. It does not contradict T36 or T37.
   - Finding 11 confirms X2-D15 and supplies the release text that decision lacked. It does not contradict the 0.3.2 study, which was a different artefact and was not re-opened.
   - Finding 12 confirms the carried X1–X3 finding that no in-scope project implements the AF-ON features.

10. **Remaining uncertainties.** The `sdload/v0.25.1` branch is named and not checked out (`work/out/to-fetch.md`). OMKit's I-cache line size is their assumption. The ghidra-mn103 numeric counts were not re-run. The `BCS\0` section tag was not searched in our image. db-firmware community claims for bodies the author does not own have no log in this JSON. E5 reports are one author's camera. A feature past the files named in the manifest could still exist. Generated disassembly and the release binaries were not read.

11. **Recommended next actions.** Continue the v29 harness (R1–R14). Continue T37 on the E147 face table. Continue the section-10 route, with the cache rules (finding 3) and the unloaded-gap rule (finding 7) written into the probe, state kept out of the loaded image, and the new end kept below `0x61aad000`. Leave the hardware stage and the T27b BOUNDARY for the owner with that package. Do not import E148 loader bytes, E-P7 patches, GPL SLEIGH, or the unlicensed db-firmware binaries. Details are in `work/out/task-impact.md`.

12. **Deviations from the brief:** none. `work/out/to-fetch.md` is the section-0 fetch list. `work/out/omc-release-notes.txt` is the readable extract of the release JSON produced by:

```
python -I -c "import json,pathlib; ... write work/out/omc-release-notes.txt"
```

The full command is in `work/evidence-manifest.json`.
