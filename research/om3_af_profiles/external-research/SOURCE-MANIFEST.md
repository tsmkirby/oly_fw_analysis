# Source manifest

Baseline for the §13 diff gate. Inspection date for every row is **2026-12-05**. Head dates are the pin dates in `external/MANIFEST.tsv` (pass 1, X1–X3) and `external/MANIFEST-pass2.tsv` (pass 2, X4). A later audit should diff each repository from the commit in this file, not from “latest”.

Our OM-Emu research pin, used only as the comparison point in X1, is `4e4ec4ef` (2026-11-14). It is not an external head.

## Pass 1 — cloned heads

| Repository | Commit | Head date | Where inspected |
|---|---|---|---|
| Cribug2022/open-em1m3 | `77924dc05decb6879e9939648993111433601b7e` | 2026-12-05 | X3 |
| Ilia/pen-ep-mods | `f988f7b5ac08ea4e3d2513d7d222ff74bf3f0b6f` | 2026-12-05 | X3 |
| JDui/oly_fw_analysis_ep7 | `3e6ed11e8205c396c70005a82af02baaf93e06cd` | 2026-11-28 | X2 |
| Meghnus/oly-truepic-harness | `6ab5004aa0f373f3b1019c0ccf20d0f3bf8af8ef` | 2026-11-24 | X3 |
| Meghnus/om10mi-mods | `c1f31d44bd5fc4b8e468ea0fa0d266d776ffd33d` | 2026-11-26 | X3 |
| MrJoshMurray/ep1-film-mod | `1d2e765ca6dc379109edade939209c944c019433` | 2026-12-04 | X3 |
| MrJoshMurray/ep1-no-ibis-mod | `3d163eb689fbd2145bbf03a12b136611a91cf2aa` | 2026-12-04 | X3 |
| RemeraLl1/epl9-lab | `cfac45eb2d2b660169b6a955524d1913cf3b2c5a` | 2026-11-12 | X3 main only |
| WaltNara/om3-minigame | `0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1` | 2026-12-03 | X1 |
| androidfanman/caduceus-om3 | `e08b9f6c4d7ddd8eab2d53c70287648dcd20db62` | 2026-12-04 | X1 |
| atx/fenykl | `3d676fc60dc9914f3d0954c33279dbf46ba518ac` | 2026-12-01 | X3; `hooks.c` re-read in X5 |
| azqeurio/om-c-firmware | `036763267140bb418286d88b6dccb6246d91d7f7` | 2026-11-22 | X2 (two READMEs) |
| cakelesscoder/caduceus-ep7 | `1bda928f9740299937e95f37d3d0cbe38220a360` | 2026-11-29 | X3; `docs/PLUGINS.md` re-read in X5 |
| cfu288/EPM2Mod | `6e5ade9e45dcccefc7f4c80b666a591192142b98` | 2026-12-05 | X3; card-looks `design.md` §9.2.2 re-read in X5 |
| cmdada/em10-fw | `6adb3bef36239859ae3fcd94b0dbb7db6de6ffa1` | 2026-10-20 | X3 |
| dfeldt91-blip/E-M1-Miii | `cc06ab9876e4f0948bbf1f09b5ada0ec74d4c53f` | 2026-12-04 | X3 |
| drojilla/oly_fw_snap_focus | `d565cb664d3bc37f883f844a3a0c9620efe018e4` | 2026-11-14 | X2 identity check against fishcu |
| fishcu/oly_fw_analysis | `d565cb664d3bc37f883f844a3a0c9620efe018e4` | 2026-11-14 | X2 |
| flatpanda/om-emu | `7785400180c7b5fc10df1f2e5895deee06a97084` | 2026-12-05 | X1 |
| harshmandan/em5ii-fw | `6deb982ffdb2426f4009888e74b0af4d431381c5` | 2026-11-18 | X3 |
| hessius/Caduceus-EM10IV | `573443b1f68dfe1b3f07bff5376cb4a5791e3bb9` | 2026-12-05 | X3 |
| iKenndac/om-1-manual-firmware-install | `11df6ecf0cb2af97c6d51aded3f5e9c8d9e139cc` | 2025-12-26 | X2 |
| iampaulc/open-camera-firmware | `db6db7d4af52b39f5a06443bfcd6aef21f8f6e94` | 2026-12-04 | X3 |
| kingoflolz/om-startrack | `6d6293cb79e205a3bafd4f1a29a2dca923b620b2` | 2026-11-18 | X2 |
| kittycatphoto/oly_fw_pen-f | `cf07fb2fda1802abb06a32452e3443de62e747ad` | 2026-11-14 | X2 |
| leanderkuehnel0/fovea | `0e74bbfea8270d3a4d1074212063e5042d65fb42` | 2026-11-26 | X3 |
| meukmachine/em10_mk1 | `4978baa4b74e765a0f2a3ede4f99a095e75b554b` | 2026-11-18 | X3 |
| nivag8899/olympus-em1m3-research | `010240a74cce13b59c9494a86ef1330902d6b1fe` | 2026-10-09 | X3 |
| nsud-dev/olympus-firmware-notes | `4adfbf1a0bb749f05bd8cf35649af84ec94c78bc` | 2026-11-27 | X3 |
| phocean/omsystem-ep7 | `d3e43f7d8da23eb789f8aaf2cb7291f71c44834a` | 2026-11-17 | X3 |
| przestaw/OM-5-firmware-patches | `49a1a37b8f09914c4829540ae0952cc5f9ac8a04` | 2026-11-13 | X2 |
| superhighfives/mark-one | `877e926fd0e6af4a1aab8e30b907f2dadf949831` | 2026-11-23 | X3 |
| thrains0220-byte/ep5-fw-reverse | `2f5e6bed61947ae7906638a4304176e1bde1e8ce` | 2026-12-02 | X3 |
| xulfr/caduceus-om5 | `dcb9f26ab32af4a7065b6e087a1979855c05d40e` | 2026-12-05 | X2; loader-lock note, base-patch recall, and the six dispatch tables re-read in X5 |
| xulfr/om-firmware-atlas | `a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1` | 2026-12-05 | X1 |
| yogihybo/Olympus-EM5ii-Firmware | `a0d002e9e343cb5889cf18632bc4fc1272f081ff` | 2026-12-05 | X3 |

## Pass 2 — cloned heads and the release dump

| Repository or artefact | Commit or file | Head date | Where inspected |
|---|---|---|---|
| fernandezk26/camera-stuff | `47903fddb08731d8bb662093138de92d15f66743` | 2026-11-09 | X4 `main` |
| necrostaz/omkit | `cc55893a23cefe05b9b0203cc52c7625a0e51114` | 2026-11-27 | X4; `stub.s` and `drv.c` re-read in X5 |
| tadejs/caduceus-om5 | `825f8e62a9650f7802dade669edce5eb882e112c` | 2026-11-08 | X4 |
| aabramovsky/om5-ii-jp-english-research | `2ee2d5964b60f03fede1cb75dfe0e78719856804` | 2026-11-26 | X4; `docs/design.md` and `data/publication-validation.json` re-read in X5 |
| nsud-dev/ghidra-mn103 | `3d6713142bc12f981b39a0043013fe727eb60232` | 2026-11-27 | X4; `validation/difftest/result-sim-vs-ghidra.txt` re-read in X5 |
| azqeurio/om-c-firmware releases | `external/releases/azqeurio__om-c-firmware.json` | tags published through 2026-11-28; git tree remains the pass-1 pin | X4. The 21 `tag_name` values are listed in `PROJECT-INDEX.md`. This file does not repeat them. X4’s extraction command is abbreviated: `work/result.md` §12 shows `python -I -c "import json,pathlib; ..."` and the X4 manifest stores a one-line description, not the Python source. The exact command is unavailable. This round did not re-extract |

## Fork commits and named commits that are not the clone head

These are the commits a later diff gate must not treat as unseen, and must not treat as fully inspected trees.

| Commit | Repository / ref | Depth on 2026-12-05 |
|---|---|---|
| `3896683756447dbd6e1700021fb94e8c99c88704` | fishcu fork Ax72864 `cursor/om3-research-parity-e3ad` | Precomputed diff `external/gitinfo/fishcu__oly_fw_analysis/fork-Ax72864_cursor_om3-research-parity-e3ad.diff`. `FLASH_WORKFLOW.md` “Status (physical)” and `RECOVERY.md` “Physical verification (2026-11-04)” read in X5. Matching log: `fork-Ax72864_cursor_om3-research-parity-e3ad.log.txt` |
| `fc339d306f74ee4bca38b82e1ea49e09d77cd012` | fishcu fork RoyKittrell `codex/stock-ptp-hardware-results` | Precomputed diff `external/gitinfo/fishcu__oly_fw_analysis/fork-RoyKittrell_codex_stock-ptp-hardware-results.diff`. Stock PTP record read in X5. Upstream Apache-2.0. Contributor-held additions dedicated CC0-1.0 at diff lines 780–828. Matching log: `fork-RoyKittrell_codex_stock-ptp-hardware-results.log.txt` |
| `12a1f298a1ffb30b5cefe8e7abf1137569b36448` | flatpanda/om-emu | Touch-enable commit in `since-our-pin.log.txt`. Head sources read in X1 |
| `aa3b17b44e07877ef5a191da9bb77b64a7df4347` | Caduceus try branch v0.41-beta7 | Tip-only |
| `f4d2569` | Caduceus, as named by the minigame NOTICE | Not this workspace’s Caduceus pin. Artefact: `external/repos/WaltNara__om3-minigame/NOTICE` (v0.26.2, separately obtained build dependency) |
| `e32363a01aef5f0119e750f35bc96644e6d9b4eb` | androidfanman/caduceus-om3, 2026-11-17, “Merge PR #76” | Historical pin, not the inspected head `e08b9f6`. Artefact: `external/gitinfo/androidfanman__caduceus-om3/log-oneline.txt`. The heap-descriptor experiment the Atlas cites from this commit is in the current pin at `research/NOTES.md` lines 6002–6005. The commit tree itself is not checked out |
| `f77364b` | xulfr remote of fishcu, start of caduceus-om5 | Confirmed present in the standalone Caduceus OM-5 history. The inspected tree is `dcb9f26` |
| `7aab769` | kylemsguy `om3-usb-stacking-analysis` | Precomputed diff used in X2 |
| `dc7bc04` | buburun/feature/look-sets | forks.txt only |
| `5bdbd26` | buburun/feature/video-h265-bitrate | forks.txt only |
| `51f6dd0` | RemeraLl1 `develop/volunteer-builder-20261112` | Named from the main pin’s docs. Branch tree not checked out |
| `a71bd6b` | Named by camera-stuff `FORK.md` as included in `sdload/v0.25.1` | Branch tip not in the snapshot |

Other ahead tips listed in `PROJECT-INDEX.md` were read as forks.txt lines or tip messages in X1–X2. They are not second pins. The full tip list for the §13 gate is that index plus this table.

## Not a pin

- `xulfr/om-emu`: no clone. Remote coverage is `external/gitinfo/flatpanda__om-emu/`.
- kred’s V22 patcher: a mega.nz folder already written up inside the fishcu pin. Not a git commit.
- `tsmkirby/*` on the fishcu remote: our own archive, not an external source.

## File-level evidence ledger

SHA-256 and byte count for every path below are in `work/evidence-manifest.json` after this correction round. Line anchors are the lines read. A recorded installed digest is the source’s own hash of a card file. It is not a hash of a file in this workspace.

### Loader, lock, and E144 (X2 §8.4)

| Path | Role |
|---|---|
| `external/repos/xulfr__caduceus-om5/firmware/om5ii/loader.s` | Loader source at pin `dcb9f26` |
| `external/repos/xulfr__caduceus-om5/research/OM5II-CARD-ONLY-LOADER-2026-12-03.md` | Card loader write-up |
| `external/repos/xulfr__caduceus-om5/research/OM5II-LOADER-LOCK-DIAGNOSIS-2026-12-03.md` | Lock and the dev1 no-store control |
| `external/repos/xulfr__caduceus-om5/research/OM5II-IMAGE-STORE-FAULT-2026-11-11.md` | Owner image-store failures |
| `external/repos/xulfr__caduceus-om5/docs/SAFETY.md` | Restore procedure |
| `external/repos/xulfr__caduceus-om5/research/OM5I-PREALPHA1-CAMERA-2026-11-17.md` | Relayed E144 black screen. Recorded package digest `70788992…`. Original comment not in the pin |
| `external/repos/xulfr__caduceus-om5/tests/e144-results.json` | Published pre-alpha checksum the note cites |
| `external/repos/xulfr__caduceus-om5/research/OM5II-NSUD-NOTES-ROOM-GOTCHAS-2026-11-28.md` | xulfr comparison of nsud’s room rules, including the 4 KB heuristic |
| `external/repos/xulfr__caduceus-om5/LICENSE` and `NOTICE` | Apache-2.0 plus notice |

### Versioned E-P7 tests and failures (X2 §8.4)

Pin `3e6ed11`. No repository-wide licence (`RIGHTS-AND-PROVENANCE.md`).

| Path | Role |
|---|---|
| `external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/EXPERIMENTAL_SD_005.md` | 005 delivery note. Points at the 2026-11-01 failure |
| `external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/BOOT_FAILURE_005.md` | Failure record |
| `external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/EXPERIMENTAL_SD_030.md` | Body label `1.1v030`, E-P7 1.1 build 1100 |
| `external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/EXPERIMENTAL_SD_032.md` | Body label `1.1v032` |
| `external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/EXPERIMENTAL_SD_033.md` | Body label `1.1v033` |
| `external/repos/JDui__oly_fw_analysis_ep7/docs/ep7/PACKAGING_AND_RECOVERY.md` | Container base `0x60020020` |
| `external/repos/cakelesscoder__caduceus-ep7/docs/PLUGINS.md` | Shelved loader. Scoped E5 banner. Already in the run-1 source list |

### Fork logs and diffs, with anchors

| Path | Anchor |
|---|---|
| `external/gitinfo/fishcu__oly_fw_analysis/fork-Ax72864_cursor_om3-research-parity-e3ad.diff` | “Status (physical)” and “Physical verification (2026-11-04)”. Feature-pack prefix `1275b0a3…`. Stock digest `8c133084414533159f587bf46bfb4152714c4074312a47c8d8503e33d605696d` is the staged stock tree, not the installed feature pack |
| `external/gitinfo/fishcu__oly_fw_analysis/fork-Ax72864_cursor_om3-research-parity-e3ad.log.txt` | Commit log for `38966837…` |
| `external/gitinfo/fishcu__oly_fw_analysis/fork-RoyKittrell_codex_stock-ptp-hardware-results.diff` | Lines 780–828: CC0-1.0 dedication of contributor-held additions. Upstream remains Apache-2.0 |
| `external/gitinfo/fishcu__oly_fw_analysis/fork-RoyKittrell_codex_stock-ptp-hardware-results.log.txt` | Commit log for `fc339d3…` |
| `external/gitinfo/fishcu__oly_fw_analysis/fork-kylemsguy_om3-usb-stacking-analysis.diff` | X2-D09 static bypass. Tip `7aab769` |

### xulfr comparison, nsud gap attribution, differential

| Path | Anchor |
|---|---|
| `external/repos/xulfr__caduceus-om5/research/OM5II-NSUD-NOTES-ROOM-GOTCHAS-2026-11-28.md` | xulfr’s comparison of the nsud room rules |
| `external/repos/nsud-dev__olympus-firmware-notes/docs/reference/gotchas-technical.md` | Line 50 and footnote cam12 (line 366): leftover gap RAM attributed to camera-stuff GX1/GX2, 2026-11-07. Not GX4 |
| `external/repos/nsud-dev__ghidra-mn103/README.md` | Lines 123–127: 4,250 agreements, 239 differences, most attributed to simulator bugs |
| `external/repos/nsud-dev__ghidra-mn103/validation/difftest/result-sim-vs-ghidra.txt` | The differential record. Already in the run-1 source list |
| `external/repos/androidfanman__caduceus-om3/research/NOTES.md` | Lines 795–827 (GX1/GX2) and 2955–2978 (GX4) |
| `external/repos/fernandezk26__camera-stuff/research/NOTES.md` | GX1 and GX2 headings only |

### High-grade rows re-read in this round

| Path | Row |
|---|---|
| `external/repos/necrostaz__omkit/docs/platform/om5m2/fw1100/patch.md` | X4-D04 §§6–8. Installed digest `548098cd…` |
| `external/repos/necrostaz__omkit/docs/platform/om5m2/memory.md` | X4-D04 §2. 76 comparisons |
| `external/repos/tadejs__caduceus-om5/docs/BUTTONS.md` | X4-D08 §§4b–4d |
| `external/repos/tadejs__caduceus-om5/README.md` | X4-D08 wheel row, line 37 |
| `external/repos/tadejs__caduceus-om5/docs/ASPECT.md` | X4-D09 §1i, t1 outcomes |
| `external/repos/atx__fenykl/sdk/docs/fnfunc.md` | X3-D02 lines 3–6 and 113–121 |
| `external/repos/atx__fenykl/sdk/docs/ui.md` | X3-D02 2026-11-19 and 2026-11-20 sentences |
| `external/repos/atx__fenykl/sdk/README.md` | X3-D02 status table |
| `external/repos/thrains0220-byte__ep5-fw-reverse/docs/rc2-first-trial.json` | X3-D12, 2026-11-13, candidate digest `90a63cd0…` |
| `external/repos/Ilia__pen-ep-mods/README.md` | X3-D12 lines 12–22 |
| `external/repos/MrJoshMurray__ep1-film-mod/docs/camera-log/2026-12-04-ep1-film-v1.6-to-v1.9.md` | X3-D12 flashed digests |
| `external/repos/dfeldt91-blip__E-M1-Miii/README.md` | X3-D12 custom-text sentence |
| `external/gitinfo/atx__fenykl/branches.txt` | `origin/feat-dsp` `c67bb61`. The branch tree is not in the workspace |

### Licence and NOTICE files

| Path | Grant used in the index |
|---|---|
| `external/repos/androidfanman__caduceus-om3/LICENSE` and `NOTICE` | Apache-2.0 + NOTICE |
| `external/repos/WaltNara__om3-minigame/NOTICE` | Names Caduceus v0.26.2 at `f4d2569`. `LICENSE` is the minigame’s own grant |
| `external/repos/fishcu__oly_fw_analysis/LICENSE` | Apache-2.0, with the GPL runner exception recorded in the index |
| `external/repos/necrostaz__omkit/LICENSE` and `NOTICE` | Software Apache-2.0. Docs and data CC BY 4.0 |
| `external/repos/fernandezk26__camera-stuff/LICENSE` and `NOTICE` | Apache-2.0 + NOTICE |
| `external/repos/tadejs__caduceus-om5/LICENSE` | Apache-2.0 |
| `external/repos/aabramovsky__om5-ii-jp-english-research/LICENSE` and `NOTICE` | Apache-2.0 + NOTICE |
| `external/repos/nsud-dev__ghidra-mn103/LICENSE.md` | GPL-3.0-or-later |
| `external/repos/atx__fenykl/LICENSE` | MIT |
| `external/repos/cfu288__EPM2Mod/LICENSE` and `NOTICE.md` | Project grant and notice. Look data is carved out |
| `external/repos/cmdada__em10-fw/LICENSE` | GPL-3.0 |
| `external/repos/thrains0220-byte__ep5-fw-reverse/NOTICE.md` | Some probes GPL. No general licence to copy |
| RoyKittrell diff lines 780–828 | CC0-1.0 for contributor-held additions only |

### Internal decisions and the v29 plan (X3 §8.4, X4 §8.5)

Read in this correction round. Hashed under `inputs` in the manifest.

| Path | Use |
|---|---|
| `ref/tasks/T26-image-tail-past-section-10/decision.md` | Section-10 route and the E147 reset-head copy |
| `ref/tasks/T27b-editors-on-shooting-screen/decision.md` | Last-collected-watch-sample cutoff. Seven faulted sessions |
| `ref/tasks/T21-reenable-and-tail-reset/decision.md` | `0x5b82` unchanged under Initialize All Settings |
| `ref/tasks/T33-arrow-mode-producer/decision.md` | Option 1 built. Side effects in v29 R12 |
| `ref/tasks/T37-chooser-title/run-20261205-093617/work/result.md` | Face key 0 and `0x0cac`. Review still pending |
| `ref/tasks/T37-chooser-title/run-20261205-093617/work/out/options.md` | Three open title options and the EVF regression |
| `ref/tasks/T30-v29-harness/README.md` | Harness index |
| `ref/tasks/T30-v29-harness/v29/PLAN.md` | R1–R14, including R12 |
| `ref/analysis/button-af/FEATURE-SPEC.md` | AF-ON profile the absence search is about. AF Home stays stock |
| `ref/PROJECT-STATE.md` | Already an input. §§1 and 4–6 |
