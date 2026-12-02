# Arrow path (questions 1 and 2)

Sessions: stock image `02` (the complete run) and `01` (same first moves, then the script stopped). Candidate image `04` with `afon_hooks_v14` unchanged. Screenshots are under `work/out/screens/`. Setter records are `work/out/02-stock/setters.json`. Cell samples are `work/out/02-stock/samples.json` and `work/out/04-cand/samples.json`.

The position index is a 39-column grid. Centre is column 19, row 13: `13*39+19 = 526`. A step of 3 is +3 horizontally and +117 (`3*39`) vertically. A step of 1 is +1 and +39.

## 1. Stock arrows on the shooting screen (OBSERVED-EMU, session 02)

Switches after open, before the body: `still_movie` 2 (stills) and `mode_dial` 2 (P). `positions()` reported `{"mode_dial":2,"creative_dial":1,"still_movie":2}`.

At the first shooting sample the live zone is not All. `0x99a1` indices are `2/0/2/0/2/0` (index 0 is Small, value 2). Live `0x88b2[0]` and `0x5962[0]` are 526. Step `0x5871` is 3,3. Kind `0x84d1[0]` is 3. Orientation Linked cells are 1 and 1 because the K1e boot set them (see `setup-writes.md`). Owner byte `0xa031ed04` is 0xFF.

Each arrow was pressed from the shooting screen, after OK had returned there. One press does both of these:

| press | screen after | live before → after | delta |
| --- | --- | --- | --- |
| right | direct | 526 → 529 | +3 |
| left | direct | 529 → 526 | −3 |
| down | direct | 526 → 643 | +117 |
| up | direct | 643 → 526 | −117 |

Screens: `t25-02-shoot-0.png` (shooting, centre bracket), `t25-02-bare-right.png`, `t25-02-bare-left.png`, `t25-02-bare-down.png`, `t25-02-bare-up.png` (direct target, green box).

The arrow does not wait for a separate selection step. The same key-down enters the direct target screen and writes the new point. No button-function cell was written. In `playui.mjs` the arrow rows have UI_IN codes and no button-setting sid. ISO, exposure, drive, metering and AF-ON do have a sid. This run did not change any button-function setting, so it does not show whether some other setting can turn the direct move off.

### Handler, setter, cells (OBSERVED-EMU session 02, same returns in session 01)

On the key down the setter `0x60063431` runs twice for the position:

1. Key `0x8b54` (working copy), index 1338 (`0x53a`), value = the new position. Return address `0x6041987e`, which is inside `FUN_6041985d` at `0x6041985d`. That function calls the setter with key `0x8b54` when the UI id is below `0x8d0` (STATIC, disasm and the `mov 0x8b54` sites in `work/out/scan.md`).
2. Key `0x5962` index 0, and key `0x88b2` index 0, both with the same value. Return address `0x604193c7`, the instruction after the setter call in `FUN_6041937f` at `0x6041937f` (the copier). 

Only index 0 of `0x5962` changes. Indices 1–5 stay 526. The raw halfword at `0x629526c0` matches the getter of `0x88b2[0]`. The raw bytes at `0x62920bf0` match `0x5962`. The shadow word at `0x62953c10` stays 526 for the whole stock session, so that word is not the cell this path writes.

Single (zone index 0 = 1, kind 0, step still 3,3), after the dial has left the point at 409:

| press | live |
| --- | --- |
| up | 409 → 292 (−117) |
| down | 292 → 409 |
| left | 409 → 406 (−3) |
| right | 406 → 409 |

OK returns to the shooting screen with live 409. Screens: `t25-02-single-before.png` through `t25-02-single-right.png` and `t25-02-single-s1.png`.

Custom zone C1 (zone value 6, kind 7). Selecting it writes `0x5871` indices 0 and 1 to 1, through the same copier return `0x604193c7` (setter records on `custom-dial-4`). The next moves are one column and one row:

| press | live |
| --- | --- |
| up | 292 → 253 (−39) |
| down | 253 → 292 |
| left | 292 → 291 (−1) |
| right | 291 → 292 |

Returning to Single writes `0x5871` back to 3,3 (`walk-single-dial-0`). Screens: `t25-02-custom-before.png` through `t25-02-custom-s1.png`.

### Consumer at the next S1 (OBSERVED-EMU)

The ten bytes at `0xa33ca384` are `14,2,2,0,27,0,39,0,0,0` from the first shooting sample through every later stock sample, including each S1 (`single-s1`, `custom-s1`, `walk-single-s1`, `walk-large-s1`, `walk-all-s1`, `walk-back-single-s1`). The first halfword is `0x020e` = 526, the boot centre, and it does not become 409, 292, or 310. These S1 downs did not refresh the consumer. The arrow path does not write it either.

STATIC: the half-press writer at `0x609b3c79` loads key `0x88b2` with `mov 0x88b2,D0` at `0x609b3cc0` (`work/out/disasm.txt`). This task did not see that writer store a new consumer record.

## 2. Arrows while AF-ON is held

### Stock image (OBSERVED-EMU, session 02)

AF-ON down, then right, then AF-ON up. Screen stays `shooting`. Live stays 193 (whatever the preceding dials had left). `0x5962[0]` stays 193. Owner byte stays 0xFF. The setter log has no record tagged `afon-down`, `afon-held-right`, or `afon-up`. A watchpoint on `0xa031ed04` (read and write) during the right press recorded no access (`work/out/02-stock/owner-watch.json` is `[]`). Screens: `t25-02-afon-before.png`, `t25-02-afon-held.png`, `t25-02-afon-held-right.png`, `t25-02-afon-up.png`.

The stock arrow path above does not run while this AF-ON key is down. The standard target does not move.

STATIC: a scan of the stock image found no immediate of `0xa031ed04` (`work/out/scan.md`). The arrow path on this image has no instruction that names that address. The byte stays 0xFF, so it is not a flag the stock key path can read as "AF-ON is held".

The T8 overlay, which the stock sessions did not load, relocates an owned immediate `a031e924` onto `a031ed04` at `0x60a8f18e`, `0x60a8f215` and `0x60a8f65b` (`overlay-combined-t8.csv`). That is why the candidate image can update the byte and the stock image does not.

`playui.mjs` labels the AF-ON key as button setting sid 1936 = 69, function 9 AFL. This task did not write that setting.

### Candidate image, afon_hooks_v14 unchanged (OBSERVED-EMU, session 04)

The mirror was seeded before the key: zone 1 and position 400 at saved banks 0, 2 and 4, and position 400 at mirror offset `0x22`. Live cells stayed 526. See `setup-writes.md`.

| sample | screen | owner `0xa031ed04` | live `0x88b2[0]` | consumer first halfword | consumer bytes |
| --- | --- | --- | --- | --- | --- |
| cand-boot | shooting | 0xFF | 526 | 526 | `14,2,2,0,27,0,39,0,0,0` |
| cand-afon-held | shooting | 2 | 526 | 400 | `144,1,0,0,255,0,255,0,0,0` |
| cand-held-right | shooting | 2 | 526 | 400 | same |
| cand-afon-up | shooting | 0 | 526 | 526 | `14,2,3,0,3,0,3,0,0,0` |
| cand-free-right | direct | 0 | 529 | 526 | same as the release sample |

AF-ON down is what sets the owner byte to 2 and replaces the consumer. The first halfword becomes 400 (`0x0190`), the seeded mirror position. The right arrow while owner is 2 does not change the live cell, the `0x5962` banks, the screen, or the consumer. The mode flag at `0xa031eef7` stays 0xFF.

After release the owner byte is 0 and the consumer's first halfword is 526 again. The tail bytes are not the boot tail. One free right then does the stock move: screen becomes direct, live and `0x5962[0]` go 526 → 529, other position banks stay 526. Screens: `t25-04-cand-afon-held.png`, `t25-04-cand-held-right.png`, `t25-04-cand-free-right.png`.

The candidate setter observe log is empty (`setters.json` is `[]`), including the boot link sets that did land (link cells read back as 1,1). `afon_hooks_v14` hooks `0x60063431`, so this run did not capture firmware return addresses. The cell and screen changes are the evidence. The hook reads `0xa031ed04` and substitutes the mirror when the byte is 2; it does not write that byte. The write to 2 is the candidate image's relocated owner immediate, observed by the byte changing on AF-ON down and changing to 0 on release.

## What the key path can see (INFERRED)

On the stock image the arrow handler that moves the point is the direct-editor pair `0x6041985d` then `0x6041937f`, and it does not read `0xa031ed04`. While the stock AF-ON key is held, that pair does not run. On the candidate image the same hold is visible as the byte at `0xa031ed04` equal to 2, and the consumer already shows the AF-ON point, but the arrow still does not write the live cell or the consumer.
