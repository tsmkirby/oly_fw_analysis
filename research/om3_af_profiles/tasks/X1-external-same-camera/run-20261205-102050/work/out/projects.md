# X1 projects in scope

Pinned from `external/MANIFEST.tsv` and `external/gitinfo`. Fork divergence is `ahead_of_origin/main` in the precomputed `forks.txt`: a branch tip that is not contained in the upstream branch. Remotes whose only ahead tips are `androidfanman` commits, and the same SHAs repeated across several forks, are mirrors of upstream experiment and `try/*` branches, not independent work. Nothing in the external trees was built or run.

## androidfanman/caduceus-om3

- **URL:** https://github.com/androidfanman/caduceus-om3
- **Pinned commit:** `e08b9f6c4d7ddd8eab2d53c70287648dcd20db62` (2026-12-04, crombach).
- **Maintainer:** androidfanman (NOTICE copyright 2026). Named contributors on commits read here: crombach, Ian Will (iancw), ryanhuang (ryanbughuang), fernandezk26, peh (p-eh), buburun, Bangsheng Jiang (Bensonson), ohavrylyuk, Ax72864. This is not a full author census.
- **Cameras and firmware:** OM SYSTEM OM-3, firmware 1.1, E147. The README and the patcher refuse any other file.
- **Status and latest activity:** Active through 2026-12-04. `README.md` names **v0.40.3** (2026-11-23) as the latest release. The Atlas's "current" OM-3 build, **v0.41-beta7** at `aa3b17b` (2026-12-01), is `MasonStilwell/try/v0.41-beta7`, **171 commits ahead of `origin/main`**, so that pre-release is not contained in the pinned main. Main does contain later documentation commits that mention v0.41-beta7 card behaviour. Photo-only as of the owner's 2026-11-25 note in the log.
- **Claimed modifications:** FILM 1–20 in Picture Mode after COLOR 1–4; on-camera colour editor (HSL, Color Mix, RGB curves, split tone, grain, glow, halation, halation radius, border, crop ratios); films and edits kept in the camera's settings store; C1–C5 copies; all four arrows, Delete, and Creative Dial positions in Button Function; film name and recipe in JPEG EXIF; LookLab. Installation is the stock SD updater (`DCOLYMP/E1479999.BIN`, hold OK).
- **Documentation, source, tests:** `docs/`, `firmware/src/*.s`, `firmware/build.py`, `firmware/patch.py`, `research/NOTES.md`, per-release `patch.json`. Test modules are referenced (`tools/test/`) and were not executed.
- **License:** Apache-2.0 (`LICENSE`) plus `NOTICE`. Attribution required. Based on cakelesscoder/caduceus-ep7 (Apache-2.0). Release `patch.json` files hold only bytes the project writes. **Do not copy `editor.s` or `patch.json` into our tree.** Facts and addresses are not their code. om-emu stays under its own MIT licence (`NOTICE`).
- **Relevance rank:** 5. Same camera and the same E147 1.1 image our AF-ON work targets, and it already adds menu rows, private titles, settings, button behaviour, and code past a stock section end.
- **Fork remotes:** 24 including `origin` (`MANIFEST.tsv`). Remotes with **no** branch ahead of `origin/main`: origin, TerETAS, drugones, gusjer, lambert2026, maliboo, mtarng, polarapfel, qiaomenxx, sgirard84, steveseguin, szechuan-source. Remotes that only mirror `androidfanman` experiment/`try/*` tips: MasonStilwell, SengokuCola, TENET-Fish, and the experiment branches on Ax72864, ahavriluk, and p-eh.

### Forks that truly diverge

| Remote / branch | Tip | Date | What the tip commit is |
|---|---|---|---|
| Ax72864/main | `da18cf9` | 2026-11-10 | Docs and scripts for an OM-3 Caduceus-plus-shutter merge. Ahead 1. Not an upstream PR. |
| Bensonson/main | `6614cd8` | 2026-11-18 | Merge of `feature/focus-stacking-lens-unlock` (`42a5beb`): experimental focus-stacking lens unlock for OM-3 1.1. Ahead 1. |
| Hobbyman-Jones/feature/aperture-ring | `50e0035` | 2026-11-20 | fernandezk26: Panasonic/DJI aperture ring in A and M, port of p-eh `c92db7a`. Ahead 1. |
| Hobbyman-Jones/feature/halation-bright-limit | `d047618` | 2026-11-20 | fernandezk26: halation bright-frame limit. Contributor calls it camera-tested. Ahead 1. |
| ahavriluk/feature/video-sharpening-toggle | `9effe20` | 2026-12-01 | ohavrylyuk: video-sharpening alpha.2, `videosharp.s`. Ahead 4. Upstream has closed video features as not planned. |
| buburun/main | `6a337ad` | 2026-11-26 | Film sets (MENU > Card/Folder/File > Film Set) and H.265/bitrate, kept after upstream closed the PRs. Ahead 28. |
| crombach/feature/border-127 | `70a0004` | 2026-12-04 | Cullen Rombach: border #127 OSD-buffer notes and probes. Ahead 28. Emulator notes; the tip says no firmware was written for the measurement pass. |
| crombach/feature/agentify | `6db5ead` | 2026-12-04 | Agent-skill and settings edits. Ahead 24. Not firmware. |
| iancw/feature/look-in-photo-xmp-v2 | `4f4d3fc` | 2026-11-29 | Ian Will. Tip commits are comments. Ahead 24. Main already ships a JPEG recipe; this audit did not prove which payload commits are absent from main under other SHAs. Also ahead: `feature/look-in-photo-xmp` `318a4f2` (11), `experiment/dial-probe` `87ff226` (7). |
| p-eh/feature/aperture-ring | `c92db7a` | 2026-11-11 | peh: aperture ring, tip message says a user reported it works. Ahead 5. |
| ryanbughuang/feature/wb-lock-key | `f5a11cd` | 2026-11-18 | "WB Lock" button function (code 3911) on top of ISO Auto. Ahead 2. |
| ryanbughuang/feature/iso-auto-key | `ec67452` | 2026-11-18 | "ISO Auto" button function (code 3910), setting 1701. Ahead 1. |

`ryanbughuang/feature/up-key` is 0 ahead: the upstream arrow-key work credits that PR and is on main.

## WaltNara/om3-minigame

- **URL:** https://github.com/WaltNara/om3-minigame
- **Pinned commit:** `0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1` (2026-12-03).
- **Maintainer:** Walt (LICENSE/NOTICE commit `bdc71b5`; author email `15765130777@163.com` on later commits). One remote, no diverging forks in `forks.txt`.
- **Cameras and firmware:** OM-3, firmware 1.1, E147 build 1100. Built on a vendored **Caduceus v0.26.2** image (`native/build_combined.py` checks that release's `result_sha256`).
- **Status and latest activity:** 2026-12-03, Enhance 2× 1.0 published. Games + ES sound image named `8bf67c77473a…`; Enhance image named `e1190bb8ac76`.
- **Claimed modifications:** five games behind a Picture Mode **Games** row on COLOR 1–4; electronic-shutter sound as a new **Setup > Information Record** row; playback **JPEG Edit > Enhance 2×**. Live view is paused while a game is open. Flappy takes touch and buttons.
- **Documentation, source, tests:** `README.md`, `docs/STATUS.md`, `native/`, `shutter_sound/`, `tests/`. Tests were not executed.
- **License:** Apache-2.0. It vendors Caduceus v0.26.2, so reuse would stack that NOTICE as well.
- **Relevance rank:** 4. Same camera, and it adds one row to a stock Setup page and one row to Picture Mode, and it claims keys only while the feature is active.
- **Forks that truly diverge:** none recorded.

The Atlas does not mention this repository.

## flatpanda/om-emu

- **URL:** https://github.com/flatpanda/om-emu
- **Pinned commit:** `7785400180c7b5fc10df1f2e5895deee06a97084` (2026-12-05). Our pin is `4e4ec4ef` (2026-11-14). `since-our-pin.log.txt` has 324 records matching `^commit` plus a 40-hex hash, from the pin to this head.
- **Maintainer:** flatpanda. Fork authors read on ahead branches: buburun, Christopher Fu (cfu288), matozoid, nsud-dev, xulfr, Tom Buckley.
- **Cameras and firmware:** many bodies; E147 is OM-3 1.1 (`models.mjs`: `bin: OLY_E_147_1100_0000_0000.BIN`, `version: '1.1'`, `rom_sha256` `5e8d376e…`). Reference body remains E143 (OM-1 1.9).
- **Status and latest activity:** 2026-12-05, golden re-record for E143 TAKE-native. README: since 2026-12-04, S1/S2/REC on the reference body go through the firmware's shooting tasks, with AF result, exposure work, and capture still stood in.
- **Claimed modifications since our pin (focus of this audit):** E146/E147 `touch: false` removed in `12a1f298` (2026-11-14 21:15, the first substantive commit after the pin's date in this log). The touch task runs, with `chain_sleeps` so the 1 ms wake sleep and the touch-close wait can finish. Later commits cover menu entry under camapp 3, NVRAM menu visits, input replay timing, and E147 playback/AF-module event posts. This audit did not re-run the lab.
- **Documentation, source, tests:** `docs/`, `emu/`, `emu/test/`, `emu/checks/`. Not executed here.
- **License:** MIT. Our existing OM-Emu patches are already under that licence. The T27 r2 touch patch is MIT-derived.
- **Relevance rank:** 5. Our harness runs on this lab. Upstream E147 touch is now on, and it is a wider change than `ref/tasks/T27-e147-touch-gate/om-emu-touch-r2.patch`.
- **Comparison with our touch variant:** The workspace has no `om-emu/` checkout (TASK.md lists one; this copy does not). The comparison is the delivered r2 patch against upstream `models.mjs` and `since-our-pin.log.txt`. r2 deletes E147 `touch: false`, fixes `fileURLToPath` on Windows, and extends `test_touch`. Its comment says the init semaphore wait has timeout 0 and the task signals it at `0x501f2203`. Upstream `12a1f298` also deletes `touch: false`, and it adds the close-wait handover (`OlySmWt` at `0x501f2360` on a semaphore the task signals after clearing the open byte) and `chain_sleeps` for the 1 ms `OlyTaSS` at `0x501f26a0`, plus `test_dispswitch.mjs`. r2 does not include `chain_sleeps`. Upstream is ahead of r2 on the display-switch failure mode, not a drop-in of the same three files.
- **Eight fork remotes** (plus origin). Ahead of `origin/main`:

| Remote / branch | Tip | Ahead | What it is |
|---|---|---|---|
| buburun/stand-in-develop | `5021297` | 1 | E147 still-development stand-in S-DEVELOP. Not the camera's arithmetic. |
| cfu288/e101 | `291b4ab` | 9 | E101 port notes and address table. |
| matozoid/e113-port | `7d49c55` | 41 | Port work across older bodies (E113 and others). |
| matozoid/general-fixes | `2a61463` | 2 | General fixes. Not read past the forks list. |
| nsud-dev/emu-heap-fill | `af4732b` | 2 | Opt-in `OM_HEAP_FILL` so unset heap reads are not silent zeros. |
| nsud-dev/emu-kind2-img-planes | `b8a8f1e` | 3 | Image-plane work. Not read in full. |
| nsud-dev/emu-runlength-no-table | `5efe830` | 1 | Run-length path. Not read in full. |
| nsud-dev/emu-strict-cache | `07e3ae3` | 2 | Stricter cache. Not read in full. |
| xulfr/om-5-ii-e148 | `25357a3` | 2 | E148 (OM-5 II) port notes. |
| xulfr/fix/e148-ipi-stride | `bdb3347` | 1 | E148 IPI stride fix. |
| xulfr/codex/fix-browser-firmware-expansion | `f43fda3` | 1 | Browser firmware expansion. |
| xulfr/docs/gpu-c3d-colour-wheel | `4e0d1d4` | 1 | GPU colour-wheel notes. |

`buburun/main`, `cfu288/main`, `maliboo/main`, `matozoid/main`, `necrostaz/main`, `nsud-dev/main`, `polarapfel/main`, and `xulfr/main` are 0 ahead. None of the ahead branches is an E147 touch or menu-row patch. The E147-relevant fork is buburun's develop stand-in, and it is a lab picture generator, not AF.

## xulfr/om-firmware-atlas

- **URL:** https://github.com/xulfr/om-firmware-atlas
- **Pinned commit:** `a7f8cb6ca41153eb605d4ab97fd42b4f88e0bdf1` (2026-12-05, merge of an upstream sweep).
- **Maintainer:** xulfr. Recent record updates are committed as Claude. nsud-dev contributed the E-M5 III notes round.
- **Cameras and firmware:** a catalogue, not a firmware. OM-3 page is E147, stock 1.1, build 1100.
- **Status and latest activity:** 2026-12-05 catalogue sweep.
- **Claimed modifications:** none of its own. It records other projects' claims and separates published releases from camera reports (`docs/evidence.md`, `views/research/om3.md`).
- **Documentation, source, tests:** `records/` is canonical; `views/` is generated. `tests/` exists. Not executed. Agent prompts in `AGENTS.md` and `README.md` were not followed.
- **License:** Apache-2.0. Linked projects keep their own terms.
- **Relevance rank:** 3. Discovery index for this audit. Its OM-3 page is Caduceus plus db firmware, not an AF-ON implementation.
- **Forks that truly diverge:** `forks.txt` has no ahead branch (one remote).
- **Own OM-3 claims, as the Atlas states them:**
  - Caduceus for OM-3, **v0.41-beta7 (pre-release)**, stock 1.1. "No camera test recorded for this release." Warning: test release, Film Rolls omitted, EVF Style 1 misaligned, RAW Data Edit once lost a film's grain. Upstream keeps v0.40.3 as its current version (`views/cameras/om3.md`).
  - db firmware / om-c-firmware **dbv0.4.7** on OM-3: Korean menus, Quasi-LUT, film grain. "No camera test recorded." The notes mark new controls as emulator-tested.
  - Hazards attributed to Caduceus on OM-3 1.1: keep interrupt-masked work short; OSD picture descriptors must point into the heap (`0xa2…`), a descriptor at `0x60f9…` blanked the menu on a camera; section `0xFF` runs are not free space (`views/research/om3.md`).
  - Research page lists six OM-3 repositories. It does not list WaltNara/om3-minigame.

### Atlas index: every repository it names

Unique `github.com/owner/name` values under `records/` (19). `OWNER/PRIVATE-*` in agent docs are placeholders and are not projects. `xulfr/om-emu` is the `xulfr` remote of the flatpanda clone, already in `gitinfo`, not a second tree.

| Repository | In `external/repos` | Why it is on the list |
|---|---|---|
| androidfanman/caduceus-om3 | yes | OM-3 mod. In this scope. |
| flatpanda/om-emu | yes | Emulator. In this scope. |
| xulfr/om-firmware-atlas | yes | This index. |
| xulfr/om-emu | remote of flatpanda/om-emu | Fork branches already in gitinfo. |
| azqeurio/om-c-firmware | yes | Atlas OM-3 project. Other task scope. |
| cakelesscoder/caduceus-ep7 | yes | Parent of Caduceus OM-3. Other scope. |
| xulfr/caduceus-om5 | yes | OM-5 II port. Other scope. |
| fishcu/oly_fw_analysis | yes | Research base. Other scope. |
| iKenndac/om-1-manual-firmware-install | yes | SD update filenames, including OM-3. Other scope. |
| Meghnus/om10mi-mods | yes | E-M10. Other scope. |
| atx/fenykl | yes | E-M10 II loader. Other scope. |
| cfu288/EPM2Mod | yes | E-PM2. Other scope. |
| dfeldt91-blip/E-M1-Miii | yes | E-M1 III mod builder. Other scope. |
| nsud-dev/olympus-firmware-notes | yes | E-M5 III notes and om-emu patch files. Other scope. |
| necrostaz/omkit | **no** | OM-5 II SD loader. See `to-fetch.md`. |
| tadejs/caduceus-om5 | **no** | Original OM-5 port. See `to-fetch.md`. |
| fernandezk26/camera-stuff | **no** | Downstream OM-3 experiments. See `to-fetch.md`. |
| aabramovsky/om5-ii-jp-english-research | **no** | OM-5 II language resources. See `to-fetch.md`. |
| nsud-dev/ghidra-mn103 | **no** | MN103 Ghidra module. See `to-fetch.md`. |

**Not in the Atlas, but in this scope and cloned:** WaltNara/om3-minigame.
