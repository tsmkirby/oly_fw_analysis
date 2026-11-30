# Availability of C3

Start 03, session `avail`, seeded from the NVRAM document written after the size edit. Native keys only. `0x5a11[7]` is the C3 availability bit. Screenshots for each step are under `work/out/screens/` with the `avail-` prefix. The record is `work/out/avail/avail.json`.

## Getting onto C3

After load the live zone was 2 and the mirror zone was 8. Availability of C1–C4 was `1,1,1,1`. Native Up and dial moves then selected live zone 8. On that screen the current dimensions, indices 0 and 1, became 27 and 19, copied from the C3 slots. The mirror dimensions stayed all 3s.

## Turning C3 off

Menu, Left until the page title contained "AF Target Settings", Down onto "AF Target Mode Settings", OK. Five Downs and one more Down and one more Down landed on the C3 row.

| attempt | key | bit before | bit after | still on the page | live zone after |
| --- | --- | --- | --- | --- | --- |
| av-right | Right | 1 | 1 | no | 8 |
| av-ok | OK | 1 | 0 | yes | 2 |

Right left the page and did not clear the bit. Menu returned. OK cleared `0x5a11[7]` and the live zone changed from 8 to 2 in that same step. After Home the shooting screen was zone 2, kind 3, and the bit was still 0. The stock shooting zone did not stay on C3.

## Press, release, half-press while C3 is off

| edge | live zone | consumer bytes |
| --- | --- | --- |
| AF-ON down | 2 | `58,0,3,0,3,0,3,0,0,0` |
| AF-ON up | 2 | `58,0,3,0,3,0,3,0,0,0` |
| half-press | 2 | `58,0,3,0,3,0,3,0,0,0` |

Position 58, kind 3, dimensions 3 and 3. T17's press while C3 was the selected custom zone was `58,0,7,0,3,0,3,0,0,0`: same position and the same 3×3 dimensions, kind 7 rather than kind 3. The decoded stored record was still zone 8 (`decodedOff`). The codec record has no availability field. The hook does not answer `0x5a11` from the mirror.

The outside-window reads of the diverged slots on this press returned the mirror again: `0x1dd1[6]` at `0x609b3f7e` returned 3 while the live byte was 27, and `0x1dd1[7]` at `0x609b3f8d` returned 3 while the live byte was 19. The writer reads of indices 0 and 1 returned 3, which matched both the live current cells and the mirror. The consumer dimensions are those 3s. The live 27 and 19 are not in the consumer.

## Turning C3 back on, and pressing again

The same menu row. Right left the page with the bit still 0. OK set the bit back to 1 and stayed on the page.

After Home the live zone was still 2. AF-ON down and AF-ON up published the same consumer bytes, `58,0,3,0,3,0,3,0,0,0`. The stored record still decoded to zone 8 (`decodedOn`). Re-enabling the bit did not move the shooting zone back to 8, and the second press did not publish a different record from the press made while the bit was clear.
