# X1 discoveries

Evidence levels are for external claims. E1/E2 here mean the mechanism was read in the pinned source. Camera and emulator results written by those projects were not re-run, so they stay E0 (their report), with the scope they stated. A release file is not E5.

Our labels, where a sentence is about our firmware, are only `INFERRED` from the T15–T37 decisions already on record. This task did not re-read the image.

## X1-D01 Picture Mode rows, private titles, and the string getter

- **Project and path:** `androidfanman/caduceus-om3@e08b9f6c4d7ddd8eab2d53c70287648dcd20db62:firmware/src/editor.s#L100` and `#L2613`; `firmware/src/hrrow.s#L16`; `firmware/src/editor.ld#L43`.
- **Camera and firmware:** OM-3, E147, firmware 1.1.
- **What was modified:** Picture Mode's COLOR 1–4 column is no longer the stock six-item list. It is their `pm_list` (film, Color Mix, RGB, tone, WB, grain, halation, halation radius, border, and the stock rows they kept). New rows have private setting ids (`NR_IT` 5394, `RZ_IT` 5376, bar ids in `0x7e00`–`0x7eff`) and private string ids (`ST_VIG` `0x7f00`, `ST_HAL` `0x7f08`, `ST_RZT` `0x7f6c`).
- **How it works:**
  1. A 5-byte hook at the string getter `0x610f56a6` (`hook_str`: `jmp st_get` plus the leftover `0xcb`) returns their UTF-16 pointer in A0 for those ids and otherwise falls through to the stock language lookup `0x610f56bd` / table lookup `0x610f56ac` (`st_get` at `editor.s#L3005`).
  2. The Picture Mode column builder `0x611bd814` is pointed at `pm_list` and `PM_N` instead of the stock list `0x61530758` and count 6 (`pm_color`, `editor.s#L2618`).
  3. `build.py` copies stock item-table entries and adds row-switch cases (the source comment names the nine column switches and item 5400, Film Grain, as the donor). `hrrow.s` shows one finished choice row: title record `.short 4, ST_RZT`, option lists of `{value, type, string id}`, and `CHC` cases that jump to the stock handlers `cha_back`…`chf_back`.
  4. Pictures use the same pattern at `0x610f5611` (`hook_ic`).
- **Source files and functions:** `st_get`, `pm_color`, `pm_list`, `rz_str`, `rz_title`, `gr_lc` / `rz_lc`.
- **Evidence:** E2 for the mechanism (it is the code they ship). E0 for "the camera shows these titles": `docs/USING.md` and release notes say so; this audit did not flash or emulate a build. The string-getter address matches the function our T36 calls `GetString` (`INFERRED` from T36, not re-checked on the image here).
- **Limitations:** Ids `0x7f00`–`0x7fff` are a shared private space and move between versions. Their halation string `ST_HAL` is `0x7f08`, which the minigame probe also used as a Games title on the older v0.26.2 baseline (X1-D06). A descriptor that points at a code tail rather than the heap can blank the rest of the menu (Atlas hazard, their camera report; X1-D05).
- **Relation:** partial to T31/T32/T36/T37. Same getter as T36. They own the item the painter asks for, so the title id is theirs. Our T36 substitution answers `0x12f0`/`0x12f1` for the row label and the help, and the chooser title stays the donor's "EVF Auto Switch" (`0x0cac`) because that title is a different record (T36 correction 2). Rewriting our private face record did not change it. Their `rz_title` is the record the row actually displays.
- **Transfer class:** ADAPTABLE WITH LIMITED CHANGES. The getter hook and the "new list plus donor switch cases" pattern are the same class as our page-27 relocation. The Picture Mode column, the `0x7e`/`0x7f` id bands, and the item-table layout are not our AF page. A shared manufacturer is not the reason; the reason is that both patches are on E147 1.1 and the getter site is the same address.
- **Verification still needed:** On our image, confirm the chooser title path calls `GetString` with a specific id, then point that field at an id the existing T36 hook already answers. Do not assume the face record is that field.
- **Recommended action:** Shorten T37 to that id, using their row as the shape of a title that GetString can answer. Do not import `hrrow.s`.

## X1-D02 Code past the stock section-6 end

- **Project and path:** `androidfanman/caduceus-om3@e08b9f6:firmware/src/editor.ld#L79` and `firmware/build.py#L159`.
- **Camera and firmware:** OM-3, E147 1.1.
- **What was modified:** Section 6's loader end immediate. Stock value they assert at `0x60045e9a` is the opcode bytes `fc cc` plus immediate `0x60f49800` (two bytes of opcode, immediate at `0x60045e9c`). The build then stores a higher end at `0x60045e9c`.
- **How it works:** Hooks are 5-byte jumps in existing sections. Bodies live in section tails (`.ext1` at `0x6031e920`, `.ext4` at `0x60a8f100`, `.ext10` at `0x61aa4300`, and the other `.ext2`–`.ext9` tails) and in the gap after section 6's old end: `.ext11` `0x60f49800`, `.ext12` `0x60f59800`, `.ext13` `0x60fac000`, `.ext14` `0x60fc0000`, `.ext15` `0x6101d000`. `build.py` refuses to write `.ext15` unless that range is `0xff` in the stock image, and it raises the end word to `vf_end`, asserted `<= 0x6103f000` (section 7's start). Comments call the 4 KiB, 64 KiB, 256 KiB, and GX4-to-`0x6103f000` probes camera-tested on 2026-11-07, 2026-11-10, and 2026-11-12 (`docs/FILM_SIMULATION_ROADMAP.md`, `build.py` comments). They say the gaps are not loaded unless the end word moves, and that nothing wrote into any gap during those probes.
- **Source files and functions:** `build.py` image rewrite; no new loader. The stock copy uses the patched immediate.
- **Evidence:** E1/E2 for the patch (source asserts the stock immediate and writes a new one). E0 for the camera probes (their roadmap and comments; not firsthand here). Our November study already matched this end word to the section-6 case of the loader switch; this tree extends the same word from the v0.29 value up to section 7's start.
- **Limitations:** The probe reports are about **section 6**, not section 10. Raising section 10's end (the immediate at `0x60045ecb`, T26) also changes earlier-section region writes and can overlap the record at `0x61aae600`. Their result does not close those. `.ext1` at `0x6031e920` sits on the same section-1 tail as our T31 recipe at `0x6031E928`. `.ext10` is linked at `0x61aa4300`, inside the loaded section-10 range; this audit did not measure how far that blob extends toward `0x61aa4800`.
- **Relation:** partial to T22/T23/T26. Same technique (one immediate in the loader switch, plus the container fixing word their patcher already recomputes). Different section, and their tail is now full of their film code.
- **Transfer class:** ADAPTABLE WITH LIMITED CHANGES for the end-word technique on a gap the camera has been shown, by their report, to load when the end moves. NOT APPLICABLE as a place to put our payload: that range is their reserve, and our measured home is the section-10 gap below `0x61aad000`.
- **Verification still needed:** The section-10 camera probe T26 already names (who reads the gap, what the region writes do, updater pre-check). Their section-6 reports are precedent, not that probe.
- **Recommended action:** Keep the section-10 route. Cite their section-6 probes as prior art for "a raised end is loaded", and do not treat them as evidence about section 10.

## X1-D03 Settings live in the unused tail of store M

- **Project and path:** `androidfanman/caduceus-om3@e08b9f6:firmware/src/editor.s#L19997` and `docs/FORMATS.md#L51`.
- **Camera and firmware:** OM-3, E147 1.1. From v0.29 (2026-11-13) onward.
- **What was modified:** LOOKS, on-camera edits, and Extras are a 3912-byte block in store M, not a file the camera writes on every change.
- **How it works:** Block at M image `+0x3A000`, RAM `0x6295a700` / uncached `0xa295a700`. Magic `OM3U`, version, length, CRC-32, generation, a ring of 16 film-set identities, then the three images. A later `OM3R` curves record sits at `+0x3B100`. Per-mode copies are an `OM3S` record at `+0x3D000`. Save builds the block, and only while the camera's own M save is not busy (`0xa32a9904`, set by `0x60063d73` before the checksum), copies it into M and sets the dirty byte `0xa32bfb32`. The camera then writes flash at return-to-shooting and at power-off. They never write flash themselves. A card `LOOKS.BIN` is taken when its identity is new (main's docs; the v0.41-beta7 "take whenever it differs" behaviour is the try branch, X1-D10). Crop ratios use a few bytes just before the block (`crop.s` `CR_TG` at M+`0x39ff0`) and hook the settings-store write at `0x60061183`.
- **Source files and functions:** `ub_cpy` and the block comment's `ub_try` / `ed_trig`; `cr_g1` via `hook_crs`.
- **Evidence:** E2 for the layout and the dirty-byte save. E0 for "kept over battery pulls" (comment cites probe mp1, 2026-11-13, design from iancw PR #36). This audit did not trace reset, custom-mode recall, or myset export of this tail.
- **Limitations:** This is not setting `0x5b82`. It will not appear in the myset text export our T19 described, for the same reason: that export lists UI ids, and this block has none. Reset behaviour of the tail was not read. The dirty byte is a stock save trigger; a wrong use of it saves the whole of M.
- **Relation:** different from T15/T19. T15 stores the AF-ON profile in the unnamed cells of `0x5b82`, which the stock save already includes, and T19 found those cells are absent from myset. Caduceus uses a different unused region of the same store and the same stock save.
- **Transfer class:** ARCHITECTURALLY RELEVANT. Useful if the unnamed `0x5b82` cells are ever rejected. Not a replacement for the codec that T15 already runs in the emulator. The addresses are E147-specific (`0x6295a700` is their sum of M's base `0x62920700` plus `0x3A000`).
- **Verification still needed:** Whether that tail survives Reset and C1 recall, and whether any stock writer uses `+0x3A000`. Not required while Q7 (a) stands.
- **Recommended action:** Leave T15's home. Record this tail as the known other E147 persistence slot, so a later design does not collide with it if a Caduceus user installs both.

## X1-D04 Button Function rows, not an AF profile

- **Project and path:** `androidfanman/caduceus-om3@e08b9f6:firmware/src/editor.s#L16612`.
- **Camera and firmware:** OM-3, E147 1.1. Shipped as v0.27, still in this tree.
- **What was modified:** All four arrows appear in the stills Button Function menu. Direct Function (`sid` 158 value 2) runs the assigned function instead of the stock direct actions. Creative Dial positions and Delete are extra rows. Upstream credits ryanbughuang PR #26 for the up-key shape.
- **How it works:** `hook_ag` at `0x610833b3` enters `ar_get`. For up (`sid` 50) and left (`sid` 52): mode 2 jumps to the assigned value; mode 1 (the `[·:·]` AF-target mode) returns function 85 (AF area); otherwise up returns 3200 (no function) and left returns 85. `build.py` fills validator lists, row lists, item-info records, and shooting-state event blocks from unused setting ids of other bodies (comments name 1957, 572, 571, 54, 55, 1966). Arrow functions are the Fn list minus six that need the arrows themselves (Magnify, Multi Function, HDR, High Res, Live ND, Live GND).
- **Source files and functions:** `ar_get`, `ar_list`, `ar_rows`, `dl_get` (Delete).
- **Evidence:** E2 for the dispatcher hook. E0 for the camera tests named in the comments (PR #26, and the six excluded functions).
- **Limitations:** This replaces stock Direct Function. It does not add an AF zone, a position, or a hold-to-move. While mode 2 is selected, the arrows do not do stock direct actions. The fork-only ISO Auto (`ec67452`, hook `0x61083041`, setting 1701) and WB Lock (`f5a11cd`, function 3911, live-view WB messages 10 and 11) are further button-function entries, not on main.
- **Relation:** different from T25/T28/T33. Our quick move claims a held arrow at the sendEvent wrapper and leaves stock arrow behaviour in place. Their hook answers a different question (which function is this key) and would fight a Direct Function we still need.
- **Transfer class:** ARCHITECTURALLY RELEVANT for how a Button Function row is added on this body. NOT APPLICABLE as the quick-move implementation.
- **Verification still needed:** None for AF-ON, unless a future design adds a Button Function entry. Then their donor-sid and event-block fill is the map.
- **Recommended action:** Do not merge this hook. Keep the T28 claim point.

## X1-D05 Heap picture descriptors, and a relocatable block

- **Project and path:** Atlas `xulfr/om-firmware-atlas@a7f8cb6:records/reference/hazards-om3.yaml#L34`, citing Caduceus `research/NOTES.md` at `e32363a`. Also `editor.s#L2595` (`x_load`) and `README.md` on `xblock.s`.
- **Camera and firmware:** OM-3, E147 1.1.
- **What was modified:** `xblock.s` is linked twice, the two images are diffed to find relocations, and the blob rides in `GUIDES.BIN`. `x_load` calls it after the pictures are published. Separately, OSD picture descriptors that pointed into a patch tail (`0x60f9…`) blanked the rest of the menu on a camera; descriptors in the heap (`0xa2…`) did not. The Atlas says OM-Emu draws from either address, so the lab does not catch this.
- **How it works:** See the hazard record. The masked-window hazard next to it says a save that checksummed under the lock ran 212,851 instructions in the lab and froze once; packing first cut that to 10,062. That is their inference about the freeze.
- **Evidence:** E0 for the camera blanking and the one freeze (Atlas, quoting their notebook). E2 for `x_load` existing in this tree. E1 for the Atlas text.
- **Limitations:** Our T36 strings are UTF-16 pointers returned in A0, not picture descriptors. The hazard applies if a chooser icon descriptor points at the section-10 gap.
- **Relation:** new relative to T36's string substitution, which does not use picture descriptors. Partial to T26's rejected "copy into RAM" route: they do run a relocated block, and most of the mod is still in the raised section-6 load, not in that block.
- **Transfer class:** RESEARCH LEAD ONLY for the heap rule. ARCHITECTURALLY RELEVANT as a warning on any icon we add. NOT APPLICABLE as a place to move the AF-ON payload.
- **Verification still needed:** Only if T37 or a later row adds a picture descriptor.
- **Recommended action:** Keep T36's A0 string pointers. If an icon is added, copy the descriptor to heap before the menu draws it.

## X1-D06 A new row on a stock Setup page

- **Project and path:** `WaltNara/om3-minigame@0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1:shutter_sound/build_native.py#L142`.
- **Camera and firmware:** OM-3, E147 1.1, on top of Caduceus v0.26.2.
- **What was modified:** Setup > Information Record gains an **ES sound** row, setting id `0x7E01`.
- **How it works:** The script reads 36 bytes at `0x6158797C` and `0x61586FEC` and requires the three existing keys `(5072, 179, 3356)`. It allocates a NUL-terminated label (`b'ES sound'`) and a help sentence in free space, appends a 12-byte record `(mode, 5, 0, literal)`, patches the page pointer at `0x61587E8C` from count 3 to count 4, and patches the order list at `0x6152960C` from 3 halfwords to 4. Key, view, and transition sites are branched to `es_menu_keys`, `es_menu_view`, and `es_menu_transition` (`0x612540E9`, `0x611FFC91`, `0x610F6016`).
- **Source files and functions:** `build_native.py` `allocate` / `patch`; assembly `native_menu.s` (named, not read line by line).
- **Evidence:** E2 for the table rewrite in the builder. E0 for the camera: `docs/STATUS.md` says the owner confirmed the combined image `8bf67c77473a…` and did not report a duration or per-mode results. Their emulator section lists passes for that image; those tests were not run here.
- **Limitations:** The label is a raw byte string, not the UTF-16 `st_get` returns. The page is Information Record, not AF page 27. The base image is already Caduceus. The code is linked in the section-6 extension (`native/build_combined.py` `START=0x60f59800`), which is Caduceus's `.ext12`, not an independent gap.
- **Relation:** partial to T31. Same idea we already use: do not grow a packed list in place; allocate a new list and retarget the pointer. Different page, different base image.
- **Transfer class:** ARCHITECTURALLY RELEVANT. It is a second E147 example of an appended menu row. It does not shorten the page-27 work, which is already built.
- **Verification still needed:** None for the link row.
- **Recommended action:** No change to T31. Treat the Setup-page addresses as their map, not ours.

## X1-D07 Games row: own the keys only while the feature is open

- **Project and path:** `WaltNara/om3-minigame@0b035bb:tools/diagnostics/probe_games_row.s#L9` and `native/games_menu.s#L1`. `native/build_combined.py#L30`.
- **Camera and firmware:** OM-3, E147 1.1, Caduceus v0.26.2 baseline.
- **What was modified:** Picture Mode gains a Games row. While the launcher or a game is open, arrow, dial, OK, and MENU events are consumed. A shutter half-press leaves. Display changes clear the session.
- **How it works:** The probe's string hook answers ids `0x7f08` and `0x7f09` and jumps to the original getter otherwise. `games_update` watches Picture Mode item 5380. `games_pm` compares CALLS codes (`0x900c` OK, `0x9004` up, `0x9006` down, `0x972b` the Picture Mode idle timeout, `0x9601` a display change) and only claims them while Games state is open. `games_menu.s` is the state machine (open, up/down, OK, MENU, shutter) with no firmware calls. The combined image is linked at `0x60f59800`.
- **Evidence:** E2 for the probe and the state machine. E0 for "the real-camera test was perfect" on 2026-11-16 (`docs/STATUS.md`), with no event trace. `0x7f08` is Caduceus's "Halation" id on current main (X1-D01); on v0.26.2 halation did not exist yet, so this is a version collision, not a bug in their tested image.
- **Limitations:** Input ownership is inside Picture Mode's CALLS handler, not the shooting-screen sendEvent path our hold uses. Touch for Flappy is their report plus `tests/test_flappy_touch.py`, not read as a model of E147 touch.
- **Relation:** partial to T28/T33. The pattern "claim keys only while our mode is active, and pass them through otherwise" matches the AF-ON hold's intended lifetime. The site does not.
- **Transfer class:** ARCHITECTURALLY RELEVANT. NOT APPLICABLE as the hold-mode hook.
- **Verification still needed:** The T33 producer-side effects, which this project does not mention.
- **Recommended action:** Keep T33. The pass-through-when-inactive rule is already our design.

## X1-D08 E147 touch is on upstream, and it is wider than our r2 patch

- **Project and path:** `flatpanda/om-emu@12a1f298a1ffb30b5cefe8e7abf1137569b36448` in `external/gitinfo/flatpanda__om-emu/since-our-pin.log.txt` (message dated 2026-11-14 21:15). Head `7785400`: `emu/src/fw/models.mjs#L705`. Our patch: `ref/tasks/T27-e147-touch-gate/om-emu-touch-r2.patch`.
- **Camera and firmware:** Emulator model of E147 (and E146). Not a camera.
- **What was modified:** At our pin, E147 had `touch: false`. The next touch commit removes it. The touch task runs with E143's controller (slave `0x70`, 11-byte report at register 2). `chain_sleeps` advances lab time in 1 ms slices, at most 200 ms, while a GUI or event task sits in the timeout queue, so the wake's `OlyTaSS` at `0x501f26a0` and the close's `OlySmWt` at `0x501f2360` can finish. Their note says a tap on the touch-mode icon reaches HFW, and that `touch: false` made a display switch fail re-entry because nothing answered the close.
- **How it works:** See the commit message. `test_touch.mjs` gains E146 and E147. `test_dispswitch.mjs` is new: touch off fails the switch; a no-chain-rest mutant ends the open at GUI `0x0102`.
- **Evidence:** E2 for the source at head (the `touch: false` lines are gone and the comment describes the close). E4 as their claim for the icon tap and the switch tests; not re-run here. Our r2 is E2 as a patch file: it removes `touch: false`, documents timeout 0 and the signal at `0x501f2203`, and adds the icon-rect check. It does not add `chain_sleeps`.
- **Limitations:** Upstream still stands in the AF result and the capture (README, 2026-12-05). Touch-on does not open cursor editors; T27b's shooting-screen result is unchanged by this reading. There is no `om-emu/` tree in this workspace, so the local patch versus upstream was not a directory diff.
- **Relation:** partial to T24/T27. Confirms the gate removal. Adds the display-switch wait our r2 comment does not model.
- **Transfer class:** ADAPTABLE WITH LIMITED CHANGES if the harness moves onto a newer OM-Emu. DIRECTLY REUSABLE only for the fact that E147 can run with the touch task started. The `chain_sleeps` behaviour would change lab time during switches and must be re-checked against the sealed T15/T30 sessions.
- **Verification still needed:** A diff of r2 against `12a1f298` and a replay of the touch icon test and one menu session on the newer lab, before any pin move.
- **Recommended action:** Do not retarget the harness in this task. When the pin moves, take upstream's close-wait and `chain_sleeps`, and re-run the sealed sessions. Do not carry r2 forward as a second touch implementation.

## X1-D09 No in-scope project adds an AF-ON target profile

- **Project and path:** Searches of Caduceus `firmware/src/*.s` for button and AF-related comments, the minigame README, the Atlas OM-3 page, and the diverging-fork tips in `projects.md`. No AF-zone, AF-target-position, or Subject Detect setting was found as a new feature.
- **Camera and firmware:** OM-3 1.1 for the projects that are on that camera.
- **What was found:** Caduceus leaves AF Mode and Subject Detection as stock SCP cells (`docs/USING.md` lists them among stock items). Its arrow work can *replace* the AF-area direct function (X1-D04). Bensonson's fork tip is a focus-stacking lens unlock, not a target profile. p-eh and fernandezk26 change aperture-ring reads in A and M. The minigame consumes arrows only inside Games. OM-Emu's README still stands in the AF result. db firmware's OM-3 AF note on the Atlas is "emulator-tested and unverified", and that repository is outside this task's implementation scope.
- **Evidence:** E1 for the absence in the files that were searched. Absence elsewhere in those repositories is not proven; `research/NOTES.md` was not read end to end.
- **Limitations:** A feature can hide under a name this search did not use.
- **Relation:** new. Nothing here replaces T30, the portrait bypass, or the hold producer.
- **Transfer class:** NOT APPLICABLE to the AF-ON profile itself. The surrounding menu, settings, and packaging mechanisms are the other discoveries.
- **Verification still needed:** None before continuing our own AF work.
- **Recommended action:** Continue the open AF items. Do not look for an external AF-ON profile on OM-3 in the pinned trees.

## X1-D10 What the Atlas says about OM-3, and what it leaves out

- **Project and path:** `xulfr/om-firmware-atlas@a7f8cb6:views/cameras/om3.md#L20`, `views/research/om3.md#L13`, `views/projects/index.md`.
- **Camera and firmware:** Catalogue entries for E147 1.1 build 1100.
- **What was found:** The OM-3 camera page lists Caduceus (v0.41-beta7, no camera test recorded for that release) and db firmware dbv0.4.7 (no camera test recorded; Quasi-LUT and an AF change called emulator-tested). "OM-3 downstream experiments" points at fernandezk26/camera-stuff and says there is nothing to install. The research page's repository list is Caduceus, om-c-firmware, oly_fw_analysis, OM-Emu, camera-stuff, and the manual-update notes. WaltNara/om3-minigame is not named anywhere under `records/` or `views/`.
- **Evidence:** E1 (the generated pages and `records/sources/*.yaml` URLs). The Atlas's "no camera test recorded" is its reading of those projects' release notes, not a new measurement.
- **Limitations:** The catalogue is not exhaustive, and it says so. v0.41-beta7 is a try branch, not the pinned main (see the Caduceus project row).
- **Relation:** new as an index. It does not change a T-task finding.
- **Transfer class:** RESEARCH LEAD ONLY.
- **Verification still needed:** The five repositories in `to-fetch.md`, only if a later scope needs them. camera-stuff is the one OM-3 gap.
- **Recommended action:** Fetch camera-stuff before relying on the Atlas's "nothing to install" line. The aperture-ring commits are already on the Caduceus remotes, so this is a completeness check, not a blocker.

## X1-D11 Fork features that are not on Caduceus main

- **Project and path:** Tips listed in `projects.md`. Sources read: `fork-p-eh_feature_aperture-ring.log.txt`, `fork-Hobbyman-Jones_feature_aperture-ring.log.txt`, `fork-Bensonson_main.log.txt`, `fork-ryanbughuang_feature_iso-auto-key.log.txt`, `fork-ryanbughuang_feature_wb-lock-key.log.txt`, `fork-buburun_main.log.txt`, `fork-buburun_stand-in-develop.log.txt` (om-emu).
- **Camera and firmware:** OM-3 1.1 except the om-emu fork, which is the lab.
- **What was found:**
  - Aperture ring (p-eh `c92db7a`, ported by fernandezk26 at `50e0035`): in stills A and M, getter `0x80CA` returns the lens ring stop; `OM3MOD/NORING.TXT` disables it. They report a user camera check. Upstream marked the aperture ring not planned on 2026-11-25.
  - Focus-stacking lens unlock (Bensonson `42a5beb`): one commit on a fork, message only. The patch body was not read.
  - ISO Auto and WB Lock (ryanbughuang): new Button Function codes, described in X1-D04.
  - Film sets and H.265 (buburun `6a337ad`): a menu page for film sets, kept after upstream closed the PRs. Video is out of our owner's photo-only scope.
  - S-DEVELOP (om-emu buburun `5021297`): a lab stand-in that builds a still from the scene using the firmware's mode settings. The header says the arithmetic is the harness's, not the camera's. One commit ahead of current main, so it was not merged as that SHA.
- **Evidence:** E0/E2 mixed: the log messages quote the authors; only the Caduceus main mechanisms in D01–D04 were read in source. The aperture-ring and focus-stack patches were not opened.
- **Limitations:** "User said it works" is not E5. Focus-stacking may matter to a later AF task and is not evidence about AF-ON zones.
- **Relation:** different from our AF-ON profile. The button-function entries are the same class as X1-D04.
- **Transfer class:** RESEARCH LEAD ONLY for the aperture ring and focus-stack unlock. NOT APPLICABLE for H.265. ARCHITECTURALLY RELEVANT for film-set as another "new menu page" report, unread in source.
- **Verification still needed:** Read `apring.s` and the Bensonson patch only if lens control or focus stacking enters scope.
- **Recommended action:** No change to the open AF-ON items.
