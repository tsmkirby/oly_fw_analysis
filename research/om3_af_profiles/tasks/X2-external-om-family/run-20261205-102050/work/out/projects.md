# X2 projects in scope

Pinned heads are from `external/MANIFEST.tsv` (snapshot 2026-12-05). Fork divergence is from `external/gitinfo/fishcu__oly_fw_analysis/forks.txt`. Nothing in these trees was built or executed. `tsmkirby/*` branches are ours and are not counted as external.

## xulfr/caduceus-om5

- **URL:** https://github.com/xulfr/caduceus-om5
- **Pinned commit:** `dcb9f26ab32af4a7065b6e087a1979855c05d40e` (2026-12-05)
- **Maintainer and contributors:** xulfr. The commit log also attributes a large run of December 2026 commits to Claude. NOTICE credits fishcu, cakelesscoder/caduceus-ep7, and androidfanman/caduceus-om3.
- **Cameras and firmware:** OM-5 Mark II, E148, firmware 1.1 (build 1100), stock SHA-256 prefix `9de5d77e`. Original OM-5, E144, firmware 1.2, has no working build.
- **Status and latest activity:** Active on 2026-12-05 (OMKit conversion spike and roadmap). Current experimental release v0.2.0-alpha1 (20 Nov 2026). v0.3.0-dev9–dev11 reported booting on the owner's camera (2 Dec). v0.4.0-dev3 card-only loader is emulator-checked and not camera-tested. Direction on 2026-12-05 is to freeze that loader and move features onto OMKit.
- **Claimed modifications:** Hidden Color Profile 1–3 and Monochrome Profile 1–3; card looks (`OM5MOD/LOOKS.BIN`); 12-colour HSL; tone curve including Black/White; split toning; per-profile white balance; Live ND32/ND64; longer Picture Mode timeout; live view that follows tone and tint. From v0.4, a flashed base plus a card file that installs hooks at run time.
- **Documentation, source, tests:** User docs (`docs/`), research notes (`research/`), MN103 assembly (`firmware/om5ii/`), Python installer and release hashes, emulator runners under `tests/` and `tools/dev/`. Tests were not run here.
- **License:** Apache-2.0 (`LICENSE`, `NOTICE`). No OM firmware in the tree. Reuse of assembly would need attribution and an E147 port; the bytes are E148-specific. Do not copy LOOKS layouts or site text without the NOTICE chain.
- **Relevance:** 4. Closest current-body UI, settings, and loader work, with explicit E147 comparisons and a documented install/recovery history. Addresses are E148 and do not transfer.
- **Forks that diverge:** This clone's `forks.txt` shows one remote and no ahead branch. The earlier OM-5 II line also exists as fishcu fork branches under remote `xulfr` (listed on the fishcu row). Those branches are older than this standalone repository.

## kingoflolz/om-startrack

- **URL:** https://github.com/kingoflolz/om-startrack
- **Pinned commit:** `6d6293cb79e205a3bafd4f1a29a2dca923b620b2` (2026-11-18)
- **Maintainer and contributors:** ben (two commits: initial release, then notes). The README says the code is AI-generated and that the author tested generated firmware on real cameras.
- **Cameras and firmware:** OM-1 1.9 (container SHA-256 `342954a48b60bb900614791d6c44d2ba88a67e7a0e03a065069160daa5fbd75a`, 240,779,264 bytes) and OM-1 Mark II 1.3 (SHA-256 `f60b5bbd305e67caf5d1b5e80eb426f6d911de244abb3aaa68f420ef61e05449`, 240,517,120 bytes). Those are the only supported inputs (`firmware/targets.json`).
- **Status and latest activity:** Snapshot release, 2026-11-18. The README says not to expect support or new features.
- **Claimed modifications:** In-body sidereal tracking: star detection, phone plate solving, gyro attitude, IBIS rate control. Native MN103 patches, a separate gyro image, three ARM Linux binaries per model, and an Android app.
- **Documentation, source, tests:** README, linker scripts with absolute addresses, `camera/` sources, `tests/` for the patcher. No per-feature camera log is in the tree. Tests were not run.
- **License:** Apache-2.0 for original code and docs. Third-party app and data notices stay under `phone/`. No vendor-firmware redistribution. The IBIS/gyro implementation is not a candidate for the AF-ON payload.
- **Relevance:** 3. Best in-scope address map for OM-1 and OM-1 II main-firmware hooks, plus a Linux-side OM-1 to OM-1 II constant translation. No AF target, menu, or settings-schema work for our feature.
- **Forks that diverge:** None (`forks.txt` has a single remote at the pinned head).

## przestaw/OM-5-firmware-patches

- **URL:** https://github.com/przestaw/OM-5-firmware-patches
- **Pinned commit:** `49a1a37b8f09914c4829540ae0952cc5f9ac8a04` (2026-11-13)
- **Maintainer and contributors:** przestaw (four commits, 12–13 Nov 2026).
- **Cameras and firmware:** OM-5 Mark I, E144/IM030, firmware 1.2 build 1200. Container SHA-256 `a0c91f3ac7caaf0925b2af609e711183cf3b5982b3333224bcef26c0c5943d11`. Decoded main SHA-256 `cf4babeab5f516514e4a9b6032b0374e643830511e083b9cdd26bcb02980af88`. Analysis base `0x60021020`.
- **Status and latest activity:** Documentation snapshot, 12 Nov 2026. No later commits.
- **Claimed modifications:** None shipped. Notes on lens-body traffic, IBIS/OIS, an electronic aperture-ring software route, focus-stacking eligibility, and a Caduceus-style COLOR prototype. The overview says no modification was verified on hardware.
- **Documentation, source, tests:** Markdown only (`docs/`). No tools, payloads, or reproduction package. The chapters report historical bounded CPU runs that cannot be rerun from this tree.
- **License:** No `LICENSE` file. `docs/disclaimer.md` is an EU research notice. `docs/sources-and-references.md` says credit stays with the named authors and that readable source is not a redistribution grant. Do not copy the chapters.
- **Relevance:** 2. OM-5 I landmarks for stacking, the aperture ring, and COLOR. The notes themselves say the addresses do not carry to OM-3 or OM-5 II.
- **Forks that diverge:** None.

## azqeurio/om-c-firmware

- **URL:** https://github.com/azqeurio/om-c-firmware
- **Pinned commit:** `036763267140bb418286d88b6dccb6246d91d7f7` (2026-11-22)
- **Maintainer and contributors:** hyeonjun ko (README commits). The README says the author owns an OM-1, an OM-5 Mark II, and an E-M10.
- **Cameras and firmware:** README for tool v0.4.5 claims 24 bodies / 26 profiles. TruePic X profiles named in the README: OM-1 1.9, an OM-1 image that runs OM-1 II 1.3, OM-1 II 1.3, OM-3 1.1. Also OM-5 1.2, an OM-5 image that runs OM-5 II 1.1, and OM-5 II 1.1, plus older bodies.
- **Status and latest activity:** README updated 2026-11-22 to v0.4.5. The pin contains only `README.md` and `README.ko.md`. Patch engines, profiles, and release archives are not in the tree. Our earlier study (`ref/tooling/om-emu/analysis/om-c-firmware/README.md`) read release 0.3.2 and is not repeated here.
- **Claimed modifications (README claims, unverified in this pin):** Korean UI; Panasonic aperture ring; IR red/blue swap; Hybrid shutter; Quasi LUT with a button (short press toggle, hold plus dial changes slots) and power-cycle persistence; electronic shutter sound; 5 GHz hotspot; OM-1 to OM-1 II port (Live GND, Human AF, 85-frame buffer); experimental OM-5 to OM-5 II menu port; SH2 rates on OM-1; E-P7 button remapping and AF Set Home.
- **Documentation, source, tests:** The two READMEs only. No source, no tests, no addresses.
- **License:** No licence file in the pin. Do not copy text or, if a later archive is fetched, any payloads. Our earlier note already recorded that 0.3.2 shipped without a licence file.
- **Relevance:** 3. The feature list touches buttons, menus, persistence, and both Mark II bodies, including OM-3 1.1. With no source in the pin it stays a claim list.
- **Forks that diverge:** None.

## iKenndac/om-1-manual-firmware-install

- **URL:** https://github.com/iKenndac/om-1-manual-firmware-install
- **Pinned commit:** `11df6ecf0cb2af97c6d51aded3f5e9c8d9e139cc` (2025-12-26)
- **Maintainer and contributors:** Daniel Kennett. One commit is by Aaron Patterson (OM-1 II 1.3 link).
- **Cameras and firmware:** Stock update procedure for OM-1 (`E1439999.BIN`), OM-1 Mark II (`E1469999.BIN`), OM-3 (`E1479999.BIN`), and OM-5 (`E1449999.BIN`). OM-5 II / E148 is absent. The 2025-12-26 commit says OM's static download links no longer work.
- **Status and latest activity:** Idle since 2025-12-26. Procedure for stock firmware, not a modification.
- **Claimed modifications:** None. Hold OK, power on, slot 1, `DCOLYMP/<file>`. The author reports success on "my own camera" without naming the body in this README.
- **Documentation, source, tests:** `README.md` only.
- **License:** No `LICENSE` file. Do not copy the README. The filename table is already cited from our FEATURE-SPEC.
- **Relevance:** 3. Documents the stock SD filename and OK-at-power-on entry our hardware stage already uses for E147. It is not a recovery proof for a patched image, and it does not name E148.
- **Forks that diverge:** None.

## fishcu/oly_fw_analysis

- **URL:** https://github.com/fishcu/oly_fw_analysis
- **Pinned commit:** `d565cb664d3bc37f883f844a3a0c9620efe018e4` (2026-11-14, fishku)
- **Maintainer and contributors:** fishku. Our last contact, recorded in `ref/tooling/om-emu/analysis/oly-fw-analysis/README.md`, was `539fcf1` (2026-10-18). Nine commits sit after that. Independent fork authors are listed below. `tsmkirby` is ours.
- **Cameras and firmware:** Upstream remains deepest on PEN-F 3.1 (E122 / 3101). Since `539fcf1` the tree also documents OM-3 1.1 (E147 / 1100) USB tethering and code placement, E-M10 boot and flash-reader notes, PEN-F aperture-ring and diagnostic-reader notes, and an OM-Emu integration note. Comparisons mention E-M1, E-M5, E-M10, E-P7, OM-3, and OM-5. No OM-1 II or OM-5 II address catalogue was added on `main`.
- **Status and latest activity:** `d565cb6` (2026-11-14) requires a firsthand hardware report before a flashable patch is merged. Original contributions are Apache-2.0 as of `a61498e` (2026-11-09).
- **Claimed modifications:** The PEN-F HSL alphas (13 and 17 Oct 2026) are unchanged from our last contact. New upstream material is analysis and policy, not a new OM-family patch.
- **Documentation, source, tests:** `docs/`, `tools/` (including `om3_tethering_probe.py`, `om3_preview_probe.py`, `om3_code_space_audit.py`), PEN-F HSL sources, tests. Probes were not run.
- **License:** Apache-2.0 (`LICENSE`) for original contributions since `a61498e`. `RIGHTS-AND-PROVENANCE.md` keeps GPL-3.0-or-later on the GNU MN103 runner and simulator changes, plus font and vendor-fragment exceptions. Do not copy probe code or the simulator patch into our tree. Ideas and addresses may be used with attribution.
- **Relevance:** 4. The new OM-3 section-tail and loader notes are on our image (E147 1.1) and speak directly to the section-10 packaging route. Tethering is the same image with an OM-1 II donor, and it is not our feature.
- **Changes since `539fcf1`:** `48140c7` kred OM-3 tethering; `dbe6317` OM-3 preview buffer; `d795d94` E-M10 boot, plugin, flash reader; `9be1867` stock SD debug parameters and Wi-Fi shell; `358c989` PEN-F diagnostic flash readers; `19a514d` PEN-F Panasonic aperture ring; `d44f418` OM-Emu integration and PEN-F UI probes; `a61498e` Apache-2.0; `d565cb6` hardware-confirmation policy.
- **Remotes:** 22 names in `forks.txt`, including `origin`. Thirteen are not ahead of `origin/main` (`AnDo081105`, `Bloodyhenry`, `Kkitzz`, `avianto`, `densetsuhou`, `haitTPC`, `maliboo`, `nikker1974`, `pearychiu`, `polarapfel`, `snipsengineering`, `suh4s`, and `origin`). Eight external remotes have at least one ahead branch. `tsmkirby` is ahead and is ours.

### Diverging external remotes

| Remote | Branch | Ahead | Tip | Date | What the tip commit is |
|---|---|---:|---|---|---|
| Ax72864 | `cursor/om3-research-parity-e3ad` | 13 | `3896683` | 2026-11-13 | Caduceus OM-3 v0.26.2 shutter notes, SD loader, HSL docs. Older than the Caduceus OM-3 pin already studied for OM-Emu. Overlaps X1. |
| RoyKittrell | `codex/portable-offline-checks` | 1 | `cd82a3b` | 2026-11-08 | Portable subset of offline checks. |
| RoyKittrell | `codex/stock-ptp-hardware-results` | 1 | `fc339d3` | 2026-11-08 | Stock E-M5 III and E-M1 III PTP hardware notes. |
| flickering-star | `penf-aperture-ring` | 1 | `238708a` | 2026-10-30 | PEN-F electronic aperture ring. |
| flickering-star | `ep7-aperture-ar` | 1 | `eb4d01d` | 2026-11-04 | E-P7 aperture and 65:24 patches, with AF repairs. |
| kterui9019 | `main` | 35 | `8f99f49` | 2026-11-03 | PEN-F tone curve, RGB curve, shading, grain. Subset branches `codex/tone-curve` (`b7dc58e`), `codex/rgb-tone-curve` (`2ff770c`), `codex/subtle-shading` (`1c36ac9`), `codex/grain-recording-fix` (`a1e9ce7`) are behind that tip. |
| kylemsguy | `main` | 3 | `9bd3872` | 2026-10-20 | E-M1 II focus-stacking and recording-limit port. |
| kylemsguy | `em1ii-37-feature-patches` | 4 | `97ce439` | 2026-10-20 | Same E-M1 II 3.7 port, merge tip. |
| kylemsguy | `feat/em1ii-pro-capture-l` | 4 | `3171720` | 2026-10-20 | E-M1 II Pro Capture L lens-ID bypass. |
| kylemsguy | `em10ii-14-functional-analysis` | 1 | `4238679` | 2026-10-20 | E-M10 II 1.4 recording-limit analysis. |
| kylemsguy | `om3-usb-stacking-analysis` | 4 | `7aab769` | 2026-10-20 | OM-3 1.1 V22 USB description plus a two-byte focus-stacking eligibility edit. Static only. |
| nsud-dev | `e-m5-iii-boot` | 1 | `2530e56` | 2026-11-11 | E-M5 III 1.7 section loading and recovery. |
| nsud-dev | `e-m5-iii-live-nd` | 3 | `c028485` | 2026-11-13 | E-M5 III Live ND capture end and preview. |
| nsud-dev | `e-m5-iii-wifi-shell` | 4 | `adf9aed` | 2026-11-13 | E-M5 III Wi-Fi debug shell. |
| nsud-dev | `e-m5-iii-hhhr-arm-ibis` | 5 | `9c9d5d6` | 2026-11-13 | Merges the Live ND line; E-M5 III high-res / IBIS work. |
| piratenpanda | `ep7` | 1 | `c3c2ecd` | 2026-12-05 | E-P7 High Res capture path: flag and burst exist, nothing sets the flag. |
| xulfr | `caduceus-om5` | 1 | `f77364b` | 2026-11-14 | Start of Caduceus OM-5. Superseded by the standalone repo above. |
| xulfr | `codex/e148-format-tools` | 2 | `ae9c9d8` | 2026-11-04 | E148 format tools. |
| xulfr | `codex/om5-cross-model-docs` | 1 | `c3828b1` | 2026-11-04 | OM-5 cross-model docs. |
| xulfr | `codex/om5ii-hsl` | 25 | `ebda837` | 2026-11-04 | OM-5 II HSL; records stock recovery after a boot failure. |
| xulfr | `codex/om5ii-incident-research` | 1 | `3a92295` | 2026-11-04 | OM-5 II incident research. |
| xulfr | `codex/om5ii-live-nd` | 3 | `9e1e6cd` | 2026-11-04 | OM-5 II Live ND. |
| xulfr | `codex/om5ii-stock-section7` | 33 | `bd5fffd` | 2026-11-05 | Stock section 7 constraint. |
| xulfr | `fix/om5ii-startup-readiness` | 34 | `25a336e` | 2026-11-06 | Startup-readiness fix. |
| xulfr | `evidence/om5ii-third-boot-failure` | 35 | `2a67e30` | 2026-11-08 | Third boot-failure evidence. |
| xulfr | `port/om5i-e148-donor` | 35 | `7f9a516` | 2026-11-07 | E144 donor from E148. |
| xulfr | `fix/om5ii-no-image-stores` | 39 | `e4a5501` | 2026-11-12 | Stop storing state in the loaded image. |
| xulfr | `om3-findings` | 7 | `25e3e23` | 2026-11-04 | OM-3 white-balance capture route. |
| xulfr | `om3-hsl` | 6 | `08e14c3` | 2026-11-02 | OM-3 WB capture-preparation audit. |
| xulfr | `patch-builder` | 1 | `c8d063e` | 2026-11-02 | Patch builder. |

The `xulfr` OM-5 II branches are the history that `caduceus-om5` continued. Discoveries below cite the standalone pin, which is later (`dcb9f26`, 2026-12-05) and contains those notes. The `xulfr` OM-3 branches are colour and white balance, not AF-ON.

### Our remote (not external)

| Branch | Ahead | Tip | Date | Content |
|---|---:|---|---|---|
| `tsmkirby/archive/om3-af-research` | 77 | `06517cf` | 2026-11-21 | Our OM-3 AF research archive. |
| `tsmkirby/research/om3-af-profiles` | 7 | `695e9d6` | 2026-11-21 | Our AF Button / profile notes, including the stock-camera Subject Detect observation. |
| `tsmkirby/main` | 0 | `d565cb6` | 2026-11-14 | Matches upstream. |

## drojilla/oly_fw_snap_focus

- **URL:** https://github.com/drojilla/oly_fw_snap_focus
- **Pinned commit:** `d565cb664d3bc37f883f844a3a0c9620efe018e4` (2026-11-14)
- **Confirmation:** Identical to fishcu `origin/main` at the same hash. `log-oneline.txt` matches fishcu's, through `d565cb6` "Require hardware confirmation for flashable firmware patches". The top-level tree matches the fishcu layout. Skipped, as the brief requires.
- **Maintainer:** The tip author is fishku. No drojilla-only commit is on this head.
- **Cameras:** Same as fishcu at this commit.
- **License:** Apache-2.0, same tree.
- **Relevance:** 1. No unique content at this pin.
- **Forks that diverge:** `forks.txt` shows one remote, not ahead.

## kittycatphoto/oly_fw_pen-f

- **URL:** https://github.com/kittycatphoto/oly_fw_pen-f
- **Pinned commit:** `cf07fb2fda1802abb06a32452e3443de62e747ad` (2026-11-14)
- **Maintainer and contributors:** Leo (tip and the Live ND / AF Limiter commits). Based on fishcu through `a61498e`, then two unique commits: Live ND (4f/8f) and AF Limiter (`9ab09c1`), and removal of OM-3-only material (`cf07fb2`).
- **Cameras and firmware:** PEN-F 3.1, build 3101. Stock container SHA-256 `77398610b379f80238117f31a6d5bbf65d608b49ec563666c64d84367e969f2c`. The tip commit removes OM-3 material on purpose.
- **Status and latest activity:** 2026-11-14. Adds a source build for HSL plus Live ND plus an AF scan-range limiter, with a custom-menu row.
- **Claimed modifications:** AF Limiter Off / 3/4 / 1/2 / 1/4 on the far part of the contrast-AF scan, replacing the Focus Ring row. Live ND 4f/8f. One PEN-F body is cited for the limiter feel.
- **Documentation, source, tests:** `docs/features/pen-f/AF_LIMITER.md`, `patches/live-nd-af-limiter/pen-f/`. Not run here.
- **License:** Apache-2.0 (`LICENSE`), with the same fishcu exceptions in `RIGHTS-AND-PROVENANCE.md`. The menu and AF notes are PEN-F. Do not copy the patch into an E147 build.
- **Relevance:** 3. The five-place custom-menu row is the clearest external account of what a new menu row actually has to update. The AF change is a contrast-scan limit, not a target profile.
- **Forks that diverge:** None on this clone.

## JDui/oly_fw_analysis_ep7

- **URL:** https://github.com/JDui/oly_fw_analysis_ep7
- **Pinned commit:** `3e6ed11e8205c396c70005a82af02baaf93e06cd` (2026-11-28)
- **Maintainer and contributors:** JDui. One commit in the sampled log is by RedialC (docs). Thanks fishcu in the README.
- **Cameras and firmware:** Olympus E-P7, E142, stock 1.1 build 1100 only. The README says PEN-F, OM-3, and other bodies are incompatible. Install name `DCOLYMP/E1429999.BIN`. Displayed version after install is described as 1.1v033 for release 033.
- **Status and latest activity:** 2026-11-28, tip switches silent drive when the built-in flash is raised. Release line EP7HSL through 033. The README says 030's four-frame Rec capture was shot on a camera, 032's focus reuse passed offline replay, and 033's flash behaviour was confirmed by a user on an E-P7.
- **Claimed modifications:** HSL inside the stock COLOR wheel (Delete cycles S/L/H); HDR200/HDR400 on the stock curve page (INFO); Rec four-frame merge started by assigning the existing HDR option to Button Function → Rec; flash-up switches silent drive to anti-shock single.
- **Documentation, source, tests:** Large `docs/ep7/` set, `patches/`, `prototypes/`, `tests/`. Early boots failed and stock was restored. Not run here. Many docs are historical relative to release 033.
- **License:** `RIGHTS-AND-PROVENANCE.md` says the original tools and writing have no repository-wide licence. GPL-3.0-or-later covers the GNU MN103 runner. Do not copy sources, hooks, or prose.
- **Relevance:** 2. Shows stock-control reuse, SD install, and recovery on an older body. No E147 or Mark II addresses for our menu, button, or AF-ON path.
- **Forks that diverge:** None on this clone (`remotes` 1 in the manifest).
