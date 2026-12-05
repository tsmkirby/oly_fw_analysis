# X4 priority areas

Best external evidence in this scope. Discovery ids are in `discoveries.md`.

## A. Custom menus and UI

OMKit does not add a page. On E148 it rewrites words of the stock picture-mode column and the settings-object method table, and it shows virtual modes while the stored picture mode stays Natural (X4-D05). The E-P7 tree grows the stock colour wheel with a heap axis and widens Button Function lists in place, including arrow rows the firmware already had (X4-D08). aabramovsky redirects one language slot in E148 resource 0101 so the Japanese descriptor reads an English table (X4-D10). The db-firmware notes name Korean UI, "new UI" ports, and a wrench-menu LUT line, with no descriptor (X4-D11). None of these is the E147 page-27 row or the face key `0x0cac` behind the chooser title.

## B. Buttons and input

OMKit's loader skips the card file when OK is held, and its picture-mode screen uses up, down, and the dials (X4-D02, X4-D05). The E-P7 button patch is a data edit of function-code lists. AF Home, RAW, and the other added codes already existed. The first-half-press path there loads a look file (X4-D08, X4-D09). db-firmware's only hold sentence is a custom key: click, or hold and turn the dial, to change a LUT slot (X4-D11). None of these describes the E147 held-arrow argument word or the sendEvent wrapper.

## C. Persistent settings

OMKit keeps module settings on the card and does not store a profile in picture-mode setting 111 (X4-D05, and the project README). The E-P7 guide says Caduceus adds no settings: heap and card files, stock settings left to the camera (X4-D08). aabramovsky changes no setting (X4-D10). db-firmware claims the hybrid-shutter mode and the LUT slot survive power-off, and that one port resets settings on install, with no store layout (X4-D11). Nothing here is codec v4 or `0x5b82`.

## D. Extension architecture

OMKit's payload is a checked card file in a DRAM resource gap, entered from a 312-byte body in a loaded section-2 tail, after a section-ready wait (X4-D01, X4-D02). Its cache rules are the primary write-up of uncached writes, the 16-byte hook line, and no run-time I-cache invalidate (X4-D03). The OM-3 notebook shows that file `0xff` past a loaded end is not RAM until the end immediate moves, and that section 6's end did move by 4 KiB and by 64 KiB on one camera (X4-D07). The E-P7 loader crashed on a store into section RAM and the guide forbids that store, and forbids a hook calling a section that is not loaded yet (X4-D09). Our section-10 end raise is still the route that fits the AF-ON size. These are constraints on that route, not a replacement.

## E. Toolchains

nsud-dev/ghidra-mn103 is a GPL SLEIGH module with a Panasonic callee-frame context our GCC-oriented Ghidra-Rare spec does not implement, plus a `ptrregs` compiler spec and an E-M5 III decode claim (X4-D06). It has no ELF loader. Our module keeps the three language ids, ELF, DWARF, and the Apache licence, and it is the one already loaded on our image. The section-split script looks for a `BCS\0` table and does not name E147. No second-pass tree was built. db-firmware ships only closed release binaries in the JSON, and they were not run (X4-D11).

## F. Emulation

OMKit's loader write-up says the emulator does not run `FastEndCb`, so the suite hooked the body elsewhere, and that the cache failures appeared on the camera (X4-D03, X4-D04). The OM-3 notebook says the emulator maps the whole image and therefore shows gap bytes the camera never loaded (X4-D07). The E-P7 guide says the emulator does not run the screen stack (X4-D08). aabramovsky's emulator harnesses are not in the export (X4-D10). db-firmware's OM-5 port note says one boot fix was emulator and CPU simulation only (X4-D11). None of this is an OM-Emu session of our AF-ON hooks.

## G. Physical-camera verification

OMKit's maintainer account, from 2026-10-30, is one OM-5 II on 1.1: the card core starts, stock behaviour without the folder, card update still works, sleep cases as they list them, Wi-Fi and USB starts not done (X4-D04). The OM-3 notebook is one owner's 2026-11-07 session: section 6 grew, the pattern stayed intact, gap sums were not the all-`0xff` sums, then the card was put back to v0.22 (X4-D07). aabramovsky records one owner's English menus on a Japanese E148, partial use, recovery unknown (X4-D10). E-P7 camera lines are that project's changelog and the aspect-selector check (X4-D08, X4-D09). db-firmware's "tested on real cameras" lines are release text, and the author limits the bodies they own (X4-D11). No log in this scope is an OM-3 section-10 probe or an AF-ON profile on hardware.

## H. Autofocus

No project here implements an independent AF-ON target, quick move, a position link, or portrait banks (X4-D12). The nearest AF notes are stock AF Home added to E-P7 button lists, an E-P7 aspect lookup that left the AF-selector mask unwritten until ids 6 and 7 were mapped to 16:9, a db-firmware "AF tracking" line on an OM-1 II port, and a focus-stacking fix claimed for OM-1 and OM-3 (X4-D09, X4-D11). OMKit's documented features are picture profiles and a film look (X4-D05). aabramovsky does not touch AF (X4-D10).

## I. Anything else of high value

The licence boundaries are part of the result. OMKit code is Apache-2.0 and its notes are CC BY 4.0. ghidra-mn103 is GPL-3.0-or-later and must not be merged into Ghidra-Rare (X4-D06). db-firmware has no licence in this dump (X4-D11). The E-P7 aspect work credits a site list from a GPL fork and says the stub bytes are its own (X4-D09). The practical carry-forward is two probe constraints already aimed at T26: unloaded-gap RAM is not the file image (X4-D07), and a cached write, a shared cache line, or a run-time code patch has the coherency rules in X4-D03.
