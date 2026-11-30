# T18 availability

Question 4. The profile is the C3 record saved in run 1 start 02, zone 8, position 19, every dimension 3. The size edit is already in the live cells. This file's r2 numbers are `work/out/r2/05-avail` and `work/out/r2/05-stock`. The stock control is the hook-free run-11 K1e session (`zoneK1eSession`, candidate image, T8 overlay, `afon_hooks_v14` not installed). The unpatched display K1 session stays the T13d comparator and is not repeated here. Setup writes are listed in `work/out/r2/setup-writes.md`.

## Bit and live zone

On both the candidate and the hook-free control, C3 started selected (live zone 8, `0x5a11[7]` = 1). Right left the page and left the bit at 1. OK stayed on the page and cleared the bit from 1 to 0. The live zone moved from 8 to 2 in that same OK step. Home left the live zone at 2 and the bit at 0.

The return visit did not turn the bit back on. On both sessions Right stayed on the page and OK stayed on the page, and the bit stayed 0. The second press below is another sample with the bit still clear. Run 1's OK on start 03 did set the bit back to 1. That is a different session, and this round did not repeat it.

## Held edges, candidate

Consumer bytes at `0xa33ca384`, read when the key operation returned. Down samples are held. Screenshots are under `work/out/r2/screens/` with the session prefix. The two writer events in `05-avail/writers.json` are both `19,0,7,0,3,0,3,0,0,0`.

While C3 was selected (live zone 8, bit 1):

| edge | bytes | shot |
| --- | --- | --- |
| S1 down | `19,0,7,0,3,0,3,0,0,0` | `05-avail-t18-r2-05-avail-033-s1-on-down.png` |
| S1 up | `19,0,7,0,3,0,3,0,0,0` | `034-s1-on-up.png` |

After OK cleared the bit (live zone 2, bit 0). The home snapshot still held the previous S1 bytes `19,0,7,0,3,0,3,0,0,0`. It is not a new writer event.

| edge | bytes | shot |
| --- | --- | --- |
| AF-ON down | `19,0,7,0,3,0,3,0,0,0` | `092-off-af-down.png` |
| AF-ON up | `58,0,3,0,3,0,3,0,0,0` | `093-off-af-up.png` |
| S1 down | `58,0,3,0,3,0,3,0,0,0` | `094-off-s1-down.png` |
| S1 up | `58,0,3,0,3,0,3,0,0,0` | `095-off-s1-up.png` |

The second visit, bit still 0, repeated that pair: AF-ON down `19,0,7,...`, AF-ON up `58,0,3,...`, S1 down and up `58,0,3,...`. Shots `119-on-af-down.png` through `122-on-s1-up.png`.

The stored record decoded to zone 8, position 19, dimensions all 3, kind 7, both after the clear and after the return visit (`05-avail/avail.json` `decodedOff` and `decodedOn`). The codec has no availability field.

## Hook-free K1e control

`05-stock/avail.json`. No AF-ON press, because the hook is not installed. S1-down is the stock half-press at the same steps.

| step | live zone | bit | S1 down bytes |
| --- | --- | --- | --- |
| C3 selected | 8 | 1 | `19,0,7,0,3,0,3,0,0,0` |
| after OK cleared the bit | 2 | 0 | `58,0,3,0,3,0,3,0,0,0` |
| after the return OK left the bit at 0 | 2 | 0 | `58,0,3,0,3,0,3,0,0,0` |

Shots: `05-stock-t18-r2-05-stock-032-s1-on-down.png`, `091-off-s1-down.png`, `116-on-s1-down.png`. The stored record still decoded to zone 8, position 19, kind 7. `05-stock/writers.json` is empty. The hook-free session has no profile mirror: those S1 rows record mirror zone 255 and mirror dimensions 255. The consumer bytes above are the firmware half-press.

## What the press did

While C3 was the live zone, the candidate S1-down and the hook-free S1-down published the same bytes, `19,0,7,0,3,0,3,0,0,0`. That is the saved profile (position 19, kind 7, dimensions 3 and 3). The live C3 size 27 and 19 is not in those bytes.

After the bit was clear and the live zone was 2, the hook-free S1-down published `58,0,3,0,3,0,3,0,0,0`. The candidate's AF-ON down still published `19,0,7,0,3,0,3,0,0,0`, which is also the writer event. The candidate's AF-ON up then published `58,0,3,0,3,0,3,0,0,0`, the same bytes as the hook-free S1-down at that step. The candidate's own S1-down at that step published those same `58,0,3,...` bytes.

T17's C3 AF-down consumer is `58,0,7,0,3,0,3,0,0,0` and its AF-up consumer is `58,0,3,0,3,0,3,0,0,0` (`04-reopen-c3/extra.json` `afterAfDown` and `afterAfUp`). Kind and dimensions match this profile's down sample. The position differs because the saved positions differ (58 there, 19 here). This round's AF-ON up, after the live zone had moved to 2, is the same `58,0,3,...` bytes as T17's C3 up.

## Run 1 timing

`avail/press.json` `consumerOff` and `consumerOn` are the snapshots `kit.press` returned, which is the key-up. Both are `58,0,3,0,3,0,3,0,0,0`. The session writer events are `19,0,7,0,3,0,3,0,0,0`. Those are the down publications, and the r2 held AF-ON down matches them. Run 1's OK did restore `0x5a11[7]` to 1. The r2 return OK did not.

## Open, and not chosen

- What a press does after the bit has been turned back on. This round's return OK left it at 0 on the candidate and on the hook-free control.
- Whether the AF-ON down publication of the saved profile, after the live zone has moved, is the behaviour to keep. The bytes above are what this session did.
- The screenshots are the screen at each edge. They were not measured as a frame size.
