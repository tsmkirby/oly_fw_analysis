# X3 projects

Pinned heads are `external/MANIFEST.tsv`. Authors are the `Author:` lines in the precomputed `external/gitinfo/<repo>/log-stat.txt` (that file is capped on the long histories). Every clone has a single remote in the manifest, so no third-party fork diff was precomputed. Nothing in these trees was built or run.

The extra question (which of these are a mod loader, a settings layer, a menu layer, or a build-and-verify toolchain, and whether that layer is model-agnostic) is answered in `discoveries.md` (X3-D01 through X3-D09) and `areas.md` D and E. Short form: four loader shapes exist, and each one is tied to one or two bodies. None of the menu or settings layouts is the OM-3 page-27 action table, binding array, or face table.

## atx/fenykl

- URL: https://github.com/atx/fenykl
- Pinned commit: `3d676fc60dc9914f3d0954c33279dbf46ba518ac` (2026-12-01)
- Maintainer: Josef Gajdusek. Precomputed log-stat: 49 commits, that author only.
- Cameras and firmware: OM-D E-M10 Mark II body 1.4 (`OLY_E_120_1400_0000_0000.BIN`, sha256 named in the README). E-PL3 support is described as ended.
- Status and latest activity: active experimental loader and C plugin SDK. Head commit adds pixel-art Picture Modes. README warns it is early and LLM-assisted.
- Claimed modifications: SD second-stage loader; C plugins that hook firmware; Custom menu tab L; button-function Screenshot; focus meter; pre-capture; battery percent; R/B swap; pixel-art Picture Modes; dev monitor.
- Documentation, source, tests: `sdk/README.md` and `sdk/docs/`; `sdk/arch/em10ii/`; `py/fenykl/`; `tests/` (pytest, including an `mn10300-elf-run` simulator). Stock firmware is not in the tree.
- License: MIT, Copyright 2026 Josef Gajdusek (`LICENSE`). Reuse requires that notice. The C is written against E-M10 II addresses.
- Relevance: 4. The fullest published plugin SDK in this scope (hooks, slots, settings file, native menu tab, button entry), on a different body and menu generation from the OM-3.
- Forks: `branches.txt` lists `origin/feat-dsp` at `c67bb61` (2026-11-27). That commit is absent from the pinned `log-oneline.txt`, so the branch is off the pinned history. No diff was precomputed. `origin/master` and `origin/staging` match the pin. The README's `epl3` branch is not in `branches.txt`. Tags file is empty.

## leanderkuehnel0/fovea

- URL: https://github.com/leanderkuehnel0/fovea
- Pinned commit: `0e74bbfea8270d3a4d1074212063e5042d65fb42` (2026-11-26)
- Maintainers: Leander Kühnel, on top of Josef Gajdusek's fenykl history (both appear in log-stat; 27 commits in that file).
- Cameras and firmware: PEN E-PL3 body 1.6 (main target, `OLY_E_086_1600_0000_0000.BIN`). E-M10 Mark II body 1.4 is partial (settings page, battery, focus meter, pre-capture; no install guide).
- Status: renamed fork of fenykl (commit `a1c1d8c`). Latest commit keeps only the film-simulation plugin. README says the reverse engineering was written with frontier LLMs.
- Claimed modifications: `FOVEA.BIN` loader; film looks, grain, halation, tone; focus aids; settings page inside the stock menu; pre-capture on the E-M10 II.
- Documentation, source, tests: same layout as fenykl (`py/fovea/`, `sdk/`, `tests/`). Tests are described as building plugins and running them in the GDB simulator.
- License: MIT file still names Copyright 2026 Josef Gajdusek. README credits the fenykl origin. Any copy must keep that notice; Leander's additions are not named in `LICENSE`.
- Relevance: 3. Same SDK shape as fenykl, with a different menu injection (Eye-Fi row, not a new tab) and an older primary body.
- Forks: `branches.txt` has only `origin/main` at the pin.

## cfu288/EPM2Mod

- URL: https://github.com/cfu288/EPM2Mod
- Pinned commit: `6e5ade9e45dcccefc7f4c80b666a591192142b98` (2026-12-05)
- Maintainer: Christopher Fu (log-stat also spells Chris Fu). Log-stat holds 300 commits and is capped relative to `log-oneline.txt`.
- Cameras and firmware: PEN E-PM2 only. Block 0 in the code-space map is stock sha256 `1b7c4bb1…`, runtime `0x7E421020` + file offset (TruePic VI generation, not the OM-3 `0x60021020` image).
- Status: shipping mod with tagged releases through 2026-11-28 and later doc commits. README says heavy AI assistance. Snap focus is experimental and only in pre-release `2026.12.02-rc.1`.
- Claimed modifications: film simulations in place of art filters; intervalometer; level; focus peaking; lowest shutter; AF-point spot metering; Light Box; ART BKT in RAW edit; optional IBIS disable. In-image patches, not a card plugin loader.
- Documentation, source, tests: `docs/guide/`, `docs/camera-log/` (dated flash notes), `docs/dev/load-order.md`, `docs/reference/code-space-map.md`, `cli/`, `emulator/` (om-emu fork for E101, submodule, not populated here), `tools/freespace.py`.
- License: MIT for tools, scripts, and docs (`LICENSE`, Copyright 2026 Christopher Fu). `NOTICE.md` keeps other terms: Olympus bytes in `expect` fields, spektrafilm-derived looks under CC BY-SA 4.0, Spectral Film LUT fits under MIT, om-emu MIT. Do not copy the look fits under the MIT grant.
- Relevance: 3. The load-order rule and the freespace/hookcheck toolchain are the transferable method. The features and addresses are E-PM2-only.
- Forks: single remote. `branches.txt` lists the project's own topic branches (`exp/iso-low`, `exp/snap-focus-probe-2`, docs branches) beside `origin/main` at the pin. No third-party fork diff.

## nsud-dev/olympus-firmware-notes

- URL: https://github.com/nsud-dev/olympus-firmware-notes
- Pinned commit: `4adfbf1a0bb749f05bd8cf35649af84ec94c78bc` (2026-11-27)
- Maintainer: nsud-dev. Log-stat: 27 commits, that author.
- Cameras and firmware: primary E-M5 Mark III firmware 1.7, MN103 side, load `0x60021020`. Compared in the docs with OM-5, OM-5 II, E-M1 III, OM-1, OM-1 II, PEN-F, E-M5 II, E-M5 I. No firmware images in the repo.
- Status: research wiki plus unpack-only `tools/olyfw.py`. Several features are described as running on the author's E-M5 III (card loader since 2026-11-22, menu rows, Live ND, focus stacking, colour profiles). Ghidra CPU module is a separate repo.
- Claimed modifications: the notes describe a card loader, native menu rows, settings in the unused tail of store 50, section-end raises, and feature ports. They do not ship a build.
- Documentation, source, tests: `docs/` (guides, features, firmware, hardware). `tools/` is MIT. An om-emu patch directory is described, not executed here.
- License: `docs/` CC BY 4.0; `tools/` MIT (`README.md`, `LICENSE`). Attribution is required for copied notes and for findings built on (the README asks for a credit line). No GPL in this tree; `ghidra-mn103` is GPL-3.0-or-later and is not cloned.
- Relevance: 5. Closest published account in this scope of native menu rows, a settings-image tail, section-end code, and a card loader on a ten-section body that uses the same load address family as the OM-3. Addresses are E-M5 III 1.7.
- Forks: single remote. No diverging fork file.

## Meghnus/om10mi-mods

- URL: https://github.com/Meghnus/om10mi-mods
- Pinned commit: `c1f31d44bd5fc4b8e468ea0fa0d266d776ffd33d` (2026-11-26)
- Maintainer: Meghnus. Log-stat: 19 commits.
- Cameras and firmware: OM-D E-M10 Mark I, code E113, firmware 1.4 only. Builder downloads the official file and refuses other images.
- Status: release 94. Author says it was made and tested on one body.
- Claimed modifications: 14 film looks, PEN-F-style colour wheel inside Color Creator at the ART dial, per-look editors, RAW Data Edit banks, video limit about 60 minutes. Looks kept after power-off. No general plugin loader.
- Documentation, source, tests: `om10mi.py`, `patch/`, `looktool/`, `docs/`, `INSTALL.md`.
- License: Apache-2.0 for code and docs. Look data is CC BY-NC-SA 4.0 (`NOTICE`, `LICENSE-DATA`). Sample photos are all rights reserved. The NC-SA data is not reusable in a commercial or non-share-alike patch.
- Relevance: 2. A Caduceus-style look pack on the Mark I, with a colour wheel that reuses Color Creator. One-body camera claim.
- Forks: single remote.

## Meghnus/oly-truepic-harness

- URL: https://github.com/Meghnus/oly-truepic-harness
- Pinned commit: `6ab5004aa0f373f3b1019c0ccf20d0f3bf8af8ef` (2026-11-24)
- Maintainer: Meghnus. Log-stat: 5 commits.
- Cameras: no firmware in the tree. The compatibility note marks E-M10 I as confirmed by this project, and lists many other bodies as confirmed by other people's emulators, including OM-3 "main core only" via a Caduceus-community note. Each body needs its own profile. The shipped profile is an empty template.
- Status: a mnemonic MN10300/AM33 interpreter (Python and optional Rust), a parallel lane, and a lock-step difftest. Examples run without firmware.
- Claimed modifications: none. It is a verification toolkit.
- Documentation, source, tests: `ofh/`, `docs/`, `examples/`, `tests/`.
- License: Apache-2.0 (`LICENSE`, `NOTICE`). Credits fishcu, cmdada, om-emu, and Caduceus as facts only.
- Relevance: 3. A body-profiled offline CPU check that is intentionally separate from om-emu. It does not boot the OM-3 GUI.
- Forks: single remote.

## cakelesscoder/caduceus-ep7

- URL: https://github.com/cakelesscoder/caduceus-ep7
- Pinned commit: `1bda928f9740299937e95f37d3d0cbe38220a360` (2026-11-29), release line v0.36.1 in the README.
- Maintainer: Lachlan / cakelesscoder. Log-stat also names androidfanman and Roy Kittrell (281 commits).
- Cameras and firmware: PEN E-P7 firmware 1.1 only (`E1429999.BIN`). README points at other people's ports (OM-3, E-M10 I, and in-progress E-M1 II, OM-5, E-PL9).
- Status: beta, emulator check before camera, SD update and restore described as proven on a real E-P7, many features marked camera-tested in the README.
- Claimed modifications: HSL and film looks on the stock colour wheel; looks and slot edits in `EP7MOD/` on the card; extra button functions including arrow keys; a Custom Menu D1 lowest-shutter row; aspect ratios; log video; recording-limit raise. Not a general mod loader.
- Documentation, source, tests: `README.md`, `caduceus.py`, `patches/`, `docs/`, `sim/`, `releases/`.
- License: Apache-2.0 (`LICENSE`, and the README warranty pointer). `NOTICE` must travel with reused files.
- Relevance: 4. Defines the patch-family method (digest-pinned edits, stock download, card look files, stock editors reused) that the OM-3 Caduceus port and several X3 ports follow. The bytes are E-P7 1.1.
- Forks: single remote in this pin. `log-oneline.txt` contains an androidfanman commit on the Control Panel's OM-3 export; that is upstream history, not a fork branch file.

## phocean/omsystem-ep7

- URL: https://github.com/phocean/omsystem-ep7
- Pinned commit: `d3e43f7d8da23eb789f8aaf2cb7291f71c44834a` (2026-11-17)
- Maintainer: Jean-Christophe Baptiste. Log-stat: 14 commits.
- Cameras: PEN E-P7 firmware 1.1. Derived from Caduceus; keeps a few dozen byte patches.
- Status: author says daily use on one E-P7. Restore file is built every time and was tried on a camera before patches.
- Claimed modifications: profile lever applies the last profile; JPEG-only on colour/mono profiles; free dial in M for manual lenses; longer Fn/REC/arrow function lists; LCD colour fix; version label.
- Documentation, source, tests: `patches/`, `docs/FIRMWARE_GUIDE.md`, `Makefile`. Emulator checks are described, not run here.
- License: Apache-2.0, with `NOTICE` crediting Caduceus and fishcu's GPL emulator as a submodule for verification.
- Relevance: 2. A small, reviewed E-P7 patch set. The button-list extension is the same family as Caduceus, not an OM-3 button map.
- Forks: single remote.

## hessius/Caduceus-EM10IV

- URL: https://github.com/hessius/Caduceus-EM10IV
- Pinned commit: `573443b1f68dfe1b3f07bff5376cb4a5791e3bb9` (2026-12-05)
- Maintainer: hessius. Log-stat: 93 commits.
- Cameras and firmware: OM-D E-M10 Mark IV, model `E140`, firmware 1.1 only. Stock file size and sha256 are pinned in the README.
- Status: `v0.1.0` called camera-tested. `port/docs/test_logs/phase4_hardware.md` is a dated log (2026-12-01 to 2026-12-05) with per-step sha256 and outcomes. A combined ART+Color Creator build is a user report on 2026-12-05 and is not in the v0.1.0 artifact.
- Claimed modifications: Caduceus `LOOKS.BIN` v3/v4 from `EM10MOD/`; ART-filter and Color Creator entry points; HSL, colour matrix, Blacks/Whites on JPEG; RAW left alone; auto-load on boot.
- Documentation, source, tests: `port/`, `README.md`, the phase-4 log.
- License: Apache-2.0 plus `NOTICE`. Upstream Caduceus terms apply to reused patch ideas.
- Relevance: 3. A camera-logged section-tail probe on a TruePic VIII sibling (section 6 and section 3 tails), and a Caduceus port. Not an OM-3 image.
- Forks: single remote.

## yogihybo/Olympus-EM5ii-Firmware

- URL: https://github.com/yogihybo/Olympus-EM5ii-Firmware
- Pinned commit: `a0d002e9e343cb5889cf18632bc4fc1272f081ff` (2026-12-05)
- Maintainer: yogihybo. Log-stat: 102 commits, that author.
- Cameras: OM-D E-M5 Mark II firmware 4.1.
- Status: README says every listed feature was flashed and checked on a real E-M5 II, one feature at a time, and the builder emits only that tested file.
- Claimed modifications: Caduceus looks selected with the stock Color Creator dial (no new menus). Grain, bloom, halation, B&W stocks, on-screen names, EXIF. Card look packs.
- Documentation, source, tests: `em5ii_patch.py`, `docs/`, `notes/`.
- License: Apache-2.0 plus `NOTICE`.
- Relevance: 2. Shows a port that refuses to add menus and reuses a stock dial. E-M5 II has no `MODE_*` store of the E-M5 III kind (nsud's older-body note).
- Forks: single remote.

## harshmandan/em5ii-fw

- URL: https://github.com/harshmandan/em5ii-fw
- Pinned commit: `6deb982ffdb2426f4009888e74b0af4d431381c5` (2026-11-18)
- Maintainer: Harsh Mandan. Log-stat: 14 commits.
- Cameras: E-M5 II 4.1, with PEN-F 3.1 as the colour-table donor. Load base used in the README: `0x60021020`.
- Status: research only. A stage-1 patch is described as building and passing emulator checks. Nothing flashed. The packer writes an update file whose SD-update behaviour is explicitly not established.
- Claimed modifications: a path toward PEN-F-style colour profiles. No camera result.
- Documentation, source, tests: `docs/FINDINGS.md`, `docs/ROADMAP.md`, `tools/` (hash-checked scans and an om-emu check script).
- License: no `LICENSE` file. Do not copy.
- Relevance: 2. A careful "emulator only, recovery unknown" E-M5 II study. Confirms that body is a different integration from E-P7 colour profiles.
- Forks: single remote.

## cmdada/em10-fw

- URL: https://github.com/cmdada/em10-fw
- Pinned commit: `6adb3bef36239859ae3fcd94b0dbb7db6de6ffa1` (2026-10-20)
- Maintainer: ada t. Log-stat: 1 commit (history squashed at the pin).
- Cameras and firmware: OM-D E-M10 Mark I version 1.4 only, `OLY_E_113_1400_0000_0000.BIN`, model `0x1130`. Block 0 loaded at `0x7D991020`.
- Status: notes, an `em10emu` system emulator, an SD plugin loader, and a FreeRTOS port. README describes the emulator booting to the GUI.
- Claimed modifications: plugins under `C:\PLUGINS\` (`PARTCOL`, `RAWMONO`, `FILMSIM`, `HWKEY`, `HWCOL`, `SYSDUMP`, `FOCUSBKT`, `FLAT`, `IMMICH`); a Setup > Homebrew page; picture-mode entries; video limit patch; menu background.
- Documentation, source, tests: `notes/`, `tools/`, `emu/`, `plugins/`, `openkernel/`.
- License: GPL-3.0 (`LICENSE` is the GNU GPL v3 text). `plugins/loader/loader.c` and the plugin SDK are under that grant. Do not copy this code into the OM-3 tree.
- Relevance: 3. A second, older card-plugin loader with its own emulator. Addresses and the Homebrew page are Mark I only.
- Forks: single remote.

## meukmachine/em10_mk1

- URL: https://github.com/meukmachine/em10_mk1
- Pinned commit: `4978baa4b74e765a0f2a3ede4f99a095e75b554b` (2026-11-18)
- Maintainer: matozoid (log-stat capped at 300 commits).
- Cameras: E-M10 Mark I firmware 1.4. Runtime base `0x7d991020` in `docs/STATUS.md`.
- Status: documentation and a local patch pipeline. `docs/STATUS.md` (2026-11-11) says no patched firmware has been flashed.
- Claimed modifications: container round-trip, a profile-driven patch engine, a locally verified "1.4 + ring-native" image, symbol maps, a Wi-Fi/USB client. Not a flashed feature set.
- Documentation, source, tests: `docs/`, `tools/`, `app/` (Kotlin, milestone 1).
- License: no `LICENSE` file. Do not copy.
- Relevance: 2. Independent Mark I notes and a patch engine that stops before the camera. Overlaps cmdada's body, not our menu work.
- Forks: single remote.

## dfeldt91-blip/E-M1-Miii

- URL: https://github.com/dfeldt91-blip/E-M1-Miii
- Pinned commit: `cc06ab9876e4f0948bbf1f09b5ada0ec74d4c53f` (2026-12-04)
- Maintainer: Daniel Feldt. Log-stat also contains a `Claude <noreply@anthropic.com>` author (278 commits in the precomputed file).
- Cameras: E-M1 Mark III firmware 1.6 only (`E1399999.BIN`).
- Status: a desktop builder that downloads stock 1.6 and applies edit lists. README implies the author uses the custom-text feature. No camera log was in the files read.
- Claimed modifications: saturation extremes, tone curves, handheld high-res flash options, XPAN 65:24, white border, focus stacking with all lenses, Auto-ISO 64, 9-hour video limit, more button options, custom menu text that survives factory reset.
- Documentation, source, tests: `README.md`, `builder/`, `docs/`, `tools/`.
- License: no `LICENSE` file. Do not copy.
- Relevance: 2. E-M1 III feature patches in the Caduceus/fishcu neighbourhood. No AF-ON profile and no reusable menu framework in the README.
- Forks: single remote.

## Cribug2022/open-em1m3

- URL: https://github.com/Cribug2022/open-em1m3
- Pinned commit: `77924dc05decb6879e9939648993111433601b7e` (2026-12-05)
- Maintainer: Cribug2022. Log-stat: 2 commits.
- Cameras: E-M1 Mark III E139 v1.6. `CONFLICT_REPORT.md` records block 0 base `0x60021020` and stock sha256 `4f9ea315…`.
- Status: a builder that claims to merge several E139 patches, with a README "real hardware" badge. The conflict report is a static offset inventory (source A is dfeldt91-blip). No separate camera log was read.
- Claimed modifications: film LUT, XPAN, Auto-ISO 64, focus stacking any lens, 5 GHz Wi-Fi, aperture ring, high-bitrate H.264, simplified-Chinese UI.
- Documentation, source, tests: `README.md`, `CONFLICT_REPORT.md`, `build_custom_e139.py`, `docs/`.
- License: MIT. Copyright line is the maintainer. Still do not treat the merged patch bytes as audited OM-3 code.
- Relevance: 2. A static merge map of E-M1 III edits. The hardware badge is a claim in the README.
- Forks: single remote.

## nivag8899/olympus-em1m3-research

- URL: https://github.com/nivag8899/olympus-em1m3-research
- Pinned commit: `010240a74cce13b59c9494a86ef1330902d6b1fe` (2026-10-09)
- Maintainer: nivag8899. Log-stat: 5 commits.
- Cameras: E-M1 Mark III, TruePic VIII, aim is a custom 3D LUT.
- Status: README says Phase 0 (container and update protocol). No flashed mod.
- Claimed modifications: none implemented.
- Documentation, source, tests: `README.md`, `notes/`, `tools/`.
- License: no `LICENSE` file.
- Relevance: 1. Early notes on the same body as dfeldt and open-em1m3, with no mechanism to transfer.
- Forks: single remote.

## RemeraLl1/epl9-lab

- URL: https://github.com/RemeraLl1/epl9-lab
- Pinned commit: `cfac45eb2d2b660169b6a955524d1913cf3b2c5a` (2026-11-12)
- Maintainer: RemeraLl1. Log-stat: 33 commits.
- Cameras: PEN E-PL9. Experimental Gold/Portra ART replacement (Watercolor I/II), not the E-P7 colour-profile route.
- Status: README says the candidate is reproducible and parts of the updater and menu run in emulation. Physical install, image processing, and recovery are not established. The builder the README wants is on a branch that is not the pinned main tree's advertised download.
- Claimed modifications: experimental ART looks; host-side recipe catalogue. Not a camera-tested firmware.
- Documentation, source, tests: `docs/`, `scripts/`, `firmware_src/`.
- License: README says a project-wide licence is still undecided. Upstream licences stay on their own material. Do not copy.
- Relevance: 2. An honest negative on treating an E-P7 port as an E-PL9 result, and on assuming OK-hold install works unchanged (hessius's E-M10 IV log says E-PL9 refused even official stock that way).
- Forks: single remote. The volunteer-builder branch is named in the README and is not the pin.

## thrains0220-byte/ep5-fw-reverse

- URL: https://github.com/thrains0220-byte/ep5-fw-reverse
- Pinned commit: `2f5e6bed61947ae7906638a4304176e1bde1e8ce` (2026-12-02)
- Maintainer: Thrains. Log-stat also has `root`. 59 commits.
- Cameras: PEN E-P5 firmware 1.8, main map `0x7e101020`.
- Status: film-look research. README says a general in-camera SD LUT module is not released. Soft Chrome RC2 has a JSON trial record on one body (2026-11-13) and a recovery record.
- Claimed modifications: 17³ LUT compiler, ART-path experiments, Windows LUT Studio, RC2 chroma curves on one camera. Host tests of the colour core.
- Documentation, source, tests: `docs/`, `tests/`, `tools/`, `looks/`.
- License: no `LICENSE`. `NOTICE.md` says some native probe harnesses are GPL-3.0-or-later because they link cmdada's GNU-derived CPU code, and it records fishcu Apache-2.0 and other GPL references. Do not copy the probes.
- Relevance: 2. One-body proof that an E-P5 art-filter path can be patched and restored. No menu framework for an AF profile.
- Forks: single remote.

## Ilia/pen-ep-mods

- URL: https://github.com/Ilia/pen-ep-mods
- Pinned commit: `f988f7b5ac08ea4e3d2513d7d222ff74bf3f0b6f` (2026-12-05)
- Maintainer: Ilia Mogilevsky. Log-stat: 100 commits.
- Cameras: E-P1 stock 1.4 (builds through 2.3, marked tested), E-P2 stock 1.3 (no-IBIS 1.4 tested), E-P3 stock 1.6 (no-IBIS and one look tested; later builds not flashed).
- Status: active. Card LUT files on the E-P1 (`LOOKS/ART1.LUT`…`ART6.LUT`) loaded at start-up. Going back to stock is not yet tried on a camera.
- Claimed modifications: IBIS off for broken stabilisers; film looks in ART and in P/A/S/M; focus peaking with a Custom Menu A row; E-P3 ports of EPM2Mod film edits.
- Documentation, source, tests: `builds/*.json`, `tools/make.py` (sha256 and expected-byte checks), `bodies/`, `docs/`.
- License: MIT, Copyright 2026 Ilia Mogilevsky, with `NOTICE.md` carving out firmware bytes and derived material.
- Relevance: 2. Camera-tested menu row and card looks on 2009–2012 PEN bodies. The mechanism is art-filter replacement, not an AF target profile.
- Forks: single remote.

## MrJoshMurray/ep1-film-mod

- URL: https://github.com/MrJoshMurray/ep1-film-mod
- Pinned commit: `1d2e765ca6dc379109edade939209c944c019433` (2026-12-04)
- Maintainer: Josh Murray. README also names GitHub Copilot and Gemini. Log-stat: 12 commits.
- Cameras: PEN E-P1, marker BODY 1.9. Six ART slots replaced by film looks, plus no-IBIS.
- Status: README presents camera photographs. It also says there is no established recovery if a flash is interrupted.
- Claimed modifications: six film simulations in the ART dial; stabiliser warning suppressed.
- Documentation, source, tests: `build.py`, `container.py`, `build.json`, `test_build.py`.
- License: MIT file's copyright line names Christopher Fu (2026), matching the EPM2Mod header; `NOTICE.md` is present. Photographs are excluded from the MIT grant in the README. Treat the container code as EPM2Mod-derived and keep both notices.
- Relevance: 1. The look source Ilia ports. No loader, no settings framework, no recovery.
- Forks: single remote.

## MrJoshMurray/ep1-no-ibis-mod

- URL: https://github.com/MrJoshMurray/ep1-no-ibis-mod
- Pinned commit: `3d163eb689fbd2145bbf03a12b136611a91cf2aa` (2026-12-04)
- Maintainer: Josh Murray. Log-stat: 3 commits.
- Cameras: E-P1 firmware 1.4, file `OLY_E_068_1402_0000_0000.BIN`.
- Status: two edits, tested at start-up on one body with a broken stabiliser. Restore not tried. Shooting modes not tested.
- Claimed modifications: stabiliser type setter writes 0; firmware screen shows BODY 1.5.
- Documentation, source, tests: `build.json`, `build.py`, `test_build.py`.
- License: MIT copyright line names Christopher Fu. README says the container code comes from EPM2Mod.
- Relevance: 1. A two-byte class of patch on the oldest body in scope.
- Forks: single remote.

## superhighfives/mark-one

- URL: https://github.com/superhighfives/mark-one
- Pinned commit: `877e926fd0e6af4a1aab8e30b907f2dadf949831` (2026-11-23)
- Maintainer: Charlie Gleason. Log-stat capped at 300 commits, that author.
- Cameras: OM-D E-M5 Mark I firmware 2.3 (`OLY_E_097_2300_0000_0000.BIN`). MN103. Not the E-M5 II/III.
- Status: Mac webcam product. Firmware patches `usb-tools` and `webcam` are installed by the app (download, patch, card flash, later USB update). README says menus and settings stay stock.
- Claimed modifications: USB commands that read and write memory and call code; webcam mode; card-free movie; a frame list. `setSetting` `0x7ead1020` / `getSetting` `0x7ead08aa` over USB, including AF target id `0x79` (1–35 on a 7×5 grid) and face priority `0x172`.
- Documentation, source, tests: `README.md`, `NOTES.md`, `scripts/`, `asm/`, `mac/`.
- License: MIT, Copyright 2026 Charlie Gleason.
- Relevance: 2. A worked example of stock setting IDs that persist at power-off, on the 2012 framework nsud says has no `MODE_*` table. The AF target id is one scalar, not an independent AF-ON profile.
- Forks: single remote.

## iampaulc/open-camera-firmware

- URL: https://github.com/iampaulc/open-camera-firmware
- Pinned commit: `db6db7d4af52b39f5a06443bfcd6aef21f8f6e94` (2026-12-04)
- Maintainer: iampaulc. Log-stat: 52 commits.
- Cameras: Panasonic Lumix, Leica, Fujifilm, and Nikon update formats. The M4/3 rows are Venus Engine `UPD` containers (AES or plaintext framing), load addresses such as `0x40000000`. No Olympus or OM System body.
- Status: unpack/repack toolkit. README claims round-trip hashes and, for some compacts, a hardware flash. Companion repos are not in this workspace.
- Claimed modifications: decrypt, modify, repack. Not an Olympus menu or AF change.
- Documentation, source, tests: `README.md`, `brands/`, `open-camera-firmware.mjs`, `ghidra_scripts/`.
- License: MIT, Copyright 2026 iampaulc.
- Relevance: 1. Out of the Olympus container family. Recorded as the requested N/A check.
- Forks: single remote.
