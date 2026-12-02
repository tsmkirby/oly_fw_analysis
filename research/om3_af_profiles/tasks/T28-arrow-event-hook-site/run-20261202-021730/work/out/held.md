# Arrow while AF-ON is held

AF-ON is UI_IN group 1, byte 0, bit 2, code `0x0b`, type 2. It has no GUI triple. Both sessions set mode dial P and stills before the presses. The held direction starts on the shooting screen and AF-ON stays down until all four directions have been pressed and released.

## Where it stops

The press does not stop in translation, in the UI_IN post, or in the forward. It is published as a module event. It is not posted as the GUI messages a free arrow uses, and the direct-target methods do not run.

For every direction, stock and candidate, the down does all of the following (OBSERVED-EMU, `work/out/01-stock/hits.json` and `work/out/03-cand/hits.json`):

| direction | translate D0 | table D0 | module post D0 | button lookup D0, D1 |
| --- | --- | --- | --- | --- |
| up | 5 | `0x02000005` | 8 | `0x55`, `0x32` |
| down | 6 | `0x02000006` | 9 | `0x55`, `0x33` |
| left | 7 | `0x02000007` | `0x0a` | `0x55`, `0x34` |
| right | 8 | `0x02000008` | `0x0b` | `0x55`, `0x35` |

Translate return address `0x60178a81`. Table return address `0x601785d6`. Module-post return address `0x601777d6`. Button-lookup return address `0x6108306a`. The sink word `0xa32d9d08` is 6, so the forward does not take its early return.

The same downs do not call `sendEvent` with index `0x9f` or `0xaf`. They do not enter `up_direct_af`, `down_direct_af`, `left_direct_af`, `right_direct_af`, or `direct_af_event`. GESetEvent and dispatch record no `0x9713`, `0x9749`, or `0x9004`–`0x900b` during the held press. Live `0x88b2[0]` does not change (stock 529, candidate 526). The screen stays `shooting`.

A free Right after AF-ON is released, on the candidate, does call `sendEvent` `0x9f` and `0xaf`, enters `right_direct_af` with D0 = `0x900a`, and moves 526 to 529 onto the direct screen. The stock free Right before the hold did the same from 526 to 529. The held stop is the hold, not a broken arrow path.

## The condition

OBSERVED-EMU: at each held down the GUI state is id 264, name `0x0108 SS_COMMON/ID_ST_CA_REQ_DISP`, screen `shooting`. The state log during the held press stays on that state. The pressed set is `["afon"]`. AF-ON's own down has already published module index `0x2e` (table slot `0x2d` holds `0x0200000b`).

The function that posts the free arrow's GUI indices is `0x6108166e`. Its three calls to the send wrapper are the only direct callers of `0x610c7fa9` (STATIC, `calls.tsv`). On a free Right that wrapper's indirect `calls (A2)` at `0x610c8011` reaches `sendEvent` with `0x9f` and `0xaf`. On a held Right down, `sendEvent` is not entered at all. The arrow's module event has been published, and this poster does not emit `0x9713` or `0x9749`.

No single flag load inside `0x6108166e` was recorded as the compare that was taken. The function contains several compares that can skip the arrow posts (`work/out/gate-listing.txt`, `0x61081c85` through `0x61081d14`, including `FUN_61085dbb(0x19)` compared with 5 and with `0x0a`). Those compares were not instrumented, so this record does not name one of them as the byte that was tested.

What was tested by watching memory: the owner byte `0xa031ed04` and its alias `0x6031ed04` had no accesses during any held press, stock or candidate (`ownerAccessesDuringPress` length 0). Stock's owner byte stays `0xff` while AF-ON is held. The candidate's owner byte is 2 for the whole hold and returns to 0 on release. The stock drop therefore does not read that byte. The byte is the candidate's hold signal, and it is already 2 before the arrow.

GUI messages `0xf001` (send index `0xb0`) appear on some held windows. The same index is posted by AF-ON down itself, before any arrow, so those posts are not the arrow's substitute message. The held Right down on both images has no `sendEvent` entry.

## Stock and candidate

Stock session 01 and candidate session 03 show the same stop for all four directions. The candidate adds owner = 2 and, after release, a free Right that reaches `right_direct_af`. Candidate hook `afon_hooks_v14` was installed by `driveSession` and was not modified. The 71-byte mirror seed is the labelled trial write in `work/out/03-cand/trial-writes.json`.
