# Initialize All Settings on the bank-7 tail

Start 03, one process, two sessions. Stock image, no AF-ON hook, `saveWitness: false`. Boot is the zoneK1e prefix without the link sets. Live tail `0x62959b65`. Header `0x62920700`. Mirror `0xA36FD280 + 0x39465 = 0xA37366E5`. `0x5b82` is sixteen getter words. `0x8b54[163]` is the 32-bit getter word. One labelled tail write. One labelled witness plant.

The 26 bytes written, and read back, are `0fa703620110210a892626ea82c4b61951280602041c04dfa700`.

## Session s1

`OBSERVED-EMU`. `work/out/tail/s1/tail.json`.

| point | generation | tail | mirror | 0x8b54[163] | 0x5b82 words |
| --- | --- | --- | --- | --- | --- |
| after boot, before the write | 1 | 26 zero bytes | 26 zero bytes | 2 | 0,0,0,0,0,3200,0,0,0,0,0,0,3200,3200,0,0 |
| after the write, before the save | 1 | the 26 bytes above | still 26 zero bytes | 5 | same words |
| after the menu close save | 2 | same 26 bytes | same 26 bytes | 5 | same words |
| after Initialize All Settings → Yes, then menu back | 3 | same 26 bytes | same 26 bytes | 2 | same words |
| after the second menu close | 3 | same 26 bytes | same 26 bytes | 2 | same words |

The Yes walk is the accepted one: seek `Reset/Initialize Settings` (34 presses), enter, row `Initialize All Settings`, row `Yes`. The witness was still 5 on the row highlight and was 2 when Yes returned (`03-stdout.txt` lines 474–477). Generation was still 2 at that read and was 3 after the menu back, which also saved M (262144 bytes). The second close did not save again and did not change the generation.

Header after the first save: `0c00e8f302000000` (area id 12, checksum 62440, generation 2). After the reset: `0c00a65503000000` (checksum 21926, generation 3).

M image after s1, `work/out/tail/s1-image.json`: 262144 bytes, generation 3, the 26 bytes at `+0x39465`, low 16 bits of the halfword sum 0.

## Session s2

`OBSERVED-EMU`. Seeded from s1's nvram document. No second write.

| point | generation | tail | mirror | 0x8b54[163] |
| --- | --- | --- | --- | --- |
| at open, before boot | 3 | the same 26 bytes | the same 26 bytes | not read (getter not called yet) |
| after boot | 3 | the same 26 bytes | the same 26 bytes | 2 |

The sixteen `0x5b82` words after boot are the same list as s1. Image `work/out/tail/s2-image.json`: generation 3, the same tail, low 16 bits 0.

## Against T15e and T15f

`OBSERVED-EMU` for this run, `STATIC` for the earlier decisions. T15e (`ref/tasks/T15e-reset-5b82-trace/decision.md`) found a planted `0x5b82` cell 0 left in place and named cells 5, 12 and 13 left at 3200, and had no changed setting to show the reset had run. T15f (`ref/tasks/T15f-reset-effect-control/decision.md`) found `0x8b54[163]` returned from a planted value to the fresh value while the planted `0x5b82` cell and the 3200 cells stayed. This run did not plant `0x5b82`. It planted `0x8b54[163]` from 2 to 5, and Yes put that word back to 2, so the reset ran. The sixteen `0x5b82` words were the same before and after, including cells 5, 12 and 13 at 3200. The bank-7 tail was also the same before and after, in the live RAM, in the mirror, in the M image, and in the next session. Initialize All Settings kept those 26 bytes.
