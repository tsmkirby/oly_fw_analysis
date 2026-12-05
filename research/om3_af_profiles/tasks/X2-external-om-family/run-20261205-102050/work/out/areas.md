# X2 priority areas

Each area is the best external evidence in this scope. Discovery ids are in `discoveries.md`.

## A. Custom menus and UI

The fullest current-body account is Caduceus on E148: a Picture Mode row is a family list, a 32-slot resolver, a 40-byte record, a 16-slot widget table, and further key tables. A list entry without a record is not drawn (`X2-D03`). Titles there are descriptors in the row; the string getter is `0x60d52ed5`. That is not our E147 face table, so it does not supply the Position Link chooser title (`X2-D17`).

PEN-F's custom menu is the other complete row contract: 133 × 36-byte rows, and five sites (row, group id list, rules, popup kind, page action) before OK does anything (`X2-D12`). E-P7 stays inside the stock COLOR wheel and curve page (`X2-D13`). om-c claims a wrench-menu row and an on-screen LUT bar, with no tables in the pin (`X2-D15`).

No in-scope project documents our page-27 action record, editor id `0x1E6` / `0x3D70`, or face-key title.

## B. Buttons and input

E-P7 starts a new capture by assigning the existing HDR option to Button Function → Rec, and leaves half-press as focus (`X2-D13`). PEN-F's limiter does not add a button; it rewrites scan limits when setting 448 is read (`X2-D12`). Caduceus steps looks with the trash button and axes with INFO and the dials, inside the Picture Mode screen (`X2-D03`). om-c claims a short press versus hold-plus-dial on a LUT button, with no dispatch description (`X2-D15`).

Nothing documents the E147 held-arrow mode word or `0x610c7fa9` (`X2-D17`). Startrack's hooks are PTP, sleep, and gyro, not the arrow pad (`X2-D10`).

## C. Persistent settings

E148 stores profile values in stock setting ids. Setting 903 must be copied with 111 or a custom mode recalls the wrong profile. E147's recall lists at `0x605f6c7c` already carry that pair; E148's at `0x604daf4c` do not (`X2-D04`). Those descriptors are read during bring-up, before a card loader can run (`X2-D01`). Runtime flags in the loaded image reset the camera; the fix was a heap block (`X2-D02`). PEN-F reuses a dead setting id and then has to clear a rule that forces it Off; power-off survival is still an open question in that note (`X2-D12`).

Our `0x5b82` record and codec v4 are not described anywhere in scope (`X2-D17`). T19's "backups carry UI ids only" is not contradicted or extended.

## D. Extension architecture

Three placement styles show up. Caduceus keeps code inside stock E148 section ends and is moving toward a flashed loader plus a card file; the schema stays flashed (`X2-D01`, `X2-D05`). Fishcu's E147 measurements put V22 in the loaded tails of sections 1, 4, and 9, and treat `ff` outside the load as unproven (`X2-D07`). Startrack puts a few dozen bytes in an early main cave next to loader data, plus a `0x40000000` gyro image and a Linux rootfs (`X2-D10`).

Cached writes into the loaded image are a demonstrated reset on E148 (`X2-D02`). A section end raised flush against another core's memory is a reported reset on other bodies, and E148 has not tried moving its own end word (`X2-D05`). Our section-10 raise is the same class of change, at `0x60045ecb`, and these notes do not close it.

## E. Toolchains

Caduceus builds MN103 assembly with GNU binutils, checks stock hashes before writing, and ships `patch.json` runs plus a Python installer that downloads the official file locally (`projects.md` Caduceus row; `X2-D02` for the on-card hash). Fishcu, since `a61498e`, is Apache-2.0 with a GPL simulator exception, and since `d565cb6` will not merge a flashable patch without a firsthand camera report. Startrack's patcher identifies the body by the whole-file SHA-256, rebuilds SquashFS, and round-trips the container (`X2-D10`). przestaw publishes notes without a rerunnable harness (`X2-D14`). om-c's engine is not in the pin (`X2-D15`).

None of these toolchains was run. None replaces our Ghidra-and-OM-Emu acceptance path.

## F. Emulation

Caduceus's OM-Emu sessions are the strongest UI evidence in scope: row records, custom-mode recall, image-store watches, and the card-loader runners. The project also records that this emulator does not run the E148 section loader, `FastEndCb`, a second CPU, or the image processor, and that it did not predict the early camera failures (`X2-D01`, `X2-D02`). Fishcu's OM-3 probes are bounded native slices of the V22 selectors and the preview ring, with modeled services and no USB (`X2-D08`). They do not boot a menu or an AF button.

No external session covers quick move, the position link, portrait banks, or our cursor editors (`X2-D17`).

## G. Physical-camera verification

Caduceus has the useful hardware record: several E148 boot failures, stock restore from the card (one restore needed a second try after a steady red light), later owner reports that alpha12 and v0.2.0-alpha1 run, and one failed E144 transplant that also restored (`X2-D02`). The "it works" reports do not include a feature checklist or an on-card hash for v0.2.0-alpha1. The v0.4 loader is not flashed.

iKenndac documents the stock OK-at-power-on entry and the filenames for E143, E146, E147, and E144, not E148, and the download links are dead (`X2-D16`). E-P7 documents the same gesture with `E1429999.BIN`, early boot failures, and stock restore, and its packaging note says a checksum is not recovery (`X2-D13`). Startrack and om-c claim camera tests without an in-tree log (`X2-D10`, `X2-D15`). Fishcu's new policy is that emulator success is not a hardware report. None of this is an OM-3 patched-image trial.

## H. Autofocus

The only AF implementation with addresses and a camera note is the PEN-F contrast-scan limiter (`X2-D12`). It scales NEAR toward FAR. It is not a target zone, not AF-ON, and not our button.

OM-3 focus-stacking eligibility is a two-byte static bypass at `0x6090199e` (`X2-D09`). OM-5 I stacking gates are different addresses and were not qualified (`X2-D14`). E148 subject detection is described as dormant and was not traced (`X2-D06`). E-P7's Rec path is designed to keep the current focus (`X2-D13`). Fishcu restored two AF-completion PTP events and says every AF mode is unvalidated (`X2-D08`).

No external project documents E147 AF-ON, half-press versus AF-ON profiles, zone size and position, the AF frame, or AF Home isolation (`X2-D17`).

## I. Anything else of high value

The generation comparison is `X2-D18`. E148 has a real address map for its loader, Picture Mode UI, and setting ids, and almost none of it is our AF menu. E146 has a real address map for startrack's PTP, sleep, TPC, and early cave, and none for menus or AF. The pairs worth a later byte check, because both bodies are named, are the loader end words (E147 `0x60045e9c` cited against E148 `0x600463af` / `0x600463c7`) and the mode-recall lists (E147 `0x605f6c7c` against E148 `0x604daf4c`).

Fishcu's post-October licence change matters if any PEN-F or probe code is ever considered: Apache-2.0 for new original work, GPL-3.0-or-later still on the simulator. om-c, the E-P7 tree, iKenndac, and przestaw do not grant a reuse licence in the pins. `drojilla/oly_fw_snap_focus` is the same commit as fishcu `main` and was skipped. `tsmkirby/*` is our AF research and was not used as external evidence.

## Extra question — OM-1 II and OM-5 II mechanisms with addresses

**OM-5 II (E148 1.1).** Documented with addresses: section loader and section 6/7 ranges, end selector (moving it is explicitly not done), DbgSup write window, `FastEndCb`, Picture Mode row tables, string getter, settings 111/903/1710/2228 and their boot-time reads, custom-mode copy sites, capture properties `0x948` and `0xf6b`, card-load buffer (`X2-D01`, `X2-D03`, `X2-D04`, `X2-D05`). Not documented with addresses: AF-ON, AF area and position, Subject Detect entry, S-AF/C-AF, AF Home, AF display, quick move, portrait banks, chooser titles, cursor editors (`X2-D06`, `X2-D17`, `X2-D18`).

**OM-1 II (1.3).** Documented with addresses: main-firmware PTP, TPC, sleep, and the early cave in `camera/models/om1ii/main.ld`, the gyro image in `gyro.ld`, and a Linux old-to-new constant table (`X2-D10`, `X2-D11`). Install filename only for the SD update (`X2-D16`). Not documented with addresses: menus, settings schema, loaders, section ends, or any AF mechanism. The OM-1 II capture routine mentioned in the OM-3 tethering note is identified by a four-operand difference inside E147, not by E146 addresses (`X2-D08`).

**Against our E147 addresses.** Same stated analysis base `0x60021020` on E147 and E148. Our table `0x60029b28` and selector `0x60045e6c` are not E148's `0x600463af`. Our section-10 immediate `0x60045ecb` is not E148's section-1 immediate `0x600463c7`. Caduceus says most UI sites differ. Nothing in either Mark II map can be dropped onto the AF-ON hooks without a separate byte check, and this task did not do that check (`X2-D18`).
