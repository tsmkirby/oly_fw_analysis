# X3 priority areas

Discovery ids are in `discoveries.md`. Evidence levels there are external. This scope does not contain an OM-3 E147 implementation of any area.

## A. Custom menus and UI

The strongest account is nsud on the E-M5 III 1.7: copies of the stock tab, page, controller, and value tables; new setting ids behind a getter/setter hook; a string-lookup hook for new text; letter id 3293 reused for "K. Mods" (X3-D04). fenykl, on the E-M10 II, borrows an unused tab id and a stock option picker, with kind-5 inline labels, and the install has to beat the first MENU of the boot (X3-D02). fovea publishes one list slot from the Eye-Fi row and borrows language ids (X3-D03). Caduceus E-P7 and the ports reuse the colour wheel or Color Creator instead of building a new chooser; yogihybo states that the E-M5 II port adds no menus (X3-D07). None of these name the OM-3 face table, the page-27 action record, or the chooser title path T37 measured. They do not replace that work. The string hook is the same class of idea as T36's private string ids, on another body's lookup.

## B. Buttons and input

fenykl's event layer hooks `appevent_post`, sees press and release, and can consume an event. Its button feature is one ghost function id, `0x3BF`, appended to five Fn lists; arrows are excluded, and the firmware still receives the press because the id dispatches as Off (X3-D02). Caduceus and phocean lengthen the stock Button Function lists, including arrow keys on the E-P7 (X3-D07). That is a longer menu of stock functions, not a hold-mode producer and not an AF-ON wrapper. No file read here describes the mode word that drops a held arrow, or a task-versus-interrupt rule for our sendEvent site. fenykl's own rule (no file I/O on the posting task, CPU1 posts skipped) is a useful constraint for any future hook of a shared event function (X3-D01, X3-D02).

## C. Persistent settings

Two designs are written down carefully. fenykl and fovea store scalars in two CRC'd card files and refuse to write the camera's setting image (X3-D02, X3-D03). nsud stores a marked block in the unused tail of store 50 so the stock power-off save keeps it, and refuses to insert records into the packed list (X3-D04). Caduceus keeps look libraries and slot edits as files on the card; half-press loads them on the E-P7, boot loads them on the E-M10 IV port (X3-D07). mark-one calls the E-M5 I stock setter, which saves at power-off, including one AF-target index (X3-D10). Our AF-ON record is already a packed codec in `0x5b82`. The card-file design does not satisfy a profile that must follow the camera's own save. The store-50 tail is the alternative that would need an E147 measurement before it could be compared with `0x5b82`. This audit did not make that measurement.

## D. Extension architecture

Three loaders, all body-tied. fenykl: Usr3 hook, `FNL2` payload, GCC thunks, entry hooks and pointer slots, CPU0 I-cache only (X3-D01). nsud: `FastEndCb` hook, wait for every section ready bit, uncached 5-byte jumps, loader in raised section-1 slack, features in a RAM window (X3-D05). cmdada: `LOAD.TXT` plus `.EMP` files into Mark I padding, file I/O only on FILEFGND, GPL-3.0 (X3-D08). EPM2Mod and Caduceus are in-image patches with an explicit load-order rule: early code must not call late segments, and the update path does not load the late segments (X3-D06, X3-D07). nsud's boot-loop (hook in section 2 calling section 7 before the ready bit) is the hazard to design against (X3-D04). The pattern is not model-agnostic. A new body is a new address table. OMKit, which nsud credits for the OM-5 II loader, is not cloned here.

## E. Toolchains

fenykl checks the stock sha256, the original bytes of each edit, and the repacked container, then runs pytest in an MN103 simulator, with an optional Ghidra ISA check that needs `ghidra-mn103` (X3-D01). EPM2Mod adds a freespace ledger whose PASS means "no constant pointer", a hookcheck of early-to-late transfers, and a camera log per build; its emulator missed a cold-start crash because it has no live view (X3-D06). Caduceus and hessius pin stock hashes, ship a restore file, and log per-step sha256 on the camera (X3-D07). nsud's notes list the same class of pre-flash checks without shipping the patcher. truepic-harness is a mnemonic diff with an empty profile and does not boot a menu (X3-D09). We already have a container tool, Ghidra, and om-emu for E147. The new procedure to copy is the written limit of a static freespace pass, and the habit of a restore file between staged flashes. The new code to avoid copying is cmdada (GPL) and any look table under CC BY-SA or CC BY-NC-SA.

## F. Emulation

om-emu is used, in this scope, as a downstream check: nsud runs the letter-K menu in it and still had a camera-only MENU reset (X3-D04); EPM2Mod's boot-test passed a hook the camera restarted on (X3-D06); hessius marks some follow-up fixes emulator-only until reflashed (X3-D07); harshmandan stops at emulator checks and says the E-M5 II SD update is not established (X3-D12). cmdada's `em10emu` is a separate Mark I emulator (X3-D08). truepic-harness does not replace the E147 lab (X3-D09). Nothing here shows our cursor editors, the position-link row, or quick move running in an emulator we do not already have. No scoped fork of om-emu was populated (EPM2Mod's submodule directory is empty in the pin).

## G. Physical-camera verification

Firsthand reports, each with the scope in the discovery: fenykl's tab, cfg reload, Fn3 probe, and loader (X3-D01, X3-D02); fovea's E-PL3 settings page (X3-D03); nsud's rows, power-cycle, boot-loop recovery, and loader since 2026-11-22 (X3-D04, X3-D05); EPM2Mod peaking and the contributor cold-start restart (X3-D06); hessius phase-4 log with stock restore, film JPEG, and section-3 and section-6 tails on one E-M10 IV (X3-D07); E-P5 RC2 JSON on one body (X3-D12); Ilia's tested E-P1 builds (X3-D12). README badges without a log (open-em1m3, and dfeldt's feature list) stay E0. hessius notes an E-PL9 that refused official stock via OK+Power, which matches the epl9-lab README's refusal to treat E-P7 install steps as that body's procedure. None of these flashes is an OM-3 section-10 probe or an AF-ON profile.

## H. Autofocus

No project in this scope implements a second saved AF zone for AF-ON, independent of half-press, with its own size and position (X3-D11). nsud's AF page, static on the OM-5 II, describes one AF point record filled by a chooser (subject, face, tracker, or the normal area) and was not tested on a camera. mark-one's AF target id `0x79` is a 7×5 index on the E-M5 I (X3-D10). Peaking, pre-capture, spot metering, and focus-stacking-any-lens are adjacent features and do not set a target profile. Our half-press and AF-ON split, Subject Detect policy, quick move, and position link stay our design.

## I. Anything else of high value

The ready-bit access monitor (X3-D04) and the "static freespace PASS is not proof of unused" limit (X3-D06) are the two constraints worth putting on the section-10 probe before any card is written. The uncached, first-byte-last hook write is repeated by fenykl and by nsud's account of OMKit (X3-D01, X3-D05). Several trees say a settings reset or a factory reset does not clear a tail or a custom menu string (nsud's tail; dfeldt's custom text claim, E0). That is a reason to keep a marker and a range check if a tail is ever used, and a reason not to assume Reset clears `0x5b82` without our own test. Licences that block a copy are GPL-3.0 (cmdada, and the E-P5 probes that link it), CC BY-NC-SA (om10mi look data), CC BY-SA (EPM2Mod film fits), and the repos with no licence file (harshmandan, meukmachine, dfeldt, nivag, epl9-lab, and the E-P5 tree's original code).
