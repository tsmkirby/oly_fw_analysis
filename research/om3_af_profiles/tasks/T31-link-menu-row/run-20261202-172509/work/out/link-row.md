# Q4 and Q5. A Position Link row, inferred

INFERRED from the Q1 recipe, the Q2 measurements, and the Q3 donor. Nothing here was written into the image, the overlay, or the harness.

UI id `0x3D70`. Editor id `0x20A`. Faces are the donor's Off and On. The link value is codec v4 bit 180 of the 26-byte profile record, not the zone byte at `0xA031E920`.

## UI id `0x3D70` is outside every map

`0x3D70` = 15728. `0x3D6F` = 15727. The index getter `FUN_60419696` returns 0 when the id is above `0x3C5F` (15455), after the four tables `0x6062555E`, `0x606249BE`, `0x6061DD74`, and `0x6061906C` (`60419696.c` lines 9–16). Both ids are above that ceiling (`static-scan.txt` line 784).

| place | `0x3D6F` | `0x3D70` |
| --- | --- | --- |
| 1712 descriptors at `0x6061912C` | absent | absent (line 257) |
| 416 binding UI fields | absent | absent (line 323) |
| 225-row table id fields, `0x6158CEE8` through the page table | absent | absent (lines 740 and 754: every even halfword hit classed `other`) |
| T8 overlay halfwords | four sites | none (line 783) |
| still backup `0x605FF36C`, n 1507, max `0x08CB` | absent | absent (line 785) |
| movie backup `0x605FFF32`, n 1143 | absent | absent (line 786) |
| mask-`0x100` backup `0x619FE410`, n 1794, max `0x3BDD` | absent | absent (line 787) |
| My Menu `0x61520552`, n 244 | absent | absent (line 788) |

Even-aligned halfword `70 3d` occurs 143 times in the image. The scan classed all 143 as other: not a descriptor id, not a binding UI or editor field, and not a row id (lines 754). That is the same class of result as the 78 `0x3D6F` hits (line 740). Each of the 143 was not identified further.

OBSERVED-EMU, session 01, step `ui-probe`. After the candidate hooks were installed, a register-saved call returned mapped 0, index 0, value 0 for `0x3D70` and for `0x3D71`. The same call returned mapped `0xA70F`, index 0, value 0 for `0x3D6F`. The stock mapped getter's out-of-range path returns 0 for this id. The index getter's stock return of 0 is what the call observed.

## The table

Same form as Q1. Overlay bytes are new image bytes. Runtime rows are writes of the same kind `session_v5.mjs` already does for `0x3D6F`.

| address | size | role |
| --- | ---: | --- |
| `0x60322730..0x60322738` | 8 | New source-id list: u16 `0x086A`, `0x086B`, `0x3D6F`, `0x3D70`. The current list at `0x6031E928` is already 8 bytes and holds three ids plus a zero pad (`static-scan.txt` line 214), so it cannot gain a fourth id. |
| `0x60322738..0x603227C8` | 144 | New row array, 4 × 36. Copies of the three current rows, then index 3: id `0x3D70`, kind 4, viewer `0x6158AEB4`, options `0x6158B0C8`, count 2, alternate 0. The current array ends at `0x6031E99C` with 4 stock `FF` bytes before the descriptor (`static-scan.txt` line 239). A 36-byte row does not fit there, so the page pointer moves to this array. |
| `0x603227C8..0x603227DC` | 20 | Descriptor clone of the donor at `0x6061ABD0`. Id `0x3D70`, flags `0x80`, value table `0x606161DB` (bytes `00 01`), second 0, count 2, stride 1, tail word unchanged. |
| `0x603227DC..0x6032283C` | 96 | New action table, 4 × 24. The three current records, then UI `0x3D70`, editor `0x20A`. The current 72-byte table is packed against the face record at `0x6031EA48`, so it cannot grow in place. |
| `0x6032283C..0x60322860` | 36 | Private face record. Key field 0, count 2, list `0x61574B44` (On = `0x00C6`, Off = `0x05B4`), help pointer `0x60322860`. Selected by the `0x611F7F42` hook when the parent halfword is `0x3D70`, the same substitution the `0x3D6F` hook does. No new face key: the zone recipe does not extend the scan (`T3i-design.md` lines 41–42). |
| `0x60322860..0x60322878` | 24 | Two kind-4 help records, values 0 and 1, extra copied from the donor help records at `0x61575C50`. The string id is not chosen. Resource 0101 has no `Position Link` text, and the donor face's own help is the eye-sensor pair (`two-choice.md`). A new sentence is a resource edit, out of scope. |
| `0x6158F0FC` / `0x6158F100` | 4 + 2 | Runtime. Page pointer to `0x60322738`, count 4. |
| `0x61529CEC` / `0x61529CF0` | 4 + 2 | Runtime. Source pointer to `0x60322730`, count 4. |
| `0x6150F5F0` / `0x6150F5F4` | 4 + 4 | Runtime. Action pointer to `0x603227DC`, count 4. |
| `0x60322718` | 24 | Runtime, inside the binding copy. Editor `0x20A`, UI `0x3D70`, face key 0, cloned from a `0x50` binding record (`0x615C6624`). `0x20A` is absent from the stock 416 (`static-scan.txt` line 322, `donor.txt` line 31). `0x1E6` is also absent in the stock image and is already the zone row's editor once the candidate session runs, so it is not free. The same hole list also contains `0x20B` through `0x20F`. `0x20A` is the one named here. |
| `0x615CC93C` | 2 | Runtime. Directory count 418. `FUN_6124f4e5` walks the directory count (`6124f4e5.c` lines 28–37). The directory-entry cap stays 14. |
| `0x60322878` | 8 | Runtime hash node. Descriptor pointer `0x603227C8`, next = previous head of bucket `0x70`. |
| `0x62A84B30` | 4 | Runtime. Bucket `0x62A84970 + (0x3D70 & 0x7F) * 4`. `0x3D6F` is bucket `0x6F` at `0x62A84B2C`. Different bucket. Bucket `0x70` has 14 ROM descriptors (`static-scan.txt` line 258). The fullest ROM bucket has 19, so 15 is inside the range the ROM already builds. `FUN_604058bc` matches the id and has no length cap. The ROM build still walks exactly 1712 records (`60405865.c` line 43). |

The label halfword on the new row is open. There is no `Position Link` string in 0101. Reusing `0x0DD2` would label it AF Target Mode. `Orientation Linked` is a different sentence already in 0101. This task does not add a string.

## Overlay byte count, and where

8 + 144 + 20 + 96 + 36 + 24 = 328 overlay bytes, at `0x60322730` through `0x60322878`.

That address is the first byte after a 418-record binding copy: `0x60320000 + 418 * 24 = 0x60322730` (`static-scan.txt` line 797). Line 238 measured 12000 stock `FF` bytes at `0x60320000` and 0 overlay hits in the first 10032. 12000 − 10032 = 1968 bytes of that run remain after the binding records, through `0x60322EE0`. Line 801 confirms the 328 bytes at `0x60322730` are stock `FF`. 328 fits, with 1640 bytes of the measured run left. The 8-byte hash node sits in that remainder, at `0x60322878`, and is not part of the 328.

Not used, and why:

- `0x6031E99C..0x6031E9A0` is 4 bytes. Too small.
- `0x6031EAE4..0x6031EB12` is 46 bytes of stock `FF` between the help list and the next range (`static-scan.txt` line 799). Too small for 328.
- `0x6031E9B4..0x6031EA00` is central-edge overlay, including the current hash-node address. Not free.
- `0x6031EEB0` is the first `FF` after the owned-state overlay, which runs through `0x6031EEAF` (`static-scan.txt` lines 236–237). It sits against that live state. The binding slack does not.

The hash node and the binding record are runtime writes, the same split as Q1. They are not in the 328.

## Value routing, mapped to codec v4 bit 180

Codec v4 (`ref/tasks/T30-v29-harness/dev/codec_v4.mjs` line 24) gives bit `LINK_BIT` = 180 to `link`. 180 >> 3 = 22 and 180 & 7 = 4, so byte 22 bit 4 of the 26-byte record. The encoder writes version 4 and that bit (`codec_v4.mjs` lines 166–179). A version-3 decode requires all four pad bits to be zero (`codec_v3.mjs` lines 177–179) and version equal to 3 (line 184). Version 4 is not accepted by that decoder (`codec_v4.mjs` lines 1–5 and 194–198).

The run-11 store does not use that bit. `afon_hooks_v14.mjs` line 41 imports `codec_v3.mjs`, and `storeProfile` (lines 379–396) encodes with it into the 13 unnamed `0x5B82` cells. A set link bit does not survive that encode: the encoder writes version 3 and zero pad bits.

Routing for `0x3D70`, in the same four hooks `session_v5.mjs` already installs, as a second id branch. Not built.

| hook | answer |
| --- | --- |
| value getter `0x6041931E` | if `D0`'s low halfword is `0x3D70`, return 0 or 1 from byte 22 bit 4 of the 26-byte record in the unnamed `0x5B82` cells. Do not return the byte at `0xA031E920`. |
| setter `0x6041937F` | if `D0` is `0x3D70`, set or clear that bit and re-encode the record with codec v4. Do not write `0xA031E920`. |
| mapped getter `0x60419446` | leave the stock return. Observed 0 for `0x3D70`. Returning `0xA70F`, which is what the `0x3D6F` hook returns, would alias the zone row's sentinel. |
| index getter `0x60419696` | no hook. Stock returns 0 above `0x3C5F`, and the session observed 0. |
| `storeProfile` | encode with codec v4 so the bit is legal. This is the harness change. It is named here and not made. |
| face hook `0x611F7F42` | the existing hook matches only `0x3D6F` and then passes through. A second comparison writes the private face pointer when the halfword is `0x3D70`. |

The zone row's getter and setter stay as they are. The two ids do not share a RAM byte.

## Q5. What a second row would disturb

1. Cursor order. The constructor draws this page's array in order (`61203696.c` reads the matched entry; the row stride is 36, `T3i-design.md` line 27). Indexes 0, 1, and 2 stay `0x086A`, `0x086B`, and `0x3D6F`. Index 3 is the new row, after AF Target Mode. On the candidate page, Down from the AF Target Mode row returned to a Priority row (Q2). After the add, that Down lands on the new row. Other pages keep their own count fields. A search of the whole image for a second stored copy of "page 27's count is 2" was not done. The constructor itself has no such constant. Its `0x42` cap is the page-table walk, not a row cap.

2. Hash table. One new node on bucket `0x70`, which already has 14 ROM nodes. The walk matches the id and stops at null (`604058bc.c` lines 10–18). It does not touch the `0x3D6F` node on bucket `0x6F`. The ROM loop stays 1712 (`60405865.c` line 43). No capacity constant was found in that function. Fifteen is below the fullest ROM bucket, which holds 19.

3. Backup lists, T19. `0x3D70` is on none of the three lists above. T19's decision (`decision.md` lines 19–20 and 41–46) is that `0x5B82`'s only UI ids are 2017, 2031, and 2034, none of them is exported, and the 13 unnamed words have no UI id so they are not exported. The link bit lives in that unnamed record, so a myset backup does not carry it and a restore does not change it. That holds only while `0x3D70` stays off those lists. Putting it on a list would make import call the mapped setter `0x6041937F`. Recommendation, the same one T19 records: leave the id off the lists.

4. Initialize All Settings, T21. T21's decision (`decision.md` lines 21–26 and 55) is that Initialize All Settings left the sixteen `0x5B82` words unchanged, and the unnamed words survive. A link bit inside that record survives with them. A reset does not return the row to Off. That is the profile's established reset behaviour. It is a product mismatch if the expected reset value is Off. A separate RAM byte that reset would clear was not found, and this design does not add one.

5. My Menu. The list at `0x61520552` does not contain `0x3D70` (line 788). Adding the row does not put it there.

6. Shared face help. Binding the row to face key 0 and not substituting the face pointer would show the eye-sensor help (`two-choice.md`). The private face record is what keeps that text off this row. The label and the help sentence themselves are still missing from 0101.

7. Codec v3 store. If `storeProfile` stays on codec v3, a setter that sets bit 180 is undone on the next store, because v3 writes version 3 and zero pad bits, and its decoder rejects a set pad bit and rejects version 4 (`codec_v3.mjs` lines 177–184). The bit and the store have to move together.
