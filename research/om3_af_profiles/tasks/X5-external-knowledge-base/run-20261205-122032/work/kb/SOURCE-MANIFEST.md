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
| azqeurio/om-c-firmware releases | `external/releases/azqeurio__om-c-firmware.json` | tags published through 2026-11-28; git tree remains the pass-1 pin | X4. 21 tags from `alpha` through `dbv0.4.7` |

## Fork commits and named commits that are not the clone head

These are the commits a later diff gate must not treat as unseen, and must not treat as fully inspected trees.

| Commit | Repository / ref | Depth on 2026-12-05 |
|---|---|---|
| `3896683756447dbd6e1700021fb94e8c99c88704` | fishcu fork Ax72864 `cursor/om3-research-parity-e3ad` | Precomputed diff. `RECOVERY.md` and `FLASH_WORKFLOW.md` read in X5 |
| `fc339d306f74ee4bca38b82e1ea49e09d77cd012` | fishcu fork RoyKittrell `codex/stock-ptp-hardware-results` | Precomputed diff. Stock PTP record read in X5 |
| `12a1f298a1ffb30b5cefe8e7abf1137569b36448` | flatpanda/om-emu | Touch-enable commit in `since-our-pin.log.txt`. Head sources read in X1 |
| `aa3b17b44e07877ef5a191da9bb77b64a7df4347` | Caduceus try branch v0.41-beta7 | Tip-only |
| `f4d2569` | Caduceus, as named by the minigame NOTICE | Not this workspace’s Caduceus pin. Recorded as the minigame’s separately obtained v0.26.2 dependency |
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
