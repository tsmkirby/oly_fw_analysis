# X4 projects in scope

Pins are from `external/MANIFEST-pass2.tsv`, except azqeurio, whose git pin is the pass-1 tree and whose pass-2 evidence is the release JSON. No branch or fork list was precomputed for these five pins. Nothing in these trees was built or executed.

## necrostaz/omkit

- **URL:** https://github.com/necrostaz/omkit
- **Pinned commit:** `cc55893a23cefe05b9b0203cc52c7625a0e51114` (2026-11-27, OMKit 0.2.0 era)
- **Maintainer and contributors:** Stanislav Kuzmin (`necrostaz`). The oneline log read for this pin is his. Credits name om-emu, caduceus-om3, olympus-firmware-notes, and oly_fw_analysis as prior art, not as co-authors of this tree.
- **Cameras and firmware:** One supported row: OM SYSTEM OM-5 Mark II, firmware 1.1, model `E148`. The only platform directory is `src/platform/om5m2/fw1100`. `spec.json` sets `"model": "E148"`.
- **Status and latest activity:** Release notes in the pin describe 0.2.0 (2026-11-27): film look, Bloom, Halation, card settings. The loader patch is documented as installed on a camera since 2026-10-30.
- **Claimed modifications:** One in-image loader hook, then core and modules from `C:\OMKIT\CORE.BIN`. Shipped modules are creative profiles and a film look (presets, tone curve, grain, bloom, halation). No AF-ON feature is described.
- **Documentation, source, and tests:** `README.md`, `docs/` (loader, memory, caches, UI, picture modes), `src/stub` (loader), `src/core`, `src/platform`, `src/modules`, `tests/host`. Host tests were not run.
- **License:** Software Apache-2.0 (`LICENSE`, `NOTICE`). Documentation and data CC BY 4.0. Do not paste the loader or the docs into our tree. A later port of the idea would need Apache attribution for code and CC BY attribution for the notes. The bytes are E148-specific, so they are not a reuse candidate for E147.
- **Relevance:** 4. This is the primary source for the E148 card loader Caduceus cites. It answers the loader questions and does not replace the section-10 route.
- **Forks that diverge:** No fork list was supplied. `gen()` can retarget the hook site on the same E148 image. That is not another body.

## nsud-dev/ghidra-mn103

- **URL:** https://github.com/nsud-dev/ghidra-mn103
- **Pinned commit:** `3d6713142bc12f981b39a0043013fe727eb60232` (2026-11-27)
- **Maintainer and contributors:** nsud-dev. Eleven commits in the oneline log, all that author. The README says Claude assisted the writing and the implementation, with the maintainer directing and testing. Related-work credits michaelbrandi and aleph-void (the Ghidra-Rare line) and txt231, and states that none of their code is in this module.
- **Cameras and firmware:** The processor module is not camera-specific. The import helper and the decompile check use Olympus E-M5 Mark III main firmware at `0x60021020`. The README also names OM-5, OM-5 II, E-M1 III, and OM-1 (`REGS=none` on the OM-1). OM-3 / E147 is not named.
- **Status and latest activity:** Public since 2026-11-11. Latest pin commit adds `MN103LensInfo`. CI is described for Ghidra 11.4.2 and the newest Ghidra, on Java 21 and Java 25. Not run here.
- **Claimed modifications:** A SLEIGH module, two compiler specs, and Ghidra scripts. It does not patch a camera.
- **Documentation, source, and tests:** `README.md`, `MN103/data/languages/`, `MN103/ghidra_scripts/`, `validation/` (decode, emulator cases, a sim-versus-Ghidra diff list, a decompile-check script). The compiled `.sla` is not checked in.
- **License:** GPL-3.0-or-later (`LICENSE.md`, `COPYING`), because the spec is generated from GNU binutils 2.42 and the semantics follow the GDB simulator. Do not copy any file into the Apache-2.0 Ghidra-Rare module or into our tree.
- **Relevance:** 3. One decompiler capability is new relative to our installed module. It does not move an AF-ON task.
- **Forks that diverge:** None listed. The README treats Ghidra-Rare as a separate module, not a fork of this one.

## fernandezk26/camera-stuff

- **URL:** https://github.com/fernandezk26/camera-stuff
- **Pinned commit:** `47903fddb08731d8bb662093138de92d15f66743` (2026-11-09)
- **Maintainer and contributors:** Fork owner fernandezk26. The history under this pin is androidfanman's Caduceus OM-3, with Claude named as co-author on many commits. The fork commit itself is fernandezk26, co-authored by Claude.
- **Cameras and firmware:** OM-3, E147, firmware 1.1. The parent project also discusses an E-P7 side that later commits say was removed from the Control Panel.
- **Status and latest activity:** `FORK.md` says `main` is upstream `main` plus one commit that stops the release workflow from publishing releases from this fork. The parent history in the pin runs through the 2026-11-09 roadmap commit `7d54199`.
- **Claimed modifications:** The upstream Caduceus OM-3 feature set (film looks, colour editor, section-6 space probes). This fork commit adds `FORK.md`, changes `.github/workflows/releases.yml`, and adds `releases/v0.25.1/LOOKS.BIN`. The gap measurement this task needed is in the upstream notebook, not in the fork-only commit.
- **Documentation, source, and tests:** `research/NOTES.md` (the gap sums), `docs/FILM_SIMULATION_ROADMAP.md`, `FORK.md`, `NOTICE`, the Caduceus tree. Not executed.
- **License:** Apache-2.0 (`LICENSE`). `NOTICE`: Copyright 2026 androidfanman, based on cakelesscoder/caduceus-ep7, Apache-2.0. `FORK.md` says the licence and NOTICE are unchanged. Do not copy patch bytes or `LOOKS.BIN`. The gap sums are a measurement, not code.
- **Relevance:** 5. This is the OM-3 notebook behind the claim that unloaded-gap RAM does not hold the file's `0xff`, and it speaks directly to the section-10 route.
- **Forks that diverge:** This pin is the fork. `FORK.md` also names branch `sdload/v0.25.1` (tag `v0.25.1`): upstream v0.25, the WB-grid restart fix `a71bd6b`, and automatic SD loading, with files under `releases/v0.25.1/`. That branch is not the checked-out tree. See `to-fetch.md`. The working tree's unique commit does not change the gap notes. The same gap paragraph is in `androidfanman/caduceus-om3` at pass-1 pin `e08b9f6` (`research/NOTES.md` line 805).

## tadejs/caduceus-om5

- **URL:** https://github.com/tadejs/caduceus-om5
- **Pinned commit:** `825f8e62a9650f7802dade669edce5eb882e112c` (2026-11-08)
- **Maintainer and contributors:** The oneline log is Lachlan (`cakelesscoder`). The GitHub owner in the pin path is tadejs. No tadejs-authored subject appears in that log. Co-author trailers name Claude.
- **Cameras and firmware:** The tree is Caduceus for the Olympus PEN E-P7, firmware 1.1, install file `DCOLYMP/E1429999.BIN`, analysis base `0x60020020` in the firmware guide. `docs/BODIES.md` lists OM-5 as "quick check only" (22–28% signature match, partial profile settings, no profile screens) and says not to flash an E-P7 build on another body. aabramovsky's credits call this URL "the tadejs port for the original OM-5". This pin's README, changelog, and guide do not contain that port.
- **Status and latest activity:** README latest release v0.29a (2026-11-08). The upstream cakelesscoder/caduceus-ep7 log continues past this pin (v0.36.1 on 2026-11-29) and is outside this scope.
- **Claimed modifications:** Film looks, an extended colour wheel, card look files, grain, sharpening off, button-function lists, XPan and 21:9 with an AF-selector fix. No OM-5 II loader and no E147 AF-ON profile.
- **Documentation, source, and tests:** `README.md`, `CHANGELOG.md`, `docs/FIRMWARE_GUIDE.md`, `docs/BUTTONS.md`, `docs/ASPECT.md`, `docs/SD_BUNDLES_V2.md`, `docs/SD_V2_CRASH.md`, patch trees under `patches/` and `releases/`. Verifiers were not run.
- **License:** Apache-2.0 (`LICENSE`). Copyright in the README is the Caduceus / cakelesscoder project. Do not copy E-P7 patches. `docs/ASPECT.md` says a site list was taken from flickering-star's fork (GPL-3.0 and DejaVu notices in that fork) and that the stub bytes are Caduceus's own. Do not import that fork's patch bytes.
- **Relevance:** 3. The menu, settings, card-loader, and AF-selector notes are ahead of what X2 took from xulfr's OM-5 II tree. Every address is E-P7.
- **Forks that diverge:** No fork list for this pin. xulfr/caduceus-om5 (X2, `dcb9f26`) is a later OM-5 II project, not this tree. androidfanman/caduceus-om3 is the OM-3 port the README points at.

## aabramovsky/om5-ii-jp-english-research

- **URL:** https://github.com/aabramovsky/om5-ii-jp-english-research
- **Pinned commit:** `2ee2d5964b60f03fede1cb75dfe0e78719856804` (2026-11-26)
- **Maintainer and contributors:** aabramovsky (Alexey Abramovsky, from the commit email). Three commits. Credits name OMKit `a29db07`, xulfr/caduceus-om5 `1357ef6`, azqeurio `0367632`, the Atlas `bd8aacf`, and OM-Emu `cafd92d` as inputs the maintainers have not endorsed.
- **Cameras and firmware:** Native OM-5 Mark II / E148, official firmware 1.1, Japanese-market body. Resource component 0101 only. The README excludes the original OM-5 / E144 and any other firmware build.
- **Status and latest activity:** Published 2026-11-26. The head commit records the owner's install sequence and OK-button timing. No later commit is in the log.
- **Claimed modifications:** The Japanese string descriptor selects an appended English-based table (4,909 ids, 39 research translations). The Japanese font stays. No executable component and no OMKit loader in the installed package.
- **Documentation, source, and tests:** `README.md`, `docs/design.md`, `docs/hardware-result.md`, `docs/validation.md`, `src/`, `tests/`, `tools/reproduce.py`. The recorded reviews claim 41/41 offline tests. Not run here.
- **License:** Apache-2.0 (`LICENSE`, `NOTICE`). Copyright 2026 the research contributors. NOTICE requires the upstream credits. The tool is an E148 resource rewriter. It is not a source of menu-row or AF-ON code.
- **Relevance:** 2. A narrow E148 string-slot result. It does not touch our face table or our section-10 strings.
- **Forks that diverge:** None listed. Three commits, one author.

## azqeurio/om-c-firmware (release notes)

- **URL:** https://github.com/azqeurio/om-c-firmware
- **Pinned commit:** Git tree `036763267140bb418286d88b6dccb6246d91d7f7` (pass 1, 2026-11-22). X2 found only two READMEs there. This task's evidence is `external/releases/azqeurio__om-c-firmware.json` (21 release objects, dbv0.1beta through dbv0.4.7, published 2026-10-17 to 2026-11-28). The JSON is a GitHub API dump, not a source archive.
- **Maintainer and contributors:** azqeurio. Release notes say the author owns an OM-1, an OM-5 Mark II, and a PEN, and that other bodies are the author's device plus community reports.
- **Cameras and firmware:** Notes name OM-1, OM-1 II, an OM-1 II port onto the OM-1, OM-3, OM-5, an OM-5 II-based port onto the OM-5, E-M1 III, E-M1X, E-P7, and several older bodies. No firmware version numbers and no addresses.
- **Status and latest activity:** dbv0.4.7 published 2026-11-28. The assets in the JSON are Windows `.exe` and macOS zip files. They were not downloaded and not run.
- **Claimed modifications:** Korean UI, Panasonic aperture ring, Quasi LUT with a custom-key hold plus dial, hybrid shutter, power-cycle persistence of that shutter mode and of the LUT slot, "new UI" ports, focus stacking on all lenses, an AF-tracking line on the OM-1 II port, E-P7 AF Home and button remapping. Detail is in `discoveries.md` X4-D11.
- **Documentation, source, and tests:** Release `body` text only. No patch table, no log, no licence file in this dump. Our earlier study of the 0.3.2 archive (`ref/tooling/om-emu/analysis/om-c-firmware/README.md`) is a different artefact and is not re-opened here.
- **License:** No licence in the release notes. The 0.3.2 study already recorded that the repository and that archive have none. All rights reserved. Do not copy the notes beyond a short factual paraphrase, and do not run the binaries.
- **Relevance:** 2. The notes add the hold, persistence, menu, and port claims X2 could not see. They still have no mechanism.
- **Forks that diverge:** Not in this dump.
