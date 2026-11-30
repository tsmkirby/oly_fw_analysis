# Re-enable

Consumer is 10 bytes at `0xa33ca384`, decimal. Live zone is `half.k99a1[0]`. `0x5a11[7]` is the byte at `0x62920c1f`, read directly before each sample group. AF-ON and S1 are held edges: the consumer is read after the key-down returns and before the screenshot, while the key is still down. `saveWitness` was false. The bit was never written directly.

## Candidate, C3 enabled and selected

`OBSERVED-EMU`. Start 05, and the same bytes on starts 02, 03 and 04. Before the edges, `0x5a11[7]` was 1 and the live zone was 8. The editor had stored landscape zone 8.

| edge | zone | bit | consumer | shot |
| --- | --- | --- | --- | --- |
| S1 down | 8 | 1 | 53,2,7,0,3,0,3,0,0,0 | `work/out/reenable/cand/t21-cand-120-en-s1-down.png` |
| S1 up | 8 | 1 | 53,2,7,0,3,0,3,0,0,0 | `work/out/reenable/cand/t21-cand-121-en-s1-up.png` |
| AF-ON down | 8 | 1 | 19,0,7,0,3,0,3,0,0,0 | `work/out/reenable/cand/t21-cand-122-en-af-down.png` |
| AF-ON up | 8 | 1 | 53,2,7,0,3,0,3,0,0,0 | `work/out/reenable/cand/t21-cand-123-en-af-up.png` |

Position is the first little-endian halfword. S1 and AF-ON up are position 565, kind 7, 3 by 3. AF-ON down is position 19, kind 7, 3 by 3. Start 02 took AF-ON before S1 and published the same two records (`work/out/cmd/02-stdout.txt` lines 148 and 150).

## Candidate, C3 disabled

`OBSERVED-EMU`. The native OK on the labelled C3 row does clear the bit. Start 02, `ok-at-t18-landing`: `off-ok-up` moved zone 8 to 2 and the bit from 1 to 0 (`02-stdout.txt` lines 171 and 173). The screenshot `work/out/reenable-02/cand/t21-cand-142-off-ok-up.png` shows C3 unchecked and highlighted, C4 still checked. The home that followed stopped the CPU at `0x00008940` fault=3, so no held edge was sampled while the bit was 0.

Start 03's later visit did the same clear (`work/out/reenable-03/cand/t21-cand-232-re-ok-up.png`, C3 unchecked) and then the Right / Menu / OK route set the bit back to 1 before any bit-0 edge. Starts 04 and 05 never reached that row: the highlight stayed in the unlabelled upper list (`work/out/reenable/cand/t21-cand-172-off-row-0-up.png`) and sixteen OK presses left the bit at 1.

No candidate AF-ON down, AF-ON up, or S1 down was captured with `0x5a11[7]` confirmed 0.

## Candidate, bit set back to 1 while the zone was still 2

`OBSERVED-EMU`. Start 03, after the route above. Confirm read bit 1 and zone 2, then:

| edge | zone | bit | consumer |
| --- | --- | --- | --- |
| S1 down | 2 | 1 | 14,2,3,0,3,0,3,0,0,0 |
| S1 up | 2 | 1 | 14,2,3,0,3,0,3,0,0,0 |
| AF-ON down | 2 | 1 | 19,0,7,0,3,0,3,0,0,0 |
| AF-ON up | 2 | 1 | 14,2,3,0,3,0,3,0,0,0 |

Shots `t21-cand-244-re-s1-down.png` and `t21-cand-246-re-af-down.png` under `work/out/reenable-03/cand/`. Zone 8 was not selected again. This is not a C3-selected re-enable sample.

## Hook-free K1e

`OBSERVED-EMU`. Start 05. Each mode-page entry is the first one of that boot, because a second entry in the same boot stopped at `0x00008940` on starts 02 and 03. The disable and re-enable OK are on the labelled C3 row (`work/out/reenable/stock-b/t21-stock-b-091-off-row-0-up.png`, C3 unchecked, C4 checked).

| state | confirm before the edge | S1 down | S1 up | shot |
| --- | --- | --- | --- | --- |
| enabled | bit 1, zone 8 | 19,0,7,0,3,0,3,0,0,0 | same | `work/out/reenable/stock-a/t21-stock-a-093-en-s1-down.png` |
| disabled | bit 0, zone 2 | 14,2,3,0,3,0,3,0,0,0 | same | `work/out/reenable/stock-b/t21-stock-b-097-off-s1-down.png` |
| re-enabled | bit 1, zone 8 | 19,0,7,0,3,0,3,0,0,0 | same | `work/out/reenable/stock-c/t21-stock-c-115-re-s1-down.png` |

Enabled and re-enabled S1 are position 19, kind 7, 3 by 3. Disabled S1 is position 526, kind 3, 3 by 3. Starts 02 and 03 stock enabled S1 were also `19,0,7,0,3,0,3,0,0,0` on zone 8.

## Down against down

`OBSERVED-EMU`. On zone 8 with the bit at 1, candidate AF-ON down and hook-free S1 down are the same ten bytes, `19,0,7,0,3,0,3,0,0,0`. Candidate S1 down on that screen is `53,2,7,0,3,0,3,0,0,0`. Hook-free S1 down returns to `19,0,7,0,3,0,3,0,0,0` after C3 is re-enabled and zone 8 is selected again, and is `14,2,3,0,3,0,3,0,0,0` while the bit is 0 and the zone is 2. The candidate's matching bit-0 edges, and its edges after zone 8 was selected again, were not sampled.
