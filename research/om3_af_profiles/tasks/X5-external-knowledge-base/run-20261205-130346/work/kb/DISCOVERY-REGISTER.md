# Discovery register

Every significant discovery from X1–X4, plus four additions the reviews required. Identifiers are unchanged. Overlaps cite the other ids. Evidence grades and transfer classes are the corrected ones. The long grade and the E147 rationale are also in `EVIDENCE-MATRIX.md` and `TRANSFER-MATRIX.md`.

Authorship is the pin’s maintainers, named in `PROJECT-INDEX.md`. Licensing is that index. No external source was copied.

Fields follow owner instructions §9. “Verification source” is the pinned file the grade rests on, plus the review that corrected it. “Our research” sentences about E147 are `INFERRED` from the accepted decisions unless a pin measured this image.

## X1 — same camera

### X1-D01 Picture Mode rows and private titles

- **Project:** androidfanman/caduceus-om3. https://github.com/androidfanman/caduceus-om3. Main `e08b9f6c4d7ddd8eab2d53c70287648dcd20db62` (2026-12-04). Apache-2.0 + NOTICE.
- **Camera:** OM-3, E147, firmware 1.1.
- **Discovery:** COLOR 1–4 is `pm_list`, with private setting ids and private string ids. A 5-byte hook at `0x610f56a6` returns UTF-16 for those ids.
- **Method:** `st_get` falls through to the stock lookup otherwise. The column builder is retargeted. Choice rows clone stock switch cases. `hrrow.s` holds a title record of string ids.
- **Sources:** `firmware/src/editor.s` (`st_get`, `pm_color`), `firmware/src/hrrow.s`, `firmware/src/editor.ld`.
- **Evidence:** E2 for the mechanism. Camera display is the project’s text, not E5.
- **Verification:** those sources. Corrected by X1 review §8.1 and §8.3.
- **Limits:** ids in `0x7f00`–`0x7fff` move between versions. `0x7f08` is Halation here and was Games on the minigame’s v0.26.2 baseline (X1-D07).
- **Relation:** same getter T36 hooks for the label and the help. The chooser title is a different record. Cross-ref X2-D03, X4-D05, X4-D08.
- **Transfer:** ARCHITECTURALLY RELEVANT. Not ADAPTABLE for the chooser.
- **Still to verify:** the completed T37 run’s title path, under review.
- **Action:** do not shorten T37. Do not import `hrrow.s`.

### X1-D02 Section-6 end word

- **Project:** same pin. Apache-2.0 + NOTICE.
- **Camera:** OM-3, E147 1.1.
- **Discovery:** the build writes a higher end at `0x60045e9c`, asserted `<= 0x6103f000`. Bodies also sit in section tails, including `.ext1` at `0x6031e920`.
- **Method:** one immediate in the stock loader switch, plus the container fixing word. No new loader.
- **Sources:** `firmware/src/editor.ld`, `firmware/build.py`.
- **Evidence:** E2 for the write of the section-6 immediate at `0x60045e9c`. The pinned `build.py` sets that end to `0x6103f000`. The camera observations are three probes on one owner OM-3, not one notebook and not a second camera.
  - **GX1.** 2026-11-07. Package prefix `0c936df9…`, GUIDES `f7fe50e0…`, v0.21 LABELS. End `0x60f49800` → `0x60f4a800` (+4 KiB). Last boot: 45 passes, 0 bad of 888 pattern words, gap `changed` 0. Reporter: the Caduceus owner. Source: `research/NOTES.md` heading “Firmware-space probe GX1 on the camera (2026-11-07)”, in both androidfanman `e08b9f6` and camera-stuff `47903fd`. This is X4-D07’s GX1 row.
  - **GX2.** 2026-11-07. Package prefix `3e154b3c…`, GUIDES `5a73b4bb…`, v0.21, branch `experiment/firmware-space-probe-64k`. End → `0x60f59800` (+64 KiB). 16,248 pattern words intact after photos and a video; one pass, so no new `changed` series. Section-2 sum `0xa13fc1e6` differs from GX1’s `0x987fd2e7`. Same reporter. Source: the following heading “Firmware-space probe GX2, 64 KiB, on the camera (2026-11-07)” in both notebooks. This is X4-D07’s GX2 row.
  - **GX4.** 2026-11-12. Build string `v0.28-dev (space 1 + GX4 probe)`. `E1479999.BIN` prefix `6b7ac10f…`, GUIDES `85bb63d0…`, LABELS and TONES from v0.27.1. End raised to `0x6103f000`; the probed range is `0x60f99800..0x6103f000`. Three runs that day, each 0 bad of 169,336 and no gap change: 62 passes (four 4K clips and two JPEGs), 35 burst passes (34 RAW+JPEG), 29 grain-plus-Glow passes (19 RAW+JPEG). Baselines are not all-`FF`. Same owner. Scoped E5 for those three runs, one camera, not E6, and not a section-10 sample. Source: Caduceus `research/NOTES.md` lines 2955–2978 only. camera-stuff `47903fd` (head date 2026-11-09) does not contain this section. Not X4-D07.
  The prefixes are the notebooks’ truncated package ids. They were not recomputed, and they are not a later workspace hash of those card files.
- **Verification:** `build.py` around the end word. Caduceus NOTES lines 795–827 and 2955–2978, re-read here. X1 review §8.1. X5 review §8.1.
- **Limits:** section 6, not section 10. `.ext1` collides with the T31 recipe’s tail. `.ext10` at `0x61aa4300` was not measured toward `0x61aa4800`.
- **Relation:** same technique class as T26, different section. Cross-ref X2-D05, X2-D07, X4-D07, X5-A03.
- **Transfer:** ARCHITECTURALLY RELEVANT. Not a home for the payload.
- **Still to verify:** T26’s section-10 readers, region effect, and updater pre-check.
- **Action:** keep section 10. Do not cite section 6 as acceptance of it.

### X1-D03 Store-M tail

- **Project:** same pin, from v0.29.
- **Camera:** OM-3, E147 1.1.
- **Discovery:** LOOKS and edits are a 3912-byte `OM3U` block at M `+0x3A000` (`0x6295a700`). The stock save writes it after dirty byte `0xa32bfb32`.
- **Method:** copy into M only while the camera’s own save is not busy. They do not write flash themselves.
- **Sources:** `firmware/src/editor.s` (`ub_cpy`), `docs/FORMATS.md`.
- **Evidence:** E2 for the layout. Battery-pull survival is the project’s report. The marker probe and the later film-restore report are different notes.
- **Verification:** FORMATS.md and the block comment. X1 review optional note, applied here.
- **Limits:** not setting `0x5b82`. Reset and C1 of this tail were not traced. A wrong dirty-byte use saves all of M.
- **Relation:** different slot from T15. Same store. T19’s myset export lists UI ids, so this block is absent for that reason (`INFERRED`).
- **Transfer:** ARCHITECTURALLY RELEVANT. Not a codec replacement.
- **Still to verify:** only if Q7 (a) is reopened.
- **Action:** leave T15’s home. Record the tail so a later design does not collide with a Caduceus install.

### X1-D04 Button Function arrows

- **Project:** same pin. Shipped as v0.27.
- **Camera:** OM-3, E147 1.1.
- **Discovery:** four arrows appear in Button Function. Direct Function mode 2 runs the assigned function. AF-target mode 1 still returns AF area (function 85) for up and left.
- **Method:** `hook_ag` at `0x610833b3`, `ar_get`.
- **Sources:** `firmware/src/editor.s`.
- **Evidence:** E2. Camera sentences in comments are not E5.
- **Verification:** `editor.s` around the mode tests. X1 review §8.3.
- **Limits:** replaces stock Direct Function while mode 2 is selected. Not a hold and not a zone. Fork-only ISO Auto and WB Lock are X1-D11.
- **Relation:** different site from T28. Cross-ref X1-D07, X4-D08.
- **Transfer:** ARCHITECTURALLY RELEVANT for adding a row. NOT APPLICABLE as quick move.
- **Still to verify:** none for AF-ON.
- **Action:** do not merge the hook. Keep the T28 claim point.

### X1-D05 Heap picture descriptors

- **Project:** xulfr/om-firmware-atlas `a7f8cb6`, citing Caduceus NOTES at `e32363a`. https://github.com/xulfr/om-firmware-atlas. Apache-2.0.
- **Camera:** one reported OM-3, E147 1.1.
- **Discovery:** an OSD descriptor aimed at a patch tail (`0x60f9…`) blanked the rest of the menu; a heap descriptor (`0xa2…`) did not. The Atlas says the lab draws either address.
- **Method:** hazard record. `xblock.s` is a separate relocatable blob. The masked-window freeze is their inference about one save.
- **Sources:** `records/reference/hazards-om3.yaml`. `x_load` exists in the Caduceus tree.
- **Evidence:** E0, relayed. One comparison. Not a universal heap rule and not E5.
- **Verification:** the YAML. X1 review §4.5 and §8.3.
- **Limits:** our strings are A0 pointers, not picture descriptors (`INFERRED` from T36).
- **Relation:** new relative to T36. Partial to the rejected “copy into RAM” route.
- **Transfer:** RESEARCH LEAD ONLY.
- **Still to verify:** only if a later row adds a picture descriptor.
- **Action:** keep T36’s string pointers.

### X1-D06 Setup-page row

- **Project:** WaltNara/om3-minigame. https://github.com/WaltNara/om3-minigame. `0b035bb1ddeba1fbaad7fc50a53d295e2ce05ad1`. Apache-2.0. NOTICE: Caduceus v0.26.2 at `f4d2569` is a separately obtained build dependency.
- **Camera:** OM-3, E147 1.1, on that baseline.
- **Discovery:** Setup > Information Record gains an ES-sound row, setting `0x7E01`.
- **Method:** allocate a new list, patch the count from 3 to 4, branch the key, view, and transition sites. Production link is `native/build_combined.py` and `native/combined_host.s`, not only the diagnostic probe.
- **Sources:** `shutter_sound/build_native.py`, `native/build_combined.py`, `docs/STATUS.md`.
- **Evidence:** E2 for the rewrite. STATUS.md separates the current owner report from an older five-r5 report. Neither is E5 here.
- **Verification:** the builder. X1 review §4.6.
- **Limits:** raw bytes, not `st_get`. Linked inside Caduceus `.ext12`.
- **Relation:** same list-retarget idea as T31, already built, different page.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** none for the link row.
- **Action:** no change to T31.

### X1-D07 Games key lifetime

- **Project:** same minigame pin and the same NOTICE dependency.
- **Camera:** OM-3, E147 1.1, Caduceus v0.26.2.
- **Discovery:** while Games is open, arrow, dial, OK, and MENU events are consumed. A half-press leaves.
- **Method:** `games_pm` filters CALLS codes only in the open state. `games_menu.s` has no firmware calls.
- **Sources:** `native/games_menu.s`, `tools/diagnostics/probe_games_row.s`, `native/build_combined.py`.
- **Evidence:** E2. The 2026-11-16 “perfect” sentence has no trace and is not E5.
- **Verification:** those files. `0x7f08` collides with current Caduceus Halation only across versions.
- **Limits:** Picture Mode CALLS, not the shooting-screen sendEvent path.
- **Relation:** the lifetime matches the hold. The site does not. Cross-ref X1-D04.
- **Transfer:** ARCHITECTURALLY RELEVANT. NOT APPLICABLE as the hold hook.
- **Still to verify:** T33’s side effects, which this project does not mention.
- **Action:** keep T33. The pass-through-when-inactive rule is already our design.

### X1-D08 Upstream E147 touch

- **Project:** flatpanda/om-emu. https://github.com/flatpanda/om-emu. Head `7785400180c7b5fc10df1f2e5895deee06a97084`. Touch commit `12a1f298a1ffb30b5cefe8e7abf1137569b36448`. MIT. Our pin `4e4ec4ef`. Local patch `ref/tasks/T27-e147-touch-gate/om-emu-touch-r2.patch`.
- **Camera:** emulator model of E147 and E146. Not a camera.
- **Discovery:** `touch: false` is removed. `chain_sleeps` lets the close wait and the 1 ms wake sleep finish.
- **Method:** E143’s touch controller, plus lab-time slicing. r2 removes the flag, fixes Windows `fileURLToPath`, and checks the icon rectangle. r2 does not add `chain_sleeps`. Head `test_touch.mjs` checks a whole frame.
- **Sources:** `since-our-pin.log.txt`, head `emu/src/fw/models.mjs`, the r2 patch. This workspace has no `om-emu/` checkout. Both local trees under `ref/tooling/` were not diffed here.
- **Evidence:** E2 for the source. Icon input, TFT start, and display-switch re-entry are externally reported E4.
- **Verification:** the commit message and head sources. X1 review §8.2 and §8.3.
- **Limits:** AF result and capture stay stood in. Touch-on does not open cursor editors.
- **Relation:** partial to T24 and T27. Does not close T27b.
- **Transfer:** ADAPTABLE WITH LIMITED CHANGES for those emulator paths, conditional on preserving local behaviour. Not DIRECTLY REUSABLE.
- **Still to verify:** a static comparison against both local research trees before any pin move.
- **Action:** do not retarget the harness in this task. Do not retire r2 on a pin move alone.

### X1-D09 No AF-ON profile in the files searched

- **Project:** the X1 pins, searched, not a single repository.
- **Camera:** OM-3 1.1 where the project is on that camera.
- **Discovery:** the files searched supply no AF-ON profile to adopt. The profile in that search is quick move, the position link, the Position Link row and title, codec v4, portrait bank selection, and the hold-mode producer.
- **Method:** search of Caduceus sources named in the X1 result, the minigame README, the Atlas OM-3 page, and the diverging-tip messages, for that profile.
- **Sources:** those files. `research/NOTES.md` was not read end to end.
- **Evidence:** E1, bounded to that AF-ON feature search. Not a repository-wide absence.
- **Verification:** X1 review §8.3 and §4.8. X5 review §8.1.
- **Limits:** this row does not say that no AF-zone, AF-target, or Subject Detect feature exists. Mode 1 still returns AF area (X1-D04). Subject Detection remains a stock SCP cell in `docs/USING.md`. A feature under an unexpected name can hide. The search is not a reason to stop looking in a later pin.
- **Relation:** nothing replaces T30, the portrait bypass, or the hold producer. Cross-ref X2-D17, X3-D11, X4-D12.
- **Transfer:** NOT APPLICABLE.
- **Still to verify:** none before continuing our own work. Do not treat the search as a reason to ignore a later pin.
- **Action:** continue the open AF items.

### X1-D10 Atlas OM-3 page

- **Project:** xulfr/om-firmware-atlas `a7f8cb6`. Apache-2.0.
- **Camera:** catalogue entries for E147 1.1 build 1100.
- **Discovery:** the camera page lists Caduceus v0.41-beta7 (no camera test recorded for that release) and db firmware dbv0.4.7 (no camera test recorded). It does not list the minigame. Five repositories were uncloned at X1; pass 2 cloned them. `xulfr/om-emu` has no separate clone and is covered by the flatpanda remote records.
- **Method:** generated views and `records/` URLs.
- **Sources:** `views/cameras/om3.md`, `views/research/om3.md`.
- **Evidence:** E1.
- **Verification:** those pages. X1 review §8.4.
- **Limits:** the catalogue says it is not exhaustive. Ahead counts are ancestry, not proof that firmware bytes differ.
- **Relation:** an index. It does not change a T-task.
- **Transfer:** RESEARCH LEAD ONLY.
- **Still to verify:** the tip-only forks in `PROJECT-INDEX.md`.
- **Action:** use pass 2 for the five former gaps. Do not treat “nothing to install” as complete without camera-stuff, which X4 read.

### X1-D11 Forks not on Caduceus main

- **Project:** the Caduceus remotes in `PROJECT-INDEX.md`. Tips only, except where main was read.
- **Camera:** OM-3 1.1, plus buburun’s lab stand-in.
- **Discovery:** aperture ring, a focus-stack unlock message, ISO Auto, WB Lock, film sets, H.265, and an S-DEVELOP lab picture. `buburun/feature/look-sets` `dc7bc04` and `buburun/feature/video-h265-bitrate` `5bdbd26` were missing from the X1 table and are tip-only.
- **Method:** tip messages. Patch bodies were not opened.
- **Sources:** `external/gitinfo/androidfanman__caduceus-om3/forks.txt` and the tip logs X1 named.
- **Evidence:** E0 for “a user said it works”.
- **Verification:** forks.txt. X1 review §8.4.
- **Limits:** ahead counts do not prove the bytes are absent from main under other SHAs.
- **Relation:** not the AF-ON profile. Button-function tips are the same class as X1-D04.
- **Transfer:** RESEARCH LEAD ONLY, except H.265 which is NOT APPLICABLE.
- **Still to verify:** `apring.s` and the Bensonson patch only if lens control or stacking enters scope.
- **Action:** no change to the open AF-ON items.

## X2 — OM family

### X2-D01 E148 card loader and the pre-card schema

- **Project:** xulfr/caduceus-om5. https://github.com/xulfr/caduceus-om5. `dcb9f26ab32af4a7065b6e087a1979855c05d40e`. Apache-2.0 + NOTICE.
- **Camera:** OM-5 II, E148 1.1. One owner body for the dev1 failures.
- **Discovery:** a flashed base can load `CADUCEUS.BIN` after live view. About 6.8 KB of settings schema is read before any card mount. Dev1 failed on the camera with nonempty patch tables, including `diag2v`, which failed with no image store. The lock was held about 13.9 ms. v0.4.0-dev3 is emulator-only and not flashed. OMKit’s hardware success is attributed, not this tree’s camera.
- **Method:** `FastEndCb` hook, uncached writes, card file. The fault is `f_lock` held across `ld_busy`.
- **Sources:** `research/OM5II-CARD-ONLY-LOADER-2026-12-03.md`, `HANDOVER.md`, `research/OM5II-LOADER-LOCK-DIAGNOSIS-2026-12-03.md`.
- **Evidence:** E4 for the startup trace and the bounded dev3 runs. Firsthand for the owner’s dev1 failures and the no-store control. Not E5 for OMKit as quoted here.
- **Verification:** the lock note’s table. X2 review §8.1. Primary loader is X4-D01.
- **Limits:** OM-Emu does not run E148’s loader. CPU 1 I-cache, sleep, and USB remain camera-only on that project.
- **Relation:** packaging example. Not our profile. Cross-ref X4-D01, X4-D03, X5-A01.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** none on E148 for our feature.
- **Action:** do not switch AF-ON to a card loader.

### X2-D02 Image-store fault and stock restore

- **Project:** same pin.
- **Camera:** one owner OM-5 II, E148 1.1. The E144 case is a different tester.
- **Discovery:** builds that stored state in the loaded image boot-looped. Stock 1.1 came back from the card, once after a red-light retry. v0.2.0-alpha1 is a limited owner success report. The E144 black screen is relayed; the original comment is outside the pin.
- **Method:** later builds keep state in a heap block armed at the first half-press. Recovery is `DCOLYMP/E1489999.BIN`, hold OK.
- **Sources:** `research/OM5II-IMAGE-STORE-FAULT-2026-11-11.md`, `docs/SAFETY.md`, `research/OM5I-PREALPHA1-CAMERA-2026-11-17.md`.
- **Evidence:** firsthand for the owner’s E148 failures, restores, and the limited alpha report. E4 for where the stores occur in emulation. Causation inferred. The E148 image-store explanation is a hypothesis to check on E147, not an E147 measurement. E144 is relayed: `OM5I-PREALPHA1-CAMERA-2026-11-17.md` records a tester’s black screen on one original OM-5, stock 1.2, package digest `70788992f032dad53bfa4e145b2147e376d3f25a62e2b1ce2929973fec26d1b4` (the note’s recorded checksum, not recomputed). The owner did not run that test. The original issue comment is outside the pin. Not E5.
- **Verification:** those notes. X2 review §8.1.
- **Limits:** one body. The emulator did not predict the early failures.
- **Relation:** same class of hazard as writing probe state into a loaded section. Cross-ref X4-D04, X4-D09.
- **Transfer:** ARCHITECTURALLY RELEVANT as a hypothesis to check on E147. NOT APPLICABLE as a procedure. The 4 KB story is not this note’s E147 constraint.
- **Still to verify:** our own stock-restore drill, already required before any probe.
- **Action:** keep patch state out of the loaded image when the probe is designed. Do not treat these restores as E147 recovery proof.

### X2-D03 E148 Picture Mode row

- **Project:** same pin.
- **Camera:** OM-5 II, E148 1.1.
- **Discovery:** a sidebar row is a family list, a resolver, a 40-byte record, a 16-slot widget table, and **six** key/value dispatch tables (`0x611a0618`, `0x611a0718`, `0x611a0818`, `0x611a0918`, `0x611b79a8`, `0x611b7b28`). An item with no record was not drawn and stopped the emulator.
- **Method:** static objdump plus an OM-Emu session on 2026-11-19. The string getter is `0x60d52ed5`.
- **Sources:** `research/OM5II-PICTURE-MODE-ROWS-2026-11-19.md` L9–L61, dispatch list at L45.
- **Evidence:** E1 for the tables. E4 for the missing-record stop and the slider, confined to those Picture Mode experiments.
- **Verification:** L45 counted in this consolidation. X2 review §8.5.
- **Limits:** Blacks/Whites were later removed. The anatomy note still holds, per the file.
- **Relation:** the class of miss T3a hit on E147’s own tables. Not the face-table title. Cross-ref X1-D01, X4-D05.
- **Transfer:** ARCHITECTURALLY RELEVANT. NOT APPLICABLE as E147 addresses.
- **Still to verify:** T37, unchanged by this note.
- **Action:** continue T37 on the E147 face table.

### X2-D04 Setting 903 recalled with 111

- **Project:** same pin.
- **Camera:** OM-5 II, E148 1.1, emulator. The E147 list address is a cross-reference.
- **Discovery:** E148’s recall lists omit 903, so C1 restored a stale profile number. The patch copies 903 when it copies 111.
- **Method:** four list-copy hooks. Patched C1 cases at L178–L190: Color Profile 2 restored 7/7, Color Profile 3 against P’s profile 5/5, Vivid 3/3. A later session copied the settings store and recalled Color Profile 1, 2, and 3 at 5/5 each. Real NAND save and boot restore were not run.
- **Sources:** `research/OM5II-BASE-PATCH.md` L104–L139 and L178–L190.
- **Evidence:** E4 for those bounded recalls. E1 for the E147 address `0x605f6c7c`, not re-measured. Any claim that the E147 list behaves the same is `INFERRED` and unchecked.
- **Verification:** L178–L190. X2 review §8.4 and §8.5.
- **Limits:** E148 hides profiles. The gap is that firmware’s tables.
- **Relation:** different settings from T15d and T19. Our link bit is inside `0x5b82`.
- **Transfer:** RESEARCH LEAD ONLY for the E147 address. ARCHITECTURALLY RELEVANT as a recall-list lesson. NOT APPLICABLE to codec v4.
- **Still to verify:** none before v29.
- **Action:** leave T15’s C1 result.

### X2-D05 Code stays inside stock ends

- **Project:** same pin. Room rules quoted from nsud and from a message that is not in the pin.
- **Camera:** notes checked against E148 1.1. The flush-raise reset is other bodies, secondhand.
- **Discovery:** Caduceus raises no E148 end. The selector is `0x600463af`. Section 1’s immediate is `0x600463c7`. A quoted rule says leave 4 KB after a raised end because a flush raise reset other cameras.
- **Method:** inventory of `.ext*` ranges against stock ends.
- **Sources:** `research/OM5II-NSUD-NOTES-ROOM-GOTCHAS-2026-11-28.md` L16–L54.
- **Evidence:** E1 for the selector, the section-1 immediate, and the stock-end placement. The reset is relayed, not E5. The 4 KB figure is a heuristic. Separate E4 covers the reported E148 heap regressions only.
- **Verification:** X2 review §8.1 and §8.3.
- **Limits:** the E148 end-word experiment was not done. The E147 section-6 pointer in the note is Caduceus OM-3, not a new measurement.
- **Relation:** T26’s question on another body. Cross-ref X1-D02, X4-D03.
- **Transfer:** ARCHITECTURALLY RELEVANT. The margin is not an E147 requirement.
- **Still to verify:** E147 section 10, on our image.
- **Action:** do not add a mandatory 4 KB margin to the E147 probe from this note.

### X2-D06 Dormant subject detection

- **Project:** same pin.
- **Camera:** E148, description attributed to other notes.
- **Discovery:** subject-AF plumbing is described as dormant. No traced entry and no build.
- **Method:** a feasibility note and a negative search of om-c release notes.
- **Sources:** `research/OM5II-BIRD-DETECT-FEASIBILITY-2026-11-28.md`.
- **Evidence:** E0.
- **Verification:** X2 review §4.6, confirmed.
- **Limits:** no address.
- **Relation:** not the v29 Subject Detect sessions.
- **Transfer:** RESEARCH LEAD ONLY.
- **Still to verify:** nothing for v29.
- **Action:** do not import it.

### X2-D07 E147 loaded tails and the V22 patch

- **Project:** fishcu/oly_fw_analysis. https://github.com/fishcu/oly_fw_analysis. `d565cb664d3bc37f883f844a3a0c9620efe018e4`. Apache-2.0, with the GPL runner exception.
- **Camera:** OM-3, E147 1.1, main component.
- **Discovery:** loaded tails of sections 1, 4, and 9 are small. `ff` outside a load is not free space. End selector `0x60045e6c`, loader `0x60045ed5`. Modeled load and reload of V22’s additions succeeded. Working tethering is a contributor report.
- **Method:** static ranges and an offline probe with modeled storage.
- **Sources:** `docs/safety/CODE_SPACE.md` L30–L57.
- **Evidence:** E1 for the ranges and loader sites. E3 for the modeled V22 cases. The contributor report is not E5.
- **Verification:** X2 review §8.1 and §8.2.
- **Limits:** the three suffixes are unqualified for the current AF-ON layout. T22 and T23 did not finish the native budget.
- **Relation:** same loader facts T26 already used. They do not close T26’s camera unknowns. Cross-ref X1-D02, X4-D07.
- **Transfer:** ARCHITECTURALLY RELEVANT. Not DIRECTLY REUSABLE as a placement.
- **Still to verify:** section 10, not these suffixes.
- **Action:** keep the leading section-10 route.

### X2-D08 OM-3 USB tethering

- **Project:** same fishcu pin.
- **Camera:** addresses are E147. Kred’s body is Kred’s report.
- **Discovery:** startup selectors and a preview wrapper, with an OM-1 II donor routine named in the note.
- **Method:** 58 bounded selector cases and 19 preview cases, modeled services, no USB session.
- **Sources:** `docs/protocols/om-3/TETHERING.md`.
- **Evidence:** E3 for those cases. Kred’s live view and transfer are attributed, not E5.
- **Verification:** X2 review §8.1.
- **Limits:** combined USB RAW, complete AF, and the live callback chain are unvalidated.
- **Relation:** not AF-ON. Cross-ref X2-D09, X5-A04 (a different PTP record, other bodies).
- **Transfer:** NOT APPLICABLE to AF-ON. RESEARCH LEAD ONLY for the selectors.
- **Still to verify:** nothing for the open items.
- **Action:** do not treat Kred’s report as our hardware evidence.

### X2-D09 Focus-stacking eligibility bypass

- **Project:** kylemsguy fork of fishcu, `om3-usb-stacking-analysis` `7aab769`, precomputed diff.
- **Camera:** OM-3 1.1.
- **Discovery:** a two-byte local bypass of a stacking eligibility check. The preimage, the replacement, the address, and the fallthrough are in the diff.
- **Method:** static. The author did not run the downloaded patcher.
- **Sources:** `external/gitinfo/fishcu__oly_fw_analysis/fork-kylemsguy_om3-usb-stacking-analysis.diff`.
- **Evidence:** E1. Successful stacking unverified.
- **Verification:** X2 review §4.9, confirmed.
- **Limits:** no capture.
- **Relation:** not an open AF-ON item.
- **Transfer:** NOT APPLICABLE. RESEARCH LEAD ONLY if stacking enters scope.
- **Still to verify:** a camera capture, if that work is ever started.
- **Action:** no change.

### X2-D10 Startrack hooks

- **Project:** kingoflolz/om-startrack. https://github.com/kingoflolz/om-startrack. `6d6293cb79e205a3bafd4f1a29a2dca923b620b2`. Apache-2.0 for original code.
- **Camera:** OM-1 II 1.3, and a separate gyro image.
- **Discovery:** main-firmware hooks and a distinct gyro address space are implemented. The author’s generic camera-testing sentence does not name a feature outcome.
- **Method:** target linker scripts and `camera/native/gyro_hooks.S`.
- **Sources:** `firmware/targets.json`, `camera/models/om1ii/main.ld`, `camera/models/om1ii/gyro.ld`.
- **Evidence:** E2 for the hooks. E0 for which physical behaviours were confirmed. No E5.
- **Verification:** X2 review §8.1.
- **Limits:** the resident cave is far smaller than our payload and sits next to loader data.
- **Relation:** not AF-ON.
- **Transfer:** NOT APPLICABLE. RESEARCH LEAD ONLY for a later OM-1 II landmark.
- **Still to verify:** none for our items.
- **Action:** do not copy the hooks.

### X2-D11 OM-1 to OM-1 II constants

- **Project:** same Startrack pin.
- **Camera:** OM-1 and OM-1 II, Linux worker.
- **Discovery:** the builder consumes a target-specific constant map.
- **Method:** `prepare_sources.py` reads `settings-tables.json`.
- **Sources:** `camera/models/om1ii/linux/settings-tables.json`.
- **Evidence:** E1 as a table. E2 in that the builder consumes it. No proof each pair is the same setting.
- **Verification:** X2 review §4.10, confirmed for the table.
- **Limits:** a shared TruePic generation is not a reason to copy a pair onto E147.
- **Relation:** none with the AF-ON codec.
- **Transfer:** RESEARCH LEAD ONLY.
- **Still to verify:** none now.
- **Action:** do not copy pairs onto E147.

### X2-D12 PEN-F row contract and AF limiter

- **Project:** kittycatphoto/oly_fw_pen-f. https://github.com/kittycatphoto/oly_fw_pen-f. `cf07fb2fda1802abb06a32452e3443de62e747ad`. Apache-2.0, GPL exception on the runner.
- **Camera:** one PEN-F, 40-150 mm R, C-AF, as the note states.
- **Discovery:** a custom-menu row touches five sites. The limiter scales a scan range. One body showed the earlier fixed-half behaviour and accepted the four menu values.
- **Method:** the note’s contract and a bounded native comparison.
- **Sources:** `docs/features/pen-f/AF_LIMITER.md`.
- **Evidence:** E1 and E3 for the contract and the comparison. E5 only for those two observations on that body. Persistence and general AF performance are open.
- **Verification:** X2 review §4.11.
- **Limits:** popup was camera-only. Addresses are PEN-F.
- **Relation:** T31 and T32 already closed the E147 row contract.
- **Transfer:** ARCHITECTURALLY RELEVANT for counting tables. NOT APPLICABLE for the limiter.
- **Still to verify:** none for AF-ON.
- **Action:** do not port the limiter.

### X2-D13 E-P7 stock controls

- **Project:** JDui/oly_fw_analysis_ep7. https://github.com/JDui/oly_fw_analysis_ep7. `3e6ed11e8205c396c70005a82af02baaf93e06cd`. No repository-wide licence. GPL on the runner. Do not copy.
- **Camera:** E-P7, the builds named in each record.
- **Discovery:** the records separate a tester-confirmed 030 Rec capture, an E3 replay of 032 focus reuse, tester-confirmed 033 flash-drive switching, and individual failure and restore reports. The packaging note gives container base `0x60020020` and an unchanged-container round trip.
- **Method:** those notes. Not one README grade.
- **Sources:** `docs/ep7/PACKAGING_AND_RECOVERY.md`; versioned notes `EXPERIMENTAL_SD_030.md`, `EXPERIMENTAL_SD_032.md`, `EXPERIMENTAL_SD_033.md` (E-P7 1.1, build 1100, body labels `1.1v030` / `1.1v032` / `1.1v033`); failure record `EXPERIMENTAL_SD_005.md` and `BOOT_FAILURE_005.md` (2026-11-01 black screen, then `restore-stock`).
- **Evidence:** as the split above. No blanket E5. Modified-image admission and dead-main recovery are unresolved.
- **Verification:** X2 review §8.1.
- **Limits:** no licence for reuse.
- **Relation:** checksum pass is not recovery. Cross-ref X4-D08, X5-A01.
- **Transfer:** ARCHITECTURALLY RELEVANT for that lesson. NOT APPLICABLE for addresses.
- **Still to verify:** nothing on E147 from this tree.
- **Action:** do not copy.

### X2-D14 OM-5 I stacking notes

- **Project:** przestaw/OM-5-firmware-patches. https://github.com/przestaw/OM-5-firmware-patches. `49a1a37b8f09914c4829540ae0952cc5f9ac8a04`. No LICENSE file.
- **Camera:** OM-5 I 1.2 note. No camera result.
- **Discovery:** distinct bracketing and stacking gates. 69 bounded CPU runs. Overall qualification negative. The populated path stopped at an unimplemented instruction.
- **Method:** the chapter’s assertions. The harness is not in the tree.
- **Sources:** `docs/05-focus-stacking.md` L11–L29 and L79–L94.
- **Evidence:** E3 for the executed assertions. No E5.
- **Verification:** X2 review §4.13.
- **Limits:** the note forbids assuming the addresses on OM-3.
- **Relation:** not AF-ON.
- **Transfer:** NOT APPLICABLE.
- **Still to verify:** none.
- **Action:** do not transfer the addresses.

### X2-D15 db-firmware README claims

- **Project:** azqeurio/om-c-firmware. https://github.com/azqeurio/om-c-firmware. Git `036763267140bb418286d88b6dccb6246d91d7f7`. No licence. Two READMEs.
- **Camera:** the README’s list, including OM-3 1.1 as a claim.
- **Discovery:** button hold, menus, persistence, and Mark II ports are claimed. No mechanism is in the git pin.
- **Method:** read the READMEs. Release text is X4-D11.
- **Sources:** `README.md`, `README.ko.md`.
- **Evidence:** E0.
- **Verification:** X2 review §4.14, confirmed.
- **Limits:** our earlier 0.3.2 study is a different artefact.
- **Relation:** the failed E144 transplant (X2-D02) is a different implementation from this claim.
- **Transfer:** RESEARCH LEAD ONLY. NOT APPLICABLE as a design.
- **Still to verify:** a source archive, if a named feature ever matters. Do not execute the tool.
- **Action:** do not move T33.

### X2-D16 Stock SD filenames

- **Project:** iKenndac/om-1-manual-firmware-install. https://github.com/iKenndac/om-1-manual-firmware-install. `11df6ecf0cb2af97c6d51aded3f5e9c8d9e139cc`. No LICENSE file.
- **Camera:** filename list covers E143, E146, E147, and E144. E148 is absent. The firsthand success is an unnamed body.
- **Discovery:** `E1479999.BIN` is the OM-3 stock name. The author reports a stock update succeeded and that some download links are dead.
- **Method:** the README’s table and the author’s anecdote.
- **Sources:** `README.md`.
- **Evidence:** documentary for the four names. Firsthand only for the unnamed stock update. Not E147 patched recovery. Not E6.
- **Verification:** X2 review §8.1.
- **Limits:** a written procedure is not a patched-firmware recovery proof.
- **Relation:** FEATURE-SPEC already cites the filename table (`INFERRED` from that decision as the reviews used it).
- **Transfer:** ARCHITECTURALLY RELEVANT as the name. NOT APPLICABLE as acceptance.
- **Still to verify:** our own restore drill.
- **Action:** keep the stock name. Do not cite this repo as recovery of a patched E147.

### X2-D17 No AF-ON write-up in the files opened

- **Project:** the X2 pins, files opened.
- **Camera:** E147 where a file is about E147.
- **Discovery:** no transferable implementation of quick move, the position link, the zone editor, or the portrait bypass in the files opened.
- **Method:** the targeted review. Fork subjects support that bounded conclusion only.
- **Sources:** the X2 result’s file list.
- **Evidence:** not a scope-wide absence.
- **Verification:** X2 review §8.4.
- **Limits:** unread branches can still contain a note.
- **Relation:** cross-ref X1-D09, X3-D11, X4-D12.
- **Transfer:** NOT APPLICABLE.
- **Still to verify:** none as a blanket search.
- **Action:** continue the open items.

### X2-D18 Address inventory

- **Project:** the E148 loader, Picture Mode, and settings notes, and the E146 Startrack maps.
- **Camera:** those bodies. Not a substitute E147 map.
- **Discovery:** the cited maps document the addresses they contain. They do not contain the E147 AF-ON sites. Missing categories are limited to the material inspected.
- **Method:** read those files. No byte check against our image.
- **Sources:** the notes named in X2-D01, X2-D03, X2-D04, and the Startrack linker scripts.
- **Evidence:** E1 where an address is written. E0 where the map says “not addressed”.
- **Verification:** X2 review §8.4. xulfr ancestry confirmed in the standalone history is `f77364b`, not every fishcu remote branch.
- **Limits:** do not treat the fishcu `xulfr/*` tips as absorbed.
- **Relation:** comparison list for a later disassembly. Not a v29 session.
- **Transfer:** RESEARCH LEAD ONLY. NOT APPLICABLE as drop-in sites.
- **Still to verify:** a byte check, if a listed address is ever reused.
- **Action:** do not replace an E147 site with an E148 or E146 number.

## X3 — other bodies

### X3-D01 fenykl loader

- **Project:** atx/fenykl. https://github.com/atx/fenykl. `3d676fc60dc9914f3d0954c33279dbf46ba518ac`. MIT, Josef Gajdusek, 2026.
- **Camera:** E-M10 II 1.4.
- **Discovery:** one flash, then a checked SD payload. Thunks, entry hooks, and pointer slots. CPU0 I-cache only.
- **Method:** `sdk/arch/em10ii/loader/`. `hooks.c` `put` writes changed bytes from index 0 upward. It does not write the first byte last.
- **Sources:** `sdk/README.md` lines 19–22 and 40; `sdk/arch/em10ii/hooks.c`.
- **Evidence:** E2 for the implementation. The README’s camera sentences are that project’s report for payload entry, slot use, and CPU0 hook install and removal. Malformed payloads are simulator-only.
- **Verification:** `hooks.c` lines 57–61 re-read here. X3 review §8.1 and §8.2.
- **Limits:** a new body is a new address table.
- **Relation:** not our loader. Cross-ref X4-D03 for the different OMKit store order.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** none on E147.
- **Action:** do not copy the SDK.

### X3-D02 fenykl tab, config, and ghost button

- **Project:** same pin.
- **Camera:** E-M10 II 1.4, pin `3d676fc`. Each grade below is that body and the named date. No separate flashed-image digest is printed for these rows.
- **Discovery:** a native Custom tab and a card config have dated camera reports. Fn3 assignment and press delivery to a pass-through probe are scoped E5 on the dates below. The ghost-function callback is press-only. The generic event layer can observe releases. The five-button table is implemented.
  - **2026-10-23.** `cfg` save to `C:\FENYKL.CF0` and reload after a power cycle. Source: `sdk/README.md` status table.
  - **2026-11-19.** Probe plugin, installed before and after the first MENU: tab and letter row L, kind-5 titles, two option rows. Same day, Fn3: the entry was selectable after Off, the row showed its name, and a press reached the handler and did nothing in the firmware. Fn1, Fn2, REC, and L-Fn had not run. Sources: `sdk/docs/ui.md` (the 2026-11-19 probe sentence) and `sdk/docs/fnfunc.md` lines 3–6.
  - **2026-11-20.** Main plugin tab: sets saved through the picker and kept over a reboot; 41 rows on 6 pages; own icon. Same day, Fn3 still holding `0x3BF` with the tables removed: empty cell, picker on the first entry, the press did nothing, no crash, with and without the plugin on the next boot. Sources: `sdk/README.md` status row and `sdk/docs/ui.md` (the 2026-11-20 library sentence); `sdk/docs/fnfunc.md` lines 113–121.
- **Method:** kind-5 inline labels. Ghost id `0x3BF` falls through as Off, so the firmware still handles the press.
- **Sources:** `sdk/docs/fnfunc.md` lines 3–6 and 89–103.
- **Evidence:** scoped E5 for the 2026-10-23 config reload, the 2026-11-19 probe tab and Fn3 press, and the 2026-11-20 main-plugin tab and the tables-removed Fn3 press. E2 for the five-button table. Not “press and release” at the ghost callback. Not E6.
- **Verification:** those lines, re-read here. X3 review §8.1. X5 review §8.2.
- **Limits:** arrows are excluded. No mode word for a held arrow.
- **Relation:** not T28 and not T33.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** none for the hold.
- **Action:** do not treat the ghost id as a hold implementation.

### X3-D03 fovea settings page

- **Project:** leanderkuehnel0/fovea. https://github.com/leanderkuehnel0/fovea. `0e74bbfea8270d3a4d1074212063e5042d65fb42`. MIT header still names Josef Gajdusek.
- **Camera:** one E-PL3.
- **Discovery:** the stock list slot published 58 sets and 214 updates with zero failures on that camera. A simulator case is named separately.
- **Method:** fenykl’s SDK, Eye-Fi row rather than a new tab.
- **Sources:** `sdk/docs/ui.md` lines 7–10.
- **Evidence:** E5 for that scoped camera result. Simulator separate.
- **Verification:** X3 review §4.3.
- **Limits:** one body, one page.
- **Relation:** not page 27.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** none.
- **Action:** no change.

### X3-D04 E-M5 III rows and store 50

- **Project:** nsud-dev/olympus-firmware-notes. https://github.com/nsud-dev/olympus-firmware-notes. `4adfbf1a0bb749f05bd8cf35649af84ec94c78bc`. Docs CC BY 4.0. Tools MIT.
- **Camera:** one E-M5 III.
- **Discovery:** native rows, power-cycle persistence of a marked block in the unused tail of store 50, and recovery from a boot-loop caused by calling a section that was not ready.
- **Method:** copies of stock menu tables, a getter/setter hook, a string hook. Letter-K has its own emulator notes and its own camera results.
- **Sources:** `docs/features/saved-settings-and-menu-rows.md`.
- **Evidence:** E5 for the rows, the power-cycle, and the boot-loop recovery on that camera. The ready-bit explanation is code, not a second camera.
- **Verification:** X3 review §4.4 and §8.3.
- **Limits:** not `0x5b82`. The ready bit is a question on E147, not a requirement.
- **Relation:** T26’s hazard class. T21 already recorded `0x5b82` retention under the tested Initialize path (`INFERRED` from that decision as the review states it).
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** on E147, only as part of the existing section-10 probe design.
- **Action:** do not make the E-M5 III ready-bit check a mandatory E147 code change.

### X3-D05 E-M5 III loader

- **Project:** same notes pin.
- **Camera:** E-M5 III 1.7 for the loader. OM-5 II sentences are OMKit, secondary in this pin.
- **Discovery:** a `FastEndCb` task waits for section ready bits, skips when OK is held, and uses raised sections 3, 4, and 10 of this image. The note describes OMKit’s sequence separately and does not prove this body uses every OMKit step.
- **Method:** loader in raised section-1 slack. The “first byte last” sentence in the X3 areas file is withdrawn for fenykl. This note’s OMKit paragraph is not fenykl’s `hooks.c`. OMKit’s own order is X4-D03.
- **Sources:** `docs/firmware/patching-techniques.md` lines 121, 518–530, and 544–551.
- **Evidence:** the E-M5 III record covers its own callback, placement, and RAM window. OMKit and camera-stuff are not firsthand in X3.
- **Verification:** X3 review §8.1. camera-stuff’s gap result is now X4-D07.
- **Limits:** does not measure our tail or our updater.
- **Relation:** cross-ref X4-D01, X4-D07.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** section 10 on E147.
- **Action:** do not equate this loader with OMKit.

### X3-D06 E-PM2 load order and freespace

- **Project:** cfu288/EPM2Mod. https://github.com/cfu288/EPM2Mod. `6e5ade9e45dcccefc7f4c80b666a591192142b98`. MIT for tools and docs. Look fits have other terms in NOTICE.md.
- **Camera:** E-PM2. Owner peaking test. Contributor cold-start is relayed.
- **Discovery:** early code must not call a late segment. A freespace PASS means no constant pointer was found. The owner’s peaking test is E5. The emulator boot is E4. `hookcheck.py` is E3 where a result is recorded.
- **Method:** static transfer check, then emulator, then the dated camera log.
- **Sources:** the project notes X3 cited, plus X5-A02 for the bank tail.
- **Evidence:** as the split above. Do not merge the contributor symptom with the inferred load-order cause.
- **Verification:** X3 review §8.1.
- **Limits:** the emulator has no live view, which is why it missed a cold start.
- **Relation:** the freespace limit belongs on any future static “this gap is empty” claim.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** none as an E147 measurement.
- **Action:** do not treat a static PASS as unused space.

### X3-D07 Caduceus E-P7 and the ports

- **Project:** cakelesscoder/caduceus-ep7 `1bda928f9740299937e95f37d3d0cbe38220a360` (Apache-2.0 + NOTICE); hessius/Caduceus-EM10IV `573443b`; RemeraLl1/epl9-lab `cfac45eb` (licence undecided).
- **Camera:** E-P7 1.1; one E-M10 IV for phase-4; E-PL9 emulator-only on main.
- **Discovery:** E-P7 reuses stock editors and card look files. The README’s camera-tested rows support the editor and card-look tests. Minimum-shutter and extra-button rows are release labels. `MIN_SHUTTER.md` records earlier failures and an emulator-only m4. Phase-4 on one E-M10 IV is E5 for the logged section-3 and section-6 steps and the film build, which used a half-press trigger. Boot auto-load needs its own attribution. E-PL9 physical install is open. The volunteer builder is `51f6dd0` on `develop/volunteer-builder-20261112`, named and not checked out.
- **Method:** digest-pinned edits and a stock card update. The shelved plugin loader is X5-A01, not this row’s ceiling.
- **Sources:** the E-P7 README, `docs/MIN_SHUTTER.md`, the hessius log, epl9 `docs/PROJECT-STATUS.md`.
- **Evidence:** scoped as above. Test-source-only claims stay E2 until a result is recorded.
- **Verification:** X3 review §8.1. Optional builder commit applied as a gap, not as a branch checkout.
- **Limits:** none of these is an OM-3 section-10 result. Flashed hashes in the logs are the authors’ package hashes, not workspace hashes of our image.
- **Relation:** cross-ref X4-D08, X4-D09, X5-A01.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** the builder branch only if an E-PL9 install is ever in scope.
- **Action:** do not build an image from these repos.

### X3-D08 cmdada loader

- **Project:** cmdada/em10-fw. https://github.com/cmdada/em10-fw. `6adb3bef36239859ae3fcd94b0dbb7db6de6ffa1`. GPL-3.0. Do not copy.
- **Camera:** E-M10 I, author’s camera for the hardware sentence.
- **Discovery:** `LOAD.TXT` and `.EMP` plugins. The README states the loader and the Homebrew page work on the author’s camera. Patched-image plugin and menu execution in `em10emu` is a separate report.
- **Method:** file I/O only on FILEFGND.
- **Sources:** pinned `README.md`, section “What has run on the camera”.
- **Evidence:** E2 for the loader in tree. Scoped firsthand E5 for that author statement. E4 for the emulator report. Not an E2 ceiling.
- **Verification:** X3 review §8.1.
- **Limits:** GPL blocks a copy into our tree.
- **Relation:** a second, older card-plugin shape. Cross-ref X5-A01.
- **Transfer:** NOT APPLICABLE.
- **Still to verify:** none.
- **Action:** do not copy.

### X3-D09 truepic-harness

- **Project:** Meghnus/oly-truepic-harness. https://github.com/Meghnus/oly-truepic-harness. `6ab5004aa0f373f3b1019c0ccf20d0f3bf8af8ef`. Apache-2.0 + NOTICE.
- **Camera:** none. The shipped profile is a template.
- **Discovery:** an interpreter, a lane, and a difftest. The host method is generic. Body profiles are separate and the E147 profile is empty. README reports firmware-free Python and Rust passes.
- **Method:** mnemonic diff. No menu boot.
- **Sources:** `README.md`.
- **Evidence:** attributed E3 for those component passes. No v29 or AF-ON run.
- **Verification:** X3 review §4.9 and §8.2. The “all tooling is body-bound” claim is withdrawn for this lane.
- **Limits:** does not replace OM-Emu.
- **Relation:** not the harness.
- **Transfer:** RESEARCH LEAD ONLY for the host method.
- **Still to verify:** none until someone fills an E147 profile, which this audit does not do.
- **Action:** keep OM-Emu as the acceptance lab.

### X3-D10 Mark One setting id

- **Project:** superhighfives/mark-one. https://github.com/superhighfives/mark-one. `877e926fd0e6af4a1aab8e30b907f2dadf949831`. MIT, Charlie Gleason, 2026.
- **Camera:** E-M5 I.
- **Discovery:** `0x79` is one AF-target index on a 7×5 grid. The stock setter persists it.
- **Method:** USB settings notes.
- **Sources:** `README.md` and `NOTES.md`, “Objects and settings”.
- **Evidence:** E1 for the id. A webcam E5 label is not upgraded without its own scoped record.
- **Verification:** X3 review §8.1.
- **Limits:** one scalar, not a profile.
- **Relation:** not our zone editor.
- **Transfer:** RESEARCH LEAD ONLY.
- **Still to verify:** none.
- **Action:** do not treat `0x79` as an E147 id.

### X3-D11 No AF-ON profile in the scoped files

- **Project:** the X3 files reviewed. The nsud autofocus chain is E1 and is not an AF-ON target profile.
- **Camera:** the bodies of those files.
- **Discovery:** no independent AF-ON target profile in the scoped files.
- **Method:** the X3 search. Not a repository-wide proof.
- **Sources:** the X3 discoveries’ file list.
- **Evidence:** bounded negative.
- **Verification:** X3 review §8.1.
- **Limits:** unread files can still differ.
- **Relation:** cross-ref X1-D09, X2-D17, X4-D12.
- **Transfer:** NOT APPLICABLE.
- **Still to verify:** none as a global claim.
- **Action:** continue our AF-ON work.

### X3-D12 Other camera reports

- **Project:** thrains0220-byte/ep5-fw-reverse `2f5e6be` (no licence; some probes GPL); Ilia/pen-ep-mods `f988f7b` (MIT); MrJoshMurray/ep1-film-mod `1d2e765` (MIT header names Christopher Fu); dfeldt91-blip/E-M1-Miii `cc06ab9` (no licence); Cribug2022/open-em1m3 `77924dc` (MIT); iampaulc/open-camera-firmware `db6db7d` (MIT, Panasonic).
- **Camera:** one E-P5 for RC2; E-P1 builds Ilia names as tested; E-P1 BODY 1.6–1.9 in Josh Murray’s 2026-12-04 log; E-M1 III badge is E0.
- **Discovery:** each report stays on its own date and build.
  - **E-P5 RC2.** 2026-11-13, one owner-operated body, native Soft Chrome RC2. Recorded candidate-file digest `90a63cd0b191f0d0cfdf344b2129723af07f6969d1d6368b8e2216a2019c1229`. Lamp steady then blinking; a 4608×3456 JPEG `PB130084.JPG`. Source: `docs/rc2-first-trial.json`. That digest is the log’s installed-candidate hash. It was not recomputed, and the note says no live flash dump was obtained.
  - **Ilia E-P1.** README table marks 2.3 (`e-p1-v23`, card LUT files and the peaking row’s lineage), 2.2, 2.1, 2.0 (as BODY 1.H), and 1.5 tested on stock E-P1 1.4. Source: `README.md` lines 12–22. No per-build digest in that table.
  - **Josh Murray film-mod.** 2026-12-04 log, one E-P1, four flashed builds: BODY 1.6 `cb01c505af2217d88c33b1531091273ebd16ee841a120742172565afabcd3845`; BODY 1.7 `7547beba19fec07625524c5f4502392c12485aee05b9ac9788aaa612e184045a`; BODY 1.8 `0a5780610466fb17176756c87ac7c4fd4cc34a356b53cec7b16f6b58c6d1e906`; BODY 1.9 `ae427ef75497b505d158776287158160cdd5627e62d74b075f5dbc20148b96f3` (incremental flash about 37 s, then the stated look checks). Source: `docs/camera-log/2026-12-04-ep1-film-v1.6-to-v1.9.md`. Those are the log’s contemporaneous flashed digests, not a later workspace hash.
  - **no-IBIS.** Start-up only on one body; restore not tried. Pin `3d163eb`.
  - **Dfeldt.** First person: “Custom text at the top of the first menu page — I use mine for name/phone… it survives a factory reset” (`README.md`). That sentence is the scoped claim. The feature list and the factory-reset survival have no dated log in the files read. Pin `cc06ab9`.
  - **open-em1m3.** Hardware badge is E0. Pin `77924dc`.
  - **Panasonic** `iampaulc/open-camera-firmware` is out of Olympus transfer.
- **Method:** read the READMEs and the logs the review named. Digests above are the authors’ recorded flashed or candidate hashes. None was recomputed here.
- **Sources:** `docs/rc2-first-trial.json`; Ilia `README.md` lines 12–22; `docs/camera-log/2026-12-04-ep1-film-v1.6-to-v1.9.md`; dfeldt `README.md` custom-text bullet; the other READMEs named above.
- **Evidence:** scoped firsthand only where the sentence is the author’s and names the date and the build. The E-P5 and BODY 1.6–1.9 digests are recorded installed or candidate hashes, not workspace hashes. Badges are E0. Dfeldt’s feature list beyond the custom-text sentence is not this grade.
- **Verification:** those files, re-read here. X3 review §8.1. X5 review §8.2.
- **Limits:** none moves an E147 design.
- **Relation:** install folklore, not our probe.
- **Transfer:** NOT APPLICABLE.
- **Still to verify:** none for AF-ON.
- **Action:** no design change.

## X4 — second pass

### X4-D01 OMKit is E148 only

- **Project:** necrostaz/omkit. https://github.com/necrostaz/omkit. `cc55893a23cefe05b9b0203cc52c7625a0e51114`. Software Apache-2.0. Docs and data CC BY 4.0.
- **Camera:** OM-5 II, E148 1.1. Not E147.
- **Discovery:** the platform tree and `spec.json` target that body. `gen()` takes a hook site and a name and keeps the E148 model, placement, buffer, and symbols.
- **Method:** one flashed hook and a card payload. The in-image body does not raise a section end.
- **Sources:** `src/stub/platform/om5m2/fw1100/gen.py` lines 11–35, `spec.json`.
- **Evidence:** E1.
- **Verification:** X4 review §4.1, confirmed.
- **Limits:** a variant is another hook site for the same loader, not a second body.
- **Relation:** this is the primary note behind X2-D01. Cross-ref X3-D05.
- **Transfer:** ARCHITECTURALLY RELEVANT. NOT APPLICABLE as an E147 loader.
- **Still to verify:** none before rejecting a port.
- **Action:** do not copy the loader onto E147.

### X4-D02 Where the loader sits

- **Project:** same pin.
- **Camera:** E148 1.1.
- **Discovery:** flashed hook, trampoline, loaded section-2 body, section-9 flag, card payload in a resource DRAM gap. The task masks the ready word with `0x3ff` and compares that to `0x3ff`. OK-held skips the card load.
- **Method:** `omk_task` in `stub.s`. The card entry is E148-specific.
- **Sources:** `src/stub/platform/om5m2/fw1100/stub.s` lines 18–22, `docs/platform/om5m2/fw1100/patch.md` §§2–5.
- **Evidence:** E1. Re-read the mask in this consolidation.
- **Verification:** X4 review §8.1.
- **Limits:** 312-byte in-image body. Not a raised section end.
- **Relation:** agrees with T22 and T23 that loaded tails are the wrong budget (`INFERRED` from those decisions as the reviews state them). Cross-ref X2-D07.
- **Transfer:** ARCHITECTURALLY RELEVANT for the shape. NOT APPLICABLE as a placement.
- **Still to verify:** nothing that would retarget section 10.
- **Action:** do not switch routes.

### X4-D03 Cache and the CPU 0 lock

- **Project:** same pin.
- **Camera:** one OM-5 II on 1.1 for the two named failures.
- **Discovery:** shared-line reboot and a cached write inside the DbgSup window are the maintainer’s camera failures. Data-line size 16 is from maintenance code. The I-cache line size is assumed. The inspected firmware has no runtime I-cache invalidate. `drv_code_jump` writes bytes 1..4, then the opcode, under `drv_lock`. The comment says CPUs 1 and 2 are not stopped. One-line placement does not establish cross-CPU visibility. `omk_hook` does not write the hook site; it creates a task. That flashed hook is a different install from the runtime module writes.
- **Method:** uncached alias for the runtime stores. CPU 0 lock only.
- **Sources:** `src/platform/om5m2/fw1100/drv.c` lines 155–177, `docs/platform/om5m2/hardware.md` §§4–5, `memory.md` §6.
- **Evidence:** E1 for the model. The two failures are the maintainer’s account. Not E6. Not a visibility theorem.
- **Verification:** `drv.c` re-read here. X4 review §8.1.
- **Limits:** the E148 DbgSup end `0x60cbe7ff` is not our window.
- **Relation:** T26 application is a list of questions, not a solved coherency design. Cross-ref X2-D05, X3-D01.
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** on E147, if a probe ever patches code at run time.
- **Action:** do not import the E148 line size or the visibility claim as an E147 rule.

### X4-D04 What was tested

- **Project:** same pin.
- **Camera:** one E148 1.1 body, since 2026-10-30. Installed-image digest recorded in `patch.md` §7, not recomputed and not a later workspace copy: `548098cd3d62a534360bb9a5385e20e0c79f6d2f477f97ad20c92a3f5c8f990c`. File `DCOLYMP\E1489999.BIN`, 24,903,680 bytes.
- **Discovery:** the maintainer’s loader report, a 76-comparison gap check with listed modes excluded, alternate-site emulator runs, a documented stock reinstall, and updater success from the patched base.
- **Method:** `patch.md` §6 separates the bullets. The emulator does not run `FastEndCb`, so those runs hooked the same body on another site.
- **Sources:** `docs/platform/om5m2/fw1100/patch.md` §§6–8, `memory.md` §2, re-read here.
- **Evidence:** scoped E5 for these camera observations on that one body, as the maintainer’s write-up: `core` starts by itself on every full power-on, 1.4–1.7 s after it; without `OMKIT` the camera works as stock; re-installing firmware from the card with OK works; a cancelled quick lever off-on does not start `core` again; light-sleep wake keeps `core` and brings the look and preset back; deep-sleep (auto power off) is a new boot and `core` starts as after a lever power-on; Wi-Fi and USB start paths are not verified. Separate scoped E5: `memory.md` §2, 3.06 MiB pattern compared word by word 76 times during a shooting session, 0 differences. Excluded from that session: Pro Capture, Live ND, high-resolution shot, focus bracketing, Wi-Fi, USB, HDMI, sleep. Externally reported E4 only for the alternate-site loader-body scenarios (good file, no file, bad magic/sum/ABI, wrong lengths, OK held, sections late, card late, tries exhausted, plus model start, shooting, and playback). Those runs are not E4 for `FastEndCb`. Stock return is a procedure: official 1.1 or later from the card with OK held, or the manufacturer’s desktop application, and the card must not contain `OMKIT`. Not E6.
- **Verification:** those sections, re-read here. X4 review §8.1. X5 review §8.2.
- **Limits:** one body, their image.
- **Relation:** practice for a restore card. Not our probe. Cross-ref X2-D02, X5-A03.
- **Transfer:** ARCHITECTURALLY RELEVANT. NOT APPLICABLE as section-10 acceptance.
- **Still to verify:** our own restore, under the owner gate.
- **Action:** do not cite OMKit’s camera as an E147 pass.

### X4-D05 Virtual picture modes

- **Project:** same pin.
- **Camera:** E148 picture-mode screen, same maintainer account.
- **Discovery:** stock editor data is reused. Virtual modes sit over stored Natural. The stock OK path writes setting 2149. The profile hook stops modes 54–59 from reaching that setting.
- **Method:** a column retarget and a profile hook.
- **Sources:** `docs/platform/om5m2/ui.md` §§2–3, `picture-modes.md` §8.
- **Evidence:** E1 for the mechanism. The camera sentence is the named E148 behaviour, not a full menu walk.
- **Verification:** X4 review §8.2.
- **Limits:** not the E147 face table.
- **Relation:** cross-ref X1-D01, X2-D03. Does not supply the T37 title.
- **Transfer:** ARCHITECTURALLY RELEVANT. NOT APPLICABLE as a patch.
- **Still to verify:** T37’s own path.
- **Action:** do not retarget 2149 on E147 from this note.

### X4-D06 Callee-saved frames

- **Project:** nsud-dev/ghidra-mn103. https://github.com/nsud-dev/ghidra-mn103. `3d6713142bc12f981b39a0043013fe727eb60232`. GPL-3.0-or-later. Do not copy.
- **Camera:** none. A processor module.
- **Discovery:** a callee-frame model and a `ptrregs` option that the installed GCC-oriented spec does not declare. Entry context is `noflow` and set at the target.
- **Method:** SLEIGH spec plus `MN103FixCallFrames.java`. The differential file records 4,677 tests, 188 skipped, 4,250 agreements, 239 differences.
- **Sources:** `MN103/data/languages/mn103.slaspec`, `MN103/ghidra_scripts/MN103FixCallFrames.java`, `validation/difftest/result-sim-vs-ghidra.txt`.
- **Evidence:** E2 for the presence of the model. Externally reported E3 for that bounded file. Decode and decompile counts stay maintainer-reported. No E147 comparison.
- **Verification:** the result file’s first line, re-read here. X4 review §8.3.
- **Limits:** correctness on E147 is untested. GPL blocks a file copy into our module.
- **Relation:** decompiler quality, not an AF-ON task.
- **Transfer:** ARCHITECTURALLY RELEVANT. Not ADAPTABLE as a drop-in, and not “limited changes” until someone reimplements and checks E147.
- **Still to verify:** an E147 sample, only if decompiler quality becomes the task.
- **Action:** do not copy the module. Do not change our language spec from this audit.

### X4-D07 Unloaded gap RAM on one OM-3

- **Project:** fernandezk26/camera-stuff. https://github.com/fernandezk26/camera-stuff. `47903fddb08731d8bb662093138de92d15f66743` on `main`. Apache-2.0 + NOTICE. The same observation is in androidfanman/caduceus-om3 `research/NOTES.md`.
- **Camera:** one OM-3, E147 1.1, 2026-11-07, probes GX1 (`0c936df9…`, GUIDES `f7fe50e0…`, v0.21) and GX2 (`3e154b3c…`, GUIDES `5a73b4bb…`, v0.21). GX4 is not this row.
- **Discovery:** RAM in unloaded sections 2–9 was not the file’s `0xff`. Section-2 sums differed across boots and across these two probe builds (`0x987fd2e7` on GX1, `0xa13fc1e6` on GX2). Raising section 6’s end at `0x60045e9c` loaded +4 KiB (GX1, to `0x60f4a800`) and +64 KiB (GX2, to `0x60f59800`). Section 10 was not measured. The notebook’s static boundary matches T26, and it cautions about data at `0x61aad000`. The 2026-11-12 GX4 probe (prefix `6b7ac10f…`, end `0x6103f000`) is only in upstream Caduceus NOTES lines 2955–2978 and is recorded under X1-D02.
- **Method:** the owner’s lab notebook. Not a second camera when the fork and upstream both record it.
- **Sources:** `research/NOTES.md` sections “Space audit” and “Firmware-space probe GX1/GX2”.
- **Evidence:** E5 for those sums and those section-6 extensions on that camera. Not E6. Not a section-10 sample.
- **Verification:** X4 review §4.7, confirmed. This is the measurement X3 had only as a citation.
- **Limits:** the emulator maps the whole image and hides the gap.
- **Relation:** confirms the constraint already attached to the T26 probe. Does not close T26. Cross-ref X1-D02, X3-D05.
- **Transfer:** ARCHITECTURALLY RELEVANT for the probe constraints. NOT APPLICABLE as a section-10 pass.
- **Still to verify:** section 10, DMA, CPU 2, region effect, updater.
- **Action:** do not read stock gap RAM and expect `0xff`. Do not treat the section-6 loads as acceptance.

### X4-D08 E-P7 button column

- **Project:** tadejs/caduceus-om5. https://github.com/tadejs/caduceus-om5. `825f8e62a9650f7802dade669edce5eb882e112c`. Apache-2.0. This pin is E-P7 work.
- **Camera:** E-P7 1.1. Build 0.28b1 for the widened lists. Build b4 (`patches/btn_arrows`: list `[47, 48, 51, 53]` at `0x61242fe8`, 14 bytes off the b1 + aspect_scp base) for the arrow-row observations. No separate flashed digest is printed for b4.
- **Discovery:** stock OK handlers and item metadata already existed. The visible column listed only Fn and REC. The patch expands the list and separately widens the validators.
- **Method:** list pointer plus validator edits.
- **Sources:** `docs/BUTTONS.md` §§4b–4d, `README.md` line 37, re-read here.
- **Evidence:** E1 for the mechanism. Scoped E5 only for these observations. **0.28b1, owner:** the ◉ and Fn rows show the widened lists and work. No arrow entries exist anywhere in the menu. **b4, as §4d explains the camera result:** the row labelled “right” that showed a clock was the down row (sid 51) showing its stock Drive value (3281); the sid-53 row title uses another body’s key icon (“I in a box”); the option that looks like MF/AF is code 15130 (ACCESSORIES), which drives a power-zoom lens and is stock behaviour. The v0.29 changelog is not final-build coverage by itself. **Wheel, only the README row marked Camera-tested:** the stock Colour Profile wheel gains pages Film, Saturation, Hue, Light, and Extras (INFO cycles); it opens on Film; the wheel shows each film’s saturation shape; the wheel follows the page; modified looks are marked `*`. That grade does not extend to any other wheel sentence.
- **Verification:** those sections, re-read here. X4 review §8.2. X5 review §8.2.
- **Limits:** not our chooser title.
- **Relation:** cross-ref X1-D04, X3-D07.
- **Transfer:** ARCHITECTURALLY RELEVANT. NOT APPLICABLE as addresses.
- **Still to verify:** none for T37.
- **Action:** do not copy the validator list.

### X4-D09 Half-press restart and aspect ids

- **Project:** same tadejs pin.
- **Camera:** E-P7. Test 7 for the restart. aspect_fix t1, label 0.28a1, for the aspect observations. Recorded patched digest in `ASPECT.md` §1i, not recomputed: `20e7238ad75d3d8c0b257e4dd74d307d1df5d5f424147f1eeecb0299c5a22f9f`. Restore prefix `963f4dfe…` is named as v0.28’s.
- **Discovery:** a first-half-press restart on Test 7. The section-RAM store is a proposed cause. The aspect remap has bounded verifier outcomes and the t1 camera sentences below. AF Home in the button list is a stock function.
- **Method:** card loader on half-press. The crash note’s section 4 is a plan, not a result.
- **Sources:** `docs/SD_V2_CRASH.md` §§0 and 4–5, `docs/ASPECT.md` §1i “Camera test (t1)”, re-read here.
- **Evidence:** scoped E5 for the Test 7 restart. Scoped E5 for the t1 sentences that state an outcome, on Panorama and Wide: (1) in P, A, S, M, and iAuto, opening the AF target selector, moving to each corner, then OK and back: no crash, grid 11×9; (5) power off and on in Panorama: it comes back in Panorama, and live view, AF, and the selector work straight away; (6) on 4:3, 3:2, and 16:9, selector and AF unchanged. Items (2) single-target AF, C-AF+TR, and face/eye, (3) metering marks, grid (expected still absent), and info labels, and (4) iAuto half-press, a shot, and exposure are listed in the same paragraph without a separate outcome sentence. They are not a pass for every listed AF mode. The composition grid and the SCP/playback labels are marked not fixed. The stale-pointer crash cause stays inferred. The later numbered flash checklist in that file is not these outcomes.
- **Verification:** those sections, re-read here. X4 review §8.2. X5 review §8.2.
- **Limits:** other explanations (event task, gate, file path) stay open in the crash note.
- **Relation:** repeats “probe state stays in owned RAM”. Not the portrait bank and not the hold producer. Cross-ref X5-A01.
- **Transfer:** ARCHITECTURALLY RELEVANT for those two rules. NOT APPLICABLE for the AF behaviour.
- **Still to verify:** the cause, on that body, if anyone resumes it. Not our task.
- **Action:** keep probe state out of section RAM. Do not cite the checklist as an AF-mode pass.

### X4-D10 Resource-only English table

- **Project:** aabramovsky/om5-ii-jp-english-research. https://github.com/aabramovsky/om5-ii-jp-english-research. `2ee2d5964b60f03fede1cb75dfe0e78719856804`. Apache-2.0 + NOTICE.
- **Camera:** one Japanese-market OM-5 II, resource-only r01, 2026-11-26.
- **Discovery:** an eight-byte source/span field in the language descriptor changes four values (`001e4842001c0300` to `00729c4200dc0400`). The owner reports a normal boot and English menus, plus an unspecified partial check. Nine file fingerprints in `data/publication-validation.json` match the pin. That record says 41/41 with exact stock and 39 passes with two skips without stock.
- **Method:** resource 0101 only. No main-firmware patch.
- **Sources:** `docs/design.md` section “Transformation”, `docs/hardware-result.md`, `data/publication-validation.json`.
- **Evidence:** E1 for the field. E5 for the owner’s boot and menu report. Externally reported E3 for the fingerprint-bound unit tests. No E4 artefact in the export. Recovery after a bad resource is unknown. Not E6.
- **Verification:** the JSON re-read here (nine names, the two test counts). X4 review §8.3.
- **Limits:** complete string coverage was not claimed.
- **Relation:** adjacent to T36’s resource question and a different component. Not the face table.
- **Transfer:** RESEARCH LEAD ONLY. NOT APPLICABLE to the chooser title.
- **Still to verify:** none for T37.
- **Action:** do not use this slot for the Position Link title.

### X4-D11 Release notes

- **Project:** azqeurio/om-c-firmware release dump `external/releases/azqeurio__om-c-firmware.json`. No licence. Git tree remains X2-D15.
- **Camera:** whatever each note claims. The 0.4.4 OM-5 port note says simulation and emulator verification and no hardware trial at that release.
- **Discovery:** 21 tag bodies, from `alpha` and `dbv0.1beta` through `dbv0.4.7`, including tags earlier than `dbv0.3.0`. Hold-plus-dial, persistence, UI, and port sentences are E0.
- **Method:** the JSON was read as text. Binaries were not opened and were not run.
- **Sources:** the 21 `tag_name` values, listed in `PROJECT-INDEX.md`. `SOURCE-MANIFEST.md` points at that list and does not repeat it.
- **Evidence:** E0.
- **Verification:** the JSON, read as text. X4 review §8.3. X4’s extraction command is abbreviated; the exact Python is not in that run’s manifest. X5 review §8.5.
- **Limits:** a release note is not a camera proof. The author’s ownership sentence limits which bodies they claim to have.
- **Relation:** does not move T33. Cross-ref X2-D15.
- **Transfer:** RESEARCH LEAD ONLY. NOT APPLICABLE as a design.
- **Still to verify:** a mechanism, only if a named claim becomes a task. Do not execute the binaries.
- **Action:** leave the hold-mode work in v29 R12.

### X4-D12 No open-item change

- **Project:** the X4 pins, files opened, read against the X1–X3 decisions and the accepted corrections.
- **Camera:** as each earlier id states.
- **Discovery:** no second-pass source implements quick move, the position link, the Position Link row and title, codec v4, portrait bank selection, or the hold-mode producer. X1’s raw record said shorten for T37 and targeted verification for T27b and the hardware stage. X3’s raw record said continue for T27b. Those raw verbs are history. The accepted corrections govern, and X4 does not overturn them.
- **Method:** compare the four task-impact files with the four review §8s.
- **Sources:** the X1–X4 `task-impact.md` files and the reviews.
- **Evidence:** the absence is scoped to the files opened.
- **Verification:** X4 review §8.4.
- **Limits:** a later commit can add a feature. The §13 gate is `SOURCE-MANIFEST.md`.
- **Relation:** the consolidated verbs are `ROADMAP-IMPACT.md`.
- **Transfer:** NOT APPLICABLE.
- **Still to verify:** the T37 review, which is our run, not an external source.
- **Action:** do not shorten, close, or replace an AF-ON item on X4’s evidence.

## Additions

### X5-A01 E-P7 first-half-press loader and plugin ABI

- **Project:** cakelesscoder/caduceus-ep7. https://github.com/cakelesscoder/caduceus-ep7. `1bda928f9740299937e95f37d3d0cbe38220a360`. Apache-2.0 + NOTICE. Shelved by the owner on 2026-11-13.
- **Camera:** E-P7 1.1, v0.32.
- **Discovery:** on the first shutter half-press the firmware may load `EP7MOD/PLUGIN.BIN` (34–16384 bytes) into one 16 KB block and call `init` at offset 32. ABI v1’s table is a version word, a wide version string, `prop_get` `0x6005e971`, and a text setter `0x60d4c9df`. The only v1 hook is the Firmware-screen string. Boot does not read the card.
- **Method:** magic `EP7P`, CRC, ABI 1, firmware id, size. `init` returns 0 to accept. The banner records the camera result: loader stage L7 worked; the Shortcut cycle did not (no Fn press reached either hook); the Extras overlay failed (text intermittent and garbled, rear dial broke). The last diag build was not run. Releases set `plugins=False`.
- **Sources:** `docs/PLUGINS.md` §§1–3 and §10, and the banner. Code paths named there: `patches/plugin_loader/`, `tools/plugins/hello/`.
- **Evidence:** scoped E5 for the banner’s loader success (stage L7, diag readout `7/3`, package prefix `9a1a5be1…`) and for the failed Shortcut and overlay work, one E-P7 1.1, v0.32, owner, shelved 2026-11-13. Not E6. Emulator verifiers are the project’s E4 and were not re-run. The body’s “not camera-tested” line is older than the banner and does not cancel it.
- **Verification:** the file, re-read here. X3 review §8.2.
- **Limits:** E-P7 addresses and firmware id. A buggy plugin can crash after the first half-press and cannot boot-loop, per the note. Not independently repeated.
- **Relation:** the experimental loader X3’s framework inventory missed. Cross-ref X3-D07, X4-D09, X3-D08.
- **Transfer:** ARCHITECTURALLY RELEVANT. Not an E147 integration.
- **Still to verify:** nothing on E147. Resume on E-P7 would start from §13 of that file, which is not our roadmap.
- **Action:** record it. Do not port it. Do not copy the sources.

### X5-A02 E-PM2 settings-bank save and card-free reload

- **Project:** cfu288/EPM2Mod. Same pin and licence as X3-D06.
- **Camera:** one E-PM2, 2026-11-17, persistence probe.
- **Discovery:** the unused tail of the EEROM bank was empty (0 nonzero words of 13,420). A look loaded from the card was stored there, saved by the bank-save API (result 0), and applied at the first GUI state of later starts with the file removed from the card. The photo before any menu was black and white. Two starts that went straight to power-off applied it, and no error record appeared.
- **Method:** probe build `debug-log-card-keep`. Record at `0x603FC000`. Save API called from the probe task. Distinct from the later feature build in §9.4 of the same file.
- **Sources:** `experiments/2026-11-17-card-looks/design.md` §9.2.2, and the step-4 row in §9.2.
- **Evidence:** E5 for that owner session and that probe. Not E6. Not an E147 tail.
- **Verification:** §9.2.2 re-read here. X3 review §8.2.
- **Limits:** one camera. Code space and names were still open at that paragraph. Later §9.4 is a different build and is not folded into this grade.
- **Relation:** the settings-bank fact X3’s inventory missed. Same family as X1-D03 and X3-D04, other bodies. Q7 stays (a).
- **Transfer:** ARCHITECTURALLY RELEVANT.
- **Still to verify:** an E147 free tail, only if Q7 (b) is reopened. Not this task.
- **Action:** record it. Do not move the AF-ON profile.

### X5-A03 Same-build E147 feature-pack install

- **Project:** fork Ax72864 of fishcu/oly_fw_analysis, branch `cursor/om3-research-parity-e3ad`, commit `3896683756447dbd6e1700021fb94e8c99c88704` (2026-11-13, yanglinsen). The documents are in the precomputed diff. The fork tree is not a clone. Upstream licence is Apache-2.0 with the GPL runner exception; this commit’s patch sources were not reviewed for a separate grant. Do not copy them.
- **Camera:** one OM-3, public firmware 1.1, build 1100.
- **Discovery:** on 2026-11-04 the operator installed `DCOLYMP/E1479999.BIN` from `generated/om3-sd-install/patched-ring-wifi-shutter-slots123/` (container prefix `1275b0a3…`) by Slot 1 and OK at power-on. The camera booted. Aperture ring, 5 GHz Wi-Fi, and e-shutter sounds 1, 2, and 3 worked. The HSL package (`610e3cdf…`) is recorded as untested on the body. A stock restore tree (`8c133084…`) is staged. Failed-boot recovery was not tested. Tools in that commit do not write the camera; the copy and the key hold are an operator step.
- **Method:** the stock SD firmup path. Not a section-10 raise and not our AF-ON image.
- **Sources:** `docs/boot/om-3/RECOVERY.md` section “Physical verification (2026-11-04)” and `docs/boot/om-3/FLASH_WORKFLOW.md` section “Status (physical)”, as added in `external/gitinfo/fishcu__oly_fw_analysis/fork-Ax72864_cursor_om3-research-parity-e3ad.diff`.
- **Evidence:** scoped E5 for that operator, that one OM-3, build 1100, and the feature-pack container prefix `1275b0a3…` on 2026-11-04. The prefix is the record’s truncated container id, not a recomputed image. The stock-container digest printed in full in the same diff, `8c133084414533159f587bf46bfb4152714c4074312a47c8d8503e33d605696d`, is the staged stock tree’s recorded digest, not the feature pack and not a workspace hash of a card file. Not E6. Not updater acceptance of a section-10 package.
- **Verification:** the diff, read here. X2 review §5 and §8.3.
- **Limits:** single body. Does not replace offline hash gates. Workspace and OI.Share are a different path, per the note. The earlier menu-order experiment regressed and was reverted; the staged feature pack is the reverted order.
- **Relation:** contradicts a blanket “no OM-3 patched-image trial” only for this package. T26’s section-10 unknowns and the project NO-GO stay. Cross-ref X1-D02, X2-D16, X4-D07.
- **Transfer:** ARCHITECTURALLY RELEVANT as a same-build install precedent. NOT APPLICABLE as our package or as a recovery proof.
- **Still to verify:** failed-boot recovery and the section-10 probe, both owner-gated, and neither supplied here.
- **Action:** cite it as precedent for the stock OK path on build 1100. Do not treat it as a closed hardware stage.

### X5-A04 Stock PTP packets on two other bodies

- **Project:** fork RoyKittrell of fishcu/oly_fw_analysis, branch `codex/stock-ptp-hardware-results`, commit `fc339d306f74ee4bca38b82e1ea49e09d77cd012` (2026-11-08). Precomputed diff. Upstream notes stay Apache-2.0. The commit dedicates contributor-held rights in the new writing (`STOCK_EXPOSURE_CAPTURE.md`, the new index row, `provenance/stock-usb-hardware.json`, and `analysis/ptp-stock-hardware.json`) under CC0-1.0. That dedication does not relicense upstream or the repository. Diff lines 780–828.
- **Camera:** unmodified E-M5 III, owner-reported firmware 1.7, MTP. Unmodified E-M1 III, computer-and-camera control icon, on-body firmware not obtained. No E147.
- **Discovery:** E-M5 III rejected ExposureTime (`200A` after an empty data phase) and rejected InitiateCapture (`2005`). E-M1 III returned ExposureTime as little-endian 40 and also rejected InitiateCapture (`2005`). DeviceVersion is a protocol string. No firmware file was hashed. PC RAW enumeration on the E-M1 III was not the tested session.
- **Method:** host logs of a short PTP sequence. No object transfer and no firmware update.
- **Sources:** `docs/protocols/ptp/STOCK_EXPOSURE_CAPTURE.md` and `analysis/ptp-stock-hardware.json` as added in `external/gitinfo/fishcu__oly_fw_analysis/fork-RoyKittrell_codex_stock-ptp-hardware-results.diff`.
- **Evidence:** firsthand for those two sessions and those opcodes. Not E6. Not an E147 result.
- **Verification:** the diff, read here. X2 review optional item, required by the X5 brief.
- **Limits:** two bodies, stock firmware, no AF-ON, no install.
- **Relation:** distinct from X2-D08, which is E147 tethering analysis and Kred’s attributed report. Do not merge the response codes.
- **Transfer:** NOT APPLICABLE.
- **Still to verify:** nothing for the open AF-ON items. A later USB task would start from fishcu’s E147 note, not from these packets.
- **Action:** keep the record so the codes are not quoted as OM-3 behaviour.
