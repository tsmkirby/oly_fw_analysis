# X1 priority areas

## A. Custom menus and UI

Best evidence is Caduceus on E147 1.1 (X1-D01). A 5-byte hook at `GetString` `0x610f56a6` returns private UTF-16 for ids in `0x7f00`–`0x7fff`, and the Picture Mode column builder is pointed at a new item list whose choice rows clone Film Grain's switch cases. The title the row shows is a string id in that row's own title record (`hrrow.s` `rz_title`), not a donor face. The minigame appends one Setup-page row by allocating a new list and patching the count (X1-D06), and adds a Games row on the same Picture Mode list (X1-D07). Neither project adds an AF-page row. Our T36 hook is the same getter; our chooser title stays on a different record (T37).

## B. Buttons and input

Caduceus `ar_get` at `0x610833b3` makes the four arrows Button Function keys and, in Direct Function mode, runs the assigned function instead of stock direct actions (X1-D04). Fork-only ISO Auto and WB Lock are further function codes, not on main (X1-D11). The minigame claims OK, arrows, dials, and MENU only while Games is open, and a half-press exits (X1-D07). That lifetime matches our hold, and the site does not: theirs is Picture Mode CALLS, ours is the shooting-screen sendEvent wrapper. No project in scope implements AF-ON quick move.

## C. Persistent settings

Caduceus keeps films in the unused tail of store M at image `+0x3A000` (`OM3U` at `0x6295a700`), with CRC, generation, and a dirty byte `0xa32bfb32` so the stock save writes flash (X1-D03). Per-mode copies are a second record at `+0x3D000`. They do not use `0x5b82`. Myset export of UI ids will not carry this block, which is the same shape as T19's result for our unnamed cells. Reset of their tail was not traced. This is an alternative slot, not a replacement for the T15 codec.

## D. Extension architecture

Caduceus places hooks in stock code and bodies in section tails plus the gap after section 6's old end, loaded by raising the end immediate at `0x60045e9c` up to section 7's start `0x6103f000` (X1-D02). A relocatable `xblock` in `GUIDES.BIN` is copied to the heap (X1-D05). Picture descriptors must point at that heap; one pointed into the patch tail blanked the menu on a camera, and the lab did not catch it. Our section-1 tail (`0x6031e920`) is their `.ext1`. Our section-10 gap is not their reserve. The minigame links at `0x60f59800`, inside the Caduceus section-6 extension, so it is not an independent placement.

## E. Toolchains

Caduceus builds with `mn10300-elf` gas/ld, asserts stock digests and stock bytes at every hook, and ships a stdlib Python patcher that rewrites the user's official `.BIN` into `DCOLYMP/E1479999.BIN` (`README.md`, `NOTICE`). A source rebuild is not what they flash; the release `patch.json` is. The Atlas points at `nsud-dev/ghidra-mn103`, which is not cloned (X1-D10). Nothing here was built.

## F. Emulation

Upstream OM-Emu after `4e4ec4ef` starts the E147 touch task and adds `chain_sleeps` so the close wait and the 1 ms wake sleep finish (`12a1f298`, X1-D08). Our T27 r2 patch only removes `touch: false` and extends the icon test. Later upstream work runs more of the menu, NVRAM, and input under camapp 3, and from 2026-12-04 the reference body's shutter tasks are native while AF and capture stay stood in. buburun's S-DEVELOP fork builds a still in the lab from mode settings; the arithmetic is the harness's (X1-D11). nsud-dev's heap-fill branch makes unset heap reads visible. None of this was re-run. Moving our pin would need the sealed sessions again.

## G. Physical-camera verification

No firsthand hardware evidence was produced here. Caduceus comments and the roadmap report section-6 gap probes (4 KiB, 64 KiB, 256 KiB, then to `0x6103f000`) as intact on an OM-3, and they report battery-pull survival of the M tail (X1-D02, X1-D03). The minigame owner report says the Games + ES sound image and a later Enhance image worked, without a trace or a duration (`docs/STATUS.md`, X1-D06). The Atlas records **no camera test** for Caduceus v0.41-beta7 and for db firmware dbv0.4.7 (X1-D10). Fork "user said it works" notes (aperture ring, halation limit) are E0. A release download is not E5.

## H. Autofocus

No pinned OM-3 project adds an AF-ON zone, size, position, Subject Detect policy, or AF Home behaviour (X1-D09). The nearest input change replaces Direct Function, including the AF-area arrow mode, with assignable functions (X1-D04). Bensonson's fork tip is a focus-stacking lens unlock, unread beyond the commit message (X1-D11). OM-Emu still stands in the AF result. Our AF-ON profile, quick move, link, and portrait bypass have no external implementation to adopt.

## I. Anything else of high value

The private string-id band is version-specific: current Caduceus uses `0x7f08` for "Halation", and the minigame probe used `0x7f08` for "Games" on Caduceus v0.26.2 (X1-D01, X1-D07). Installing both trees, or copying an id from the wrong version, aliases titles. The Atlas omits the minigame entirely, and it points at five repositories this workspace does not have (X1-D10). OSD descriptors in a code gap are a camera-only failure (X1-D05). Those two are the results most likely to bite a later patch even though they are not AF features.
