# X3 discoveries

Evidence levels are the brief's E0–E6 and apply to the external claim. They are not our OM-3 status. Transfer classes use camera, firmware, component, and data layout. A shared MN103 family is not a reason.

Nothing below was built or executed. "E5" means the repository contains the author's firsthand camera report, with the scope named. It is not an independent repeat (not E6), and it is not our observation.

## X3-D01 — fenykl: one flash, then a checked SD payload

- Project and path: `atx/fenykl@3d676fc60dc9914f3d0954c33279dbf46ba518ac:sdk/README.md#L1` and `#L366`
- Camera and firmware: OM-D E-M10 Mark II, body 1.4.
- What was found: a flashed loader (`em10ii/fenykl-loader`) and a C payload `FENYKL.BIN` (magic `FNL2`, model field `E-M10II`) loaded into a fixed RAM window `0x60DA5000`–`0x60E0C000`.
- How it works: the loader hooks the end of startup task Usr3 and starts task `FENYKL` only on a power-switch boot or a relay boot without USB (`sdk/README.md#L680`). The payload is checked (size, sum, model) before entry. Plugins are GCC mn10300; every firmware call goes through a generated thunk because the firmware uses the Panasonic ABI (`sdk/README.md#L600`). A hook is a five-byte jump at a function entry plus a trampoline of the relocated entry instructions (`sdk/README.md#L367`). Slots replace one function-pointer word for `calls` callbacks (`sdk/README.md#L499`). Install masks CPU0 interrupts, writes through the uncached alias, and invalidates CPU0 I-cache only. CPU1 and CPU2 I-caches are not invalidated; a one-word aligned store is the path used when another core may be fetching (`sdk/README.md#L421`).
- Source: `sdk/arch/em10ii/loader/`, `sdk/arch/em10ii/hooks.c`, `sdk/arch/em10ii/firmware.toml`, `py/fenykl/fwapi.py`, `py/fenykl/plugin.py`.
- Evidence: E2 for the SDK (the C and the build are in the tree). E3 claimed for the GDB simulator tests (`sdk/README.md#L791`); not re-run here. E5 for the loader running `main` on the camera, and for hook install/remove on CPU0, as the status table states (`sdk/README.md#L19`, `#L40`). Scope: that body and those rows. A bad payload is removed by deleting `FENYKL.BIN`; the card updater runs before the loader (`README.md#L128`).
- Limitations: the payload must not write flash, EEPROM, or the camera's setting structures (`sdk/README.md#L619`). The RAM window, task names, and every `firmware.toml` address are E-M10 II. Adding a camera is a new `sdk/arch/<camera>/` (`sdk/README.md#L766`). The README says the code is largely LLM-produced.
- Relation to our research: partial overlap with T4/T26 packaging and with the SD install route. Different from our in-image hooks: their feature code is not in the flashed sections after the first loader flash.
- Transfer class: ARCHITECTURALLY RELEVANT. The split (tiny flashed loader, checked card payload, ABI thunks, uncached hook writes, per-camera address table) is the shape. The E-M10 II window `0x60DA5000` and Usr3 hook are not OM-3 E147 sites.
- Verification still needed: none on E-M10 II for this audit. An OM-3 port would need its own free RAM window, startup task, and ABI check against E147.
- Recommended action: keep as the reference design for a card payload. Do not copy the E-M10 II tables into the AF-ON image.

## X3-D02 — fenykl: native Custom tab, card config, ghost button function

- Project and path: `atx/fenykl@3d676fc60dc9914f3d0954c33279dbf46ba518ac:sdk/docs/ui.md#L11`, `sdk/docs/config.md#L59`, `sdk/docs/fnfunc.md#L11`, `sdk/docs/event.md#L11`
- Camera and firmware: E-M10 II 1.4.
- What was found: three separate layers. Settings live in two card files. A native menu tab edits them. A ghost button-function id calls a plugin on press.
- How it works:
  - Config (`sdk/docs/config.md#L59`): `C:\FENYKL.CF0` and `CF1`, text lines, CRC-32, sequence number. The higher valid sequence wins. A torn write leaves the other slot. Unknown names are carried so a different build does not drop them. A saver task writes two seconds after the last change. This is not the camera's settings image. Power-off save of camera settings is deliberately avoided (`sdk/README.md#L619`).
  - Menu (`sdk/docs/ui.md#L86`): no code patch. The library borrows tab id `0x8F1` (an Accessory Port tab this body does not show), copies letter lists, row-id lists, and config records, and points the stock counts at the copies. Option rows reuse the stock Warning Level picker, with the picker's `+0x48` handler calling `fenykl_cfg_set`. Row ids `0xF40` upward are fresh. Install must happen before the first MENU of the boot, because the page actuator copies the open records once (`sdk/docs/ui.md#L130`). Kind-5 labels are inline ASCII.
  - Buttons (`sdk/docs/fnfunc.md#L17`): function id `0x3BF` is appended to the store lists and label tables of Fn1, Fn2, Fn3, REC, and L-Fn. The id is already in the mode rules wherever Preview is, and it is absent from the button-dispatch table, so the firmware treats it as Off. The event layer hooks `appevent_post` and listens for press `0x0200cccc` (`sdk/docs/event.md#L13`, `sdk/docs/fnfunc.md#L89`). One ghost id, so one plugin function per boot. Arrow buttons are not covered.
- Source: `sdk/lib/ui.c`, `sdk/lib/ui_em10ii.c`, `sdk/lib/cfg.c`, `sdk/lib/fnfunc_em10ii.c`, `sdk/lib/event.c`.
- Evidence: E5 for the tab (2026-11-20: sets saved and kept over a reboot; 41 rows; own icon) in `sdk/docs/ui.md#L157` and the status row `sdk/README.md#L26`. E5 for cfg save and reload (2026-10-23) in that same status row. E5 for Fn3's entry and a press that reached a probe (2026-11-19) in `sdk/docs/fnfunc.md#L3`; Fn1, Fn2, REC, and L-Fn are not claimed on the camera. E3 claimed for the simulator programs named in those docs.
- Limitations: INT options are refused by the tab (the borrowed picker is too small). The assignment of `0x3BF` is a real stored setting and survives a boot without the plugin (`sdk/docs/fnfunc.md#L113`). Handlers run on the posting task and must not do file I/O (`sdk/docs/event.md#L82`).
- Relation to our research: partial. Our page-27 row, binding array, and face table are a different menu generation (T31–T37). Their commit/cancel is the stock picker (OK sets, MENU leaves). Their button layer is a new function id, not a change to AF-ON's press/release handlers. Their persistence is a card file, which does not answer Q7's in-camera store.
- Transfer class: ARCHITECTURALLY RELEVANT. Borrowing an unused tab id, copying the tables the menu already indexes, and reusing a stock picker is the same class of idea as our donor-row work, on E-M10 II tables. It does not remove the need for the OM-3 face key or the `0x3D70` editor id.
- Verification still needed: nothing for the audit. A port would re-measure every stock word on E147.
- Recommended action: use the tab and the picker-reuse notes when comparing menu designs. Keep AF-ON persistence on the path already chosen (`0x5b82` / codec v4). Do not switch it to a card file.

## X3-D03 — fovea: fenykl's SDK with an Eye-Fi settings page

- Project and path: `leanderkuehnel0/fovea@0e74bbfea8270d3a4d1074212063e5042d65fb42:README.md#L4` and `sdk/docs/ui.md#L16`
- Camera and firmware: E-PL3 1.6 primary; E-M10 II 1.4 partial.
- What was found: a rename of fenykl (`FOVEA.BIN`, `FOVEA.CF0`/`CF1`) whose settings UI takes over the Eye-Fi row instead of adding tab L.
- How it works: OK or RIGHT on the last row of Custom tab J opens one scrolling list. The plugin publishes a `0x2D8`-byte slot with `fw_gui_data_set(&slot, 0xF, 0x2D8, 1)`. Titles are borrowed language ids, pointed at UTF-16 copies of the option labels and restored on the way out (`sdk/docs/ui.md#L33`). At most 20 options. The E-M10 II page uses the Eye-Fi row of tab K (`sdk/docs/ui.md#L129`). Film looks are the new plugin work; the loader and cfg file are fenykl's.
- Source: `sdk/lib/ui.c`, `sdk/lib/ui_epl3.c`, `sdk/projects/main/`.
- Evidence: E5 on the E-PL3 for the page drawing slot `0xF` and for 58 sets / 214 publishes / 0 failures (`sdk/docs/ui.md#L7`). E3 claimed for `tests/test_sim.py`. E-M10 II UI in fovea is simulator plus a shorter camera note in that section.
- Limitations: Eye-Fi cannot be configured while it runs (`README.md#L127`). The `LICENSE` copyright is still Josef Gajdusek's.
- Relation to our research: different. We add a row; fovea replaces an existing row's screen. Same card-file settings as X3-D02.
- Transfer class: ARCHITECTURALLY RELEVANT for "publish a stock list slot and borrow string ids". NOT a source of OM-3 menu ids.
- Verification still needed: none here.
- Recommended action: cite beside fenykl as the second menu injection in the same SDK. Do not merge the two trees.

## X3-D04 — E-M5 III: native rows and the unused tail of store 50

- Project and path: `nsud-dev/olympus-firmware-notes@4adfbf1a0bb749f05bd8cf35649af84ec94c78bc:docs/features/saved-settings-and-menu-rows.md#L11`
- Camera and firmware: E-M5 Mark III firmware 1.7. Store-50 live image `0x623d1000`, length `0x40000` (`saved-settings-and-menu-rows.md#L207`).
- What was found: new menu rows and a new page that the stock menu draws, with values stored in an unused tail of the camera's own settings image so the stock power-off save keeps them.
- How it works: the tail block starts at image `+0x39f00` with marker `MOD\x01` (`saved-settings-and-menu-rows.md#L38`). New setting ids 16000–16002 are intercepted by a short getter/setter hook; every other id runs stock (`#L78`). String ids 4000–4015 are answered by a string-lookup hook (`#L81`). The page is extra copies of tab, page, controller, and value-list tables, with the stock counts and pointers moved (`#L69`). A Custom Menu letter K uses letter id 3293, which the firmware already knows and does not show (`#L121`). The letter needs a controller-init entry or the cursor opens on the last row (`#L156`). Code sits in free space after section 3, with the section-3 end constant raised. Getter/setter hooks in section 2 go through a guard that tests section 3's ready bit (`#L102`). An earlier placement after section 7, called from section 2, boot-looped because the loader's access monitor faults on a section that is not ready yet (`#L97`).
- Source: the notes page above; addresses also in `docs/firmware/patching-techniques.md#L581`. The notes do not include the patch bytes.
- Evidence: E5 for the Live ND rows and the power-cycle of those three bytes, one camera, one owner (`saved-settings-and-menu-rows.md#L17`). E5 for the boot-loop and the card recovery of the bad placement (`#L97`). E4 for letter K in om-emu, and E5 that extending the letter-cell picture lists made MENU reset the camera (`#L141`). The credit line says the tail idea follows Caduceus E-P7 and OM-3 (`docs/features/card-mods.md#L85`).
- Limitations: a battery pull loses changes since the last save. A settings reset does not clear the tail; the marker and range checks cover that. Inserting a record into the store's packed list would shift every later record, so they refused that (`saved-settings-and-menu-rows.md#L54`). E-M5 II is described as the same key-table design with a different store (`#L185`). E-M5 I needs a re-port (`#L190`).
- Relation to our research: partial against Q7 / T10 / T15. We already pack the AF-ON profile into unnamed `0x5b82` cells with codec v4. Their method is the other persistent place: the tail of the big settings image, plus new setting ids. Same class of string hook as T36's private string ids. It does not touch the chooser face table T37 measured. The boot-loop is the same class of hazard as a section-10 hook that runs before that section is ready (T26).
- Transfer class: ARCHITECTURALLY RELEVANT. Ten sections and load base `0x60021020` match the generation our image uses. The tail offset `+0x39f00`, RAM `0x623d1000`, letter id 3293, and setting ids 16000 are E-M5 III 1.7. They are not OM-3 addresses, and this audit did not measure an unused tail in the E147 store.
- Verification still needed: on E147, whether a settings-image tail exists and is unread, and whether the menu getter runs before section 10 is ready. That is a separate measurement from T10's `0x5b82` codec.
- Recommended action: do not replace the `0x5b82` codec with this tail. Do carry the ready-bit guard into any section-10 probe. If a later task looks for more persistent bytes, measure the E147 settings image before assuming the E-M5 III tail layout.

## X3-D05 — E-M5 III card loader and raised section ends

- Project and path: `nsud-dev/olympus-firmware-notes@4adfbf1a0bb749f05bd8cf35649af84ec94c78bc:docs/firmware/patching-techniques.md#L513` and `#L96`
- Camera and firmware: E-M5 III 1.7. The same page records an OM-5 II row attributed to OMKit, and an OM-3 row attributed to camera-stuff.
- What was found: flash a loader once; later features are files loaded into RAM after every section is ready. Separately, raising a section's end constant makes the slack after that section load.
- How it works: one 5-byte hook on `FastEndCb` at `0x6019c68c` creates a low-priority task (`patching-techniques.md#L587`). The task waits for every section ready bit, skips when OK is held, checks magic/length/sum/version, and copies into `0x61500000`–`0x61a00000`. Hooks installed by the loaded core are 5-byte jumps inside one 16-byte line, written through the uncached alias, first byte last (`#L527`). The loader itself sits in section-1 slack at `0x6022d800`, with the section-1 end raised to `0x6022e800` (`#L588`). The on/off table is store-50 tail `+0x39e00`. The notes say sections 3, 4, and 10 were raised and used on the camera, and the section-0 tail holds guards (`#L121`). Writing patch state through the cached address of the loaded image is described as a reset on other bodies (`#L111`).
- Source: `docs/firmware/patching-techniques.md`, `docs/features/card-mods.md`.
- Evidence: E5 for the E-M5 III loader with letter K, running since 2026-11-22 (`patching-techniques.md#L551`, `card-mods.md#L80`). E4 also claimed (om-emu). E5 attributed to OMKit for an OM-5 II loader since 2026-10-30; that repo is not in this workspace, so that row stays their citation (E0 from our side until the OMKit tree is read). E5 attributed to camera-stuff for an OM-3 1.1 section-6 end raised by 4 KB and 64 KB (`#L122`); also not cloned here. E1 for the statement that unloaded OM-3 gaps held leftover data rather than the file's `0xff` (`#L109`), again camera-stuff's report.
- Limitations: code that must run before the loader (boot guards, what the boot copies) has to stay in the flashed image (`#L533`). Quick power-off keeps the loaded code; auto power-off is a new boot. The notes are not a downloadable loader.
- Relation to our research: partial with T26 (raise a section end into slack) and with the SD install plan. Our T26 route is specifically section 10's end on E147, kept below `0x61aad000`, with DMA/CPU2 readers and the updater pre-check still open. Their section-10 use is on E-M5 III, not a measurement of our tail. The OM-3 leftover-data sentence is a warning about RAM in an unloaded gap, which is a different claim from "the file bytes in the gap are `0xff`".
- Transfer class: ARCHITECTURALLY RELEVANT for the ready-bit rule and the uncached hook write. The addresses are E-M5 III. The OM-3 sentences are RESEARCH LEAD ONLY until the camera-stuff notes are in the tree.
- Verification still needed: read OMKit and the camera-stuff OM-3 notes if those claims are to move our packaging. On our image, the T26 unknowns stay ours to measure.
- Recommended action: import the guard rule into the section-10 probe design. Do not treat their E-M5 III section-10 success as closing T26.

## X3-D06 — E-PM2: load order, and a checker that only sees constants

- Project and path: `cfu288/EPM2Mod@6e5ade9e45dcccefc7f4c80b666a591192142b98:docs/dev/load-order.md#L71` and `docs/reference/code-space-map.md#L6`
- Camera and firmware: E-PM2. Block 0 runtime `0x7E421020` + file offset. Segments are copied by reset code, the boot task, Usr1, and Usr2. Usr1 does not run on the OK-held update path (`load-order.md#L67`).
- What was found: a written rule for which hooks may target late-loaded code, plus a static freespace checker, plus camera logs of features that broke that rule.
- How it works: early-loaded code may call late-loaded code only when that path cannot run before the copy, or when the routine is moved into early space (`load-order.md#L78`). `tools/freespace.py` fails a spec that writes outside usable areas. The map's own limit: a PASS means no constant pointer was found, not that the bytes are unused (`code-space-map.md#L6`). `emulator/hookcheck.py` fails new constant transfers from early bytes to late code. The emulator has no live view, so it missed a cold-start crash that a contributor's camera showed (`load-order.md#L105`).
- Source: `docs/dev/load-order.md`, `docs/reference/code-space-map.md`, `docs/camera-log/2026-11-21-peaking-mf.md`, `docs/guide/focus-peaking.md`.
- Evidence: E1 for the segment table (derived from copy sites). E4 for boot-test and hookcheck as they describe them; not re-run. E5 for focus peaking on the owner's camera (2026-11-21 log: lines in MF, gone at half-press, photo clean) and for the cold-start restart of `peaking-mf` on a contributor's body. E5 does not extend to snap focus, which the README keeps experimental.
- Limitations: TruePic VI addresses. Film-look numbers are CC BY-SA or otherwise carved out in `NOTICE.md`. The checker cannot see computed pointers.
- Relation to our research: partial with T22/T23/T26. Our section loader also copies up to an end word and skips gaps. Their "early code must not land in late space" and "the emulator will not show a race it does not model" match the class of bug our boot-order work already treats as open until camera evidence.
- Transfer class: ARCHITECTURALLY RELEVANT as a method. NOT APPLICABLE as code: E-PM2 segment addresses are a different map from E147's ten sections.
- Verification still needed: none on the E-PM2 for our AF-ON image.
- Recommended action: keep the constant-pointer limit in mind when a freespace script says a gap is unused. Do not port E-PM2 patches.

## X3-D07 — Caduceus E-P7 and the ports: stock editors, card look files

- Project and path: `cakelesscoder/caduceus-ep7@1bda928f9740299937e95f37d3d0cbe38220a360:README.md#L5`, `#L75`, `#L165`
- Camera and firmware: E-P7 1.1 for the bytes. Ports in this scope: E-M10 IV 1.1 (hessius), E-M5 II 4.1 (yogihybo), E-M10 I 1.4 (Meghnus), E-P7 subset (phocean). E-PL9 lab is an adaptation that has not been camera-tested.
- What was found: the E-P7 mod does not add a plugin ABI. It patches the stock image, reuses the colour-profile wheel (INFO cycles pages), stores the look library and the four slots as `EP7MOD/LOOKS.BIN` and `BUNDLES.BIN` on the card, and extends stock button-function lists. Half-press loads the card files; boot does not (`README.md#L171`). A Custom Menu D1 row exposes a hidden minimum shutter (`README.md#L75`). Arrow keys gain Button Function choices (`README.md#L77`).
- How the ports differ: hessius loads `LOOKS.BIN` on boot from `EM10MOD/` and logged section-6 tail code at `0x6121bf00` and a section-3 tail half-press trampoline at `0x605b1900` on one E-M10 IV (`hessius/Caduceus-EM10IV@573443b1f68dfe1b3f07bff5376cb4a5791e3bb9:port/docs/test_logs/phase4_hardware.md#L35`). yogihybo uses the E-M5 II Color Creator dial and says no new menus are added (`yogihybo/Olympus-EM5ii-Firmware@a0d002e9e343cb5889cf18632bc4fc1272f081ff:README.md#L33`). Meghnus puts a 12-sector wheel in Color Creator at the ART position of the E-M10 I and says the recipe is kept after power-off (`Meghnus/om10mi-mods@c1f31d44bd5fc4b8e468ea0fa0d266d776ffd33d:README.md#L79`). phocean lengthens button lists and changes the profile lever, daily on one E-P7 (`phocean/omsystem-ep7@d3e43f7d8da23eb789f8aaf2cb7291f71c44834a:README.md#L16`).
- Source: those READMEs, `caduceus-ep7` `patches/` and `caduceus.py` (not executed), hessius `port/docs/test_logs/phase4_hardware.md`.
- Evidence: E5 as each author's camera statement, scopes as follows. E-P7: README "camera-tested" rows and a stated SD restore, not a log file read line-by-line here. E-M10 IV: the phase-4 table with sha256 per step, including stock restore and a film JPEG with ORF untouched (`phase4_hardware.md#L13`). The combined ART+Color Creator line is a user report dated 2026-12-05 (`#L25`). E-M5 II: README statement that each feature was flashed before the next. E-M10 I: README "tested on a single camera". E-PL9: the lab README says physical install is not established (`RemeraLl1/epl9-lab@cfac45eb2d2b660169b6a955524d1913cf3b2c5a:README.md#L12`), so that port is E2 at most for the builder on the pinned tree. hessius also reports that an E-PL9 refused official stock via OK+Power (`phase4_hardware.md#L32`); that is one project's note about a different body.
- Limitations: Apache-2.0 plus NOTICE. Look data in om10mi-mods is CC BY-NC-SA. None of these edit an AF target record. Button-function extensions are longer stock lists, not a hold-mode producer.
- Relation to our research: partial with T36/T37 only at the level of "custom labels on a stock editor". The E-P7 wheel is the stock colour editor. Our chooser title comes from the face table (T37), which these ports do not document. Card look files are a different persistence problem from the AF-ON profile. hessius's section-tail steps are the same technique class as T26, on E140.
- Transfer class: ARCHITECTURALLY RELEVANT for "reuse a stock editor and keep bulk data on the card" and for "a section tail can execute on a TruePic VIII body" (E-M10 IV log). NOT APPLICABLE as patches: E-P7, E140, E-M5 II, and E-M10 I images are not E147.
- Verification still needed: the OM-3 Caduceus port is another task's scope. This audit does not re-check those E147 hooks.
- Recommended action: when the section-10 probe is designed, read hessius steps 3 and 5 as a sibling-body example of tail code that was flashed in small stages with a restore file between them. Do not import Caduceus look code into the AF-ON build.

## X3-D08 — E-M10 I plugin loader (GPL)

- Project and path: `cmdada/em10-fw@6adb3bef36239859ae3fcd94b0dbb7db6de6ffa1:plugins/loader/loader.c#L1` and `README.md#L24`
- Camera and firmware: E-M10 Mark I 1.4, block 0 at `0x7D991020`. The README says `c_start` copies sections from a table and skips `0xFF` padding unless a `load-padding` patch extends the descriptor (`README.md#L26`).
- What was found: a loader patched into block 0 reads `C:\PLUGINS\LOAD.TXT`, loads up to six `.EMP` files (`EMP1` header) into an arena the comment calls unused `0xFF` padding, and shows settings on Setup > Homebrew.
- How it works: file I/O runs only in task FILEFGND; GUI and capture hooks set flags (`loader.c#L5`). The arena is filled through the uncached view (`loader.c#L33`). Plugins are freestanding mn10300 GCC (`plugins/Makefile#L8`). The Homebrew page is a stock component whose vtable is given as `0x7e4d899c` (`loader.c#L42`).
- Source: `plugins/loader/loader.c`, `plugins/Makefile`, `README.md`.
- Evidence: E2 for the loader source. The README describes `em10emu` booting the stock image to the GUI (E4 as their claim; not run here). No camera-flash log was in the files read, so there is no E5 for this loader from this audit.
- Limitations: GPL-3.0. One firmware image. The padding-skip fact is why a gap in the file is not automatically code space, which agrees with the class of T26's "the loader end word decides what is copied".
- Relation to our research: partial with the card-payload idea (X3-D01, X3-D05) and with T26's copy limit. Different UI (a Setup page on the Mark I).
- Transfer class: ARCHITECTURALLY RELEVANT as a third loader shape. NOT APPLICABLE as source, both because the addresses are Mark I and because the licence is GPL-3.0.
- Verification still needed: none for AF-ON.
- Recommended action: do not copy. If a card loader is ever designed for E147, prefer the MIT notes in fenykl and the CC BY description in nsud, and re-measure the gap.

## X3-D09 — a body-profiled MN103 interpreter that does not replace om-emu

- Project and path: `Meghnus/oly-truepic-harness@6ab5004aa0f373f3b1019c0ccf20d0f3bf8af8ef:README.md#L1`
- Camera and firmware: none shipped. E-M10 I is the body they developed on. OM-3 is listed as "confirmed, main core only" from a community note, which is E0 for our image.
- What was found: a mnemonic interpreter, a parallel stage lane with an I/O audit, and a lock-step difftest between Python and Rust. Profiles are JSON the user fills. Examples and unit tests are specified to run with no firmware present.
- How it works: `ofh/emu/pyemu.py` interprets MN10300/AM33. It does not claim to boot a menu, a button task, or a settings store. The lane and difftest are the parts they say still apply if a body is not MN103 (`README.md#L57`).
- Source: `ofh/`, `docs/COMPATIBILITY.md` (named, not fully read), `examples/`.
- Evidence: E2 for the toolkit in the tree. E3 is what their unittest command would be; it was not run (the brief forbids executing external tests).
- Limitations: empty profile template. No OM-3 addresses. Apache-2.0.
- Relation to our research: different from T30's v29 harness, which drives om-emu's E147 lab, menus, and the AF-ON hooks. This harness does not know page 27, the face table, or hold mode.
- Transfer class: RESEARCH LEAD ONLY for an extra CPU-level diff. NOT a replacement for om-emu on E147.
- Verification still needed: none before rejecting it as the v29 vehicle.
- Recommended action: leave v29 on om-emu. Do not add this interpreter to the acceptance path.

## X3-D10 — E-M5 I settings over USB, including one AF-target id

- Project and path: `superhighfives/mark-one@877e926fd0e6af4a1aab8e30b907f2dadf949831:README.md#L111`
- Camera and firmware: E-M5 Mark I firmware 2.3.
- What was found: after a `usb-tools` patch, host commands call `setSetting` (`0x7ead1020`) and `getSetting` (`0x7ead08aa`) on the object at `*(0x602b2598)`. The README's table includes AF target `0x79` (values 1–35, a 7×5 grid) and face priority `0x172`. Values set this way are saved when the camera is switched off (`README.md#L122`).
- How it works: the patch adds USB opcodes that peek, poke, and call. The webcam patch adds a frame list and card-free recording. Stock menus stay in place (`README.md#L37`).
- Source: `README.md`, `scripts/ptp.py` (not run), `asm/`.
- Evidence: E2 for the scripts and the id table. E5 is the product claim that the webcam path works; the setting table is "known IDs" with a pointer to `NOTES.md`, which was not read in full. Treat each id as E1 (documented from their reverse engineering) unless `NOTES.md` is cited per id later. This audit did not open the camera.
- Limitations: nsud says the E-M5 I has no `MODE_*` key table and no Rhapsody framework (`saved-settings-and-menu-rows.md#L190`). A single AF-target id is the stock point index, not a second profile for AF-ON. MIT.
- Relation to our research: different from T5/T6 (two profiles, press and release) and from T10 (a packed record). Useful only as a reminder that some bodies persist by calling the stock setter.
- Transfer class: NOT APPLICABLE to the OM-3 AF-ON record. RESEARCH LEAD ONLY for "stock setters persist at power-off" on that 2012 body.
- Verification still needed: none on E147.
- Recommended action: do not map `0x79` onto any OM-3 cell.

## X3-D11 — no scoped project implements an independent AF-ON target profile

- Project and path: `nsud-dev/olympus-firmware-notes@4adfbf1a0bb749f05bd8cf35649af84ec94c78bc:docs/features/autofocus.md#L7`, read against the READMEs of the other scoped repos.
- Camera and firmware: the AF page is OM-5 II firmware, with notes on stock E-M5 III. The page says it is static only (`autofocus.md#L16`).
- What was found: a chain from the shooting sequence through an AF sequencer and a focus task, phase and contrast, C-AF prediction, and a chooser that writes one AF point record from subject detection, touch, face, tracker, or the normal AF area (`autofocus.md#L62`). Nothing in that page, and nothing in the scoped READMEs, describes a second saved AF zone for AF-ON that is independent of half-press, with its own size and position.
- What the other repos do instead: focus peaking (EPM2Mod, fenykl, Ilia), pre-capture on half-press (fenykl), spot metering at the AF point (EPM2Mod), focus stacking with any lens (nsud, dfeldt, open-em1m3), a single AF-target setting id (mark-one), snap focus as an experimental preset distance (EPM2Mod README). Subject-detection notes in nsud's overview are a bird model on the E-M5 III image engine, not an AF-ON bypass.
- Evidence: E1 for the OM-5 II chain (their static reading). E0 for any claim that one of these projects has already built our feature: the files read describe other features.
- Limitations: a menu string or a patch buried past the READMEs and the AF page could still exist. The search was the READMEs, the fenykl SDK docs, the nsud feature pages cited here, and the EPM2Mod guides that were opened. Generated disassembly was not read.
- Relation to our research: confirms the AF-ON profile, the quick-move hold path, and the position link are still our work (T5–T9, T25, T28, T29, T30). Same problem: not found. Subject Detect remains the stock AF Button setting in our spec; nothing here replaces that decision.
- Transfer class: NOT APPLICABLE as an implementation. The sequencer description is RESEARCH LEAD ONLY if a later task traces the E147 AF task, and it is static on a different firmware.
- Verification still needed: none before continuing T30. A targeted string search of E147 is already our own research.
- Recommended action: do not open an AF-port task from this scope. Continue the v29 harness.

## X3-D12 — camera reports that do not move the OM-3 design

- E-PM2 peaking and the cold-start miss: X3-D06.
- E-M10 IV staged flash and section tails: X3-D07, `phase4_hardware.md`.
- E-P5 Soft Chrome RC2: `thrains0220-byte/ep5-fw-reverse@2f5e6bed61947ae7906638a4304176e1bde1e8ce:docs/rc2-first-trial.json#L3` records one owner-operated body on 2026-11-13, lamp steady then blinking, a full-size JPEG, and points at a separate recovery file. E5 for that candidate on that body. The README says a general SD LUT firmware is not released (`README.md#L3`).
- E-P1: Ilia marks E-P1 2.3 (card LUT files, peaking row) as tested (`Ilia/pen-ep-mods@f988f7b5ac08ea4e3d2513d7d222ff74bf3f0b6f:README.md#L18`). Josh Murray's no-IBIS note is start-up only on one body, restore not tried (`MrJoshMurray/ep1-no-ibis-mod@3d163eb689fbd2145bbf03a12b136611a91cf2aa:README.md#L27`). The film-mod README says recovery is not established.
- E-M1 III: dfeldt's README lists features and personal use of custom menu text, with no log in the files read (E0 for hardware, E2 for the builder). open-em1m3's hardware badge is E0; `CONFLICT_REPORT.md#L6` is E1 for the stock container layout (base `0x60021020`, six blocks). nivag is Phase 0 (E0).
- E-M10 I documentation: meukmachine has not flashed (`meukmachine/em10_mk1@4978baa4b74e765a0f2a3ede4f99a095e75b554b:docs/STATUS.md#L12`).
- E-M5 II colour-profile research: harshmandan has an emulator patch and says the SD update path is not established (`harshmandan/em5ii-fw@6deb982ffdb2426f4009888e74b0af4d431381c5:README.md#L5`).
- Panasonic: `iampaulc/open-camera-firmware@db6db7d4af52b39f5a06443bfcd6aef21f8f6e94:README.md#L1` is Lumix `UPD`, Fujifilm `.DAT`, and Nikon `.bin`. No Olympus body. NOT APPLICABLE.
- Transfer class for this whole entry: NOT APPLICABLE to the OM-3 AF-ON profile, the face-table title, the hold-mode word, or the portrait selector. The E-M10 IV tail log remains the one item already classed under X3-D07.
- Recommended action: no roadmap change from these repos. GPL pieces in the E-P5 tree (NOTICE) stay out of our sources.

## Framework answer (the extra question)

| Layer | Who has it | Model-agnostic? |
|---|---|---|
| Mod loader / hook framework | fenykl and fovea (MIT, per-camera `arch/` and `firmware.toml`); nsud's E-M5 III loader (notes, not a kit); cmdada (GPL, one image) | No. A new body is a new address table, RAM window, and menu map. The pattern (late task, checked file, uncached 5-byte hook) is shared in writing between fenykl and nsud, who credits OMKit for the OM-5 II original. |
| Persistent settings | fenykl/fovea card files with CRC and two slots; nsud store-50 tail plus the camera's own save; Caduceus look files on the card; mark-one stock `setSetting` on the E-M5 I | No. Card files avoid the settings image on purpose. The store-50 tail is one firmware's unused end. Stock setters are per-body id tables. |
| Menu extension | fenykl borrowed tab and stock picker; fovea Eye-Fi row and a published list slot; nsud copied tables, new setting ids, string hook, letter K; Caduceus reuses the colour wheel or Color Creator; cmdada Setup > Homebrew; EPM2Mod and Ilia add rows inside stock pages by patches | No. Each one names that body's tab ids, row ids, and picker objects. None documents the OM-3 face table or the page-27 action record. |
| Build-and-verify toolchain | fenykl: stock sha256, patch byte check, repack, pytest, optional Ghidra ISA check. EPM2Mod: expect-bytes, freespace, hookcheck, boot-test, camera log. Caduceus family: stock hash, digest-pinned edits, emulator then camera, restore file. nsud: pre-flash list (container, section ready, address evidence) described in the notes. truepic-harness: interpreter diff without a firmware profile. meukmachine: round-trip, not flashed. | The *checks* (stock hash, expected original bytes, section-ready, restore file, a log of the camera run) are reusable as a procedure. The tools are bound to one container layout and one CPU model. truepic-harness is the only one that ships an empty profile on purpose, and it does not boot our GUI. |

OMKit (necrostaz) and the camera-stuff OM-3 notes are cited by nsud and are not in this workspace. See `to-fetch.md`.
