# Project index

Consolidation date: 2026-12-05. Pass 1 pins are `external/MANIFEST.tsv`. Pass 2 pins are `external/MANIFEST-pass2.tsv`. Fork tips are the precomputed `external/gitinfo/*/forks.txt` lines. Nothing here was built or run.

**Depth.** `source-inspected` means files at that pin were opened in X1–X4 or, where a Sol correction required it, in this consolidation. `tip-only` means the commit message or the forks list was read and the tree was not. `uninspected` means the name is on record and the tree was not opened. A rank is the scope’s relevance to the OM-3 E147 1.1 AF-ON work (5 highest). Licences are the pin’s own files. Do not copy external code.

`xulfr/om-emu` has no separate clone. Its branches are the `xulfr` remote of `flatpanda/om-emu`, already covered by `external/gitinfo/flatpanda__om-emu/`.

## Pass 1 clones

| Repository | Scope | Cameras / firmware | Status | Licence | Pinned commit | Depth | Rank |
|---|---|---|---|---|---|---|---|
| androidfanman/caduceus-om3 | X1 | OM-3 E147 1.1 | Active 2026-12-04. README current release v0.40.3. v0.41-beta7 is try-branch `aa3b17b`, 171 ahead, not on this main | Apache-2.0 + NOTICE | `e08b9f6c4d7ddd8eab2d53c70287648dcd20db62` | source-inspected | 5 |
| WaltNara/om3-minigame | X1 | OM-3 E147 1.1 build 1100, on a separately obtained Caduceus v0.26.2 | Active 2026-12-03. Enhance 2× published | Apache-2.0. NOTICE pins Caduceus v0.26.2 at `f4d2569` as a build dependency, not this pin | `0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1` | source-inspected | 4 |
| flatpanda/om-emu | X1 | Many bodies. E147 is OM-3 1.1. Our harness pin is `4e4ec4ef` | Active 2026-12-05. 324 commits after our pin | MIT | `7785400180c7b5fc10df1f2e5895deee06a97084` | source-inspected | 5 |
| xulfr/om-firmware-atlas | X1 | Catalogue. OM-3 page is E147 1.1 build 1100 | Active 2026-12-05 | Apache-2.0. Linked projects keep their own terms | `a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1` | source-inspected | 3 |
| xulfr/caduceus-om5 | X2 | OM-5 II E148 1.1 | Active 2026-12-05 | Apache-2.0 + NOTICE | `dcb9f26ab32af4a7065b6e087a1979855c05d40e` | source-inspected | 4 |
| kingoflolz/om-startrack | X2 | OM-1 and OM-1 II 1.3, plus a separate gyro image | Active 2026-11-18 | Apache-2.0 for original code. Third-party notices under `phone/` | `6d6293cb79e205a3bafd4f1a29a2dca923b620b2` | source-inspected | 3 |
| przestaw/OM-5-firmware-patches | X2 | OM-5 I notes | Active 2026-11-13 | No LICENSE file. Disclaimer and credit notice only. Do not copy | `49a1a37b8f09914c4829540ae0952cc5f9ac8a04` | source-inspected | 2 |
| azqeurio/om-c-firmware | X2, X4 | Claim list covering OM-1, OM-1 II, OM-5, OM-5 II, OM-3, E-P7 | Git pin 2026-11-22 is two READMEs. Release JSON is pass 2 | No licence file. Do not copy notes or payloads | `036763267140bb418286d88b6dccb6246d91d7f7` | source-inspected (READMEs and release notes only) | 3 |
| iKenndac/om-1-manual-firmware-install | X2 | Stock SD names for E143, E146, E147, E144. E148 absent | 2025-12-26 | No LICENSE file. Do not copy the README | `11df6ecf0cb2af97c6d51aded3f5e9c8d9e139cc` | source-inspected | 3 |
| fishcu/oly_fw_analysis | X2 | PEN-F 3.1 deepest. Also OM-3 1.1 placement and tethering notes | 2026-11-14. Hardware-confirmation policy at the tip | Apache-2.0 since `a61498e`. GPL-3.0-or-later on the GNU MN103 runner. Font and vendor-fragment exceptions in RIGHTS-AND-PROVENANCE | `d565cb664d3bc37f883f844a3a0c9620efe018e4` | source-inspected | 4 |
| drojilla/oly_fw_snap_focus | X2 | Same tree as fishcu at this hash | Identical to fishcu `d565cb6` | Apache-2.0, same tree | `d565cb664d3bc37f883f844a3a0c9620efe018e4` | source-inspected (identity check) | 1 |
| kittycatphoto/oly_fw_pen-f | X2 | PEN-F | 2026-11-14 | Apache-2.0, with the fishcu GPL exception | `cf07fb2fda1802abb06a32452e3443de62e747ad` | source-inspected | 3 |
| JDui/oly_fw_analysis_ep7 | X2 | E-P7 packaging and recovery notes | 2026-11-28 | No repository-wide licence. GPL-3.0-or-later on the GNU MN103 runner. Do not copy | `3e6ed11e8205c396c70005a82af02baaf93e06cd` | source-inspected | 2 |
| atx/fenykl | X3 | E-M10 II 1.4 loader and SDK | Active 2026-12-01 | MIT, Copyright 2026 Josef Gajdusek | `3d676fc60dc9914f3d0954c33279dbf46ba518ac` | source-inspected | 4 |
| leanderkuehnel0/fovea | X3 | fenykl SDK; Eye-Fi page; E-PL3 camera result | 2026-11-26 | MIT file still names Josef Gajdusek | `0e74bbfea8270d3a4d1074212063e5042d65fb42` | source-inspected | 3 |
| cfu288/EPM2Mod | X3 | E-PM2 | Active 2026-12-05 | MIT for tools and docs (Christopher Fu, 2026). Look fits are not all MIT: see NOTICE.md (CC BY-SA and other terms) | `6e5ade9e45dcccefc7f4c80b666a591192142b98` | source-inspected | 3 |
| nsud-dev/olympus-firmware-notes | X3 | E-M5 III 1.7, with OMKit described second-hand | 2026-11-27 | docs CC BY 4.0; tools MIT | `4adfbf1a0bb749f05bd8cf35649af84ec94c78bc` | source-inspected | 5 |
| Meghnus/om10mi-mods | X3 | E-M10 I look pack | 2026-11-26 | Apache-2.0 for code. Look data CC BY-NC-SA 4.0. Photos all rights reserved | `c1f31d44bd5fc4b8e468ea0fa0d266d776ffd33d` | source-inspected | 2 |
| Meghnus/oly-truepic-harness | X3 | Host mnemonic lane. Shipped profile is a template | 2026-11-24 | Apache-2.0 + NOTICE | `6ab5004aa0f373f3b1019c0ccf20d0f3bf8af8ef` | source-inspected | 3 |
| cakelesscoder/caduceus-ep7 | X3 | E-P7 1.1 | 2026-11-29. Plugin loader shelved 2026-11-13 | Apache-2.0 + NOTICE | `1bda928f9740299937e95f37d3d0cbe38220a360` | source-inspected | 4 |
| phocean/omsystem-ep7 | X3 | E-P7 button-list patches | 2026-11-17 | Apache-2.0 + NOTICE | `d3e43f7d8da23eb789f8aaf2cb7291f71c44834a` | source-inspected | 2 |
| hessius/Caduceus-EM10IV | X3 | E-M10 IV (E140) section tails and a Caduceus port | Active 2026-12-05 | Apache-2.0 + NOTICE | `573443b1f68dfe1b3f07bff5376cb4a5791e3bb9` | source-inspected | 3 |
| yogihybo/Olympus-EM5ii-Firmware | X3 | E-M5 II port that adds no menus | Active 2026-12-05 | Apache-2.0 + NOTICE | `a0d002e9e343cb5889cf18632bc4fc1272f081ff` | source-inspected | 2 |
| harshmandan/em5ii-fw | X3 | E-M5 II study. Emulator only | 2026-11-18 | No LICENSE file. Do not copy | `6deb982ffdb2426f4009888e74b0af4d431381c5` | source-inspected | 2 |
| cmdada/em10-fw | X3 | E-M10 I plugin loader | 2026-10-20 | GPL-3.0. Do not copy | `6adb3bef36239859ae3fcd94b0dbb7db6de6ffa1` | source-inspected | 3 |
| meukmachine/em10_mk1 | X3 | E-M10 I notes. Stops before the camera | 2026-11-18 | No LICENSE file. Do not copy | `4978baa4b74e765a0f2a3ede4f99a095e75b554b` | source-inspected | 2 |
| dfeldt91-blip/E-M1-Miii | X3 | E-M1 III feature patches | 2026-12-04 | No LICENSE file. Do not copy | `cc06ab9876e4f0948bbf1f09b5ada0ec74d4c53f` | source-inspected | 2 |
| Cribug2022/open-em1m3 | X3 | E-M1 III static merge map | Active 2026-12-05 | MIT | `77924dc05decb6879e9939648993111433601b7e` | source-inspected | 2 |
| nivag8899/olympus-em1m3-research | X3 | Early E-M1 III notes | 2026-10-09 | No LICENSE file | `010240a74cce13b59c9494a86ef1330902d6b1fe` | source-inspected | 1 |
| RemeraLl1/epl9-lab | X3 | E-PL9. Main pin is emulator-scoped. Physical install open | 2026-11-12 on main. Builder branch is not this pin | Project-wide licence undecided. Do not copy | `cfac45eb2d2b660169b6a955524d1913cf3b2c5a` | source-inspected (main). Builder branch uninspected | 2 |
| thrains0220-byte/ep5-fw-reverse | X3 | E-P5 one-body art-filter trial | 2026-12-02 | No LICENSE. Some probes GPL-3.0-or-later because they link cmdada. Do not copy | `2f5e6bed61947ae7906638a4304176e1bde1e8ce` | source-inspected | 2 |
| Ilia/pen-ep-mods | X3 | E-P1 menu row and card looks | Active 2026-12-05 | MIT, Copyright 2026 Ilia Mogilevsky, with NOTICE carve-outs | `f988f7b5ac08ea4e3d2513d7d222ff74bf3f0b6f` | source-inspected | 2 |
| MrJoshMurray/ep1-film-mod | X3 | E-P1 film looks. Dated camera log for BODY 1.6–1.9 | 2026-12-04 | MIT copyright line names Christopher Fu. NOTICE present. Photographs excluded | `1d2e765ca6dc379109edade939209c944c019433` | source-inspected | 1 |
| MrJoshMurray/ep1-no-ibis-mod | X3 | E-P1 two-byte class of patch | 2026-12-04 | MIT copyright line names Christopher Fu | `3d163eb689fbd2145bbf03a12b136611a91cf2aa` | source-inspected | 1 |
| superhighfives/mark-one | X3 | E-M5 I settings over USB | 2026-11-23 | MIT, Copyright 2026 Charlie Gleason | `877e926fd0e6af4a1aab8e30b907f2dadf949831` | source-inspected | 2 |
| iampaulc/open-camera-firmware | X3 | Panasonic toolkit. Out of the Olympus container family | 2026-12-04 | MIT, Copyright 2026 iampaulc | `db6db7d4af52b39f5a06443bfcd6aef21f8f6e94` | source-inspected | 1 |

## Pass 2 clones

| Repository | Scope | Cameras / firmware | Status | Licence | Pinned commit | Depth | Rank |
|---|---|---|---|---|---|---|---|
| necrostaz/omkit | X4 | OM-5 II E148 1.1 only | Pin 2026-11-27, OMKit 0.2.0 era | Software Apache-2.0. Documentation and data CC BY 4.0 | `cc55893a23cefe05b9b0203cc52c7625a0e51114` | source-inspected | 4 |
| nsud-dev/ghidra-mn103 | X4 | MN103 processor module. Not a camera tree | 2026-11-27 | GPL-3.0-or-later. Do not copy into our module | `3d6713142bc12f981b39a0043013fe727eb60232` | source-inspected | 3 |
| fernandezk26/camera-stuff | X4 | OM-3 E147 1.1 downstream of Caduceus | Pin 2026-11-09 is `main` | Apache-2.0 + NOTICE (androidfanman / cakelesscoder chain) | `47903fddb08731d8bb662093138de92d15f66743` | source-inspected (`main`). Branch `sdload/v0.25.1` uninspected | 5 |
| tadejs/caduceus-om5 | X4 | E-P7 1.1 at this pin, despite the OM-5 name | 2026-11-08 | Apache-2.0. A site list is attributed to a GPL fork; do not import that fork’s bytes | `825f8e62a9650f7802dade669edce5eb882e112c` | source-inspected | 3 |
| aabramovsky/om5-ii-jp-english-research | X4 | OM-5 II E148 resource 0101 only | 2026-11-26 | Apache-2.0 + NOTICE | `2ee2d5964b60f03fede1cb75dfe0e78719856804` | source-inspected | 2 |

The pass-2 evidence for azqeurio is `external/releases/azqeurio__om-c-firmware.json`: 21 release objects, tags `alpha`, `dbv0.1beta`, `dbv0.2.15`, `dbv0.2.18`, `dbv0.2.20`, `dbv0.2.7beta`, then `dbv0.3.0` through `dbv0.4.7`. The git tree itself stays the pass-1 pin. `SOURCE-MANIFEST.md` points here for the names and does not repeat them.

camera-stuff `47903fd` contains the 2026-11-07 GX1 and GX2 sections of `research/NOTES.md`. It does not contain the 2026-11-12 GX4 section. That section is in androidfanman/caduceus-om3 `research/NOTES.md` lines 2955–2978 at head `e08b9f6`.

## Forks inspected or listed

Caduceus OM-3 (`forks.txt`, 24 remotes). Remotes with no branch ahead of `origin/main`: origin, TerETAS, drugones, gusjer, lambert2026, maliboo, mtarng, polarapfel, qiaomenxx, sgirard84, steveseguin, szechuan-source. Remotes that only mirror upstream experiment and `try/*` tips: MasonStilwell, SengokuCola, TENET-Fish, and the experiment branches on Ax72864, ahavriluk, and p-eh. Those mirrors are tip-only.

| Remote / branch | Tip | Depth | What was recorded |
|---|---|---|---|
| Ax72864/main | `da18cf9` | tip-only | Docs for a Caduceus-plus-shutter merge. Ahead 1 |
| Bensonson/main | `6614cd8` | tip-only | Focus-stacking lens unlock `42a5beb`. Patch body not opened |
| Hobbyman-Jones/feature/aperture-ring | `50e0035` | tip-only | Port of p-eh `c92db7a` |
| Hobbyman-Jones/feature/halation-bright-limit | `d047618` | tip-only | Contributor calls it camera-tested. Not E5 |
| ahavriluk/feature/video-sharpening-toggle | `9effe20` | tip-only | Video-sharpening alpha. Video is out of our photo scope |
| buburun/main | `6a337ad` | tip-only | Film sets and H.265 kept after upstream closed the PRs |
| buburun/feature/look-sets | `dc7bc04` | tip-only | Ahead 16. Omitted from the X1 fork table. Not source-inspected |
| buburun/feature/video-h265-bitrate | `5bdbd26` | tip-only | Ahead 5. Omitted from the X1 fork table. Not source-inspected |
| crombach/feature/border-127 | `70a0004` | tip-only | OSD-buffer notes. Tip says no firmware was written for that pass |
| crombach/feature/agentify | `6db5ead` | tip-only | Agent and settings edits. Not firmware |
| iancw/feature/look-in-photo-xmp-v2 | `4f4d3fc` | tip-only | Also `318a4f2` and `experiment/dial-probe` `87ff226`. Payload overlap with main not diffed |
| p-eh/feature/aperture-ring | `c92db7a` | tip-only | Aperture ring. User report is not E5 |
| ryanbughuang/feature/wb-lock-key | `f5a11cd` | tip-only | Button function 3911 |
| ryanbughuang/feature/iso-auto-key | `ec67452` | tip-only | Button function 3910 |
| MasonStilwell/try/v0.41-beta7 | `aa3b17b44e07877ef5a191da9bb77b64a7df4347` | tip-only | 171 ahead. Atlas “current” line. No camera test recorded by the Atlas |

OM-Emu ahead branches are tip-only. None is an E147 touch or menu-row patch: buburun/stand-in-develop `5021297`; cfu288/e101 `291b4ab`; matozoid/e113-port `7d49c55` and general-fixes `2a61463`; nsud-dev emu-heap-fill `af4732b`, emu-kind2-img-planes `b8a8f1e`, emu-runlength-no-table `5efe830`, emu-strict-cache `07e3ae3`; xulfr/om-5-ii-e148 `25357a3`, fix/e148-ipi-stride `bdb3347`, codex/fix-browser-firmware-expansion `f43fda3`, docs/gpu-c3d-colour-wheel `4e0d1d4`. The touch enable itself is upstream commit `12a1f298a1ffb30b5cefe8e7abf1137569b36448`, read from `since-our-pin.log.txt` and from head sources. `buburun/main`, `cfu288/main`, `maliboo/main`, `matozoid/main`, `necrostaz/main`, `nsud-dev/main`, `polarapfel/main`, and `xulfr/main` are not ahead.

fishcu (`forks.txt`): 22 remotes. Thirteen are not ahead of `origin/main`, including `origin` (AnDo081105, Bloodyhenry, Kkitzz, avianto, densetsuhou, haitTPC, maliboo, nikker1974, pearychiu, polarapfel, snipsengineering, suh4s, origin). Eight external remotes have at least one ahead branch. `tsmkirby` is ahead and is ours, not an external project.

| Remote / branch | Tip | Depth | What was recorded |
|---|---|---|---|
| Ax72864/cursor/om3-research-parity-e3ad | `3896683756447dbd6e1700021fb94e8c99c88704` | source-inspected for `docs/boot/om-3/RECOVERY.md` and `FLASH_WORKFLOW.md` in the precomputed diff. Remainder uninspected | Same-build E147 install record. See X5-A03 |
| RoyKittrell/codex/stock-ptp-hardware-results | `fc339d306f74ee4bca38b82e1ea49e09d77cd012` | source-inspected for the commit’s PTP record in the precomputed diff | Stock E-M5 III and E-M1 III packets. See X5-A04. Upstream Apache-2.0. Contributor-held additions in that commit are dedicated CC0-1.0 and do not relicense the repository |
| RoyKittrell/codex/portable-offline-checks | `cd82a3b` | tip-only | Portable offline checks |
| flickering-star/penf-aperture-ring | `238708a` | tip-only | PEN-F aperture ring |
| flickering-star/ep7-aperture-ar | `eb4d01d` | tip-only | E-P7 aperture and 65:24 |
| kterui9019/main | `8f99f49` | tip-only | PEN-F tone, RGB, shading, grain. Subset tips `b7dc58e`, `2ff770c`, `1c36ac9`, `a1e9ce7` |
| kylemsguy/om3-usb-stacking-analysis | `7aab769` | source-inspected as the precomputed diff used for X2-D09 | Static two-byte stacking bypass |
| kylemsguy/main, em1ii-37-feature-patches, feat/em1ii-pro-capture-l, em10ii-14-functional-analysis | `9bd3872`, `97ce439`, `3171720`, `4238679` | tip-only | E-M1 II and E-M10 II ports |
| nsud-dev E-M5 III branches | `2530e56`, `c028485`, `adf9aed`, `9c9d5d6` | tip-only | Boot, Live ND, Wi-Fi shell, high-res / IBIS |
| piratenpanda/ep7 | `c3c2ecd` | tip-only | E-P7 High Res flag is never set |
| xulfr/caduceus-om5 | `f77364b` | tip-only on this remote | Present in the standalone `xulfr/caduceus-om5` history. Later pin `dcb9f26` is the inspected tree |
| xulfr E148 and OM-3 branches | `ae9c9d8`, `c3828b1`, `ebda837`, `3a92295`, `9e1e6cd`, `bd5fffd`, `25a336e`, `2a67e30`, `7f9a516`, `e4a5501`, `25e3e23`, `08e14c3`, `c8d063e` | tip-only | Not absorbed as a set. Only `f77364b` was confirmed in the standalone log |

E-PL9 builder: `develop/volunteer-builder-20261112` at `51f6dd0` is named from the main pin’s `docs/PROJECT-STATUS.md` and `README.md`. The branch tree is uninspected. Physical installation remains open.

camera-stuff `sdload/v0.25.1`: `FORK.md` at `47903fd` names `a71bd6b` as a fix included in that branch. The branch tip was not in the supplied snapshot and is uninspected.
