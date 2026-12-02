# Key path, free Right

Session 01, stock image, mode dial P (`mode_dial` 2), stills (`still_movie` 2). The trace is one free Right from the shooting screen. Live `0x88b2[0]` goes from 526 to 529 and the screen becomes the direct target. Records: `work/out/01-stock/free-right.json`, `hits.json`, `work/out/cmd/01-stdout.txt`.

Addresses below are runtime. File offset is runtime minus `0x60021020`. The dry import printed the E147 ports of the E143 symbols (`work/out/cmd/00-stdout.txt`).

## What OM-Emu delivers

Right is UI_IN group 3, byte 0, bit 2, code 8, type 2, polarity 0 (`om-emu/emu/src/lab/playui.mjs`). The lab writes that bit, calls the UI_IN push, and sets the UI_IN flag. It does not choose a GUI index: `keymap` returns a null index, so the camera application posts the GUI event itself (`play.mjs`).

## Stages

1. **Translate** `0x60178ac3`. OBSERVED-EMU: one entry on Right down, D0 = 8, D1 = 2, return address `0x60178a81`. STATIC: that return is the instruction after `call 0x60178ac3` at `0x60178a7c`, inside the ring diff `0x601789b8` (`work/out/static-listing.txt`). Type 2 with the bit equal to the polarity does `or 0x02000000, D0` at `0x60178ad7`. The caller moves D0 to A2 and skips the post when the result is 0 (`0x60178a81`–`0x60178a85`).

2. **Post** `0x60178b0c`. OBSERVED-EMU: the lab's post observer recorded code `0x02000008` (33554440) on the down and `0x02010008` (33619976) on the up (`free-right.json` window `decoded`). STATIC: the post keeps a code whose low 16 bits are not 0 or `0xffa`–`0xffd`. Low 16 of an arrow press is 5, 6, 7, or 8, which is below `0xfff0`, so `bcs` at `0x60178b77` takes the path that calls the forward at `0x60178c3a`.

3. **Forward** `0x601785a4`. OBSERVED-EMU: the same two codes are in the lab's forward list (`window.uiin`). The sink word `0xa32d9d08` is 6 before the press. STATIC: the forward saves D0, and when `(0xa32d9d08)` is not 0 it calls `0x601777a4` at `0x601785d1`. The observed return address of that call is `0x601785d6`.

4. **Table** `0x601777a4`. OBSERVED-EMU: down enters with D0 = `0x02000008`; up enters with D0 = `0x02010008`. DATA: the table at `0x60240510` slot `0x0a` is `0x02000008` (`work/out/static-image.txt`). STATIC: a match calls `0x6002551e` with D0 = slot + 1. The release code `0x02010008` is not in the table.

5. **Module post** `0x6002551e`. OBSERVED-EMU: one entry on the down, D0 = `0x0b` (slot `0x0a` plus 1), return address `0x601777d6`. No entry on the up. STATIC: the entry reads the mode byte `0xa340bf0c` and then performs the module syscall. The decompiler's body is a status return switched on that byte (`all-functions.c` at `0x6002551e`).

6. **GUI send** `0x611998ec`. OBSERVED-EMU: the down calls it twice, index `0x9f` then `0xaf`. The up calls it once, index `0x13` (19). Every return address is `0x610c8013`. STATIC: `0x610c8011` is `calls (A2)` and the next instruction is `0x610c8013` (`work/out/gate-listing.txt`). The only direct callers of that wrapper (`0x610c7fa9`) are `0x61081e41`, `0x61081e59`, and `0x61081e78` inside `0x6108166e` (`calls.tsv`).

7. **Queue** `0x610f48ef` (GESetEvent). The lab reads the message at SP+28. OBSERVED-EMU event tally for the free Right window: `set 0x9713` once, `take 0x9713` once, `set 0x9749` three times, `take 0x9749` three times, and on the up `set 0x900b` once and `take 0x900b` once. There is no `set` or `take` of `0x900a`. DATA: event map `0x6150088c`, message halfword at `+ 8*index + 4`: index `0x9f` is `0x9713`, index `0xaf` is `0x9749`, index 17 (`0x11`) is `0x900a`, index 19 (`0x13`) is `0x900b`.

8. **GUI handler on the shooting screen.** OBSERVED-EMU state log: message `0x9713` moves the GUI from `0x0108 SS_COMMON/ID_ST_CA_REQ_DISP` to `0x0201 SS_REC/ID_ST_DIRECT_PREPARE`. A later message moves it to `0x0405 SS_MENU_LV/ID_ST_MENU_DIRECT`. Dispatch `0x610fd05c` is the function that records each `take`. The movement method is separate from that dispatch of `0x900a`: `right_direct_af` at `0x6119bf12` is entered once with D0 = `0x900a`, return address `0x6119beed`. STATIC: `0x6119bed3` (the actuator) contains that return, and `0x6119c01d` calls the actuator with `0x900a` (`functions/6119c01d.c`). Live position 526 becomes 529.

The other three directions use the same translate, post, forward, and table. Their press codes are `0x02000005`, `0x02000006`, and `0x02000007`, table slots 7, 8, and 9, and module indices 8, 9, and `0x0a`. Their GUI press indices are 8, 11, and 14, messages `0x9004`, `0x9006`, and `0x9008` (DATA, event map). The free-Right trace is the one observed end to end. The held traces in `held.md` show the same UI_IN stages for all four directions.
