# X3 result

1. **Task identifier and brief version used:** X3-external-other-bodies, brief version 2026-12-05. Section 0 of `brief.md` was followed. External trees were read only. Nothing from `external/` was built, installed, or executed. Writes are under `work/`.

2. **Research baseline used:** `brief.md`, `TASK.md`, `templates/result.md`, `ref/PROJECT-STATE.md` (continuation point and the task table through T37), `ref/analysis/button-af/FEATURE-SPEC.md` (the independent AF-ON profile, menu, persistence, display, and the SD install constraint), `ref/tasks/T30-v29-harness/README.md` (open harness items, including the chooser title and the portrait bypass), `ref/tasks/X0-external-audit/owner-instructions.md` (the audit's purpose), and the openings of `ref/tooling/om-emu/analysis/caduceus-om3/README.md`, `oly-fw-analysis/README.md`, and `om-c-firmware/README.md`. Those three notes are earlier studies of projects outside this scope; they were not re-investigated. Decoded main and resource 0106 were not opened. Hashes of the files that were read are in `work/evidence-manifest.json`.

3. **Work performed:** directory inventories and author extraction with `python -I` one-liners (no script file left behind); reads of the READMEs, licences, and the architecture pages cited in `work/out/discoveries.md`. No Ghidra, no om-emu, no external test, no network.

4. **Files examined:** the in-scope clones under `external/repos/`, pins in `external/MANIFEST.tsv`, and the precomputed `external/gitinfo/<repo>/` logs, branches, and tags. The architecture pages are listed in `work/evidence-manifest.json`. No disassembly listing was read. Addresses quoted in the discoveries are addresses printed in those external documents, for those cameras, not E147 sites measured here.

5. **Files created:** `work/result.md`, `work/evidence-manifest.json`, `work/out/projects.md`, `work/out/discoveries.md`, `work/out/areas.md`, `work/out/task-impact.md`, `work/out/to-fetch.md`.

6. **Findings:**
   1. `E2` and, for the camera rows the status table names, `E5`. fenykl on the E-M10 II 1.4 is a flashed loader plus a checked `FENYKL.BIN` payload, with GCC-to-Panasonic thunks, entry hooks, and pointer slots. The payload RAM window and the Usr3 hook are that body. X3-D01.
   2. `E5` for the items dated in their docs. fenykl's settings are two CRC'd card files; its menu is a borrowed Custom tab and a stock picker; its button feature is ghost id `0x3BF` on five Fn keys, press and release through `appevent_post`. X3-D02.
   3. `E5` on the E-PL3 for the settings page. fovea is that SDK with `FOVEA.BIN` and an Eye-Fi row that publishes a stock list slot. X3-D03.
   4. `E5` on one E-M5 III. Native menu rows and a settings-image tail at store 50 `+0x39f00`, with a getter/setter hook and a string hook. A hook into a section that was not ready boot-looped and was recovered from the card. X3-D04.
   5. `E5` on that E-M5 III. A card loader waits for every section ready bit, writes 5-byte hooks through the uncached alias, and lives in raised section-1 slack. Sections 3, 4, and 10 were raised and used there. The OM-5 II and OM-3 sentences are citations of projects that are not in this workspace. X3-D05.
   6. `E1` for the segment map, `E5` for the peaking log and the contributor cold-start restart. EPM2Mod's rule is that early-loaded code must not call late-loaded code on a path that can run before the copy, and a static freespace PASS only means no constant pointer was found. X3-D06.
   7. `E5` as each author's camera report, with the E-M10 IV phase-4 log the most specific. Caduceus and its ports reuse stock colour editors and keep looks on the card. hessius logged section-3 and section-6 tail code on one E-M10 IV. The patches are not E147. X3-D07.
   8. `E2`. cmdada's E-M10 I loader is a third card-plugin shape and is GPL-3.0. X3-D08.
   9. `E2`. oly-truepic-harness is a mnemonic MN103 diff with no OM-3 profile and no menu. X3-D09.
   10. `E1` for the published id table. mark-one's AF target `0x79` is one index on the E-M5 I. X3-D10.
   11. `E1` for nsud's static AF chain, and a negative search of the scoped READMEs and SDK docs. No project here implements an independent AF-ON target profile. X3-D11.
   12. `E5` for E-P5 RC2 on one body and for Ilia's tested E-P1 builds; `E0` for the E-M1 III hardware badges that had no log in the files read. None of those repos supply the OM-3 menu, hold-mode, or portrait mechanism. The Panasonic toolkit has no Olympus body. X3-D12.
   13. `INFERRED` from the findings above, using the brief's transfer rule. No layer in this scope is model-agnostic. The reusable part is the procedure: stock hash, expected original bytes, section ready bit, uncached hook write, restore file, and a camera log. The tables, RAM windows, and setting ids are per body.

7. **Evidence for each claim:** the path and line in the matching `X3-Dnn` entry in `work/out/discoveries.md`. Pins are `external/MANIFEST.tsv`.

8. **Tests and outcomes:** BOUNDARY. No external test, emulator, or firmware tool was run, by the brief's rule. Outcomes inside the repositories are reported as their evidence levels, not as passes of ours.

9. **New versus previously established:**
   - Findings 1–3, 6, 8–12 are new external records. They do not confirm or contradict an E147 measurement.
   - Finding 4's tail idea is credited by nsud to Caduceus E-P7 and OM-3. The OM-3 port is the subject of the earlier caduceus-om3 note and of another audit scope. The E-M5 III camera result, the ready-bit boot-loop, and the letter-K menu are new relative to the baseline read here.
   - Finding 5 agrees in kind with T26 (raise a section end so slack is copied) and does not confirm the E147 tail, the DMA/CPU 2 readers, or the updater pre-check.
   - Finding 7's E-P7 method is the one the caduceus-om3 note already treats as upstream. The E-M10 IV section-tail log is new in this scope.
   - Finding 13 is the transfer judgment for this scope. It does not change T30, T37, T26, T27b, T33, the portrait item, or the hardware-stage decision.

10. **Remaining uncertainties.** OMKit and the camera-stuff OM-3 notes are only known through nsud's citations (`work/out/to-fetch.md`). fenykl's `feat-dsp` branch is off the pinned history and has no precomputed diff. Log-stat author lists are capped on the long repos. A feature buried past the files named in the manifest could still exist; generated disassembly was not searched. E5 reports are one author's camera, not an independent repeat. Several trees say they were written with LLM assistance, which does not by itself lower a dated camera log or raise a README badge.

11. **Recommended next actions.** Continue all seven open items, with the notes in `work/out/task-impact.md`. On the section-10 probe, carry the ready-bit guard and the static-freespace limit. Do not move AF-ON persistence from `0x5b82` onto a card file or an E-M5 III tail offset. Do not copy GPL, CC BY-NC-SA, or unlicensed trees. Fetch OMKit and the camera-stuff notes only if a later task needs those OM-5 II and OM-3 claims as more than leads.

12. **Deviations from the brief:** The findings in section 6 use the brief's E0–E6 labels. The result template's `OBSERVED-EMU` / `STATIC` / `DATA` labels are for our own firmware runs, and this task does not perform those runs. `work/out/to-fetch.md` is the brief's place for projects that were needed and were not cloned. No other deviation.
