# T41 read definitions

Emulator only. Addresses are image addresses (the addresses `ctx.word` and `ctx.native` take). These are the reads the boots in this folder actually performed. They are recommendations for the harness, not a harness change.

## q.ui.rows

Walk the source table at `0x61529ba4`, stride 12, `0x76` entries. This is the table `FUN_611afaa1` walks. For each entry read the group word at +0, the list pointer at +4, and the count halfword at +8. Keep the entry whose first list halfword is `0x086A`. The row ids are that many halfwords at the pointer, in order.

The walk reads firmware bytes. It does not read a hook variable. On the candidate the session has already written the four-id list into that record; the read is of the record.

Cross-check, not the source: page-27 descriptor `0x6158f0f8`, row pointer at +4, count halfword at +8, id in the first word of each 36-byte row. And, after `FUN_611afaa1` has run for group `0x115`, the provider object: count halfword at +`0x48`, id-list pointer at +`0x54`.

## q.ui.chooser

Capture the object at the title store `0x611f7f6d`. There `slot = (A1 + 4)`, and the chooser object is `slot - 0x28`. Read after that call returns. On the candidate, wrap the existing title hook; replacing it leaves the stock title in place.

- Title id: `u16` at `[chooser + 0x28] + 2`. The word at `chooser + 0x28` is the title array. Kind is the halfword at that pointer.
- Help id, entry 0: face pointer at `chooser + 0xdb8`; help list at `face + 0x10`; count halfword at `face + 8`; records are 12 bytes; entry 0 id is the halfword at `list + 6`.
- Drawn help id: halfword at `chooser + 0xca8`. This is the help that is on screen. Entry 0 does not change when Right moves the highlight.
- Cursor byte: the byte at `chooser + 4`. It is 0 when the chooser opens and 1 after one Right. The chooser opens on the current option, so 0 is that option, not a fixed Off or On.
- Which chooser: parent pointer at `chooser + 0x998`, parent UI halfword at `parent + 0x54`.

## q.ui.evf

`ctx.s.get(1947)` is the property getter (`MenuLab.get`, firmware getter `0x503c49ab` in disassembly notation). It is not `readGetter(1947)`.

The cell the EVF Auto Switch OK writes, and that follows On then Off then On, is settings kind `0x4671` index 0, through `readGetter` / the setter `0x60063431`.

## q.producer

- Word at `0x62b7f9b8` before and after. The alias `0xa2b7f9b8` was read as well and matched.
- Observe-only probe on `FUN_61086a44` (`0x61086a44`), counted with the return address in the link register. Pass-through. Do not replace a behaviour hook.
- The T33 site is the call at `0x610a2553` (`FUN_610b43f9`). On the candidate that hook must be wrapped, not replaced, or the skip is gone.

## Stock setup cells

`setKey` / `readGetter` are the settings setter `0x60063431` and getter `0x60063380`. S1 publication bytes were read at `0xa33ca384`, 10 bytes. Pose word `0xa32c568c`, stand-in `setPose('exif6')` then `deliver()`.
