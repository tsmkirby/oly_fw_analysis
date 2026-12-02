# Position across zone types, and which cell is standard (questions 3 and 4)

## One index (OBSERVED-EMU, session 03, stock image)

Before the dial, the shooting screen is zone index 0 = 2 (Small), live 526, step 3,3. The opening Up enters the direct screen and moves the point by one vertical step: live becomes 409 (`526-117`). From there, 24 main-dial detents cycle zone index 0 and leave the position alone. `work/out/03-ring/ring.json`:

| order | zone `0x99a1[0]` | kind `0x84d1[0]` | live `0x88b2[0]` | step |
| --- | --- | --- | --- | --- |
| start | 2 Small | 3 | 409 | 3,3 |
| +1 | 3 Cross | 6 | 409 | 3,3 |
| +2 | 5 Mid | 3 | 409 | 3,3 |
| +3 | 10 Large | 3 | 409 | 3,3 |
| +4 | 0 All | 2 | 409 | 3,3 |
| +5 | 1 Single | 0 | 409 | 3,3 |
| then the same six values again, three more times | | | 409 | 3,3 |

`0x5962[0]` follows the live cell. Indices 1–5 of `0x5962` stay 526. Zone index 1 stays 0. The other zone banks stay at their boot values. Kind becomes 2 only while the zone value is 0 (All), and returns to 0 when the zone is Single again. The position index is not cleared and not rescaled.

So the preset zones All, Single, Small, Cross, Mid and Large share one coordinate. The Single point 409 is still 409 while the zone is All, and it is still 409 when the dial comes back to Single.

Session 02's later "walk to All" is not this result. After the Large edge walk, 14 further detents left zone index 0 at 10 (`walk-all` in `samples.json`). A later Single sample was live 193. That screen was not taking the one-detent ring above. The ring session is the zone-switch observation.

Custom zones are not in that ring until `0x5a11[5]` is set to 1 (session 02). After that, zone value 6 is selectable. Its step cells become 1,1 and its moves are +1 / +39, on the same index: 292 and 253 differ by 39. Switching back to Single restores step 3,3 and keeps using the same index. See `arrow-path.md`.

## Edge (OBSERVED-EMU, session 02)

Single, step 3,3, starting at 304. Rights: 307, 310, 310 (`edge-single.json`). Large, starting at 310: 310, 310 (`edge-large.json`). Column of 310 is `310 % 39 = 37`. The next step of 3 would be column 40, past the last column 38. Large stopped at the same index as Single. This walk did not show a tighter inset for the larger zone.

STATIC: `FUN_603f4223` at `0x603f4223` compares the zone type with 6, 7, 8 and 9 and compares the position with `0x41c` (`cmp 0x41c,D1` / `bgt` at `0x603f429f` in `work/out/disasm.txt`). `0x41c` is 1052, the last legal index (`39*27-1`). Positions outside that range skip the adjuster. The function's bytes include `0x27` at offset `0xb9`. `FUN_603f42e5` at `0x603f42e5` is the larger adjuster (998 bytes). Its first instructions call `0x603f4107` and bail with `jmp 0x603f46bf` when a size byte is 0. Inside those 998 bytes, `0x1c04` sits at offset `0x36b` and `0x27` at offsets `0x382` and `0x3d1`. The 80-instruction disasm window does not reach that snap, so this task does not quote a per-zone limit table as the thing that stopped the emulator at column 37. The observed stop matches the step of 3 not fitting on the 39-column row.

## Which cell is the standard position (STATIC and OBSERVED-EMU)

For this landscape session, with `0x1db1[0]` and `0x1dc1[0]` both 1, the cell the editor writes is:

| role | key | index | bank |
| --- | --- | --- | --- |
| live point the arrow changes, and the raw halfword at `0x629526c0` | `0x88b2` | 0 | the one live cell, not a pose bank |
| saved point written in the same copier call | `0x5962` | 0 | landscape saved index |
| working copy the copier reads | `0x8b54` | 1338 (`0x53a`) | UI id, not a pose bank |

The other five `0x5962` halfwords stay 526. Zone index 0 is the one the dial changes. Pose was landscape for the whole task (`bootOps` pose landscape). EXIF 6 and EXIF 8 were not selected, so this run does not show indices 4 and 2 moving. The hook's saved-index table (`T15_BANK`: landscape 0, EXIF 6 = 4, EXIF 8 = 2) matches the index that did move. It was not re-checked on the other poses.

UI map, checked against the image table at `0x6062555c`: UI `0x53a` (1338) is `0x5962` index 0, UI `0x53b` (1339) is `0x5962` index 1, UI `0x55` (85) is `0x88b2` index 0, UI `0x672` is `0x1db1` index 0, UI `0x673` is `0x1dc1` index 0.

`FUN_603f3fee` at `0x603f3fee` reads UI `0x673` (`0x1dc1[0]`) on both of its entry paths (`mov 0x673,D0` at `0x603f3ff3` and `0x603f4042`). In the disassembled window the value `0x53b` is placed in D0 only at `0x603f40a3`, on a path that tests the reads of UI `0x217` and UI `0x822`, not the `0x1dc1` byte (that byte is stored at `sp+7` and used in the later branch that returns `0x66e`–`0x671`). This session's editor used UI 1338 and wrote `0x5962` index 0 while both link cells were 1. The link cells were not varied, so the run does not show the other return.

The half-press writer reads `0x88b2` directly (`mov 0x88b2,D0` at `0x609b3cc0`). It does not read `0x5962`. When it runs, the standard position it publishes is the live cell. Kind 2 is the All case in the ring above; the writer source forces position 526 when kind is 2 (prior static trace, not re-executed here: our S1 presses did not store a new consumer). The stored index itself stayed 409 through All.

## Copies a linked read would have to agree with (STATIC, checked against the samples)

| address | what it is | this session |
| --- | --- | --- |
| `0x629526c0` | storage of live `0x88b2[0]` | matches the getter on every sample |
| `0x62920bf0` | storage of `0x5962`, six halfwords | index 0 matches the live cell; the other indices stay 526 |
| `0x62953c10` | four-byte shadow word | stays 526 while the live cell moves. Not the shooting-screen position |
| `0x60379d64` | 16-byte global editor record | changes while the direct screen is open (`single-right` bytes differ from `shoot-0`). Editor-session state, not the cell the copier writes |
| object `+0x42` | editor object halfword copied by `0x6119af20` | not a fixed global. Not read as the standard position after the editor exits |
| `0x62954108` | custom-size settings record (`0x1dd1` / `0x1de1`) | not a position |

A shooting-screen read of the standard position agrees with `0x88b2[0]` and, in this landscape linked session, with `0x5962[0]`. It does not agree with the shadow word, which lagged at 526, or with the editor record, which is a different 16 bytes.
